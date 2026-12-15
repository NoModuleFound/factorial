---
title: Scrap
url: https://wiki.factorio.com/Scrap
categories: English page, Space Age, Intermediate products, Resources
---

| Scrap

Scrap entity

Map color
Stack size | 50
Space Age Rocket capacity | 500 (10 stacks)
Mining time | 0.5
Prototype type | resource
Internal name | scrap
Space Age Recycling recipe
Time 0.2 + Scrap 1 → Iron gear wheel 0.2 + Solid fuel 0.07 + Concrete 0.06 + Ice 0.05 + Steel plate 0.04 + Battery 0.04 + Stone 0.04 + Advanced circuit 0.03 + Copper cable 0.03 + Processing unit 0.02 + Low density structure 0.01 + Holmium ore 0.01

Object description

Space Age  Space Age expansion exclusive feature.

Scrap is a resource found on Fulgora Space Age . It needs to be recycled by hand or in the recycler Space Age  to get usable products.

When traveling further from the drop location the scrap piles will not get more dense with ore. The most dense scrap piles are found under the Fulgoran vault ruins.

## Scrap Recycling

The scrap recycling recipe takes 0.2 seconds per scrap at crafting speed 1.

The yield from scrap recycling can be increased via Scrap recycling productivity (research).

Recycling a full belt of scrap will (on average) produce a belt that is 60% full, because the percentages of the scrap recycling recipe only add up to 60%.

[table] Scrap recycling
Item | Output per scrap | Percentage of / total output
Iron gear wheel Iron gear wheel | 20% | 33.3%
Solid fuel Solid fuel | 7% | 11.7%
Concrete Concrete | 6% | 10%
Ice Ice | 5% | 8.3%
Stone Stone | 4% | 6.7%
Steel plate Steel plate | 4% | 6.7%
Battery Battery | 4% | 6.7%
Copper cable Copper cable | 3% | 5%
Advanced circuit Advanced circuit | 3% | 5%
Processing unit Processing unit | 2% | 3.3%
Low density structure Low density structure | 1% | 1.7%
Holmium ore Holmium ore | 1% | 1.7%
Total | 60% | 100%

At most one item will be produced per craft; each outcome is mutually exclusive.

Further recycling of these products allows the player to also obtain the following resources out of scrap:

[table] Resource
Item | Recycled from
Iron plate Iron plate | Iron gear wheel Iron gear wheel, Battery Battery, Electronic circuit Electronic circuit
Copper plate Copper plate | Low density structure Low density structure, Copper cable Copper cable, Battery Battery
Plastic bar Plastic bar | Low density structure Low density structure, Advanced circuit Advanced circuit
Electronic circuit Electronic circuit | Processing unit Processing unit, Advanced circuit Advanced circuit
Stone brick Stone brick | Concrete Concrete
Iron ore Iron ore | Concrete Concrete

Recycling cannot undo chemistry, which means that it is not possible to obtain crude/light/heavy oil, petroleum, lubricant, coal or sulfur from scrap.

## Scrap Recycling Equilibrium

A natural and inherent equilibrium for scrap recycling forms when one continuously and recursively recycles scrap and resulting outputs in a loop. Which is to say when the following are all merged together (e.g. via a sushi belt, belt bus, logistic robot swarm, or mass recycler):

- The primary output of scrap recycling

- The secondary output of recycled primary output

- The tertiary output of recycled secondary output

- etc.

One obtains a stable distribution of the 18 products listed above. This section contains useful properties of this equilibrium.

The motivation of this section is that one is often interested in other equilibria which are closely related to this one. For example one might implement the above but remove holmium, stone, and batteries in a 1:4:4 ratio for electromagnetic science. Nonetheless the volume of remaining product must still be processed and this section provides information useful to that effect.

### Volume of Equilibrium Products

If one is producing 1 full belt of primary output (directly from scrap recycling) then the combined volume of secondary, tertiary, quartenary, etc. outputs is 1.142 belts. The breakdown is shown in the table below, along with the source of each material.

[table] Volume of Equilibrium Products (Belts)
Item | Primary Output / (Belts) | Secondary+ Outputs / (Belts) | Sources
Iron gear wheel Iron gear wheel | 0.33 | 0 | Scrap Scrap
Solid fuel Solid fuel | 0.117 | 0.039 | Scrap Scrap Solid fuel Solid fuel
Concrete Concrete | 0.100 | 0 | Scrap Scrap
Ice Ice | 0.083 | 0.027 | Scrap Scrap Ice Ice
Stone Stone | 0.067 | 0.022 | Scrap Scrap Stone Stone
Steel plate Steel plate | 0.067 | 0.033 | Scrap Scrap Steel plate Steel plate, Low density structure Low density structure
Battery Battery | 0.067 | 0 | Scrap Scrap
Copper cable Copper cable | 0.050 | 0.217 | Scrap Scrap Advanced circuit Advanced circuit, Electronic circuit Electronic circuit
Advanced circuit Advanced circuit | 0.050 | 0.017 | Scrap Scrap Processing unit Processing unit
Processing unit Processing unit | 0.033 | 0 | Scrap Scrap
Low density structure Low density structure | 0.017 | 0 | Scrap Scrap
Holmium ore Holmium ore | 0.017 | 0.006 | Scrap Scrap Holmium ore Holmium ore
Electronic circuit Electronic circuit | 0 | 0.200 | Advanced circuit Advanced circuit, Processing unit Processing unit
Iron plate Iron plate | 0 | 0.311 | Iron gear wheel Iron gear wheel, Electronic circuit Electronic circuit, Battery Battery, Iron plate Iron plate
Copper plate Copper plate | 0 | 0.178 | Copper cable Copper cable, Low density structure Low density structure, Battery Battery, Copper plate Copper plate
Plastic bar Plastic bar | 0 | 0.0722 | Low density structure Low density structure, Advanced circuit Advanced circuit, Plastic bar Plastic bar
Stone brick Stone brick | 0 | 0.017 | Concrete Concrete
Iron ore Iron ore | 0 | 0.003 | Concrete Concrete
Total | 1 Belt | 1.142 Belts

This baseline can be used to quickly estimate nearby equilibria where one removes products before combining with secondary+ product. For example removing all Solid Fuel will eliminate 0.156 belts worth, bringing the total to just under 2 belts.

Note that not all scrap outputs are uniquely obtained from scrap and some products recycle into themselves. This is relevant for some logistic setups.

### Equilibrium Distribution

The distribution of items at equilibrium is relevant to organizing some recycling setups. The table below shows the distribution of items in the equilibrium as well as the percent of recycler time spent on those items in equilibrium. This assumes all recyclers are equal in terms of quality and modules.

[table] Item Distribution and Recycler-Time Breakdown
Item | Percentage of / Equilibrium Items | Percentage of / base Recycler-time
Iron gear wheel Iron gear wheel | 15.6% | 2.7%
Solid fuel Solid fuel | 7.3% | 2.5%
Concrete Concrete | 4.7% | 16.1%
Ice Ice | 5.2% | 0.9%
Stone Stone | 4.2% | 0.7%
Steel plate Steel plate | 4.7% | 25.8%
Battery Battery | 3.1% | 4.3%
Copper cable Copper cable | 12.5% | 2.2%
Advanced circuit Advanced circuit | 3.1% | 6.4%
Processing unit Processing unit | 1.6% | 5.4%
Low density structure Low density structure | 0.8% | 4.0%
Holmium ore Holmium ore | 1.0% | 0.2%
Electronic circuit Electronic circuit | 9.3% | 1.6%
Iron plate Iron plate | 14.5% | 16.0%
Copper plate Copper plate | 8.3% | 9.2%
Plastic bar Plastic bar | 3.4% | 1.2%
Stone brick Stone brick | 0.8% | 0.9%
Iron ore Iron ore | 0.16% | 0.03%
Total | 100% | 100%

For context, recycling 10 items per second from this distribution will require ~3.7 common-tier recyclers to process (in expectation). This expectation will change in proportion with changes in recycle-time percentage. For example, separating concrete, iron, and steel removes ~58% of recycling time so recycling 10 items per second from the remaining 15 item collection will require 3.7 x 0.42 = ~1.6 recyclers.

## History

- 2.0.7:

- Introduced in Space Age Space Age expansion.

## See also

- Fulgora Space Age

- Recycler Space Age

- Tutorial:Scrap recycling strategies Space Age

## Images
- images/Scrap entity.png — Scrap entity
- images/Time.png — Time
