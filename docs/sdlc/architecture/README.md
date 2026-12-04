# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-001 · approved · source: architecture:summary

Approved v1 architecture for a fully client-side, single-device notes app: all note data is created, edited, searched and auto-saved entirely in the browser (localStorage); nothing leaves the device.

Stack is a React 19 SPA (static assets, one origin), a minimal Flask 3.0 API on a separate origin used only for health/readiness (no note data flows through it), and a PostgreSQL 16 instance kept dormant as a foundation for an explicitly out-of-scope future opt-in backup/sync feature. Hosted on AWS in Mumbai (ap-south-1) for fast in-country delivery to Indian users. Because no personal data is collected or transmitted, India's DPDP consent/notice, residency and breach-notification duties are stated to have minimal applicability in this version -- this is disclosed to the user in the app and help.

### ARCH-002 · approved · source: architecture:component:web_frontend

Web frontend component: the Notes SPA (React 19) is the entire product surface -- create/edit/delete notes, newest-first list, search, debounced auto-save, saved indicator, responsive layout and getting-started help.

All logic runs on-device; the component persists notes to browser storage and sends no note content anywhere. Covers: create/edit/delete notes, newest-first list, search, debounced auto-save, a saved indicator, a responsive layout, and getting-started help content.

### ARCH-003 · approved · source: architecture:component:api_backend

API backend component: a minimal Flask 3.0 service that serves only a health endpoint and exists as the server-side origin reserved for future opt-in features.

Handles no note content and stores no personal data in this version. Its sole current responsibility is liveness/readiness checking; it is positioned as the future origin for opt-in backup/export/sync.

### ARCH-004 · approved · source: architecture:component:database

Database component: a PostgreSQL 16 instance kept as a dormant foundation, holding no user or note data in this version.

Reserved explicitly for the out-of-scope future of opt-in backup/sync. No schema beyond reservation is active; no data is written or read by the current application.

### ARCH-005 · approved · source: architecture:critical_path:create_edit_autosave

Critical path: creating/editing a note with debounced auto-save.

User types a title and plain-text body. A debounce timer fires on pause in typing, the note is written to browser storage, and a 'Saved' indicator is shown to the user. Empty title is allowed; in that case the list falls back to showing body text in place of the title.

### ARCH-006 · approved · source: architecture:critical_path:list_search

Critical path: listing notes newest-first and searching them.

On load, the list reads all notes from browser storage and sorts them by updated_at descending, rendering an empty state when there are none. Typing in the search box filters notes whose title or body contain the typed text, showing a no-results message when nothing matches. Clearing the search box restores the full newest-first list.

### ARCH-007 · approved · source: architecture:critical_path:persist_delete

Critical path: on-device persistence and deletion of notes.

Notes persist across visits in the same browser. Deleting a note asks for confirmation first: on confirm the note is removed, on cancel it is kept. A deleted note does not reappear after a page reload.

### ARCH-008 · approved · source: architecture:entities:note

Data model: the note entity is the sole modeled entity, stored client-side in browser storage.

Fields: id, title, body, created_at, updated_at. Used to drive newest-first ordering (via updated_at), search (title/body), auto-save writes, and delete behavior described in the critical paths.

### ARCH-009 · approved · source: architecture:endpoints:health

API surface in this version is limited to a single liveness/readiness endpoint.

GET /health -- Liveness/readiness probe for the Flask backend and its deployment. Returns no personal or note data. No other endpoints are defined in this version, consistent with the API handling no note content.

### ARCH-010 · approved · source: architecture:deployment_nodes

Three deployment nodes on AWS ap-south-1: a static SPA host, a containerized/PaaS Flask API, and a managed Postgres instance.

notes-spa: S3 static website + CloudFront (SPA origin), serving a static React 19 build produced by Vite. notes-api: Flask 3.0 on AWS (Elastic Beanstalk / ECS Fargate) behind its own ALB (API origin), running Python 3.12 with gunicorn. notes-db: Amazon RDS for PostgreSQL 16, running PostgreSQL 16, currently dormant/unused by the application.

### ARCH-011 · approved · source: architecture:tech:frontend

Frontend technology decision: React 19, chosen over Vue 3 and Svelte.

Delivers the entire product as an in-browser SPA: instant create/edit/delete, newest-first list, live search, debounced auto-save and a saved indicator, all against localStorage, with one responsive layout for mobile and desktop. Built as a Vite SPA reading VITE_API_BASE_URL.

### ARCH-012 · approved · source: architecture:tech:backend

Backend technology decision: Flask 3.0, chosen over FastAPI and Django.

Hosts a minimal health endpoint and stands as the server-side origin ready for the out-of-scope future of opt-in backup/sync. Handles no note content today, keeping the privacy promise intact.

### ARCH-013 · approved · source: architecture:tech:database

Database technology decision: PostgreSQL 16, chosen over MySQL and SQLite.

Kept as a dormant, encrypted foundation for later opt-in sync/backup/export; stores no user or note data in this version, so nothing of the user's content leaves the device.

### ARCH-014 · approved · source: architecture:tech:cloud

Cloud provider decision: AWS, chosen over Azure and GCP.

Hosts the static SPA (S3 + CloudFront), the Flask API and RDS PostgreSQL in the Mumbai (ap-south-1) region for reliable, low-latency access for Indian users.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web_frontend | Notes SPA | React 19 | The entire product: create/edit/delete notes, newest-first list, search, debounced auto-save, saved indicator, responsive layout, getting-started help, and persistence to browser storage. Performs all logic on-device and sends no note content anywhere. | api_backend |
| api_backend | Minimal API / static host backend | Flask 3.0 | Serves a health endpoint and exists as the server-side origin for future opt-in features (backup/export/sync). Handles no note content and stores no personal data in this version. | database |
| database | Reserved relational store | PostgreSQL 16 | PostgreSQL instance kept as a dormant foundation; holds no user or note data in this version. Reserved for the explicitly out-of-scope future of opt-in backup/sync. | — |

```mermaid
graph TD
  c_web_frontend["Notes SPA"]
  c_api_backend["Minimal API / static host backend"]
  c_database["Reserved relational store"]
  c_web_frontend --> c_api_backend
  c_api_backend --> c_database
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Create/edit a note with debounced auto-save

User types a title and plain-text body. A debounce timer fires on pause, the note is written to browser storage, and a 'Saved' indicator is shown. Empty title is allowed and the list falls back to body text.

- **Components:** web_frontend
- **Modules:** NoteEditor, useAutoSave, notesRepository (localStorage)
- **Key functions:** saveNote(note), useAutoSave(noteId, draft, delayMs), upsertNote(note), touchUpdatedAt(noteId)

```mermaid
sequenceDiagram
  participant U as User
  participant E as NoteEditor
  participant A as useAutoSave
  participant R as notesRepository
  U->>E: type title/body
  E->>A: draft changed
  A->>A: debounce pause
  A->>R: upsertNote(draft)
  R->>R: write to localStorage, set updated_at
  R-->>E: saved ok
  E-->>U: show Saved indicator
```

### List newest-first and search

On load the list reads all notes from browser storage, sorts by updated_at descending, and renders an empty state when there are none. Typing in search filters notes whose title or body contain the text, showing a no-results message when empty, and clearing search restores the full newest-first list.

- **Components:** web_frontend
- **Modules:** NotesList, SearchBox, notesRepository (localStorage), notesQuery
- **Key functions:** listNotes(), sortByUpdatedDesc(notes), filterByText(notes, query)

```mermaid
sequenceDiagram
  participant U as User
  participant S as SearchBox
  participant L as NotesList
  participant R as notesRepository
  U->>L: open app
  L->>R: listNotes()
  R-->>L: notes[]
  L->>L: sortByUpdatedDesc then render
  U->>S: type query
  S->>L: query changed
  L->>L: filterByText then render or show no-results
```

### Persist and delete on-device

Notes persist across visits in the same browser. Delete asks for confirmation, removes the note on confirm, keeps it on cancel, and the deleted note does not reappear after reload.

- **Components:** web_frontend
- **Modules:** NoteItem, ConfirmDialog, notesRepository (localStorage)
- **Key functions:** loadAllOnStartup(), deleteNote(noteId), confirmDelete(noteId)

```mermaid
sequenceDiagram
  participant U as User
  participant I as NoteItem
  participant C as ConfirmDialog
  participant R as notesRepository
  U->>I: choose delete
  I->>C: open confirm
  U->>C: confirm
  C->>R: deleteNote(noteId)
  R->>R: remove from localStorage
  R-->>I: updated list
  I-->>U: note gone, stays gone after reload
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| notes-spa | S3 static website + CloudFront (SPA origin) | Static React 19 build (Vite), served to browsers | CDN edge caching; effectively unlimited for static assets | dev |
| notes-api | Flask 3.0 on AWS (Elastic Beanstalk / ECS Fargate) behind its own ALB (API origin) | Python 3.12 + gunicorn | 1 small task in dev; horizontal behind ALB if ever needed | dev |
| notes-db | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single small instance (db.t4g.micro) in dev; dormant/no user data | dev |

| Source | Target | Protocol |
|---|---|---|
| notes-spa | notes-api | HTTPS |
| notes-api | notes-db | TCP/5432 (TLS) |

```mermaid
graph LR
  n_notes_spa["notes-spa<br/>S3 static website + CloudFront (SPA origin)"]
  n_notes_api["notes-api<br/>Flask 3.0 on AWS (Elastic Beanstalk / ECS Fargate) behind its own ALB (API origin)"]
  n_notes_db["notes-db<br/>Amazon RDS for PostgreSQL 16"]
  n_notes_spa -->|"HTTPS"| n_notes_api
  n_notes_api -->|"TCP/5432 (TLS)"| n_notes_db
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | Flask 3.0 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
