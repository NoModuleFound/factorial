---
title: Pump
url: https://wiki.factorio.com/Pump
categories: English page, Logistics, Energy and fluid distribution
---

| Pump

Pump entity anim

Recipe
Time 2 + Engine unit 1 + Pipe 1 + Steel plate 1 → Pump 1
Total raw
Time 2.5 + Engine unit 1 + Iron plate 1 + Steel plate 1
Map color
Fluid storage volume | 400
Health | | Normal quality | 180 Uncommon | 234 | Rare | 288 Epic | 342 | Legendary | 450
| Normal quality | 180
Uncommon | 234 | Rare | 288
Epic | 342 | Legendary | 450
Resistances | Fire: 0/80% / Impact: 0/30%
Stack size | 50
Space Age Rocket capacity | 50 (1 stack)
Dimensions | 1×2
Energy consumption | 30 kW (electric)
Pumping speed | | Normal quality | 1200/s Uncommon | 1560/s | Rare | 1920/s Epic | 2280/s | Legendary | 3000/s
| Normal quality | 1200/s
Uncommon | 1560/s | Rare | 1920/s
Epic | 2280/s | Legendary | 3000/s
Mining time | 0.2
Prototype type | pump
Internal name | pump
Required technologies
Fluid handling (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

This article is about the pump. For the water extraction device, see offshore pump. For the oil extraction device, see pumpjack.

A pump is a multipurpose fluid handling device which can be used to move fluids over long distances, perform flow control, prevent back-flow and load/unload trains. The pump can be seen as the inserter for fluids.

When connected to pipes on both ends of the pump and powered, the pump will transfer fluid from the source side to the output side if it will fit. This will occur even if the input side has significantly lower fluid levels.

Furthermore, unlike normal pipes, pumps can connect to pipes only on the front and back of the pump instead of connecting to pipes from all sides. This can be useful for having tightly packed lines of pipes being parallel to each other, without the risk of fluids mixing, acting as a "diode" pipe.

## Throughput

Pumps can move up to 20 units of fluid per tick, or 1200 per second. Whether this throughput is actually achieved depends on the fluid level of the fluid segments upstream and downstream of the pump. If the level of the source segment is below 20%, 1200 units can no longer be achieved. The same applies if the level of the output segment is above 80%. Comprehensive information on the general behavior of fluids can be found on the page fluid system.

## Loading/unloading fluid wagons

Pumps can load and unload fluid wagons at train stops. When a pump is placed with one end facing a rail track and the other end connected to a pipe, it will visually change. When a fluid wagon is stopped adjacent, the pump head will connect to the top of the nearest tank and begin transferring fluids. It will not connect if a circuit condition is preventing it, or it is unpowered.

Fluid wagon load Pump transferring fluids to a fluid wagon.

## Use as a valve

The pump works as a controllable valve:

- When powered, the pump will let fluids through, but only in its set direction.

- If unpowered, the pump doesn't let anything through.

- If the pump is powered but has a circuit condition, it will only let fluids through when the condition is met.

- This can be used to control some parts of the factory. For example, with a single wire from a lubricant tank to a pump pumping heavy oil, heavy oil cracking can be disabled when lubricant is needed.

## Moving fluids over long distances

When a fluid is created, it can travel up to 320 tiles from its existing location until it needs a pump. Pumps reset this value, allowing fluids to travel for another 320 tiles until another one is needed. If a pipe has been overextended, a warning will show on the map. Multiple pumps in series don't add their extensions together; only the last in the chain has any effect. However, multiple pumps in parallel can increase throughput beyond what a single pump can achieve. Since each regular quality pump can move up to 1200 fluid per second, five pumps (1200 per second each) in parallel would be needed to reach the 6,000 fluid per second theoretical maximum for a single input/output connection.

## Gallery

- Parallel pumps preventing side connections.

Parallel pumps preventing side connections.

- Pipe network animation

## History

- 2.1.7:

- Pumps can now connect to fluid wagons on both ends.

- Pumps can now connect to non-aligned wagons and to wagons on curved rails.

- 2.0.7:

- Lowered fluid pumping speed from 12000 to 1200.

- Fluid dynamics changed

- The pump now has an optional fluid filter (Friday Facts #405)

- 0.15.0:

- Graphics changed, now has a nice animation

- Size changed to 2×1 tiles

- Recipe changed, now requires engine units rather than electric engine units.

- Throughput massively increased.

- Renamed from Small Pump to Pump

- 0.12.1:

- Copy pasting settings now works for small pumps.

- 0.12.0:

- Now connectible to the circuit network.

- 0.10.0:

- Changed collision box logic

- 0.9.0:

- Introduced

## See also

- Fluid system

- Pipe

- Fluid wagon

## Images
- images/gif_sheets/Pump entity anim.jpg — Pump entity anim [animation: contact sheet of frames]
- images/Time.png — Time
- images/gif_sheets/Fluid wagon load.jpg — Fluid wagon load [animation: contact sheet of frames]
- images/Packed pump entities.png — Parallel pumps preventing side connections.
- images/gif_sheets/Pipe network animation.jpg — Pipe network animation [animation: contact sheet of frames]
