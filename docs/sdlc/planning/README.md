# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Create and edit notes: users can create plain-text notes (title and body) and edit existing ones, with changes saved automatically as they type.

No rich formatting, checklists, images, or attachments are supported (out of scope). Assumption: the body is plain text only.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Delete notes: users can delete a note they no longer need, with confirmation to prevent accidental loss.

Deletion is confirmed to prevent accidental loss.

**Related:** US-004

### EPIC-003 · approved · source: planning:EPIC-003

List and search notes: notes are presented newest-first, with a search box to find notes by text.

There are no tags or folders (out of scope).

**Related:** US-005, US-006

### EPIC-004 · approved · source: planning:EPIC-004

On-device storage and persistence: notes persist in the browser's own storage on a single device so they remain between visits.

Assumption: notes are stored using browser local storage (e.g. localStorage/IndexedDB); they are not synced or reachable from other devices, and clearing browser data loses the notes. No backup or export is provided in this version.

**Related:** US-007

### EPIC-005 · approved · source: planning:EPIC-005

Responsive English-language web experience: the app works in mobile and desktop browsers with a single-language English UI.

Assumption: no native mobile app and no localisation beyond English is required.

**Related:** US-008, US-009

### EPIC-006 · approved · source: planning:EPIC-006

Getting-started help: basic documentation so a new user understands how to use the app and how notes are stored.

**Related:** US-010

### EPIC-007 · approved · source: planning:EPIC-007

Privacy with no tracking: no analytics or third-party tracking is included; because notes stay only in the user's browser, DPDP consent/notice, data-residency and breach-notification obligations have minimal applicability.

Assumption: this remains true only while no server-side collection or transmission of personal data is introduced.

**Related:** US-011
<!-- sdlc:auto:end narrative -->
