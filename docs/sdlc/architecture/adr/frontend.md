<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-04

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue 3
- Svelte

## Decision Outcome

Chosen option: React 19, because Delivers the entire product as an in-browser SPA: instant create/edit/delete, newest-first list, live search, debounced auto-save and a saved indicator, all against localStorage, with one responsive layout for mobile and desktop. Built as a Vite SPA reading VITE_API_BASE_URL.

## Consequences

A client-only app means no server-side rendering and notes are confined to one browser (accepted risk NFR-004); this is exactly the intended behaviour.
<!-- sdlc:auto:end adr -->