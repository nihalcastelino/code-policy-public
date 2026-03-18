# ReviewPolicy

**AI-powered code review intelligence that enforces your team's engineering standards automatically.** ReviewPolicy combines static analysis, multi-LLM consensus review, and organizational knowledge to catch security issues, policy violations, and architectural drift before code ships.

## Key Features

- **Multi-LLM Review Engine** — Anthropic, OpenAI, Google Gemini, Ollama, or any OpenAI-compatible provider. Use one or combine multiple for consensus review.
- **Zero-Config Static Analysis** — ESLint, npm audit, security pattern scanning, dependency freshness, and AI code detection out of the box.
- **Infrastructure as Code** — First-class Terraform support with resource graph extraction, IaC-specific architecture rules, capability detection (HA, scaling, network isolation), and policy enforcement per resource type.
- **Policy-as-Code** — Define your engineering standards in a `CODE-POLICY.md` file. The engine enforces them automatically.
- **Automated PR Reviews** — GitHub App integration posts two-phase review comments: a fast prelim scan followed by a full intelligence report.
- **Knowledge-Aware** — Indexes your ADRs, READMEs, and docs. The LLM reviewer understands your project's architectural decisions.
- **Auto-Fix with Critique** — Generates fix suggestions and validates them with multi-LLM consensus before proposing changes.
- **Learning Engine** — Tracks which findings your team fixes vs. ignores. Adjusts future reviews based on historical patterns.
- **Privacy-First** — Runs entirely on your infrastructure. Local embeddings, local LLM support via Ollama, zero data leaves your network.

## Quick Start

```bash
git clone https://github.com/nihalcastelino/code-policy-public.git
cd code-policy-public
cp .env.example .env
docker compose up -d
```

Open the dashboard at **http://localhost:3002**. The API runs on port 3001.

## First-Time Setup

1. Start the containers with `docker compose up -d`
2. Open **http://localhost:3002** in your browser
3. Go to **Settings > Configuration** and add your LLM provider keys (Anthropic, OpenAI, or Google Gemini)
4. Go to **Settings > Integrations** to configure GitHub, Jira, or Trello
5. Add a repository — either a GitHub URL or a local path under `./repos/`
6. Run your first scan from the repository page

All provider keys and integrations are configured through the dashboard UI — no need to edit `.env` for most settings. The only settings that require `.env` are local LLM server URLs (Ollama, LM Studio) since the container needs to reach them at startup. See [docs/LOCAL-LLM-GUIDE.md](docs/LOCAL-LLM-GUIDE.md).

For a detailed walkthrough, see [docs/SETUP-CHECKLIST.md](docs/SETUP-CHECKLIST.md).

## Configuration

All configuration is done through the **Settings** page in the dashboard — LLM provider keys, local model URLs, integrations, privacy mode, and license activation. Changes take effect immediately without restarting.

The `.env` file is only needed for port overrides (`API_PORT`, `DASHBOARD_PORT`) if the defaults conflict with other services. Everything else can be set in the UI.

No LLM keys configured? ReviewPolicy still works — static analysis, security scanning, and health scoring run without any API calls.

## Tier Overview

| Feature | Free | Pro | Enterprise |
|---------|------|-----|------------|
| Repositories | 3 | Unlimited | Unlimited |
| Static analysis (ESLint, npm audit, security patterns) | Yes | Yes | Yes |
| Health scoring | Yes | Yes | Yes |
| Dashboard | Yes | Yes | Yes |
| NL search queries | 10/day | Unlimited | Unlimited |
| Multi-LLM consensus review | — | Yes | Yes |
| AI code detection | — | Yes | Yes |
| IaC scanning (Terraform) | Yes | Yes | Yes |
| IaC architecture rules | — | Yes | Yes |
| IaC policy enforcement | — | Yes | Yes |
| Auto-fix with LLM critique | — | Yes | Yes |
| Jira/Trello business context | — | Yes | Yes |
| Learning engine | — | Yes | Yes |
| Context drift detection | — | Yes | Yes |
| Policy exception governance | — | Yes | Yes |
| Knowledge embedding (RAG) | — | Yes | Yes |
| Proof artifacts | — | Yes | Yes |
| GitHub App (automated PR reviews) | — | — | Yes |
| Custom policy templates | — | — | Yes |
| Centralized policy sync | — | — | Yes |
| Audit logs | — | — | Yes |

See [docs/LICENSING.md](docs/LICENSING.md) for activation instructions.

## Documentation

- [Setup Checklist](docs/SETUP-CHECKLIST.md) — Step-by-step onboarding guide
- [GitHub App Setup](docs/GITHUB-APP-SETUP.md) — Automated PR review configuration
- [Local LLM Guide](docs/LOCAL-LLM-GUIDE.md) — Ollama and OpenAI-compatible providers
- [API Reference](docs/API-REFERENCE.md) — Key REST endpoints with examples
- [Troubleshooting](docs/TROUBLESHOOTING.md) — Common issues and solutions
- [Licensing](docs/LICENSING.md) — Tier details and activation

## Stack

| Service | Image | Default Port |
|---------|-------|-------------|
| API | `ghcr.io/nihalcastelino/review-policy-api:beta` | 3001 |
| Dashboard | `ghcr.io/nihalcastelino/review-policy-dashboard:beta` | 3002 |

## Support

- Issues: [GitHub Issues](https://github.com/nihalcastelino/code-policy-public/issues)
- Email: support@reviewpolicy.dev
- Beta feedback: Open an issue with the `beta-feedback` label
