---
title: Locomotive
url: https://wiki.factorio.com/Locomotive
categories: English page, Logistics, Railway, Rolling stock
---

| Locomotive

Locomotive entity

Recipe
Time 4 + Electronic circuit 10 + Engine unit 20 + Steel plate 30 → Locomotive 1
Total raw
Time 16.5 + Copper plate 15 + Engine unit 20 + Iron plate 10 + Steel plate 30
Map icon | Locomotive map icon
Storage size | 3 (fuel only)
Health | | Normal quality | 1000 Uncommon | 1300 | Rare | 1600 Epic | 1900 | Legendary | 2500
| Normal quality | 1000
Uncommon | 1300 | Rare | 1600
Epic | 1900 | Legendary | 2500
Resistances | Acid: 3/20% / Explosion: 15/30% / Fire: 15/50% / Impact: 50/60% / Physical: 15/30%
Stack size | 5
Space Age Rocket capacity | 5 (1 stack)
Dimensions | 2×6
Energy consumption | | Normal quality | 600 kW Uncommon | 720 kW | Rare | 840 kW Epic | 960 kW | Legendary | 1.2 MW (burner)
| Normal quality | 600 kW
Uncommon | 720 kW | Rare | 840 kW
Epic | 960 kW | Legendary | 1.2 MW
Mining time | 0.5
Weight | 2000
Prototype type | locomotive
Internal name | locomotive
Required technologies
Railway (research)
Boosting technologies
Braking force (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting
Valid fuel
Wood Coal Solid fuel Rocket fuel Nuclear fuel

Object description

The Locomotive is the engine for movement of trains over tracks. Trains are useful for moving large amounts of items over large distances. With the Space Age expansion, locomotives can also utilize elevated rails, which are rails built off of a rail ramp, allowing trains to freely drive over obstacles on the ground.

Locomotives are also good vehicles for the player to reach fixed destinations, as they are considerably faster than the car or tank.  Naturally, they do not have the same freedom of movement, as they are confined to the track. They can be set up to travel automatically between train stops, or be controlled manually, even if the player is in a cargo wagon attached to the train instead of the locomotive itself. Automatic trains can also use rail signals and rail chain signals to designate different or changing paths on a railway, as well as manage multiple trains on multiple or intertwining tracks.

Locomotives are burner devices and require fuel to run; the more powerful the fuel used, the faster the locomotive's acceleration and top speed will be. Solid fuel, rocket fuel and nuclear fuel will give +20%, +80% and +150% acceleration respectively, and provide +5%, +15% and +15% for top speed respectively. Multiple locomotives can be used on a single train to increase its speed. If a locomotive has no fuel, it can still be moved manually, albeit very slowly.

While locomotives can be assembled by hand, the engine unit for it requires automated construction to build, so it cannot be built from raw materials by hand. The color of the locomotive can be customized.

## Connecting/Disconnecting a locomotive

Locomotive gui Locomotive GUI

To connect locomotives, cargo wagons, or fluid wagons to each other, either place the cars next to each other on the track (there will be an outlined green connection), or connect an already existing disconnected car by driving the locomotive near the car and press G by default. To disconnect the last car in a train, press V by default.

## Defense

A locomotive in transit can usually crash through everything in its way (including biters, other vehicles, and the player). However, if the locomotive is moving too slowly, or the target is too tough, it will stop the train instead. Once stopped, the train will continually do damage if trying to accelerate. If the locomotive hits an enemy, the enemies will fight back and try to destroy the train and the rails.

Construction robots are a good way to automatically repair damage at train stations.

Train kills biters Train killing three big biters.

## Speed calculations

The maximum speed that a locomotive can get to depends on the train that it is pulling. The speed of an accelerating, fully fueled, train is calculated every tick by the game with the following formula:

train_speed = max(0, abs(train_speed) - train_friction_force ÷ train_weight)
train_speed = train_speed + (10 × number_of_locomotives_in_moving_direction × fuel_acceleration_bonus ÷ train_weight)
train_speed = train_speed × (1 - air_resistance_of_front_rolling_stock ÷ (train_weight ÷ 1000))

train_friction_force is the total friction of a train, a sum of frictions contributed by each entity.
train_weight is the total weight a train, a sum of weights of each entity.
The air_resistance_of_front_rolling_stock is air resistance for the entity at the head of a train.
The calculated train_speed is also capped to max_speed = 1.2 * fuel_top_speed_multiplier.

When braking:

train_speed = max(0, abs(train_speed) - train_braking_force ÷ train_weight)

train_braking_force is the total braking force of a train, a sum of braking forces contributed by each entity, multiplied by (1+technology_breaking_bonus).

The values of friction, weight, brake and air resistance for every entity (found in their prototypes, file trains.lua):

Entity | weight | air_resistance | friction_force | braking_force
Locomotive | 2000 | 0.0075 | 0.5 | 10
Cargo wagon | 1000 | 0.01 | 0.5 | 3
Fluid wagon | 1000 | 0.01 | 0.5 | 3
Artillery wagon | 4000 | 0.015 | 0.5 | 3

As you can see, air resistance incentivizes to put a locomotive at the head of a train since it has 25% less resistance than a cargo wagon.

## Fuel duration (in seconds)

Note that trains throttle their burn rate when they reach max speed, extending the life of their fuel. That means the fuel duration listed below is the minimum time the fuel can last.

1 item of | Burning time in seconds
Wood Wood | 3.33
Coal Coal | 6.67
Solid fuel Solid fuel | 20
Rocket fuel Rocket fuel | 166.67
Nuclear fuel Nuclear fuel | 2016.67

## Driving controls

These are the default bindings, they can be changed in the Settings menu.

Command | Keyboard and mouse | Controller
Enter/Exit | ENTER | ZR + X
Accelerate | W | Use left joystick
Decelerate/Reverse | S | Use left joystick
Pick which fork to take at junction (left, right) | A,D | Use left joystick
Connect/Disconnect train | G,V | Not set

When using a controller, such as on the Nintendo Switch, the behaviour of the left joystick in vehicles can be switched between two modes:

- Relative vehicle driving mode (default): Moving the stick in a direction will make vehicles automatically turn and accelerate to that side of the screen.

- Absolute vehicle driving mode: Moving the stick up/down will make vehicles accelerate/brake. Moving the stick left/right will make vehicles turn in that direction.

## Space Age Quality

Quality further improves the locomotive in terms of speed and acceleration:

[table] Max Speed (km/h)
Locomotive Locomotive | Wood Wood / Coal Coal | Solid fuel Solid fuel | Rocket fuel Rocket fuel / Nuclear fuel Nuclear fuel
¹ | Normal | Uncommon | Rare | Epic | Legendary | Normal | Uncommon | Rare | Epic | Legendary
Normal | 259 | 272 | 276 | 280 | 284 | 291 | 297 | 310 | 321 | 333 | 356
Uncommon | 267 | 280 | 284 | 288 | 292 | 300 | 307 | 319 | 331 | 343 | 367
Rare | 275 | 289 | 293 | 297 | 301 | 309 | 316 | 329 | 341 | 353 | 378
Epic | 283 | 297 | 301 | 306 | 310 | 318 | 325 | 338 | 351 | 364 | 389
Legendary | 298 | 313 | 317 | 322 | 326 | 335 | 342 | 356 | 370 | 383 | 410

[table] Acceleration (kW)
Locomotive / Locomotive | Wood Wood / Coal Coal | Solid fuel Solid fuel | Rocket fuel Rocket fuel | Nuclear fuel Nuclear fuel
¹ | Normal | Uncommon | Rare | Epic | Legendary | Normal | Uncommon | Rare | Epic | Legendary | Normal | Uncommon | Rare | Epic | Legendary
Normal | 600 | 720 | 756 | 792 | 828 | 900 | 1080 | 1224 | 1368 | 1512 | 1800 | 1500 | 1770 | 2040 | 2310 | 2850
Uncommon | 720 | 864 | 907 | 950 | 994 | 1080 | 1296 | 1469 | 1642 | 1814 | 2160 | 1800 | 2124 | 2448 | 2772 | 3420
Rare | 840 | 1008 | 1058 | 1108 | 1159 | 1260 | 1512 | 1713 | 1915 | 2116 | 2520 | 2100 | 2478 | 2856 | 3234 | 3990
Epic | 960 | 1152 | 1209 | 1267 | 1324 | 1440 | 1728 | 1958 | 2188 | 2419 | 2880 | 2400 | 2832 | 3264 | 3696 | 4560
Legendary | 1200 | 1440 | 1512 | 1584 | 1656 | 1800 | 2160 | 2448 | 2736 | 3024 | 3600 | 3000 | 3540 | 4080 | 4620 | 5700

1: When used as fuels, wood and coal get no changes from quality.

[table] Fuel duration (s)
Locomotive Locomotive | Wood Wood | Coal Coal | Solid fuel Solid fuel | Rocket Fuel Rocket fuel | Nuclear fuel Nuclear fuel
Normal | 3.3 | 6.7 | 20.0 | 166.7 | 2017
Uncommon | 2.8 | 5.6 | 16.7 | 138.9 | 1681
Rare | 2.4 | 4.8 | 14.3 | 119.0 | 1440
Epic | 2.1 | 4.2 | 12.5 | 104.2 | 1260
Legendary | 1.7 | 3.3 | 10.0 | 83.3 | 1008

Note that higher quality locomotives and fuels effectively last longer than the table above implies.
Locomotives throttle their burn rate when they reach max speed, and because of the increased vehicle acceleration bonus from quality they spend less time accelerating and more time at max speed.

For quality locomotives the acceleration bonus outweighs the increased fuel consumption meaning they are more fuel efficient. Marginally beneficial when pulling a light train_weight and very beneficial when pulling a train_weight that's otherwise too heavy.

For quality fuels both the better top speed and acceleration increased the total distance locomotives can travel, effectively increasing the locomotives fuel efficiency.

[table] Distance traveled (km) ²
Locomotive Any quality ³ | Wood Wood / Coal Coal | Solid fuel Solid fuel | Rocket fuel Rocket fuel | Nuclear fuel Nuclear fuel
Any quality | Normal | Uncommon | Rare | Epic | Legendary | Normal | Uncommon | Rare | Epic | Legendary | Normal | Uncommon | Rare | Epic | Legendary
21 | 78 | 82 | 86 | 90 | 96 | 401 | 456 | 434 | 566 | 575 | 321 | 381 | 439 | 498 | 616

2: The distance traveled was measured in-game for each quality of locomotive and fuels, by counting the number of laps a single locomotive with a full stack of fuel could complete along a short track. See this screenshot of the testing setup.

3: Testing showed that, given the same fuels, a higher quality locomotive will not reach further than a normal one (only get there faster).

## Achievements

Locomotives are directly connected to the following achievements:

Achievements | Getting on track Build a locomotive.

Achievements | Getting on track like a pro Build a locomotive within the first 90 minutes of the game.

Achievements | Watch your step Get killed by a moving locomotive.

## Gallery

- The player among different colored locomotives.

The player among different colored locomotives.

## History

- 2.1.7:

- Quality impacts locomotive speed and acceleration.

- Locomotives will auto-pull fuel from passengers if needed.

- 2.0.7:

- Locomotive sounds overhauled.

- 0.17.0:

- Locomotive fuel consumption doubled.

- 0.16.0:

- Locomotive will show train ID in its tooltip. The ID can be used in circuit network conditions.

- 0.15.19:

- Locomotive snaps to a train stop when placing the first locomotive next to the train stop.

- 0.15.7:

- Inserters will no longer take fuel from locomotives and instead will take the burnt result items if the locomotive fuel uses that system.

- 0.15.0:

- Renamed "diesel-locomotive" to "locomotive"

- 0.14.0:

- Added support for equipment grids in locomotives.

- 0.13.0:

- New locomotive graphics.

- Can now be colored.

- Trains are now regular size in horizontal and vertical orientations.

- 0.12.1:

- Trains that are moving automatically cannot be rotated.

- 0.12.0:

- Now show contents in tooltip.

- 0.11.18:

- Increased the crafting cost of the cargo wagon and locomotive.

- Removing and merging the locomotive of a train without any additional locomotives doesn't clear the schedule anymore.

- 0.11.6:

- Copy paste can now be used for train schedules.

- 0.10.2:

- Now recalculates path on rotation.

- 0.10.0:

- Backer names are used for locomotives.

- 0.9.0:

- Recipe change

- 0.5.0:

- Train can find the path backward when it has locomotives in the back

- New locomotive graphics.

- Locomotive + wagon + rails are more expensive.

- 0.4.1:

- Smooth (precise) rolling stock placement.

- Rotating while building affects the direction of the rolling stock.

- Rolling stocks can be disconnected from both sides.

- 0.4.0:

- Locomotive uses fuel.

- Locomotive and Car are minable

- Easier riding in locomotive and car (accelerate vs. brake vs. reverse)

- Automated train transportation. Trains can be given schedule to go to Train Stops (named after backers).

- 0.2.8:

- Now shows health bar below locomotive.

- 0.2.1:

- Now emits light if active.

- 0.1.0:

- Introduced

## See also

- Railway

- Cargo wagon

- Fluid wagon

## Images
- images/Locomotive entity.png — Locomotive entity
- images/Time.png — Time
- images/Locomotive map icon.png — Locomotive map icon
- images/Locomotive gui.png — Locomotive gui
- images/gif_sheets/Train kills biters.jpg — Train kills biters [animation: contact sheet of frames]
- images/Locomotive.png — Locomotive
- images/Wood.png — Wood
- images/Coal.png — Coal
- images/Solid fuel.png — Solid fuel
- images/Rocket fuel.png — Rocket fuel
- images/Nuclear fuel.png — Nuclear fuel
- images/Quality normal.png — Normal
- images/Quality uncommon.png — Uncommon
- images/Quality rare.png — Rare
- images/Quality epic.png — Epic
- images/Quality legendary.png — Legendary
- images/Any quality.png — Any quality
- images/Trains colors.png — The player among different colored locomotives.
