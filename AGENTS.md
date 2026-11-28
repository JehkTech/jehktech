<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# JehKTech — Project A agent notes

## Verify
- `npm run lint` → `npm run build`. There is no `test` or `typecheck` script; `next build` runs TypeScript against generated route types (`.next/{dev/,}types`). Don't run bare `tsc` on a clean clone.
- `npm run pdf` is not a build step: it reads external `D:/Extra/Other/JehkTech/index.html`, writes that folder's `JehKTech-Portfolio.pdf` **and** `public/JehKTech-Portfolio.pdf`, and regenerates `portfolio-pdf-data.js` there as embedded base64. Overrides: `PORTFOLIO_HTML`, `PORTFOLIO_PDF_OUT`, `CHROME_PATH`. Needs local Chrome/Edge.
- No CI workflows, pre-commit hooks, or test suite here. Keep the tree buildable after each commit.

## Actual layout
- Single route: `app/layout.tsx` → `app/page.tsx` → `components/Portfolio.tsx` (client component containing all sections). The hero WebGL is hand-written GLSL in `components/InkCanvas.tsx` — **not** React Three Fiber, despite `three` / `@react-three/*` being installed.
- Tokens in `styles/tokens.css`; section styles are global classes in `app/globals.css`. `@/*` maps to repo root in `tsconfig.json`, not `src/`.
- `app/page.module.css` is unreferenced. `archive/pre-3d/` holds superseded components/docs and is excluded from lint and TS.

## Stale-doc traps
- `README.md` and `CLAUDE.md` prescribe `components/<Name>/<Name>.tsx` + `.module.css`; current code is flat `components/*.tsx` with global CSS. Follow the code, not the docs.
- `.orchestrator/state.json` ("phase 4") and `.orchestrator/PIPELINE.md` ("phase 7, ready for Vercel") describe the pre-3D pipeline. Current brief is `DESIGN.md`; work happens on `feat/3d-redesign`.
- `DESIGN.md` says "retain cyan", but live tokens are coral (`--accent: #ff765e`) and purple. Trust `styles/tokens.css`.
- `AUDIT.md` `TODO(Jeh)` is unresolved: case-study URLs/imagery, form delivery (contact form only opens a `mailto:` draft — don't claim a submission succeeded), and canonical URL. Never fabricate content.

## Two-repo boundary (`DESIGN.md`)
- This is **Project A**. Companion **Project B** is `D:\_jeh\WebApps\Developer-Portfolio-Design`: Vite 6 + React 18 + Tailwind v4 + Three.js/Framer Motion/Recharts, `src/` layout, build output `build/`, port 3000, branch `main`. Separate repos, content and identity — don't merge them or copy content across.
- Per `DESIGN.md`, B is deployed at `https://jehktech.netlify.app/` while A is "Not Deployed", yet A's metadata uses that as canonical. Treat it as unverified for A.
- B has `npx --yes tsx --test src/three/portfolioGraph.test.ts`; A has no equivalent — don't run it here.

## Workflow
- Work on `feat/3d-redesign` in small buildable commits; don't touch `main`, don't force-push (`DESIGN.md` §9).
- Move unused assets to `archive/` instead of deleting. Keep DPR ≤ 2 and reduced-motion/no-WebGL fallbacks.
