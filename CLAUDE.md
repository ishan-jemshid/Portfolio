# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

A personal portfolio website. Plain HTML, CSS and JavaScript — no framework, no build step, no package manager.

## Running it

Any static server from the project root works:

- **VS Code task:** `Ctrl+Shift+B` runs "Serve portfolio" → http://localhost:8000
- **Live Server extension:** right-click `index.html` → "Open with Live Server" (auto-reloads on save)
- **Terminal:** `python3 -m http.server 8000`

## Project structure

```
Portfolio/
├── index.html         # Page shell: nav, section containers, footer
├── css/style.css      # All styles; theme tokens at the top in :root
├── scripts/data.js    # ALL site content (the SITE object)
├── scripts/main.js    # Renders SITE into the page; mobile nav toggle
├── images/            # Screenshots, photos
├── INFO.md            # The owner's raw notes about themself — source of truth for content
└── .vscode/tasks.json # Local server task
```

## Architecture

**Content is separate from markup.** `scripts/data.js` defines a global `SITE` object (name, role, tagline, about, projects, highlights, skills, contact). `scripts/main.js` reads it and builds the DOM. Content changes go in `data.js`, not `index.html`.

- Elements with `data-fill="key"` get their text from `SITE[key]`.
- Projects, skills and contact links are rendered into `#project-grid`, `#skill-groups` and `#contact-links`.
- `data.js` must load before `main.js`.
- A section whose `SITE` array is empty is hidden, along with its nav link (`hideEmptySections()` in `main.js`).

**Single page with anchor navigation.** Sections are `<section id="...">` blocks linked from the nav.

**Theming via CSS variables.** Colours, fonts and max width are tokens in `:root` at the top of `style.css`, with a dark-mode override under `prefers-color-scheme: dark`. Use the tokens; don't hardcode colours.

## Design direction

Owner's brief: unique, minimal elements yet intriguing, beige and dark oak.

- Light mode is beige paper with dark-oak ink; dark mode inverts to oak background with beige text. No other hues.
- Editorial feel: oversized serif name (`--font-display`), italic serif tagline, small uppercase letter-spaced labels.
- Sections are auto-numbered (CSS counter) with a thin rule under the label; hidden sections don't consume a number.
- Square corners, hairline borders, no shadows or gradients. Keep additions this restrained.

## INFO.md workflow

`INFO.md` is where the owner writes their details and preferences in free form. When asked to update the site from it:

1. Read `INFO.md`.
2. Put content into `scripts/data.js`, tidying the wording but not inventing facts. Leave anything not provided out rather than making it up.
3. Apply anything under "Design preferences" to the tokens in `style.css`.
4. Don't edit `INFO.md` itself unless asked.

## Adding things

**New project** — add an object to `SITE.projects` in `data.js`. Images go in `images/`.

**New section** — add a `<section id="x" class="section container">` in `index.html`, a nav link, a key in `SITE`, and a `renderX()` function in `main.js`.

## Conventions

- Keep it dependency-free unless the owner asks otherwise.
- Must stay usable on phone widths (nav collapses at 600px).
- Build DOM with `textContent` / `createElement` (see `el()` in `main.js`), not `innerHTML` with content strings.
