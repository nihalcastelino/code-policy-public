# Setup Checklist

Step-by-step guide to get ReviewPolicy running from scratch.

## Prerequisites

- **Docker** and **Docker Compose** installed ([Get Docker](https://docs.docker.com/get-docker/))

That's it. LLM provider keys, GitHub tokens, and all other settings can be configured through the dashboard UI after startup.

## 1. Clone the Repository

```bash
git clone https://github.com/nihalcastelino/code-policy-public.git
cd code-policy-public
```

## 2. Create Your Environment File

```bash
cp .env.example .env
```

You don't need to edit `.env` right away — the defaults work out of the box. Provider keys and settings can all be added through the dashboard UI after the stack is running.

> **Tip:** The only reason to edit `.env` before starting is if you need to change the default ports (3001/3002). Everything else — LLM keys, local model URLs, integrations — can be configured through the dashboard UI after startup.

## 3. Start the Stack

```bash
mkdir -p repos
docker compose pull
docker compose up -d
```

Wait for both containers to become healthy:
```bash
docker compose ps
```

You should see `review-policy-api-beta` and `review-policy-dashboard-beta` both showing `healthy` status. The API may take 30-60 seconds on first start as it initializes the local embedding model.

## 4. Open the Dashboard

Navigate to **http://localhost:3002** in your browser.

## 5. Configure LLM Providers

1. Go to **Settings > Configuration**
2. Add at least one LLM provider key (Anthropic, OpenAI, or Google Gemini)
3. Click **Save Changes**

No keys? That's fine — static analysis (ESLint, npm audit, security patterns, health scoring) works without any LLM. Add keys later when you're ready for AI-powered review.

The status panel on the right shows which capabilities are active.

## 6. Configure GitHub (Optional)

To add remote GitHub repositories:

1. Go to **Settings > Integrations > GitHub**
2. Enter your GitHub personal access token
3. Click **Save**

You can also set `GITHUB_TOKEN` in `.env` if you prefer.

## 7. Add Your First Repository

**Option A — Remote GitHub repo:**
1. Go to the Repositories page
2. Enter a GitHub repository (e.g., `owner/repo-name`)
3. Requires GitHub integration to be configured (Step 6)

**Option B — Local repository:**
1. Clone or copy a repo into the `./repos/` directory
2. In the dashboard, add it using the path `/repos/your-repo-name`

## 8. Run Your First Scan

1. Open the repository page
2. Click **Scan** to trigger a review
3. Wait for the scan to complete (progress is shown in the UI)
4. View findings grouped by severity: blockers, warnings, suggestions

## 9. (Optional) GitHub App Setup

For automated PR reviews, set up a GitHub App. See [GITHUB-APP-SETUP.md](GITHUB-APP-SETUP.md) for instructions.

## 10. (Optional) License Activation

To unlock Pro or Enterprise features:

1. Go to **Settings > License**
2. Enter your license key
3. Click **Activate**

See [LICENSING.md](LICENSING.md) for tier details.

## Verify Everything Works

```bash
# Health check
curl http://localhost:3001/health

# List repositories
curl http://localhost:3001/api/repos
```

## Common Commands

```bash
# View logs
docker compose logs -f

# Restart all services
docker compose restart

# Pull latest images
docker compose pull && docker compose up -d

# Stop everything
docker compose down

# Stop and remove data volumes
docker compose down -v
```
