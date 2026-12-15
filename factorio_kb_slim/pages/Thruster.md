---
title: Thruster
url: https://wiki.factorio.com/Thruster
categories: English page, Space Age, Space
---

| Thruster

Thruster entity anim

Recipe
Time 10 + Electric engine unit 5 + Processing unit 10 + Steel plate 10 → Thruster 1
Total raw
Time 10 + Electric engine unit 5 + Processing unit 10 + Steel plate 10
Map color
Fluid storage volume | Thruster fuel: 1000 / Thruster oxidizer: 1000
Health | | Normal quality | 300 Uncommon | 390 | Rare | 480 Epic | 570 | Legendary | 750
| Normal quality | 300
Uncommon | 390 | Rare | 480
Epic | 570 | Legendary | 750
Stack size | 10
Space Age Rocket capacity | 5 (0.5 stacks)
Dimensions | 4×8
Power output | | Normal quality | 0.599-6.1 Uncommon | 0.779-7.9 | Rare | 0.959-9.7 Epic | 1.1-11.6 | Legendary | 1.4-15.3 GN thrust
| Normal quality | 0.599-6.1
Uncommon | 0.779-7.9 | Rare | 0.959-9.7
Epic | 1.1-11.6 | Legendary | 1.4-15.3
Fluid consumption | | Normal quality | 6-120 Uncommon | 7.8-156 | Rare | 9.6-192 Epic | 11.4-228 | Legendary | 15-300 units/s each of thruster fuel and oxidizer
| Normal quality | 6-120
Uncommon | 7.8-156 | Rare | 9.6-192
Epic | 11.4-228 | Legendary | 15-300
Mining time | 0.1
Space Age Buildable only on | Space platform
Prototype type | thruster
Internal name | thruster
Required technologies
Space platform thruster (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

Space Age  Space Age expansion exclusive feature.

Thrusters are components of space platforms that propel the platforms through space, and to other planets. Thrusters require both thruster fuel and thruster oxidizer to function. Thrusters can only be built on the south edge of a space platform, with nothing directly south in the path of their exhaust. This placement means space platforms always travel north toward the top of the screen.

Thrusters are operated via the space platform hub. When a destination is set and the switch set to "Automatic," thrusters turn on and move the platform toward its destination. They turn off by themselves when the destination is reached. Moving the switch back to "Paused thrust" will turn all thrusters off immediately.

The speed and acceleration of a space platform are roughly calculated in the following way:

- Each thruster has an efficiency value that depends on its current level of fuel and oxidizer. At higher levels, a thruster produces more thrust but consumes relatively much more fuel and oxidizer.

- The total thrust of all thrusters is added together. This is penalised by the space platform's drag, which depends on the platform's mass and its current speed. The more massive a platform, and the faster it is travelling, the harder it becomes to increase its speed further.

- Acceleration is calculated as total thrust minus drag, divided by the platform's mass. Acceleration is evaluated each tick to adjust the platform's speed.

It is not possible to directly set a thruster's thrust, and thus a platform's acceleration and speed. Instead, commonly pumps and the circuit network are used to dynamically control the input of fuel or oxidizer, which has a similar effect. It is also possible to simply increase or decrease the number of thrusters on the platform.

Depending on speed, damaging asteroids are encountered in greater numbers. This means that defenses should be built before turning on the thrusters, and high thrust requires stronger defense.

## Performance

The thruster has two fluid buffers, one for thruster fuel and one for thruster oxidizer, each holding up to 1000 units. Its fill level is the amount in the less-full buffer, divided by 1000. The fill level determines the thruster's fluid usage and efficiency, both of which are piecewise-linear functions of the fill level. Together with thruster quality, they determine the thruster's thrust.

- When the fill level is exactly 0% (either of the two fluids is missing), the thruster is turned off.

- Relative fluid usage is 10% at fill levels of 0-10% and 200% at fill levels of 80-100%, and increases linearly between 10% and 80%.

- Actual fluid consumption is the product of fluid usage and a base rate of 60 units/s for a normal-quality thruster.

- The base rate increases by +30% per quality level: 100% (normal), 130% (uncommon), 160% (rare), 190% (epic), and 250% (legendary, which is quality level 5).

- Efficiency is 100% at fill levels of 0-10% and 51% at fill levels of 80-100%, and decreases linearly between 10% and 80%.

- An efficiency of 100% converts 1 unit/s of fluid consumption into 0.1 GN of thrust.

- Efficiency is not affected by thruster quality.

- Thrust is the product of actual fluid consumption and efficiency.

- Minimum thrust is achieved at fill levels of 0-10% and maximum thrust is achieved at fill levels of 80-100%. Between 10% and 80%, the thrust increases with diminishing returns.1

- Because fluid consumption increases with quality, so does thrust, using the same multipliers as above.

Thus, thrust can be calculated by the following formula:

thrust = 6 GN × (relative fluid usage) × (efficiency) × (quality multiplier).

For example:

- A normal thruster at fill level 10% generates the thrust of 6 GN × 10% × 100% × 100% = 0.6 GN.

- A normal thruster at fill level 80% generates the thrust of 6 GN × 200% × 51% × 100% = 6.12 GN.

- A legendary thruster at fill level 100% generates the thrust of 6 GN × 200% × 51% × 250% = 15.3 GN.

The table below shows the thruster's performance at various fill levels. "Relative thrust" is a percentage of the maximum thrust.

Fill level | Efficiency | Relative / fluid usage | Fluid consumption (units/s) | Relative / thrust | Thrust (GN)
Normal | Uncommon | Rare | Epic | Legendary | Normal | Uncommon | Rare | Epic | Legendary
0-10% | 100.00% | 10.00% | 6.00 | 7.80 | 9.60 | 11.40 | 15.00 | 9.80% | 0.60 | 0.78 | 0.96 | 1.14 | 1.50
15% | 96.50% | 23.57% | 14.14 | 18.39 | 22.63 | 26.87 | 35.36 | 22.30% | 1.36 | 1.77 | 2.18 | 2.59 | 3.41
20% | 93.00% | 37.14% | 22.29 | 28.97 | 35.66 | 42.34 | 55.71 | 33.87% | 2.07 | 2.69 | 3.32 | 3.94 | 5.18
25% | 89.50% | 50.71% | 30.43 | 39.56 | 48.69 | 57.81 | 76.07 | 44.50% | 2.72 | 3.54 | 4.36 | 5.17 | 6.81
30% | 86.00% | 64.29% | 38.57 | 50.14 | 61.71 | 73.29 | 96.43 | 54.20% | 3.32 | 4.31 | 5.31 | 6.30 | 8.29
35% | 82.50% | 77.86% | 46.71 | 60.73 | 74.74 | 88.76 | 116.79 | 62.97% | 3.85 | 5.01 | 6.17 | 7.32 | 9.63
40% | 79.00% | 91.43% | 54.86 | 71.31 | 87.77 | 104.23 | 137.14 | 70.81% | 4.33 | 5.63 | 6.93 | 8.23 | 10.83
45% | 75.50% | 105.00% | 63.00 | 81.90 | 100.80 | 119.70 | 157.50 | 77.72% | 4.76 | 6.18 | 7.61 | 9.04 | 11.89
50% | 72.00% | 118.57% | 71.14 | 92.49 | 113.83 | 135.17 | 177.86 | 83.70% | 5.12 | 6.66 | 8.20 | 9.73 | 12.81
55% | 68.50% | 132.14% | 79.29 | 103.07 | 126.86 | 150.64 | 198.21 | 88.74% | 5.43 | 7.06 | 8.69 | 10.32 | 13.58
60% | 65.00% | 145.71% | 87.43 | 113.66 | 139.89 | 166.11 | 218.57 | 92.86% | 5.68 | 7.39 | 9.09 | 10.80 | 14.21
65% | 61.50% | 159.29% | 95.57 | 124.24 | 152.91 | 181.59 | 238.93 | 96.04% | 5.88 | 7.64 | 9.40 | 11.17 | 14.69
70% | 58.00% | 172.86% | 103.71 | 134.83 | 165.94 | 197.06 | 259.29 | 98.29% | 6.02 | 7.82 | 9.62 | 11.43 | 15.04
75% | 54.50% | 186.43% | 111.86 | 145.41 | 178.97 | 212.53 | 279.64 | 99.61% | 6.10 | 7.93 | 9.75 | 11.58 | 15.24
80-100% | 51.00% | 200.00% | 120.00 | 156.00 | 192.00 | 228.00 | 300.00 | 100.00% | 6.12 | 7.96 | 9.79 | 11.63 | 15.30

1 This description is approximate. In theory, maximum thrust is reached at a fill level of ~79.6%, where a normal thruster generates ~6.1202 GN. This is ~0.003% more than the 6.12 GN that it generates at fill levels of 80-100%. However, the difference may be negligible in practice.

## Version 2.0 design

This section applies to the current 2.0 version of the game, and has not yet been updated for 2.1.

The equations behind thruster performance are a bit complex (see below), so here are some guidelines for platform design:

- Platform width is far more important than mass in determining top speed (and therefore travel time).

- Adding more thrusters is not worthwhile if wider platform is required.

- Thrust has diminishing returns in either thrusters or fuel, unless both of them are added.

- Minimum total fuel volume is achieved at low speeds.

### Shape design

Platform drag, which limits the top speed achievable with a given thrust, is strongly dependent on the width of the platform (in tiles) and much less dependent on the total mass of the platform.

- Graph of maximum speed (percent of value at width 10) versus platform width from 10 to 100 tiles, showing a steep drop: speed falls to about half by width 40 and below one-third by width 100.

Top speed drops off precipitously as width of the platform increases.

- Graph of maximum speed (percent of value at mass 100) versus platform mass from 100 to 10,000 tons, showing a gentle decline: speed stays near 100% at low mass and is still around 70% at 10,000 tons.

Top speed reduces by only 30 percent with a hundredfold increase in mass.

Travel time is also slightly affected by mass (a few percent) due to the longer time taken to get up to maximum speed, but most of the journey is done at top speed and so travel time is dominated by width. This encourages long, narrow rocket-like platform designs for interplanetary travel.

When considering how many thrusters to install on a platform of a certain width, the optimal number of thrusters is as many as will fit without making the platform wider. This is because the additional drag from the extra width cancels out the additional thrust from the extra thrusters. For a fixed fuelling rate, making the platform wider to add more thrusters actually makes it slower.

Graph of maximum speed versus number of thrusters, normalized to 100% at one thruster, for a platform that widens when more than 8 thrusters are added. One curve (fixed total fuel) rises to a peak at eight thrusters and then falls, while the other (full fuel per thruster) rises quickly and then flattens after 8 thrusters, showing that once width must increase, extra thrusters give diminishing or negative returns. Once adding thrusters forces the platform to become wider, extra engines give diminishing returns, and with fixed fuel can even reduce top speed.

For example, for a platform with a width of 32 tiles, the maximum speed is attained with 8 thrusters since each thruster is 4 tiles wide. Note that this does not apply if more thrusters can be added without increasing the width of the platform by stacking multiple thrusters vertically.

### Marginal diminishing effect of thrust

Because thrusters increase efficiency with lower fuel, thrust can be increased by adding either fuel or thrusters alone, but with diminishing returns. To get linear gains, both of them need to be increased proportionally.

- Graph showing total thrust and maximum speed versus number of thrusters, both scaled to 100% at one thruster. Both curves rise quickly at first and then flatten, showing diminishing gains as more thrusters are added.

Adding thrusters at a fixed fuel rate increases both thrust and speed, but with strong diminishing returns.

- graph showing total thrust and maximum speed versus fuel rate (in percent), both scaled to 100% at full fuel. Both curves rise steeply at low fuel and gradually level off toward full fuel.

Increasing fuel to a fixed number of thrusters raises thrust and speed, but each extra percent of fuel gives a smaller gain than the last.

- Graph showing total thrust and maximum speed versus number of thrusters, both scaled to 100% at one thruster. Thrust rises as a straight line, while speed rises more slowly and curves downward, indicating slowly diminishing returns.

With full fuel per thruster, thrust scales linearly with thruster count, while speed increases with some diminishing returns due to drag.

### Fuel saving

If no fuel is replenished or manufactured during the flight, but instead the whole journey is completed relying on pre-stored fuel on board, it is necessary to minimize the total fuel volume consumption for a given trip. In general the slower the flight speed, the less the total fuel consumption, as the greater efficiency of the thrusters more than cancels out the longer travel time.

- Graph showing normalised travel time and normalised fuel used versus total fuel flow. Travel time drops rapidly as fuel flow increases, while fuel used rises steadily, indicating that minimum fuel consumption occurs at the lowest fuel setting.

For a typical platform, total fuel used increases steadily with fuel flow, so the least fuel is consumed at the lowest throttle, even though travel time is longest.

- Graph of normalised travel time and fuel used versus fuel flow for a wide, single-thruster platform. Travel time falls with increasing fuel, while total fuel used has a minimum at 20% throttle.

On a wide, low-thrust platform, the slowest speed is so slow that it takes less fuel overall to go slightly faster.

- Graph of normalised travel time and fuel used versus fuel flow for a very heavy platform. Travel time falls with increasing fuel, while total fuel used shows a slight dip at 15% throttle before rising, indicating an optimum near minimum throttle.

On an extremely heavy platform, total fuel used also has a shallow minimum at low, but not minimum throttle.

The exceptions are for platforms with few thrusters and a lot of drag, or very heavy platforms, where the slowest speed is so slow that it takes less fuel overall to go slightly faster. The optimal fuelling rate in these cases is still generally 15-25% though.

### Formulas

I=FΔt is impulse per tick, Δt=1/60 s.

Inet=Ithrust+Idrag

Δvnet=Inetm - Change of speed per tick.

Idrag =−wv(v+60)4800−(Ithrustm)m+10000 −10

where:

- w - width of a platform, in tiles

- m - mass of a platform, in tons

- v - speed parameter, in km/s, can't be below zero. Actual current speed of a platform is v-10 in first half and v+10 in the second half of a trip.

- Ithrust - impulse per tick due to thrust, in MN⋅s. For example, a normal-quality thruster at maximum thrust produces an impulse per tick: Ithrust=FthrustΔt=6100 MN×1/60 s=101.667 MN⋅s.

As formulas above, the drag increases quadratically with velocity, like in real world when moving through low density gas. When drag becomes equal to thrust force, acceleration stops, a platform hits its top speed.
Another important detail is that drag hence top speed depends not on the mass of a platform, but its width. Mass is still a factor of how fast the top speed can be reached though.
The second term of drag is negligible for ordinary platforms and exist to punish extra massive platforms by effectively cutting a piece of thrust force. For a platform of 1000 tons 10% of thrust force is lost.

That formulas combined give
vmax=10480000Ithrustm+10000−480w+9−30

plus/minus 10 for actual maximum speed.

The amount of thrust force in MN created by a single thruster is described well in in-game wiki. Multiple sources of thrust stack additively.

For example, consider a platform with 4 legendary-quality thrusters at maximum thrust (Ithrust=4×15.3×1000 MN×1/60 s=1020 MN⋅s). The width of the platform is 17 tiles (w=17). The mass of the platform is 1002.8 tons (m=1002.8 t).
On the trip from Nauvis to Vulcanus, the maximum speed in the first half of the trip ([0 km,7500 km]) is:

vmax,first=10480000×10201002.8+10000−48017+9−30−10=469.73 km/s

The maximum speed in the second half of the trip ([7500 km,15000 km]) is:

vmax,second=(vmax,first+10)+10=489.73 km/s

## Trivia

- The color of the thruster trail changes depending on the amount of fuel and oxidizer in the thruster, becoming blue when fuel is low or red when oxidizer is low.

- The thruster exhaust trail is 82 tiles long. Structures cannot be placed in the exhaust trail. This means that the total dimensions where the thruster blocks placement of other structures is 4×90 tiles. However, structures can be placed directly behind the end of the trail.

## Gallery

- Thruster trail turns red when fuel amount is higher than oxidizer (left) and blue when oxidizer is higher (right)

Thruster trail turns red when fuel amount is higher than oxidizer (left) and blue when oxidizer is higher (right)

- Thruster trails are visible on the zoomed-out map view

Thruster trails are visible on the zoomed-out map view

## History

- 2.1.21:

- Adjusted space platform drag to be based on weight rather than width. [1]

- 2.0.7:

- Introduced in Space Age Space Age expansion.

## Images
- images/gif_sheets/Thruster entity anim.jpg — Thruster entity anim [animation: contact sheet of frames]
- images/Time.png — Time
- images/Quality normal.png — Normal
- images/Quality uncommon.png — Uncommon
- images/Quality rare.png — Rare
- images/Quality epic.png — Epic
- images/Quality legendary.png — Legendary
- images/Speed-vs-width.png — Graph of maximum speed (percent of value at width 10) versus platform width from 10 to 100 tiles, showing a steep drop: speed falls to about half by width 40 and below one-third by width 100.
- images/Speed-vs-mass.png — Graph of maximum speed (percent of value at mass 100) versus platform mass from 100 to 10,000 tons, showing a gentle decline: speed stays near 100% at low mass and is still around 70% at 10,000 tons.
- images/Speed-vs-thrusters-and-width.png — Graph of maximum speed versus number of thrusters, normalized to 100% at one thruster, for a platform that widens when more than 8 thrusters are added. One curve (fixed total fuel) rises to a peak at eight thrusters and then falls, while the other (full fuel per thruster) rises quickly and then flattens after 8 thrusters, showing that once width must increase, extra thrusters give diminishing or negative returns.
- images/Thrust-vs-thrusters.png — Graph showing total thrust and maximum speed versus number of thrusters, both scaled to 100% at one thruster. Both curves rise quickly at first and then flatten, showing diminishing gains as more thrusters are added.
- images/Thrust-vs-fuel.png — graph showing total thrust and maximum speed versus fuel rate (in percent), both scaled to 100% at full fuel. Both curves rise steeply at low fuel and gradually level off toward full fuel.
- images/Thrust-vs-fully-fueled-thrusters.png — Graph showing total thrust and maximum speed versus number of thrusters, both scaled to 100% at one thruster. Thrust rises as a straight line, while speed rises more slowly and curves downward, indicating slowly diminishing returns.
- images/Fuel-volume-vs-speed.png — Graph showing normalised travel time and normalised fuel used versus total fuel flow. Travel time drops rapidly as fuel flow increases, while fuel used rises steadily, indicating that minimum fuel consumption occurs at the lowest fuel setting.
- images/Fuel-volume-vs-speed-wide.png — Graph of normalised travel time and fuel used versus fuel flow for a wide, single-thruster platform. Travel time falls with increasing fuel, while total fuel used has a minimum at 20% throttle.
- images/Fuel-volume-vs-speed-heavy.png — Graph of normalised travel time and fuel used versus fuel flow for a very heavy platform. Travel time falls with increasing fuel, while total fuel used shows a slight dip at 15% throttle before rising, indicating an optimum near minimum throttle.
- images/Thruster Flame Color.jpg — Thruster trail turns red when fuel amount is higher than oxidizer (left) and blue when oxidizer is higher (right)
- images/Thrusters in Map View.png — Thruster trails are visible on the zoomed-out map view
