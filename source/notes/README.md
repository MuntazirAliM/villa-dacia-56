# Villa Dacia 56 — exterior website (Phase 1)

Private, bilingual (EN/RO) scroll-driven walk around the estate, built from the real photographs.

## Structure
- `index.html` — page shell (noindex).
- `src/data.ts` — ALL content: photos (captions, seasons, estimated camera positions), the 9 chapters (shots and slow camera moves), the estate plan parts and facts with evidence tags (P photo-derived, E estimated, U unknown, S supplied by owner).
- `src/plan.ts` — the estate plan SVG (north up; footprints from the satellite measurements; dashed = placed by eye).
- `src/main.ts` — page build, GSAP ScrollTrigger choreography (pinned scenes, reverse on scroll back), language switch, plan panel, gallery, photo viewer, reduced-motion mode.
- `src/i18n.ts` — interface text EN/RO (Romanian is a draft pending native review).
- `src/style.css` — design tokens and layout.
- `tools/build_images.py` — makes `public/img/*.webp` from the ORIGINAL photos (read only; never enlarges).
- `tools/artifact_page.py` — turns the single-file build into the private Claude preview page.
- `functions/` — reserved for the Cloudflare password check (Stage F, not built yet).

## Commands
- `npm install`
- `npm run dev` (or `npx vite`) — local development
- `npx vite build` — multi-file build in `dist/` (for Cloudflare)
- `npx vite build --mode single` — one-file build in `dist-single/` (private preview)

## Rules
- Originals in `reference/` and all Blender files are never modified.
- No Higgsfield clips yet; still photos only. Clips will replace stills only after approval and an accuracy check, labelled "Animated from a real photograph".
- No public deployment. Stage F adds server-side password protection on Cloudflare.
