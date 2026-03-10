# ReviewPolicy Public Beta

ReviewPolicy is an AI-powered repository intelligence and code review system.
This public repository is the supported beta distribution path and runs the secure stack as pre-built containers.

## Stack

- API: `ghcr.io/nihalcastelino/review-policy-api:beta`
- Dashboard: `ghcr.io/nihalcastelino/review-policy-dashboard:beta`
- Embeddings: `ghcr.io/nihalcastelino/review-policy-embeddings:beta`

Default ports:
- Dashboard: `3002`
- API: `3001`
- Embeddings: `3003`

## Quick Start

```bash
git clone https://github.com/nihalcastelino/code-policy-public.git
cd code-policy-public
cp .env.example .env
# provider keys can be added now or later in the UI
mkdir -p repos

docker compose pull
docker compose up -d
```

Open:
- Dashboard: http://localhost:3002
- API health: http://localhost:3001/health
- Embeddings health: http://localhost:3003/health

## First-Time Setup Steps

1. Start the containers.
2. Open `http://localhost:3002`.
3. Go to `Settings`.
4. Add at least one provider key:
   - Anthropic
   - OpenAI
   - Google
5. Save settings.
6. Add a repository.
7. Run a review or open intelligence features.

You do not need to provide keys before startup. They can be added after the app is already running.
You do need at least one valid provider key before AI-powered review and NL features will work as expected.

## Local Repositories

Place repositories under `./repos` and add them in the dashboard using paths like:
- `/repos/my-repo`

## Remote Repositories

Set `GITHUB_TOKEN` in `.env` if you want to add GitHub repositories.

## Common Commands

```bash
docker compose logs -f
docker compose restart
docker compose down
docker compose pull
```

## Notes

- This repo now mirrors the canonical secure beta bundle.
- Older worker-based docs and stack layout are obsolete.
- For a more detailed walkthrough, see `DEMO-SETUP.md`.