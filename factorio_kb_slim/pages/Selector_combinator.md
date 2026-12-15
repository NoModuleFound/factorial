---
title: Selector combinator
url: https://wiki.factorio.com/Selector_combinator
categories: English page, Logistics, Circuit network
---

| Selector combinator

Selector combinator anim

Recipe
Time 0.5 + Advanced circuit 2 + Decider combinator 5 → Selector combinator 1
Total raw
Time 59.5 + Iron plate 29 + Copper plate 60 + Plastic bar 4
Map color
Health | | Normal quality | 150 Uncommon | 195 | Rare | 240 Epic | 285 | Legendary | 375
| Normal quality | 150
Uncommon | 195 | Rare | 240
Epic | 285 | Legendary | 375
Stack size | 50
Space Age Rocket capacity | 50 (1 stack)
Energy consumption | 1 kW (electric)
Mining time | 0.1
Prototype type | selector-combinator
Internal name | selector-combinator
Required technologies
Advanced combinators (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

The selector combinator is part of the circuit network and one of four types of combinators available in the game (the other three being the constant combinator, arithmetic combinator and decider combinator). It has five different modes of operation (or nine with Space Age Space Age  enabled) to filter out various signals from an input wire.

## Function

The selector combinator can select a signal to output from one of the following modes of operation:

- Select input

- In this mode, the combinator sorts its input signals by value and outputs one of them at the same value.

- Sort descending (default): The signal with the highest value is selected.

- Sort ascending: The signal with the lowest non-zero value is selected.

- Index: Determines which position among the sorted values is selected, starting at 0, i.e. first (0), second (1), third (2).

- If multiple signals are provided and index is out of bounds, then no signal is passed through. The valid bounds is 0 through 1 less the total quantity of input signals.

- If a single input signal is provided, it is always passed through even if the index is out of bounds.

- The index can be modified with a greater/less than sign, to output a range of signals above or below the index, with the default being "equal to"

- Count inputs

- The combinator will count and output the number of unique inputs on the selected signal.

- The value of the input signals is not considered.

- Random input

- The combinator will pass through a random input signal every certain number of game ticks.

- By default, the combinator will update this every 1 tick, or 60 times per second.

- If there is only one input signal, it will be output after this threshold is met. If the input is removed before that happens, nothing will be output.

- Stack size

- The combinator will output the stack sizes of the input items.

- The combinator will not output any fluid or virtual signals.

- The value of the input items is not considered.

- Rocket capacity Space Age

- The combinator will output the rocket capacity of the input signals.

- The combinator will not output any fluids, virtual signals, or items too heavy for a rocket (the atomic bomb and rocket silo.)

- The value of the input items is not considered.

- Quality filter Space Age

- The combinator will pass through any input signals that meet a conditional against a certain quality Space Age grade.

- The combinator can compare an input's quality that is greater than, less than, equal to, greater or equal to, less or equal to, or not equal to, any one quality grade.

- If comparing against any quality grade, the only valid comparison is equal to.

- Quality transfer Space Age

- The combinator will take the selected target signal from its inputs and output it with a particular quality grade.

- If direct selection is selected, the combinator will attach the specified quality grade to the target signal, but only if that target signal is among the inputs.

- If select from input is selected, the combinator will search for the selected item within its inputs and apply the quality of selected input to the target signal, but only if both the selected input and the target signal are among the inputs.

- Quality select Space Age

- When the combinator is receiving multiple quality types of the same signal, it will pass through either the highest or lowest quality of each signal type.

- This can include fluids and virtual signals, which normally don't have quality applied, if those signals are being created by a constant combinator

- If passed through, a signal keeps its value.

- Time

- The combinator will output three virtual signals based on certain game ticks:

- Game tick (default signal T): This will count up by 1 every tick, starting when the world is created

- Day tick (default signal D): This will count up by 1 every tick, resetting at whatever the value of "Day length" is.

- Day length (default signal L): This will be output at the number of game ticks for the length of day of the current planet. On Nauvis, this is 25,000.

## History

- 2.1.21:

- Added index comparator to selector combinator. Allows for selection of N highest or N lowest signals.

- Space Age Added "quality select" mode to selector combinator.

- 2.1.7:

- Added "Time" mode to selector combinator. It allows to read game tick, time of day and duration of a day.

- 2.0.72:

- Decider combinator, arithmetic combinator and selector combinator are now primary energy consumers and have buffer size increased to make them more reliable in case of low power.

- Reduced selector combinator energy usage from 5kW to 1kW.

- 2.0.25:

- Changed selector combinator circuit wire reach to be the same as wire reach of other combinators.

- 2.0.7:

- Introduced

## See also

- Circuit network

- Combinators

- Decider combinator

- Arithmetic combinator

- Constant combinator

- Combinator tutorial

- Circuit network cookbook

## Images
- images/Selector combinator anim.png — Selector combinator anim
- images/Time.png — Time
