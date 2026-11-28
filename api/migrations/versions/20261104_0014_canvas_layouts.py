"""Separate per-project canvas layouts; no document or approval rewrites.

Revision ID: 20261104_0014
Revises: 20261022_0013
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "20261104_0014"
down_revision: str | None = "20261022_0013"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "project_canvas_layouts",
        sa.Column("project_id", sa.Uuid(), nullable=False),
        sa.Column("board_key", sa.String(16), nullable=False),
        sa.Column("schema_version", sa.Integer(), nullable=False),
        sa.Column("version", sa.Integer(), nullable=False),
        sa.Column("positions", sa.JSON(), nullable=False),
        sa.Column("viewport", sa.JSON(), nullable=False),
        sa.CheckConstraint(
            "board_key IN ('backlog', 'dataflow', 'activity')", name="ck_canvas_layout_board"
        ),
        sa.CheckConstraint("schema_version = 1", name="ck_canvas_layout_schema"),
        sa.CheckConstraint("version >= 1", name="ck_canvas_layout_version"),
        sa.ForeignKeyConstraint(["project_id"], ["projects.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("project_id", "board_key"),
    )


def downgrade() -> None:
    op.drop_table("project_canvas_layouts")
