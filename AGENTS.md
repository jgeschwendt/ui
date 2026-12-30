# ui

A semantic component stylesheet on custom properties, light white-and-green and dark black-and-gold: one file, no build, plus its docs, demo, glyphs and dev server.

## Invariants

- `ui.css` is the whole library: no build step, no framework dependency, no network requests.
- `:root` declares every token; theme blocks only reassign. Held by `test/contract.test.ts`.
- Every rule sits in `ui.tokens`, `ui.base` or `ui.components`, declared in that order before any rule. Held by `test/contract.test.ts`.

## Map

| where | what |
| --- | --- |
| demo/ | the kitchen sink: every component at once under fake telemetry, opens off disk |
| docs/ | the reference page (index.html, page.css, docs.js): its token table reads ui.css live, its figures are drawn in the page, its open section is what is unsettled |
| docs.css | the shared docs shell — container, section rhythm — every gigantic.dev docs page links after ui.css; additive-only |
| icons/ | the vendored Phosphor regular subset — sprite.svg and svg/NAME.svg, MIT in LICENSE; each page inlines the sprite |
| index.html | GitHub Pages redirect to `docs/` (`.nojekyll` beside it) |
| package.json | two dev dependencies: happy-dom runs the page scripts, tailwindcss compiles the docs page's Tailwind import; ui.css needs nothing |
| serve.py | stdlib dev server: `/` → `/docs/`, `no-store`, HTTP/1.1, threaded, `--port` › `$PORT` › 8080 |
| test/ | the suite — contract.test.ts (class and token snapshot, layers and `:root`, cascade traps, the docs.css shell, glyphs, in-page figures, the Tailwind import, serve.py live), scripts.test.ts (the page scripts in happy-dom) |
| theme.js | the theme toggle every gigantic.dev docs page and the demo load in `<head>`: applies the stored theme before first paint and draws the control into `.appbar` — `docs/index.html#theme-js` |
| ui.css | the library — tokens, base (reset, type, layout), components; both pages load it as `../ui.css` |

## Working here

- The public surface is the snapshot in `test/__snapshots__/`: a class, attribute or token added or removed fails the suite until `bun test --update-snapshots` records it on purpose. The gate, `mise run check`, is `mise run test` in one trace: it installs the dev dependencies, then runs `CI=true bun test`, under which a missing snapshot fails rather than being written.
- Consumers link `ui.css`, `docs.css` and `theme.js` latest from gigantic.dev/ui/, so a change to any is additive or lands with the consumer updates it needs — a renamed class or removed token breaks every docs page at once.
- The sprite exists four times — `icons/sprite.svg`, `icons/svg/`, and inlined in each page. Adding a glyph means all four; the suite fails on any drift. `theme.js` carries its own three paths (sun, circle-half, moon), held equal the same way.
