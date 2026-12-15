---
title: Crusher
url: https://wiki.factorio.com/Crusher
categories: English page, Space Age, Space
---

| Crusher

Crusher entity anim

Recipe
Time 10 + Electric engine unit 10 + Low density structure 20 + Steel plate 10 → Crusher 1
Total raw
Time 310 + Copper plate 400 + Electric engine unit 10 + Plastic bar 100 + Steel plate 50
Map color
Health | | Normal quality | 350 Uncommon | 455 | Rare | 560 Epic | 665 | Legendary | 875
| Normal quality | 350
Uncommon | 455 | Rare | 560
Epic | 665 | Legendary | 875
Resistances | Fire: 0/80%
Stack size | 10
Space Age Rocket capacity | 10
Dimensions | 2×3
Energy consumption | 540 kW (electric)
Drain | 18 kW (electric)
Crafting speed | | Normal quality | 1 Uncommon | 1.3 | Rare | 1.6 Epic | 1.9 | Legendary | 2.5
| Normal quality | 1
Uncommon | 1.3 | Rare | 1.6
Epic | 1.9 | Legendary | 2.5
Mining time | 0.2
Space Age Buildable only on | Space platform
Module slots | 2 slots
Prototype type | assembling-machine
Internal name | crusher
Required technologies
Space platform (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

Space Age  Space Age expansion exclusive feature.

The crusher is a building for the space platform that crushes small asteroid chunks into usable resources. To collect the asteroid chunks, they must first be grabbed by an asteroid collector. There are three types of recipes that can be performed by the crusher:

- Basic crushing: These recipes break the chunk into a significant volume of one usable resource, with a small a chance of also reproducing the chunk it consumed. You have to design your crushing setups to deal with the chunk byproduct without clogging up the system.

- Advanced crushing: These recipes break the chunk into two useful resources, though at a lower volume of output than the standard crushing recipes. It can still regenerate the chunk, but it has a much lower chance to do so.

- Reprocessing: These recipes attempt to transform the chunk into a different kind of chunk. The original type is usually reproduced, with a smaller chance of producing a different kind of chunk or nothing at all. They do not accept productivity modules or quality modules, unlike crushing recipes.

## Recipes

Process | Input | Output | Required technology
Metallic asteroid crushing Metallic asteroid crushing | Time 2 + Metallic asteroid chunk 1 | Iron ore 20 + Metallic asteroid chunk 0.3 | Space platform (research)
Carbonic asteroid crushing Carbonic asteroid crushing | Time 2 + Carbonic asteroid chunk 1 | Carbon 10 + Carbonic asteroid chunk 0.3 | Space platform (research)
Oxide asteroid crushing Oxide asteroid crushing | Time 2 + Oxide asteroid chunk 1 | Ice 5 + Oxide asteroid chunk 0.3 | Space platform (research)
Metallic asteroid reprocessing Metallic asteroid reprocessing | Time 2 + Metallic asteroid chunk 1 | Metallic asteroid chunk 0.4 + Carbonic asteroid chunk 0.2 + Oxide asteroid chunk 0.2 | Asteroid reprocessing (research)
Carbonic asteroid reprocessing Carbonic asteroid reprocessing | Time 2 + Carbonic asteroid chunk 1 | Carbonic asteroid chunk 0.4 + Metallic asteroid chunk 0.2 + Oxide asteroid chunk 0.2 | Asteroid reprocessing (research)
Oxide asteroid reprocessing Oxide asteroid reprocessing | Time 1 + Oxide asteroid chunk 1 | Oxide asteroid chunk 0.4 + Metallic asteroid chunk 0.2 + Carbonic asteroid chunk 0.2 | Asteroid reprocessing (research)
Advanced metallic asteroid crushing Advanced metallic asteroid crushing | Time 5 + Metallic asteroid chunk 1 | Iron ore 10 + Copper ore 4 + Metallic asteroid chunk 0.1 | Advanced asteroid processing (research)
Advanced carbonic asteroid crushing Advanced carbonic asteroid crushing | Time 5 + Carbonic asteroid chunk 1 | Carbon 5 + Sulfur 2 + Carbonic asteroid chunk 0.1 | Advanced asteroid processing (research)
Advanced oxide asteroid crushing Advanced oxide asteroid crushing | Time 5 + Oxide asteroid chunk 1 | Ice 3 + Calcite 2 + Oxide asteroid chunk 0.1 | Advanced asteroid processing (research)

## Circuit networks

Connecting a crusher to a circuit network allows setting its recipe automatically. Accepted signals include specific recipes and item signals for the outputs of any supported recipe; signals that correspond to unresearched recipes are ignored.

The recipe will be selected based on the following rules (in order):

- Signal type: Signals that specifically set a recipe > signals for items produced by recipes

- Recipe type: Crushing > reprocessing > advanced crushing

- Asteroid type: Metallic > carbonic > oxide

- Default item order

- Quality: Lowest > highest

## Quality

Since factorio 2.1 quality modules are disallowed to be applied to crushers with asteroid reprocessing recipes. The following calculations are only applicable to factorio 2.0.

The three asteroid reprocessing recipes are a great way to get high quality items since they have a return rate of 80 % as opposed to the 25 % of a recycler. The setup simply requires all asteroids being reprocessed until they are legendary. Afterwards a whole range of products can be crafted out of them. For the ratio of crushers consider the following:

- The chosen space route is irrelevant in the grand scheme. Since all asteroid chunks are reprocessed multiple times, their ratio balances out quickly.

- Within each quality level half as many crushers recycling oxide asteroid chunks than recycling carbonic and metallic asteroid chunks are required, since the former recipe is twice as fast than the other two.

- With better quality modules the number of crushers needed for reprocessing higher quality asteroid chunks increases. The two extreme cases as a guideline:

  - With two normal quality modules in each crusher the optimal ratios are as follows:

- 100 crushers reprocessing normal chunks

- 6,67 crushers reprocessing uncommon chunks

- 1,11 crushers reprocessing rare chunks

- 0,19 crushers reprocessing epic chunks

- Resulting in 0,00741 legendary items per cycle of all rushers above.

- With two legendary quality module 3s in each crusher the optimal ratios are as follows:

- 100 crushers reprocessing normal chunks

- 29,84 crushers reprocessing uncommon chunks

- 11,89 crushers reprocessing rare chunks

- 4,47 crushers reprocessing epic chunks

- Resulting in 0,62727 legendary items per cycle of all rushers above.

The ratios can be calculated with the following formula:

Cq=(0.9Cq−1+0.09Cq−2+0.009Cq−3)⋅QQ+1−0.80.8

The number of legendary items produced every cycle can be calculated with the following formula:

I4=(C3+0.1C2+0.01C2+0.001C0)⋅0.8Q

The variables are named as follows:

  - C Number of crushers.

- q Quality level (normal: q=0, uncommon: q=1, rare: q=2, epic: q=3, legendary: q=4). When q−n<0 that term has to be omitted. For example in order to calculate the number of machines reprocessing uncommon (q=1) asteroids only the first term is needed, since there is only one tier below.

- Q Combined quality value of the modules inside the crushers.

- I Number of items.

Explanation of the formula:

First we consider how many items of any given quality a number C0 of crushers with a combined quality value Q outputs per cycle. The crushers outputs every cycle 0.8 items. It doesn't matter how many items are returned in normal quality since we are not interested in a specific consumption rate of normal items. The number of uncommon items per C0 cycles is I1,0=0.9C0⋅0.8Q, rare is I2,0=0.09C0⋅0.8Q, epic is I3,0=0.009C0⋅0.8Q and legendary ist I4,0=0.001C0⋅0.8Q.

We therefore need I1,0 crushers that reprocess uncommon items just to keep up with the uncommon items from the crushers reprocessing normal items. However most of the times these crushers reproduce uncommon items, which have to be dealt with as well. After cycling I1,0 once, additional I1,0⋅0.8⋅(1−Q) uncommon items appear. After cycling these (I1,0⋅0.8⋅(1−Q))⋅0.8⋅(1−Q) additional uncommon items appear and so on. The number of crushers needed to reprocess uncommon items can therefore be written as the following infinite sum:

C1=I1,0⋅∑k=0∞(0.8⋅(1−Q))k=0.9C0⋅0.8Q⋅∑k=0∞(0.8⋅(1−Q))k

Since 0.8⋅(1−Q)<1 the infinite sum converges and we get the following result:

C1=0.9C0⋅0.8Q⋅11−(0.8⋅(1−Q))=0.9C0⋅0.8Q0.8Q−0.8+1=0.9C0⋅QQ+1−0.80.8

This can then be expanded and generalized for reprocessing rare and epic items:

Cq=(0.9Cq−1+0.09Cq−2+0.009Cq−3)⋅QQ+1−0.80.8

Finally for the number of legendary items produced each cycle we add their production rates of all quality reprocessing processes together:

I4=I4,3+I4,2+I4,1+I4,0=C3⋅0.8Q+0.1C2⋅0.8Q+0.01C2⋅0.8Q+0.001C0⋅0.8Q=(C3+0.1C2+0.01C2+0.001C0)⋅0.8Q

## History

- 2.1.7:

- Disallow quality modules to be applied to crushers with asteroid reprocessing recipes.

- 2.0.7:

- Introduced in Space Age Space Age expansion.

## Images
- images/gif_sheets/Crusher entity anim.jpg — Crusher entity anim [animation: contact sheet of frames]
- images/Time.png — Time
