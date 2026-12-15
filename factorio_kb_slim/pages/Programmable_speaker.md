---
title: Programmable speaker
url: https://wiki.factorio.com/Programmable_speaker
categories: English page, Logistics, Circuit network
---

| Programmable speaker

Programmable speaker entity

Recipe
Time 2 + Copper cable 5 + Electronic circuit 4 + Iron plate 3 + Iron stick 4 → Programmable speaker 1
Total raw
Time 9.25 + Copper plate 8.5 + Iron plate 9
Map color
Health | | Normal quality | 150 Uncommon | 195 | Rare | 240 Epic | 285 | Legendary | 375
| Normal quality | 150
Uncommon | 195 | Rare | 240
Epic | 285 | Legendary | 375
Stack size | 10
Space Age Rocket capacity | 10 (1 stack)
Energy consumption | 2 kW (electric)
Mining time | 0.1
Prototype type | programmable-speaker
Internal name | programmable-speaker
Required technologies
Circuit network (research)
Produced by
Assembling machine 1 Assembling machine 2 Assembling machine 3 Crafting

Object description

The programmable speaker is a circuit network entity that is capable of producing alerts in the form of sound, and elements on nearby players' GUIs. It can be connected to the circuit network to produce an alert when a signal drops below a certain value, for example.

## GUI and configuration

Programmable speaker gui

It can be toggled whether the sound plays globally so that it can be heard anywhere on the map, or locally so it will only be audible in the immediate vicinity of the speaker. As a courtesy, only enable global play on multiplayer when it is important that all players be notified. Only 50 sounds can be heard at once due to a game limitation.

The volume of the programmable speaker can be controlled in the GUI. This determines the audio volume, and the carry distance if global playback is unticked. The range at full volume appears to be 64 tiles.

Speaker map alert

As well as playing a sound, it can also be set to send a GUI text alert of up to 150 characters so the player can see what has caused the alarm. Both text and an icon can be specified, as seen in the check mark image above. In order to show an alert in players' GUIs, "Show alert" must be ticked. Additional options will be enabled that allow the player to select an icon and text for the alert.

The "Allow polyphony" check-box determines whether more than one sound may be played at once. Essentially, when hooking up a constant signal to a programmable speaker, with polyphony enabled, sounds will repeat extremely rapidly. (10 per second or so) Without polyphony, this is limited to about 1 per half second. Disabling polyphony is useful to avoid alerts being spammed and causing hearing damage. However, if producing music, polyphony may be needed.

The "Circuit value is pitch" check-box allows dynamically changing the pitch of the sound created by changing the circuit value. This is useful for music production. If the player simply wants a sound to be created whenever the conditional is met, they should disable this check-box.

## History

- 2.1.10:

- Renamed "Global" Programmable speaker playback mode to "Universe".

- 2.1.7:

- Programmable speaker sounds played in Global or Surface playback mode no longer play for all forces.

- 2.0.36:

- Added an option to control the volume of Programmable speaker sounds via circuit network.

- Added an option to stop playing sounds of Programmable speaker when input signal changes instead of waiting for the sounds to finish playing.

- Added an option for Programmable speaker to use Cyclic sounds.

- 2.0.7:

- Stack size reduced from 50 to 10.

- 0.17.66:

- Programmable Speaker sounds now change volume accordingly as player moves.

- 0.15.0:

- Introduced

## See also

- Circuit network

## Images
- images/Programmable speaker entity.png — Programmable speaker entity
- images/Time.png — Time
- images/Programmable speaker gui.png — Programmable speaker gui
- images/gif_sheets/Speaker map alert.jpg — Speaker map alert [animation: contact sheet of frames]
