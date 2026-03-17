# API Reference

ReviewPolicy API runs on port 3001 by default. All endpoints return JSON.

Base URL: `http://localhost:3001`

## Health Check

```
GET /health
```

Returns the API status and version info.

```bash
curl http://localhost:3001/health
```

```json
{
  "status": "ok",
  "version": "0.1.0-beta",
  "uptime": 3600
}
```

## Repositories

### List Repositories

```
GET /api/repos
```

```bash
curl http://localhost:3001/api/repos
```

Returns all registered repositories with their latest health scores.

### Add a Repository

```
POST /api/repos
Content-Type: application/json
```

**Body:**
```json
{
  "url": "https://github.com/owner/repo"
}
```

Or for a local repository:
```json
{
  "path": "/repos/my-repo"
}
```

```bash
# Remote repo
curl -X POST http://localhost:3001/api/repos \
  -H "Content-Type: application/json" \
  -d '{"url": "https://github.com/owner/repo"}'

# Local repo
curl -X POST http://localhost:3001/api/repos \
  -H "Content-Type: application/json" \
  -d '{"path": "/repos/my-local-repo"}'
```

### Delete a Repository

```
DELETE /api/repos/:owner/:repo
```

```bash
curl -X DELETE http://localhost:3001/api/repos/owner/repo
```

## Scans

### Trigger a Scan

```
POST /api/repos/:owner/:repo/scan
```

```bash
curl -X POST http://localhost:3001/api/repos/owner/repo/scan
```

Optional body parameters:
```json
{
  "branch": "main",
  "scanType": "full"
}
```

### Get Scan Status

```
GET /api/repos/:owner/:repo/scan/status
```

```bash
curl http://localhost:3001/api/repos/owner/repo/scan/status
```

## Reports

### Get a Report

```
GET /api/reports/:id
```

```bash
curl http://localhost:3001/api/reports/report-id-here
```

Returns the full scan report including findings, health scores, and metadata.

### List Reports for a Repository

```
GET /api/repos/:owner/:repo/reports
```

```bash
curl http://localhost:3001/api/repos/owner/repo/reports
```

## Auto-Fix

### Trigger Auto-Fix

```
POST /api/auto-fix/:reportId
Content-Type: application/json
```

```json
{
  "skipCritique": false
}
```

```bash
curl -X POST http://localhost:3001/api/auto-fix/report-id-here \
  -H "Content-Type: application/json" \
  -d '{"skipCritique": false}'
```

### Get Fix Critique Results

```
GET /api/auto-fix/:reportId/critique
```

```bash
curl http://localhost:3001/api/auto-fix/report-id-here/critique
```

## License

### Check License Status

```
GET /api/license
```

```bash
curl http://localhost:3001/api/license
```

```json
{
  "valid": true,
  "tier": "pro",
  "userId": "USER123",
  "expiresAt": "2026-12-31",
  "features": {
    "repoLimit": null,
    "nlSearchLimit": null,
    "consensus": true,
    "knowledgeGraph": true,
    "integrations": true,
    "customPolicies": true
  }
}
```

### Activate a License

```
POST /api/license
Content-Type: application/json
```

```json
{
  "action": "activate",
  "key": "RP-PRO-USER123-20261231-ABCD1234EFGH"
}
```

```bash
curl -X POST http://localhost:3001/api/license \
  -H "Content-Type: application/json" \
  -d '{"action": "activate", "key": "RP-PRO-USER123-20261231-ABCD1234EFGH"}'
```

## Settings

### Get Current Configuration

```
GET /api/settings/config
```

Returns current configuration values (secrets are masked).

### Update Configuration

```
POST /api/settings/config
Content-Type: application/json
```

```json
{
  "updates": {
    "LLM_PROVIDER": "anthropic",
    "LLM_MODEL": "claude-sonnet-4-20250514"
  }
}
```

## PR Reviews

### List PR Reviews for a Repository

```
GET /api/pr-reviews/:owner/:repo
```

```bash
curl http://localhost:3001/api/pr-reviews/owner/repo
```

### Get a Specific PR Review

```
GET /api/pr-reviews/:owner/:repo/:prNumber
```

```bash
curl http://localhost:3001/api/pr-reviews/owner/repo/42
```

## Learning Patterns

### Get Review Patterns

```
GET /api/learning/patterns
```

Returns aggregated patterns from past reviews — which rules fire most, fix rates, and trends.

### Get Repository Trends

```
GET /api/learning/repo/:owner/:repo
```

```bash
curl http://localhost:3001/api/learning/repo/owner/repo
```

## Error Responses

All error responses follow this format:

```json
{
  "error": "Description of what went wrong"
}
```

Common HTTP status codes:
- `400` — Bad request (missing parameters)
- `401` — Unauthorized (invalid token)
- `404` — Resource not found
- `429` — Rate limited (free tier NL search limit)
- `500` — Internal server error
