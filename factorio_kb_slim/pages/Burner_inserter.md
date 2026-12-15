---
title: Burner inserter
url: https://wiki.factorio.com/Burner_inserter
categories: English page, Logistics, Inserters
---

| Burner inserter

Burner inserter entity anim

Recipe
Time 0.5 + Iron gear wheel 1 + Iron plate 1 → Burner inserter 1
Total raw
Time 1 + Iron plate 3
Map color
Health | | Normal quality | 100 Uncommon | 130 | Rare | 160 Epic | 190 | Legendary | 250
| Normal quality | 100
Uncommon | 130 | Rare | 160
Epic | 190 | Legendary | 250
Resistances | Fire: 0/90%
Stack size | 50
Space Age Rocket capacity | 50
Dimensions | 1×1
Energy consumption | | Normal quality | 144 Uncommon | 187 | Rare | 230 Epic | 274 | Legendary | 360 kW (burner)
| Normal quality | 144
Uncommon | 187 | Rare | 230
Epic | 274 | Legendary | 360
Rotation speed | | Normal quality | 281°/s Uncommon | 365°/s | Rare | 449°/s Epic | 534°/s | Legendary | 702°/s
| Normal quality | 281°/s
Uncommon | 365°/s | Rare | 449°/s
Epic | 534°/s | Legendary | 702°/s
Mining time | 0.1
Prototype type | inserter
Internal name | burner-inserter
Boosting technologies
Inserter capacity bonus (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting
Valid fuel
Wood Coal Solid fuel Rocket fuel Nuclear fuel

Object description

The burner inserter is the most basic and slowest type of inserters. It is powered by burning fuel, compared to the more advanced inserters which are powered by electricity. It will add fuel to its own supply if it picks any up, which makes it useful for filling boilers with coal. This has the advantage that it will continue working even if the power fails, as opposed to electrically-powered inserters which will be unable to function. It consumes no fuel while idle, though it consumes vastly more energy than most other inserters when active.

Even though it doesn't use electricity, a burner inserter can be connected to and controlled by the logistic and the circuit network.

Burner inserters, like all inserters, do not directly produce any pollution in their operation. However, burner inserters can still indirectly contribute to pollution by consuming fuel, which costs pollution to gather.

## Fuel consumption

Unlike other inserters, burner inserters use fuel instead of drawing from the power grid and consume no power while idle. However, their other power characteristics are identical to the rest of the inserters, which means that they do not continuously consume the maximum amount of power when working. Burner inserters spawn with an internal energy buffer of 500 kJ, represented as 25% the value of a piece of wood fuel (which is 2MJ).

Burner inserters consume around 69.4 kJ per item transfer. That means the inserter can spin just below ~29 times from a single piece of wood (2 MJ). That makes ~58 for coal, and ~173 for solid fuel. With a maximum speed of ~0.79 per second, or inversely ~1.27 seconds per spin, it can run full speed for ~218 seconds before needing refueling using solid fuel.

Burners also have a behavior known as "leeching" where they will pull fuel from their input and commandeer it for their own use. This leeching behavior is not exactly quantified, but it is triggered whenever the internal fuel inventory reaches zero, and performing the action also consumes fuel since motion is never free. If the fuel source is very low in energy, the energy needed to reach for fuel and place the fuel inside itself may exceed the energy gained from that motion, dooming the inserter to run out of energy.

Burner inserters cannot leech fuel from buildings that use fuel. Therefore, if a burner inserter is used to output from a stone or steel furnace, it will need some other way to get fuel.

## History

- 2.1.7:

- Inserters can be flipped to make blueprint flipping reliable.

- 2.0.7:

- All inserters now have filter option.

- Energy consumption increased from 94.2 kW to 144 kW.

- Burner inserters now reliably pick up items off of fast transport belts and express transport belts.

- 0.13.2:

- Inserters connected to the circuit network now have the option to only read hand contents.

- 0.13.0:

- Inserters can now send the item held in hand to the circuit network.

- Inserters are able to squeeze things slightly better to belts.

- All types of inserters can be controlled by the circuit and logistic network, once the respective network is researched.

- 0.12.16:

- Improved burner inserter's fuel searching logic; it will now search both transport belt lines for fuel

- 0.12.11:

- Burner inserter now grabs fuel for itself even if the target doesn't need it

- 0.12.2:

- Inserters will never take more than the max stack size of an item.

- Inserters and logistic robots no longer extract from enemy chests

- Inserters now correctly pick up items from splitters

- 0.12.1:

- Burner inserters start with enough energy to pick up 1 item and fuel themselves.

- 0.12.0:

- Inserters can now extract from roboports and beacons.

- Inserters now take items from right behind them, not from the center of the pickup target entity.

- 0.10.0:

- New icon

- New sounds

- 0.9.2:

- Inserters can have arbitrary pickup and insert positions.

- 0.9.0:

- Inserter code optimisation, inserters that have nothing to do will sleep.

- 0.8.0:

- Improved inserter's ability to pull from train wagons.

- 0.7.1:

- Fast inserter now has the same speed as the smart inserter.

- 0.5.0:

- Inserter can now pick up up to 5 items when researched.

- 0.4.0:

- Smaller inserter bounding box

- 0.3.0:

- New Inserter graphics

- 0.2.1:

- The item in the hand of the inserter is returned to the player when mined.

- 0.2.0:

- Show direction of inserter

- 0.1.0:

- Introduced

## See also

- Inserters

## Images
- images/gif_sheets/Burner inserter entity anim.jpg — Burner inserter entity anim [animation: contact sheet of frames]
- images/Time.png — Time
