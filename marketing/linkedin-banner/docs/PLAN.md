# Documentation & delivery plan — LinkedIn banner

## Goals

- One **high-resolution PNG**, **1584×396 px**, LinkedIn personal profile banner (4:1).
- **Safe area:** bottom-left **~25%** stays visually quiet (avatar overlap). No critical text, logos, faces, devices, or icons there.
- **Tone:** Nordic/minimal, professional, light depth — not gaming, not neon, not cluttered.

## Phase 0 (complete) — Repository scaffolding

- [x] Folder tree under `marketing/linkedin-banner/`
- [x] `docs/PLAN.md` (this file) and `docs/DESIGN-SPEC.md`
- [x] Docker stub (`docker/Dockerfile`, optional `docker-compose.yml`) for future automation
- [x] `source/` and `exports/` with `.gitkeep`

## Phase 1 — Design lock-in

- [ ] Finalise palette (navy / off-white / cool grey / muted blue or soft teal accent only).
- [ ] Wireframe composition: empty bottom-left, hero visuals centre-right, headline block right.
- [ ] Type scale check at **1584×396** (headline + two sublines readable on retina and laptop).
- [ ] Export a **low-res draft** (e.g. 792×198) for internal review only.

**Docs to update:** add `docs/REVIEW-NOTES.md` with decisions (optional).

## Phase 2 — Master artwork

- [ ] Build final layout in design tool (Figma, Affinity, etc.).
- [ ] Subtle background elements only: faint code lines / UI wireframe / circuit trace — low contrast.
- [ ] Laptop or monitor + restrained repair cues (phone silhouette, precision driver, mat texture) — **no mess**, no fake brands, no faces.
- [ ] Export **`exports/linkedin-banner.png`** at **1584×396**, sRGB, sharp text.

## Phase 3 — Optional automation (Docker)

- [ ] Add a small Node script (e.g. Sharp) to composite SVG layers or resize proofs — *only if* you want repeatable exports.
- [ ] Document commands in `docker/README.md` and wire `docker compose` profile `banner-render`.

## Phase 4 — Handoff

- [ ] Upload PNG to LinkedIn; verify avatar does not cover headline or key visuals.
- [ ] Archive source files under `source/` (zip or native format) for future edits.

## Out of scope for this plan

- Changing the main web app theme (“designs differ / not colourful”) — track separately in frontend branding if needed.
- Generating the PNG inside CI without a design tool — artwork still needs a human design pass first.
