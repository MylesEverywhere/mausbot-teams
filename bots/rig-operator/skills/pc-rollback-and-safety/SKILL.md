---
name: pc-rollback-and-safety
description: Snapshot Windows state before installs, verify SHA-256 hashes and Authenticode signatures on direct downloads, maintain the software ledger, and roll back failed installs cleanly.
---

# PC Rollback and Safety

> **Provenance (2026-11-30):** Built for unattended Windows installs on `<TAILNET_PC_HOST>` so overnight package updates never leave a half-broken environment without a clean rewind path.

## Shop Laws

1. **Snapshot Before Major Changes (`FINAL`):** Before installing runtimes, drivers, or multi-package batches, run `winget export` and create a System Restore Point (when System Protection is enabled).
2. **Verify Direct Downloads (`FINAL`):** Any direct installer outside `winget`/`choco` must pass both `Get-FileHash -Algorithm SHA256` against the official vendor checksum AND `Get-AuthenticodeSignature` returning `Valid` (or stop and ask Myles).
3. **Single Software Ledger (`FINAL`):** Record every installed or removed package in `<NAS_ROOT>/Ledger/Installed-Software-Ledger.md` with package ID, version, source, SHA-256 or winget ID, and rollback command.
4. **Clean Rollback on Failure (`FINAL`):** If post-install verification fails, uninstall the failed package immediately (`winget uninstall --exact --id <ID> --silent`), capture the error log, and mark the job `ROLLED_BACK`.
5. **No Blind Registry/System Edits (`PROPOSED`):** Never modify `HKLM\SYSTEM` or driver signing settings without Myles's explicit yes.

## Deterministic Verification Gate

```powershell
# 1. Pre-install winget snapshot
winget export -o "$env:TEMP\winget-snapshot-latest.json" --accept-source-agreements

# 2. Verify downloaded binary hash and Authenticode signature
Get-FileHash "<INSTALLER_PATH>" -Algorithm SHA256
(Get-AuthenticodeSignature "<INSTALLER_PATH>").Status

# 3. Verify clean uninstall when rolling back
winget list --exact --id "<PACKAGE_ID>"
```

**Pass Condition:** Pre-install JSON snapshot exists, direct installers show matching SHA-256 + `Status = Valid`, and failed installs show absent in `winget list` after rollback.
