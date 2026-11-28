from __future__ import annotations

import pytest

from app.backlog_markdown import BacklogValidationError, evaluate_backlog_cascade, parse_backlog

CASCADE_BACKLOG = """# Preserved planning notes

## [ ] Task-1 — Root
**Depends on:** None
**Branch:** retained

## Context
Unrelated bytes stay here.

## [ ] Task-2 — Left
**Depends on:** tASK-1

## [~] Task-3 — Running bridge
**Depends on:** Task-1
**PR:** pending

## [!] Task-4 — Blocked bridge
**Depends on:** Task-3

## [ ] Task-5 — Joined downstream
**Depends on:** Task-2, Task-4

## [x] Task-6 — Completed boundary
**Depends on:** Task-1
**Branch:** completed
**PR:** retained

## [ ] Task-7 — Beyond completed
**Depends on:** Task-6

## [-] Task-8 — Old draft
**Depends on:** None

## [ ] Task-9 — Old mixed readiness
**Depends on:** Task-8
"""


@pytest.mark.parametrize("line_ending", ["\n", "\r\n"])
def test_branching_cascade_preserves_bytes_and_traverses_execution_bridges(line_ending):
    previous = CASCADE_BACKLOG.replace("\n", line_ending)
    submitted = previous.replace("## [ ] Task-1", "## [-] Task-1", 1)
    cascade = evaluate_backlog_cascade(previous, submitted)
    assert [task.id for task in cascade.demoted_tasks] == ["Task-2", "Task-5"]
    assert cascade.content == submitted.replace("## [ ] Task-2", "## [-] Task-2").replace(
        "## [ ] Task-5", "## [-] Task-5"
    )
    before = {task.id: task for task in parse_backlog(previous).tasks}
    after = {task.id: task for task in parse_backlog(cascade.content).tasks}
    for task_id in ("Task-3", "Task-4", "Task-6"):
        assert after[task_id].block_signature == before[task_id].block_signature
    assert after["Task-7"].ready and after["Task-9"].ready


def test_new_draft_dependency_seeds_ready_target_and_downstream():
    submitted = CASCADE_BACKLOG.replace("**Depends on:** None", "**Depends on:** task-8", 1)
    cascade = evaluate_backlog_cascade(CASCADE_BACKLOG, submitted)
    assert [task.id for task in cascade.demoted_tasks] == ["Task-1", "Task-2", "Task-5"]
    assert "**Depends on:** task-8" in cascade.content


def test_cascade_uses_resulting_edges_not_removed_edges():
    submitted = CASCADE_BACKLOG.replace("## [ ] Task-1", "## [-] Task-1", 1)
    submitted = submitted.replace("**Depends on:** tASK-1", "**Depends on:** None", 1)
    cascade = evaluate_backlog_cascade(CASCADE_BACKLOG, submitted)
    assert [task.id for task in cascade.demoted_tasks] == ["Task-5"]
    assert "## [ ] Task-2" in cascade.content


@pytest.mark.parametrize(
    "submitted",
    [
        CASCADE_BACKLOG.replace("Root", "Renamed root", 1),
        CASCADE_BACKLOG.replace("**Depends on:** Task-8", "**Depends on:** None"),
        CASCADE_BACKLOG.replace("## [-] Task-8", "## [ ] Task-8"),
        CASCADE_BACKLOG.replace("tASK-1", "TASK-1"),
    ],
)
def test_ordinary_edits_do_not_normalize_mixed_readiness(submitted):
    cascade = evaluate_backlog_cascade(CASCADE_BACKLOG, submitted)
    assert cascade.content == submitted
    assert cascade.demoted_tasks == ()


def test_explicit_ready_with_new_draft_prerequisite_is_permitted():
    previous = """## [-] T-1 — Selected
**Depends on:** None
## [-] T-2 — Draft prerequisite
**Depends on:** None
"""
    submitted = previous.replace("## [-] T-1", "## [ ] T-1").replace(
        "**Depends on:** None", "**Depends on:** T-2", 1
    )
    assert evaluate_backlog_cascade(previous, submitted).content == submitted


def test_explicit_downstream_demotions_need_no_additional_changes():
    submitted = CASCADE_BACKLOG
    for task_id in ("Task-1", "Task-2", "Task-5"):
        submitted = submitted.replace(f"## [ ] {task_id}", f"## [-] {task_id}")
    assert evaluate_backlog_cascade(CASCADE_BACKLOG, submitted).demoted_tasks == ()


@pytest.mark.parametrize(
    "submitted",
    [
        CASCADE_BACKLOG.replace("Task-1 — Root", "TASK-1 — Root"),
        CASCADE_BACKLOG.replace("**Branch:** retained", "**Branch:** forged"),
        CASCADE_BACKLOG.replace("Running bridge", "Forged bridge"),
        CASCADE_BACKLOG.replace("**Depends on:** None", "**Depends on:** Task-5", 1),
    ],
)
def test_cascade_retains_identity_protected_metadata_and_cycle_validation(submitted):
    with pytest.raises(BacklogValidationError):
        evaluate_backlog_cascade(CASCADE_BACKLOG, submitted)
