# Architecture & Technical Documentation

This document describes the technical architecture, design system, rendering flow, and deployment setup for this static portfolio web application.

## Overview

The site is a **zero-build static web application** built with semantic HTML, custom CSS, Tailwind CSS (via CDN), and vanilla JavaScript. There is no bundler, framework runtime, package manager, or server-side rendering step.

### Design Principles

- **Static & portable:** Classic `<script>` loading with no ES module imports or `fetch()` calls, allowing direct preview over `file://` or hosting on any static file server.
- **Data-driven UI:** Presentation logic (`js/main.js`) is decoupled from structured content and icon registries (`js/data.js`).
- **Subpath-safe assets:** All local stylesheets and scripts use relative paths (`css/styles.css`, `js/data.js`, `js/main.js`), ensuring compatibility with GitHub Pages project subpaths.
- **Motion with restraint:** Hardware-accelerated transitions and canvas interactions degrade gracefully when `prefers-reduced-motion: reduce` is enabled.

## Tech Stack & External Dependencies

| Layer | Technology | Source / Notes |
| --- | --- | --- |
| Markup | HTML5 | Semantic sections, ARIA attributes, Open Graph / Twitter metadata, inline SVG favicon |
| Utility CSS | Tailwind CSS `3.4.17` | Loaded from `cdn.tailwindcss.com` |
| Styling & Motion | CSS3 | Custom properties, CSS Grid accordions, keyframes, `backdrop-filter`, `color-mix()` |
| Logic | Vanilla JavaScript (ES6+) | DOM rendering, state filtering, modal control, `IntersectionObserver`, Canvas 2D API |
| Typography | `Inter`, `JetBrains Mono` | Loaded via Google Fonts |
| Hosting | GitHub Pages | Deployed directly from `main` branch (`/ (root)`) |

## Project Structure

```text
safwan-portfolio/
├── index.html             # Document shell, static layout, header/footer, modal, toast
├── css/
│   └── styles.css         # Theme tokens, layout utilities, animations, component states
├── js/
│   ├── data.js            # Content arrays, accent map, brand/store icon helpers
│   └── main.js            # DOM rendering, event handling, observers, hero canvas engine
├── docs/
│   └── ARCHITECTURE.md    # Technical and architectural documentation
├── .gitignore
└── README.md              # Minimal site URL and setup guide
```

## Script Load & Rendering Flow

Scripts are loaded in order at the bottom of `index.html`:

1. **`js/data.js`** defines global constants and pure lookup helpers:
   - `BRAND_ICONS`, `COMMON_STACK_ICON`, `FALLBACK_STACK_COLORS`
   - `getStackIconMeta(name)` and `getStoreLinkIcon(label)`
   - `PROJECT_ACCENTS`, `PROJECTS`, `EXPERIENCE`, `SKILLS`
2. **`js/main.js`** runs bootstrap initialization immediately on load:
   - `renderProjects()` — populates `#projects-grid` and binds card interactions
   - `renderExperience()` — populates `#experience-list` and binds accordion toggles
   - `renderSkills()` — populates `#skills-grid` with categorized icon chips
   - `initMagneticButtons()` — attaches pointer-tracking offset transforms to `.magnetic` elements
   - `initScrollObservers()` — registers `IntersectionObserver` instances for reveals, dividers, and active navigation
   - `initHeroCanvas()` — initializes and animates `#hero-canvas`

```mermaid
flowchart LR
    HTML["index.html"] --> CSS["css/styles.css"]
    HTML --> Data["js/data.js"]
    Data --> Main["js/main.js"]
    Main --> Grid["#projects-grid"]
    Main --> Exp["#experience-list"]
    Main --> Skills["#skills-grid"]
    Main --> Canvas["#hero-canvas"]
    Grid --> Modal["#project-modal"]
```

## Component & Interaction Architecture

### 1. Navigation & Scroll Tracking
- **Fixed glass header (`#site-header`):** Uses translucent background mixing (`color-mix()`) with `backdrop-filter: blur(14px)`. Toggles `.scrolled` when `window.scrollY > 16` to reveal the bottom hairline border.
- **Scroll progress bar (`#scroll-progress`):** Scales horizontally (`scaleX`) based on scroll depth via a passive `scroll` listener.
- **Active nav links (`.nav-link`):** Observed across `#work`, `#experience`, `#stack`, and `#contact` using `IntersectionObserver` (`threshold: 0.35`).
- **Mobile drawer (`#mobile-menu`):** Toggled by `#mobile-menu-btn` and auto-closed when a `.mobile-nav-link` is clicked.

### 2. Theme System
- Controlled by the `data-theme` attribute on `<html>` (`"light"` by default, `"dark"` alternate).
- Clicking `#theme-toggle` flips `data-theme`, toggles `#icon-sun` / `#icon-moon`, and persists the preference in `localStorage` under the key `sj_portfolio_theme` (wrapped in `try/catch` for restricted browsing modes).
- All surfaces, inks, borders, shadows, and canvas dot colors read from theme-scoped CSS custom properties or `data-theme`.

### 3. Interactive Hero Canvas
- Rendered onto `#hero-canvas` positioned behind the hero content (`pointer-events: none`).
- Scales cleanly for high-DPI displays (`dpr = Math.min(window.devicePixelRatio || 1, 2)`).
- Draws a grid of dots spaced at `34px` with subtle sinusoidal breathing motion and cursor repulsion within a `180px` radius.
- Uses `requestAnimationFrame` continuously, or renders a single static frame (`draw(0)`) when `prefers-reduced-motion: reduce` matches.

### 4. Filterable Card Grid, Tilt & Spotlight
- Filter buttons (`#project-filters .filter-pill`) update `activeFilter` (`all`, `production`, `architecture`, `opensource`) and re-render `#projects-grid`.
- When `activeFilter === "all"`, entries with `featured: true` span two columns (`md:col-span-2`).
- Each card receives a per-item `--card-accent` variable from `PROJECT_ACCENTS`, driving the hover border tint, domain dot glow, SVG color transition, and radial spotlight gradient (`::before`).
- Pointer `mousemove` updates `--mx` / `--my` coordinates and applies a subtle 3D perspective tilt (`rotateX` / `rotateY` within ±2°, `translateY(-3px)`).

### 5. Detail Modal
- Clicking a card invokes `openProjectModal(id)`, populating `#project-modal` with metadata, description, contribution list, stack chips, and action links.
- Prevents background scrolling by setting `document.body.style.overflow = "hidden"`.
- Supports closing via `#modal-close`, backdrop click, or the `Escape` key.

### 6. Accordion Timeline & Stack Matrix
- **Accordion (`.exp-item`):** Animates height smoothly without hardcoded pixel heights using CSS Grid `grid-template-rows: 0fr` → `1fr`. The chevron rotates `180deg` on `.open`.
- **Stack chips (`.brand-chip`):** `getStackIconMeta(name)` resolves explicit icons from `BRAND_ICONS` (with substring fallbacks for `Dart` and `Android`), falling back to `COMMON_STACK_ICON` with a deterministic string-hashed color from `FALLBACK_STACK_COLORS`.
- **Action link badges (`.store-link-badge`):** `getStoreLinkIcon(label)` maps `"Play Store"`, `"App Store"`, and a default repository icon with brand accent colors (`--link-accent`).

### 7. Scroll Reveals, Magnetic Buttons & Clipboard
- **Scroll reveals:** `IntersectionObserver` (`threshold: 0.12`, `rootMargin: "0px 0px -40px 0px"`) adds `.in-view` once to `.reveal` blocks and `.draw-line` dividers, then unobserves them.
- **Magnetic CTAs (`.magnetic`):** Applies a subtle pointer offset (`0.18` damping factor) on `mousemove` and resets on `mouseleave`.
- **Clipboard & toast (`#toast`):** Uses `navigator.clipboard.writeText()` with a hidden `<textarea>` + `document.execCommand("copy")` fallback, showing a timed confirmation toast (`2200ms`).

## CSS Architecture & Design Tokens

Global theme tokens are defined in `css/styles.css` under `:root` and overridden in `html[data-theme="dark"]`:

| Token Group | Custom Properties |
| --- | --- |
| Surfaces | `--bg`, `--surface`, `--surface-muted` |
| Typography | `--ink`, `--ink-secondary`, `--ink-tertiary` |
| Borders | `--border`, `--border-strong` |
| Accents & Effects | `--accent-bg`, `--accent-ink`, `--spotlight`, `--dot-base`, `--dot-active` |
| Elevation | `--shadow-card`, `--shadow-card-hover` |
| Easing | `--ease-out-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`) |

Scoped dynamic variables applied inline by JavaScript: `--mx`, `--my`, `--card-accent`, `--brand-color`, `--link-accent`.

## Data Schema Reference

All content arrays live in `js/data.js`:

```js
// Item in PROJECTS
{
  id: "string",              // Unique identifier; also maps into PROJECT_ACCENTS
  title: "string",
  subtitle: "string",
  company: "string",
  period: "string",
  category: "production" | "architecture" | "opensource",
  categoryLabel: "string",
  platform: "string",
  status: "string",
  featured: false,           // Spans 2 columns when filter is "all"
  description: "string",
  stack: ["string"],
  contributions: ["string"],
  links: [{ label: "Play Store" | "App Store" | "GitHub", url: "https://..." }],
  visualType: "workspace" | "thermal" | "fitness" | "campus" | "matrimony" | "vendor" | "shopper"
}

// Item in EXPERIENCE
{
  company: "string",
  role: "string",
  period: "string",
  project: "string",
  summary: "string",
  bullets: ["string"]
}

// Item in SKILLS
{
  category: "string",
  items: ["string"]
}
```

## Customization Guide

- **Data & icons:** Update `PROJECTS`, `EXPERIENCE`, `SKILLS`, `PROJECT_ACCENTS`, and `BRAND_ICONS` in [`js/data.js`](../js/data.js).
- **Card SVG artwork:** Add or modify templates in `getProjectVisualSVG(type)` inside [`js/main.js`](../js/main.js).
- **Filter tabs:** Keep `data-filter` values on `#project-filters .filter-pill` in [`index.html`](../index.html) synchronized with `category` values in `PROJECTS` (and update counts manually in the button labels).
- **Colors & motion:** Edit tokens and keyframes in [`css/styles.css`](../css/styles.css).
- **Metadata & static copy:** Update `<title>`, meta/Open Graph tags, inline favicon, hero copy, education cards, and contact actions in [`index.html`](../index.html).

## Local Development & Deployment

### Local Preview
Because there is no build step, open the page directly from PowerShell:

```powershell
start .\index.html
```

Or serve the repository root with any static HTTP server (e.g., `python -m http.server 8000` or `dhttpd --port 8000`).

### GitHub Pages Deployment
1. Push changes to the `main` branch.
2. In the GitHub repository, open **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**.
4. Select **`main`** and **`/ (root)`**, then click **Save**.
5. The site publishes automatically on every push to `main`.
