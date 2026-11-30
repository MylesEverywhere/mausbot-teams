# Brand Isolation, Audit Matrix & 12-Use-Case Router

## 1. `brand.manifest.json` Schema (Fail-Closed)
Every project binds one `brand.manifest.json` before `Artifact Architect` or `Law and Voice QC` runs:
- `brand_id`: `golf-everywhere` | `golf-university` | `the-hot-shoppe` | `dress-code` | `state-of-being` | `take-it-or-leave-it` | `seniormatics` | `svgm`
- `house_law_profile`: `svgm-asphalt` | `gu-editorial-light` | `client-override`
- `token_source`: single canonical path (never two conflicting CSS/DESIGN sources)
- `spacing_ladder`: `sacred` | `phi` | `8pt` | `GAP` (if `GAP`, halt and emit a `GAP` card to `Studio Producer`)
- `exempt_laws[]`: explicit list of overridden SVGM laws (e.g., `["U40", "U49", "U55"]` for `seniormatics` or `["U49", "U33-blur", "U55-5050"]` for `gu-editorial-light`)
- `allowed_routes[]`: prevents `Law 51 GOLF EV` or `S2 18-Hole` templates from stamping onto non-GE brands (`B06`)

## 2. `audit-matrix.json` Component-Role Scoping (`T05`)
To prevent internal standard contradictions, numeric checks bind to `(brand_id, use_case_id, component_role)`:
- `key_min_height`: `portal_key: 144` | `outin_key: 127` | `cover_key: 77` | `collection_key: 55` | `action_pill: 55`
- `hero_luminance_mode`: `pressed_in_22` (`<= 22%` white per `U40`) OR `slowalker_99` (`99%` white per Slowalker, must be explicitly declared in artifact spec)
- `comma_gate`: `zero_commas` on `#stage1920` KPI/display tracks (`U55`) vs `prose_commas_allowed` on legal, grant, manuscript, and long-form reader prose (`UC-02`, `UC-08`, `UC-09`, `UC-12`)
- `em_dash_gate`: `0` occurrences of `U+2014` globally in all external/clean copy (Standing Rule 5)

## 3. Per-Brand Media `register.json` (`U10` / `U25` Guard)
Partitioned strictly by `brand_id` (`Tenants/<tenant_id>/media-register.json`):
- Checks `clearance_status === "cleared"`, `brand_id` matches active project, `people[]` contains zero entries from `blocked_people[]` (e.g., Golf University `Zach`, `Cody`), and `root_id` appears at most once per document (or per chapter inside binders).

## 4. 12-Row `use-case-router.json` (`T06`)
Updates the Nov 8 Contents Use-Case Map with Myles's Nov 9 Category Collection override and adds native archetypes for all 12 use cases:
- `chapter_reading_doc` (`UC-01` Exec Summary/Risk/Path/Operating/Marketing, `UC-03`, `UC-06`) -> `U36` Contents Cover + Law 36 / L2 Reader
- `document_list` (`UC-01` Legal Docs, Room Index) -> Card with `SVGMKey` portals (`S2` 18-Hole for `UC-01`)
- `eighteen_chapter_deck` (`UC-01` Story So Far, Early Adopter 9->18) -> `U37` Out and In (two nines; flat `111` print scorecard)
- `phase_list` (`UC-01` Sources & Uses, Timeline; `UC-04` Town Phases) -> Phase grid on cover, keys and score inside
- `category_collection` (`UC-01` Competitor Research, `UC-04` 60+ Town Matrix) -> **Desktop (`1920x1080`): all-on-one-screen 4-col (`55px` keys)**; **Phone (`390x844`): parts-as-doors** (Nov 9 ruling)
- `school_workspace_u51` (`UC-02`) -> `U51` School Cover / 2-Col Course Home / Cinema Player + Kindle Reader
- `commerce_drop` (`UC-05`) -> Lookbook / Drop Card + `/api/droplist` hook
- `web_microsite_u59` (`UC-07`) -> Kubrick `U54`/`U57`/`U59` local funnel -> Studio Intake
- `client_advisory_book` (`UC-08`) -> `client-override` chassis deck/book
- `longform_manuscript` (`UC-09`) -> Print + Kindle + Web Reader parity
- `editorial_campaign` (`UC-10`) -> Newsletter / Press Monograph / Paid Ads Brief
- `design_system_release` (`UC-11`) -> Token/Spec Pack + 3-Test Pilot Gate
- `grant_compliance_pack` (`UC-12`) -> Narrative + Budget Exhibit Pack

## 5. `U18` Build Tree Separation (`B07`)
- Compile public/investor/client outputs into `dist/public/` with `ALLOW_HELD_VIEW = false`, zero `*-held-internal.json` files, and `"held"` stripped from URL query/hash parsing.
- Compile internal `HELD` review sheets exclusively into `dist/internal/` (with `INTERNAL ONLY` print watermark).
- In web readers, validate every external citation URL against `/^https?:\/\//i` before rendering `<a href>` (`B08`).
