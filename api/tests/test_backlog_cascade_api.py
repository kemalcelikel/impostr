from __future__ import annotations

import hashlib
import uuid

import pytest
from sqlalchemy import select
from sqlalchemy.orm import Session
from test_backlog_cascade import CASCADE_BACKLOG
from test_backlog_tasks import _create_project, _headers, _login, _use_fixture_backlog_template

from app import project_documents
from app.models import ProjectDocument, ProjectDocumentRevision, User
from app.rate_limit import consume_rate_bucket


def _setup(client, account_factory):
    account_factory("cascade-owner", "correct horse battery")
    _login(client, "cascade-owner")
    _use_fixture_backlog_template(client, CASCADE_BACKLOG)
    return _create_project(client)


def _intent(client, project_id, mode):
    if mode == "raw":
        return f"/api/projects/{project_id}/documents/backlog", {
            "expected_revision": 1,
            "content": CASCADE_BACKLOG.replace("## [ ] Task-1", "## [-] Task-1", 1),
        }
    tasks = client.get(f"/api/projects/{project_id}/backlog/tasks").json()["tasks"]
    root = next(task for task in tasks if task["id"] == "Task-1")
    return f"/api/projects/{project_id}/backlog/tasks/Task-1", {
        "expected_revision": 1,
        "status": "-",
        "title": root["title"],
        "body": root["body"],
    }


@pytest.mark.parametrize("mode", ["task", "raw"])
def test_preview_cancel_hash_confirmation_and_one_immutable_save(
    client, account_factory, engine, mode
):
    project_id = _setup(client, account_factory)
    endpoint, payload = _intent(client, project_id, mode)
    raw_path = f"/api/projects/{project_id}/documents/backlog"
    headers = _headers(client)
    preview_response = client.put(endpoint, json=payload, headers=headers)
    assert preview_response.status_code == 409
    preview = preview_response.json()["backlog_preview"]
    assert preview["expected_revision"] == 1
    assert preview["demoted_tasks"] == [
        {"id": "Task-2", "title": "Left"},
        {"id": "Task-5", "title": "Joined downstream"},
    ]
    assert preview["content_sha256"] == hashlib.sha256(preview["content"].encode()).hexdigest()
    initial = client.get(raw_path).json()
    assert initial["revision_number"] == 1 and initial["content"] == CASCADE_BACKLOG
    assert client.get(f"{raw_path}/history").json()["proposals"] == []
    wrong = client.put(
        endpoint, json={**payload, "confirmed_content_sha256": "0" * 64}, headers=headers
    )
    assert wrong.status_code == 409 and wrong.json()["backlog_preview"] == preview
    saved = client.put(
        endpoint,
        json={**payload, "confirmed_content_sha256": preview["content_sha256"]},
        headers=headers,
    )
    assert saved.status_code == 200, saved.text
    assert saved.json()["revision_number"] == 2
    assert saved.json()["content"] == preview["content"]
    history = client.get(f"{raw_path}/history").json()
    assert [row["revision_number"] for row in history["revisions"]] == [2, 1]
    assert history["proposals"] == []
    with Session(engine) as db:
        document = db.scalar(
            select(ProjectDocument).where(
                ProjectDocument.project_id == uuid.UUID(project_id),
                ProjectDocument.kind == "backlog",
            )
        )
        revisions = list(
            db.scalars(
                select(ProjectDocumentRevision)
                .where(ProjectDocumentRevision.document_id == document.id)
                .order_by(ProjectDocumentRevision.revision_number)
            )
        )
        assert len(revisions) == 2
        assert revisions[0].content == CASCADE_BACKLOG


@pytest.mark.parametrize("mode", ["task", "raw"])
def test_stale_confirmation_retains_original_intent_not_a_new_preview(
    client, account_factory, mode
):
    project_id = _setup(client, account_factory)
    endpoint, payload = _intent(client, project_id, mode)
    raw_path = f"/api/projects/{project_id}/documents/backlog"
    headers = _headers(client)
    preview = client.put(endpoint, json=payload, headers=headers).json()["backlog_preview"]
    winner = client.put(
        raw_path,
        json={
            "expected_revision": 1,
            "content": CASCADE_BACKLOG
            + "\n## [-] Task-10 — New dependent\n**Depends on:** Task-5\n",
        },
        headers=headers,
    )
    assert winner.status_code == 200
    stale = client.put(
        endpoint,
        json={**payload, "confirmed_content_sha256": preview["content_sha256"]},
        headers=headers,
    )
    assert stale.status_code == 409
    assert "backlog_preview" not in stale.json()
    assert stale.json()["latest"]["revision_number"] == 2
    assert "Task-10" in stale.json()["latest"]["content"]
    proposal = client.get(f"{raw_path}/proposals/{stale.json()['proposal_id']}").json()
    assert "## [-] Task-1" in proposal["content"]
    assert "## [ ] Task-2" in proposal["content"]
    assert "Task-10" not in proposal["content"]
    assert client.get(raw_path).json()["content"] == winner.json()["content"]


def test_raw_new_dependency_preview_and_explicit_complete_cascade(client, account_factory):
    project_id = _setup(client, account_factory)
    path = f"/api/projects/{project_id}/documents/backlog"
    content = CASCADE_BACKLOG.replace("**Depends on:** None", "**Depends on:** Task-8", 1)
    response = client.put(
        path, json={"expected_revision": 1, "content": content}, headers=_headers(client)
    )
    assert response.status_code == 409
    preview = response.json()["backlog_preview"]
    assert [task["id"] for task in preview["demoted_tasks"]] == ["Task-1", "Task-2", "Task-5"]
    # A human can also explicitly include every demotion in raw Markdown; no extras.
    saved = client.put(
        path, json={"expected_revision": 1, "content": preview["content"]}, headers=_headers(client)
    )
    assert saved.status_code == 200
    assert saved.json()["content"] == preview["content"]


def test_confirmation_rechecks_actor_after_rate_limit_commit(
    client, account_factory, engine, monkeypatch
):
    project_id = _setup(client, account_factory)
    endpoint, payload = _intent(client, project_id, "task")
    headers = _headers(client)
    preview = client.put(endpoint, json=payload, headers=headers).json()["backlog_preview"]

    def deactivate(db, **kwargs):
        decision = consume_rate_bucket(db, **kwargs)
        user = db.scalar(select(User).where(User.username == "cascade-owner"))
        user.is_active = False
        return decision

    monkeypatch.setattr(project_documents, "consume_rate_bucket", deactivate)
    response = client.put(
        endpoint,
        json={**payload, "confirmed_content_sha256": preview["content_sha256"]},
        headers=headers,
    )
    assert response.status_code == 401
    with Session(engine) as db:
        assert (
            db.scalar(
                select(ProjectDocument.head_revision_number).where(
                    ProjectDocument.project_id == uuid.UUID(project_id),
                    ProjectDocument.kind == "backlog",
                )
            )
            == 1
        )


def test_invalid_write_errors_do_not_echo_submitted_markdown(client, account_factory):
    project_id = _setup(client, account_factory)
    private = "Synthetic private body canary"
    raw = client.put(
        f"/api/projects/{project_id}/documents/backlog",
        json={"expected_revision": 1, "content": private + "\x00"},
        headers=_headers(client),
    )
    task = client.put(
        f"/api/projects/{project_id}/backlog/tasks/Task-1",
        json={"expected_revision": 1, "status": "-", "title": "Root", "body": private + "\x00"},
        headers=_headers(client),
    )
    assert raw.status_code == task.status_code == 422
    assert private not in raw.text and private not in task.text
