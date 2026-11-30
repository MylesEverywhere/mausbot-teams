---
name: sas-artifact-core
description: Enforce Tiered Brand Isolation (F3), U18 Clean vs HELD split, two-registry Open Items (F4), 4-lane GitHub/DS/Media routing, and runtime queue/SMB safety across all 12 SVGM Artifact Studio use cases.
---

# SVGM Artifact Studio Core Contract

Every artifact, reader bundle, scorecard, and briefing packet produced in `#SVGM-Artifact-Bay` obeys this core contract.

## 1. Tiered Brand Isolation (F3 = A)
1. **Load one `brand.manifest.json` per run:** Never mix tokens or house laws across brands.
2. **Layer A (Global Core Invariants, Always On):** `U01` truth-first, `U10` media clearance & blocked-people gate, `U25` one root image once per doc/chapter, `U29` zero orphan words, `U44` Clear Copy, `U52` TWC-Gate parity, `U18` Clean vs `HELD` separation, Daymark file naming (uncertain -> `Keeper`), and zero em-dashes (`U+2014`).
3. **Layer B (Brand Profile + `exempt_laws[]`):**
   - `svgm-asphalt`: Stage Black `#000000` / Mineral Asphalt `#040404`, Zero-Serif & Zero-`Inter` (`U49`), Sacred Numbers (`U27`), `17px` floor, zero commas on display/KPI (`U55`), `U56` equal-measure cards, `U58` two-weight Acumin Wide, `U40` Pressed In (or declared `slowalker_99`), Zero-LMS (`U53`).
   - `gu-editorial-light`: White `#FFFFFF` + Mist `#F4F7FC`, serif display (`Bookman Old Style` / `Gelasio` <= `600`), `Geist` body, sentence case, glass/50-50 banned.
   - `client-override`: Explicit client palette/type (e.g., Seniormatics `#0F172A`, `Inter`, `JetBrains Mono`, extruded keys).
4. **Single `token_source` & `spacing_ladder`:** Each `brand.manifest.json` pins one `token_source` and one `spacing_ladder` (`sacred | phi | 8pt`). If unresolved (`GAP`), halt and emit a `GAP` card rather than guessing.
5. **Detailed Specs:** Load `references/brand-isolation-and-audit-matrix.md` for `audit-matrix.json` component-role rules and the 12-row `use-case-router.json` (including the Nov 9 Category Collection desktop/phone split).

## 2. Clean vs. HELD (`U18`), Open Items (`F4 = A`), & Tenant Isolation
- Split build trees into `dist/public/` (omitting all `*-held-internal.json` and stripping `view=held`) and `dist/internal/` (admin/internal only).
- **Two-Registry Open Items:** `U18_FOUNDER_HELD` (internal decisions/redlines) is ALWAYS stripped from external outputs. `DD_OPEN_ITEMS_LOG` is stripped in Clean Readers/Teasers and attached as Tab 16 only in Institutional DD Binders.
- Every run binds to `Tenants/<tenant_id>/`: zero cross-tenant brand/financial leaks.

## 3. 4-Lane Routing, Drive Master, & Runtime Safety
- **4-Lane Output Routing:** Never mutate shared live repos during cron passes; write only to `<NAS_ROOT>/Projects/<brand>/<project_id>/<run_id>/Staging/` (`READY.json` written last):
  1. Website pages -> Combiner staging packet (never Master).
  2. Design Systems -> proposal bundle awaiting Myles's manual `/push`.
  3. Notes/Laws/Research -> `<OBSIDIAN_VAULT>`.
  4. Video/Photo Masters -> NAS/Drive/R2 + `MEDIA.md` links (never binary `.mp4`/`.mov`/`.psd` in git).
- **No Direct Sheet/Email Mutations:** Ban `gsheets_update_values`, `gsheets_append_rows`, `sheets_set_cell`, `gmail_send`, and `everywhere_gmail_send`. Write Sheet requests to `<NAS_ROOT>/Team/Handoffs/Drive-Master/`; keep Gmail draft-only.
- **Runtime & Queue Rules:** Load `references/runtime-and-queue-contract.md` before any scheduled run (5s fail-closed SMB + dual-PAUSE pre-flight, Rule 19 index-only SMB queries, weighted round-robin `Team/Queue.json`, `/tmp/svgm-chrome-cdp.lock`, and `Team/preflight.json`).
