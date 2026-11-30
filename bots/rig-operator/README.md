# Rig Operator (OpenMausBot Solo Bot)

Unattended Tailnet Windows PC operator combining **RustDesk computer use (`cua-driver`)** on your Mac mini with **Tailscale OpenSSH (`PowerShell` / `winget` / `uv` / `ollama`)** for CLI installs, local LLMs, headless recovery, and daily `Chief of Staff` health rollups.

## 1-Click OpenMausBot GitHub Import

In **OpenMausBot**, click **`+` -> Import -> From GitHub link** and paste:

```text
https://github.com/MylesEverywhere/mausbot-teams/tree/main/bots/rig-operator
```

## Included Skills (`11`)

| Skill | Purpose |
| :--- | :--- |
| `rustdesk-computer-use` | Drive Mac mini RustDesk GUI via `cua-driver` over direct Tailscale IP (`:21118`) |
| `pc-ops-terminal` | Tailscale OpenSSH + PowerShell lane with Tier 1 allowlist and Tier 2 stop gates |
| `local-llm-installer` | VRAM/NVMe pre-flight, Ollama/GGUF/LM Studio installs, and inference smoke tests |
| `pc-headless-recovery` | Black-screen, sleep, virtual-display, and RustDesk service recovery over SSH |
| `pc-rollback-and-safety` | Pre-install `winget export` snapshots, SHA-256/Authenticode checks, and rollbacks |
| `pc-gpu-and-health-monitor` | CPU/RAM/GPU temps, VRAM, disk `< 15%` alerts, and `6:15 am CT` CoS brief block |
| `pc-job-queue-runner` | Sequential overnight queue execution with kill-switch (`PAUSE`/`STOP`) checks |
| `pc-dev-runtime-bootstrap` | Probe and install `pwsh`, `git`, `gh`, `uv`, Python, Node, CUDA, WSL2, Docker GPU |
| `pc-tailnet-file-bridge` | Encrypted Tailnet transfers with Daymark naming and model-weight exclusion |
| `pc-remote-model-router` | Expose PC local LLMs strictly on `<TAILNET_PC_IP>` (`Model-Endpoints.md`) |
| `pc-gui-installer-and-browser` | GUI-only Windows app installs via RustDesk with adware/CAPTCHA/payment gates |

## Placeholder Contract

Because `mausbot-teams` is public, this folder contains zero private paths, Tailscale hostnames/IPs, usernames, or credentials. Bind `<NAS_ROOT>`, `<TAILNET_PC_HOST>`, `<TAILNET_PC_IP>`, `<TAILNET_PC_USER>`, `<LOCAL_HOST>`, and `<OBSIDIAN_VAULT>` locally during post-import setup.
