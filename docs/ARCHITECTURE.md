# Architecture

## 1. Legacy prototype map (factorial.html, untouched)

`factorial.html` is a **minified esbuild bundle** of "Cold Ridge" (winter survival, third-person 3D).
Line numbers are physical lines; minified code puts many systems on one line, so character offsets are
given too (from `python3` `str.find` on the file).

| Lines | Offset | Content |
|---|---|---|
| 1-5 | 0 | doctype, meta (viewport, theme-color `#0d1217`, description), `<title>Cold Ridge` |
| 6-66 | ~290 | inline `<style>`: HUD bars, compass, clock, prompt, toasts, inventory strip, frost/damage/dark overlays, touch stick and buttons, menu, loading screen |
| 67-98 | | markup: `#app > canvas#c`, `#hud` (topbar bars, compass, clock, status, crosshair, prompt, toasts, inv, overlays, fade), `#touch` (stick/knob, 10 buttons, menu button), `#rotate`, `#loading`, `#menu` |
| 99-4440 | ~8 700 | three.js (r18x, minified, exported as a namespace object) |
| 4323 | 762 821 | `Ot` config object (world 2000 m, chunk 128 m, water Y 6, time, stats, climate, tree, log, fire, torch, wolf, perf, spawn) and `Ba` localStorage helper |
| 4441 | 783 515 | game classes start: `of` snow-footprint render target, `pzt` water plane |
| 4441-16692 | 794 666 - 4 816 666 | Jolt physics (emscripten glue + WASM as a string), ~4 MB |
| 16692 | 4 816 666 | `uf` physics wrapper (Jolt init, terrain patch, character), then game systems |
| 16692 | ~4 870 000 | input: `Et` input state, `yzt` key map, keyboard/mouse/pointer-lock/wheel, gamepad polling, `deviceorientation` tilt |
| 16705 | 4 902 630 | `VYt` async boot (physics init, "Building the mountain...", world build) |
| 16705 | 4 911 938 | `Bzt` rAF loop; `ZYt` playing tick; `QYt` menu tick |

### Systems inside the game code (minified class names)
| Name | System |
|---|---|
| `Ot` | static config (see above) |
| `Ba` | localStorage get/set/del (keys `cr-settings`, save slot) |
| `uf` | Jolt physics: world, terrain heightfield patch, character controller |
| `cf` | world/terrain chunks, felled-tree set, terrain material |
| `ff` | log geometry (bark cylinder) |
| `yf` | fires (fire pits, heat, logs burning) |
| `mf` | pooled effects (sparks/smoke) |
| `Cf` | tent |
| `Ef` | build ghost material (green, 45% opacity) |
| `Sf` | forest: trees, chopping damage, falling trees, stumps |
| `kf` | points of interest: huts, doors, radio tower, mine |
| `$f` | player: position, yaw, velocity, camera (third-person, wheel zoom) |
| `vf` | stats: health, energy, thirst, hunger, warmth |
| `Bf` | AI: wolves, carcasses |
| `xf` | procedural audio (wind, fire, birds, heartbeat) |
| `Mf` | UI: HUD bars, menu, prompt, toasts |
| `qf` | actions: use/drink/cook/place, ice holes |
| `of` | snow footprint deformation (render-target ping-pong) |

### Global mutable state shared between systems
- `B`: the game singleton bag: `player, env, phys, audio, logs, inv, world, fires, stats, builder, tent,
  pois, ui, items, forest, ai, fp, actions, interact, radioCall, torchLit, torchTime, mineAmt, groundY,
  heightRaw, physGround, won, flags, scene, camera, renderer, quality, dirty, lastError, test_paused`.
- `Et`: input state (edges, look deltas, device, pointer lock), `vA`: held keys set.
- `yo`: settings (`quality, sens, invertY, tilt, volume`), persisted as `cr-settings`.
- `ii`: game mode (`menu | playing | paused | dead | won`); `Zm`, `Rh`: loop time; `Jm`, `Km`, `Qm`: timers.
- `oa` renderer, `yA` scene, `I_` camera.

Every system reads and writes `B` directly; there are no module boundaries. That is the main reason
the new code is not a split of this file (see DECISIONS D1).

## 2. New module map

```
index.html            markup only + importmap (three -> vendor/three/three.module.js)
css/legacy.css        HUD/menu/touch styles moved verbatim from factorial.html
css/game.css          hotbar, panels, minimap, tooltip, debug panel
src/main.js           bootstrap: data, services, menu <-> Session switching, the Loop
src/core/             config.js (frozen constants), events.js (EventBus), loop.js (fixed 60 Hz tick + rAF frame),
                      input.js (keys/mouse/wheel/gamepad -> actions), storage.js (localStorage, Settings),
                      save.js (SaveManager), data.js (fetch src/data/*.json), rng.js (seeded noise),
                      audio.js (procedural WebAudio), session.js (per-game wiring of sim + view + player + UI)
src/sim/              PURE: game.js (composition + tick order + save JSON), world.js (entities, grid, deposits,
                      trees, placement), worldgen.js, grid.js, entities.js, belts.js, ports.js (item exchange),
                      machines.js, arms.js, power.js, climate.js (time, frost M1, wind M2), research.js,
                      inventory.js, player.js (inventory, hand crafting, hand mining), objectives.js (goals)
src/render/           view.js (composes all render modules), renderer.js, camera.js (high-angle rig, picking),
                      sky.js, terrain.js, chunks.js (streams chunks), foliage.js (instanced trees + aFade), treegen.js (tree shapes),
                      models.js, geom.js, textures.js, materials.js, instances.js (growable InstancedMesh pool),
                      buildings.js (instanced buildings, animation, status lamps), beltItems.js (one InstancedMesh
                      for all items), facility.js (enterable Field Station parts), ghost.js, wires.js, snow.js,
                      OcclusionDither.js + ditherShader.js
src/player/           controller.js (movement), collision.js (buildings, facility walls, trunks, water),
                      interaction.js (build / mine / remove / open), model.js, joystick.js
src/ui/               hud.js, hotbar.js, panel.js (host), inventoryPanel.js, machinePanel.js, researchPanel.js,
                      minimap.js, tooltip.js, menu.js, debugPanel.js, touch.js, dom.js, objectives.js (goal panel)
src/data/             items, recipes, machines, tech, theme, objectives (.json)
tools/                build_wiki_index.py, extract_kb_numbers.py, bench.mjs, screenshot.mjs, scenarios/*.mjs
tests/                node --test suites (belts, power, recipes, arms + save + research, objectives, progression)
```

## 3. Data flow

```
Input (DOM events) --actions--> Session.frame
   PlayerController.update  -> writes player position (sim PlayerState)
   Interaction.frame        -> world.place/remove, player.mine/craft (sim public API)
Loop.tick (60 Hz)           -> Game.tick: climate -> power -> frost (1 Hz) -> machines -> arms -> belts -> player queue
Sim events (EventBus)       -> 'entity:add/remove', 'tree:fell', 'research:done', 'beacon:done', 'toast'
   BuildingView / ChunkView subscribe; UI subscribes for toasts and panels
Loop.frame (rAF)            -> WorldView.frame: camera -> chunks -> wires -> buildings -> belt items -> sky/snow
                               -> OcclusionDither.update (after player + camera) -> render
                            -> HUD / hotbar / panels / minimap read the sim (never write it, except panel buttons
                               that call sim APIs: craft, set recipe, insert/take items, start research)
Save: SaveManager <-> Game.toJSON / Game.fromJSON (localStorage 'crw-save-v1'), autosave 45 s
```

Rules kept: `src/sim` imports nothing from DOM or three.js (checked with grep); render keeps its own
per-entity view state (`BuildingView.vs`) instead of writing to sim objects; every file is under 300 lines.
