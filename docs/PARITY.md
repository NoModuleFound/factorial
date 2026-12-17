# Parity checklist

Source: legacy `factorial.html` ("Cold Ridge" survival, see DECISIONS D1) plus the factory features the
brief requires. Each row has a plan and a status.

- Plan: **Carry** (same behavior), **Adapt** (kept but reshaped for the factory game), **Dropped** (out
  of scope; reason given), **New** (required by the brief, not in the prototype).
- Status: `OK` (verified by node test or headless Chromium screenshot via `tools/screenshot.mjs` + `tools/scenarios/*`, evidence named), `needs manual check`
  (implemented, not verifiable here), `todo`, `n/a` (dropped).

## Shell, menu and HUD
| Feature | Plan | Status |
|---|---|---|
| Title "Cold Ridge" / loading screen with progress message | Carry | OK (headless: 0-menu.png) |
| Rotate-to-landscape notice on portrait phones | Carry | needs manual check |
| Main menu: Start new game / Continue (load last save) / Fullscreen | Carry | OK (headless: new game; continue needs manual check) |
| Pause menu (Esc): Resume / Save / New game | Carry | OK (headless ui scenario: Esc, Save -> localStorage, Resume) |
| Death/win screens ("YOU DIED", "RESCUED") | Adapt: win screen "RESCUED" when the signal beacon completes; no death | OK (tools/scenarios/win.mjs: beacon charged to 150 -> RESCUED screen, 18-win.png; Keep building resumes) |
| Settings: volume, mouse sensitivity, invert Y, quality, tilt-to-look | Adapt: volume, quality, pan sensitivity (tilt/invert dropped: no free-look camera) | needs manual check |
| Settings persisted in localStorage (`cr-settings`) | Carry | needs manual check |
| Controls help (keyboard + touch lists in menu) | Carry (new bindings) | OK (headless: 0-menu.png) |
| Top bar with four stat bars + compass | Adapt: bars show Power, Warmth, Research, Beacon | OK (headless screenshots; compass shows wind) |
| Clock / day-night time display | Carry | OK (headless: 'Day 7 18:41') |
| Prompt line (context hint) | Carry | needs manual check |
| Toasts (short messages) | Carry | needs manual check |
| Inventory strip | Adapt: hotbar + inventory panel | OK (headless: hotbar + 8-inventory.png) |
| Frost / damage / dark overlays | Adapt: frost overlay only (cold zones) | needs manual check |
| Auto-save every 45 s + manual save | Carry | OK manual save (headless); autosave needs manual check |

## Controls
| Feature | Plan | Status |
|---|---|---|
| WASD move, Shift sprint | Carry | OK (headless: D moved player +2.5 tiles); sprint needs manual check |
| Mouse wheel camera zoom | Carry | needs manual check |
| Mouse free-look with pointer lock | Adapt: fixed high-angle camera, middle-drag/edge pan instead (VISUAL DIRECTION) | needs manual check (middle-drag pan) |
| E interact | Carry: open machine panel | needs manual check |
| R rotate ghost | Carry | OK (headless ui scenario) |
| Q drop / RMB | Adapt: Q clears hand, RMB removes building | OK (headless: RMB removed a placed runner) |
| 1-3 tool select | Adapt: 1-9 hotbar | OK (headless: Digit1 selects runner, click places) |
| Esc pause, M mute | Carry | OK Esc (headless); mute needs manual check |
| Touch: left stick (push far to run), buttons | Carry: stick + USE/ROT/E/build buttons, pinch zoom | OK in emulation (MOBILE=1 tools/scenarios/touch.mjs: stick walks, pinch zooms, INV opens; shots 19-20); real device feel needs manual check |
| Gamepad: sticks move, buttons act | Adapt: left stick move, A use, Y rotate (needs manual check) | needs manual check |

## World and visuals
| Feature | Plan | Status |
|---|---|---|
| Third-person 3D camera | Adapt: high-angle 55-65 deg pitch | OK (headless screenshots, 58 deg pitch) |
| Chunked terrain (128 m chunks) | Adapt: 32-tile chunks on a 1 m grid | OK (headless) |
| Forest with trees | Carry: leaf-card low-poly trees (autumn + snow) | OK (headless) |
| Day/night cycle, sun, weather (overcast, snowing) | Carry (simplified) | OK (headless: 13-snow.png, 14-snow-noon.png) |
| Snow cover, falling snow | Carry: snow biome + light snowfall particles | OK (headless: 14-snow-noon.png) |
| Frozen lake / water plane | Adapt: water tiles only (no ice holes) | OK (headless: water visible on minimap and world) |
| Snow footprints | Dropped: cost vs value for a factory game | n/a |
| Fog | Carry | OK (headless) |
| Procedural audio (wind, fire) | Adapt: wind + machine hum, mute with M | needs manual check |

## Survival systems
| Feature | Plan | Status |
|---|---|---|
| Health / hunger / thirst / energy | Dropped: factory game focus | n/a |
| Warmth | Adapt: Frost mechanic (DESIGN M1): machines and player warmth | OK (node test: frost factor; HUD temp bar headless) |
| Chop trees with axe, carry logs | Adapt: mine trees/rocks by hand into inventory | needs manual check (hold LMB on tree) |
| Build log huts (free placement, height) | Adapt: grid-snapped buildings; enterable Workshed facility | OK (headless: Field Station placed and entered) |
| Fire pits, torch, matches | Adapt: Brazier building (heat source) | needs manual check (brazier heat in sim; flame visual) |
| Tent, sleeping | Dropped | n/a |
| Wolves AI, combat | Dropped (enemies optional per brief) | n/a |
| Food, bandages, cooking | Dropped | n/a |
| Huts, mine, radio tower POIs | Adapt: radio tower becomes the Signal Beacon goal | OK (beacon placed, powered and charged in win.mjs) |
| Rescue win condition | Adapt: beacon fed with parts -> RESCUED | OK (win.mjs; full playthrough length needs manual check) |

## Factory (New, required by brief)
| Feature | Plan | Status |
|---|---|---|
| Resource deposits from seed | New | OK (node + headless) |
| Drill (miner) on deposits | New | OK (node test + headless factory: 20 ore mined) |
| Belts with items moving | New | OK (node throughput test 8.0/s + headless 2-factory.png) |
| Arms (inserters) | New | OK (node test + headless: arms moved 15/12 items) |
| Kiln (furnace) smelting | New | OK (node test 3.0 s + headless: 12 iron bars in crate) |
| Crate (storage) | New | OK (headless) |
| Workbench (assembler) with recipe | New | OK (node test); panel recipe choice needs manual check |
| Power network with satisfaction ratio; underpower slows machines | New | OK (node tests + headless 12-underpower.png: 300/360 kW, yellow lamps) |
| Research tree ~10 nodes | New | OK (node test + headless: research panel, started 'arms') |
| Hotbar, inventory, crafting, machine panel, minimap, tooltips | New | OK hotbar/inventory/crafting/minimap (headless); machine panel + tooltips need manual check |
| Build ghost, rotate, snap, remove | New | OK (headless 7-ghost.png) |
| OcclusionDither Mode A (foliage) / Mode B (facilities) + debug O/P/panel | New | OK (headless 4-station-inside, 5-canopy, 15-canopy-resized); 'no shimmer while moving' needs manual check |
| Save/load to localStorage | Carry | OK (node round-trip test + headless save) |
| 60 FPS with 300 machines / 2000 belt items | New | needs manual check (sim 0.23 ms/tick at 500 machines + 2000 items, tools/bench.mjs; render stress 52 draw calls, ~1 ms CPU per frame, tools/scenarios/stress.mjs; GPU FPS not measurable on SwiftShader) |
