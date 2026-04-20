# AGENTS.md — Danny Fast Food

## Project Overview

Danny Fast Food is a fast food restaurant chain in Barranquilla, Colombia. This project
is their landing page / web presence, currently in prototype phase. The design system is
"Tropical Neo-Brutalism" — bold, vibrant, editorial feel with hard shadows and thick
borders.

- **Communication language:** Spanish
- **Document output language:** Spanish
- **Code language:** English (variable names, comments, etc.)

## Current State

Astro project with Tailwind CSS v4 via `@tailwindcss/vite`. Static site generation (SSG).

### Build & Dev Commands

- **Dev server:** `npm run dev`
- **Build:** `npm run build`
- **Preview:** `npm run preview`
- **Typecheck:** `npx astro check`

---

## Design System — "The Caribbean Punch"

### Color Palette

| Token                    | Hex       | Usage                                    |
|--------------------------|-----------|------------------------------------------|
| `primary`                | `#676000` | Energy source, text accents              |
| `primary_container`      | `#F5E610` | Main CTAs, hero moments, "Street Food Yellow" |
| `secondary` (Dark Wood)  | `#4A3D38` | All 2px borders, primary headlines, brutalist structure |
| `tertiary` / Peach       | `#F9C8B5` | Warm accents, promotions, footer links   |
| `surface`                | `#FEF8F1` | Base background                          |
| `surface_container`      | `#F3EDE6` | In-page sections                         |
| `surface_container_lowest`| `#FFFFFF`| Interactive cards, inputs                |
| `surface_container_highest`| `#E7E2DA`| Card bodies                              |
| `on_surface`             | `#1D1B17` | Body text                                |
| `error`                  | `#BA1A1A` | Error states, secondary CTAs             |
| `outline_variant`        | `#CCC7AB` | Ghost borders (20% opacity for subtle elements) |

### Typography

- **Headlines & Display:** Plus Jakarta Sans (`font-headline`)
  - Use `font-black` (900) weight
  - Tight letter-spacing: `tracking-tighter` (-2%)
  - Sizes: hero `text-6xl`/`text-7xl`, section titles `text-5xl`, card titles `text-2xl`
- **Body & Labels:** Manrope (`font-body`, `font-label`)
  - Use `font-medium` (500) or `font-bold` (700)
  - Body text: `text-sm` to `text-xl`

### Elevation & Shadows

- **No generic grey shadows.** Shadows must use brand brown `#4A3D38` or `#6A5B56`.
- **Hard shadows:** `shadow-[4px_4px_0px_0px_#4A3D38]` or `shadow-[8px_8px_0px_0px_#4A3D38]`
- **Glass overlay:** `backdrop-blur-md` with 80% opacity surface for nav/modals.
- **Ghost border:** 2px width, `outline_variant` at 20% opacity (not 1px lines).

### Border & Radius Rules

- **Minimum border width is 2px.** Never use 1px borders — they look weak.
- **Default radius:** `1rem` (20px) — the brand's "friendly" signature.
- **Large radius:** `2rem` for cards.
- **XL / Hero radius:** `3rem` for hero images.
- **Pill / Full:** `9999px` for chips and tags only.

### Buttons

- **Primary:** `bg-primary_container`, 2px border `secondary`, radius `20px`,
  hard shadow 4px in `secondary`.
- **Secondary:** `bg-surface_container_lowest`, 2px border `secondary`, no shadow.
- **Hover:** Remove shadow and `translate-y-1` to simulate a physical press.
- **Active:** `translate-y-1`, `shadow-none`.

### Cards

- Body: `surface_container_highest`
- **No internal divider lines.** Use vertical white space (`lg` spacing) instead.
- Images get hover scale: `group-hover:scale-110`

### Layout Rules

- **No 1px section dividers.** Separate sections via background color shifts only.
- Max content width: `max-w-7xl mx-auto`
- Section spacing: `py-24` between major sections

---

## Code Style Guidelines

### HTML / Templates

- Use semantic HTML5 elements (`<nav>`, `<main>`, `<section>`, `<footer>`).
- All text content in Spanish (the target audience is Colombian).
- Alt text on all images, descriptive and in Spanish.
- Use Tailwind utility classes directly — no custom CSS unless necessary.

### CSS (Tailwind)

- Use the custom theme tokens defined in `tailwind.config` (e.g., `bg-primary_container`,
  `text-on_surface`) instead of raw hex values when possible.
- When raw colors are needed, use the hex values from the palette above.
- Responsive: mobile-first. Use `md:` breakpoint for layout shifts (grid columns, etc.).
- Dark mode: use `dark:` prefix. The design supports both light and dark variants.

### When Astro or Components Are Used

- Component files: PascalCase (e.g., `MenuCard.astro`, `NavBar.astro`).
- Page files: lowercase with hyphens (e.g., `menu-page.astro`).
- One component per file.
- Props: use TypeScript interfaces for component props.
- Imports: group by type — framework imports first, then components, then utilities.

### General

- No comments unless explicitly requested.
- No emojis in code unless the user requests them.
- Indent with spaces (2 spaces for HTML/JS/CSS).
- Use `lang="es"` on the `<html>` element.
- Self-close void elements (`<img />`, `<br />`).

### Error Handling

- For static pages: ensure graceful degradation (images have fallback alt text).
- For interactive features (when added): show user-friendly Spanish-language error
  messages. Never expose internal errors.

---

## File Structure (Current)

```
.
├── Primer prototipo/
│   ├── code.html          # Static HTML prototype (Tailwind CDN)
│   ├── DESIGN.md          # Design system documentation
│   └── screen.png         # Screenshot reference
├── Colores a utilizar.md  # Color reference
├── Investigacion ChatGPT.md  # Business research (ChatGPT)
├── Investigacion Gemini.md   # Business research (Gemini)
├── Logo principal.jpg     # Brand logo
├── Video.mp4              # Reference video
├── docs/                  # Project knowledge (empty)
├── _bmad/                 # BMAD workflow configuration
├── _bmad-output/          # BMAD output artifacts
├── .opencode/             # OpenCode configuration
└── .agents/               # Agent skills (astro, frontend-design, copywriting)
```

## Key Reference Files

- `Primer prototipo/DESIGN.md` — Full design system specification
- `Primer prototipo/code.html` — Working prototype with all Tailwind config and styles
- `Colores a utilizar.md` — Color hex reference
- `Investigacion ChatGPT.md` — Business context, product info, target audience
