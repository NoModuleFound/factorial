---
title: Lamp
url: https://wiki.factorio.com/Lamp
categories: English page, Logistics, Circuit network
---

| Lamp

Lamp entity anim

Recipe
Time 0.5 + Copper cable 3 + Electronic circuit 1 + Iron plate 1 → Lamp 1
Total raw
Time 2.5 + Copper plate 3 + Iron plate 2
Map color
Health | | Normal quality | 100 Uncommon | 130 | Rare | 160 Epic | 190 | Legendary | 250
| Normal quality | 100
Uncommon | 130 | Rare | 160
Epic | 190 | Legendary | 250
Stack size | 50
Space Age Rocket capacity | 50 (1 stack)
Dimensions | 1×1
Energy consumption | 5 kW (electric)
Mining time | 0.1
Prototype type | lamp
Internal name | small-lamp
Required technologies
Lamp (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

Lamp-example-1 Radius of a single lamp.
Lamp colors Many lamp colors.

The lamp is a basic electric device providing light to a medium area (10 tile radius) at night. It can be used to increase visibility in a factory, so nightvision is not needed. Lamps can be toggled to always be on, regardless of time of day.

## Color

Lamp colors can be changed by customizing the color with RGB values. This can also be done by sending a color signal to the lamp. When the condition inside the lamp passes, instead of lighting up white, it will use that color. This can be used to create colored displays, or indicate status. If more than one color signal is received, precedence is given to them in the order below (i.e. if red and green are received, the lamp will light red). As of now, attempting to use grey or black signals will just dim the lamp's light range, making those signal colors somewhat useless.

When attached to a circuit, and the "Use colors" option is selected, the lamp can be configured to use color mapping, which controls the lamp's output based on color signals passed to it, or color components can be used, which are specified by red, blue and green signals separately. A packed RGB value can also be used, which uses an eight digit hex color for the color. The lamp can appear as black when the color components option is used while being turned off.

GUI of a lamp attached to a circuit network.

## Trivia

- Circuit-controlled lamps have a significantly reduced light range.

## History

- 0.17.0:

- Balancing: Lamp recipe iron sticks ingredient changed to copper cables.

- 0.13.16:

- Changed default value of "lights render resolution" graphics option to 0.25. This can be increased at the cost of performance.

- 0.13.0:

- Implemented lamp colors based on received signal.

- 0.12.1:

- Circuit network conditions can be copy and pasted between lamps.

- 0.12.0:

- The lamp can be connected to the circuit network.

- 0.10.1:

- Reduced slowdowns when drawing many lights.

- 0.5.0:

- New graphics

- 0.2.0:

- Introduced

## See also

- Electric system

## Images
- images/gif_sheets/Lamp entity anim.jpg — Lamp entity anim [animation: contact sheet of frames]
- images/Time.png — Time
- images/Lamp-example-1.png — Lamp-example-1
- images/Lamp colors.png — Lamp colors
- images/Lamp circuit gui.png — GUI of a lamp attached to a circuit network.
