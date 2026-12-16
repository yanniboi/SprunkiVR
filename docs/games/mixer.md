# Mixer (Vanilla Phase 1 / Phase 2)

| Fact | Value |
| --- | --- |
| Open | **Regular Sprunki Games → Vanilla Phase 1**, or `?game=vanilla` |
| Pads | 7 voices max; Shuffle picks up to 7 |
| Phrase | 4.8 s (Phase 1), ~6.86 s (Phase 2) |
| Phase switch | Mr Black (slot 19), needs Phase 2 gore on; Shuffle never adds him |
| Meadow | Drop on grass to roam silently; Shuffle ignores meadow; Clear brings all home |
| Saved | Solo mix, meadow placements, Names toggle, mute (per profile) |

Code: [main.ts](../../src/main.ts), [mix.mjs](../../src/mix.mjs), [music.ts](../../src/music.ts), [tray.ts](../../src/tray.ts), [performer.ts](../../src/performer.ts), [visitors.ts](../../src/visitors.ts), [stroll.mjs](../../src/stroll.mjs), [nightscape.ts](../../src/nightscape.ts). Tests: `test:browser`, `test:night`, `test:motion`.

## Details

### Vanilla Phase 1

Choose **Regular Sprunki Games** and **Vanilla Phase 1**. The yellow grid button opens the picker again. In VR, use **Shuffle**, **Games**, **Clear** and **Mute** beside the timer. Returning to the game preserves your mix. Use `?game=vanilla` to skip the picker.

- Tap **Names** to show or hide the labels under the tiles in Vanilla and Dinosaur Jam. In VR, point at a character to see its name on the timer. This setting starts on and is saved per profile.
- Drag a coloured icon onto a plus sign, or tap the icon or its name. A grey tile means the performer is on stage or visiting the meadow. Tap the performer to return it.
- The first voice begins as soon as its sound is ready. A later voice waits for the next 4.8-second phrase. Watch the 16 ticks and countdown above the stage. A clock on the grey tile and a pulsing ring mark a queued voice. Remove a queued performer to cancel.
- Drag between occupied spots to swap. Drop a fresh icon on an occupied spot to replace it. A full stage holds seven voices. Shuffle selects up to seven, the curved arrow clears the row and the speaker toggles mute. Muting preserves timing. Emptying the stage resets the clock.
- Drop an icon or stage performer on the grass behind the stage to let them roam silently. A yellow circle previews the drop. Drag them back to a stage pad to play or tap them to return them to the tray. Shuffle leaves the meadow alone. Clear brings all icons home.
- Visitors chat with J and E and occasionally with each other. Drop **Oren and Simon** onto the grass together. The best friends meet near the front, jump for a high five and make a gold star appear between them. Oren and Pinki sometimes share a kiss. Other Sprunkis wave, clap, dance or cheer during chats. Dragging either participant interrupts the meeting.
- Drag J, E or the little T-rex along the far bank. Lift and flick to toss, or pause before letting go for a gentle landing. A throw can bounce off an edge or nudge another walker. Sprunkis can also slide and bounce when dropped onto the meadow. The dinosaur follows E. Their behaviour runs locally, stays silent and never occupies a music slot.
- On a tablet, try landscape and tap the four corners for full screen. Tap again to exit. Browsers without page full screen get a compact layout and may retain their toolbars.

### Parental Controls

**Phase 2 gore** and **Multiplayer** start off each time the page loads. They are independent switches. No PIN is stored. Anyone who can solve the addition can change these settings.

1. Open **Games → Regular Sprunki Games → Parental Controls**. Solve the addition using the keypad, number keys or a Quest controller or pinch. Enter both digits. **Back** cancels. Switch on **Phase 2 gore** and choose **Save & close** to allow scary images and sounds.
2. Choose **Vanilla Phase 1**. The stage is still in Phase 1. Drag the new **Mr Black** tile to a **+** to change the music and timer and transform the whole meadow. J and E look worried as they walk along a stone path beneath three watching eyes. Returning to Phase 1 restores their smiles. You can still drop performers there to roam silently. Shuffle never puts him on stage.
3. To return to Phase 1 and hide Mr Black, open **Parental Controls** again, turn off **Phase 2 gore** and save. Clearing the stage alone keeps the current phase.

Sprunki Blaster and Meadow Hop also use Phase 2 imagery. Opening either asks for the same sum if the setting is off. Turning on Phase 2 after solving the sum allows Phase 2 in both music games, Blaster, Meadow Hop and the album for this page. Each player in a room solves their own sum. The prompt helps avoid accidental play. It does not restrict access to public asset URLs.
