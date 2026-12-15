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

(Filled in as modules land; see section 3 for data flow.)

## 3. Data flow

(Filled in with the loop wiring.)
