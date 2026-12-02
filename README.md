# Yug Amol More — Portfolio

Personal portfolio published at [yug-more.github.io](https://yug-more.github.io/).

## Architecture & Layout

- `app/` — App Router static-export pages (`/`, `/about/`, `/resume/`, `/projects/[slug]/`, `/404`), global light/dark theme tokens (`globals.css`, `motion.css`), and local `Schibsted Grotesk` variable font (`app/fonts/schibsted.woff2`)
- `components/layout/` — `Nav` (desktop + accessible mobile drawer + `ThemeToggle`), `Footer`, `Icons`
- `components/sections/` — `Hero`, `AboutSection`, `JourneyTimeline`, `ProjectsSection`, `ResearchSection`, `HackathonsSection`, `TeachingSection`, `ExperienceSection`, `BeyondSection`, `ContactSection`, `ResultsExplorer`
- `components/modals/` — `DetailModal` (focus trap, Escape, scroll lock, restore focus) and `MediaGallery` (thumbnail strip + keyboard Left/Right navigation)
- `components/interactive/` — `ThemeProvider`, `HeroNetworkCanvas`, `ClickToLoadVideo`, `FlowWalkthrough`, `ProvenanceLab`, `MotionSystem`
- `lib/` — typed portfolio records (`portfolio-data.ts`, `projects.ts`, `contributions.ts`, `connections.ts`, `walkthroughs.ts`, `site.ts`, `validate-portfolio.ts`)
- `tests/` — static-export & portfolio data-integrity test suite (`tests/portfolio-integrity.test.mjs`)
- `public/images/` — EXIF-stripped `.webp` photography, verified project UI screenshots, research SVGs, and `ATTRIBUTION.md`
- `.github/workflows/pages.yml` — builds static export (`out/`) and deploys only on pushes to `main` (or manual `workflow_dispatch`)

## Development and Verification

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm run verify:export
npm test
```

`npm run build` outputs a static GitHub Pages bundle to `out/` with trailing slashes (`trailingSlash: true`) and unoptimized images (`images: { unoptimized: true }`).

See `docs/PORTFOLIO_AUDIT.md` and `docs/QA.md` for source verification boundaries, corrected historical event classifications, and release verification notes.
