# Changelog

## v0.2.0-beta (2026-03-18)

### Infrastructure as Code (IaC) Support
First-class support for Terraform repositories with the same intelligence depth as application code repos.

- **Knowledge Graph for IaC** — Terraform resources, modules, variables, outputs, providers, and data sources are extracted as first-class graph nodes with typed edges (uses-provider, references-variable, outputs-from, contains-resource, sources-module)
- **IaC Business Intelligence** — Automatic capability detection from Terraform resource patterns: High Availability, Elastic Scaling, Network Isolation, DDoS Protection, Secrets Management, Serverless APIs, Container Orchestration, and more (14 capability patterns)
- **IaC Architecture Auditing** — Built-in rules for common infrastructure anti-patterns: publicly accessible databases, overly permissive security groups, unencrypted S3 buckets, missing resource tags, missing backend configuration, unversioned module sources, undocumented variables
- **IaC Policy Rules** — New `iac_rules` section in CODE-POLICY.md schema with platform-aware enforcement (Terraform, Kubernetes, CloudFormation). Define rules per resource type with attribute-level checks (`expected_value`, `forbidden_value`)
- **IaC Policy Checker** — Validates `.tf` files against policy rules with brace-depth-aware resource block extraction
- **Multi-cloud detection** — Identifies AWS, GCP, Azure providers from resource type prefixes and provider blocks
- **Infrastructure complexity scoring** — Simple, moderate, or complex based on resource/module counts

### Knowledge Graph Improvements
- Knowledge graph endpoint now serves progressive scan data without requiring a local repo clone
- Database fallback for partial graph data when filesystem cache is unavailable (Windows/non-Docker environments)

---

## v0.1.0-beta (2026-03-17)

First public beta release of ReviewPolicy.

### Core Engine
- Unified scan orchestrator with 8-phase pipeline (policy validation, static analysis, AI detection, architecture audit, knowledge embedding, LLM review, scoring, report generation)
- Multi-LLM auto-detection: Anthropic, OpenAI, Google Gemini, Ollama, and any OpenAI-compatible provider
- Heuristic-only mode when no LLM keys are configured (zero-cost operation)
- Policy exception governance with `.review/exceptions.yml`
- Context drift detection (heuristic + LLM verification)
- Learning engine — remembers review patterns and fix rates across scans

### Dashboard
- Repository management with health scoring
- Scan results with grouped findings (blockers, warnings, suggestions)
- Settings page with LLM provider configuration, integrations, license management, and policy editor
- Proof artifacts — exportable HTML evidence for compliance
- Security posture overview

### Integrations
- GitHub App for automated PR reviews (two-phase: prelim scan + full review)
- Jira and Trello business context injection into LLM prompts
- Slack and email notification support
- GitHub webhooks for push and pull request events

### Static Analysis
- ESLint integration with auto-fix data
- npm audit with remediation commands
- Security pattern scanning (SQL injection, XSS, eval, weak crypto, hardcoded secrets)
- Dependency freshness checking
- AI code detection with behavioral signals

### Auto-Fix
- LLM-generated fix suggestions with multi-provider critique
- Consensus-based fix validation (approve/improve/reject)
- Auto-fix PR creation with critique results

### Infrastructure
- Docker Compose deployment (API + Dashboard)
- Local embeddings built into the API with `all-MiniLM-L6-v2` (384-dim, zero-cost semantic search)
- Tree-sitter AST parsing for TypeScript, JavaScript, Python
- Structural indexing with incremental updates (MD5 hash per file)
- Knowledge RAG — indexes ADRs, READMEs, docs, and policies for LLM context

### CLI
- `npx review-policy review-pr` — scan a PR from the command line
- `npx review-policy agent-fixes` — apply agent-generated fixes
- `npx review-policy license activate` — activate a license key
- `npx review-policy compose-policy` — interactive policy builder
