"""Integration tests for US-007: Persist notes between visits on the same
device and browser.

This story exposes no note-storage endpoint in the approved architecture:
notes are kept only in the browser, with no server-side storage, backup or
sync. The only backend behaviour verifiable at the integration level is that
the service is stateless and holds no note content or personal data, which
supports (but does not itself prove) that persistence is handled entirely on
the client and that notes cannot be synced across browsers or devices.
"""

import time


def test_tc028_backend_stays_stateless_across_two_checks_separated_in_time(
    client,
) -> None:
    """TC-028: Backend stays stateless across two checks separated in time."""
    first = client.get("/health")

    assert first.status_code == 200
    first_body = first.get_json()
    assert first_body["status"] == "ok"
    assert "note" not in first_body
    assert "notes" not in first_body
    assert "session" not in first_body

    time.sleep(1)

    second = client.get("/health")

    assert second.status_code == 200
    second_body = second.get_json()
    assert second_body["status"] == "ok"
    assert "note" not in second_body
    assert "notes" not in second_body
    assert "session" not in second_body
    assert second_body == first_body


def test_tc030_health_check_gives_same_stateless_result_on_two_independent_calls(
    client,
) -> None:
    """TC-030: Health check gives the same stateless result on two independent calls."""
    first = client.get("/health")

    assert first.status_code == 200
    first_body = first.get_json()
    assert first_body["status"] == "ok"
    assert "note" not in first_body
    assert "notes" not in first_body

    second = client.get("/health")

    assert second.status_code == 200
    second_body = second.get_json()
    assert second_body["status"] == "ok"
    assert "note" not in second_body
    assert "notes" not in second_body
    assert second_body == first_body


def test_tc032_backend_confirms_no_note_or_personal_data_is_sent(client) -> None:
    """TC-032: Backend confirms no note or personal data is sent, supporting
    the app's disclosure."""
    response = client.get("/health")

    assert response.status_code == 200
    body = response.get_json()
    assert body == {"status": "ok"}
    assert "note" not in body
    assert "notes" not in body
    assert "analytics" not in body
    assert "tracking" not in body
