# ReviewPolicy (Beta) - Developer Guide

Welcome to the specific testing of **ReviewPolicy**! This tool is an AI-powered code reviewer that doesn't just lint your code—it understands your **Business Context** (via Jira) and **Architecture Decisions** (via ADRs).

## 🚀 Quick Start

You have been provided with a standalone executable: `rp.exe`.

### 1. Prerequisites
- **Git**: Must be installed and available in your PATH.
- **API Key**: You need an Anthropic API Key for the AI features.

### 2. Setup Environment
Create a `.env` file in the same folder as `rp.exe` (or set these as system environment variables):

```ini
# Required for AI Features
ANTHROPIC_API_KEY=sk-ant-...

# Optional: For "Smart" Business Context Check
JIRA_BASE_URL=https://your-domain.atlassian.net
JIRA_EMAIL=your-email@company.com
JIRA_API_TOKEN=your-jira-api-token
JIRA_PROJECT_KEY=PROJ
```

### 3. Initialize your Repo
Navigate to your git repository root and initialize a policy file:

```powershell
# Run from your repo root, pointing to the exe
C:\path\to\rp.exe init
```
This looks for `CODE-POLICY.md`. If missing, it creates a default template. **Edit this file** to define your team's rules (e.g., "Always verify auth middleware").

---

## 🧪 How to Test (The "Magic" ✨)

The tool works best when it has **Context**. Without context, it's just a linter.

### Scenario A: The "Context-Aware" Review (Recommended)
**Goal**: Verify that code matches architectural docs and Jira requirements.

1.  **Ensure Context Exists**:
    *   **Architecture**: Have a `docs/adr` folder (or just `docs/`) with some markdown files describing your system patterns.
    *   **Jira**: Have a ticket (e.g., `PROJ-123`) that describes the feature you are working on.
2.  **Create a PR/Branch**:
    *   Name your branch with the ticket ID: `feature/PROJ-123-add-login`.
    *   Make some changes that *might* conflict with your docs or the ticket (e.g., "Ticket says use OAuth, but you hardcoded a password").
3.  **Run the Review**:
    ```powershell
    C:\path\to\rp.exe review-pr feature/PROJ-123-add-login --with-llm --adr-dir docs/
    ```

**What to look for**:
*   Did it catch the conflict with the Jira ticket?
*   Did it cite the specific ADR you violated?

### Scenario C: The "Board of Directors" Consensus (Premium)
**Goal**: Run a high-assurance review using 3 distinct AI Personas: The Architect (Claude), The Skeptic (OpenAI), and The Researcher (Gemini).

1.  **Ensure Credentials**: You need `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, and `GOOGLE_API_KEY` in your `.env`.
2.  **Run with Consensus**:
    ```powershell
    C:\path\to\rp.exe review-pr your-branch --consensus
    ```
    *(Note: This is slower but provides tiered confidence: Unanimous, Majority, or Dissenting)*

### Scenario B: The "Policy" Review
**Goal**: Verify hard rules defined in `CODE-POLICY.md`.

1.  **Edit `CODE-POLICY.md`**: Add a rule like "No console.log allowed in critical paths."
2.  **Run the Review**:
    ```powershell
    C:\path\to\rp.exe review-pr your-branch
    ```
    *(Note: `--with-llm` is optional here if the rule is simple, but recommended for reasoning)*

---

## 🛠 Command Reference

| Command | Description |
| :--- | :--- |
| `init` | Creates a default `CODE-POLICY.md` |
| `validate` | Checks if your current policy file syntax is valid |
| `review-pr <branch>` | Runs the review. <br>Flags:<br>`--with-llm`: Enable AI analysis<br>`--adr-dir <path>`: Path to architecture docs (default: `docs/adr`)<br>`--save <file.json>`: Save output to JSON |

## ❓ Troubleshooting
- **"Jira integration disabled"**: check your `.env` variables.
- **"ADR directory not found"**: Ensure you point `--adr-dir` to a valid folder containing `.md` files.
