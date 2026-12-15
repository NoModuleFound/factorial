---
title: Rich text
url: https://wiki.factorio.com/Rich_text
categories: English page, GUI
---

Rich text formatting allows the use of tags within most of the game's textboxes to change the visual formatting of text or to embed interactable images/entities. Predefined text tags are employed for this purpose.

## Tags

Tags are useful for sharing blueprints, marking map locations in chat or adding icons to map markers and train stations.
Ctrl+alt clicking the map or ground will automatically insert a gps tag and post it into chat.

Shift clicking most things with the console open will insert a tag for that thing into chat. The chat and many other textboxes in the game have a button on the right edge that opens an icon selector. This can be used to easily insert rich text tags of recipes, items, fluids, virtual signals and entities into the textbox.

When used in chat, the tag image will be followed by a text description, except for the img tag.
Used elsewhere only the image is shown.

Syntax | Example Input | Example Result | Description
[img=class/name] / [img=class.name] / [img=sprite-prototype-name] | [img=item.iron-plate] / [img=quantity-time] / [img=utility/played_green] | Iron plate / Time / Played green | Embeds only a small inline game graphic. The period format must be used in game save names. This tag uses sprite paths: class is any of: item, entity, technology, recipe, fluid, tile, item-group, virtual-signal, shortcut, achievement, equipment, ammo-category, decorative, space-connection, space-location, surface, airborne-pollutant, asteroid-chunk, quality, or utility name: see below sprite-prototype-name is the internal-name of a sprite prototype.
[item=name] | [item=iron-plate] | Iron plate [Item: Iron plate] | name is the internal-name of the item
[entity=name] | [entity=small-biter] | Small biter [Entity: Small biter] | name is the internal-name of the entity
[technology=name] | [technology=logistics] | Logistics (research) [Technology: Logistics] | name is the internal-name of the technology
[recipe=name] | [recipe=basic-oil-processing] | Basic oil processing [Recipe: Basic oil processing] | name is the internal-name of the recipe, usually the item name
[item-group=name] | [item-group=combat] | Item-group military [Item Group: Combat] | name is any of: logistics, production, intermediate-products, combat, fluids or signals
[fluid=name] | [fluid=water] | Water [Fluid: Water] | name is the internal name of the fluid
[tile=name] | [tile=grass-3] | Grass 3 [Tile: Grass 3] | name is the internal name of the tile, usually the lowercase name with hyphens replacing spaces as written from the map editor
[virtual-signal=name] | [virtual-signal=signal-A] | Signal-A [Virtual Signal: Signal A] | name is the word signal followed by either an uppercase letter, number, color, each, everything or anything
[achievement=name] | [achievement=minions] | Minions-achievement [Achievement: Minions] | name is the internal-name of the achievement, usually the lowercase name with hyphens replacing spaces
[gps=x,y] [gps=x,y,surface] | [gps=0,0] | Map [Location: 0,0] | Embeds a map location and marks the location on the map of other players. x is the x point coordinate / y is the y point coordinate / surface is the current surface. Is only added if the player Ctrl+alt clicks on a surface that is not the default surface. When the player is on another surface than surface, clicking the tag does nothing. Mods must handle this case with on_player_clicked_gps_tag
[special-item=blueprint_string] |  | Blueprint [Blueprint] | Embeds a blueprint. Players can get a blueprint item by clicking the icon. blueprint_string is the blueprint string of a blueprint, deconstruction planner or upgrade planners
[armor=player] | [armor=Player] | Power armor MK2 [Armor: Player] | Embeds the armor of a player. Allows other players to see the equipment installed. player is the name of the player
[train=number] | [train=93] | Locomotive [Train: 2] | Embeds a reference to a train. Clicking the icon will open the train GUI for that train. number is the internal unit number of the train
[train-stop=number] | [train-stop=100] | Train stop [Train Stop: Trangar] | Embeds a reference to a train stop. Clicking the icon will open the GUI for that train stop. number is the internal unit number of the train stop
[shortcut=shortcut-name] | [shortcut=give-spidertron-remote] | Spidertron remote [Shortcut: Create spidertron remote] | Embeds a reference to a shortcut from the Shortcut bar. Hovering over the rich text will show the shortcut's description. Clicking the rich text will act as if you clicked the shortcut. shortcut-name is the internal name of the shortcut.
[tip=tip-name] | [tip=spidertron-control] | Tip [Tip: Spidertron control] | Embeds a reference to a tip from the "Tips and tricks" menu. Hovering over the icon will show the tip's text. Clicking the icon will open the "Tips and tricks" menu to that page.
[tooltip=text,tooltip locale key] | [tooltip=Hover to see "Iron plate",item-name.iron-plate] | Custom-tag-icon Hover to see "Iron plate" | Shows the given text with a tooltip that is specified with a locale key.
[quality=tier] / [item=name,quality=tier] / [entity=name,quality=tier] / | [quality=normal] / [item=iron-plate,quality=normal] / [entity=small-biter,quality=uncommon] / | Quality normal [Quality: Normal] / Iron plate [Item: Iron plate] / Uncommon small biter [Entity: Uncommon Small biter] / | Quality can also be optionally specified on the following tags: item, entity, recipe, fluid, and virtual-signal / It can also be added to the other tags that use name, but they ignore it. The normal quality is the default quality and won't modify tags. Any other quality won't exist without Space Age and Quality tier is the internal-name of the quality
[space-platform=number] | [space-platform=3] | Space platform hub [Space platform: My cool space platform] | number is the internal id of a space-platform, starting with 1. Hovering over the rich text will show a view of the space platform. Clicking the rich text will go to the platform in remote view.
[planet=name] | [planet=gleba] | Gleba [Planet: Gleba] | name is the internal name of a planet. Available planets in Space Age are: nauvis, gleba, fulgora, vulcanus, and aquilo. Nauvis is part of the base game and will always be available.
[space-location=name] | [space-location=shattered-planet] [space-location=gleba] | Shattered planet [Space location: Shattered Planet] Gleba [Planet: Gleba] | name is the internal name of a space-location in Space Age. Available locations in Space Age are: nauvis, gleba, fulgora, vulcanus, aquilo, solar-system-edge, and shattered-planet. For the planet's listed in the section above 'planet' will be used as the text prefix instead of 'space-location'
[space-age] | [space-age] | Space age icon | Embeds the Space Age icon.

## Text modifiers

Fonts Different fonts displayed in-game. (Click to enlarge.)

The color and font of text can be changed

Syntax | Example Input | Example Result | Description
[color=rgb]...[/color] / [color=#rrggbb]...[/color] / [color=#aarrggbb]...[/color] / [color=rgb]...[.color] / [color=#rrggbb]...[.color] / [color=#aarrggbb]...[.color] | [color=red]Red[/color] text / [color=1,0,0]Red[/color] text / [color=255,0,0]Red[/color] text / [color=#ff0000]Red[/color] text | Red text | rgb is a comma separated RGB color ranging from 0 to 1 or 0 to 255, or a color name Available colors: default, red, green, blue, orange, yellow, pink, purple, white, black, gray, brown, cyan, acid.
[font=font-name]...[/font] / [font=font-name]...[.font] | [font=default-bold]Bold text[/font] | Bold text | font-name is the name of the Factorio font to render

## See also

- Console

- Data.raw for the list of internal names of recipes, technologies, fluids, etc.

## Images
- images/Iron plate.png — Iron plate
- images/Time.png — Time
- images/Played green.png — Played green
- images/Small biter.png — Small biter
- images/Logistics (research).png — Logistics (research)
- images/Basic oil processing.png — Basic oil processing
- images/Item-group military.png — Item-group military
- images/Water.png — Water
- images/Grass 3.png — Grass 3
- images/Signal-A.png — Signal-A
- images/Minions-achievement.png — Minions-achievement
- images/Map.png — Map
- images/Blueprint.png — Blueprint
- images/Power armor MK2.png — Power armor MK2
- images/Locomotive.png — Locomotive
- images/Train stop.png — Train stop
- images/Spidertron remote.png — Spidertron remote
- images/Tip.png — Tip
- images/Custom-tag-icon.png — Custom-tag-icon
- images/Quality normal.png — Quality normal
- images/Uncommon small biter.png — Uncommon small biter
- images/Space platform hub.png — Space platform hub
- images/Gleba.png — Gleba
- images/Shattered planet.png — Shattered planet
- images/Space age icon.png — Space age icon
- images/Fonts.png — Fonts
