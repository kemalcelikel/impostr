from __future__ import annotations

from pathlib import Path

from sqlalchemy import MetaData, Table, create_engine, inspect, select
from sqlalchemy.orm import Session
from test_attachments_migration import migrate, seed_history

from app.models import ProjectAttachment, ProjectCanvasLayout


def _snapshot(engine, table_name):
    with engine.connect() as db:
        table = Table(table_name, MetaData(), autoload_with=db)
        return db.execute(select(table).order_by(*table.primary_key)).all()


def test_canvas_layout_migration_preserves_originals_documents_approvals_and_history(
    tmp_path: Path,
):
    engine = create_engine(f"sqlite+pysqlite:///{tmp_path / 'canvas-migration.db'}")
    try:
        migrate(engine, "20261002_0009")
        owner, project, conversation = seed_history(engine)
        migrate(engine, "20261022_0013")
        with Session(engine) as db, db.begin():
            db.add(
                ProjectAttachment(
                    project_id=project,
                    conversation_id=conversation,
                    uploader_user_id=owner,
                    filename="preserved.pdf",
                    status="stored",
                    original=b"%PDF-synthetic",
                    original_size=14,
                    original_sha256="a" * 64,
                )
            )
        with engine.connect() as db:
            tables = set(inspect(db).get_table_names()) - {"alembic_version"}
        before = {table: _snapshot(engine, table) for table in tables}
        migrate(engine, "20261104_0014")
        assert {table: _snapshot(engine, table) for table in tables} == before
        with Session(engine) as db, db.begin():
            db.add(
                ProjectCanvasLayout(
                    project_id=project,
                    board_key="backlog",
                    schema_version=1,
                    version=1,
                    positions={},
                    viewport={"x": 0, "y": 0, "zoom": 1},
                )
            )
        migrate(engine, "20261022_0013", downgrade=True)
        assert {table: _snapshot(engine, table) for table in tables} == before
        with engine.connect() as db:
            assert "project_canvas_layouts" not in inspect(db).get_table_names()
    finally:
        engine.dispose()
