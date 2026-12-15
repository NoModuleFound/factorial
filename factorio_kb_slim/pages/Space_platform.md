---
title: Space platform
url: https://wiki.factorio.com/Space_platform
categories: English page, Space
---

Space Age  Space Age expansion exclusive feature.

Space platform Space platform example provided by Wube in Friday Facts #381 - Space Platforms

Space platforms are factories that can be built in space. Each space platform is a self-contained factory supported by a space platform hub.

## Purpose

Broadly speaking, there are three purposes which space platforms might serve:

- To craft recipes that can only be crafted in space, such as manufacturing space science packs.

- To transport players and items between planets.

- To collect and process asteroids.

## Creation and deletion

Space platforms are created by loading a space platform starter pack into a rocket and pressing the button to create a new space platform. Alternatively, players may order the creation of a space platform from the remote view through the list on the top-left corner of the screen, in which case the necessary space platform starter pack is treated as a request from a not-yet-existing space platform around the specified planet. Either way, players are then allowed to name their new space platform. Note that space platforms can later be renamed from the menus of their space platform hubs.

Platforms can be deleted. After confirming that the platform is to be deleted, the deleted platform goes into a queue, which is shown at the bottom of the platform list in the remote view. Should the player regret their decision, then this gives five minutes to decide if they want to undo the removal of the platform before it is permanently deleted.

If the platform hub is destroyed, the entire space platform and all of its contents are lost. If any player is aboard when this happens, the player will respawn at the last planet they were at before going to space.

## Construction

Unlike planetary surfaces, space platforms can only be edited by using the remote view. Therefore, players will order the construction of a space platform by placing ghosts. Instead of construction robots being used for constructing the space  platform, the platform itself will automatically construct ghost entities and move ghost items to and from the platform hub as soon as materials are available and these actions are not obstructed. If the necessary materials are not available, they will be automatically requested from the planet where the space platform is stationed, if the appropriate option is enabled in the platform's logistic requests section.

A newly-created space platform consists of a 10×10 square of space platform foundation with a space platform hub in its center, all surrounded by empty space. Unlike most buildings, the space platform hub cannot be removed, and its destruction directly results in the loss of the entire space platform.

As nothing can be built on empty space, the platform must first be expanded with more space platform foundation. The platform's foundation must consist of a single connected area with no detached islands, and holes of empty space surrounded by foundation are not allowed. Should these rules be broken, then the violating tiles will not be built or removed before the issue is resolved.

Asteroid collectors and thrusters can only be built on the edge of the platform. In particular, thrusters can only be built on the southern edge, and no foundation can be built within the rectangular area extending from the southern edge of the thruster for 82 tiles.

The entire platform surface functions as an electric network, so space platforms do not need any power poles. Power poles can nonetheless be built to carry circuit network wires across long distances.

### Placement restrictions

Some entities cannot be placed on space platforms:

- Chests and landing pad unloading bays cannot be placed on platforms. The main storage structure is the platform hub, which can be extended with cargo bays.

- Robots and roboports do not function in space, and no railway entities can be placed. (Construction robots are not needed anyway: in addition to building entities, the hub will automatically use repair packs as needed.)

- Burner devices cannot be placed on platforms. According to FFF-381, this is to add "a bit of realism as there's no atmosphere in space".

- Space platforms have particular surface conditions, so other buildings which have restrictions may not be placed on them. This is the same as for any other surface.

Technically, all the restrictions above are based on surface conditions. For example, rails require a minimum level of gravity, and burners require a minimum atmospheric pressure, both of which are lacking in space.

Additionally, pairs of underground belts and pipes to ground will not connect across empty space. Foundation is required for every tile they pass through.

### Maximum platform size

The space platform can be as large as desired, but it may only extend up to 200 tiles north from the center of the space platform hub.

## Transport between planets and space platforms

To transport players and items between a planet's surface and a space platform, the space platform must be stationed in orbit around the planet.

Items are delivered up to a platform by launching a rocket from a rocket silo. This can be done in one of three ways:

- Filling the rocket manually or by using inserters, then manually sending the rocket towards the space platform by using the rocket silo's menu. This method allows sending rockets with several different types of items inside the same rocket, but cannot be automated.

- Assigning logistic requests to the space platform hub, then filling a rocket with items of a type that is being requested, either manually or using by inserters. The rocket will then launch automatically. Only one type of item may be sent per rocket using this method.

- Assigning logistic requests to the space platform hub while having a rocket silo set to request items from the logistic network. This allows logistic robots to fill the rocket automatically, and the rocket will launch automatically when full. Only one type of item will be sent per rocket.

The space platform hub will automatically request any items that are needed for construction of the platform. Automatic requests can receive items from any planet, whereas manual requests will only be fulfilled at one planet specified by the player. For manual requests, it is also possible to set a custom minimum payload per rocket instead of only accepting full rockets.

Items can be sent to a planet orbited by a space platform in one of two ways:

- Manually moving items into the platform hub's orbital drop slots.

- Assigning logistic requests to a planet's cargo landing pad.

The items will then be carried to the planet's surface by cargo pods. If the planet has a cargo landing pad, then the cargo pods will go there, placing their payloads directly inside the cargo landing pad's inventory (spilling the items if the cargo landing pad is already full). Otherwise, the cargo pod will land at a random location near the planet's spawn point. Landed cargo pods will wait for players to collect their payloads, and are automatically destroyed when emptied.

Unlike transfers from a planet's surface to a space platform, transfers from space platforms to planetary surfaces come at no material costs despite the appearance of a cargo pod.

## Transport between space platforms

Any platform can be configured to "Provide materials to other platforms" via the hub interface. It will then try to fulfill any logistic requests on other platforms in the same orbit. For fine-grained control, indiviual requests on the receiving end can be configured to import from the planet, platforms in orbit, or both.

Transfers happen via the same 10-slot pods as those used for orbital drops, also for no cost; however, unlike orbital drops, platform-to-platform transfers cannot be done manually.

## Passengers

Characters can travel to space platforms by riding a rocket, and can likewise leave the platform in a cargo pod.

One character traveling to a space platform takes up an entire rocket, and is not allowed to carry any items in their inventory, except for their equipped weapons and armor (but not ammunition). All other items must be transferred to the space platform hub in separate rockets.

Players aboard space platforms are locked inside the space platform hub, unable to move. The player is therefore locked into remote view until they drop their character to a planetary surface. Note that there is no way to access a player's inventory while in this state.

Biter eggs and pentapod eggs that spoil on the platform (either in the hub or on a belt) produce enemy entities like normal. These enemies do not suffocate, nor are they damaged by the environment. They will attack nearby structures as normal.

## Travel

Space platforms with one or more thrusters are able to perform voyages between different space locations, such as planets. The more thrusters that are installed on a platform, the faster the platform can get to its destination, but this also causes asteroids to appear faster and threaten the platform. When the thrusters are stopped while in mid-destination, the platform will slow down to a minimum speed, towards the destination it's closer to via gravitational pull.

### Mass

Platform mass depends on how many space platform foundation tiles the platform has. Each tile of space platform foundation has a mass of 200kg or 0.2 tons. The space platform hub itself has a mass of 40 tons. Aside from the hub itself, buildings on the platform do not confer extra mass to the platform, save for the space platform foundation under them. This includes extra cargo bays.

### Interplanetary schedules

Travel between planets can be automated, in a manner similar to using trains. Clicking on the space platform hub will bring up its GUI. Individual planets can be added to the platform's schedule by clicking the "add station" button. A popup will appear with all currently unlocked space destinations. When one is selected, another button appears for selecting a wait condition from a drop-down list. Like trains, wait conditions are used to tell the platform when to leave the planet's orbit. If no wait condition is selected, the platform will continue to its next stop, if one exists. One can also select if the platform will unload cargo at a planet. If this option is deselected, platforms will not drop any items down to planets automatically.

Space station hub gui The space platform's GUI. There is one station set for the solar system edge.

When set to "automatic" mode, the platform will automatically fly to the designated planet. If attempting to travel to a planet that the current location has no direct route to, the platform will fill in any gaps along the way. For example, attempting to fly from Vulcanus to Fulgora will have the platform automatically fly to Nauvis first.

There are 12 types of wait conditions, many of them unique to space platforms:

- All requests satisfied: All requests from the current planet have been satisfied.

- Any request not satisfied: At least one request from the current planet is not satisfied.

- Any request zero: At least one request (from anywhere, including from no planet at all) is at zero on the platform.

- Circuit condition: A condition is met from the circuit network (as seen by the hub).

- Damage taken: The platform has received a certain value of damage, defaulting to 1,000.

- Inactivity: No items were received or dropped out of the hub for the specified amount of seconds.

- Item count: The hub contains a specific amount of a certain item.

- Passenger not present: No players are present on the platform.

- Passenger present: At least one player is present on the platform.

- Request not satisfied: A specific request from the current planet is not satisfied. Items not requested cannot be set.

- Request satisfied: A specific request from the current planet is satisfied. Items not requested cannot be set.

- Time passed: The specified number of seconds have elapsed since the platform arrived at its current location.

Additionally, platforms can make use of schedule interrupts, which behave exactly like trains. There is also an interrupt condition not present in the wait conditions list:

- Any planet import zero: Any of a specific planet's imports are not satisfied.

The one exception to wait conditions is when traveling to the shattered planet. When this is selected, the wait condition becomes a "fly condition". Whatever condition is set will trigger while en-route to the shattered planet as if the platform was already stopped there. This is because the player is not intended to actually reach the shattered planet (though it is possible), and so the fly condition becomes a way to easily turn the platform around at a certain time.

If the platform hub is connected to a circuit network outside the hub, the following options are available:

- Read contents: The hub will output its contents to the circuit network.

- Send to platform: Any signals on the circuit network will be passed to the scheduler for use in "Circuit condition" wait conditions.

- Read moving from: The platform will output the planet of departure with a value of 1.

- Read moving to: The platform will output the current destination planet with a value of 2.

- The "from" and "to" signals are both output when waiting at a planet, so if both signals are activated, a signal value of 3 indicates a stationary platform.

- Read speed: The platform will output its current velocity, by default with the Signal-V signal.

- A speed signal will only be 0 when stopped at a planet. If a platform is stopped between planets, it will slowly drift into orbit of the nearest planet, giving the signal a value of 10 or -10.

- Read damage taken: The platform will output the amount of damage taken in the current trip, by default with Signal-D signal.

## Asteroids

  Main article: asteroids

Space platforms regularly encounter asteroids.

The smallest asteroids are called "chunks". Chunks can be collected by asteroid collectors and processed into various raw materials by crushers. Among other uses, it is possible to convert these materials into thruster fuel and thruster oxidizer.

Asteroids larger than chunks may also appear. They cannot be grabbed by asteroid collectors, and will damage the space platform upon impact. They can be broken into multiple smaller asteroids by reducing their health to 0 with turrets. This is done repeatedly until they become chunks.

During voyages, the number and relative velocity of asteroids increases proportionally to the platform's speed. Different locations contain different amounts of each type of asteroid, and routes between locations may vary these numbers over the course of a journey. For example, only chunks will appear when in stationary orbit around Nauvis, thus providing a safe building environment free of larger asteroids that may damage the platform.

## Access to basic resources

- Water can be obtained from oxide asteroid chunks via oxide asteroid crushing and ice melting.

- Stone is not obtainable and must be brought up from planets.

- Iron ore can be obtained from metallic asteroid chunks via metallic asteroid crushing.

- Copper ore can be obtained from metallic asteroid chunks via advanced metallic asteroid crushing.

- Coal can be obtained from carbonic asteroid chunks via coal synthesis by using carbon and sulfur from advanced carbonic asteroid crushing.

- Crude oil is not obtainable. However:

- Sulfur can be obtained via advanced carbonic asteroid crushing.

- Heavy oil can be obtained via simple coal liquefaction using calcite obtained from advanced oxide asteroid crushing.

## Achievements

Achievements | Reach for the stars Create a space platform.

## Gallery

- Space platform seen on the expansion's title screen.

Space platform seen on the expansion's title screen.

## History

- 2.1.7:

- Space platform hub can set requests from circuit network.

- Orbital requests can be set to import from any planet.

- Orbital requests can request from other space platforms.

- Added logic to batch small platform requests into one rocket and use mixed rockets which are filled manually (or with inserters) for automated launches.

- 2.0.23:

- Added an error message when manually trying to launch a rocket to a full space platform.

- Changed space platforms to not delete items on the ground when deconstructing them.

- 2.0.14:

- Deletion of space platforms requires confirmation.

- 2.0.7:

- Introduced in Space Age Space Age expansion.

## Images
- images/Space platform.jpg — Space platform
- images/Space station hub gui.png — Space station hub gui
- images/Signal-V.png — Signal-V
- images/Signal-D.png — Signal-D
- images/Space platform titlescreen.jpg — Space platform seen on the expansion's title screen.
