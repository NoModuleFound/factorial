---
title: Arithmetic combinator
url: https://wiki.factorio.com/Arithmetic_combinator
categories: English page, Logistics, Circuit network
---

| Arithmetic combinator

Arith combinator anim

Recipe
Time 0.5 + Copper cable 5 + Electronic circuit 5 → Arithmetic combinator 1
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
Prototype type | arithmetic-combinator
Internal name | arithmetic-combinator
Required technologies
Circuit network (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

The arithmetic combinator is part of the circuit network and one of four types of combinators available in the game (along with the constant combinator, decider combinator, and selector combinator). Each arithmetic combinator can perform any one of the following mathematical operations on signals, and will show the corresponding symbol on its top:

Arith combinator anim

- addition (+)

- subtraction (−)

- multiplication (*)

- division (/)

- modulo (%)

- exponentiation (^)

- bit shift left (<<)

- bit shift right (>>)

- bitwise AND (&)

- bitwise OR (|)

- bitwise XOR (^)

The arithmetic combinator accepts two input connections (red and green wires), and sends its output to both output connections. The input wires connect to the nubs on the left side of the sprite in the sidebar, while the outputs connect to the right side.

GUI of the Arithmetic Combinator.

## Function

The operands can be any single signal or a constant value. Up to one of the operands can be the each virtual signal. For each signal operand, the input wires can be selected. If both wires are selected, the inputs are summed.

If neither operand is the each signal, the output must be a single signal. The operation is performed on the values of the chosen left and right signals, and the result is sent to the output on the specified signal.

If one operand is the each signal, then the output can be a single signal or the each signal. If the output is the each signal, then the operation is performed individually on the value of each input signal along with the value of the other operand, and each result is sent to the output on the same signal. If the output is a single signal, the operation is done on each of the input signals, the individual results are all added together, and that result is sent to the output on the specified signal.

## Notes on operations

When using division, the result is truncated:

- 21 / 10 = 2

- 19 / 10 = 1

- −21 / 10 = −2

- −19 / 10 = −1

- 21 / −10 = −2

- 19 / −10 = −1

- −21 / −10 = 2

- −19 / −10 = 1

Modulo, indicated using % as it is in most programming languages, is the remainder after division. For example, 13 % 3 is 1 (13 = 4 * 3 + 1). This can, for example, be combined with truncated division as described above to separate out individual digits of a number for use in building visual indicators:

- (24321 / 10000) % 10 = 2

- (24321 / 1000) % 10 = 4

- (24321 / 100) % 10 = 3

- (24321 / 10) % 10 = 2

- (24321 / 1) % 10 = 1

Negating the left operand of a modulo negates the result, while negating the right operand does nothing:

- 13 % 3 = 1

- 13 % −3 = 1

- −13 % 3 = −1

- −13 % −3 = −1

Bit shift right and Bit shift left deal with numbers in the binary representation. The 0's and 1's that make up a number are shifted in the specified direction which can result in a completely different number, due to the change in the binary value. The shift performed is called arithmetic shift, because it preserves the sign bit on bit shift right.
If shifting left, a 0 is inserted into the least significant bit (LSB), and the bit in the most significant bit (MSB) is lost.
If shifting right and the number is positive (MSB=0), a 0 is inserted into the MSB and the bit in the LSB is lost.
If shifting right and the number is negative (MSB=1), a 1 is inserted into the MSB to keep the sign and the bit in the LSB is lost.

Bitshiftleft Example of a 'bit shift left'.  BitshiftRightZero Example of a 'bit shift right (positive number)'.  BitshiftRightOne Example of a 'bit shift right (negative number)'.

## History

- 2.0.7:

- Received a UI overhaul.

- Now displays input signals when configuring combinators.

- Signals used by combinators can now be filtered between red, green, or both.

- 0.15.0:

- Added Modulo, Power, Left Bit Shift, Right Bit Shift, Bitwise AND, Bitwise OR and Bitwise XOR to the Arithmetic Combinator.

- 0.13.0:

- Connected wires are highlighted when hovering over a combinator connected to the circuit network.

- Combinators show input and output in alt mode.

- More virtual signals for combinators.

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

- Decider combinator

- Constant combinator

- Selector combinator

- Combinator tutorial

- Circuit network cookbook

## Images
- images/Arith combinator anim.png — Arith combinator anim
- images/Time.png — Time
- images/Arithmetic combinator gui.png — GUI of the Arithmetic Combinator.
- images/Bitshiftleft.png — Bitshiftleft
- images/BitshiftRightZero.png — BitshiftRightZero
- images/BitshiftRightOne.png — BitshiftRightOne
