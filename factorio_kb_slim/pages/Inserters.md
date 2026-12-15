---
title: Inserters
url: https://wiki.factorio.com/Inserters
categories: English page, Logistics, Inserters
---

For the common yellow electrical inserter, see Inserter.

Inserters are devices which are used to move items over short distances. When placed, they have a fixed direction. They can move items from behind and place them in front of them. By doing this, they can move items from one transport belt to another, but also extract items from—and insert items into—machines or storage devices.

## Types of inserters

Burner inserter Burner inserter | The only fuel-powered inserter, with the slowest speed.
Inserter Inserter | The standard electrical inserter.
Long-handed inserter Long-handed inserter | Capable of inserting and removing items from a greater distance.
Fast inserter Fast inserter | Much faster than the inserter.
Bulk inserter Bulk inserter | As fast as the fast inserter, but can move many more items at the same time at once.
Stack inserter Stack inserter | As fast as the bulk inserter, but can stack items on a belt.

## Mechanics

Inserters will:

- Pick up items off the ground, off of a transport belt, or from any object that has storage space, such as chests, furnaces, assembling machines, or vehicles.

- Place the item onto the ground, onto a transport belt, or into any object that has storage space.

- Run at slower speeds when starved for energy.

- Pick up as many items as their stack size allows at once, if they do not have to wait too long to pick them up.

- Pick up items and drop them into the void of space or lava, permanently destroying them. This is useful for getting rid of unwanted items.

Inserters will not:

- Pick up any items of a type that cannot be inserted into the adjacent entity.

- Pick up any items if the adjacent entity is a ghost.

- Pick up items to place into an entity with a full inventory (however, it will pick up items up to its hand size even if not all of them will fit).

- Place more than one item at a time onto the same ground tile.

- Place items into an entity that cannot hold them, for example due to filtered or limited slots.

- Place items into a cargo wagon or fuel into a locomotive if the train it's part of is in motion, or in automatic mode and not stopped at a train stop (e.g. waiting at a signal). (Wagons will be visibly closed if they cannot be inserted into for this reason.)

- Fill up the entire target inventory of boilers, nuclear reactors, production buildings, furnaces and turrets (see below).

If two or more inserters are picking up from the same tile, the inserter that can grab the items the fastest will grab them first. Besides faster inserters, this favors inserters taking from the inner lane of a transport belt.

### Insertion limits

Depending on where an inserter is moving items, it does not always fill up the entire target inventory. This allows other inserters taking from the same transport belt to pick up their share of the items. For example, if a boiler has 5 or more items of fuel in it, an inserter will not insert additional fuel. This allows the other fuel to travel further down the transport belt. When the fuel drops below 5 items, the inserter will resume inserting fuel, up to the limit of 5 items.

Entity | Item type | Automatic insertion limit
Boilers, burner inserters, furnaces, and nuclear reactors | Fuel | 5
Gun turrets | Magazines | 10
Artillery turrets | Artillery shells | 5
Assembling machines, furnaces, centrifuges, chemical plants, and oil refineries | Items needed for the recipe | The ingredients for 1 craft in addition to the ingredients for the number of crafts that can be completed (rounded up) during one full normal quality standard inserter swing (1.166 seconds); but at least the ingredients for 2 crafts and at most the ingredients for 100 crafts.[1]
Labs | Science packs | The number of normal quality science packs needed for one research unit in addition to the science packs for the number of research units that can be completed (rounded up) during one full normal quality standard inserter swing (1.166 seconds); but at least the ingredients for 2 research units and at most the ingredients for 100 research units.

An inserter that has a higher inserter capacity bonus than 1 can overfill the target building, due to the inserter picking up a higher amount of items than needed. Overfilling can also occur if multiple inserters are used to insert items into one building.

### Inserters and transport belts

Transport belts have two lanes on which items can travel. Inserters only place items onto one side of the belt, either the far side from the inserter's perspective or, if the belt is going the same or the opposite direction as the inserter, the right side from the belt's perspective.

- Inserters place the item on the furthest lane. If a belt is in the same orientation as the inserter, the item will be placed on the right-hand lane, from the belt's perspective. In curves the inserter always places on the far side.

Inserters place the item on the furthest lane. If a belt is in the same orientation as the inserter, the item will be placed on the right-hand lane, from the belt's perspective. In curves the inserter always places on the far side.

- If the belt is perpendicular to the inserter, inserters prefer taking items from the nearest lane. If the nearest lane is empty, the inserter will take from the far lane. If the belt is the same/opposite orientation of the inserter or a curve, the inserter prefers taking from the left lane, from the belt's perspective. If the left lane is empty it will take from the right lane.

If the belt is perpendicular to the inserter, inserters prefer taking items from the nearest lane. If the nearest lane is empty, the inserter will take from the far lane. If the belt is the same/opposite orientation of the inserter or a curve, the inserter prefers taking from the left lane, from the belt's perspective. If the left lane is empty it will take from the right lane.

### Potential issues

Inserters may have problems picking up items:

- From very fast belts, because the items are moving too quickly.

- From the entry or exit of an underground belt (because the time they have to pick up is shorter)

- From turning belts if the item is on the inside of the corner

### Circuit network

All inserters have the following options for connecting to a circuit network:

- Enable/disable: Stops the inserter if the given condition is false. It will still have drain.

- Set filters: The first 5 strictly positive item signals are either whitelisted or blacklisted. The 5 types chosen for filtering are the ones that come earliest in the internal list of types. The value of the signals is irrelevant.

- Read hand contents: Send held items to the circuit network. This has two modes:

- Pulse: Send the signal only for 1 tick when items are picked up.

- Hold: Send the signal continuously as long as the inserter is holding the item(s).

- Set stack size: Specify a signal to set the maximum number of items to move at a time (default
Signal-S

). This is bounded by 1 and the inserter's inherent maximum, so setting this signal to 0 or less will not disable it but set the stack size to 1.

They can also be enabled on a logistic network condition.

## Inserter speed

All inserter speeds Animation showing all inserter speeds at once.

Type | Rotation-speed (turns per tick) / Extension-speed (Tiles per Tick) | Turns per Game-second | Game-second per full turn | Ticks per full turn
Burner inserter Burner inserter | 0.013 / 0.035 | ~0.7895 | ~1.267 | 76
Inserter Inserter | 0.014 / 0.035 | ~0.857 | ~1.167 | 70
Long-handed inserter Long-handed inserter | 0.02 / 0.05 | 1.25 | 0.8 | 48
Fast inserter Fast inserter / Bulk inserter Bulk inserter / Stack inserter Stack inserter | 0.04 / 0.1 | 2.5 | 0.4 | 24

Note: The speeds per tick come directly from the factorio-data github repository, while the other values have been verified empirically in game. Discrepancies are due to rounding errors during the games runtime, so the empirical values are more accurate when dealing with speeds.

### Rotation speed

Convention: 2π rad = 100% of a circle rotation = 1 turn (or one full rotation).

Note:

- An Inserter doesn't always need to make full turns. When grabbing from a transport belt, it is slightly faster when grabbing items from the closest lane.

- If the rotation speed of an inserter would result in an odd number of ticks per full turn, the actual number of ticks per full turn for this inserter is truncated to be the next lowest even number. The reason for this is that the inserter needs to do two half turns to pick and drop an item. This takes a certain number of ticks two times, therefore the number of ticks for the full turn is always an even number. Example: The Fast inserter's rotation speed of 864°/s or 0.04 turns per tick would result in 25 ticks per full turn, but the inserter cannot do a half turn in "12.5 ticks", so it actually takes 2×12 = 24 ticks per full turn.

### Extension speed

The extension-speed is normally not visible (only when compared to other inserters), but there are measurable speed differences when taking - for example - from the near or the far side of a belt. Also some mods can alter the pickup and drop locations of inserters, making this stat more relevant.

## Inserter throughput

### Chest to chest

Note: Experimental data from 2.0.26, recorded in this doc [2]. Chest to chest transfer transfers the entire hand size during a single tick, so most of the time is spent during the swing to and from.

Type | Arm cycles per second (ticks per cycle) | Items/second at capacity bonus level (stack size)
No capacity bonus | Capacity bonus 2 | Capacity bonus 7 | Transport belt stacking Space Age
Burner inserter Burner inserter | | Normal quality | 0.79 (76 ticks) Uncommon | 1.03 (58 ticks) | Rare | 1.25 (48 ticks) Epic | 1.5 (40 ticks) | Legendary | 2 (30 ticks) | | Normal quality | 0.79 Uncommon | 1.03 | Rare | 1.25 Epic | 1.5 | Legendary | 2 | (1) | | Normal quality | 1.58 Uncommon | 2.07 | Rare | 2.5 Epic | 3 | Legendary | 4 | (2) | | Normal quality | 2.37 Uncommon | 3.10 | Rare | 3.75 Epic | 4.5 | Legendary | 6 | (3) | | Normal quality | 3.16 Uncommon | 4.14 | Rare | 5 Epic | 6 | Legendary | 8 | (4)
| Normal quality | 0.79 (76 ticks)
Uncommon | 1.03 (58 ticks) | Rare | 1.25 (48 ticks)
Epic | 1.5 (40 ticks) | Legendary | 2 (30 ticks)
| Normal quality | 0.79
Uncommon | 1.03 | Rare | 1.25
Epic | 1.5 | Legendary | 2
| Normal quality | 1.58
Uncommon | 2.07 | Rare | 2.5
Epic | 3 | Legendary | 4
| Normal quality | 2.37
Uncommon | 3.10 | Rare | 3.75
Epic | 4.5 | Legendary | 6
| Normal quality | 3.16
Uncommon | 4.14 | Rare | 5
Epic | 6 | Legendary | 8
Inserter Inserter | | Normal quality | 0.86 (70 ticks) Uncommon | 1.11 (54 ticks) | Rare | 1.36 (44 ticks) Epic | 1.67 (36 ticks) | Legendary | 2.14 (28 ticks) | | Normal quality | 0.86 Uncommon | 1.11 | Rare | 1.36 Epic | 1.67 | Legendary | 2.14 | (1) | | Normal quality | 1.71 Uncommon | 2.22 | Rare | 2.73 Epic | 3.33 | Legendary | 4.29 | (2) | | Normal quality | 2.57 Uncommon | 3.33 | Rare | 4.09 Epic | 5 | Legendary | 6.43 | (3) | | Normal quality | 3.43 Uncommon | 4.44 | Rare | 5.45 Epic | 6.67 | Legendary | 8.57 | (4)
| Normal quality | 0.86 (70 ticks)
Uncommon | 1.11 (54 ticks) | Rare | 1.36 (44 ticks)
Epic | 1.67 (36 ticks) | Legendary | 2.14 (28 ticks)
| Normal quality | 0.86
Uncommon | 1.11 | Rare | 1.36
Epic | 1.67 | Legendary | 2.14
| Normal quality | 1.71
Uncommon | 2.22 | Rare | 2.73
Epic | 3.33 | Legendary | 4.29
| Normal quality | 2.57
Uncommon | 3.33 | Rare | 4.09
Epic | 5 | Legendary | 6.43
| Normal quality | 3.43
Uncommon | 4.44 | Rare | 5.45
Epic | 6.67 | Legendary | 8.57
Long-handed inserter Long-handed inserter | | Normal quality | 1.25 (48 ticks) Uncommon | 1.58 (38 ticks) | Rare | 2 (30 ticks) Epic | 2.31 (26 ticks) | Legendary | 3.33 (18 ticks) | | Normal quality | 1.25 Uncommon | 1.58 | Rare | 2 Epic | 2.31 | Legendary | 3.33 | (1) | | Normal quality | 2.5 Uncommon | 3.16 | Rare | 4 Epic | 4.62 | Legendary | 6.67 | (2) | | Normal quality | 3.75 Uncommon | 4.74 | Rare | 6 Epic | 6.92 | Legendary | 10 | (3) | | Normal quality | 5 Uncommon | 6.32 | Rare | 8 Epic | 9.23 | Legendary | 13.33 | (4)
| Normal quality | 1.25 (48 ticks)
Uncommon | 1.58 (38 ticks) | Rare | 2 (30 ticks)
Epic | 2.31 (26 ticks) | Legendary | 3.33 (18 ticks)
| Normal quality | 1.25
Uncommon | 1.58 | Rare | 2
Epic | 2.31 | Legendary | 3.33
| Normal quality | 2.5
Uncommon | 3.16 | Rare | 4
Epic | 4.62 | Legendary | 6.67
| Normal quality | 3.75
Uncommon | 4.74 | Rare | 6
Epic | 6.92 | Legendary | 10
| Normal quality | 5
Uncommon | 6.32 | Rare | 8
Epic | 9.23 | Legendary | 13.33
Fast inserter Fast inserter | | Normal quality | 2.5 (24 ticks) Uncommon | 3.33 (18 ticks) | Rare | 4.29 (14 ticks) Epic | 5 (12 ticks) | Legendary | 7.5 (8 ticks) | | Normal quality | 2.5 Uncommon | 3.33 | Rare | 4.29 Epic | 5 | Legendary | 7.5 | (1) | | Normal quality | 5 Uncommon | 6.67 | Rare | 8.57 Epic | 10 | Legendary | 15 | (2) | | Normal quality | 7.5 Uncommon | 10 | Rare | 12.86 Epic | 15 | Legendary | 22.5 | (3) | | Normal quality | 10 Uncommon | 13.33 | Rare | 17.14 Epic | 20 | Legendary | 30 | (4)
| Normal quality | 2.5 (24 ticks)
Uncommon | 3.33 (18 ticks) | Rare | 4.29 (14 ticks)
Epic | 5 (12 ticks) | Legendary | 7.5 (8 ticks)
| Normal quality | 2.5
Uncommon | 3.33 | Rare | 4.29
Epic | 5 | Legendary | 7.5
| Normal quality | 5
Uncommon | 6.67 | Rare | 8.57
Epic | 10 | Legendary | 15
| Normal quality | 7.5
Uncommon | 10 | Rare | 12.86
Epic | 15 | Legendary | 22.5
| Normal quality | 10
Uncommon | 13.33 | Rare | 17.14
Epic | 20 | Legendary | 30
Bulk inserter Bulk inserter | | Normal quality | 2.5 (24 ticks) Uncommon | 3.33 (18 ticks) | Rare | 4.29 (14 ticks) Epic | 5 (12 ticks) | Legendary | 7.5 (8 ticks) | | Normal quality | 5 Uncommon | 6.673 | Rare | 8.57 Epic | 10 | Legendary | 15 | (2) | | Normal quality | 10 Uncommon | 13.33 | Rare | 17.14 Epic | 20 | Legendary | 30 | (4) | | Normal quality | 30 Uncommon | 40 | Rare | 51.43 Epic | 60 | Legendary | 90 | (12) | | Normal quality | 30 Uncommon | 40 | Rare | 51.43 Epic | 60 | Legendary | 90 | (12)
| Normal quality | 2.5 (24 ticks)
Uncommon | 3.33 (18 ticks) | Rare | 4.29 (14 ticks)
Epic | 5 (12 ticks) | Legendary | 7.5 (8 ticks)
| Normal quality | 5
Uncommon | 6.673 | Rare | 8.57
Epic | 10 | Legendary | 15
| Normal quality | 10
Uncommon | 13.33 | Rare | 17.14
Epic | 20 | Legendary | 30
| Normal quality | 30
Uncommon | 40 | Rare | 51.43
Epic | 60 | Legendary | 90
| Normal quality | 30
Uncommon | 40 | Rare | 51.43
Epic | 60 | Legendary | 90
Stack inserter Stack inserter | | Normal quality | 2.5 (24 ticks) Uncommon | 3.33 (18 ticks) | Rare | 4.29 (14 ticks) Epic | 5 (12 ticks) | Legendary | 7.5 (8 ticks) | | Normal quality | 15 Uncommon | 20 | Rare | 25.71 Epic | 30 | Legendary | 45 | (6) | | Normal quality | 20 Uncommon | 26.67 | Rare | 34.29 Epic | 40 | Legendary | 60 | (8) | | Normal quality | 40 Uncommon | 53.33 | Rare | 68.57 Epic | 80 | Legendary | 120 | (16) | | Normal quality | 40 Uncommon | 53.33 | Rare | 68.57 Epic | 80 | Legendary | 120 | (16)
| Normal quality | 2.5 (24 ticks)
Uncommon | 3.33 (18 ticks) | Rare | 4.29 (14 ticks)
Epic | 5 (12 ticks) | Legendary | 7.5 (8 ticks)
| Normal quality | 15
Uncommon | 20 | Rare | 25.71
Epic | 30 | Legendary | 45
| Normal quality | 20
Uncommon | 26.67 | Rare | 34.29
Epic | 40 | Legendary | 60
| Normal quality | 40
Uncommon | 53.33 | Rare | 68.57
Epic | 80 | Legendary | 120
| Normal quality | 40
Uncommon | 53.33 | Rare | 68.57
Epic | 80 | Legendary | 120

### Chest to belt

Throughput going from chest to belt depends on how full the belt is. An inserter will not put down an item on a belt that has items back-to-back (aka full compression) - it waits until there is a gap. However, if the gap is narrower than the item, then the items upstream on the belt will stop to make room for the item being inserted. The direction of the belt compared to the inserter does not matter however.

In these measurements inserters move items onto an empty belt. Values are given for the stack sizes at four different capacity bonus levels.

Note: Experimental data from 2.0

Type | Items/second at capacity bonus level (stack size)
No capacity bonus | Capacity Bonus 2 | Capacity bonus 7 | Transport belt stacking Space Age
Transport belt | Fast transport belt | Express transport belt | Turbo transport belt |  | Transport belt | Fast transport belt | Express transport belt | Turbo transport belt |  | Transport belt | Fast transport belt | Express transport belt | Turbo transport belt |  | Transport belt | Fast transport belt | Express transport belt | Turbo transport belt
Burner inserter Burner inserter | | Normal quality | 0.78 Uncommon | 1.03 | Rare | 1.25 Epic | 1.5 | Legendary | 2 | | Normal quality | 0.78 Uncommon | 1.03 | Rare | 1.25 Epic | 1.5 | Legendary | 2 | | Normal quality | 0.78 Uncommon | 1.03 | Rare | 1.25 Epic | 1.5 | Legendary | 2 | | Normal quality | 0.78 Uncommon | 1.03 | Rare | 1.25 Epic | 1.5 | Legendary | 2 | (1) | | Normal quality | 1.57 Uncommon | 2.03 | Rare | 2.43 Epic | 2.93 | Legendary | 3.87 | | Normal quality | 1.57 Uncommon | 2.03 | Rare | 2.43 Epic | 2.93 | Legendary | 3.87 | | Normal quality | 1.57 Uncommon | 2.03 | Rare | 2.43 Epic | 2.93 | Legendary | 3.87 | | Normal quality | 1.57 Uncommon | 2.03 | Rare | 2.43 Epic | 2.93 | Legendary | 3.87 | (2) | | Normal quality | 2.15 Uncommon | 2.72 | Rare | 3.2 Epic | 3.75 | Legendary | 4.75 | | Normal quality | 2.25 Uncommon | 2.9 | Rare | 3.45 Epic | 4.1 | Legendary | 5.3 | | Normal quality | 2.3 Uncommon | 3 | Rare | 3.6 Epic | 4.3 | Legendary | 5.6 | | Normal quality | 2.3 Uncommon | 3 | Rare | 3.6 Epic | 4.3 | Legendary | 5.6 | (3) | | Normal quality | 2.6 Uncommon | 3.27 | Rare | 3.73 Epic | 4.27 | Legendary | 5.2 | | Normal quality | 2.87 Uncommon | 3.65 | Rare | 4.27 Epic | 5 | Legendary | 6.33 | | Normal quality | 2.93 Uncommon | 3.8 | Rare | 4.53 Epic | 5.33 | Legendary | 6.87 | | Normal quality | 3 Uncommon | 3.87 | Rare | 4.6 Epic | 5.47 | Legendary | 7.07 | (4)
| Normal quality | 0.78
Uncommon | 1.03 | Rare | 1.25
Epic | 1.5 | Legendary | 2
| Normal quality | 0.78
Uncommon | 1.03 | Rare | 1.25
Epic | 1.5 | Legendary | 2
| Normal quality | 0.78
Uncommon | 1.03 | Rare | 1.25
Epic | 1.5 | Legendary | 2
| Normal quality | 0.78
Uncommon | 1.03 | Rare | 1.25
Epic | 1.5 | Legendary | 2
| Normal quality | 1.57
Uncommon | 2.03 | Rare | 2.43
Epic | 2.93 | Legendary | 3.87
| Normal quality | 1.57
Uncommon | 2.03 | Rare | 2.43
Epic | 2.93 | Legendary | 3.87
| Normal quality | 1.57
Uncommon | 2.03 | Rare | 2.43
Epic | 2.93 | Legendary | 3.87
| Normal quality | 1.57
Uncommon | 2.03 | Rare | 2.43
Epic | 2.93 | Legendary | 3.87
| Normal quality | 2.15
Uncommon | 2.72 | Rare | 3.2
Epic | 3.75 | Legendary | 4.75
| Normal quality | 2.25
Uncommon | 2.9 | Rare | 3.45
Epic | 4.1 | Legendary | 5.3
| Normal quality | 2.3
Uncommon | 3 | Rare | 3.6
Epic | 4.3 | Legendary | 5.6
| Normal quality | 2.3
Uncommon | 3 | Rare | 3.6
Epic | 4.3 | Legendary | 5.6
| Normal quality | 2.6
Uncommon | 3.27 | Rare | 3.73
Epic | 4.27 | Legendary | 5.2
| Normal quality | 2.87
Uncommon | 3.65 | Rare | 4.27
Epic | 5 | Legendary | 6.33
| Normal quality | 2.93
Uncommon | 3.8 | Rare | 4.53
Epic | 5.33 | Legendary | 6.87
| Normal quality | 3
Uncommon | 3.87 | Rare | 4.6
Epic | 5.47 | Legendary | 7.07
Inserter Inserter | | Normal quality | 0.85 Uncommon | 1.12 | Rare | 1.37 Epic | 1.67 | Legendary | 2.13 | | Normal quality | 0.85 Uncommon | 1.12 | Rare | 1.37 Epic | 1.67 | Legendary | 2.13 | | Normal quality | 0.85 Uncommon | 1.12 | Rare | 1.37 Epic | 1.67 | Legendary | 2.13 | | Normal quality | 0.85 Uncommon | 1.12 | Rare | 1.37 Epic | 1.67 | Legendary | 2.13 | (1) | | Normal quality | 1.7 Uncommon | 2.17 | Rare | 2.67 Epic | 3.23 | Legendary | 4.13 | | Normal quality | 1.7 Uncommon | 2.17 | Rare | 2.67 Epic | 3.23 | Legendary | 4.13 | | Normal quality | 1.7 Uncommon | 2.17 | Rare | 2.67 Epic | 3.23 | Legendary | 4.13 | | Normal quality | 1.7 Uncommon | 2.17 | Rare | 2.67 Epic | 3.23 | Legendary | 4.13 | (2) | | Normal quality | 2.3 Uncommon | 2.9 | Rare | 3.45 Epic | 4.1 | Legendary | 5 | | Normal quality | 2.45 Uncommon | 3.1 | Rare | 3.75 Epic | 4.5 | Legendary | 5.6 | | Normal quality | 2.5 Uncommon | 3.2 | Rare | 3.9 Epic | 4.75 | Legendary | 6 | | Normal quality | 2.5 Uncommon | 3.2 | Rare | 3.9 Epic | 4.75 | Legendary | 6 | (3) | | Normal quality | 2.8 Uncommon | 3.43 | Rare | 4 Epic | 4.6 | Legendary | 5.47 | | Normal quality | 3.07 Uncommon | 3.87 | Rare | 4.6 Epic | 5.47 | Legendary | 6.67 | | Normal quality | 3.2 Uncommon | 4.07 | Rare | 4.87 Epic | 5.87 | Legendary | 7.27 | | Normal quality | 3.27 Uncommon | 4.13 | Rare | 5 Epic | 6 | Legendary | 7.48 | (4)
| Normal quality | 0.85
Uncommon | 1.12 | Rare | 1.37
Epic | 1.67 | Legendary | 2.13
| Normal quality | 0.85
Uncommon | 1.12 | Rare | 1.37
Epic | 1.67 | Legendary | 2.13
| Normal quality | 0.85
Uncommon | 1.12 | Rare | 1.37
Epic | 1.67 | Legendary | 2.13
| Normal quality | 0.85
Uncommon | 1.12 | Rare | 1.37
Epic | 1.67 | Legendary | 2.13
| Normal quality | 1.7
Uncommon | 2.17 | Rare | 2.67
Epic | 3.23 | Legendary | 4.13
| Normal quality | 1.7
Uncommon | 2.17 | Rare | 2.67
Epic | 3.23 | Legendary | 4.13
| Normal quality | 1.7
Uncommon | 2.17 | Rare | 2.67
Epic | 3.23 | Legendary | 4.13
| Normal quality | 1.7
Uncommon | 2.17 | Rare | 2.67
Epic | 3.23 | Legendary | 4.13
| Normal quality | 2.3
Uncommon | 2.9 | Rare | 3.45
Epic | 4.1 | Legendary | 5
| Normal quality | 2.45
Uncommon | 3.1 | Rare | 3.75
Epic | 4.5 | Legendary | 5.6
| Normal quality | 2.5
Uncommon | 3.2 | Rare | 3.9
Epic | 4.75 | Legendary | 6
| Normal quality | 2.5
Uncommon | 3.2 | Rare | 3.9
Epic | 4.75 | Legendary | 6
| Normal quality | 2.8
Uncommon | 3.43 | Rare | 4
Epic | 4.6 | Legendary | 5.47
| Normal quality | 3.07
Uncommon | 3.87 | Rare | 4.6
Epic | 5.47 | Legendary | 6.67
| Normal quality | 3.2
Uncommon | 4.07 | Rare | 4.87
Epic | 5.87 | Legendary | 7.27
| Normal quality | 3.27
Uncommon | 4.13 | Rare | 5
Epic | 6 | Legendary | 7.48
Long-handed inserter Long-handed inserter | | Normal quality | 1.2 Uncommon | 1.58 | Rare | 2 Epic | 2.3 | Legendary | 3.33 | | Normal quality | 1.2 Uncommon | 1.58 | Rare | 2 Epic | 2.3 | Legendary | 3.33 | | Normal quality | 1.2 Uncommon | 1.58 | Rare | 2 Epic | 2.3 | Legendary | 3.33 | | Normal quality | 1.2 Uncommon | 1.58 | Rare | 2 Epic | 2.3 | Legendary | 3.33 | (1) | | Normal quality | 2.33 Uncommon | 3 | Rare | 3.87 Epic | 4.43 | Legendary | 6.3 | | Normal quality | 2.33 Uncommon | 3 | Rare | 3.87 Epic | 4.43 | Legendary | 6.3 | | Normal quality | 2.33 Uncommon | 3 | Rare | 3.87 Epic | 4.43 | Legendary | 6.3 | | Normal quality | 2.33 Uncommon | 3 | Rare | 3.87 Epic | 4.43 | Legendary | 6.3 | (2) | | Normal quality | 3.1 Uncommon | 3.9 | Rare | 4.75 Epic | 5.3 | Legendary | 6.92 | | Normal quality | 3.35 Uncommon | 4.3 | Rare | 5.3 Epic | 6 | Legendary | 8.18 | | Normal quality | 3.45 Uncommon | 4.5 | Rare | 5.6 Epic | 6.4 | Legendary | 9 | | Normal quality | 3.45 Uncommon | 4.5 | Rare | 5.6 Epic | 6.4 | Legendary | 9 | (3) | | Normal quality | 3.65 Uncommon | 4.45 | Rare | 5.20 Epic | 5.72 | Legendary | 7.07 | | Normal quality | 4.13 Uncommon | 5.2 | Rare | 6.33 Epic | 7.07 | Legendary | 9.23 | | Normal quality | 4.33 Uncommon | 5.6 | Rare | 6.87 Epic | 7.73 | Legendary | 10.43 | | Normal quality | 4.47 Uncommon | 5.73 | Rare | 7.07 Epic | 8 | Legendary | 10.92 | (4)
| Normal quality | 1.2
Uncommon | 1.58 | Rare | 2
Epic | 2.3 | Legendary | 3.33
| Normal quality | 1.2
Uncommon | 1.58 | Rare | 2
Epic | 2.3 | Legendary | 3.33
| Normal quality | 1.2
Uncommon | 1.58 | Rare | 2
Epic | 2.3 | Legendary | 3.33
| Normal quality | 1.2
Uncommon | 1.58 | Rare | 2
Epic | 2.3 | Legendary | 3.33
| Normal quality | 2.33
Uncommon | 3 | Rare | 3.87
Epic | 4.43 | Legendary | 6.3
| Normal quality | 2.33
Uncommon | 3 | Rare | 3.87
Epic | 4.43 | Legendary | 6.3
| Normal quality | 2.33
Uncommon | 3 | Rare | 3.87
Epic | 4.43 | Legendary | 6.3
| Normal quality | 2.33
Uncommon | 3 | Rare | 3.87
Epic | 4.43 | Legendary | 6.3
| Normal quality | 3.1
Uncommon | 3.9 | Rare | 4.75
Epic | 5.3 | Legendary | 6.92
| Normal quality | 3.35
Uncommon | 4.3 | Rare | 5.3
Epic | 6 | Legendary | 8.18
| Normal quality | 3.45
Uncommon | 4.5 | Rare | 5.6
Epic | 6.4 | Legendary | 9
| Normal quality | 3.45
Uncommon | 4.5 | Rare | 5.6
Epic | 6.4 | Legendary | 9
| Normal quality | 3.65
Uncommon | 4.45 | Rare | 5.20
Epic | 5.72 | Legendary | 7.07
| Normal quality | 4.13
Uncommon | 5.2 | Rare | 6.33
Epic | 7.07 | Legendary | 9.23
| Normal quality | 4.33
Uncommon | 5.6 | Rare | 6.87
Epic | 7.73 | Legendary | 10.43
| Normal quality | 4.47
Uncommon | 5.73 | Rare | 7.07
Epic | 8 | Legendary | 10.92
Fast inserter Fast inserter | | Normal quality | 2.5 Uncommon | 3.33 | Rare | 4.28 Epic | 5 | Legendary | 7.5 | | Normal quality | 2.5 Uncommon | 3.33 | Rare | 4.28 Epic | 5 | Legendary | 7.5 | | Normal quality | 2.5 Uncommon | 3.33 | Rare | 4.28 Epic | 5 | Legendary | 7.5 | | Normal quality | 2.5 Uncommon | 3.33 | Rare | 4.28 Epic | 5 | Legendary | 7.5 | (1) | | Normal quality | 4.8 Uncommon | 6.3 | Rare | 7.5 Epic | 7.5 | Legendary | 7.52 | | Normal quality | 4.8 Uncommon | 6.3 | Rare | 8 Epic | 9.23 | Legendary | 13.33 | | Normal quality | 4.8 Uncommon | 6.3 | Rare | 8 Epic | 9.23 | Legendary | 13.33 | | Normal quality | 4.8 Uncommon | 6.3 | Rare | 8 Epic | 9.23 | Legendary | 13.33 | (2) | | Normal quality | 5.62 Uncommon | 6.92 | Rare | 7.5 Epic | 7.5 | Legendary | 7.52 | | Normal quality | 6.42 Uncommon | 8.18 | Rare | 10 Epic | 11.25 | Legendary | 15 | | Normal quality | 6.9 Uncommon | 9 | Rare | 11.25 Epic | 12.85 | Legendary | 18 | | Normal quality | 6.9 Uncommon | 9 | Rare | 11.25 Epic | 12.85 | Legendary | 18 | (3) | | Normal quality | 6 Uncommon | 7.07 | Rare | 7.5 Epic | 7.52 | Legendary | 7.52 | | Normal quality | 7.5 Uncommon | 9.23 | Rare | 10.92 Epic | 12 | Legendary | 15 | | Normal quality | 8.27 Uncommon | 10.43 | Rare | 12.62 Epic | 14.13 | Legendary | 18.47 | | Normal quality | 8.58 Uncommon | 10.92 | Rare | 13.33 Epic | 15 | Legendary | 20 | (4)
| Normal quality | 2.5
Uncommon | 3.33 | Rare | 4.28
Epic | 5 | Legendary | 7.5
| Normal quality | 2.5
Uncommon | 3.33 | Rare | 4.28
Epic | 5 | Legendary | 7.5
| Normal quality | 2.5
Uncommon | 3.33 | Rare | 4.28
Epic | 5 | Legendary | 7.5
| Normal quality | 2.5
Uncommon | 3.33 | Rare | 4.28
Epic | 5 | Legendary | 7.5
| Normal quality | 4.8
Uncommon | 6.3 | Rare | 7.5
Epic | 7.5 | Legendary | 7.52
| Normal quality | 4.8
Uncommon | 6.3 | Rare | 8
Epic | 9.23 | Legendary | 13.33
| Normal quality | 4.8
Uncommon | 6.3 | Rare | 8
Epic | 9.23 | Legendary | 13.33
| Normal quality | 4.8
Uncommon | 6.3 | Rare | 8
Epic | 9.23 | Legendary | 13.33
| Normal quality | 5.62
Uncommon | 6.92 | Rare | 7.5
Epic | 7.5 | Legendary | 7.52
| Normal quality | 6.42
Uncommon | 8.18 | Rare | 10
Epic | 11.25 | Legendary | 15
| Normal quality | 6.9
Uncommon | 9 | Rare | 11.25
Epic | 12.85 | Legendary | 18
| Normal quality | 6.9
Uncommon | 9 | Rare | 11.25
Epic | 12.85 | Legendary | 18
| Normal quality | 6
Uncommon | 7.07 | Rare | 7.5
Epic | 7.52 | Legendary | 7.52
| Normal quality | 7.5
Uncommon | 9.23 | Rare | 10.92
Epic | 12 | Legendary | 15
| Normal quality | 8.27
Uncommon | 10.43 | Rare | 12.62
Epic | 14.13 | Legendary | 18.47
| Normal quality | 8.58
Uncommon | 10.92 | Rare | 13.33
Epic | 15 | Legendary | 20
Bulk inserter Bulk inserter | | Normal quality | 4.8 Uncommon | 6.3 | Rare | 7.5 Epic | 7.5 | Legendary | 7.52 | | Normal quality | 4.8 Uncommon | 6.3 | Rare | 8 Epic | 9.23 | Legendary | 13.33 | | Normal quality | 4.8 Uncommon | 6.3 | Rare | 8 Epic | 9.23 | Legendary | 13.33 | | Normal quality | 4.8 Uncommon | 6.3 | Rare | 8 Epic | 9.23 | Legendary | 13.33 | (2) | | Normal quality | 6 Uncommon | 7.07 | Rare | 7.5 Epic | 7.52 | Legendary | 7.52 | | Normal quality | 7.5 Uncommon | 9.23 | Rare | 10.92 Epic | 12 | Legendary | 15 | | Normal quality | 8.27 Uncommon | 10.43 | Rare | 12.62 Epic | 14.13 | Legendary | 18.47 | | Normal quality | 8.58 Uncommon | 10.92 | Rare | 13.33 Epic | 15 | Legendary | 20 | (4) | | Normal quality | 6.93 Uncommon | 7.35 | Rare | 7.5 Epic | 7.52 | Legendary | 7.52 | | Normal quality | 11.23 Uncommon | 12.4 | Rare | 13.33 Epic | 13.85 | Legendary | 15 | | Normal quality | 14.4 Uncommon | 16.38 | Rare | 18 Epic | 18.95 | Legendary | 21.18 | | Normal quality | 16.4 Uncommon | 18.97 | Rare | 21.2 Epic | 22.5 | Legendary | 25.72 | (12) | | Normal quality | 6.93 Uncommon | 7.35 | Rare | 7.5 Epic | 7.52 | Legendary | 7.52 | | Normal quality | 11.12 Uncommon | 12.4 | Rare | 13.33 Epic | 13.85 | Legendary | 15 | | Normal quality | 14.4 Uncommon | 16.38 | Rare | 18 Epic | 18.95 | Legendary | 21.18 | | Normal quality | 16.4 Uncommon | 18.97 | Rare | 21.2 Epic | 22.5 | Legendary | 25.72 | (12)
| Normal quality | 4.8
Uncommon | 6.3 | Rare | 7.5
Epic | 7.5 | Legendary | 7.52
| Normal quality | 4.8
Uncommon | 6.3 | Rare | 8
Epic | 9.23 | Legendary | 13.33
| Normal quality | 4.8
Uncommon | 6.3 | Rare | 8
Epic | 9.23 | Legendary | 13.33
| Normal quality | 4.8
Uncommon | 6.3 | Rare | 8
Epic | 9.23 | Legendary | 13.33
| Normal quality | 6
Uncommon | 7.07 | Rare | 7.5
Epic | 7.52 | Legendary | 7.52
| Normal quality | 7.5
Uncommon | 9.23 | Rare | 10.92
Epic | 12 | Legendary | 15
| Normal quality | 8.27
Uncommon | 10.43 | Rare | 12.62
Epic | 14.13 | Legendary | 18.47
| Normal quality | 8.58
Uncommon | 10.92 | Rare | 13.33
Epic | 15 | Legendary | 20
| Normal quality | 6.93
Uncommon | 7.35 | Rare | 7.5
Epic | 7.52 | Legendary | 7.52
| Normal quality | 11.23
Uncommon | 12.4 | Rare | 13.33
Epic | 13.85 | Legendary | 15
| Normal quality | 14.4
Uncommon | 16.38 | Rare | 18
Epic | 18.95 | Legendary | 21.18
| Normal quality | 16.4
Uncommon | 18.97 | Rare | 21.2
Epic | 22.5 | Legendary | 25.72
| Normal quality | 6.93
Uncommon | 7.35 | Rare | 7.5
Epic | 7.52 | Legendary | 7.52
| Normal quality | 11.12
Uncommon | 12.4 | Rare | 13.33
Epic | 13.85 | Legendary | 15
| Normal quality | 14.4
Uncommon | 16.38 | Rare | 18
Epic | 18.95 | Legendary | 21.18
| Normal quality | 16.4
Uncommon | 18.97 | Rare | 21.2
Epic | 22.5 | Legendary | 25.72
Stack inserter Stack inserter | | Normal quality | 11.27 Uncommon | 13.87 | Rare | 15 Epic | 15 | Legendary | 15.03 | | Normal quality | 12.87 Uncommon | 16.37 | Rare | 20 Epic | 22.5 | Legendary | 30 | | Normal quality | 13.8 Uncommon | 18 | Rare | 22.5 Epic | 25.7 | Legendary | 36 | | Normal quality | 13.8 Uncommon | 18 | Rare | 22.5 Epic | 25.7 | Legendary | 36 | (6) | | Normal quality | 12 Uncommon | 14.13 | Rare | 15 Epic | 15.03 | Legendary | 15.03 | | Normal quality | 15 Uncommon | 18.47 | Rare | 21.83 Epic | 24 | Legendary | 30 | | Normal quality | 16.53 Uncommon | 20.87 | Rare | 25.23 Epic | 28.27 | Legendary | 36.93 | | Normal quality | 17.17 Uncommon | 21.83 | Rare | 26.67 Epic | 30 | Legendary | 40 | (8) | | Normal quality | 13.33 Uncommon | 14.57 | Rare | 15 Epic | 15.03 | Legendary | 15.03 | | Normal quality | 20 Uncommon | 22.87 | Rare | 25.27 Epic | 26.67 | Legendary | 30 | | Normal quality | 24 Uncommon | 28.27 | Rare | 32 Epic | 34.3 | Legendary | 40 | | Normal quality | 26.67 Uncommon | 32 | Rare | 36.9 Epic | 40 | Legendary | 48 | (16) | | Normal quality | 24 Uncommon | 28.27 | Rare | 30 Epic | 30.07 | Legendary | 30.07 | | Normal quality | 30 Uncommon | 36.93 | Rare | 43.67 Epic | 48 | Legendary | 60 | | Normal quality | 33.07 Uncommon | 41.73 | Rare | 50.47 Epic | 56.53 | Legendary | 73.87 | | Normal quality | 34.33 Uncommon | 43.67 | Rare | 53.33 Epic | 60 | Legendary | 80 | (16)
| Normal quality | 11.27
Uncommon | 13.87 | Rare | 15
Epic | 15 | Legendary | 15.03
| Normal quality | 12.87
Uncommon | 16.37 | Rare | 20
Epic | 22.5 | Legendary | 30
| Normal quality | 13.8
Uncommon | 18 | Rare | 22.5
Epic | 25.7 | Legendary | 36
| Normal quality | 13.8
Uncommon | 18 | Rare | 22.5
Epic | 25.7 | Legendary | 36
| Normal quality | 12
Uncommon | 14.13 | Rare | 15
Epic | 15.03 | Legendary | 15.03
| Normal quality | 15
Uncommon | 18.47 | Rare | 21.83
Epic | 24 | Legendary | 30
| Normal quality | 16.53
Uncommon | 20.87 | Rare | 25.23
Epic | 28.27 | Legendary | 36.93
| Normal quality | 17.17
Uncommon | 21.83 | Rare | 26.67
Epic | 30 | Legendary | 40
| Normal quality | 13.33
Uncommon | 14.57 | Rare | 15
Epic | 15.03 | Legendary | 15.03
| Normal quality | 20
Uncommon | 22.87 | Rare | 25.27
Epic | 26.67 | Legendary | 30
| Normal quality | 24
Uncommon | 28.27 | Rare | 32
Epic | 34.3 | Legendary | 40
| Normal quality | 26.67
Uncommon | 32 | Rare | 36.9
Epic | 40 | Legendary | 48
| Normal quality | 24
Uncommon | 28.27 | Rare | 30
Epic | 30.07 | Legendary | 30.07
| Normal quality | 30
Uncommon | 36.93 | Rare | 43.67
Epic | 48 | Legendary | 60
| Normal quality | 33.07
Uncommon | 41.73 | Rare | 50.47
Epic | 56.53 | Legendary | 73.87
| Normal quality | 34.33
Uncommon | 43.67 | Rare | 53.33
Epic | 60 | Legendary | 80

### Chest to splitter

When an inserter drops items onto the side of a perpendicular splitter, it always is considered to do so on the input side, enabling the splitter to move half of the items to the other belt (assuming that the splitter filter/priority settings allow it to do so and that there is available space on both belts). This allows the inserter to drop its items more quickly. A bulk inserter with capacity bonus 7 can move 16.0 items/second instead of the usual 14.4 items/second.

- By inserting onto the side of a splitter, a fully-upgraded bulk inserter can fill 71% of an express belt lane instead of the usual 64%. (Gif from 1.1)

By inserting onto the side of a splitter, a fully-upgraded bulk inserter can fill 71% of an express belt lane instead of the usual 64%. (Gif from 1.1)

- In 1.1, three bulk inserters could saturate an express belt if one of them inserts onto a splitter. In 2.0, three bulk inserters can saturate an express belt if two of them insert onto splitters. (Gif from 1.1)

In 1.1, three bulk inserters could saturate an express belt if one of them inserts onto a splitter. In 2.0, three bulk inserters can saturate an express belt if two of them insert onto splitters. (Gif from 1.1)

### Belt to chest (perpendicular)

Note: The following is based on experimental data from 1.1.
Most of the 1.1 experimental data was gathered using the following circuit blueprint to measure the exact tick difference between inserter swings. A lot of the data on this page (specifically the belt to chest data) relies heavily on the conditions of the setup on which the measurements are done. If your setup differs from the ones tested on this page, you can use the following blueprint to do the measurements yourself.

  Copy blueprint string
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

When picking items from a belt, many more factors come into play besides belt fullness:

- How fast the items move (i.e. if they are queued up on the belt or move at belt speed).

- Whether the belt is perpendicular to the inserter or approaches it head on.

- Whether items are on the near or far lane of a perpendicular belt.

- Whether the belt turns or not, and whether the items are in the inner or outer side of the bend.

- If the belt is an underground entrance or exit. This shortens the time items are visible to the inserter for pickup.

- All sorts of intricate timing factors between the inserter and the items on the belt, since the game simulates the arm homing in on every item.

The test setup used below is with an inserter taking items from a perpendicular belt with items on the far lane only. The belt is fully compressed and timings are both for items that move at full speed and queued up as much as possible. Values are given for the stack sizes at three different capacity bonus levels.

Type | Items/second at capacity bonus level (stack size)
No capacity bonus | Capacity bonus 2 | Capacity bonus 7
Items at / belt speed | Items / queued / up |  | Items at / belt speed | Items / queued / up |  | Items at / belt speed | Items / queued / up
Transport belt | Fast transport belt | Express transport belt | Transport belt | Fast transport belt | Express transport belt | Transport belt | Fast transport belt | Express transport belt
Burner inserter Burner inserter | 0.60 | 0.65 | 0.50 | 0.64 | (1) | 1.11 | 1.20 | 1.13 | 1.26 | (2) | 1.61 | 1.61 | 1.65 | 1.71 / / 1.73 / / 1.86 * | (3)
Inserter Inserter | 0.94 | 0.94 | 0.94 | 0.88 | (1) | 1.67 | 1.67 | 1.50 | 1.74 | (2) | 2.50 | 2.25 | 2.33 | 2.37 / / 2.37 / / 2.54 * | (3)
Long-handed inserter Long-handed inserter | 1.18 | 1.18 | 1.25 | 1.20 | (1) | 2.20 | 2.31 | 2.40 | 2.40 | (2) | 3.21 | 3.21 | 3.46 | 3.40 | (3)
Fast inserter Fast inserter | 2.50 | 2.31 | 2.50 | 2.50 | (1) | 4.50 | 4.29 | 5.00 | 4.80 | (2) | 6.43 | 6.00 | 6.43 | 6.43 | (3)
Bulk inserter Bulk inserter | 4.50 | 4.29 | 5.00 | 4.80 | (2) | 7.50 | 7.50 | 8.00 | 7.50 / / 8.57 / / 8.28 * | (4) | 7.50 | 11.25 | 15.00 | 7.50 / / 13.09 / / 15.32 * | (12)

*) Throughput for basic/fast/express belt.

Since there are many more factors involved, these measurements exhibit a more complex pattern than chest-to-belt.

- Boldface cells show for which belt each inserter has the best throughput on each bonus level when items move at belt speed. Higher speed belts mean that inserters have to work harder to catch the fast moving items. The effect is most noticeable for slower inserters and smaller stack sizes.

- When items are queued up the belt type hardly matters, so there is only a single column for that. The exceptions are the stack inserters - for basic transport belts it's the belt that sets the limit for stack sizes above 4, and there is also a notable difference between fast and express belts.

### Belt to chest (facing inserter)

Note: Experimental data from 1.1

When picking up items from a belt facing the inserter, there are multiple small differences between different setups. The following throughput tests are performed with express transport belts and bulk inserters with the maximum capacity bonus.
Each setup in the following picture shows the amount of ticks per cycle of the inserter and the amount of items per second the inserter moves. These measurements are consistent in all orientations of the setup.

Inserter belt to chest throughput

### Insertion into lava/space

Space Age  Space Age expansion exclusive feature.

Inserters can dump items into space on space platforms Space Age  or into lava on Vulcanus Space Age , deleting the items entirely.

- When inserting into space, this is not as fast as inserting into a chest or similar container: one item is removed from the inserter's hand every tick. So a stack inserter holding 16 items requires 16 ticks to dump its contents into space. By contrast, when inserting into a container, the entire hand size is placed in the container in one tick.

- When inserting into lava, the entire stack is deleted in a single tick, much like when inserting in a container.

## Power usage

Disclaimer: Information below is only valid up to version 2.0.77. Due to small changes in inserter movement mechanics the data has been skewed slightly and this information is no longer completely accurate (most notably as it concerns the long inserter). Be mindful when applying the information.

Inserter power draw is determined by several factors.

Firstly like most machines, all of the inserters (with the exception of the burner) have drain. Drain is the energy cost of existence, and is expended constantly as long as the inserter exists on the power grid, regardless of activity or lack thereof.

Inserters also have two costs associated with movement. These costs are applied separately and cumulatively for rotational motion as well as extension/retraction.

Lastly, inserters exhibit a power spike when acquiring and dropping off an item. This can be referred to as "item spike" because it is typically observed directly after item interaction. This is because after receiving/delivering an item it will begin extending/retracting a distance of 0.2 units (distance sourced from source code). This power cost associated with linear movement is significantly more expensive than that of rotational movement, hence the sharp increase in power consumption.

Yellow Inserter Power Spikes Power Consumption graph of Yellow Inserter

Here we can see that for the duration of the lateral movement the power consumption is significantly higher.

Burner inserters, despite not using electricity, also have the same power consumption characteristics as the rest of the inserters (excluding drain). Upon accepting fuel they will replenish something resembling an internal battery, and draw from it in the same manner other inserters draw from the power grid, item spikes and all. Aside from their exclusion from drain, burner inserters function identically to other inserters.

### Energy costs

Inserter Testing Setup Inserter testing setup

It's important to note that due to rounding errors the game's values cannot be taken at face value when doing calculations, so a blend of theoretical and empirical methods must be used to ensure accuracy. More information can be viewed here at this forum topic.

The game calculates inserter power based on its hard coded power modifiers:

These values are derived from source code.

[table] Inserter power modifiers (kJ)
Burner | Yellow | Red | Blue | Green | Stack
50 | 5 | 5 | 7 | 20 | 40

The way the game uses these values is it takes the game's programmed speed in ticks (which can be found higher up on the page), and then uses that alongside these numbers to derive a wattage, using the following equation:

Speed × Power Modifier × Ticks per second

Applying the equation we can derive the following values:

[table] Cost of rotational movement in kW
Burner | Yellow | Red | Blue | Green | Stack
39 | 4.2 | 6 | 16.8 | 48 | 96

[table] Cost of linear movement in kW
Burner | Yellow | Red | Blue | Green | Stack
105 | 10.5 | 15 | 42 | 120 | 240

Taking these two values and adding them together, alongside drain, will give you your max power. It is critical to note that while the duration of consumption is affected by rounding errors in the game like the time per spin and so on, the actual wattage is unaffected by these rounding errors. Just because the inserter spins slightly faster than in the game's code doesn't mean it uses slightly more wattage, it still demands the same wattage.

Rotational power is used during the entire time the inserter is spinning, while the the extension cost is only used briefly during item interaction, causing item spike. By calculating the duration of both one can accurately calculate how many joules an inserter is using in any given situation. Just like with the rotational speeds, item spike duration is subject to rounding errors from the game. It can be calculated by taking the game's rated distance of 0.2 and dividing it by the inserter's rated speed, and then truncating the number. To save you some hassle here is a reference table:

[table] Tick duration of item spike
Burner | Yellow | Red | Blue | Green | Stack
5 | 5 | 4 | 1 | 1 | 1

Knowing these values, energy cost is easy to calculate, and is linear to inserter utilization. This means if your inserter is only running half the time, it will only use half the power, with the exception of drain which remains constant in all situations.

These values are isolated from drain. Values were theoretically derived and empirically confirmed for accuracy. More information

[table] Cost per transfer cycle in kJ
Burner | Yellow | Red | Blue | Green | Stack
66.9 | 6.65 | 7 | 8.12 | 23.2 | 46.4

### Inserter efficiency

The above data can be used to compare inserter efficiency directly. Remember that the transfer cycle cost remains the same regardless of how many items are moved. This means that the later inserters with their larger stack sizes can outperform other inserters despite their higher transfer cost, since they can achieve a lower cost per item. Here are some graphs of chest-to-chest data showing the efficiency of different inserters at differing stack sizes. Because the other inserters maintain a proportional relationship (as in an identical stack size) these graphs will primarily focus on highlighting the Green Inserter and new Stack Inserter. Dots have been marked at the turning point where they overtake the other inserters in consumption

- No capacity bonus

No capacity bonus

- Capacity bonus 2

Capacity bonus 2

- Capacity bonus 4

Capacity bonus 4

- Capacity bonus 5

Capacity bonus 5

- Capacity bonus 6

Capacity bonus 6

- Capacity bonus 7

Capacity bonus 7

Important to note is that the actual efficiency of the inserters is best measured in terms of kJ / item. Such a version of these graphs wasn't generated because it is almost a flat line. This is because for this kind of linear power consumption the kJ / item would just be the slope of the line, or in other words it would be kJ per transfer cycle / stack size.

Now for an important caveat. The above graphs are assuming unlimited input. That is to say the graphs assume that the inserter is always spinning at its maximum hand size. In situations that are input limited however, the inserter will not always do so. When the inserter completes its spin, the only time it waits for items is when there are none to take. As long as there is at least a single item, the inserter will transfer whatever is there immediately, regardless of the inefficiency of moving less than its maximum. Stack inserters are an exception to this as they actually do wait for a full hand before making the transfer, but no other inserter does. An example of an input limited situation would be the unloading of an assembler. Here are some graphs showing power usage in input limited situations:

- Capacity bonus 2, input minimum 1

Capacity bonus 2, input minimum 1

- Capacity bonus 2, input minimum 1

Capacity bonus 2, input minimum 1

- Capacity bonus 7, input minimum 1

Capacity bonus 7, input minimum 1

- Capacity bonus 7, input minimum 1

Capacity bonus 7, input minimum 1

Here is how the behavior works. The inserter will increase its spin speed to max power as a utilization function of its minimum input. In simpler terms, if the minimum input is 1, it will increase power consumption as though it had no capacity bonus. Once it reaches the maximum, it will maintain max power while gradually increasing the average hand size it's moving, thereby gradually increasing its efficiency. We can see this behavior in the kJ graph, where we get this swooping descent curve as it gains efficiency. We can see that with each subsequent inserter the average improves, and it will ultimately converge towards the same value as the previous set of graphs, that being kJ per transfer cycle / stack size. The graphs shared cover the most common use cases, but input minimums can very quite widely. For example the input minimum for crafting yellow belts would be 2, and in general for any recipe the input minimum would be the minimum craft quantity. When belt feeding, it's possible for inserters to experience inserter limiting as the belt approaches empty, or if using circuit limited sushi. Due to how many possible permutations of these graphs there are, sharing them all is simply not feasible. If you need a graph not displayed, you can generate one yourself using the code shared here

Because the burner inserter doesn't have drain, its efficiency can only truly be appreciated in extremely low throughput situations. Thus we use these dedicated graphs. Before one graph with no capacity bonus would have been sufficient because at low throughputs inserters don't wait and always default to as stack size of 1. The stack inserter changes this though, because stack inserters do in fact wait until they get a full hand before beginning their swing, meaning they always remain at optimal efficiency unlike the rest of the inserters. Though having generated the graphs it appears to be largely irrelevant, as the fundamental relationship never really changes from one extreme to the other.

- No capacity bonus

No capacity bonus

- Capacity bonus 7

Capacity bonus 7

Note: The burner graphs are mislabeled on the y-axis. They should read kJ, not kW.

### Belt differences

Up until now all data was regarding chest-to-chest use cases, due to their sterile and consistent nature. The introduction of belts creates special conditions that require consideration. Here is a power chart from the game for reference:

Yellow Inserter Belt-to-Belt Power Signature

The yellow inserter above is doing a belt-to-belt transfer, and it has a stack bonus.

The erratic section of the graph is the loading process. We can see the behavior is irregular as the inserter does not wait for the item, but rather fishes around for it. The exact behavior here is still being studied, and due to its dependence on stack size and belt speed it is very difficult to give any firm answers regarding how much power this actually uses as a quantifiable generalization. Likely a set of tables would need to be generated with every possible combination as a reference, but such data does not currently exist. The behavior should be consistent across belt speeds and stack sizes, so it can theoretically be gathered and collated into a reference table, though such data doesn't exist at this time.

Looking at the unloading section, we can see the inserter swings around normally, but then there is this dip that doesn't exist in the chest to chest behavior. This is the inserter waiting at the belt to drop off all its items. During this waiting, it uses no power aside from its drain. Once all the items are delivered, it resumes operation as normal. Different amounts of delay caused by different belt speeds and stack sizes can create variations in both our throughput and our total cost per transfer due to the additional drain. This can also be easily modeled into a table, though such a table is currently unavailable

If you are interested in volunteering to collect and share this data, you are encouraged to do so!

What this currently means in practice is that you should just use the chest-to-chest data. The overall relationship between the inserters doesn't change significantly and their efficiency hierarchy remains undisturbed, though the exact consumption in joules per item likely increases noticeably. This could be problematic for other cost estimates in your factory, but for choosing inserters its not an issue.

Important: The above efficiency graphs only apply when loading from a chest. When loading from a belt, until a more accurate dedicated data set is provided, it is advised to reference the initial no capacity bonus version of the graph for all decisions. With an inserter stack size of 1, the efficiency relationship between chests and belts is identical.

Regarding quality: Quality inserters receive a linear speed boost for each level of quality, with a corresponding power cost increase. What this means is that the quality level of an inserter has no impact on its energy efficiency.

## History

- 2.1.9:

- Space Age Inserters dropping items into lava drop the entire stack in one go instead of one per tick.

- 2.1.7:

- Inserters can be flipped to make blueprint flipping reliable.

- 2.0.7:

- Removed filter and stack filter inserter, instead all inserters can use filters now.

- Renamed old stack inserter to bulk inserter.

- Added new stack inserter that stacks items up to 4 high on belts.

- Increased extension and retraction speed. Burner inserters now reliably pick up items from fast transport belts and express transport belts.

- Increased the energy consumption of some inserters. (See their individual pages.)

## See also

- Electric system

- Belt transport system

- Inserter capacity bonus (research): Inserter moves more than an item per turn.

## Images
- images/gif_sheets/Inserter dropoff locations.jpg — Inserters place the item on the furthest lane. If a belt is in the same orientation as the inserter, the item will be placed on the right-hand lane, from the belt's perspective. In curves the inserter always places on the far side. [animation: contact sheet of frames]
- images/gif_sheets/Inserter pickup locations.jpg — If the belt is perpendicular to the inserter, inserters prefer taking items from the nearest lane. If the nearest lane is empty, the inserter will take from the far lane. If the belt is the same/opposite orientation of the inserter or a curve, the inserter prefers taking from the left lane, from the belt's perspective. If the left lane is empty it will take from the right lane. [animation: contact sheet of frames]
- images/gif_sheets/All inserter speeds.jpg — All inserter speeds [animation: contact sheet of frames]
- images/gif_sheets/Inserter to splitter comparison.jpg — By inserting onto the side of a splitter, a fully-upgraded bulk inserter can fill 71% of an express belt lane instead of the usual 64%. (Gif from 1.1) [animation: contact sheet of frames]
- images/gif_sheets/Inserter belt saturation.jpg — In 1.1, three bulk inserters could saturate an express belt if one of them inserts onto a splitter. In 2.0, three bulk inserters can saturate an express belt if two of them insert onto splitters. (Gif from 1.1) [animation: contact sheet of frames]
- images/Inserter belt to chest throughput.png — Inserter belt to chest throughput
- images/Yellow Inserter Power Spikes.png — Yellow Inserter Power Spikes
- images/Inserter Testing Setup.jpg — Inserter Testing Setup
- images/Inserter Efficiency Graph (No Capacity Bonus).png — No capacity bonus
- images/Inserter Efficiency Graph (Capacity Bonus 2).png — Capacity bonus 2
- images/Inserter Efficiency Graph (Capacity Bonus 4).png — Capacity bonus 4
- images/Inserter Efficiency Graph (Capacity Bonus 5) .png — Capacity bonus 5
- images/Inserter Efficiency Graph (Capacity Bonus 6) (Zoomed).png — Capacity bonus 6
- images/Inserter Efficiency Graph (Capacity Bonus 7).png — Capacity bonus 7
- images/Inserter Efficiency Graph (Capacity Bonus 2, Input Minimum 1).png — Capacity bonus 2, input minimum 1
- images/Inserter Efficiency Graph (Capacity Bonus 2, Input Minimum 1, kJ).png — Capacity bonus 2, input minimum 1
- images/Inserter Efficiency Graph (Capacity Bonus 7, Input Minimum 1).png — Capacity bonus 7, input minimum 1
- images/Inserter Efficiency Graph (Capacity Bonus 7, Input Minimum 1, kJ).png — Capacity bonus 7, input minimum 1
- images/Burner Efficiency Graph (No Capacity Bonus).png — No capacity bonus
- images/Burner Efficiency Graph (Capacity Bonus 7).png — Capacity bonus 7
- images/Yellow Inserter Belt-to-Belt Power Signature.png — Yellow Inserter Belt-to-Belt Power Signature
