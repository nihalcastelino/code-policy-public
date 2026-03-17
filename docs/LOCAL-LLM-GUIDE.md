# Local LLM Guide

Run ReviewPolicy with local language models for complete privacy and zero API costs.

## Option 1: Ollama (Recommended)

[Ollama](https://ollama.com/) is the easiest way to run local models.

### Install Ollama

```bash
# macOS / Linux
curl -fsSL https://ollama.com/install.sh | sh

# Windows
# Download from https://ollama.com/download
```

### Pull a Model

Choose based on your hardware:

| RAM | Recommended Model | Command |
|-----|------------------|---------|
| 8 GB | `qwen2.5-coder:7b` | `ollama pull qwen2.5-coder:7b` |
| 16 GB | `qwen2.5-coder:14b` | `ollama pull qwen2.5-coder:14b` |
| 32 GB+ | `qwen2.5-coder:32b` | `ollama pull qwen2.5-coder:32b` |

The 14B model offers the best balance of quality and speed for most setups.

### Configure ReviewPolicy

**Option A — Via the dashboard UI (recommended):**
1. Open **Settings > Configuration**
2. Scroll to the **Local LLM** section
3. Set **Ollama URL** to `http://host.docker.internal:11434`
4. Set **Ollama Model** to `qwen2.5-coder:14b` (or your chosen model)
5. Click **Save Changes**

**Option B — Via `.env`:**
```env
OLLAMA_URL=http://host.docker.internal:11434
OLLAMA_MODEL=qwen2.5-coder:14b
```
Then restart: `docker compose restart api`

> **Note:** Use `host.docker.internal` (not `localhost`) so the Docker container can reach Ollama running on your host machine. On Linux, you may need `http://172.17.0.1:11434` instead.

### Verify

```bash
# Check Ollama is running
curl http://localhost:11434/api/tags
```

In the dashboard, **Settings > Configuration** — the LLM Engine status should show Ollama as detected.

## Option 2: OpenAI-Compatible Providers

Any server that exposes an OpenAI-compatible `/v1/chat/completions` endpoint works with ReviewPolicy. Configure via the dashboard UI or `.env`.

### LM Studio

1. Download [LM Studio](https://lmstudio.ai/)
2. Load a model (e.g., `Qwen2.5-Coder-14B-Instruct`)
3. Start the local server (default: `http://localhost:1234`)
4. In the dashboard **Settings > Configuration > Local LLM**, set:
   - **OpenAI-Compatible URL:** `http://host.docker.internal:1234/v1`
   - **API Key:** `lm-studio`
   - **Model:** `qwen2.5-coder-14b-instruct`

Or via `.env`:
```env
OPENAI_COMPATIBLE_BASE_URL=http://host.docker.internal:1234/v1
OPENAI_COMPATIBLE_API_KEY=lm-studio
OPENAI_COMPATIBLE_MODEL=qwen2.5-coder-14b-instruct
```

### vLLM

```bash
python -m vllm.entrypoints.openai.api_server \
  --model Qwen/Qwen2.5-Coder-14B-Instruct \
  --port 8000
```

Set in dashboard or `.env`:
```env
OPENAI_COMPATIBLE_BASE_URL=http://host.docker.internal:8000/v1
OPENAI_COMPATIBLE_API_KEY=vllm
OPENAI_COMPATIBLE_MODEL=Qwen/Qwen2.5-Coder-14B-Instruct
```

### text-generation-webui

```env
OPENAI_COMPATIBLE_BASE_URL=http://host.docker.internal:5000/v1
OPENAI_COMPATIBLE_API_KEY=tgw
OPENAI_COMPATIBLE_MODEL=default
```

## Option 3: Cloud Providers via the Dashboard UI

Cloud LLM providers (Anthropic, OpenAI, Google Gemini) don't require `.env` configuration at all. Just:

1. Start the stack with `docker compose up -d`
2. Open **Settings > Configuration** in the dashboard
3. Enter your API key(s) and click **Save Changes**

No restart needed — the keys take effect immediately.

## Option 4: Heuristic-Only Mode (No LLM at All)

ReviewPolicy works without any LLM. Simply don't configure any provider keys.

In this mode, you still get:
- Policy validation against `CODE-POLICY.md`
- ESLint analysis
- npm audit security scanning
- Security pattern detection (SQL injection, XSS, hardcoded secrets, etc.)
- Dependency freshness checking
- Health scoring

You lose:
- Natural language code review
- AI code detection
- Auto-fix suggestions
- Consensus review
- Context drift detection

This is useful for CI pipelines where you want fast, deterministic results.

## Performance Tips

- **GPU acceleration:** Ollama automatically uses your GPU if available. Check with `ollama ps`.
- **Model caching:** Models are cached after first download. Subsequent starts are instant.
- **Concurrent requests:** Local models handle one request at a time. For parallel scans, consider using a cloud provider for the LLM tier.
- **Memory:** Ensure your system has enough RAM for the model plus ~2GB for the ReviewPolicy stack.
- **Context window:** Local models typically support 4K-32K context. ReviewPolicy optimizes prompts to fit within the model's context window.

## Mixing Local and Cloud

You can use local models for routine reviews and cloud providers for consensus. Configure both via the dashboard **Settings > Configuration** page — set Ollama URL in the **Local LLM** section and add a cloud provider key in the **LLM Providers** section.

ReviewPolicy's auto-detection will use both. Consensus review aggregates results from all available providers.
