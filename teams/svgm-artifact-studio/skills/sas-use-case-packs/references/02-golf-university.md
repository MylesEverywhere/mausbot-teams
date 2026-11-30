# Pack 02: Golf University Courses, Books & Reference Library (`UC-02`)

- **Brand & Profile:** `golf-university` (`gu-editorial-light`: White `#FFFFFF` + Mist `#F4F7FC`, serif display `Bookman Old Style` / `Gelasio` <= `600` weight, `Geist` body, sentence case).
- **Exempt Laws:** `U49` Zero-Serif, `U33` backdrop-blur glass, `U55` 50/50 split (`50/50` is banned in GU), and `Law 51 GOLF EV`.
- **Spacing Ladder Guard (`B05`):** Pin one canonical `token_source` in `golf-university/brand.manifest.json`. Do not mix `8pt` (`tokens.css`) and `Phi` (`System Profile.md`) ladders; if unresolved (`GAP`), halt and emit a `GAP` card for Myles.
- **School Architecture (`U51`):** Separate School navigation (`1` mode switch, Reference Library, Student Login) from Course workspace (Hero Cover, 2-col Course Home, Cinema Player + Playlist), backed by `1` shared canonical `course-assets` schema across hero, modules, player, and Kindle/PDF library.
- **Media Guard (`U10`):** Enforce `blocked_people[]` (reject `Zach`, `Cody`) and `U25` one-root-image-once rule on every thumbnail and book plate.
- **Voice (`U53`):** Myles's direct coaching voice; zero generic LMS boilerplate.
