# Cold Ridge Works: notes for Claude
- Knowledge base: `factorio_kb_slim/` (pages/*.md, pages.jsonl, images/). Search `docs/wiki_index.md` (built by `tools/build_wiki_index.py`) with grep, then open only the pages you need. Never read the whole KB.
- Never copy Factorio or `ref/` art, icons, names, text or sounds. All art is procedural/low-poly and original. KB = numbers and structure only, always renamed and rebalanced.
- `factorial.html` is the legacy minified prototype (Cold Ridge survival). Do not edit it; map it with grep/slices only.
- Modules: plain ES modules, no build. `src/sim/` must not import DOM or three.js. `src/render/` only reads sim state. Data lives in `src/data/*.json`. Files stay under ~300 lines, one responsibility each, no global mutable state.
- Tests: `npm test` (node --test tests/*.test.js). Run locally: `python3 -m http.server` and open `index.html`.
- Docs to keep current: docs/PROGRESS.md (after every step), DECISIONS.md, PARITY.md, ARCHITECTURE.md, DESIGN.md.
