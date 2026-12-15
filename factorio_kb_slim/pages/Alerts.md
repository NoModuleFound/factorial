---
title: Alerts
url: https://wiki.factorio.com/Alerts
categories: English page, GUI
---

Steel furnace warning icon
Alerts and warning icons are notifications and status indicators that inform players about potential issues with their factory.

Alerts display to the right of the quickbar and some play a sound. They globally inform players of the status of the factory, including missing construction material or entities being destroyed. Alerts last between 5 and 30 seconds depending on the type (see the table below). Custom alerts can be displayed using programmable speakers.

Alerts can be clicked to show the position of the entity which caused the alert in remote view. Hovering over an alert enlarges the associated alert icons on the map and shows arrows on the screen edges that point to the positions of the entities that caused the alert.

Warning icons are shown directly on a given entity and indicate its status, such as low power or low ammunition. They last until the object's status changes.

## Configuration of alerts

Alert types can be toggled and muted from the alert configuration button above the minimap. This GUI can also be opened with the /alerts command in the console. The /alerts command does not disable achievements.

Additionally, the command can be used with arguments to configure the alerts without using the GUI. The command's syntax is

/alerts <enable/disable/mute/unmute> <alert type>

Available alert types are: entity_destroyed, entity_under_attack, not_enough_construction_robots, no_material_for_construction, not_enough_repair_packs, platform_tile_building_blocked, turret_out_of_ammo, turret_fire, custom, no_storage, train_out_of_fuel, train_no_path, no_platform_storage, collector_path_blocked, unclaimed_cargo, no_roboport_storage, and pipeline_overextended.

## List of alerts

Alert | Type | Description | Duration
Danger-icon | entity_under_attack | X objects are being damaged. | 10 seconds
Destroyed-icon | entity_destroyed | X objects were destroyed. | 30 seconds
Fuel-icon-red | train_out_of_fuel | Train out of fuel. | 5 seconds
No-building-material-icon | no_material_for_construction / fluid_mixing | X objects are missing the material for construction. / X objects can't be constructed due to fluid mixing. | 10 seconds
No-storage-space-icon | no_storage | Not enough logistic network storage space available. | 5 seconds
Not-enough-construction-robots-icon | not_enough_construction_robots | X objects are missing construction robots. | 10 seconds
Not-enough-repair-packs-icon | not_enough_repair_packs | X objects are missing repair packs. | 10 seconds
Warning-icon | turret_fire | X turrets are engaged with the enemy. | 5 seconds
(Any) | custom | (Any message from a programmable speaker.) | 10 seconds

## List of warning icons

Icon | Description
Ammo-icon-red | This turret is missing ammunition.
Fuel-icon-red | This object is missing fuel.
Fluid-icon-red | This object is missing fluid.
Pipeline-disabled-icon | This pipeline is overextended.
Electricity-icon-red | This object's power is low.
Recharge-icon | This object's battery (internal energy buffer) is low.
Resources-depleted-icon | This mining drill has depleted all nearby resources.
Electricity-icon-unplugged | This power consumer is not connected to a power generator. This power generator is not connected to a power consumer.
Too-far-from-roboport-icon | This logistic chest is outside the reach of a roboport.
No-roboport-storage-space-icon | This roboport has no space available.
Logistic-delivery | This object is missing material for construction.
No-path-icon | This train has no valid path to its destination.
Destination-full-icon | This train's destination is disabled or full. (See train stop limits and circuit network.)
Asteroid-collector-path-blocked-icon | This asteroid collector's Space Age arms are blocked.
Endangered-by-lightning-red | This object is under severe threat by lightning on Fulgora Space Age .
Nutrients-icon-red | This biochamber is missing nutrients Space Age .
Food-icon-red | This captive biter spawner is missing bioflux Space Age .
Frozen-icon | This object is frozen on Aquilo Space Age .
Endangered-by-lightning | This object is not protected from lightning on Fulgora.
No-platform-storage-space-icon | This space platform Space Age has no space available.
Unclaimed-cargo-icon | This cargo pod Space Age has unclaimed items.

## History

- 2.1.18:

- Added side button for opening alerts configuration GUI.

- 2.1.13:

- Added an alert when an expansion base is built in a chunk with active radar coverage.

- 2.1.7:

- Added a GUI to the /alerts command.

- 2.0.7:

- Disabled the turret shooting alert by default.

- Added a new alert for construction and logistic robots that can't find free space in a roboport.

- Added a new alert for trains failing to pathfind to their target.

- Added a new alert for turrets running out of ammunition. It only sounds once right when the ammo is used up.

- Alert gui now shows an interactive list of recent alerts. (Friday Facts #400)

## Images
- images/gif_sheets/Steel furnace warning icon.jpg — Steel furnace warning icon [animation: contact sheet of frames]
- images/Danger-icon.png — Danger-icon
- images/Destroyed-icon.png — Destroyed-icon
- images/Fuel-icon-red.png — Fuel-icon-red
- images/No-building-material-icon.png — No-building-material-icon
- images/No-storage-space-icon.png — No-storage-space-icon
- images/Not-enough-construction-robots-icon.png — Not-enough-construction-robots-icon
- images/Not-enough-repair-packs-icon.png — Not-enough-repair-packs-icon
- images/Warning-icon.png — Warning-icon
- images/Ammo-icon-red.png — Ammo-icon-red
- images/Fluid-icon-red.png — Fluid-icon-red
- images/Pipeline-disabled-icon.png — Pipeline-disabled-icon
- images/Electricity-icon-red.png — Electricity-icon-red
- images/Recharge-icon.png — Recharge-icon
- images/Resources-depleted-icon.png — Resources-depleted-icon
- images/Electricity-icon-unplugged.png — Electricity-icon-unplugged
- images/Too-far-from-roboport-icon.png — Too-far-from-roboport-icon
- images/No-roboport-storage-space-icon.png — No-roboport-storage-space-icon
- images/Logistic-delivery.png — Logistic-delivery
- images/No-path-icon.png — No-path-icon
- images/Destination-full-icon.png — Destination-full-icon
- images/Asteroid-collector-path-blocked-icon.png — Asteroid-collector-path-blocked-icon
- images/Endangered-by-lightning-red.png — Endangered-by-lightning-red
- images/Nutrients-icon-red.png — Nutrients-icon-red
- images/Food-icon-red.png — Food-icon-red
- images/Frozen-icon.png — Frozen-icon
- images/Endangered-by-lightning.png — Endangered-by-lightning
- images/No-platform-storage-space-icon.png — No-platform-storage-space-icon
- images/Unclaimed-cargo-icon.png — Unclaimed-cargo-icon
