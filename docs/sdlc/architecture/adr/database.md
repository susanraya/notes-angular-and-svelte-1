<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-04

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Kept as a dormant, encrypted foundation for later opt-in sync/backup/export; stores no user or note data in this version, so nothing of the user leaves the device.

## Consequences

Running an idle database adds a small fixed cost with no current data; justified only as the safe base for explicitly-deferred features, so it is sized to the smallest dev instance.
<!-- sdlc:auto:end adr -->