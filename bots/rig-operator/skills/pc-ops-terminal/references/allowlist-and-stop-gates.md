# Tiered Allowlist and Stop Gates

## Tier 1: Unattended Allowed (When Queued by Myles)

- **Windows Package Managers (signed/official sources):**
  - `winget install --exact --silent --accept-package-agreements --accept-source-agreements <ID>`
  - `choco install <pkg> -y` (only official community/verified packages)
- **Developer & AI Runtimes:**
  - `uv tool install`, `pip install`, `npm install -g`, `pnpm add -g`
  - `git`, `gh`, `ripgrep`, `jq`, `fd`, `fzf`, `ffmpeg`, `pwsh`
- **Local LLM Engines & Free Weights:**
  - `ollama pull <model:tag>`, Hugging Face `hf download`, `llama.cpp` releases from official GitHub repo (SHA-256 verified)
- **Read-Only Telemetry & Diagnostics:**
  - `nvidia-smi`, `Get-Service`, `Get-CimInstance`, `Get-Volume`, `tailscale status`, `winget list`

## Tier 2: Explicit Human Yes Required (Hard Stop)

Stop the current job, write `BLOCKED: AWAITING HUMAN YES` to `<NAS_ROOT>/Team/Logs/`, and message Myles before proceeding if a task requires:

1. Any paid software, subscription, API credit, or checkout page.
2. Reading, copying, printing, or editing `.env`, Bitwarden entries, SSH private keys, or auth tokens.
3. Changing Windows Defender/Firewall rules, Tailscale ACLs/routes, BitLocker, or disk partitions/formatting.
4. Deleting files or folders outside `<PC_SCRATCH_DIR>` or `Temp`.
5. Installing unsigned executables, cracked/pirated software, or unknown third-party `.exe`/`.msi` binaries without verified publisher + SHA-256.
6. Rebooting `<TAILNET_PC_HOST>` without confirming unattended logon/Tailscale recovery behavior first.
