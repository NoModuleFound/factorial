---
title: Storage chest
url: https://wiki.factorio.com/Storage_chest
categories: English page, Logistics, Logistic network
---

| Storage chest

Storage chest entity

Recipe
Time 0.5 + Advanced circuit 1 + Electronic circuit 3 + Steel chest 1 → Storage chest 1
Total raw
Time 14.25 + Copper plate 9.5 + Iron plate 5 + Plastic bar 2 + Steel plate 8
Map color
Storage size | | Normal quality | 48 Uncommon | 62 | Rare | 76 Epic | 91 | Legendary | 120
| Normal quality | 48
Uncommon | 62 | Rare | 76
Epic | 91 | Legendary | 120
Health | | Normal quality | 350 Uncommon | 455 | Rare | 560 Epic | 665 | Legendary | 875
| Normal quality | 350
Uncommon | 455 | Rare | 560
Epic | 665 | Legendary | 875
Resistances | Fire: 0/90% / Impact: 0/60%
Stack size | 50
Space Age Rocket capacity | 50 (1 stack)
Dimensions | 1×1
Mining time | 0.1
Prototype type | logistic-container
Internal name | storage-chest
Required technologies
Construction robotics (research) Logistic robotics (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

The storage chest is a large advanced storage item that is part of the logistic network. Logistic robots store any items taken out of the player's logistic trash slots here, as well as items picked up from active provider chests. Construction robots will use stored items to repair damaged entities and construct ghosts, as well as storing items picked up as a result of a deconstruction order; this includes the wood/stone/coal from trees & rocks which were in the way of a ghost placement, and any items in other chests or on belts or inside buildings such as assembling machines when they are marked for deconstruction. Storage chests can be filtered to only accept one type of item from the logistic network.

### Notes

- Logistic robots will pick up items in the following priority: active provider chests > storage chests, buffer chests > passive provider chests

- Logistic robots will begin to fill storage chests from active provider chests if there are no other tasks available.

- Logistic robots, and construction robots fulfilling deconstruction orders, will fill storage chests in the following priority:

- Storage chests with a matching logistics filter and which already contain the item

- Empty storage chests with a matching logistics filter

- Unfiltered storage chests which already contain the item

- Empty and unfiltered storage chests

- Unfiltered storage chests containing other items

- The filter that can be set on the storage chest is respected even if items that are actively being pushed to the network can not be stored anywhere else.

- If a logistic robot carrying an item is unable to deliver its cargo (e.g. if the player moves out of range), it will drop its cargo in a storage chest before moving to other tasks.

Storage logistic robots anim Logistic robots placing items in storage chests.

## Gallery

Storage chest gui Storage chest GUI.

## History

- 2.0.7:

- Matching filters are prioritized before matching inventory, bots will no longer ignore filters if a chest contains the item.

- 0.17.0:

- New animated graphics.

- 0.16.8:

- Storage chests can be filtered.

- 0.15.28:

- Warning icon for logistic chests that are not in a reach of roboport.

- 0.13.0:

- All types of chests can be connected to the circuit network.

- 0.10.1:

- Changed the priority of resupplying source of logistic robots. Provider has biggest priority, then storage, and the last one is passive provider.

- 0.8.1:

- Keep the inventory limit of chests when fast rebuilding.

- 0.8.0:

- Chests inventory size can be limited.

- 0.7.0:

- Logistic robots try to not mix different items in storage chests if possible.

- 0.2.0:

- Introduced

## See also

- Circuit network

- Logistic network

## Images
- images/Storage chest entity.png — Storage chest entity
- images/Time.png — Time
- images/gif_sheets/Storage logistic robots anim.jpg — Storage logistic robots anim [animation: contact sheet of frames]
- images/Storage chest gui.png — Storage chest gui
