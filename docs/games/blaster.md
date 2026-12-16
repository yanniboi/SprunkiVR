# Sprunki Blaster

| Fact | Value |
| --- | --- |
| Waves | 5 |
| Orbs | blue 10 / green 25 / purple 100 XP + 1 gold each |
| Run levels | 100, 150, 225 XP…; pick Chord / Tempo / Heart |
| Gold | Per profile; 10 gold = +1 heart per solo run |
| Rank (permanent) | Hit 1 XP; zombie re-hit +2 + foil; 35% zombie chance |
| Rank perks | 5 faster notes, 15 faster move, 30 extra heart, 50 second bounce |
| Controls | WASD / left stick / Move here; tap/hold or Space to fire; Auto fire |

Code: [blaster.ts](../../src/arcade/blaster.ts), [blaster-xp.mjs](../../src/arcade/blaster-xp.mjs), [orbs.ts](../../src/arcade/orbs.ts), [chorus.mjs](../../src/arcade/chorus.mjs). Tests: `test:arcade`, `test:round-end`, `test:touch`.

## Details

Use the yellow grid or **Games** in VR to switch games. Pick E or J for Blaster and Meadow Hop. On Quest, point at the buttons and use the trigger or pinch.

Notes in Blaster start with one bounce off the rim. Meadow Hop has momentum, a small window to jump after a ledge, and springy landings. Buildings settle into place and vehicles lean into turns. The cab view stays level. [The motion code](../../src/physics.mjs) runs locally with short steps for gravity and impacts. It never moves your tracked head or advances the music clock.

Touchscreen controls appear automatically. In **Meadow Hop**, hold **Left** or **Right** with your left thumb. Tap **Jump** or **Pause** with your right thumb. In **Blaster**, steer in any direction and tap or hold on the arena to aim. On a **City** train or car ride, move the stick sideways to look around. Let go to centre the stick.

- **Sprunki Blaster** has five waves. Tap or hold to fire musical notes. Move with WASD, the left stick or **Move here**. **Auto fire** or holding Space targets nearby opponents.
  - The first group sings immediately. Watch the timer for new arrivals and transformed voices to join on the next 4.8-second loop. A character hit before its cue still gets a phrase while the round continues.
  - Pick up a blue (10 XP), green (25 XP) or purple (100 XP) orb and a gold coin from each cleared opponent. Move closer to collect early. Distant orbs fly to the nearest hero. The first level costs 100 XP, the next 150, then 225. Surplus XP rolls over.
  - Each level-up pauses the action. Choose **Chord** for another note per shot, **Tempo** for quicker shots or **Heart** for another life. Either player can pick for the team. These powers reset when you play again.
  - Gold stays on each profile. Before a solo run or while paused, buy one extra heart per run for 10 gold. Multiplayer never spends gold.
  - Card rank is permanent across heroes and packs. A Phase 1 hit earns 1 rank XP. An opponent has a 35% chance of returning as a faster zombie. A second hit earns 2 more rank XP and a foil. Earn faster notes at 5 rank XP, quicker movement at 15, an extra heart at 30 and a second bounce at 50. The host’s rank sets the team bonuses.

When you run out of lives in **Meadow Hop** or **Sprunki Blaster**, a heart appears with **Game over!** and your round's score. A star marks a win. Choose **Play again** to restart with the same character or **Games** to return to the picker. In a shared game, either player can make the choice for both.
