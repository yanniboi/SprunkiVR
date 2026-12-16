# Simon Says

| Fact | Value |
| --- | --- |
| Open | **Other Sprunki Games → Simon Says**, pick Oren or Pinki |
| Actions | 104 + aliases; ≤120 chars, ≤8 moves per routine |
| Cast | Always Oren, Pinki, Simon (ignores pack) |
| Dev mode | Spell `sprunkidev` in Change name, or ↑↑↓↓←→←→BA |
| Privacy | Parsed locally; only move numbers sent in 2P |

## Add an action

1. Append record to [catalog.json](../../src/characters/actions/catalog.json); `id` = array index (never reorder).
2. Fields: `id`, `name`, `group` (≤6 per group for Quest), `duration`, `description`, `purpose`, `action`, `synonyms`, `related`.
3. Poses in [actor.ts](../../src/characters/actions/actor.ts) (or a themed file in `actions/`).
4. Menu poses changed → `node scripts/simon-portraits.mjs`.
5. `npm test` + `npm run test:simon`.

Code: [simon.ts](../../src/arcade/simon.ts), [commands.mjs](../../src/arcade/commands.mjs), [clips.mjs](../../src/characters/actions/clips.mjs), [missed.mjs](../../src/arcade/missed.mjs).

## Details

Choose **Other Sprunki Games → Simon Says** and pick Oren or Pinki. Spell an action and press Enter or **Go!**. **Clear** erases the current entry and retry prompt on every device.

- With a physical keyboard, start typing anywhere on the play screen. The first letter goes straight into the spelling box.
- Tablets and landscape phones have a split keyboard in the two bottom corners. Portrait phones use their normal keyboard.
- On Quest, tap keys with either index finger. Lift your finger between letters. Pinch **Move** and drag the board to a comfortable position, then let go. With controllers, you can also aim and pull the trigger, or hold the trigger on **Move** to drag. Reopening the game resets the keyboard position.

- Try **jump** for three jumps that get higher each time, or spell **jump once** or **jump twice** for an exact count. In **pop**, the performer swells up three times before bursting into coloured pieces and bouncing back together.
- Spell **poo** or **wee** for a private trip to the loo. The cubicle door closes before the flush, then the performer washes their hands. You can also spell **wash hands** or **brush teeth** on their own.
- Try **puppy**, **elephant**, **peekaboo**, **birthday**, **blow bubbles**, **football** or **hug a teddy**.
- Try **look** to scan the scene with binoculars, or **look left**, **look right**, **look up**, **look down** and **look behind**. Spell **speak** to get a “Hi! Hello!” in a toy voice. The greeting is synthesised on this device from a fixed set of sounds.
- Try **balloon then bubble** to pump up and release a balloon, then blow soap bubbles through a wand.
- Spell **die** for a cartoon tumble with X eyes and a tongue poking out. The performer grows wings and a halo, flies into the clouds and comes back.
- Spell **decorate** to put baubles and a star on a Christmas tree. Try **wrap presents** or **wrap gifts** to fold the paper and tie two bows.
- **Boo** makes the performer jump, cower and hide behind a starry blanket. **Peekaboo** still plays the hand game.
- Spell **angry**, **sad**, **happy** or **scared** for a different expression and movement. Try **scared then happy**.
- Spell **fight** to shadowbox with big red gloves, duck and celebrate. Try **pick nose** or **pick your nose** for a sneaky nose pick, a tissue and a good hand wash.
- **Punch** winds up one oversized glove for a single punch. Try **punch twice** for two. **Headbutt** or **head butt** bounces a beach ball off the performer’s forehead.
- **Butt** spins the performer round for a wiggle in starry shorts. **Tongue** makes a silly face with a three-beat “Nurr nurr nurrr!” in the toy voice. Try **wiggle your bum then stick your tongue out**.
- **Throw** tosses a striped ball from one hand to the other. **Give** offers you a present. Try **wrap presents then give me a present**.
- **Subscribe** plays a pretend video on a toy tablet. The performer taps the button and gives a thumbs-up in a shower of stars. Everything happens inside the game, with no account or real subscription.
- **Star** takes the performer for a ride on a smiling shooting star and brings them back to the stage.
- Spell **T-rex**, **T rex** or **trex** to put on a dinosaur costume. E’s little T-rex comes over, jumps at the roar and scampers away. **Dinosaur** and **dino** work too. **Roar** still plays the short solo roar.
- **Energetic** sends the performer racing around the stage three times before a dizzy tumble. Try **run around in circles** or **zoomies**.
- **Tickle** sends a pink feather to tickle the performer’s tummy and under their arm until they double over giggling. Try **tickle me** or **feather**.
- **Fishing** casts a line into a little pond. After a couple of nibbles the performer reels in a goldfish. Try **go fishing** or **catch a fish**.
- **Catch Rex** throws a capture ball at E’s little T-rex. Rex zaps inside, the ball wobbles three times and clicks shut. **Catch the dinosaur** and **capture** work too.
- **Love** or **heart** makes a big red cartoon heart spring out of the performer's chest with each heartbeat. **Kiss** still blows a kiss.
- The game recognises 104 actions and their aliases. It reads up to 120 characters and plays up to eight moves in order. A new routine replaces the old one. If no word matches, the text stays in the box for another try.
- In multiplayer both characters share the stage. Each player directs their own performer. The game parses text locally and sends only the recognised move numbers to the other player. There is no free-text chat or external language service.
- Playing earns Simon’s card, then each performer’s card when they take a command. The show always uses the original trio, whatever pack is selected for the other games.

#### Simon Says Dev mode

Outside a room, choose **Players → Change name**. Spell **sprunkidev** with the letter buttons or a physical keyboard. The last letter opens Dev mode immediately. Your saved initial stays the same. Use **Games** to leave. On the public site, unlock again after reloading. The code is a shortcut anyone using the device can enter. It leaves parental controls unchanged.

The original **↑ ↑ ↓ ↓ ← → ← → B A** still works from a game selection tab. On a tablet, tap the version number to reveal the buttons. On Quest move the left stick once per arrow, returning it to centre between moves, then press B and A on the right controller.

- The gallery lists every command. Choose **Show synonyms** for all accepted wording or **Jump to…** for a group. Pick Oren or Pinki, search for an animation or synonym and use **Loop** or **Replay**. Scroll the details to see longer lists. On Quest, use the arrows to change groups and **Synonyms** to page through every phrase.
- Choose **Record misses** and press **Play** to record unanswered commands only. The switch starts off on each reload. Words that triggered an animation, including close matches, are excluded. On Quest, open **Logs & session** to switch on missed-word recording.
- For all commands, open **Session → Start recording**, then return to Simon Says via **Play**. On Quest use **Logs & session → Session**. Recording starts off. It captures only submitted local commands and their outcomes. A recording indicator in the game lets you stop at any time. The latest 200 eligible submissions stay in memory in this tab until cleared or reloaded. Stopping leaves them available to review.
- **Session → Close matches** turns on optional help for this tab until reload. The regular parser always runs first. If it finds nothing, the game checks related phrases such as *doze off* for *sleep* and unambiguous single edits or swapped letters such as *jupm* for *jump*. It skips short guesses and ties. A close match shows the action used and appears with ≈ in the recording. You can test a spelling in the gallery search without turning on help in play.
- **Misses → By word** shows counts for the latest 100 distinct recorded misses. **Failed attempts** shows the last 500 eligible misses, newest first, including repeats. Past recordings remain available after you stop or reload.
- **Clear list** asks before erasing either the session recording or both missed lists. The logs exclude common contact formats, markup and the unlock code. The missed lists store short phrases of up to five words and 48 characters, normalised to lower case. Avoid entering personal details.

No typed text goes to the server or another player. Missed lists are shared across profiles in this browser for this site. The HTTP tablet address, HTTPS headset address and hosted site each have separate lists. If browser storage is blocked, the missed lists last until reload.

#### Using the animations in another game

[createPerformer](../../src/characters/actions/index.ts) adds Oren, Pinki or Simon to a Three.js group. Create the performer once, then call `sample` each frame with the clip name, seconds since the action began and the game clock in seconds.

```ts
import { createPerformer } from '../characters/actions'

const visitor = createPerformer(town, 'pinki')
visitor.anchor.position.set(2, 0, 1)

function update(now: number, startedAt: number) {
  return visitor.sample('balloon', now - startedAt, now)
}
```

`sample` returns false and restores the idle pose when the action ends. Call `stop()` to interrupt it. Pass an optional third argument to `createPerformer` for sound effects, water and voice cues. The [stage](../../src/arcade/simon-stage.ts) shows how to share one audio setup across performers.

The [animation catalogue](../../src/characters/actions/catalog.json) is the shared, machine-readable source for [clips](../../src/characters/actions/clips.mjs), the gallery and the [command parser](../../src/arcade/commands.mjs). Each record has a stable numeric `id`, canonical `name`, `group`, `duration` in seconds, short `description`, intended `purpose`, visible `action`, exact `synonyms` and optional-match phrases in `related`. Append new records at the end and set the ID to the zero-based array position to preserve existing multiplayer numbers. Use groups of up to six clips for Quest. Add poses in [actor.ts](../../src/characters/actions/actor.ts). Run `node scripts/simon-portraits.mjs` after changing the menu poses. Run `node scripts/arcade-portraits.mjs` to refresh the Meadow Hop and Sprunki City covers when their models change.
