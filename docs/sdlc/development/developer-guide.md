# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `130e149` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This is a generated two-app monorepo called 'notes angular and svelte 1': a React 19 + Vite single-page frontend containing the approved, reviewed UI screens running on seeded sample data, and a Flask 3.0 backend that currently only exposes a health-check endpoint because no backend architecture had been approved yet. The frontend talks to the backend via a shared fetch helper (src/lib/api.ts) that is wired up but not yet called by any screen. The backend uses SQLAlchemy with a SQLite database by default (switchable to PostgreSQL via DATABASE_URL), and the repo also ships a docker-compose file for a Postgres 16 container plus Dockerfiles/configs for CI-style checks (ESLint, Prettier, Vitest, Playwright, ruff, pytest).
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for Vite 6 / React 19 tooling)
- npm
- Python 3.12
- pip
- Docker and Docker Compose (optional, for the Postgres database service)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository
2. cd frontend && npm install
3. cd backend && pip install -r requirements.txt
4. (Optional) docker-compose up db -d to start the Postgres 16 database defined in docker-compose.yml
5. (Optional) Set DATABASE_URL to point the backend at Postgres instead of the default SQLite file
6. (Optional) Set ALLOWED_ORIGINS on the backend if the frontend runs on a non-default origin, and VITE_API_BASE_URL / VITE_API_PROJECT_ID on the frontend to point at the backend
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `cd frontend && npm run dev` | Starts the Vite dev server for the React SPA |
| backend dev | `cd backend && flask --app app run --debug` | Starts the Flask backend in debug mode (serves /health) |
| frontend build | `cd frontend && npm run build` | Bundles the frontend app with Vite (does not typecheck) |
| frontend preview | `cd frontend && npm run preview` | Serves the built frontend bundle locally |
| db up | `docker-compose up db` | Starts the Postgres 16 database container |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `.devcontainer` | VS Code devcontainer configuration |
| `.quorq` | Platform metadata/handoff file for the Quorq SDLC tooling |
| `backend` | Flask backend service |
| `backend/app` | Application factory, database setup, models, and route blueprints |
| `backend/tests` | Unit and integration tests for the backend |
| `frontend` | React + Vite single-page application |
| `frontend/src` | Frontend source: components, screens, lib (api client, ui, icons), styles |
| `frontend/e2e` | Playwright end-to-end acceptance tests |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend uses the Flask application-factory pattern (create_app) with one blueprint per architecture component that owns endpoints
- Backend models inherit from a shared SQLAlchemy DeclarativeBase (app/database.py); tables are created via Base.metadata.create_all on startup (no migrations yet)
- Backend database defaults to SQLite and is swapped for PostgreSQL purely via the DATABASE_URL env var
- Frontend screens live under src/screens (one module per approved screen) and currently render seeded sample data rather than calling the API
- Frontend API access is centralized in src/lib/api.ts (apiFetch helper, bearer auth via session token or shared project id)
- Frontend component tests are colocated beside the components/screens they cover and run under jsdom via Vitest
- Path alias '@' maps to frontend/src (configured in tsconfig.json and vite.config.ts)
- Linting/formatting enforced via ESLint (frontend) and ruff (backend); Prettier formats the frontend
- Test and coverage reports are written to a fixed reports/junit folder for platform consumption
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| frontend unit tests | `cd frontend && npm test` | Runs Vitest component tests under jsdom |
| frontend lint | `cd frontend && npm run lint` | Runs ESLint over the frontend codebase |
| frontend typecheck | `cd frontend && npm run typecheck` | Runs tsc --noEmit to typecheck the frontend |
| frontend format check | `cd frontend && npm run format:check` | Checks formatting with Prettier |
| frontend e2e | `cd frontend && npm run test:e2e` | Runs Playwright acceptance tests from the e2e/ folder (boots backend and frontend locally unless E2E_BASE_URL is set) |
| backend tests | `cd backend && pytest` | Runs backend unit and integration tests |
| backend lint | `cd backend && ruff check .` | Lints the backend Python code |
| backend format | `cd backend && ruff format .` | Formats the backend Python code |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Frontend calls to the backend fail with a CORS error in the browser | Set ALLOWED_ORIGINS on the backend to include the frontend's origin, or rely on the built-in defaults (http://localhost:5173, http://127.0.0.1:5173) during local development |
| `pytest` run from backend/ fails to import app | pytest.ini sets pythonpath = . so pytest must be run from the backend/ directory |
| `npm run test:e2e` fails because no browser is installed | Run `npm run test:e2e:install` first to fetch the Chromium browser for Playwright |
| Playwright's local webServer step for the backend fails to start | Playwright expects a .venv/bin/python interpreter in backend/; create a virtualenv there and install backend/requirements.txt into it, or set E2E_BASE_URL to run against an already-deployed app instead |
| Backend database changes don't appear expected (e.g. after editing models.py) | There are no migrations yet; tables are created from models on startup via Base.metadata.create_all, so drop/recreate the SQLite file (app.db) or the Postgres database to pick up schema changes |
<!-- sdlc:auto:end troubleshooting -->
