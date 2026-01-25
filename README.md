# Review Policy - Repository Intelligence Dashboard

> AI-powered code review system with deep repository intelligence and automatic policy enforcement.

**Quick Start:** Pre-built Docker containers ready to run in 5 minutes!

## What This Does

Review Policy analyzes YOUR codebase to provide **engineer-useful intelligence**:

- 🧠 **Real Business Understanding** - Extracts what your app actually does from README/docs (not just "TypeScript project")
- 🏗️ **Architecture Visualization** - Auto-generates Mermaid diagrams showing components, databases, and services
- ⚠️ **Actionable Violations** - Shows exact file locations and messages, not just counts
- 📊 **Risk Intelligence** - Health scores, compliance frameworks, anti-pattern detection
- 🔒 **Policy Enforcement** - ADR-based rules with automatic scanning

## Quick Start

### Prerequisites

- Docker or Podman
- Git
- That's it! No Node.js or build tools needed.

### 3-Step Setup (5 Minutes)

```bash
# 1. Clone this repository
git clone https://github.com/nihalcastelino/code-policy-public.git
cd code-policy-public

# 2. Start the services (pulls pre-built images)
docker compose up -d

# 3. Open the dashboard
open http://localhost:3000
```

### Mount Your Local Repositories

To scan your own code, you need to mount your local directories:

1. **Edit `docker-compose.yml`** and uncomment/add volume mounts:
   ```yaml
   volumes:
     - review-policy-data:/data
     # Mount your projects directory
     - /path/to/your/projects:/repos
   ```

2. **Linux/Mac example:**
   ```yaml
   - /home/username/dev:/repos
   - /Users/username/projects:/repos
   ```

3. **Windows example:**
   ```yaml
   - C:\Users\username\projects:/repos
   ```

4. **Restart the services:**
   ```bash
   docker compose down
   docker compose up -d
   ```

5. **Add repository in dashboard:**
   - Name: My Project
   - Path: `/repos/my-project-name`

### What You'll See

1. **Dashboard** at http://localhost:3000
2. **Empty repository list** - ready for you to add your own repositories
3. Once you add a repository, you'll see:
   - Business domain analysis from your README
   - Architecture diagrams generated from your dependencies
   - Anti-patterns detected in your code
   - Compliance frameworks mentioned in your docs
   - Tech stack breakdown from your package.json/requirements.txt

## Getting Started with Your Repository

### 1. Add Your Repository

Click "Add Repository" and provide:
- Repository name
- Local path to your codebase (must be accessible to the Docker container)

### 2. Run Initial Scan

Click "Scan Repository" to generate intelligence. You'll see 5 sections:

#### 1. Business Domain
Extracted from your README.md:
```
Description: [Your app's description from README]
Purpose: [Why it was built - from Purpose/About sections]
Features: [Key features listed in README]
Tech Stack: [Detected from package.json/requirements.txt]
Deployment: [Detected from deployment configs]
```

#### 2. Architecture
Auto-generated Mermaid diagram showing:
- Your application components
- Database dependencies (PostgreSQL, MongoDB, etc.)
- External services (APIs, cloud services)
- Framework integrations

Copy the generated diagram into [mermaid.live](https://mermaid.live) to visualize!

#### 3. Patterns
Anti-patterns detected in your code with **exact file locations**:
```
[Pattern Name] (X found)
├─ src/your-file.ts:line
│  [Specific violation message]
│  [Remediation guidance]
│  [ADR reference if applicable]
```

#### 4. Compliance
- Frameworks: Detected from your code comments and documentation
- Risk Areas: Identified based on your tech stack and data handling

#### 5. Code Insights
- Languages: Detected from your codebase
- Frameworks: Identified from dependencies
- Integrations: External services and APIs found in your code

### Reports Tab

View scan history with:
- Health scores (0-100)
- Critical risk counts
- Violation details with file locations

## What Makes This Different

### ❌ Generic Code Readers
```
Repository: my-app
Language: TypeScript
Framework: Express
Files: 42
```

### ✅ Review Policy Intelligence
```
What: [Real description extracted from YOUR README]
Why: [Purpose and business value from YOUR docs]
Who: [Target users identified from YOUR README]
How: [Your actual tech stack from package.json/requirements.txt]

Architecture:
[Visual Mermaid diagram showing YOUR components]

Violations:
your-file.ts:42 - [Actual issues found in YOUR code]
your-file.ts:103 - [Specific violations with locations]
...with full ADR references and remediation guidance
```

## Stopping the Demo

```bash
# Stop services
docker compose down

# Remove all data (database, volumes)
docker compose down -v
```

## Optional: Enable LLM Features

All features work without API keys. To enable AI-powered analysis:

1. Copy `.env.example` to `.env`
2. Add your keys:
   ```bash
   OPENAI_API_KEY=sk-...
   ANTHROPIC_API_KEY=sk-ant-...
   ```
3. Restart: `docker compose restart`

## Architecture

```
Dashboard (Next.js 16) → SQLite DB → Worker Service
    ↓                       ↓              ↓
  Web UI              Scan History    Background Jobs
  Reports            Intelligence     Policy Validation
  Intelligence       Job Queue        Repository Scanning
```

## Troubleshooting

### Port 3000 in use?
Edit `docker-compose.yml`:
```yaml
ports:
  - "3001:3000"  # Change to 3001
```

### Dashboard not starting?
```bash
# Check logs
docker compose logs dashboard

# Pull latest images
docker compose pull
docker compose up -d
```

### No data showing?
```bash
# Restart services
docker compose restart dashboard
```

## Documentation

- **[DEMO-SETUP.md](./DEMO-SETUP.md)** - Detailed setup and testing guide
- **[.env.example](./.env.example)** - Optional environment variables

## Features

- ✅ Multi-repository management
- ✅ Real-time intelligence analysis
- ✅ ADR-based policy enforcement
- ✅ Mermaid architecture diagrams
- ✅ Health scoring and risk assessment
- ✅ Dark mode UI
- ✅ SQLite database (no external DB needed)
- ✅ Docker-based deployment

## Tech Stack

- **Frontend:** Next.js 16, React 18, Tailwind CSS
- **Backend:** Node.js 20, TypeScript
- **Database:** SQLite with WAL mode
- **Infrastructure:** Docker, Docker Compose
- **Analysis:** AST parsing, pattern matching, README extraction

## Support

Questions or issues?
- Check [DEMO-SETUP.md](./DEMO-SETUP.md) for detailed troubleshooting
- File an issue: https://github.com/nihalcastelino/code-policy-public/issues

## License

MIT License - See LICENSE file for details

---

**Built with ❤️ using Next.js, TypeScript, and Docker**

**Pre-built Images:** ghcr.io/nihalcastelino/review-policy-*
