# Troubleshooting

Common issues and how to resolve them.

## Dashboard Won't Load

**Symptom:** Browser shows connection refused or blank page at `http://localhost:3002`.

**Fixes:**
1. Check containers are running:
   ```bash
   docker compose ps
   ```
2. If the dashboard container is not healthy, check logs:
   ```bash
   docker compose logs dashboard
   ```
3. Port conflict — another service may be using port 3002. Change it in `.env`:
   ```env
   DASHBOARD_PORT=3010
   ```
4. Wait for the API to become healthy first — the dashboard depends on it:
   ```bash
   docker compose logs api | tail -20
   ```

## "No LLM Configured" or Reviews Have No AI Findings

**Symptom:** Scans complete but only show static analysis results, no LLM review.

**Fixes:**
1. Verify at least one API key is set in `.env`:
   ```env
   ANTHROPIC_API_KEY=sk-ant-...
   # or
   OPENAI_API_KEY=sk-...
   # or
   GOOGLE_API_KEY=AI...
   ```
2. After changing `.env`, restart:
   ```bash
   docker compose restart api
   ```
3. Check the settings page in the dashboard — the LLM Engine status should show your provider.
4. This is expected if you're running heuristic-only mode (no keys configured). Static analysis still works.

## Scan Stuck or Very Slow

**Symptom:** Scan stays in "running" state for more than 5 minutes.

**Fixes:**
1. Check API logs for errors:
   ```bash
   docker compose logs api | tail -50
   ```
2. If using local models (Ollama), verify the model is loaded:
   ```bash
   curl http://localhost:11434/api/tags
   ```
3. Large repositories take longer. The first scan also builds the structural index, which is slower. Subsequent scans are incremental.
4. The API may take longer on first start as it downloads the embedding model (~90MB). Check API logs for progress.

## GitHub Token Permission Errors

**Symptom:** "Bad credentials" or 401 errors when adding a GitHub repository.

**Fixes:**
1. Verify your token has the `repo` scope (for private repos) or `public_repo` (for public repos)
2. Check the token hasn't expired
3. Ensure `GITHUB_TOKEN` is set in `.env` (not just in the dashboard settings):
   ```env
   GITHUB_TOKEN=ghp_...
   ```
4. Restart after changing:
   ```bash
   docker compose restart api
   ```

## Docker Volume Permission Errors (Linux)

**Symptom:** Container fails to start with permission denied errors on data volumes.

**Fixes:**
1. Check volume ownership:
   ```bash
   docker volume inspect review-policy-data
   ```
2. If using bind mounts instead of named volumes, ensure the directory is writable:
   ```bash
   sudo chown -R 1000:1000 ./data
   ```
3. On SELinux systems, add `:z` to volume mounts in `docker-compose.yml`:
   ```yaml
   volumes:
     - review-policy-data:/data:z
   ```

## Memory Issues with Large Repos

**Symptom:** Container crashes or OOM killed during scan.

**Fixes:**
1. Check Docker memory allocation. Recommended minimum: **4 GB** for the full stack.
2. Increase Docker memory limit in Docker Desktop settings.
3. If using local embeddings, the model uses ~500MB RAM. You can disable it:
   ```env
   LOCAL_MODELS_ENABLED=false
   ```
4. For very large repos (10,000+ files), consider scanning specific paths rather than the whole repository.

## Database Locked Errors

**Symptom:** API logs show "SQLITE_BUSY: database is locked".

**Fixes:**
1. This can happen if multiple processes write to SQLite simultaneously. Restart the API:
   ```bash
   docker compose restart api
   ```
2. If persistent, check no other process has the database file open.

## Container Keeps Restarting

**Symptom:** Container is in a restart loop.

**Fixes:**
1. Check the exit code:
   ```bash
   docker compose ps -a
   ```
2. View the last logs before crash:
   ```bash
   docker compose logs --tail=50 api
   ```
3. Common causes:
   - Missing required environment variables
   - Port already in use
   - Corrupt database file (delete the data volume and restart)

## Updating to a Newer Version

```bash
docker compose pull
docker compose up -d
```

The database schema auto-migrates on startup. Your data is preserved in Docker volumes.

## Reset Everything

To start completely fresh:

```bash
docker compose down -v
docker compose pull
docker compose up -d
```

This deletes all data (repositories, reports, settings). Your `.env` file is preserved.
