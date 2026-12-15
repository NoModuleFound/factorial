# Progress

Current step: **A1 map legacy prototype**
Branch: `claude/3d-refactor`

## Phase A: split / modular foundation
- [x] A0 branch, .gitignore allow-list, CLAUDE.md, DECISIONS.md (D1: prototype is a minified survival game)
- [ ] A1 map factorial.html -> docs/ARCHITECTURE.md
- [ ] A2 docs/PARITY.md (Carry / Adapt / Dropped)
- [ ] A3 skeleton: index.html, css/ (moved verbatim), src/ tree, wiki index tool, docs/DESIGN.md
- [ ] A4a data tables -> src/data/*.json (from KB infoboxes, renamed and rebalanced)
- [ ] A4b simulation -> src/sim/ + node tests (belt throughput, power ratio, crafting time)
- [ ] A4c input -> src/core/input.js, src/player/
- [ ] A4d rendering skeleton -> src/render/
- [ ] A4e UI panels -> src/ui/
- [ ] A4f save/load, loop, config -> src/core/
- [ ] A4g src/main.js wiring only
- [ ] A6 tick PARITY.md

## Phase B: 3D world
- [ ] B1 vendor three.js 0.170.0, importmap
- [ ] B2 renderer, high-angle camera (zoom/pan), lights, fog
- [ ] B3 chunked terrain from seed, biomes (autumn + snow), resource deposits
- [ ] B4 foliage (leaf-card trees, rocks) as InstancedMesh
- [ ] B5 player model + WASD + virtual joystick
- [ ] B6 build placement: ghost, rotate, snap
- [ ] B7 instanced buildings + belt items moving

## Phase C
- [ ] C1 OcclusionDither Mode A (foliage)
- [ ] C2 OcclusionDither Mode B (facilities) + debug keys/panel
- [ ] C3 power network satisfaction visible in game
- [ ] C4 research tree (~10 nodes) + panel
- [ ] C5 UI: hotbar, inventory, crafting, machine panel, minimap, tooltips

## Phase D
- [ ] D1 save/load localStorage
- [ ] D2 perf pass (300 machines / 2000 items)
- [ ] D3 polish + docs

## Known problems
- None yet.
