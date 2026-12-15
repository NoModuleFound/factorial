---
title: Units
url: https://wiki.factorio.com/Units
categories: English page, Main
---

Units - by definition - are definite, representational quantities of measurement for different systems. Units can represent the  measuring of electricity, amount of items, the time taken/required to perform a task or even the amount of stacks of items with differing amounts within said stacks.

Not all in-game units are simulated with full realism.

## Numerical abbreviations

Each unit in the game can be abbreviated with the following:

Abbreviation | Value | Numeral | SI Prefix
k | 10^3 | thousand | kilo
M | 10^6 | million | Mega
G | 10^9 | billion | Giga
T | 10^12 | trillion | Tera
P | 10^15 | quadrillion | Peta
E | 10^18 | quintillion | Exa
Z | 10^21 | sextillion | Zetta
Y | 10^24 | septillion | Yotta
R | 10^27 | octillion | Ronna
Q | 10^30 | nonillion | Quetta

For example, instead of using 1000 J is equal to 1kJ.

## Power

Power is defined as work being done per unit of time.

### Watt (W)

The basic unit of power is 1 watt (W), which is defined as 1 W = 1 J/s , ie. one Joule of work being done every second.

The game commonly deals with larger units, namely kilowatts (kW) and megawatts (MW).

Lamps use 5 kW while turned on. A radar uses 300 kW while active - equivalent to 60 lamps.
One steam engine is capable of outputting 900 kW.

## Work

Work is defined as a transfer of energy, or as energy being "spent".

### Joule (J)

The basic unit of work is 1 joule (J), and is equivalent to the work done (total energy transferred) by one watt applied for one second: 1 J = 1 W s.

In game, fuel is really just potential energy, which, when applied, does work. For example, every piece of coal burned will produce 4 MJ. One accumulator is capable of storing 5 MJ.

In the real world, kilowatt hours is a much more common unit for the long term energy usage of electrical systems, but it is not an SI derived unit so it is not used by the game.

## Time

  Main article: Time

### Tick (1/60 s)

A 1/60 second in game. This is the shortest time fraction the game handles.

### Second (s)

One second in-game. This is not guaranteed to correspond to one real second. For example, slow computers may not manage to calculate an entire tick during the corresponding real time frame of 1/60th of a second.

### Day

On Nauvis, a day is 25200 in-game ticks or 420 in-game seconds (= 7 in-game minutes) long. This determines the day/night cycle which is important for visibility and solar power.

On other surfaces Space Age  the "day" is different lengths:

- Vulcanus: 1.5 minutes (90 seconds, 5,400 ticks)

- Fulgora: 3 minutes (180 seconds, 10,800 ticks)

- Gleba: 10 minutes (600 seconds, 36,000 ticks)

- Aquilo: 20 minutes (1200 seconds, 72,000 ticks)

- Space platforms have no night and are always illuminated.

## Distance / Space

  Main article: Map structure

### Tile

The tile is both used as a unit of distance/length and a unit of area. For example, the size of an object may be expressed as "2×2 tiles", which means the object covers an area of 4 square tiles or tiles². The unit of square tiles is often simplified into tiles. It can be assumed, that a tile has the length of 1 meter.

### Chunk

A chunk is a quadratic area where one side is 32 tiles long. (1024 square tiles). A grid of tiles and chunks in can be viewed in the debug mode by pressing F5.

### Kilometers

A kilometer is 1000 meters, it is used to measure distance traveled in a space platform.

## Force

### Newtons (N)

Newtons measure the amount of forceful thrust of a space platform being moved by thrusters. This can be increased by adding more thrusters. More force can add damage to asteroids colliding with a platform, but the asteroids will, in turn, damage the platform as well.

## Mass / Weight

Technically, weight is the force of gravity acting on an object, which is proportional to the mass of that object. Mass is measured in kilograms (kg), while weight is more properly measured in Newtons (N) or kilogram-force (kgf; 1 kgf is around 9.8 N). However, in both Factorio and everyday life, weight usually just means mass and is measured in kilograms. In Factorio, most things have weight, but space platforms Space Age  floating weightlessly in space are said to have mass instead. (more)

### Kilograms (kg)

In Space Age Space Age , the rocket silo can launch a rocket with a payload of at most 1000 kg, which is referred to as its maximum lift weight. Each item type has a defined weight, and its rocket capacity is 1000 kg divided by that weight, rounded down. As a rule of thumb, the more complex the item, the heavier it is. Some items are too heavy for a rocket.

### Tons (t)

A single ton is 1000 kilograms. The mass of a space platform is given in tons: each space platform foundation tile adds 0.2 tons. Other items or buildings on the platform do not affect its mass. The bigger the platform's size, the more mass it will accumulate. The larger the mass of a platform, the harder it is for thrusters to move it to its destination.

## Logistics

### Throughput

Items per time, or fluid-units per time. A unit measurement is

items / game-minute

#### Belts

Throughput = speed × density

For comparison: A transport belt transports normally about 900 items per in-game minute. A fast transport belt up to 1800 items/min and express transport belt nearly 2700 items / min.
See physics of transport belts for more information.

#### Logistic robots

Throughput depends on the distance, the number of robots and their item-stacksize. Let's assume a robot can travel 1 tile per second and can transport only one item at once. It needs also to return. Then this robot can transport ½ item per second. If you use 2 you can transport 1 item per second. If you double the distance, we are again at ½ item per second.

#### Trains

Items per train is the sum of all wagons' capacity (40 stacks for cargo wagon, 50000 fluid for fluid wagon & 100 shells for artillery wagon)

Top speed (later referred to as S) and acceleration (later referred to as A) depend on fuel type and train weight, for a coal-powered single locomotive without wagons they are 72 tiles/s and 9.26 tiles/s/s.

After some threshold the top speed starts decreasing linearly as train mass increases; acceleration is proportional to amount of locomotives pointing towards the travel direction and inversely proportional to train mass; deceleration is proportional to amount of wagons + amount of locomotives, inversely proportional to train mass, and affected by braking force (research) (train mass is the sum of all wagon and locomotive masses; see detailed info on wagon masses on locomotive, cargo wagon, fluid wagon, and artillery wagon pages).

Warning: The following calculations assume deceleration = acceleration and do not account for red lights.

Travel time is

(2S / A) + (distance - 4 * S2 / A) / S

if the stations are far enough for the train to achieve full speed. If they are closer than that, the time is

2 * sqrt(distance / A)

Since a train has to make a trip back to load, the total throughput is

items per train / (2 * travel time)

### Capacity

Basically items per transport unit. This depends in many cases on the item type you use. A cargo wagon has a capacity of 40 stacks. Stack size depends on the item type so this means that it can hold 2000 items for ore, or 4000 for steel or copper plates.

### Density

Measured in items per tile.

An item, that lays on ground has the size of 0.28 tiles2. On one tile we can place 12.752041 items, which means, that we can put in the best case 12 items on one tile.

#### Belts

For belts this is the same: We have two lanes on a belt, 4 items per lane or 8 item on one belt.

On belts there comes also another thing into play: Compression. Good compression is, when you fill a belt so, that you come to the maximum density and so to the maximum throughput.
See also physics of transport belts for more information.

### Stacks/chests

On the first glance, it is simple: A chest has the size of one tile. You have X number of stack in a chest, where you can put Y numbers of items into each, so the density is simply X × Y.

The thing changes, if you use mods, that add chest-like transport boxes, which enables to pack/box items.
