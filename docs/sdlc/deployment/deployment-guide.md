# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| notes-spa | S3 static website + CloudFront (SPA origin) | Static React 19 build (Vite), served to browsers | CDN edge caching; effectively unlimited for static assets | dev |
| notes-api | Flask 3.0 on AWS (Elastic Beanstalk / ECS Fargate) behind its own ALB (API origin) | Python 3.12 + gunicorn | 1 small task in dev; horizontal behind ALB if ever needed | dev |
| notes-db | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single small instance (db.t4g.micro) in dev; dormant/no user data | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
_Not deployed yet._
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_notes_spa["notes-spa<br/>S3 static website + CloudFront (SPA origin)"]
  n_notes_api["notes-api<br/>Flask 3.0 on AWS (Elastic Beanstalk / ECS Fargate) behind its own ALB (API origin)"]
  n_notes_db["notes-db<br/>Amazon RDS for PostgreSQL 16"]
  n_notes_spa -->|"HTTPS"| n_notes_api
  n_notes_api -->|"TCP/5432 (TLS)"| n_notes_db
```
<!-- sdlc:auto:end topology -->
