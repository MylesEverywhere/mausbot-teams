# Pack 07: DFW Local Corridor Microsites & AEO/SEO Funnels (`UC-07`)

- **Brand & Profile:** `golf-everywhere` (`svgm-asphalt`, `sacred` spacing ladder).
- **Primary Formats:** `web_microsite_u59` (Kubrick `U54`/`U57`/`U59` local corridor landing pages + `/centerpoint` hero + A6 `SVGMKey` buttons + `/bakein` ghost dividers -> Swing Studio `/studio/intake/`).
- **Canonical Truth & Wiring (`U52`):** Pull pricing tiers, Highland Village Studio location data, and schema markup strictly from `data/microsites/*.json` and live `/studio/` specs. Verify `>= 17px` body copy on desktop and mobile (`U54`), `0` mock/dock chrome in clean outputs, and clickable Contact / Terms / Privacy links.
- **Pipeline Routing (`B11`):** Stage microsite JSON/HTML patches inside `<NAS_ROOT>/Projects/golf-everywhere/uc-07/<run_id>/Staging/` awaiting Myles's Combiner go; never push to Master automatically.
