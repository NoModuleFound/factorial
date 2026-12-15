# Decisions log

Each entry: what was decided, why, and what it affects. Newest at the bottom.

## D1. factorial.html is a minified survival game, not a factory prototype
**Found:** `factorial.html` (4.9 MB, 16 707 lines) is a production bundle (esbuild IIFE) of a game titled
**"Cold Ridge"**: an open-world winter survival game (health, energy, thirst and hunger bars, axe, logs,
fire pits, tent, torch, wolves, hunter's hut, mine, frozen lake, day/night and weather, radio rescue win
condition). It inlines three.js (a recent r18x build), the Jolt physics WASM (~4 MB) and the game code,
all minified to one-letter identifiers. It contains **no** belts, inserters, machines, recipes or research.

**Decision:** The brief's Phase A ("move code, do not rewrite logic") cannot be done on minified code:
there are no named functions to move, and "extracting" would mean de-minifying and hand-renaming
~110 KB of game logic that is not the game we are building. Following the brief's own rule ("if an
extraction cannot be done safely, leave it and note it instead of rewriting"):
- `factorial.html` stays untouched as the legacy reference.
- What *can* be moved verbatim is moved: the CSS (HUD bars, menu, touch controls) and the HTML markup
  of the HUD/touch/menu/loading screen.
- What the prototype defines and the brief asks to keep, is kept: the **theme** ("Cold Ridge": a
  mountain ridge where autumn turns into winter), its HUD look, its controls scheme (WASD, mouse wheel
  zoom, E interact, R rotate, Esc pause, M mute, on-screen stick + buttons on touch), localStorage
  save/continue, the menu flow (start / continue / pause / settings), and its win condition (radio
  rescue), adapted into a factory goal.
- The factory game is built new, as modules, following the target layout.
- `docs/PARITY.md` lists every prototype feature and marks it **Carry**, **Adapt** or **Dropped** with a
  reason; parity is judged on Carry/Adapt items.

**Reversible?** Yes: the prototype is untouched; dropped survival systems can be re-added later.

## D2. .gitignore is an allow-list
The repo's `.gitignore` ignores everything (`/*`) except listed paths. New top-level paths (index.html,
css/, src/, vendor/, tools/, tests/, docs/, CLAUDE.md, package.json) were added to the allow-list.

## D3. Theme
Kept from the prototype: **Cold Ridge**. Product name for the factory game: **Cold Ridge Works**.
See docs/DESIGN.md. No alternative themes proposed because the prototype already defines one (brief rule).

## D4. three.js version
`three@0.170.0` installed with npm in a scratch directory; `build/three.module.js` (self-contained in
r170) and `LICENSE` copied to `vendor/three/`. Loaded through an importmap (`"three": "./vendor/three/three.module.js"`).
No addons needed so far.

## D5. Simulation simplifications
- Runners are single-lane, 4 items per tile (DESIGN). Curves are detected from the feeding belt
  (`inDir`); side-loads enter mid-tile. Belts update downstream-first so compressed lines do not lose a
  tick at each tile boundary (tested: 8.0 items/s).
- Kilns are electric and auto-pick their recipe from the first ore inserted (furnace-like); benches need a
  recipe chosen in the machine panel.
- Hand crafting takes ingredients at queue time; no automatic crafting of intermediates (simpler, clearer).
- Machines draw power only while working (`wants`), so an idle factory shows zero demand.
- Start kit includes a fuelled Peat Engine, drills, kilns, runners, arms, posts, a brazier and a Field Station
  so the first automation loop is reachable within minutes.
