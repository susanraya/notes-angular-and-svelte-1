# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECHSTACK · approved · source: requirements:v1

Product owner approved a fixed technology stack: Flask 3.0 backend, AWS cloud hosting, PostgreSQL 16 database, React 19 frontend. Teams must design against exactly these, no substitutions.

- Backend: Flask 3.0.
- Cloud: AWS -- hosts the web app for Indian users, with an optional Mumbai region for in-country hosting; rationale notes that since no personal data leaves the device, DPDP residency/breach-notification duties have little bearing on hosting choice.
- Database: PostgreSQL 16 -- not used to hold user data today (notes are stored entirely in-browser); kept in place as a safe foundation for a possible future opt-in backup/export/cross-device sync feature, which is explicitly out of scope now.
- Frontend: React 19 -- chosen for instant in-page interactions (create/edit/delete/search/list, auto-save) and a single responsive layout for mobile and desktop; no framework was mandated by assumptions, so this was the default pick for a self-contained app.

### REQ-SCOPE · approved · source: requirements:v1

Defines delivery scope as lightweight, with explicit in-scope capabilities and explicit exclusions.

In scope: create note (title + plain-text body), edit note, delete note, notes list newest-first, search notes by text, auto-save while typing, responsive layout for mobile/desktop, on-device persistent storage, basic getting-started help, notes stored in browser-only storage on a single device, English-only UI, no analytics/third-party tracking.
Out of scope -- not to be designed or built: rich text formatting, checklists, image/file attachments; tags and folders; user accounts, login, and cross-device sync of notes.

### REQ-FEAT-WRITING · approved · source: requirements:v1 (Writing notes)

Covers creating, editing, auto-saving, and deleting notes.

- Create a note: title + plain-text body captured exactly as typed; rich formatting/checklists/images/attachments not offered (plain text only); empty title still saves and the note appears in the list using its body text.
- Edit a note: user can change title or body of an existing note; the note shows updated text; reopening later always shows the most recently saved version.
- Auto-save while typing: content is saved automatically when the user pauses or stops typing, without a save button, so work survives navigating away and back; a saved indication confirms storage.
- Delete a note: user can delete a note after confirming; confirmed deletion removes it from the list; cancelling the prompt leaves the note unchanged; a deleted note does not reappear after reload.

**Related:** REQ-SCOPE

### REQ-FEAT-FINDING · approved · source: requirements:v1 (Finding notes)

Covers the notes list ordering and text search.

- Notes list newest first: all notes shown in a list, most recently created or updated note at top; selecting a note opens it for viewing/editing; an empty state invites creating the first note when none exist.
- Search notes by text: typing in the search box filters to notes whose title or body contain the search text; a clear no-results message appears when nothing matches; clearing the box restores the full list ordered newest first.

**Related:** REQ-SCOPE

### REQ-FEAT-STORAGE · approved · source: requirements:v1 (Notes storage)

Notes persist in the browser's own storage between visits, with no account or server, and are not shared across browsers/devices.

Notes are saved in the browser's own storage so they remain when the user returns in the same browser on the same device without an account or server. Notes are not present in other browsers or on other devices.

**Related:** REQ-SCOPE

### REQ-FEAT-APPEXP · approved · source: requirements:v1 (App experience)

Covers responsive layout and the English-only interface.

- Responsive layout: notes list, editor and search adapt to screen size for comfortable use on phones and computers; layout uses larger screens appropriately and adjusts on device rotation or window resize.
- English interface: all labels, buttons and messages shown in English; no other language option offered in this version.

**Related:** REQ-SCOPE

### REQ-FEAT-HELPPRIVACY · approved · source: requirements:v1 (Help & privacy)

Covers getting-started help documentation and the no-tracking/no-analytics privacy stance.

- Getting-started help: concise guidance on how to create, edit, delete, list and search notes; a storage section clarifies notes live only in this browser on this device, are not synced, and are lost if browser data is cleared.
- No analytics or tracking: no analytics or third-party tracking included; no note content is sent anywhere; how data is handled is made clear to the user, keeping notes private on the device.

**Related:** REQ-SCOPE

### NFR-001 · approved · source: requirements:NFR-001

Privacy quality requirement: all note content and activity stay on the device with no server-sent data or tracking requests.

All note content stays in the user's own browser; the app sends no note content or personal data to any server and makes no analytics or third-party tracking requests, which a user can confirm by inspecting network activity.

**Related:** REQ-FEAT-HELPPRIVACY

### NFR-002 · approved · source: requirements:NFR-002

Compatibility quality requirement: core actions work the same across current mobile and desktop browsers.

The app works in current mobile and desktop web browsers, keeping the same core actions (create, edit, delete, list and search) available on both.

**Related:** REQ-FEAT-APPEXP

### NFR-003 · approved · source: requirements:NFR-003

Usability quality requirement: layout stays usable without horizontal scrolling and adapts to orientation/size changes.

The notes list, editor and search remain usable and readable without horizontal scrolling on a mobile screen, and the layout adjusts when the device rotates or the browser window is resized.

**Related:** REQ-FEAT-APPEXP

### NFR-004 · approved · source: requirements:NFR-004

Availability quality requirement (accepted risk): notes exist only in one browser with no backup, export, or sync -- permanent loss is possible.

Notes are kept only in one browser on one device with no server, backup, export or cross-device sync, so they are not reachable elsewhere and are permanently lost if the user clears their browser data. Marked as an accepted risk.

**Related:** REQ-FEAT-STORAGE

### NFR-005 · approved · source: requirements:NFR-005

Usability quality requirement (accepted risk): interface is English-only with no localization in this version.

The interface is presented in English only, with no other language option offered in this version. Marked as an accepted risk.

**Related:** REQ-FEAT-APPEXP

### NFR-006 · approved · source: requirements:NFR-006

DPDP Act 2023: notice/consent, data-residency and breach-notification duties -- treated as minimally applicable since no personal data is collected or sent to a server. Marked as an accepted risk.

DPDP Act: India's consent/notice, data-residency and breach-notification duties are treated as having minimal applicability because no personal data is collected or transmitted to a server; this holds only while no server-side collection or transmission is introduced. For a human to confirm: this is not a legal determination, and the assumption breaks if any server-side storage, sync, or analytics is added later (also relevant: CERT-In 6-hour incident reporting and 180-day log retention would apply once any server-side component handling data exists).

**Related:** REQ-FEAT-HELPPRIVACY, REQ-TECHSTACK
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-04

**Capabilities in scope:** Create a note (title and plain-text body), Edit an existing note, Delete a note, Notes list ordered newest first, Search notes by their text, Auto-save while typing, Responsive layout for mobile and desktop browsers, On-device note storage that persists between visits, Basic getting-started help documentation, Notes kept in the browser's own storage on a single device, English-only user interface, No analytics or third-party tracking

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Flask | — |
| cloud | AWS | You need somewhere to host the web app so people in India can open it in a browser; AWS is the available option and runs reliably for Indian users, with a Mumbai region if you want hosting physically in-country. Because no personal data leaves the device, India's DPDP residency and breach-notification duties have little bearing on where you host. |
| database | PostgreSQL | Your design deliberately stores every note in the user's browser, so there is no user data for a database to hold. PostgreSQL is the only option here and is a safe foundation to keep in place for the day you might add opt-in backup, export or cross-device sync — the features you explicitly left out for now. |
| frontend | React | Your whole product lives in the browser: create, edit, delete, list-newest-first and search all run on the user's device against notes kept in local storage, with auto-save as they type. React handles exactly this kind of instant, in-page interaction, and renders one responsive layout that adapts to both mobile and desktop as you asked. No assumption named a framework, so this is the sensible default for a self-contained app like yours. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Create and edit notes

Users can create plain-text notes (title and body) and edit existing ones, with changes saved automatically as they type. No rich formatting, checklists, images, or attachments are supported (out of scope). Assumption: the body is plain text only.

### US-001: Create a new plain-text note

**Priority:** critical

> As a notes app user, I want to create a new note with a title and a plain-text body, so that I can capture a thought or piece of information quickly.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the notes app with no note open | I choose to create a new note and type a title and body text | a new note is created containing exactly the title and plain-text body I entered |
| AC-002 | I am creating a new note | I attempt to apply rich formatting, checklists, images, or attachments | no such options are available and the note accepts plain text only |
| AC-003 | I create a note leaving the title empty but entering body text | the note is saved | the note is created and displayed in the list using its body text, without blocking me from saving |

### US-002: Edit an existing note

**Priority:** critical

> As a notes app user, I want to open an existing note and change its title or body, so that I can keep my notes up to date.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have at least one existing note | I open that note and change its title or body text | the note shows my updated title and body |
| AC-005 | I have edited a note | I reopen the same note later | the most recent saved version of the title and body is shown |

### US-003: Auto-save notes while typing

**Priority:** high

> As a notes app user, I want my note to be saved automatically as I type, so that I do not lose my work and do not have to press a save button.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I am typing in the title or body of a note | I pause or stop typing | the current content is saved automatically without me taking any further action |
| AC-007 | I have been typing in a note and auto-save has occurred | I navigate away from the note and return to it | the latest content I typed is present |
| AC-008 | my note content has just been auto-saved | I look at the note | an indication that the note is saved is shown to confirm my work is stored |

## EPIC-002: Delete notes

Users can delete a note they no longer need. Deletion is confirmed to prevent accidental loss.

### US-004: Delete a note

**Priority:** high

> As a notes app user, I want to delete a note I no longer need, so that my list stays free of notes I do not want.

| ID | Given | When | Then |
|---|---|---|---|
| AC-009 | I have an existing note | I choose to delete it and confirm the deletion | the note is removed and no longer appears in the notes list |
| AC-010 | I start deleting a note | I cancel the confirmation prompt | the note is kept and remains in the notes list unchanged |
| AC-011 | I have deleted a note | I reload the app | the deleted note does not reappear |

## EPIC-003: List and search notes

Notes are presented as a list ordered newest first, with a search box to find notes by their text. There are no tags or folders (out of scope).

### US-005: View notes list newest first

**Priority:** critical

> As a notes app user, I want to see all my notes in a list with the newest first, so that I can find and open my most recent notes quickly.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I have several notes created or edited at different times | I open the notes list | the notes are shown ordered with the most recently created or updated note at the top |
| AC-013 | I have no notes yet | I open the notes list | an empty state is shown inviting me to create my first note |
| AC-014 | I am viewing the notes list | I select a note from the list | that note opens for viewing and editing |

### US-006: Search notes by text

**Priority:** high

> As a notes app user, I want to search my notes by typing text, so that I can find a specific note without scrolling the whole list.

| ID | Given | When | Then |
|---|---|---|---|
| AC-015 | I have notes whose title or body contain a word I search for | I type that word into the search box | the list shows only the notes whose title or body contain the search text |
| AC-016 | I have searched and no note matches my search text | the search completes | a clear no-results message is shown |
| AC-017 | I have an active search | I clear the search box | the full notes list, newest first, is shown again |

## EPIC-004: On-device storage and persistence

Notes are persisted in the browser's own storage on a single device so they remain between visits. Assumption: notes are stored using browser local storage (e.g. localStorage/IndexedDB); they are not synced or reachable from other devices, and clearing browser data loses the notes. No backup or export is provided in this version.

### US-007: Persist notes between visits on the same device and browser

**Priority:** critical

> As a notes app user, I want my notes to still be there when I come back, so that I can rely on the app to keep my notes without an account or server.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I have created notes in a browser on a device | I close the browser and reopen the app later in the same browser on the same device | all my previously saved notes are still present |
| AC-019 | my notes are stored in this browser | I open the app in a different browser or on a different device | my notes are not present there, because notes are stored only in this browser on this device and are not synced |
| AC-020 | I am using the app | I am informed about how notes are stored | the app makes clear that notes live only in this browser and that clearing browser data will remove them |

## EPIC-005: Responsive English-language web experience

The app is delivered as a responsive web app that works in mobile and desktop browsers, with a single-language English user interface. Assumption: no native mobile app and no localisation beyond English is required.

### US-008: Use the app on mobile and desktop browsers

**Priority:** high

> As a notes app user, I want the layout to adapt to my screen size, so that I can use the app comfortably on a phone or a computer.

| ID | Given | When | Then |
|---|---|---|---|
| AC-021 | I open the app on a mobile browser | the app loads | the notes list, editor, and search are usable and readable without horizontal scrolling |
| AC-022 | I open the app on a desktop browser | the app loads | the layout uses the larger screen appropriately while keeping the same core actions available |
| AC-023 | I rotate my mobile device or resize the browser window | the viewport changes | the layout adjusts to remain usable |

### US-009: English-only user interface

**Priority:** low

> As a notes app user, I want the interface to be presented in English, so that I have a clear, consistent experience.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | I use any part of the app | I read labels, buttons, and messages | all interface text is in English, with no other language option offered in this version |

## EPIC-006: Getting-started help

Basic getting-started help documentation so a new user understands how to use the app and how notes are stored.

### US-010: Access getting-started help

**Priority:** medium

> As a new notes app user, I want basic help explaining how to use the app, so that I can start creating, finding, and managing notes without confusion.

| ID | Given | When | Then |
|---|---|---|---|
| AC-025 | I am using the app | I open the getting-started help | I see concise guidance on how to create, edit, delete, list, and search notes |
| AC-026 | I am reading the getting-started help | I review the storage section | it explains that notes are kept only in this browser on this device, are not synced, and are lost if browser data is cleared |

## EPIC-007: Privacy with no tracking

No analytics or third-party tracking is included. Because notes stay only in the user's browser with no personal data sent to a server, India's DPDP Act consent/notice, data-residency, and breach-notification obligations have minimal applicability. Assumption: this remains true only while no server-side collection or transmission of personal data is introduced.

### US-011: No analytics or third-party tracking

**Priority:** high

> As a privacy-conscious notes app user, I want the app not to track me or send my data anywhere, so that I can trust that my notes stay private on my device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-027 | I use the app to create, edit, delete, or search notes | I inspect the app's network activity | no analytics or third-party tracking requests are made and no note content leaves the device |
| AC-028 | I am using the app | I review how my data is handled | it is clear that no personal data is collected or transmitted to a server, so DPDP consent/notice, data-residency, and breach-notification duties have minimal applicability in this version |
<!-- sdlc:auto:end epics -->
