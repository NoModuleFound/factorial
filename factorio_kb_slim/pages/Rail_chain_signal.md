---
title: Rail chain signal
url: https://wiki.factorio.com/Rail_chain_signal
categories: English page, Logistics, Railway
---

| Rail chain signal

Rail chain signal entity anim

Recipe
Time 0.5 + Electronic circuit 1 + Iron plate 5 → Rail chain signal 1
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
Prototype type | rail-chain-signal
Internal name | rail-chain-signal
Required technologies
Automated rail transportation (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

Rail chain signals are used for automated transportation on a railway network. With rail chain signals, it is possible to use multiple trains on a single track, or multiple rails that intertwine. Rail chain signals can be used to ensure that trains only enter a crossing if they can also leave it, which ensures that they do not block other traffic by waiting on the crossing. In addition to the explanation on this page, there is also the rail signal tutorial.

## Basic

- The best prerequisite to understand chain signals is to understand signal blocks.

- Rail chain signals are placed like regular signals at the right side of the railway track. If automated trains are required to drive in both directions on the same track segment, signals need to be added on both sides of the track, opposite each other.

## Definition

Both normal signals and chain signals prevent a train from entering the next block if it is obstructed.  However, a chain signal also looks ahead to exit signals of the next block. If the exit signal of the next block does not allow the train to pass, then the chain signal will stop the train. If there are multiple exit signals, then the one along the path of the train must be considered.

A special case for to this rule is when the train's destination can be reached from the chain signal without crossing any other signals. In that case the chain signal will not consider the exit signals. This is valid both for train stops and for temporary stops.

## Advanced

Railchainsignal anim

- If the chain signal has only one exit, it doesn't allow the train to enter its block, if the train would have to stop in said block.

- Since trains react to chain signals based on their own path, chain signals before a crossing will not stop trains if the other track's exit is blocked.

- If there are several chain signals before a regular one, a train waits before the first chain signal if the block after the regular signal is occupied.

- If a chain signal switches to green, all exits are free.

- If it switches to yellow, the block is reserved for a train and all other entrance signals of that block turn red.

- If it switches to red, all exits are occupied.

- If it switches to blue, some but not all exits are free. In this case trains may or may not stop, depending on their path.

- If it is blinking, it is not on a rail, or unable to divide it into separate blocks.

## Usage examples

Regular signal compared to a chain signal

With a regular signal, the block after it is empty, so the train can go there.
Regular-signals

Chain signal with one exit doesn't allow the train to enter the block, since it can't leave immediately.

Chain-signal-basic

Simple example with practical usage

The chain signal prevents the train from blocking the crossing route while waiting.

Chain-signal-guards-crossroad

Double crossing

Double crossings are a common cause of train jams, as trains can stop in the middle of the crossing and block everything. It can even cause total deadlock, which require manual intervention to fix the problem. With chain signals, the rails that don't cross are still separated, but trains won't stop in the middle of the crossing.

Double-crossing

Deadlock prevention

Another common cause of blockages are bidirectional single track lines with occasional bypasses. Here a train can't enter the line because another train is in it, but that train in turn can't leave the line.

Train-deadlock

With chain signals, this problem can be totally avoided by preventing the train from going to the shared section unless it can exit it.

Chain-signal-prevents-deadlock

## History

- 0.16.0:

- Rail chain signals can be read by the circuit network.

- 0.12.0:

- Introduced

## See also

- Rail signal

- Railway

- Tutorial: Train signals

## Images
- images/gif_sheets/Rail chain signal entity anim.jpg — Rail chain signal entity anim [animation: contact sheet of frames]
- images/Time.png — Time
- images/Railchainsignal anim.png — Railchainsignal anim
- images/Regular-signals.jpg — Regular-signals
- images/Chain-signal-basic.jpg — Chain-signal-basic
- images/Chain-signal-guards-crossroad.jpg — Chain-signal-guards-crossroad
- images/gif_sheets/Double-crossing.jpg — Double-crossing [animation: contact sheet of frames]
- images/Train-deadlock.jpg — Train-deadlock
- images/Chain-signal-prevents-deadlock.jpg — Chain-signal-prevents-deadlock
