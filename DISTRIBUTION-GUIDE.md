# Distribution Guide: Obfuscated Binary

To distribute **ReviewPolicy** to external developers without revealing source code, we use a two-step process: **Bundling** (for obfuscation) and **Compilation** (for a standalone executable).

## 1. Prerequisites

You need `esbuild` and `pkg` installed (or run via `npx`).

## 2. Step 1: Bundle & Minify (Obfuscation)

We use `esbuild` to bundle all dependencies and local code into a single, minified JavaScript file. This makes the code unreadable.

```bash
npx esbuild packages/cli/src/index.ts --bundle --platform=node --outfile=out/rp.js --minify
```

**Artifact**: `out/rp.js` (Obfuscated JS)

## 3. Step 2: Create Executable (Binary)

We use `pkg` to package the bundled JS and the Node.js runtime into a single executable file. This allows the developer to run the tool **without installing Node.js**.

```bash
npx pkg out/rp.js --output out/rp.exe --targets node18-win-x64
```

**Artifacts**: 
- `out/rp.exe` (Windows)
- `out/rp-macos-x64` (macOS - Intel & M1/M2/M3 via Rosetta)

## 4. Delivery & Usage

### Windows Developers
Send them `rp.exe`. They run:
```powershell
.\rp.exe init
```

### macOS Developers
Send them `rp-macos-x64`. They should:
1.  Rename it to `rp` (optional, for convenience).
2.  Make it executable:
    ```bash
    chmod +x rp
    ```
3.  Run it:
    ```bash
    ./rp init
    ```
    *(If they get a security warning, they can run `xattr -d com.apple.quarantine rp`)*

## 5. Sharing via GitHub (Securely)

**Context**: GitHub *automatically* attaches a "Source code (zip)" link to every release. You cannot disable this.

### Option A: Private Repo (Internal Team Only)
If your repo is **Private**, only team members can see the release (and the code). This is fine for internal distribution.

### Option B: "Binaries-Only" Repo (External Clients)
To share binaries **publicly** without exposing your source code:

1.  Use your **public releases repo**: `https://github.com/nihalcastelino/code-policy-public`
2.  (Done) It contains *only* this `README` and `DISTRIBUTION-GUIDE`.
3.  Create Releases in *that* repo and upload your binaries there.
    *   *The "Source code (zip)" will effectively be empty/harmless.*

### Option C: Cloud Storage (Simplest)
Just upload `rp.exe` and `rp-macos-x64` to a Google Drive / OneDrive folder or S3 bucket and share the link.

> **Note**: They will still need to provide an `ANTHROPIC_API_KEY` (via `.env` or environment variable) if they use the `--with-llm` flag.
