# Data Model

<!-- sdlc:auto:start entities -->
### note

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid (string) | True | — | False |
| title | text | False | — | True |
| body | text | False | — | False |
| created_at | timestamp (ISO-8601 string) | False | — | False |
| updated_at | timestamp (ISO-8601 string) | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
_No relationships recorded._
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  note {
    uuid__string_ id PK
    text title
    text body
    timestamp__ISO_8601_string_ created_at
    timestamp__ISO_8601_string_ updated_at
  }
```
<!-- sdlc:auto:end er-diagram -->
