from __future__ import annotations

import uuid

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError
from sqlalchemy import select
from sqlalchemy.orm import Session
from test_backlog_tasks import _create_project, _headers, _login, _use_fixture_backlog_template

from app import canvas_layouts
from app.main import create_app
from app.models import (
    AuditEvent,
    DocumentConflictProposal,
    ProjectApprovalManifest,
    ProjectCanvasLayout,
    ProjectDocument,
    ProjectDocumentPairApproval,
    ProjectDocumentRevision,
    User,
)
from app.rate_limit import consume_rate_bucket

LAYOUT = {
    "schema_version": 1,
    "expected_version": 0,
    "positions": {"TASK-002": {"x": 123.5, "y": -42}},
    "viewport": {"x": 10, "y": -20, "zoom": 0.75},
}


def _setup(client, account_factory):
    owner = account_factory("layout-owner", "correct horse battery")
    _login(client, "layout-owner")
    _use_fixture_backlog_template(client)
    return owner, _create_project(client)


def _approve_snapshot(engine, owner_id, project_id):
    with Session(engine) as db, db.begin():
        documents = list(
            db.scalars(
                select(ProjectDocument).where(ProjectDocument.project_id == uuid.UUID(project_id))
            )
        )
        heads = {
            document.kind: db.scalar(
                select(ProjectDocumentRevision.id).where(
                    ProjectDocumentRevision.document_id == document.id,
                    ProjectDocumentRevision.revision_number == document.head_revision_number,
                )
            )
            for document in documents
        }
        pair = ProjectDocumentPairApproval(
            project_id=uuid.UUID(project_id),
            project_revision_id=heads["project"],
            agents_revision_id=heads["agents"],
            actor_user_id=owner_id,
        )
        db.add(pair)
        db.flush()
        manifest = ProjectApprovalManifest(
            project_id=uuid.UUID(project_id),
            pair_approval_id=pair.id,
            project_revision_id=heads["project"],
            agents_revision_id=heads["agents"],
            backlog_revision_id=heads["backlog"],
            actor_user_id=owner_id,
        )
        db.add(manifest)
        db.flush()
        return manifest.id, heads


def test_layout_versions_board_project_isolation_and_approval_independence(
    client, account_factory, engine
):
    owner_id, project_id = _setup(client, account_factory)
    other_project = _create_project(client, "Second layout project")
    manifest_id, heads = _approve_snapshot(engine, owner_id, project_id)
    path = f"/api/projects/{project_id}/canvas/layouts"
    empty = client.get(f"{path}/backlog")
    assert empty.status_code == 200
    assert empty.json() == {
        "board_key": "backlog",
        "schema_version": 1,
        "version": 0,
        "positions": {},
        "viewport": {"x": 0, "y": 0, "zoom": 1},
    }
    saved = client.put(f"{path}/backlog", json=LAYOUT, headers=_headers(client))
    assert saved.status_code == 200, saved.text
    assert saved.json()["version"] == 1
    assert saved.json()["positions"] == LAYOUT["positions"]
    assert client.get(f"{path}/backlog").json() == saved.json()
    conflict = client.put(f"{path}/backlog", json=LAYOUT, headers=_headers(client))
    assert conflict.status_code == 409 and conflict.json()["latest"] == saved.json()
    assert "proposal_id" not in conflict.json()
    revised = client.put(
        f"{path}/backlog",
        json={**LAYOUT, "expected_version": 1, "positions": {"TASK-002": {"x": 400, "y": 40}}},
        headers=_headers(client),
    )
    assert revised.status_code == 200 and revised.json()["version"] == 2
    assert client.get(f"{path}/dataflow").json()["version"] == 0
    assert (
        client.get(f"/api/projects/{other_project}/canvas/layouts/backlog").json()["version"] == 0
    )
    # Example identifiers are opaque/bounded, not validated against project tasks.
    example = {**LAYOUT, "positions": {"fixture-source": {"x": 1, "y": 2}}}
    assert client.put(f"{path}/dataflow", json=example, headers=_headers(client)).status_code == 200
    assert client.get(f"{path}/activity").json()["positions"] == {}
    with Session(engine) as db:
        manifest = db.get(ProjectApprovalManifest, manifest_id)
        assert manifest.backlog_revision_id == heads["backlog"]
        assert db.scalar(select(DocumentConflictProposal.id)) is None
        assert len(list(db.scalars(select(ProjectDocumentRevision.id)))) == 6
        assert all(
            document.head_revision_number == 1 for document in db.scalars(select(ProjectDocument))
        )
        assert len(list(db.scalars(select(ProjectCanvasLayout)))) == 2


def test_layout_access_origin_csrf_admin_audit_and_foreign_task_denial(
    client, account_factory, engine, settings, workspace_root
):
    _owner, project_id = _setup(client, account_factory)
    account_factory("layout-other", "correct horse battery")
    admin_id = account_factory("layout-admin", "correct horse battery", role="admin")
    path = f"/api/projects/{project_id}/canvas/layouts/backlog"
    assert (
        client.put(path, json=LAYOUT, headers={"Origin": settings.public_origin}).status_code == 403
    )
    assert (
        client.put(
            path, json=LAYOUT, headers=_headers(client, origin="https://bad.invalid")
        ).status_code
        == 403
    )
    with TestClient(create_app(engine, settings, workspace_root=workspace_root)) as other:
        assert other.get(path).status_code == 401
        _login(other, "layout-other")
        assert other.get(path).status_code == 404
        assert other.put(path, json=LAYOUT, headers=_headers(other)).status_code == 404
    unknown = {**LAYOUT, "positions": {"TASK-999": {"x": 1, "y": 2}}}
    assert client.put(path, json=unknown, headers=_headers(client)).status_code == 422
    # Node names are canonical heading IDs, not arbitrary dependency-reference casing.
    mixed = {**LAYOUT, "positions": {"task-002": {"x": 1, "y": 2}}}
    assert client.put(path, json=mixed, headers=_headers(client)).status_code == 422
    with TestClient(create_app(engine, settings, workspace_root=workspace_root)) as admin:
        _login(admin, "layout-admin")
        assert admin.get(path).status_code == 200
        assert admin.put(path, json=LAYOUT, headers=_headers(admin)).status_code == 200
    with Session(engine) as db:
        actions = set(
            db.scalars(select(AuditEvent.action).where(AuditEvent.actor_user_id == admin_id))
        )
        assert {"admin.project.canvas_layout.read", "admin.project.canvas_layout.write"} <= actions


@pytest.mark.parametrize(
    "invalid",
    [
        {**LAYOUT, "schema_version": 2},
        {**LAYOUT, "expected_version": -1},
        {**LAYOUT, "positions": {"TASK-002": {"x": "NaN", "y": 0}}},
        {**LAYOUT, "positions": {"TASK-002": {"x": 1_000_001, "y": 0}}},
        {**LAYOUT, "positions": {"n" * 129: {"x": 0, "y": 0}}},
        {**LAYOUT, "viewport": {"x": 0, "y": 0, "zoom": 1.51}},
        {**LAYOUT, "viewport": {"x": 0, "y": 0, "zoom": 0.24}},
        {**LAYOUT, "body": "No task contents in layouts"},
        {**LAYOUT, "positions": {f"n-{index}": {"x": 0, "y": 0} for index in range(2049)}},
    ],
)
def test_layout_rejects_invalid_or_unbounded_payloads(client, account_factory, invalid):
    _owner, project_id = _setup(client, account_factory)
    path = f"/api/projects/{project_id}/canvas/layouts/dataflow"
    response = client.put(path, json=invalid, headers=_headers(client))
    assert response.status_code == 422
    assert client.get(path).json()["version"] == 0


def test_layout_serialized_size_and_nonfinite_bounds():
    with pytest.raises(ValidationError):
        canvas_layouts.CanvasLayoutWriteRequest.model_validate(
            {**LAYOUT, "positions": {"fixture": {"x": float("inf"), "y": 0}}}
        )
    # Within count and individual ID bounds, but above aggregate serialized size.
    with pytest.raises(ValidationError, match="256 KiB"):
        canvas_layouts.CanvasLayoutWriteRequest.model_validate(
            {
                **LAYOUT,
                "positions": {
                    f"node-{index}-" + "a" * 110: {"x": 12345.5, "y": -54321.5}
                    for index in range(2000)
                },
            }
        )


def test_layout_rechecks_actor_after_rate_limit_transaction(
    client, account_factory, engine, monkeypatch
):
    _owner, project_id = _setup(client, account_factory)

    def deactivate(db, **kwargs):
        decision = consume_rate_bucket(db, **kwargs)
        user = db.scalar(select(User).where(User.username == "layout-owner"))
        user.is_active = False
        return decision

    monkeypatch.setattr(canvas_layouts, "consume_rate_bucket", deactivate)
    response = client.put(
        f"/api/projects/{project_id}/canvas/layouts/backlog", json=LAYOUT, headers=_headers(client)
    )
    assert response.status_code == 401
    with Session(engine) as db:
        assert db.scalar(select(ProjectCanvasLayout)) is None
