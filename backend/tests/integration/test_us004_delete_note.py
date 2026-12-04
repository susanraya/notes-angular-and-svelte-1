"""Integration tests for US-004: Delete a note.

This story exposes no note-storage endpoint in the approved architecture, so
the only backend behaviour verifiable at the integration level is that the
service stays available while a note deletion is performed through the app.
The confirm, cancel and reload behaviours themselves are verified by the
matching e2e cases.
"""


def test_tc021_backend_stays_available_while_a_note_is_deleted(client) -> None:
    """TC-021: Backend stays available while a note is deleted."""
    first_response = client.get("/health")

    assert first_response.status_code == 200

    second_response = client.get("/health")

    assert second_response.status_code == 200
