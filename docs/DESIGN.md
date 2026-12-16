# Cold Ridge Works: design

## Theme
**Cold Ridge** (kept from the prototype, see DECISIONS D1/D3). You are stranded at an abandoned survey
station on a mountain ridge as autumn turns to winter. The old radio tower is dead. Build a small works
from what the ridge gives you (bog iron, tinstone, fieldstone, peat, timber) and assemble a **Signal
Beacon** to call for rescue before deep winter makes the machines seize up.

Look: stylized low-poly, generated trees (gnarled branches, small-leaf spray cards, drooping needle fronds; see DECISIONS D9), chunky rocks, warm autumn palette on the lower slopes and
a snow biome higher up, soft shadows, light fog, high-angle camera. All art is procedural geometry and
colour made for this project.

## Core loop (what was kept from the Factorio-style loop)
Mine raw resources with drills on deposits, move them on belts, move them in and out of machines with
arms, smelt in kilns, assemble parts on benches, research to unlock more, power everything from one
network. Kept: grid placement, directional belts, inserter-style arms, recipe-driven machines, research
packs, a power satisfaction ratio.

## Changed or merged
| Factorio-style | Cold Ridge Works | Why |
|---|---|---|
| Two-lane belts, 8 items/tile | **Runner**: one lane, 4 items/tile, 2.0 tiles/s (8 items/s) | readable in 3D, simpler sim |
| Burner and electric tiers | everything electric except the **Peat Engine** | one power network to manage; underpowering is visible everywhere |
| Boiler + steam engine + offshore pump | **Peat Engine** (2x3): burns peat directly, 300 kW | no fluids in v1 |
| Solar panel | **Windmill** (2x2): output follows wind (M2) | fits the ridge, adds a mechanic |
| Accumulator | **Flywheel** (2x2): 5 MJ store | renamed, smaller |
| Electric pole | **Cable Post**: supply 7x7, reach 8 | |
| 3x3 electric drill, 5x5 area | **Drill** (2x2), mines its own footprint, 0.5 ore/s | denser layouts on small deposits |
| Stone/steel furnace | **Kiln** (2x2), electric, speed 1 | |
| Assembler 1/2/3 | **Bench** (3x3) speed 0.75; **Fast Bench** via research (speed 1.25) | merged tiers |
| Lab | **Field Station** (5x5): an *enterable* building (roof and walls fade when you walk in) | showcases occlusion Mode B |
| Science packs | **Field Journal** (one kind) + **Beacon Parts** at the end | one research currency |
| Iron/copper/stone/coal/wood | bog ore, tinstone, fieldstone, peat, timber | new resources |
| Plates, gears, cable, circuits | iron bar, tin bar, brick, cog, tin wire, relay | renamed, rebalanced |
| Enemies, pollution, fluids, trains, bots | dropped for now | scope |

## My mechanics
**M1 Frost.** Ambient temperature falls over the in-game days (the prototype's climate curve: +8 C to
-14 C) and is 6 C colder in the snow biome and at night. Any machine below 0 C runs slower: speed factor
`frost = clamp(1 + temp/40, 0.5, 1)` (at -20 C: 0.5). **Braziers** (burn timber or peat) and running
**Kilns** add heat in a radius, so layouts cluster around heat. Effective machine speed is
`power satisfaction x frost`. Research *Insulation* halves the frost penalty.

**M2 Wind.** Windmills produce `maxPower x wind`, where wind is a smooth seeded noise over time (0.15 to
1.0), +25% on high ground. Gusty power makes the satisfaction ratio move, so **Flywheels** (store surplus,
release on deficit) and a steady **Peat Engine** matter. The HUD power bar shows supply vs demand live.

**M3 Signal Beacon.** The win condition from the prototype (radio rescue) becomes an end-game building.
The beacon consumes relays and field journals into a progress bar; it only charges while fully powered
(satisfaction 1.0). At 100% the RESCUED screen shows. Night-time demand peaks make this a power-planning
puzzle.

**M4 Walk-through forest and enterable facilities.** Trees have no canopy collision; the player walks
under canopies and the canopy opens with a dither hole (occlusion Mode A). The Field Station is a real
building with a doorway; entering it cuts the roof and near walls away (Mode B). Felling a tree by hand
gives timber, so clearing land is a choice, not a chore.

## Numbers (derived from the KB, then changed)
| Thing | KB reference | Ours |
|---|---|---|
| Belt speed / throughput | 1.875 t/s, 15 items/s (2 lanes) | 2.0 t/s, 8 items/s (1 lane, 4/tile) |
| Inserter | ~0.83 swings/s, 15 kW | Arm: 1.2 s cycle, 12 kW |
| Mining drill | 0.5/s, 90 kW | Drill: 0.5/s (mining time 1 s, speed 0.5), 80 kW |
| Furnace | speed 1, 90 kW, plate 3.2 s | Kiln: speed 1, 90 kW, bar 3.0 s |
| Assembler 1 | speed 0.5, 75 kW | Bench: speed 0.75, 75 kW |
| Gear | 2 plate, 0.5 s | Cog: 2 iron bar, 0.5 s |
| Cable | 1 copper -> 2, 0.5 s | Tin wire: 1 tin bar -> 2, 0.5 s |
| Circuit | 3 cable + 1 iron, 0.5 s | Relay: 3 tin wire + 1 iron bar, 1.0 s |
| Red science | 1 copper + 1 gear, 5 s | Field journal: 1 tin bar + 1 cog, 5 s |
| Steam engine | 900 kW | Peat engine 300 kW, peat 4 MJ |
| Solar | 60 kW peak | Windmill 120 kW peak x wind |
| Accumulator | 5 MJ, 300 kW | Flywheel 5 MJ, 300 kW |
| Lab | 60 kW | Field Station 60 kW, 1 journal per 10 s x units |

## Research (10 nodes)
1. Hand Tools (start) 2. Arms 3. Tin Working 4. Kilnworks (brick) 5. Windmills 6. Flywheels
7. Bench Assembly 8. Fast Runners 9. Insulation (M1) 10. Signal Beacon (M3).
See `src/data/tech.json` for costs and prerequisites.

## Objectives (onboarding to the win)
17 goals in `src/data/objectives.json`, shown one at a time at the top left with a hint and, for counted
goals, a progress bar: start the Peat Engine, power a machine, mine 10 bog ore, smelt 10 iron and 10 tin
bars, set up the Field Station, write 5 journals, research Arms, automate 50 iron bars, research Tin
Working, make 10 relays, light a Brazier, put up a wind pump, build a Bench, research the Signal Beacon,
raise it, charge it. Goals already met are skipped at once. "Produced" counts everything mined, smelted
or crafted (by machines or by hand) since the start of the game.
