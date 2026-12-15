---
title: Recycler
url: https://wiki.factorio.com/Recycler
categories: English page, Space Age, Production, Furnaces
---

| Recycler

Recycler entity anim

Recipe
Time 3 + Concrete 20 + Iron gear wheel 40 + Processing unit 6 + Steel plate 20 → Recycler 1
Total raw
Time 23 + Concrete 20 + Iron plate 80 + Processing unit 6 + Steel plate 20
Map color
Health | | Normal quality | 300 Uncommon | 390 | Rare | 480 Epic | 570 | Legendary | 750
| Normal quality | 300
Uncommon | 390 | Rare | 480
Epic | 570 | Legendary | 750
Resistances | Fire: 0/80%
Stack size | 20
Space Age Rocket capacity | 10
Dimensions | 4×2
Energy consumption | 186 kW (electric)
Drain | 6.0 kW (electric)
Crafting speed | | Normal quality | 0.5 Uncommon | 0.65 | Rare | 0.8 Epic | 0.95 | Legendary | 1.25
| Normal quality | 0.5
Uncommon | 0.65 | Rare | 0.8
Epic | 0.95 | Legendary | 1.25
Mining time | 0.2
Pollution | 2/m
Space Age Crafted only on | Fulgora
Module slots | 4 slots
Prototype type | furnace
Internal name | recycler
Required technologies
Recycling (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

Space Age  Space Age expansion exclusive feature.

The recycler is a building that can convert most items into the ingredients used in their recipes, at the cost of losing 75% of said ingredients. In other words, it performs a lossy reversal of crafting.

Although it can only be crafted on Fulgora, it can be transported to be placed on other planets or space platforms. When the recycler mod (or, before version 2.1.7, the quality mod) is used without the Space Age mod, the recycler can be crafted on Nauvis and the research has different prerequisites.

The recycler has 4 module slots, but it cannot use productivity modules.

## Mechanics

When an item enters a recycler, the item's recycling recipe is performed. The recycling recipe is most often the inverse of the item's main recipe at 1/16th of the craft time but with a 75% item loss and no fluid result. For example crafting a battery takes 4 seconds and requires one of each plate plus 20 sulfuric acid. The recycling recipe for a battery is thus 4/16 = 0.25 seconds and has a 25% chance to return each plate rolled independently, and gives no sulfuric acid. For items that craft in bulk such as concrete both the resulting items and time to craft when recycling are divided by how many items the recipe gives.

Keep in mind that due to the recycler's default crafting speed of 0.5 usually the effective time to recycle an item is actually 1/8th of its time to craft.

For each type of item used as an ingredient in the recycled item's main recipe, the number of items returned by the recycler is decided by ⌊0.25⋅io+r⌋, where i is the number of items used as ingredients, o is the number of items returned by the recipe, and r is a random number that is greater than or equal to 0 but less than 1. On average, this returns exactly 25% of the items needed to craft one item of the same type as the recycled item. For example, recycling a processing unit always gives 5 electronic circuits while having a 50% chance of returning one advanced circuit.

Without quality modules, the resulting items have the same quality as the item being recycled, even if the latter was crafted using lower-quality ingredients. Quality modules can further increase the output's quality, just like with regular non-recycling recipes.

The recycler has 12 internal slots for its output, but can only hold one stack of each item. The recycler will try to eject the contents of these slots, much like a mining drill. It is therefore not necessary to use an inserter to collect its output. Much like the big mining drill Space Age , if the recycler has more than one of an individual item type in its inventory, the recycler will output stacks of materials onto a belt if the stack inserter Space Age  has been researched. Note that the recycler will not wait to eject items until it can output a full stack, if it has 5 of an item in an output slot and max belt stacking is researched it will output one stack of 4 followed by one unstacked item.

### Non-recyclable items

The broad rule governing the recycler's ability to reverse a recipe is that it can only reverse recipes made in assembling machines of some type. There are many exceptions to this, however. For the purposes of the recycler's ability to recycle items, the electromagnetic plant counts as an "assembler". So all of its recipes count unless otherwise stated. Recipes shared by assemblers and other machines are not so clear-cut: sometimes they count as recipes for those other machines, but sometimes they count as pure assembler recipes.

Items can have multiple recipes; all that is needed for the recycler to reverse it is to find a single reversible recipe that produces that item.

If no valid recipe producing the item can be reversed, the recycler will return the same item 25% of the time (possibly with a quality bonus if the appropriate modules are used), with the other 75% destroying the item.

Recipes which can be made in an assembler (possibly also in non-assembler buildings) which cannot be reversed:

Recycler Input | Time | Rate
Automation science pack Automation science pack | 0.625s | 1.6/s
Logistic science pack Logistic science pack | 0.75s | 1.33/s
Military science pack Military science pack | 0.625s | 1.6/s
Chemical science pack Chemical science pack | 1.5s | 0.67/s
Production science pack Production science pack | 0.875s | 1.14/s
Utility science pack Utility science pack | 0.875s | 1.14/s
Space science pack Space science pack | 0.375s | 2.67/s
Electromagnetic science pack Electromagnetic science pack | 1.25s | 0.8/s
Biolab Biolab | 1.25s | 0.8/s
Holmium plate Holmium plate | 0.125s | 8/s
Landfill Landfill | 0.0625s | 16/s
Superconductor Superconductor | 0.3125s | 3.2/s
Tungsten carbide Tungsten carbide | 0.125s | 8/s
Uranium fuel cell Uranium fuel cell | 0.125s | 8/s
Tree seed Tree seed | 0.25 | 4/s
Yumako mash Yumako mash | 0.0625s | 16/s
Jelly Jelly | 0.0625s | 16/s
Iron bacteria Iron bacteria | 0.125s | 8/s
Copper bacteria Copper bacteria | 0.125s | 8/s

Recipes exclusively executed by non-assembler machines, but can still be reversed:

Recycler Input | Time | Rate
Battery Battery | 0.5s | 2/s
Big mining drill Big mining drill | 3.75s | 0.27/s
Fusion reactor Fusion reactor | 7.5s | 0.13/s
Fusion generator Fusion generator | 3.75s | 0.27/s
Nuclear fuel Nuclear fuel | 11.25s | 0.0889/s
Railgun Railgun | 1.25s | 0.8/s
Railgun turret Railgun turret | 1.25s | 0.8/s
Turbo transport belt Turbo transport belt | 0.0625s | 16/s
Turbo underground belt Turbo underground belt | 0.125s | 8/s
Turbo splitter Turbo splitter | 0.25s | 4/s

Recipes shared by assembler/EMP and non-assembler machines which can be reversed:

Recycler Input | Time | Rate
Biochamber Biochamber | 2.5s | 0.4/s
Cryogenic plant Cryogenic plant | 1.25s | 0.8/s
Foundry Foundry | 1.25s | 0.8/s
Nutrients from spoilage Nutrients from spoilage | 0.25s | 4/s

### Unique recycling recipes

Some items have unique recycling recipes:

- Recycling scrap will perform the scrap recycling recipe, for which there is no inverse, as scrap cannot be crafted. This is used to obtain most resources on Fulgora.

- Recycling nutrients will yield 2.5× that amount of spoilage, as if they were made using the nutrients from spoilage recipe.

- Recycling hazard concrete and refined hazard concrete will yield the same items as recycling concrete and refined concrete, respectively.

### Stats

The recycling recipe for an item, other than scrap, is equal to 1/16th (0.0625) of the time it takes to craft that item. This is scaled by how many products an item's recipe produces at once: if a recipe crafts 1 item in 1 second, its recycling recipe takes 0.0625 seconds; but if a recipe crafts 10 of a same item at once in 1 second, its recycling recipe takes 0.00625 seconds. (Items without recipes, such as ore, are treated as having a crafting time of 0.5 seconds.) However, because the recycler has a base crafting speed of 0.5, the time it takes one recycler to recycle one item without modules or beacons is effectively 1/8th (0.125) of the item's crafting time. For example, the time it takes to craft a steel plate in a stone furnace (which has a crafting speed of 1) is 16 seconds, and so recycling a steel plate takes 2 seconds. Some items with long crafting times (such as steel plates) can be processed much more quickly by crafting them into other items and then recycling the result instead.

The following table provides some examples of how long it takes a recycler without modules or beacons to recycle one of that item, and the rate at which it recycles those items.

Recycler input | Time | Rate
Steel plate Steel plate | 2.0s | 0.5/s
Low density structure Low density structure | 1.875s | 0.533/s
Processing unit Processing unit | 1.25s | 0.8/s
Concrete Concrete | 0.125s | 8/s
Advanced circuit Advanced circuit | 0.75s | 1.33/s
Copper plate Copper plate | 0.4s | 2.5/s
Steel chest Steel chest | 0.0625s | 16/s
Iron ore Iron ore | 0.0625s | 16/s

The scrap recycling recipe takes 0.2 seconds, meaning that it actually takes 0.4 seconds to run in a recycler, so a recycler takes in 2.5 scrap/s. The output rates are as follows:

Input | Output | Chance | Rate
Scrap Scrap | Iron gear wheel Iron gear wheel | 20% | 0.5/s
Solid fuel Solid fuel | 7% | 0.175/s
Concrete Concrete | 6% | 0.15/s
Ice Ice | 5% | 0.125/s
Steel plate Steel plate | 4% | 0.1/s
Battery Battery | 4% | 0.1/s
Stone Stone | 4% | 0.1/s
Copper cable Copper cable | 3% | 0.075/s
Advanced circuit Advanced circuit | 3% | 0.075/s
Processing unit Processing unit | 2% | 0.05/s
Low density structure Low density structure | 1% | 0.025/s
Holmium ore Holmium ore | 1% | 0.025/s

In total, the recycler spits out 1.5 items/s, meaning 10 recyclers are just enough to saturate a yellow belt. The output values are increased by scrap recycling productivity research.

### Technical details

Internally, the recycler uses the furnace prototype, which performs recipes that are automatically selected based on input ingredients. Every item in the game has its own "recycling" recipe, those recipes can only be performed by a recycler.

Since there are hundreds of items in the game, as well as to ensure compatibility with third-party mods, most recycling recipes are not explicitly defined. Instead, recycling recipes are procedurally generated based on existing recipes. Depending on whether or not the item is deemed "recyclable", these procedurally generated recipes will either output a quarter of an item's ingredients or have a 25% chance of outputting the item itself.

The recyclabillity of most items is based on the category of their recipes, with some exceptions being explicitly filtered by the name of the recipe's prototype. Furthermore, items with multiple viable recycling recipes are made non-recyclable to avoid ambiguity, and recipes with multiple different products will fail to generate a recycling recipe, thereby making them irreversible as a default. Third-party mods can also explicitly make a recipe irreversible by setting the recipe's auto_recycle field to false.

The scrap recycling recipe is a special case, as it is the only hard-coded recipe. It is also the only recycling recipe that is not hidden from the player, and which can be performed without a recycler. (Notably, this recipe is defined by the Space Age mod rather than the Quality mod, as scrap is exclusive to the former.)

The generation of recycling recipes, as well as the filtering of non-recyclable recipes, is defined by the file recycling.lua in the Quality mod's prototype folder. More specifically, the function default_can_recycle decides whether a given recipe can be recycled or not, and the function add_recipe_values does most of the configuration of recycling recipes, which includes setting the products of these recipes and how long they take to perform.

## Trivia

- If the recycled item has a fluid ingredient, then the smoke emitted from the recycler matches the fluid in colour.

## Gallery

Fff-375-recycler-freezeframe

## History

- 2.1.13:

- Recycling recipe generation will scale recycle time with item result count. In general things will recycle faster (e.g concrete recycling will be 10x faster).

- 2.1.7:

- Added separate recycler mod.

- 2.0.7:

- Introduced in Space Age Space Age expansion.

## See also

- Quality Space Age

- Tutorial:Scrap recycling strategies Space Age

## Images
- images/gif_sheets/Recycler entity anim.jpg — Recycler entity anim [animation: contact sheet of frames]
- images/Time.png — Time
- images/Fff-375-recycler-freezeframe.jpg — Fff-375-recycler-freezeframe
