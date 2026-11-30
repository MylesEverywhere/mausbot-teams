---
name: pc-dev-runtime-bootstrap
description: Verify and install core Windows developer and AI runtimes including PowerShell 7, Git, gh, uv, Python, Node, VC++ Redistributables, CUDA, WSL2, and Docker GPU.
---

# PC Dev Runtime Bootstrap

> **Provenance (2026-11-30):** Built to prevent the prerequisite failures (missing VC++ runtimes, outdated PowerShell, broken Python/CUDA paths, unconfigured WSL2) that derail CLI and local-AI installs.

## Shop Laws

1. **Probe Before Installing (`FINAL`):** Always detect existing versions of `pwsh`, `git`, `gh`, `uv`, `python`, `node`, `pnpm`, `nvidia-smi`, `wsl`, and `docker` before running `winget` so working toolchains are never clobbered.
2. **Prefer `uv` and `winget` (`PROPOSED`):** Use `winget` for system runtimes (`Microsoft.PowerShell`, `Git.Git`, `GitHub.cli`, `OpenJS.NodeJS.LTS`, `Microsoft.VCRedist.2015+.x64`) and `uv` (`astral-sh.uv`) for isolated Python tools so system Python stays clean.
3. **WSL2 / Docker Reboot Gate (`FINAL`):** Enabling WSL2 features (`wsl --install`) or Docker Desktop installation often requires a Windows reboot. Flag the reboot requirement and wait for Myles's explicit yes before rebooting `<TAILNET_PC_HOST>`.
4. **CUDA & Driver Alignment (`PROPOSED`):** Match Python/PyTorch/llama.cpp CUDA wheels strictly to the installed NVIDIA driver's supported CUDA runtime reported by `nvidia-smi`.

## Deterministic Verification Gate

```powershell
# Run full runtime probe on <TAILNET_PC_HOST>
foreach ($bin in @("pwsh","git","gh","uv","python","node","pnpm","docker","wsl","nvidia-smi")) {
  $found = Get-Command $bin -ErrorAction SilentlyContinue
  if ($found) { Write-Output "$bin=OK ($($found.Source))" } else { Write-Output "$bin=MISSING" }
}
```

**Pass Condition:** Every requested runtime reports `OK`, prints its version (`--version` exit `0`), and any newly installed runtime is logged in `<NAS_ROOT>/Ledger/Installed-Software-Ledger.md`.
