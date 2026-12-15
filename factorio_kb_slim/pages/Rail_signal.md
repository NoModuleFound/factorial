---
title: Rail signal
url: https://wiki.factorio.com/Rail_signal
categories: English page, Logistics, Railway
---

| Rail signal

Rail signal entity anim

Recipe
Time 0.5 + Electronic circuit 1 + Iron plate 5 → Rail signal 1
Total raw
Time 1.75 + Copper plate 1.5 + Iron plate 6
Map color
Health | | Normal quality | 100 Uncommon | 130 | Rare | 160 Epic | 190 | Legendary | 250
| Normal quality | 100
Uncommon | 130 | Rare | 160
Epic | 190 | Legendary | 250
Stack size | 50
Space Age Rocket capacity | 50 (1 stack)
Mining time | 0.1
Prototype type | rail-signal
Internal name | rail-signal
Required technologies
Automated rail transportation (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

The rail signal divides rails into blocks and allows locomotives to react to other locomotives, allowing multiple trains use the same rails without colliding. Blocks span all connected rails regardless of whether a train can actually travel between them. Rail signals can also be used in with conjunction rail chain signals, which also separate rails into blocks. In addition to the explanation on this page, there is also the rail signal tutorial.

Rail blocks Signals dividing rails into blocks. Each block is highlighted with a different color.

## Direction

Signals go on the right side of tracks and allow travel in that direction. An automatic train will not enter a block with signals only on the left side. Two signals directly opposite each other allow trains to travel in both directions through that point. The signal position directly opposite an existing signal is highlighted in white when the player has a rail signal in their hand.

## States

Railsignal anim

Rail signals have four states:

- Green - The monitored block is empty.

- Yellow - A train is not able to stop before the monitored block and will pass the signal. The debug option show-train-braking-distance can be used to see the distance locomotives need to stop. A yellow signal means that a train is approaching and already has the approval to enter the following block. The block is reserved for a train and all other entrance signals of that block turn red.

- Red - The monitored block is not empty or another signal monitoring it is yellow.

- Blinking - The signal is not on a rail, or the monitored block is also the block before the signal.

When a signal is red, locomotives will stop before it. A rail chain signal can be used to make locomotives stop earlier, as they will always mimic the signal of what is in front of them.

## Circuit network

Rail signal circuit network gui The interface for configuring a circuit network connection for a rail signal.

A circuit network condition can be configured that when true will make the rail signal red.

A rail signal can also output three different signals depending on if it is in its green, yellow or red state. If a rail signal is red because of a circuit network condition the rail signal won't output a circuit network signal.

## History

- 0.13.0:

- The rail signal is now connectable to the circuit network.

- Halved the mining time of the rail signal.

- Train stop placement indicator added during rail signal placement.

- 0.11.4:

- Rail signal that fails to divide two sections of rail will blink multiple colors.

- 0.9.0:

- Players no longer collide with the rail signal.

- 0.5.0:

- Players can now see a visualization of the protected rail area when building/selecting the signal.

- 0.4.1:

- Rail signals connect to more than one rail when connected to a junction.

- 0.4.0:

- Introduced

## See also

- Rail chain signal

- Railway

- Tutorial:Train signals

## Images
- images/gif_sheets/Rail signal entity anim.jpg — Rail signal entity anim [animation: contact sheet of frames]
- images/Time.png — Time
- images/Rail blocks.png — Rail blocks
- images/Railsignal anim.png — Railsignal anim
- images/Rail signal circuit network gui.png — Rail signal circuit network gui
