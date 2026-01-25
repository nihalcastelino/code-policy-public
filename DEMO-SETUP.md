# Review Policy - Setup Guide

Quick setup guide for running the Repository Intelligence Dashboard with your own code.

**Repository:** https://github.com/nihalcastelino/code-policy-public
**Deployment:** Pre-built Docker images (no compilation required)

## Prerequisites

- **Docker** or **Podman** installed
- **Git** installed
- That's it! No Node.js or build tools needed.

## Quick Start (3 Steps - 5 Minutes)

### 1. Clone the Repository

```bash
git clone https://github.com/nihalcastelino/code-policy-public.git
cd code-policy-public
```

### 2. Mount Your Local Repositories

Edit `docker-compose.yml` to mount your code directories:

```yaml
volumes:
  - review-policy-data:/data
  # Add your projects directory
  - /path/to/your/projects:/repos
```

**Examples:**
- Linux/Mac: `- /home/username/dev:/repos`
- Windows: `- C:\Users\username\projects:/repos`

### 3. Start the Services

```bash
docker compose up -d
```

This pulls pre-built images and starts:
- **Dashboard** - http://localhost:3000
- **Worker** - Background job processor

### 4. Access the Dashboard

Open your browser to: **http://localhost:3000**

The first startup may take 30-60 seconds as Docker pulls the images.

## Adding Your First Repository

### 1. Create Repository Entry

1. Click "Add Repository" in the dashboard
2. Enter:
   - **Name:** Your Project Name
   - **Path:** `/repos/your-project-folder` (matches your volume mount)
3. Click "Save"

### 2. Run Initial Scan

1. Navigate to your repository in the list
2. Click "Scan Repository"
3. Wait for the scan to complete (30-60 seconds for typical projects)

### 3. View Intelligence Tab

Navigate to: **Repositories** → **Your Repository** → **Intelligence Tab**

You'll see:

#### 📊 Business Domain
- **Real understanding** extracted from YOUR README
- Description, purpose, features from your docs
- Target users and deployment platform
- Complete tech stack from package.json/requirements.txt

#### 🏗️ Architecture
- **Auto-generated Mermaid diagram** from your dependencies
- Your databases shown as cylinders
- External services (APIs, cloud) shown as hexagons
- Frameworks shown with dotted connections
- Copy diagram code and paste into [mermaid.live](https://mermaid.live) to visualize

#### ⚠️ Patterns
- **Anti-patterns detected in YOUR code** with exact file locations
- Security vulnerabilities
- Best practices violations
- Team-specific patterns
- Each violation shows:
  - File path and line number
  - Specific message
  - Remediation guidance
  - ADR references (if applicable)

#### 🔒 Compliance
- Frameworks detected from your code/docs
- Critical rules from your ADRs
- Risk areas based on your tech stack

#### 💻 Tech Stack
- Languages: Detected from your codebase
- Frameworks: Identified from dependencies
- Integrations: External services found in your code

### 2. Reports Tab

Navigate to: **Repositories** → **Test Application** → **Reports Tab**

- View scan history (4 reports available)
- Click any report to see detailed violations
- Health scores and risk breakdowns

### 3. Individual Report Page

Click on any report to see:
- Health score with risk level
- Critical risks with file locations
- Policy violations grouped by severity
- Track A (static analysis) results

## Key Features Demonstrated

### ✅ Real Business Understanding
Unlike generic code readers that just say "TypeScript project", this extracts:
- **What:** Payment processing platform
- **Why:** Built for e-commerce fraud detection
- **Who:** Developers building e-commerce platforms
- **How:** Express + PostgreSQL + Redis + Stripe

### ✅ Architecture Visualization
- Auto-generated from package.json dependencies
- Visual component relationships
- Color-coded by type (database/service/library)

### ✅ Actionable Violations
Instead of "4 SQL injection issues found", shows:
```
src/bad-code.ts:20 - SQL injection vulnerability detected.
Use parameterized queries per ADR-002. Incident: INC-2025-12-005
```

### ✅ Dark Mode Support
- Proper color contrast for accessibility
- Readable text in all themes

## Stopping the Services

```bash
docker compose down
```

To completely remove all data (database, volumes):
```bash
docker compose down -v
```

## Architecture

```
┌─────────────────────────────────────────────────┐
│     Next.js Dashboard (Port 3000)               │
│  ┌───────────────────────────────────────────┐  │
│  │ - Repository Management                   │  │
│  │ - Intelligence Analysis                   │  │
│  │ - Report Viewer                           │  │
│  │ - Policy Studio                           │  │
│  └───────────────────────────────────────────┘  │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│   SQLite Database (/data/workspace.db)          │
│  ┌───────────────────────────────────────────┐  │
│  │ - Repositories & scan history             │  │
│  │ - Reports & violations                    │  │
│  │ - Job queue                               │  │
│  └───────────────────────────────────────────┘  │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│        Worker Service (Background Jobs)         │
│  ┌───────────────────────────────────────────┐  │
│  │ - Repository scanning                     │  │
│  │ - Policy validation                       │  │
│  │ - Intelligence generation                 │  │
│  └───────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

## Troubleshooting

### Dashboard not starting?

```bash
# Check if images are pulling
docker compose ps

# Check logs
docker compose logs dashboard

# Force pull latest images
docker compose pull
docker compose up -d
```

### Port 3000 already in use?

Edit `docker-compose.yml` and change the port:
```yaml
ports:
  - "3001:3000"  # Use 3001 instead
```

### No repositories visible?

Make sure you:
1. Mounted your local code directory in `docker-compose.yml`
2. Restarted the services: `docker compose restart`
3. Added a repository through the dashboard UI pointing to `/repos/your-project`

### Images not pulling?

Make sure you have access to GitHub Container Registry (public images):
```bash
# Check if images exist
docker pull ghcr.io/nihalcastelino/review-policy-dashboard:latest
docker pull ghcr.io/nihalcastelino/review-policy-worker:latest
```

## Optional: API Keys

All features work without API keys. To enable LLM-powered features:

1. Copy `.env.example` to `.env`
2. Add your API keys:
   ```
   OPENAI_API_KEY=your-key-here
   ANTHROPIC_API_KEY=your-key-here
   ```
3. Restart: `docker compose down && docker compose up -d`

## Questions?

- Check the dashboard logs: `docker compose logs -f dashboard`
- Check the worker logs: `docker compose logs -f worker`
- File an issue on GitHub: https://github.com/nihalcastelino/code-policy-public/issues

---

**Built with:** Next.js 16, TypeScript, SQLite, Tailwind CSS, Docker

**Pre-built Images:** No source code or compilation required!
