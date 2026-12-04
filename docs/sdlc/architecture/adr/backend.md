<!-- sdlc:auto:start adr -->
# ADR-0002: Use Flask 3.0 for Backend

Status: Accepted  
Date: 2026-12-04

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Flask 3.0
- FastAPI
- Django

## Decision Outcome

Chosen option: Flask 3.0, because Hosts a minimal health endpoint and stands as the server-side origin ready for the out-of-scope future of opt-in backup/sync; it handles no note content today, keeping the privacy promise intact.

## Consequences

The backend is intentionally near-empty in this version; its value is as the retained foundation named in the approved stack, so it is kept lightweight rather than removed.
<!-- sdlc:auto:end adr -->