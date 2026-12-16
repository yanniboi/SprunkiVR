# SprunkiVR

A browser music mixer and set of small arcade games for desktop, tablet and Quest 3, built around the Sprunki and Dinosaur casts.

## Cast

**Performer**:
A cast member who can sing on a pad. There are 19 regular performers per pack plus one gated phase switch.
_Avoid_: Character (too broad), singer, voice

**Hero**:
J or E, the player characters. They never take a music slot.
_Avoid_: Player character, avatar

**Companion**:
E's little T-rex, which follows her.
_Avoid_: Pet, Rex (ambiguous with the T-rex costume)

**Pack**:
One of two interchangeable casts, Sprunkis or Dinosaurs, sharing the same 20 slots.
_Avoid_: Resource pack, theme, skin

**Slot**:
A performer's permanent position (0–19) within a pack. Slot 19 is the phase switch.
_Avoid_: Index, ID (IDs are catalogue strings)

**Phase switch**:
The gated slot-19 performer (Mr Black or Meteor) that turns the stage into Phase 2 when placed.
_Avoid_: Boss tile

## Mixer

**Stage**:
The row of seven pads where performers sing.
_Avoid_: Board, row

**Pad**:
One of the seven stage positions.
_Avoid_: Spot, plus, slot

**Tray**:
The row of performer tiles to pick from.
_Avoid_: Palette, picker

**Mix**:
The current assignment of performers to pads.
_Avoid_: Lineup, song

**Phrase**:
One fixed-length musical loop; new voices join on the next phrase boundary.
_Avoid_: Bar, loop (when meaning the timing unit)

**Queued**:
A performer placed on a pad but waiting for the next phrase to start.
_Avoid_: Pending, loading

**Custom voice**:
An Instrument plus a Score that replaces a performer's recorded loop. Phase 1 only; a dev toggle picks WAV or custom per performer.
_Avoid_: Voice (alone, it reads as performer), patch, preset

**Instrument**:
How a custom voice sounds: recorded slices of the performer's own takes (each note uses the nearest in pitch, re-pitched), or a set of drum slices (lanes).
_Avoid_: Filter, synth

**Score**:
What a custom voice plays: notes on a 64-step grid (half beats, two phrases), each with a MIDI pitch or a drum lane.
_Avoid_: Melody (drums have one too), pattern, MIDI

**Meadow**:
The grass behind the stage where placed performers roam silently.
_Avoid_: Field, garden

**Visitor**:
A performer roaming the meadow instead of singing.
_Avoid_: Walker, roamer

**Phase 1**:
The default daytime setting and music.
_Avoid_: Vanilla (Vanilla is the game, Phase 1 the setting)

**Phase 2**:
The parental-gated night/gore setting with its own music, rigs and scenery.
_Avoid_: Horror mode, night mode

## Profiles and progress

**Profile**:
One of three local save slots on a device, identified by a single letter.
_Avoid_: Account, user

**Card**:
An album entry earned by meeting a performer in play.
_Avoid_: Sticker, collectible

**Foil**:
The rarer variant of a card, earned by rescuing or clearing a Phase 2 performer.
_Avoid_: Shiny, holo

**Rank**:
Permanent Blaster progression on the profile, separate from per-run XP.
_Avoid_: Level (levels are per run)

**Parental Controls**:
The maths-gated panel that switches Phase 2 and Multiplayer on for the page.
_Avoid_: Settings, PIN

## Multiplayer

**Room**:
A two-player session between a host and a guest.
_Avoid_: Lobby, server, match

**Host**:
The player who created the room and runs the shared simulation.
_Avoid_: Server, owner

**Guest**:
The player who joined with the code.
_Avoid_: Client, joiner

**Invitation**:
The short-lived eight-letter code a host shares to let one guest request to join.
_Avoid_: Room code, invite link

**Relay**:
The hosted service that forwards game packets between host and guest.
_Avoid_: Server, proxy

## City

**District**:
A 13 × 11 block of plots; towns grow to a 3 × 3 grid of districts by buying land.
_Avoid_: Island, area

**Plot**:
One buildable square in a district.
_Avoid_: Tile, cell

**Resident**:
A performer living in the town with a home, job and leisure spot.
_Avoid_: Citizen, neighbour

**Attraction**:
A Fun + building that gives residents leisure and may upgrade nearby homes.
_Avoid_: Park (one attraction type), amenity
