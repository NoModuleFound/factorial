---
title: Decider combinator
url: https://wiki.factorio.com/Decider_combinator
categories: English page, Logistics, Circuit network
---

| Decider combinator

Decider combinator anim

Recipe
Time 0.5 + Copper cable 5 + Electronic circuit 5 → Decider combinator 1
Total raw
Time 8 + Copper plate 10 + Iron plate 5
Map color
Health | | Normal quality | 150 Uncommon | 195 | Rare | 240 Epic | 285 | Legendary | 375
| Normal quality | 150
Uncommon | 195 | Rare | 240
Epic | 285 | Legendary | 375
Stack size | 50
Space Age Rocket capacity | 50 (1 stack)
Energy consumption | 1 kW (electric)
Mining time | 0.1
Prototype type | decider-combinator
Internal name | decider-combinator
Required technologies
Circuit network (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting
Ingredient of
Selector combinator

Object description

The decider combinator is part of the circuit network and one of four types of combinators available in the game (with the other three being the constant combinator, arithmetic combinator, and selector combinator). It is used to make comparisons of signals on the network.

Decider combinator gui

## Function

The decider combinator allows specifying a list of conditions on the left side of the GUI and a list of normal outputs and else outputs on the right side of the GUI. Generally whenever the conditions are satisfied the normal outputs are activated. When the conditions are not satisfied, the else outputs are activated.

A condition consists of a "first" input signal, a comparison (>, <, =, >=, <=, !=), and a "second" input signal or constant. Additionally, for each input signal the input wires to read the signal from can be specified. If both red and green are checked, the input values are summed.

If there is more than one condition, a logical operator appears to the left of every adjacent pair of conditions. Each of these operators can be toggled between AND and OR with AND having higher order of precedence. An AND condition will return true if all terms are true. An OR condition will return true if at least one term is true.

Each output has the option to specify a constant value, or to take the input count from specified wires. If both red and green are checked, the input values are summed.

The decider combinator can handle logic signals. If an Each is present in any of the conditions, the decider combinator evaluates the conditions for every input signal, resulting in each signal activating either the normal or else outputs. The following table shows how different combinations of logic signals can be used:

[table] Different output results when the conditions pass
Input → | No Each condition | Each condition present
↓ Output
Everything | Evaluated on every signal that has a non-zero sum on the selected wires† | -
Anything | Evaluated on one signal that has a non-zero sum on the selected wires† | Evaluated on one signal that activates this output
Each | - | Evaluated on Each signal that activates this output
Specific signal | Evaluated on the specified signal | Evaluated on Each signal that activates this output, but the results are output on the specified signal instead

† wires can be selected even if a constant value is specified

With both the arithmetic and decider combinator, there is one tick (60th of a second) of latency before the output signal is ready to be used as an input into a circuit network.

## History

- 2.1.9:

- Decider combinator supports else-output.

- 2.0.72:

- Decider combinator, arithmetic combinator and selector combinator are now primary energy consumers and have buffer size increased to make them more reliable in case of low power.

- 2.0.44:

- Decider combinator condition which contains parameter evaluated to nothing (non-existent ingredient) when building blueprint is deleted instead of kept empty.

- 2.0.36:

- Decider combinator output constant can be changed.

- 2.0.7:

- Decider Combinators are now allowed to check multiple conditions and send multiple outputs per combinator.

- Added editable description to combinator entities.

- Received a UI overhaul.

- Now displays input signals when configuring combinators.

- Signals used by combinators can now be filtered between red, green, or both.

- 1.1.13:

- Decider combinator can output an Anything signal, which returns exactly one matching signal.

- 0.15.0:

- Added additional operators to the Decider Combinator and Circuit Conditions.

- 0.13.0:

- Connected wires are highlighted when hovering over a combinator connected to the circuit network.

- Combinators show input and output in alt mode.

- More virtual signals for combinators.

- Decider combinator "input count" option makes the combinator copy the count of the specified output signal from the input signals, instead of copying the count from the condition.

- New combinator graphics.

- 0.12.5:

- Combinators now emit light.

- 0.12.2:

- Combinators no longer turn off when no wires are connected.

- 0.12.0:

- Introduced

## See also

- Circuit network

- Combinators

- Arithmetic combinator

- Constant combinator

- Selector combinator

- Combinator tutorial

- Circuit network cookbook

## Images
- images/Decider combinator anim.png — Decider combinator anim
- images/Time.png — Time
- images/Decider combinator gui.png — Decider combinator gui
