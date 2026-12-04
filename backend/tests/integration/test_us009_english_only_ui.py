"""Integration tests for US-009: English-only user interface.

AC-024: all interface text is in English, with no other language option offered.
"""

from app import create_app

client = create_app().test_client()


def test_tc003_health_check_response_is_in_english() -> None:
    """GET /health with no special headers returns a successful, English response."""
    response = client.get("/health")

    assert response.status_code == 200

    body = response.get_json()
    assert body == {"status": "ok"}


def test_tc004_health_check_response_stays_in_english_when_another_language_is_requested() -> None:
    """Requesting French via Accept-Language must not change the response language."""
    response = client.get("/health", headers={"Accept-Language": "fr-FR"})

    assert response.status_code == 200

    body = response.get_json()
    assert body == {"status": "ok"}
