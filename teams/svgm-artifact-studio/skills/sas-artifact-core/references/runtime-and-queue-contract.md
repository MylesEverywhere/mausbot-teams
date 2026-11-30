# Runtime Safety, Queue & Pre-Flight Contract

## 1. Fail-Closed Pre-Flight Gate (`B12`, `F2 = A`)
Every scheduled routine runs this exact check before touching any workspace file:
1. Verify `<SHARED_PAUSE_FILE>` does NOT exist (global kill switch).
2. Verify the NAS SMB mount holding `<NAS_ROOT>` is active (`mount | grep -q '<NAS_MOUNT_NAME>'`) within a `5`-second timeout, AND `<NAS_ROOT>/Team/.mount-sentinel` exists. If unreachable, abort immediately with `ABORT: NAS_UNMOUNTED` and write zero files locally.
3. Verify `<NAS_ROOT>/Team/PAUSE` does NOT exist (local team kill switch).
4. Verify `<NAS_ROOT>/Team/preflight.json` exists with non-null `weekly_budget_cap`, `soul_approved: true`, `jurisdiction_mode: "sole-owner-F1A"`, `bots_host_verified: true`, and zero unresolved `<...>` placeholders (`T03`, `F5`).

## 2. Post-Import `bots.json` Host Verification (`T03`)
Because OpenMausBot `newBotDefaults.profile.cloudBackend` defaults to `"vps"`, Chief of Staff MUST inspect OpenMausBot's local `bots.json` immediately after import and verify all 5 `SVGM Artifact Studio` bots (`sas-studio-producer`, `sas-corpus-scout`, `sas-artifact-architect`, `sas-parity-auditor`, `sas-law-voice-qc`) are bound to `This computer / Auto` (`<LOCAL_HOST>`), NOT `"vps"`, before Phase 1 activation (`F2 = A`).

## 3. Weighted Round-Robin Queue & Atomic Builds (`T04`)
- Queue source: `<NAS_ROOT>/Team/Queue.json` tracking `{project_id, brand_id, use_case_id, slug, content_hash, priority, retry_count, status}`.
- **Anti-starvation:** Cycle across active `use_case_id` lanes round-robin so one failing artifact cannot starve 11 other lanes.
- **Auto-quarantine:** Any item reaching `retry_count > 2` moves to `status: "quarantined"` and surfaces a decision card in `Deliverables/Decision-Sheets/` for Myles.
- **Heavy PDF / Browser Cap:** Pin Chromium/Playwright/`pikepdf` builds to `<LOCAL_HOST>`, skip unchanged `sha256` hashes, compile at most `1` multi-page PDF (or `<= 3` one-pagers) per `30m` pass, and write into temp dir + atomic `mv` with `READY.json` written last.
- **Chrome CDP Lock:** `Law and Voice QC` acquires `/tmp/svgm-chrome-cdp.lock` before opening `chrome-devtools` (`5:10-5:30 am CT`, strictly clear of `Video Studio`'s `5:45 am CT` slot).

## 4. Rule 19 SMB-Safe Indexing & Drive Master Handoff (`B11`, `B12`)
- **Index-only SMB reads:** Never run recursive `ls -la` or `find` crawls over the NAS SMB share; query `<NAS_ROOT>/Registry/projects.json` or brand JSON indexes only.
- **Drive Master Handoff:** Whenever any pack requires a Google Sheet edit, write a structured JSON/Markdown change-request packet to `<NAS_ROOT>/Team/Handoffs/Drive-Master/<YYYY-MM-DD>-<run_id>.md` via `Chief of Staff`. Zero direct `gsheets_update_values`, `gsheets_append_rows`, or `sheets_set_cell` calls.
