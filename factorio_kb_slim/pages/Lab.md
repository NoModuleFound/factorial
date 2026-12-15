---
title: Lab
url: https://wiki.factorio.com/Lab
categories: English page, Production, Producers
---

| Lab

Lab entity anim

- Base game
- Space Age mod

Recipe
Time 2 + Electronic circuit 10 + Iron gear wheel 10 + Transport belt 4 → Lab 1
Total raw
Time 21.5 + Copper plate 15 + Iron plate 36
Map color
Health | | Normal quality | 150 Uncommon | 195 | Rare | 240 Epic | 285 | Legendary | 375
| Normal quality | 150
Uncommon | 195 | Rare | 240
Epic | 285 | Legendary | 375
Stack size | 10
Space Age Rocket capacity | 10
Dimensions | 3×3
Energy consumption | 60 kW (electric)
Research speed | | Normal quality | 1 Uncommon | 1.3 | Rare | 1.6 Epic | 1.9 | Legendary | 2.5
| Normal quality | 1
Uncommon | 1.3 | Rare | 1.6
Epic | 1.9 | Legendary | 2.5
Mining time | 0.2
Module slots | 2 slots
Prototype type | lab
Internal name | lab
Required technologies
Electronics (research)
Boosting technologies
Lab research speed (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Recipe
Time 2 + Electronic circuit 10 + Iron gear wheel 10 + Transport belt 4 → Lab 1
Total raw
Time 21.5 + Copper plate 15 + Iron plate 36
Map color
Health | | Normal quality | 150 Uncommon | 195 | Rare | 240 Epic | 285 | Legendary | 375
| Normal quality | 150
Uncommon | 195 | Rare | 240
Epic | 285 | Legendary | 375
Stack size | 10
Space Age Rocket capacity | 10
Dimensions | 3×3
Energy consumption | 60 kW (electric)
Research speed | | Normal quality | 1 Uncommon | 1.3 | Rare | 1.6 Epic | 1.9 | Legendary | 2.5
| Normal quality | 1
Uncommon | 1.3 | Rare | 1.6
Epic | 1.9 | Legendary | 2.5
Mining time | 0.2
Module slots | 2 slots
Prototype type | lab
Internal name | lab
Required technologies
Electronics (research)
Boosting technologies
Lab research speed (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting
Ingredient of
Biolab

Object description

Simplescience Science packs put into the front lab will be passed to labs behind it.

Labs are buildings that perform research for technologies by consuming science packs. Use of a lab is required to progress in Factorio.

When productivity modules are used in labs, the productivity bonus is directly calculated and applied each tick so the productivity bar is simply cosmetic. This means that it does not matter that the productivity bar resets when the research is changed, no productivity bonus is lost. [1]

The player can only research one technology at a time, but can use multiple labs for faster results. The speed bonus of labs when lab research speed is researched and modules are present can be calculated using this formula: research_bonus × module_bonus = speed_bonus; the percentage bonuses have to be converted to decimals (e.g. +140% = 2.4) before the formula is used.

Inserters can insert and remove science packs from labs. This allows chaining multiple labs together with inserters, each inserter taking science packs, as needed, from one lab and placing it into the next.

## Production requirements

Calculating the number of science packs needed per second is straightforward:

- ERS=(1+B[r]100)×(1+M[r]100)×BLS

- ACT=T[r]ERS

- PPS=NACT

Where:

- ERS is "effective lab research speed"

- B[r] is the speed bonus from the Lab research speed (research), in percent

- M[r] is the sum of all module speed effects (speed modules - positive; productivity modules - negative), in percent

- BLS is the base lab speed, which is adjusted by the quality Space Age of the lab

- ACT is "adjusted cycle time"

- T[r] is the research cycle time as displayed in the research screen

- PPS is "packs per second"

- N is the number of labs available.

Note: while the biolab Space Age  has twice the speed of a regular lab, it also consumes packs half as fast. As such, the consumption rate of a biolab is the same as the consumption rate of an equal quality regular lab.

Thus, with 10 base quality standard labs, researching Nuclear Power (30 second cycle time) with Lab Research Speed 4 (140% bonus) and no module effects, the calculation is:

- ERS=1+140100=2.4

- ACT=302.4=12.5s

- PPS=1012.5=0.8

This means 0.8 science packs per second, of each type, would need to be produced to continuously supply the labs.

### Equation simplification

Assuming all labs have the same B[r] and BLS), the above calculations can be combined into one equation:

- PPS=NT[r]×(1+B[r]100)×(1+M[r]100)×BLS

Thus for the numerical example:

- PPS=10×(1+140100)×130=1030×(1+1.4)=13×2.4=2.43=0.8 packs per second

If trying to find the amount of labs needed to consume a given amount of packs per second, use the following rearrangement:

- N=PPS*T[r](1+B[r]100)×(1+M[r]100)×BLS

## History

- 2.1.7:

- Labs can be connected to the circuit network, read contents, read current research cost, read technology level and set current research based on conditions.

- 0.15.12:

- Lab speed info in the description contains the researched speed bonus as well.

- 0.12.6:

- The research speed of a lab is now not dependent on its electricity consumption, and can be scripted.

- 0.12.0:

- Lab research is now continuous; Science packs now have progress bars.

- 0.9.2:

- Labs are now named after early access backers when built from blueprints.

- 0.7.2:

- Changed the recipe of Lab to require 4 transport belts, down from 5.

- 0.7.0:

- Added support for modules to labs.

- 0.6.0:

- New graphics.

- Labs are dedicated to backers (displayed in entity info).

- 0.2.7:

- Contents of the Lab is now shown in the entity info.

- 0.1.0:

- Introduced

## See also

- Electric system

- Crafting

## Images
- images/gif_sheets/Lab entity anim.jpg — Lab entity anim [animation: contact sheet of frames]
- images/Time.png — Time
- images/Simplescience.png — Simplescience
