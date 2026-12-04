"""Integration tests for US-001: Create a new plain-text note.

This story exposes no note-storage endpoint in the approved architecture, so
the only backend behaviour verifiable at the integration level is that the
service is reachable and healthy while each flow takes place. The creation,
plain-text-only enforcement and empty-title display behaviour themselves are
verified by the matching e2e cases.
"""


def test_tc014_backend_is_reachable_before_a_note_is_saved(client) -> None:
    """TC-014: Backend is reachable before a note is saved."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.get_json()["status"] == "ok"


def test_tc016_backend_is_reachable_while_editor_enforces_plain_text_only(
    client,
) -> None:
    """TC-016: Backend is reachable while the editor enforces plain text only."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.get_json()["status"] == "ok"


def test_tc018_backend_is_reachable_while_saving_note_with_empty_title(
    client,
) -> None:
    """TC-018: Backend is reachable while saving a note with an empty title."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.get_json()["status"] == "ok"
