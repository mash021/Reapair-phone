# Docker — LinkedIn banner tooling (stub)

## Current state

The `Dockerfile` is a **placeholder**. It exists so the folder structure and `docker compose` wiring can be validated before Phase 3 (optional Node/Sharp automation).

## Planned use (Phase 3)

- Mount `marketing/linkedin-banner` into the container.
- Run a script to composite or resize assets into `exports/linkedin-banner.png` at **1584×396**.

## Build (optional)

From repo root:

```bash
docker compose -f marketing/linkedin-banner/docker-compose.yml build
```

No services are required for the main app; this compose file is **isolated** under `marketing/linkedin-banner/`.
