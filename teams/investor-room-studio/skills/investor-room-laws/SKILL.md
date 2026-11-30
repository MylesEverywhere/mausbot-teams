---
name: investor-room-laws
description: Enforce SVGM House Laws, S2 18-Hole Master Scorecard geometry, Nov 8 document-type routing, and U52 TWC-Gate truth across every Investor Room artifact.
---

# Investor Room House Laws & Architecture

Every Investor Room artifact, scorecard row, and briefing pack must pass these rules before leaving `#Investor-Room-Build`.

## 1. Visual & Typographic Gates (SVGM House Laws)
1. **Grounds:** Stage Black `#000000` and Mineral Asphalt `#040404`. Reject warm-cream or terracotta palettes (`#F4F1EA`, `#F5F2EB`, `#F7F4EE`, `#D97757`, `#C86D51`).
2. **Typography (`U49` / `U55` / `U58`):** Strictly Zero-Serif, Zero-`Inter`, and Zero-Monospace. Use Golf Everywhere / Acumin Wide (`800` Black anchor + `300` Light qualifier at `-0.03em` tracking for `U58` display lockups, tabular lining numerals). Web body copy floor is `17px`.
3. **Sacred Numbers (`U27` / Law 59):** Snap margins, padding, gaps, type sizes, opacity %, blur px, and counts to `3, 7, 9, 11, 17, 18, 19, 22, 33, 44, 55, 66, 77, 81, 87, 99, 111, 144`. Keep `81` Frame safe insets on `1920x1080`.
4. **Equal-Measure & Horizon Symmetry (`U56` / `U55`):** Framed text boxes lock top padding, inner band gaps, and bottom padding to one Sacred step (`17px` Card, `33px` Panel desktop, `22px` Panel mobile). Twin columns lock top and bottom horizons within `1.0px`.
5. **Copy Hygiene (`U29` / `U44` / `U53` / `U55`):** Zero visible commas in display copy, zero em-dashes (`U+2014`), zero `~` or approx symbols, zero single-word orphans (`U29`), and Zero-LMS coaching/founder voice (no generic UI boilerplate).

## 2. Canonical S2 18-Hole Master Scorecard
- Target room architecture: **S2 Twin-Column 18-Hole Master Scorecard** inside the exact `1758px` `81` Frame (`OUT 01-09` left column, `IN 10-18` right column, `0px` horizon delta, `0` scroll on `1920x1080`).
- Admin-only Activity Log lives in the top header bar rather than displacing an 18-hole card slot.
- Returning login (`M4` + `F8`), Hole 19 intake (`A+C`), NDA (`A`), and Welcome (`L1`) remain gated entry stages feeding the room.

## 3. Document-Type Routing (Nov 8 Contents Use-Case Map)
Choose the layout format from the artifact's natural structure instead of forcing one shell:
- **Chapter reading docs** (Executive Summary, Risk Analysis, Path To Ascension, Operating Plan, Marketing Plan): `U36` Contents Cover (Doors edition) + Law 36 / L2 Executive Spine reader.
- **Document lists** (Supporting Legal & Offering Docs, Master Room Index): Card with `SVGMKey` portals.
- **18-chapter decks & story packs** (The Story So Far, Early Adopter expanded 9 -> 18): `U37` Out and In (two nines of keys; flat scorecard rows `111` in print with Fibonacci step-up on numbers).
- **Phase lists** (Sources & Uses, Phase 1 Construction Timeline): Phase grid on cover, keys and score inside.
- **Category collections** (Competitor Research): Category doors, cover reports play, then card with keys.
- **Print outputs:** Flat US Letter scorecard + distilled `-INTERNAL.pdf` separation.

## 4. TWC-Gate (`U52`), Clean vs HELD, and Daymark
- Zero cross-document numeric contradictions: every dollar, square footage, bay count, and timeline figure reconciles to The Odyssey Pro Forma, Sources & Uses, and CFO/CLO truth.
- `HELD` / internal ruling items stay isolated from investor-facing `CLEAN` JSON and HTML builds (`U18` split).
- Name every created file with Daymark before saving; route uncertain names to `Keeper`.
