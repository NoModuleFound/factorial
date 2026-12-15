# Parity checklist

Source: legacy `factorial.html` ("Cold Ridge" survival, see DECISIONS D1) plus the factory features the
brief requires. Each row has a plan and a status.

- Plan: **Carry** (same behavior), **Adapt** (kept but reshaped for the factory game), **Dropped** (out
  of scope; reason given), **New** (required by the brief, not in the prototype).
- Status: `OK` (verified by test or headless screenshot, evidence named), `needs manual check`
  (implemented, not verifiable here), `todo`, `n/a` (dropped).

## Shell, menu and HUD
| Feature | Plan | Status |
|---|---|---|
| Title "Cold Ridge" / loading screen with progress message | Carry | todo |
| Rotate-to-landscape notice on portrait phones | Carry | todo |
| Main menu: Start new game / Continue (load last save) / Fullscreen | Carry | todo |
| Pause menu (Esc): Resume / Save / New game | Carry | todo |
| Death/win screens ("YOU DIED", "RESCUED") | Adapt: win screen "RESCUED" when the signal beacon completes; no death | todo |
| Settings: volume, mouse sensitivity, invert Y, quality, tilt-to-look | Adapt: volume, quality, pan sensitivity (tilt/invert dropped: no free-look camera) | todo |
| Settings persisted in localStorage (`cr-settings`) | Carry | todo |
| Controls help (keyboard + touch lists in menu) | Carry (new bindings) | todo |
| Top bar with four stat bars + compass | Adapt: bars show Power, Warmth, Research, Beacon | todo |
| Clock / day-night time display | Carry | todo |
| Prompt line (context hint) | Carry | todo |
| Toasts (short messages) | Carry | todo |
| Inventory strip | Adapt: hotbar + inventory panel | todo |
| Frost / damage / dark overlays | Adapt: frost overlay only (cold zones) | todo |
| Auto-save every 45 s + manual save | Carry | todo |

## Controls
| Feature | Plan | Status |
|---|---|---|
| WASD move, Shift sprint | Carry | todo |
| Mouse wheel camera zoom | Carry | todo |
| Mouse free-look with pointer lock | Adapt: fixed high-angle camera, middle-drag/edge pan instead (VISUAL DIRECTION) | todo |
| E interact | Carry: open machine panel | todo |
| R rotate ghost | Carry | todo |
| Q drop / RMB | Adapt: Q clears hand, RMB removes building | todo |
| 1-3 tool select | Adapt: 1-9 hotbar | todo |
| Esc pause, M mute | Carry | todo |
| Touch: left stick (push far to run), buttons | Carry: stick + USE/ROT/E/build buttons, pinch zoom | todo |
| Gamepad: sticks move, buttons act | Adapt: left stick move, A use, Y rotate (needs manual check) | todo |

## World and visuals
| Feature | Plan | Status |
|---|---|---|
| Third-person 3D camera | Adapt: high-angle 55-65 deg pitch | todo |
| Chunked terrain (128 m chunks) | Adapt: 32-tile chunks on a 1 m grid | todo |
| Forest with trees | Carry: leaf-card low-poly trees (autumn + snow) | todo |
| Day/night cycle, sun, weather (overcast, snowing) | Carry (simplified) | todo |
| Snow cover, falling snow | Carry: snow biome + light snowfall particles | todo |
| Frozen lake / water plane | Adapt: water tiles only (no ice holes) | todo |
| Snow footprints | Dropped: cost vs value for a factory game | n/a |
| Fog | Carry | todo |
| Procedural audio (wind, fire) | Adapt: wind + machine hum, mute with M | todo |

## Survival systems
| Feature | Plan | Status |
|---|---|---|
| Health / hunger / thirst / energy | Dropped: factory game focus | n/a |
| Warmth | Adapt: Frost mechanic (DESIGN M1): machines and player warmth | todo |
| Chop trees with axe, carry logs | Adapt: mine trees/rocks by hand into inventory | todo |
| Build log huts (free placement, height) | Adapt: grid-snapped buildings; enterable Workshed facility | todo |
| Fire pits, torch, matches | Adapt: Brazier building (heat source) | todo |
| Tent, sleeping | Dropped | n/a |
| Wolves AI, combat | Dropped (enemies optional per brief) | n/a |
| Food, bandages, cooking | Dropped | n/a |
| Huts, mine, radio tower POIs | Adapt: radio tower becomes the Signal Beacon goal | todo |
| Rescue win condition | Adapt: beacon fed with parts -> RESCUED | todo |

## Factory (New, required by brief)
| Feature | Plan | Status |
|---|---|---|
| Resource deposits from seed | New | todo |
| Drill (miner) on deposits | New | todo |
| Belts with items moving | New | todo |
| Arms (inserters) | New | todo |
| Kiln (furnace) smelting | New | todo |
| Crate (storage) | New | todo |
| Workbench (assembler) with recipe | New | todo |
| Power network with satisfaction ratio; underpower slows machines | New | todo |
| Research tree ~10 nodes | New | todo |
| Hotbar, inventory, crafting, machine panel, minimap, tooltips | New | todo |
| Build ghost, rotate, snap, remove | New | todo |
| OcclusionDither Mode A (foliage) / Mode B (facilities) + debug O/P/panel | New | todo |
| Save/load to localStorage | Carry | todo |
| 60 FPS with 300 machines / 2000 belt items | New | todo |
