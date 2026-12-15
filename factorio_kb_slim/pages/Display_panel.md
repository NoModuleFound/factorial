---
title: Display panel
url: https://wiki.factorio.com/Display_panel
categories: English page, Logistics, Circuit network
---

| Display panel

Display panel entity

Recipe
Time 0.5 + Electronic circuit 1 + Iron plate 1 → Display panel 1
Total raw
Time 1.75 + Copper plate 1.5 + Iron plate 2
Map color
Health | | Normal quality | 50 Uncommon | 65 | Rare | 80 Epic | 95 | Legendary | 125
| Normal quality | 50
Uncommon | 65 | Rare | 80
Epic | 95 | Legendary | 125
Stack size | 10
Space Age Rocket capacity | 10 (1 stack)
Mining time | 0.2
Prototype type | display-panel
Internal name | display-panel
Required technologies
Circuit network (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

The display panel is a small monitor that can display icons and text above the entity. Almost every single icon in the game can be shown on a display panel, including the quality Space Age  of an item. Descriptions can also be added to these entities. If connected to the circuit network, the display panel can be set up to showcase different icons and messages depending on what conditional signals are being passed to it.

If a description is included in a display panel, hovering the mouse over it will display all lines of text. There is an option that allows for the first line of a description to always be displayed above the entity even when not selected. If this option is unselected, no text will appear above the entity unless the player hovers their mouse over it. There is a second option that allows the chosen icon and first line of a description to be shown on the minimap and remote view.

It is worth noting that, unlike lamps or speakers, display panels do not use any power, and do not require electric network coverage at all.

GUI of a display panel.

## Circuit network functionality

Besides being able to show static icons and text, display panels can be connected to the circuit network. This allows the player to specify a list of simple conditions and display settings. Conditions are evaluated in order, from top to bottom, showing the icon and text of the first one that matches. If none match, the display turns off.

GUI of a display panel when connected to the circuit network

Conditions and display settings also offer logic signals as an option. However, only the Anything ( Signal anything ) signal is meaningful as an output icon. Everything and Anything signals work as a left-side condition operand as expected, satisfying the condition same as a decider combinator would. When used as an output icon, however, Everything ( Signal everything ) and Each ( Signal each ) always display the logic signal icon itself. When the Anything logic signal is used for both the condition and the output icon, it displays the first signal that passes the condition (first based on default sorting order regardless of the signal's actual value). When Anything is used as the output icon with any other condition, it displays itself.

At most there can be a maximum of 100 conditional messages; the UI will not allow adding more. A blueprint can be manually edited to include more than 100 conditional messages, but attempting to import such a blueprint gives the error message "Too many messages," and yields an empty blueprint.

## History

- 2.0.7:

- Introduced.

## See also

- Circuit network

## Images
- images/Display panel entity.png — Display panel entity
- images/Time.png — Time
- images/Display panel gui.png — GUI of a display panel.
- images/Display panel circuit interface.png — GUI of a display panel when connected to the circuit network
- images/Signal anything.png — Signal anything
- images/Signal everything.png — Signal everything
- images/Signal each.png — Signal each
