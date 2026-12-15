---
title: Inserter capacity bonus (research)
url: https://wiki.factorio.com/Inserter_capacity_bonus_(research)
categories: English page, Technology
---

| Inserter capacity bonus (research)

Cost
Time 30 Automation science pack 1 Logistic science pack 1 ✖ 200
Prototype type | technology
Internal name | inserter-capacity-bonus-1
Required technologies
Bulk inserter (research)
Allows
Inserter capacity bonus (research) 2-7

Object description

Inserter capacity bonus increases the stack size for inserters, i.e. the number of items they can hold in the arm at once.

- When moving items from one stack to another, the inserter takes as many items as it can (i.e. up to the stack size) at once, without any additional delay.

- When moving items to a belt, the inserter picks up several items and then drops those items on the belt one by one. While this takes longer than dropping a single item, the overall throughput is still higher because the arm doesn't have to move back and forth.

- When moving items from a belt, the inserter tries to fill its stack to capacity before moving the arm to drop them off. To do this, it waits for a short time for a new item to become in range. The wait time is long enough to make the inserter fill up completely on a fully compressed belt. It is shorter than the time to move the arm away and back, so even though it waits it is a net benefit for throughput.

This means the bonus is more effective when moving from stack to stack than when moving from stack to belt or belt to stack. The increased throughput is significant in any case though, especially for the bulk inserter that has a max size of 12. See the inserter throughput section for more details.

A slow inserter with stack size bonus of 4, which moves from chest to chest, can easily keep up with a fast inserter, moving from chest to a belt. This is why it is recommended to move items that are required in high quantities at high speeds directly between machines.

A high inserter capacity bonus can break some constructions that use the circuit network; since an inserter can move more items at once an equal ("=") condition might not be met because the number of items "jumps" over the specified number. It is possible to override the max stack size to overcome problems like that. It can also be controlled by a circuit network signal.

Technology | Cost | Pickup bonus (total stack size)
Non-Bulk / Inserter | Bulk / Inserter | Stack / Inserter Space Age
none | - | (1) | (2) | (6)
1 Inserter capacity bonus 1 | Time 30 Automation science pack 1 Logistic science pack 1 ✖ 200 |  | +1 (3) | +1 (7)
2 Inserter capacity bonus 2 | Time 30 Automation science pack 1 Logistic science pack 1 ✖ 250 | +1 (2) | +1 (4) | +1 (8)
3 Inserter capacity bonus 3 | Time 30 Automation science pack 1 Logistic science pack 1 Chemical science pack 1 ✖ 250 |  | +1 (5) | +1 (9)
4 Inserter capacity bonus 4 | Time 30 Automation science pack 1 Logistic science pack 1 Chemical science pack 1 Production science pack 1 ✖ 250 |  | +1 (6) | +1 (10)
5 Inserter capacity bonus 5 | Time 30 Automation science pack 1 Logistic science pack 1 Chemical science pack 1 Production science pack 1 ✖ 300 |  | +2 (8) | +2 (12)
6 Inserter capacity bonus 6 | Time 30 Automation science pack 1 Logistic science pack 1 Chemical science pack 1 Production science pack 1 ✖ 400 |  | +2 (10) | +2 (14)
7 Inserter capacity bonus 7 | Time 30 Automation science pack 1 Logistic science pack 1 Chemical science pack 1 Production science pack 1 Utility science pack 1 ✖ 600 | +1 (3) | +2 (12) | +2 (16)

## See also

- Research

- Technologies

## Images
- images/Time.png — Time
