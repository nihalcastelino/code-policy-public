# ReviewPolicy Beta Demo Setup

## Start

```bash
cp .env.example .env
# provider keys can be added now or later in the UI
mkdir -p repos

docker compose pull
docker compose up -d
```

## Access

- Dashboard: http://localhost:3002
- API: http://localhost:3001
- Embeddings: http://localhost:3003/health

## Test a Local Repository

1. Open the dashboard.
2. Go to `Settings`.
3. Add at least one provider key and save.
4. Clone or copy a repository into `./repos`.
5. Add the repository using `/repos/<repo-name>`.
6. Run a scan.
7. Open the repository intelligence and knowledge graph views.

## Troubleshooting

### Startup issues

```bash
docker compose logs api
docker compose logs dashboard
docker compose logs embeddings
```

### Refresh to latest beta images

```bash
docker compose pull
docker compose up -d
```