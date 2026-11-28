"""Bounded project/board coordinates, independent of document revisions."""

from __future__ import annotations

import json
import uuid
from typing import Annotated, Literal

from fastapi import APIRouter, HTTPException, status
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field, model_validator
from sqlalchemy import select

from app.audit import record_audit
from app.backlog_markdown import BacklogValidationError, parse_backlog
from app.dependencies import CurrentActor, DbSession, SettingsDependency, load_active_actor
from app.models import Project, ProjectCanvasLayout
from app.project_documents import (
    _admin_read_audit,
    _get_project_and_actor,
    _load_document,
    _read_revision,
)
from app.rate_limit import consume_rate_bucket

router = APIRouter(prefix="/projects/{project_id}/canvas/layouts", tags=["canvas layouts"])
BoardKey = Literal["backlog", "dataflow", "activity"]
MAX_LAYOUT_VERSION = 2_147_483_647
MAX_LAYOUT_NODES = 2048
MAX_LAYOUT_BYTES = 256 * 1024
Coordinate = Annotated[float, Field(strict=True, allow_inf_nan=False, ge=-1_000_000, le=1_000_000)]
NodeId = Annotated[str, Field(strict=True, pattern=r"^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$")]


class Position(BaseModel):
    model_config = ConfigDict(extra="forbid")
    x: Coordinate
    y: Coordinate


class Viewport(Position):
    zoom: Annotated[float, Field(strict=True, allow_inf_nan=False, ge=0.25, le=1.5)]


class CanvasLayoutWriteRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    schema_version: Annotated[int, Field(strict=True, ge=1, le=1)]
    expected_version: Annotated[int, Field(strict=True, ge=0, le=MAX_LAYOUT_VERSION)]
    positions: Annotated[dict[NodeId, Position], Field(max_length=MAX_LAYOUT_NODES)]
    viewport: Viewport

    @model_validator(mode="after")
    def validate_size(self) -> CanvasLayoutWriteRequest:
        encoded = json.dumps(self.model_dump(), separators=(",", ":"), allow_nan=False).encode()
        if len(encoded) > MAX_LAYOUT_BYTES:
            raise ValueError("Canvas layout may not exceed 256 KiB.")
        return self


class CanvasLayoutView(BaseModel):
    board_key: BoardKey
    schema_version: Literal[1] = 1
    version: int
    positions: dict[str, Position]
    viewport: Viewport


def _view(board_key: BoardKey, layout: ProjectCanvasLayout | None) -> CanvasLayoutView:
    if layout is None:
        return CanvasLayoutView(
            board_key=board_key, version=0, positions={}, viewport=Viewport(x=0, y=0, zoom=1)
        )
    return CanvasLayoutView(
        board_key=board_key,
        version=layout.version,
        positions=layout.positions,
        viewport=Viewport.model_validate(layout.viewport),
    )


@router.get("/{board_key}", response_model=CanvasLayoutView)
def get_canvas_layout(
    project_id: uuid.UUID, board_key: BoardKey, db: DbSession, actor: CurrentActor
) -> CanvasLayoutView:
    active_user, project = _get_project_and_actor(db, actor, project_id)
    layout = db.get(ProjectCanvasLayout, (project_id, board_key))
    view = _view(board_key, layout)
    _admin_read_audit(
        db,
        active_user,
        project,
        action="admin.project.canvas_layout.read",
        details={"board_key": board_key, "version": view.version},
    )
    db.rollback()
    return view


@router.put("/{board_key}", response_model=CanvasLayoutView)
def save_canvas_layout(
    project_id: uuid.UUID,
    board_key: BoardKey,
    payload: CanvasLayoutWriteRequest,
    db: DbSession,
    actor: CurrentActor,
    settings: SettingsDependency,
) -> CanvasLayoutView | JSONResponse:
    active_user, _project = _get_project_and_actor(db, actor, project_id)
    decision = consume_rate_bucket(
        db,
        settings=settings,
        scope="project-canvas-layout-write",
        subject=str(active_user.id),
        limit=600,
        window_seconds=600,
    )
    db.commit()
    if not decision.allowed:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many layout saves. Try again later.",
            headers={"Retry-After": str(decision.retry_after_seconds)},
        )
    active_user = load_active_actor(db, actor, for_update=True)
    # An existing parent row serializes even the first insert, across all actors.
    # Never try to lock a missing layout row and race its unique constraint.
    db.scalar(
        select(Project)
        .where(Project.id == project_id)
        .with_for_update()
        .execution_options(populate_existing=True)
    )
    active_user, project = _get_project_and_actor(db, actor, project_id)
    layout = db.get(ProjectCanvasLayout, (project_id, board_key), populate_existing=True)
    latest = _view(board_key, layout)
    if payload.expected_version != latest.version or latest.version >= MAX_LAYOUT_VERSION:
        db.rollback()
        return JSONResponse(
            status_code=status.HTTP_409_CONFLICT,
            content={
                "detail": (
                    "The layout version changed or reached its limit. " "Review before retrying."
                ),
                "latest": latest.model_dump(mode="json"),
            },
        )
    if board_key == "backlog":
        document = _load_document(db, project_id, "backlog", for_update=True)
        revision = _read_revision(db, document, document.head_revision_number)
        try:
            canonical_ids = {task.id for task in parse_backlog(revision.content).tasks}
        except BacklogValidationError as exc:
            raise HTTPException(
                status_code=422, detail="Repair the backlog before saving its layout."
            ) from exc
        if payload.positions.keys() - canonical_ids:
            raise HTTPException(status_code=422, detail="Layout contains unknown backlog task IDs.")
    # Example-board IDs are bounded opaque fixture identifiers, not live tasks.
    if layout is None:
        layout = ProjectCanvasLayout(project_id=project_id, board_key=board_key)
        db.add(layout)
    layout.schema_version = 1
    layout.version = latest.version + 1
    layout.positions = {
        node_id: position.model_dump() for node_id, position in payload.positions.items()
    }
    layout.viewport = payload.viewport.model_dump()
    db.flush()
    view = _view(board_key, layout)
    if active_user.role == "admin":
        record_audit(
            db,
            action="admin.project.canvas_layout.write",
            actor_user_id=active_user.id,
            project_id=project.id,
            details={"board_key": board_key, "version": view.version},
        )
    db.commit()
    return view
