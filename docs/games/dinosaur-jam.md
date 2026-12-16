# Dinosaur Jam

| Fact | Value |
| --- | --- |
| Open | **Regular Sprunki Games → Dinosaur Jam** |
| Cast | 19 dinosaurs + Meteor (Phase 2 switch) |
| Sound modes | Calls / Music / Blend (per player, saved) |
| Audio | Synthesised on demand in a worker |
| Night | Meteor on a pad → zombie dinosaurs, fossils, lower tune |

Code: [dinosaurs.mjs](../../src/characters/dinosaurs.mjs), [dinosaur.ts](../../src/characters/dinosaur.ts), [dino-audio.mjs](../../src/dino-audio.mjs), [moonlight.ts](../../src/moonlight.ts). Sources: [dinosaur-reference](../dinosaur-reference.md). Test: `test:dino`.

## Details

Choose **Regular Sprunki Games → Dinosaur Jam**. The nineteen dinosaurs have their own 3D models, calls, instruments and stage and meadow placements. Drop them on the seven pads or let them wander with E and J. Point at a tile or performer for its name and a spotting clue. On Quest, look at the timer. Use the [printable A4 sheet](../print/dinosaur-jam.pdf) to tick off all 19. The [spotting guide](../dinosaur-reference.md) has museum links and pairs to compare. To play with zombie dinosaurs, enable **Phase 2 gore** in Parental Controls, then drag **Meteor** onto a **+**. The sun sets, the dinosaurs shamble to a lower tune and the meadow fills with fossils. Watch for broken teeth, stitched skin and ribs poking through. Take Meteor off the stage or clear the mix to bring back daylight. Shuffle never adds Meteor.

Tap the green sound button or the sound selector beside Shuffle in VR to cycle through **Calls**, **Music** and **Blend**. Calls are imagined sounds made with synthesis, including roars, chirps, trills and low trumpeting. Music uses original percussion, bass and pentatonic melodies. The big green Tyrannosaurus growls in key between stomps. Look for the smaller orange Velociraptor with swept feathers on shaker. Blend plays both. The switch keeps the same beat and queued starts. The profile remembers your choice and your solo dinosaur lineup. In a room the lineup is shared and each player can choose their own sound.

The cast and musical parts are in [dinosaurs.mjs](../../src/characters/dinosaurs.mjs). The audio renders on demand in a worker.
