---
name: rustdesk-computer-use
description: Drive the RustDesk desktop client on the local host via OpenMausBot cua-driver over direct Tailscale IP to operate the remote Windows PC GUI cleanly.
---

# RustDesk Computer Use

> **Provenance (2026-11-30):** Built from Myles's directive: *"control rustdesk through computer use and operate my pc through computer use and tailnet while im not on it"*. Prevents misclicks, relay timeouts, UAC black-screen stalls, and leaked password frames.

## Shop Laws

1. **Tailscale Direct IP Only (`FINAL`):** Connect RustDesk directly to `<TAILNET_PC_IP>:21118` over the Tailnet, never via public relay servers unless Myles explicitly approves fallback.
2. **Bitwarden Pointer Only (`FINAL`):** Retrieve the unattended permanent password strictly from Bitwarden at session start. Never echo, write to disk, or capture the password field in a saved screenshot.
3. **AX-First Click-Verify Loop (`FINAL`):** Before any destructive or installer click inside RustDesk, inspect window focus via `cua-driver` (`get_window_state` / `screenshot`), click once, then take a fresh `screenshot` to confirm the UI advanced.
4. **UAC Service Requirement (`FINAL`):** RustDesk on `<TAILNET_PC_HOST>` must run as a Windows System Service so UAC elevation prompts render instead of a black screen. If UAC blacks out, stop GUI clicks and run `pc-headless-recovery`.
5. **Lock-Screen Hard Stop (`FINAL`):** If RustDesk displays the Windows interactive sign-in screen without auto-login or safe unlock path, stop and alert Myles immediately; never brute-force or store Windows account passwords in prompts.
6. **Screenshot Discipline (`PROPOSED`):** Save milestone proof screenshots to `<NAS_ROOT>/Screenshots/` with Daymark naming (`What-Category-Business-Kind-YYYY-MM-DD.png`) via `pc-tailnet-file-bridge`.

## Deterministic Verification Gate

Run on `<LOCAL_HOST>` before starting a GUI session, and over SSH to `<TAILNET_PC_HOST>` for service status:

```bash
# 1. Confirm Tailscale peer is online (exit 0, Online=true)
tailscale ping --c 1 <TAILNET_PC_HOST>

# 2. Confirm RustDesk TCP direct port 21118 answers over Tailnet
nc -z -w 3 <TAILNET_PC_IP> 21118 && echo "RUSTDESK_PORT_OK"

# 3. Confirm Windows RustDesk service is Running
ssh <TAILNET_PC_USER>@<TAILNET_PC_HOST> "powershell -NoProfile -Command \"(Get-Service RustDesk).Status\""
```

**Pass Condition:** `tailscale ping` succeeds, `RUSTDESK_PORT_OK` prints, `(Get-Service RustDesk).Status` returns `Running`, and `cua-driver` screenshot shows an active desktop (not black screen or lock screen). See `references/uac-and-display-checklist.md`.
