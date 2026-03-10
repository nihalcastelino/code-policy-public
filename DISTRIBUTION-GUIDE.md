# Distribution Guide

This public repository is the distribution surface for ReviewPolicy beta users.

## What to keep aligned

- `docker-compose.yml` must match the secure beta stack: `api + dashboard + embeddings`
- `.env.example` must list the supported environment variables
- `README.md` must reflect ports `3001`, `3002`, and `3003`

## Release workflow

1. Build and push secure beta images from the source repository.
2. Update this repo only when the public beta instructions change.
3. Beta users should clone this repo and run `docker compose up -d`.