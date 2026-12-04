"""Integration tests for US-006: Search notes by text.

This story exposes no note-storage or search endpoint in the approved
architecture, so the only backend behaviour verifiable at the integration
level is that the service is reachable and healthy while each flow takes
place. The search filtering, no-results message and restore-on-clear
behaviour themselves are verified by the matching e2e cases.
"""


def test_tc008_backend_is_reachable_before_text_search(client) -> None:
    """TC-008: Backend availability as a precondition for text search."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.get_json()["status"] == "ok"


def test_tc010_backend_is_reachable_before_an_unmatched_search(client) -> None:
    """TC-010: Backend availability as a precondition for an unmatched search."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.get_json()["status"] == "ok"


def test_tc012_backend_is_reachable_before_clearing_a_search(client) -> None:
    """TC-012: Backend availability as a precondition for clearing a search."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.get_json()["status"] == "ok"
