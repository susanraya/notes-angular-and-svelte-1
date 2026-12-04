"""Integration tests for US-002: Edit an existing note.

This story exposes no note-specific endpoint in the approved architecture, so
the only backend behaviour verifiable at the integration level is that the
service is reachable and healthy while a note is edited. The actual editing,
display-of-update and reload-shows-latest-version behaviour (AC-004, AC-005)
are verified by the matching e2e cases.
"""


def test_tc006_backend_is_reachable_while_editing_a_note(client) -> None:
    """TC-006: Backend is reachable while editing a note."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.get_json()["status"] == "ok"
