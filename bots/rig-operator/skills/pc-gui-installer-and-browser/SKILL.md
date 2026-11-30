---
name: pc-gui-installer-and-browser
description: Install GUI-only Windows apps via RustDesk computer use when winget or silent flags are unavailable, blocking bundled adware and stopping on logins, CAPTCHAs, or payments.
---

# PC GUI Installer and Browser

> **Provenance (2026-11-30):** Built for Windows software that lacks a `winget` package or requires a visual installer wizard inside RustDesk (`cua-driver`) on `<TAILNET_PC_HOST>`.

## Shop Laws

1. **Silent Installer First (`FINAL`):** Before clicking through a GUI wizard, check `winget` first, then check vendor silent flags (`/S`, `/qn`, `/VERYSILENT /NORESTART`) on a SHA-256 + Authenticode verified installer.
2. **Zero Adware & Telemetry (`FINAL`):** Read every wizard checkbox in RustDesk `screenshot` captures; uncheck any bundled browser extension, toolbar, antivirus trial, or telemetry opt-in before clicking Next.
3. **Hard Stop Gates (`FINAL`):** Stop immediately and alert Myles if any installer or browser flow presents a **CAPTCHA / anti-bot gate, account sign-in, license key prompt, or payment screen**. Never bypass or guess credentials.
4. **Verify Binary After Wizard (`FINAL`):** Confirm the installed application appears in Windows Installed Apps / `Get-Command` or launches cleanly in a post-install screenshot.

## Deterministic Verification Gate

```powershell
# Confirm new GUI application registered cleanly in Windows Uninstall registry or Program Files
Get-ItemProperty HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*, HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\* |
  Where-Object { $_.DisplayName -like "*<APP_NAME>*" } |
  Select-Object DisplayName, DisplayVersion, Publisher
```

**Pass Condition:** `DisplayName`, `DisplayVersion`, and expected `Publisher` return non-empty, `cua-driver` screenshot shows clean completion (no error dialog), and `<NAS_ROOT>/Ledger/Installed-Software-Ledger.md` is updated.
