# Edusity — University Marketing Website

Single-page marketing site for a fictional university. One scrolling page; the navbar animates the
viewport to each section instead of routing. No router, no backend — the only runtime request is the
contact-form submission. React 18 · Vite 5 · Vitest · plain CSS.

## Quick start

```bash
npm install
cp .env.example .env     # paste your Web3Forms key
npm run dev              # http://localhost:5173
```

Node 18+. **On Windows use PowerShell or CMD**, not WSL/Git Bash — npm resolves platform-specific
`@rollup`/`@esbuild` binaries at install time and mixing shells installs the wrong ones (fix with
`npm ci` from PowerShell).

| Variable                    | Required          | Purpose                                                  |
| --------------------------- | ----------------- | -------------------------------------------------------- |
| `VITE_WEB3FORMS_ACCESS_KEY` | contact form only | Routes submissions to your Web3Forms mailbox             |
| `VITE_VIDEO_URL`            | no                | Serve the ~14 MB video from a CDN instead of bundling it |

Vite inlines `VITE_*` into the client bundle, so both are public. Never put a real secret here.

## Project structure

```
index.html            meta, Open Graph, JSON-LD, hero preload
public/               favicon, hero.webp variants, robots.txt, sitemap.xml
.github/workflows/    ci.yml — lint, format, test, build
src/
├── main.jsx          mounts <App> inside <ErrorBoundary>
├── App.jsx           composes sections; owns video-overlay state
├── index.css         tokens, reset, utilities, focus styles
├── data/             all copy and content, separate from markup
└── Components/       Navbar Hero Title Programs About Campus Testimonials
                      Contact Video Footer ErrorBoundary
```

Each component folder holds `Name.jsx`, `Name.css` and where useful `Name.test.jsx`. All copy lives
in `src/data/` — edit it there, never in JSX.

## Scripts

| Command                                 | Does                                             |
| --------------------------------------- | ------------------------------------------------ |
| `dev` / `build` / `preview`             | Dev server, production bundle, serve the bundle  |
| `test` / `test:watch` / `test:coverage` | Vitest (24 tests)                                |
| `lint` / `lint:fix`                     | ESLint, zero-warning policy                      |
| `format` / `format:check`               | Prettier                                         |
| `assets:convert`                        | Regenerate WebP derivatives from the source PNGs |
| `verify`                                | Everything CI runs: lint, format, test, build    |

## Testing

24 tests in `src/Components/*/*.test.jsx`, jsdom via `vite.config.js`: carousel (one slide per
click, clamping both ends), video overlay (preload, play/pause, Esc, focus), contact form (success,
API error, network failure, missing key), navbar (hrefs, sticky threshold, mobile menu).

## Before you edit

**Section ids.** `react-scroll` resolves `to` against a DOM element of the same `id`; every section
root carries one. Remove them and the navbar silently does nothing.

**Link `href`s.** `react-scroll` renders a bare `<a>`, which without `href` is not focusable — the
site becomes unusable by keyboard. Every `Link` passes `href={'#' + to}`; the library calls
`preventDefault()`, so it never causes a hard jump.

## Implementation notes

### Accessibility

Skip link; every nav link keyboard-operable; icon-only controls are real `<button>`s with
`aria-label`s; video overlay is a focus-trapping `role="dialog"` closable with Esc; carousel
announces the active slide; `htmlFor` labels; `:focus-visible`; `prefers-reduced-motion`.

### Performance

`npm run assets:convert` cut images 8.2 MB to 649 KB (−92%); `dist/` minus video is 1.45 MB. The
hero is a preloaded `<img>` with `srcset`/`fetchpriority`; other images lazy-load with explicit
dimensions; the video is `preload="none"`.

### Security

The Web3Forms key comes from the environment and `.env` is git-ignored. **The key still in git
history should be rotated.** Spam protection is a honeypot only — enable captcha for public use.
`npm audit` reports 9 dev-tooling advisories (vite, esbuild, vitest, tinypool); none reach `dist/`.

## Deploy

`npm run build` emits a static `dist/`. Set `VITE_WEB3FORMS_ACCESS_KEY` in the host environment,
replace the `example.com` placeholders, and set `base` in `vite.config.js` for a sub-path deploy.

## Known limitations

- SEO URLs and `SITE.url` point at `example.com`, and `CONTACT` holds placeholder details.
- Gallery "See More" scrolls to the contact form (no gallery page); footer legal links are plain text.
- Vite pinned to 5.x caps Vitest at 3.x and jest-dom at 6.x, and blocks the advisory fixes.
- Superseded PNG originals (~8.2 MB) remain in `src/assets/` as inputs to `assets:convert`.
