# Progress

Current step: **Phase R done; next: playtest feedback (GPU FPS, feel, balance)** (Phase R: realism pass, D10)
Branch: `claude/3d-refactor`

## Phase A: split / modular foundation
- [x] A0 branch, .gitignore allow-list, CLAUDE.md, DECISIONS.md (D1: prototype is a minified survival game)
- [x] A1 map factorial.html -> docs/ARCHITECTURE.md
- [x] A2 docs/PARITY.md (Carry / Adapt / Dropped)
- [x] A3 skeleton: index.html, css/legacy.css (moved verbatim), src/ tree, wiki index tool, docs/DESIGN.md
- [x] A4a data tables -> src/data/*.json (from KB infoboxes, renamed and rebalanced)
- [x] A4b simulation -> src/sim/ + node tests (belt throughput, power ratio, crafting time) - 16 tests pass
- [x] A4c input -> src/core/input.js, src/player/joystick.js
- [x] A4d rendering -> src/render/ (went straight to 3D: the prototype had no 2D renderer)
- [x] A4e UI panels -> src/ui/
- [x] A4f save/load, loop, config -> src/core/
- [x] A4g src/main.js wiring only (orchestration in src/core/session.js)
- [x] A6 tick PARITY.md (evidence or "needs manual check" per row)

## Phase B: 3D world
- [x] B1 vendor three.js 0.170.0, importmap
- [x] B2 renderer, high-angle camera (zoom/pan), lights, fog
- [x] B3 chunked terrain from seed, biomes (autumn + snow), resource deposits
- [x] B4 foliage (leaf-card trees, pines, rocks) as InstancedMesh, streamed per chunk
- [x] B5 player model + WASD + virtual joystick
- [x] B6 build placement: ghost, rotate, snap
- [x] B7 instanced buildings + belt items moving (headless screenshot shows line; runner tops fixed after)

## Phase C
- [x] C1 OcclusionDither Mode A (foliage + tall solids) - headless screenshot OK
- [x] C2 OcclusionDither Mode B (facility) + O/P keys + ` panel - headless screenshot OK
- [x] C3 power network satisfaction visible (HUD bar, lamps, slower animations)
- [x] C4 research tree (10 nodes) + panel
- [x] C5 UI: hotbar, inventory, crafting, machine panel, minimap, tooltips
- [x] C6 browser checks: tools/scenarios/ui.mjs (walk, place, remove, inventory, craft, research, pause, save)

## Phase D
- [x] D1 save/load localStorage (autosave 45 s, manual save, continue) - round trip tested in node
- [x] D2 perf pass: sim 0.23 ms/tick at 500 machines + 2000 items (tools/bench.mjs); 29 draw calls in a typical view; render stress (tools/scenarios/stress.mjs: 285 machines, 727 runners, 2000 items) = 52 draw calls, 123k triangles, ~1 ms CPU per frame + ~3 ms render submit on SwiftShader; GPU 60 FPS needs manual check
- [x] D3 polish + docs: chunk buffer leak fixed (D7; tools/scenarios/stream.mjs: 232 geometries after 1 and 2 laps); runner curves drawn as quarter arcs both ways (tools/scenarios/curves.mjs, shots 16-17); win path verified (tools/scenarios/win.mjs, shot 18), game saved on win; touch emulated (MOBILE=1 touch.mjs) and phone layout fixed (hotbar bottom-centre, menu button clear of minimap, panels above touch buttons); ore stones on deposits (D8); rocks and ore stones hide under new buildings

## After Phase D
- [x] E1 realistic trees: own generator src/render/treegen.js (recursive branches + leaf/needle cards, crown
  normals, per-tree tint, lighter variant on low quality), D9. tools/scenarios/trees.mjs close-ups before/after;
  dither hole still works; streaming memory flat over laps 2-3 (356 geometries).

## Phase R: realism pass (licensed outside assets, D10)
- [x] R1 foliage cards baked from Poly Haven scans (fir_sapling needles, tree_small_02 leaves): tools/polyhaven.mjs
  downloads into .cache/, tools/bake_foliage.mjs renders transparent cards into assets/foliage/ (shots real-*)
- [x] R2 scanned bark textures (colour + normal) on generated trunks: pine_bark for firs, bark_brown_02 for broadleaf
- [x] R3 terrain: blended PBR ground textures (grass, forest leaves, rock, snow) by trees, slope and biome (D12)
- [x] R4 HDRI image-based lighting, standard materials everywhere, fog fixed (D12)
- [x] R5 scanned rocks (rock_moss_set_01/02, 13 variants, 300-1000 tris each) loaded at boot (src/render/assets.js)
- [x] R6 buildings: scanned metal/wood/brick/stone per part class on machine and station models (D13)
- [x] R8 real scanned models for peat engine, drill, bench, crate, brazier, cable post + camp props (D14);
  tools/build_models.mjs, tools/preview_models.mjs, tools/scenarios/machines.mjs
- [x] R9 detailed models for kiln, wind pump, flywheel, arm, beacon mast (+ scanned cabinet/searchlight) (D15)
- [x] R7 progression audit (tests/progression.test.js) + objectives tracker (17 goals, HUD panel, saved) (D16)

## How to check (headless)
- `npm test`: sim unit tests. `node tools/bench.mjs`: sim cost per tick.
- `SCENARIO=./scenarios/<name>.mjs node tools/screenshot.mjs [outDir]` with name = factory, ui, power, curves,
  win, stream, stress, trees, machines, goals; `MOBILE=1` with touch. Screenshots go to `shots/` (not committed).

## Manual checks (cannot be verified here)
- 60 FPS on a real GPU with the stress scenario's factory (SwiftShader runs at ~2 FPS).
- Dither shimmer while the camera moves; Mode B fade timing by eye.
- Real touch device feel (stick, pinch), gamepad, audio and mute.
- A full playthrough to the beacon win (the scenario starts at 148/150 charge).

## Known problems
- Headless Chromium here uses SwiftShader (software GL): ~2 FPS, so frame rate cannot be judged here.
- Ore stones stay on a deposit after it is mined out (cosmetic, D8). A rock hidden under a building comes back
  only when its chunk is rebuilt after the building is removed.
