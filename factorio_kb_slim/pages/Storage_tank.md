---
title: Storage tank
url: https://wiki.factorio.com/Storage_tank
categories: English page, Logistics, Storage
---

This article is about the liquid storage container. For the armored combat vehicle, see Tank.

| Storage tank

Storage tank entity

Recipe
Time 3 + Iron plate 20 + Steel plate 5 → Storage tank 1
Total raw
Time 3 + Iron plate 20 + Steel plate 5
Map color
Fluid storage volume | | Normal quality | 25000 Uncommon | 32500 | Rare | 40000 Epic | 47500 | Legendary | 62500
| Normal quality | 25000
Uncommon | 32500 | Rare | 40000
Epic | 47500 | Legendary | 62500
Health | | Normal quality | 500 Uncommon | 650 | Rare | 800 Epic | 950 | Legendary | 1250
| Normal quality | 500
Uncommon | 650 | Rare | 800
Epic | 950 | Legendary | 1250
Stack size | 50
Space Age Rocket capacity | 50
Dimensions | 3×3
Mining time | 0.5
Prototype type | storage-tank
Internal name | storage-tank
Required technologies
Fluid handling (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting
Ingredient of
Fluid wagon

Object description

The storage tank is a building that can store up to 25,000 units of a fluid. It is a passive storage — it has no input and no output, essentially acting as volume increase of the pipe segment it is connected to.

## Usage

The storage tank is often used to store raw materials and excess products from oil processing, allowing a refinery to run without interruptions. It can be used as short term buffer to keep up throughput for high volume recipes such as acid neutralisation Space Age  and steam condensation Space Age  to avoid the machines getting full or empty. It can also be connected to the circuit network, sending the fluid contents as a signal to the network.

Storage tanks are part of the fluid segment they are connected to, so they are always filled to the same percentage of capacity as the pipes that lead to it. As there is no real flow in the pipes, a storage tank is always filled evenly with the segment it is connected to, regardless of how far away an inflow is. If there are multiple storage tanks connected to the same pipe segment, they all have exactly the same fill state.

The fluid inside the storage tank can be destroyed by flushing the storage tank or the whole fluid system in the GUI, or by mining and rebuilding the storage tank. The storage tank can be emptied without destroying the contained fluid by draining it with a pump. Mining a storage tank will send its contents to the next nearest storage tanks, if the fluids match.

## Usage as "Energy-tank"

  See also: Steam tanks as power storage

Storage tanks can also be used as a replacement for accumulators. If steam consumption by steam engines or turbines changes a lot over a daily cycle (for example due to solar panels or laser turrets), storage tanks can be filled with steam during low power usage and then emptied during heavy load.

A storage tank filled with heat exchanger 500°C steam stores around 2.4GJ; a storage tank filled with boiler 165°C steam stores 750MJ.

### Calculations

- 1 Storage tank can store 25,000 units of 500ºC steam.

- 1 Steam turbine can output 5,820kW = 5,820kJ/s using 60 units of 500ºC steam/s.

- 1 Storage tank can keep 1 steam turbine working at full capacity for 25,000 ∕ 60 ≈ 416.6667s

- A Storage tank can store up to 25,000 ∕ 60 × 5,820 = 2,425,000kJ using 500ºC steam.

- 1 Storage tank can store 25,000 units of 165ºC steam.

- 1 Steam engine can output 900kW = 900kJ/s using 30 units of 165ºC steam/s.

- 1 Storage tank can keep 1 steam engine working for 25,000 ∕ 30 ≈ 833.3333s

- A Storage tank can store up to 25,000 ∕ 30 × 900 = 750,000kJ using 165ºC steam.

## Gallery

- The storage tank's GUI with the ability to clear the contained fluid.

The storage tank's GUI with the ability to clear the contained fluid.

- Four storage tanks linked together to form a large storage facility.

Four storage tanks linked together to form a large storage facility.

## History

- 2.1.7:

- Storage tank fluid volume increases with quality.

- Added circuit network reads for pipeline contents and fluid temperature to pipes, pipes to ground, and storage tanks.

- Added an interface setting to disable visualization of fluid pipelines when holding a fluid-related entity.

- Added a checkbox and a hotkey (unbound by default) to visualize fluid pipelines that an entity is a member of.

- Fluid pipeline visualization when holding a fluid-related entity will only show in alt mode.

- Removed automatic fluid pipeline visualization on entity hover. Use the pipe GUI or the configurable hotkey to persistently visualize specific pipelines instead.

- 0.15.7:

- Reduced the mining time of the storage tank from 3 seconds to 1.5 seconds.

- 0.15.0:

- Multiplied all fluid amounts by 10.

- 0.13.12:

- Fluid icon now scales with size of tank.

- 0.12.0:

- Liquid inside can be seen through a small window.

- Now connectible to the circuit network.

- 0.9.1:

- Storage tank has 2.5 times bigger capacity (25000 litres) and takes longer to mine.

- 0.9.0:

- Introduced

## See also

- Fluid system

## Images
- images/Storage tank entity.png — Storage tank entity
- images/Time.png — Time
- images/Storage tank GUI.png — The storage tank's GUI with the ability to clear the contained fluid.
- images/Storagetank.png — Four storage tanks linked together to form a large storage facility.
