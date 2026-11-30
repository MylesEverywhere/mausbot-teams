---
name: sas-use-case-packs
description: Dispatch any SVGM Artifact Studio task across 12 modular use-case packs (UC-01 Investor Room through UC-12 Grants/Youth/NIL) via Registry/projects.json while keeping context lean and Investor Room parity at 100%.
---

# SVGM Artifact Studio Use-Case Pack Dispatcher (`UC-01`..`UC-12`)

**Lean-Context Rule:** Read `<NAS_ROOT>/Registry/projects.json`, match the active `use_case_id`, and load **ONLY** that pack's `references/<NN>-<slug>.md` file plus the tenant's `brand.manifest.json`. Never load all 12 packs at once.

## Use-Case Pack Index

| ID | Pack Reference | Brand / Profile | Primary Archetype & Truth Ledger |
| :--- | :--- | :--- | :--- |
| `UC-01` | `references/01-investor-room.md` | `golf-everywhere` (`svgm-asphalt`) | `S2` 18-Hole Scorecard, `U36`/`U37`/Law 36/L2; `Odyssey` + `S&U` (`$0.00` delta) |
| `UC-02` | `references/02-golf-university.md` | `golf-university` (`gu-editorial-light`) | `U51` School/Library/Course schema + Kindle/PDF; `course-assets` schema |
| `UC-03` | `references/03-palmetto-hot-shoppe-jv.md` | `the-hot-shoppe` (`svgm-asphalt`) | Business Plan Reader + JV Waterfall Pack; `CFO`/`CLO` JV model |
| `UC-04` | `references/04-expansion-town-binders.md` | `golf-everywhere` (`svgm-asphalt`) | Phase/Scorecard + Municipal Exhibit Pack; `Expansion Plan` scores |
| `UC-05` | `references/05-dress-code-drops.md` | `dress-code` (`svgm-asphalt`) | Commerce Drop Web + Lookbook Pack; `/api/droplist` + SKU ledger |
| `UC-06` | `references/06-state-of-being-manuals.md` | `state-of-being` (`svgm-asphalt`) | Audio/Manual Reader + Session Guide; wellness protocol corpus |
| `UC-07` | `references/07-dfw-local-microsites.md` | `golf-everywhere` (`svgm-asphalt`) | Web Microsite (`U54`/`U57`/`U59`) -> Studio; `data/microsites/` + `/studio/` |
| `UC-08` | `references/08-seniormatics-client-books.md` | `seniormatics` (`client-override`) | Client Advisory Book/Deck; strict `Tenants/seniormatics/` isolation |
| `UC-09` | `references/09-tioli-book-manuscripts.md` | `take-it-or-leave-it` (`svgm-asphalt`) | Long-form Manuscript + Print/Kindle/Web Reader; `Book Editing Research` |
| `UC-10` | `references/10-newsletters-press-ads.md` | `golf-everywhere` / `svgm` (`svgm-asphalt`) | Editorial Campaign & Press Monograph; `Press Kit` + `Paid Ads` corpus |
| `UC-11` | `references/11-design-system-releases.md` | Target DS repo (`svgm-asphalt` / brand) | Token/Spec Release + 3-Test Gate; `design-systems/` + `Universal Standards` |
| `UC-12` | `references/12-grants-youth-nil.md` | `golf-everywhere` / `golf-university` | Grant Compliance Packet + Budget Exhibit; `grant-compliance` + budget |

## Parity & Escalation Invariant
1. **Zero Dilution on `UC-01`:** When `use_case_id === "UC-01"`, `Parity Auditor` MUST execute the deterministic `Financial-Parity-Engine` (`$0.00` delta) and `Truth-Status-Registry.yaml` blocklists as non-skippable blockers.
2. **New Project Onboarding:** Any ad-hoc ask matching `UC-01`..`UC-12` registers a `projects.json` entry with `tenant_id`, `brand_id`, `use_case_id`, `truth_sources[]`, and `staging_dir` before `Artifact Architect` writes a file.
3. **Human Decision Gates:** Ambiguous brand precedence, `GAP` spacing ladders, or open financial/legal forks halt immediately and surface a numbered decision card via `Studio Producer`.
