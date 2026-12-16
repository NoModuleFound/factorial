# Cold Ridge Works: notes for Claude
- Knowledge base: `factorio_kb_slim/` (pages/*.md, pages.jsonl, images/). Search `docs/wiki_index.md` (built by `tools/build_wiki_index.py`) with grep, then open only the pages you need. Never read the whole KB.
- Outside assets are allowed (models, textures, HDRIs, sounds) when their licence permits use in this game: CC0 preferred, CC-BY or MIT with credit. List each one in `CREDITS.md` (source URL, author, licence) and keep files under `assets/`. Aim for a realistic look.
- Still never put Factorio's or any other commercial game's assets, names or text in the game, including the images in `factorio_kb_slim/` and `ref/`: they are copyrighted and only for understanding. KB = numbers and structure, renamed and rebalanced.
- `factorial.html` is the legacy minified prototype (Cold Ridge survival). Do not edit it; map it with grep/slices only.
- Modules: plain ES modules, no build. `src/sim/` must not import DOM or three.js. `src/render/` only reads sim state. Data lives in `src/data/*.json`. Files stay under ~300 lines, one responsibility each, no global mutable state.
- Tests: `npm test` (node --test tests/*.test.js). Run locally: `python3 -m http.server` and open `index.html`.
- Docs to keep current: docs/PROGRESS.md (after every step), DECISIONS.md, PARITY.md, ARCHITECTURE.md, DESIGN.md.
