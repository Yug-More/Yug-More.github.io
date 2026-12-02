# Release & Redesign Verification

December 2, 2026. Verified against the static `out/` export served locally via Node HTTP and tested in headless Chromium (`google-chrome` + `playwright-core`) and Lighthouse `13.6.0`.

- **Build & static checks**: `npm run lint` (0 errors; `no-img-element` warnings on `<img>` tags used intentionally for static export), `npm run typecheck` (0 errors), `npm run build` (12 static HTML routes + `sitemap.xml` + `404.html`), `npm run verify:export` (12 pages, 632 local links/assets, heading hierarchy, anchors, prohibited-content checks), and `npm test` (6/6 data and export integrity assertions) all pass.
- **Browser functional checks**:
  - Verified zero console errors, zero uncaught page errors, and zero failed local requests across `/`, `/about/`, `/resume/`, and all 8 `/projects/[slug]/` routes.
  - Verified zero broken images (`complete && naturalWidth > 0`) after scrolling across every route.
  - Verified zero horizontal document overflow (`scrollWidth <= innerWidth`) across `320, 375, 390, 430, 768, 1024, 1280, 1440, 1920` px.
  - Verified light/dark theme toggle and `localStorage` persistence (`yug-theme`) across reload.
  - Verified horizontal timeline navigation buttons, milestone detail modal + Escape close, project category filter, project detail modal + `MediaGallery` arrow navigation, research modals (`ProvenanceLab`, `ResultsExplorer`), Snowflake (`Orq`) detail modal, Teaching click-to-load video embed activation, mobile nav drawer open/Escape close, and `prefers-reduced-motion: reduce`.
- **Lighthouse (`13.6.0` on localhost static export)**:
  - Desktop (`--preset=desktop`): Performance `97`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP 0.3s`, `LCP 1.2s`, `TBT 0ms`, `CLS 0`).
  - Mobile (default Moto G 4G throttling): Performance `79`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP 1.4s`, `SI 1.4s`, `LCP 5.6s`, `TBT 60ms`, `CLS 0`).
- **Deployment guard**: `.github/workflows/pages.yml` runs on `push` to `main` and `workflow_dispatch` only; pushing a feature branch does not trigger GitHub Pages deployment.
