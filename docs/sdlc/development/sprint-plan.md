# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Local persistence layer plus core note CRUD, listing and search, with English-only copy

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Create a new plain-text note | 3 | frontend-agent | US-007 |
| US-002 | Story | Edit an existing note | 3 | frontend-agent | US-001 |
| US-004 | Story | Delete a note | 2 | frontend-agent | US-001 |
| US-005 | Story | View notes list newest first | 3 | frontend-agent | US-007 |
| US-006 | Story | Search notes by text | 3 | frontend-agent | US-005 |
| US-007 | Story | Persist notes between visits on the same device and browser | 5 | frontend-agent | — |
| US-009 | Story | English-only user interface | 1 | frontend-agent | — |

## Sprint 2: Sprint 2

Auto-save, responsive layout polish, getting-started help, and privacy verification

Capacity: 20 points · Committed: 14

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-003 | Story | Auto-save notes while typing | 5 | frontend-agent | US-001, US-002 |
| US-008 | Story | Use the app on mobile and desktop browsers | 5 | frontend-agent | US-001, US-005, US-006 |
| US-010 | Story | Access getting-started help | 2 | frontend-agent | US-001, US-005, US-006 |
| US-011 | Story | No analytics or third-party tracking | 2 | security-agent | — |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
