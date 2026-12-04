# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Lets users create and edit plain-text notes (title and body) with changes captured as they type.

Goal: support creating new plain-text notes and editing existing ones. Rich formatting, checklists, images, and attachments are explicitly out of scope; body is plain text only.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Lets users delete notes they no longer need, with a confirmation step to prevent accidental loss.

Goal: provide note deletion with a confirmation prompt so accidental deletions are preventable.

**Related:** US-004

### EPIC-003 · approved · source: planning:EPIC-003

Presents notes as a newest-first list with a search box to find notes by text.

Goal: list notes newest-first and allow finding notes via a text search box. Tags and folders are explicitly out of scope.

**Related:** US-005, US-006

### EPIC-004 · approved · source: planning:EPIC-004

Persists notes in the browser's own storage on a single device so they survive between visits.

Goal: keep notes available between visits using on-device browser storage (e.g. localStorage/IndexedDB), with no sync across devices/browsers and no backup or export in this version. Clearing browser data loses the notes.

**Related:** US-007

### EPIC-005 · approved · source: planning:EPIC-005

Delivers the app as a responsive, English-only web experience across mobile and desktop browsers.

Goal: provide a responsive web app layout that adapts to mobile and desktop browsers, with a single-language English interface. No native mobile app or localisation beyond English is planned.

**Related:** US-008, US-009

### EPIC-006 · approved · source: planning:EPIC-006

Provides basic getting-started help so new users understand how to use and rely on the app.

Goal: give new users concise guidance on creating, editing, deleting, listing, and searching notes, and on how/where notes are stored.

**Related:** US-010

### EPIC-007 · approved · source: planning:EPIC-007

Ensures the app includes no analytics or third-party tracking, keeping notes private on-device.

Goal: exclude analytics/third-party tracking so no note content or personal data leaves the device. Because no personal data is collected or transmitted, India's DPDP Act consent/notice, data-residency, and breach-notification obligations have minimal applicability in this version -- this is noted for human confirmation, not legal advice.

**Related:** US-011

### SPRINT-1 · approved · source: planning:Sprint 1

Sprint 1 goal: build the local persistence layer plus core note CRUD, listing and search, with English-only copy.

Goal: Local persistence layer plus core note CRUD, listing and search, with English-only copy. Capacity: 20 points. Plan version: 1, status approved. The input provides a single backlog item list (EPIC-001..EPIC-007 and US-001..US-011 with points/roles) without explicitly tagging which items are assigned to Sprint 1 versus Sprint 2, so per-item sprint membership cannot be stated here without guessing.

### SPRINT-2 · approved · source: planning:Sprint 2

Sprint 2 goal: deliver auto-save, responsive layout polish, getting-started help, and privacy verification.

Goal: Auto-save, responsive layout polish, getting-started help, and privacy verification. Capacity: 20 points. Plan version: 1, status approved. As with Sprint 1, the input's backlog item list is not explicitly split per sprint, so item-to-sprint assignment is not documented here to avoid fabricating a mapping.
<!-- sdlc:auto:end narrative -->
