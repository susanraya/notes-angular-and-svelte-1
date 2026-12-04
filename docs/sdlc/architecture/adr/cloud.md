<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-04

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Azure
- GCP

## Decision Outcome

Chosen option: AWS, because Hosts the static SPA (S3 + CloudFront), the Flask API and RDS PostgreSQL in the Mumbai ap-south-1 region for reliable, low-latency access for Indian users.

## Consequences

Region choice is a performance decision rather than a legal one here, since no personal data is stored or transmitted (NFR-006); in-country hosting is chosen for latency and future-proofing.
<!-- sdlc:auto:end adr -->