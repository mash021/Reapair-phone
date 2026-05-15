# Design specification — LinkedIn personal banner

## Canvas

- **Size:** 1584 × 396 px (LinkedIn recommended personal banner).
- **Aspect:** 4:1.
- **Export:** PNG, high resolution, sRGB, sharp text (no JPEG for master).

## Safe area (mandatory)

LinkedIn places the **profile photo over the bottom-left** of the banner.

- Treat the **bottom-left quadrant (~25% width × ~25% height)** as **reserved / empty**.
- Do **not** place in that zone: text, logos, faces, laptops, phones, icons, or any focal graphic.
- Extend **quiet background** (solid or very subtle texture) into that zone only.

**Practical grid (conceptual):**

- Divide the banner into a 4×4 grid. Keep grid cells **(1,4), (2,4)** visually minimal — extend empty / low-contrast background from the left third if needed.

## Copy (exact strings)

1. **Headline:** `Frontend Developer`
2. **Subline 1:** `React • Next.js • JavaScript`
3. **Subline 2:** `Web Design + Mobile Repair Experience`

Typography: modern sans-serif (e.g. Inter, DM Sans, or similar). Headline clearly largest; high contrast on background; padding from all edges.

## Visual concept

- **Left:** mostly calm negative space (supports avatar overlap).
- **Centre–right:** restrained composition: **laptop or monitor** with simplified “code UI” (abstract blocks/lines, not readable proprietary code).
- **Accents:** elegant repair cues — slim smartphone profile, small precision screwdriver, faint **circuit trace** or repair mat texture — sparse, aligned, not a “workbench explosion”.
- **Background:** very subtle abstract code lines or UI wireframe; **no heavy gradients**; optional whisper of depth (soft shadow under device).

## Mood & constraints

- Professional, **Danish/Nordic minimal**, trustworthy, precise.
- **No:** neon, rainbow gradients, gaming aesthetic, stock “coder memes”, random logos, real company marks, fake brand names, human faces, clutter.
- **Yes:** soft shadows, clean spacing, muted accents, premium tech + service feeling.

## Colour direction

Primary palette (adjust slightly but stay in family):

- **Dark navy** — backgrounds or deep panels.
- **Off-white / light cool grey** — large fields and readability for text.
- **Muted blue** or **soft teal** — single accent use (thin lines, small highlights).

Avoid childish primaries and high-saturation fills.

## Technical checklist before export

- [ ] Text not clipped; safe margins from top/right/bottom (excluding reserved bottom-left).
- [ ] Proof at 100% and ~50% zoom in browser mock (LinkedIn crop preview if available).
- [ ] No IP: no Apple/Google logos, no IDE screenshots with identifiable third-party UI.

## Deliverable filename

- `exports/linkedin-banner.png` (1584×396)
