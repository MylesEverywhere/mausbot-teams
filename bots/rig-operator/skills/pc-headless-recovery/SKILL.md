---
name: pc-headless-recovery
description: Diagnose and recover unattended Windows headless black screens, sleep states, and hung RustDesk or Tailscale services over Tailscale SSH without blind reboots.
---

# PC Headless Recovery

> **Provenance (2026-11-30):** Added per 2026-11-30 research into unattended RustDesk + Tailscale Windows automation. Prevents overnight stalls caused by headless black screens, Windows sleep, or hung RustDesk GUI processes.

## Shop Laws

1. **Diagnose Before Reboot (`FINAL`):** Never reboot `<TAILNET_PC_HOST>` as a first response. Run `scripts/preflight-check.ps1` over Tailscale SSH first to isolate service, display, and power state.
2. **Service Recovery Over SSH (`FINAL`):** If RustDesk freezes or renders black while SSH responds, restart the `RustDesk` service cleanly over SSH and wait `5` seconds before re-testing port `21118`.
3. **Display Check Mandatory (`FINAL`):** Confirm an active display adapter with non-zero resolution (hardware dummy plug or WDDM virtual display driver) before declaring GUI computer use ready.
4. **Awake Policy Enforcement (`PROPOSED`):** Keep AC sleep and hibernate disabled while unattended job queues are active (`powercfg /change standby-timeout-ac 0`).
5. **Escalation Boundary (`FINAL`):** If SSH is unreachable, Tailscale shows offline, or Windows is stuck at a credential/BitLocker prompt, stop and send an urgent alert to Myles.

## Deterministic Verification Gate

Run `scripts/preflight-check.ps1` over SSH:

```powershell
ssh <TAILNET_PC_USER>@<TAILNET_PC_HOST> "powershell -NoProfile -ExecutionPolicy Bypass -File -" < skills/pc-headless-recovery/scripts/preflight-check.ps1
```

If `RustDesk` is stopped or hung while SSH works:

```powershell
ssh <TAILNET_PC_USER>@<TAILNET_PC_HOST> "powershell -NoProfile -Command \"Restart-Service RustDesk -Force; Start-Sleep 5; (Get-Service RustDesk).Status\""
```

**Pass Condition:** `preflight-check.ps1` prints `PREFLIGHT_OK`, `RustDesk = Running`, `Tailscale = Connected`, and a non-zero display resolution.
