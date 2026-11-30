---
name: pc-ops-terminal
description: Execute deterministic PowerShell, winget, choco, uv, pip, npm, git, and gh commands on the remote Windows PC over Tailscale SSH with tiered allowlist and stop gates.
---

# PC Ops Terminal

> **Provenance (2026-11-30):** Built from Myles's directive: *"run terminal commands and download and install cli's local language models, software etc"* with tiered allowlist approval. Prevents slow GUI-typing errors, stale PATH failures, and unapproved system mutations.

## Shop Laws

1. **SSH-First, GUI-Second (`FINAL`):** Run all CLI queries, package installs, and diagnostics over Tailscale OpenSSH (`ssh <TAILNET_PC_USER>@<TAILNET_PC_HOST>`) using `powershell -NoProfile` or `pwsh`. Reserve RustDesk GUI for visual apps or UAC checks.
2. **Tiered Allowlist Gate (`FINAL`):** Unattended installs are allowed ONLY for free, signed, or official-registry packages queued by Myles (`winget`, `choco`, `uv`, `pip`, `npm`, `git`, `gh`, `ollama`, Hugging Face). See `references/allowlist-and-stop-gates.md`.
3. **Hard Stop Conditions (`FINAL`):** Stop immediately and ask Myles in chat before any action that spends money, touches Bitwarden/credentials, modifies Windows Firewall/Tailscale/disk partitions, deletes outside a designated scratch folder, or downloads pirated/unsigned software.
4. **Refresh PATH After Every Install (`FINAL`):** Reload `Machine` and `User` PATH variables inside PowerShell before running post-install checks so newly installed CLIs are verified cleanly.
5. **Log Every Run (`FINAL`):** Capture command, exit code, and trimmed stdout/stderr into `<NAS_ROOT>/Team/Logs/YYYY-MM-DD-rig-ops.log`. Zero secrets in logs.

## Deterministic Verification Gate

Run after every package install (example `<CLI_BIN>`):

```powershell
# Reload PATH in current PowerShell session
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# Verify binary resolution and version
$cmd = Get-Command <CLI_BIN> -ErrorAction Stop
& $cmd.Source --version
```

**Pass Condition:** `Get-Command` resolves a concrete executable path, `--version` exits `0`, and the version is recorded in `<NAS_ROOT>/Ledger/Installed-Software-Ledger.md`.
