# Meadow Hop

| Fact | Value |
| --- | --- |
| Levels | Meadow, Eclipse, Crystal Caverns, Sunset Skies; 43 m each, 172 m run |
| Seed | One seed per campaign; host shares it |
| Lives | 10 shared; each new blue flag +1 (once per team) |
| Rescues | 6 roaming Phase 2 characters per level; stomp to rescue (foil) |
| Boss | Mr Black (Meteor in dino pack): bounce 3× to open portal |
| Audio | Each enemy loop louder on approach, silent at 11.6 m |
| Controls | A/D or arrows + Space; left stick + trigger; pinch per hand |

Code: [hop.ts](../../src/arcade/hop.ts), [hop-course.mjs](../../src/arcade/hop-course.mjs), [hop-biomes.ts](../../src/arcade/hop-biomes.ts), [rescue.ts](../../src/arcade/rescue.ts), [hop-attack.ts](../../src/arcade/hop-attack.ts), [physics.mjs](../../src/physics.mjs). Test: `test:rescue`.

## Details

- **Meadow Hop** has four 43 m levels, Meadow, Eclipse, Crystal Caverns and Sunset Skies. Every run shuffles the full cast before any repeat. Gaps, heights, platform widths, note patterns, rest areas and patrol rhythms vary with the seed. The first patrol is audible from the starting ledge. Each enemy plays a synchronised loop that gets louder as your runner approaches and fades to silence at 11.6 m. Rescued friends follow silently. The host shares a seed so two players get the same route. Both start with ten shared lives. Jump on six roaming Phase 2 characters in each level to bring them back to Phase 1. They run after their rescuer and jump the gaps. E’s little T-rex follows her footsteps and jumps, including when you play together.
  - Use A/D or the arrow keys and Space, or the left stick and trigger. With hand tracking, hold Left or Right with one pinch and jump with the other.
  - A side hit makes the runner flinch. Each new blue flag restores one life up to ten, once per team. A fall or a hit returns you to your own last flag with your friends.
  - At the last island, your friends charge the top-hatted Mr Black. If nobody was rescued, three helpers join in. Once his mask and red markers appear, bounce on his head three times to open the portal. In the dinosaur pack, bounce on Meteor three times.
  - Both runners must reach the open portal. The friends fly through and the team carries its lives, rescues and notes forward. The fourth portal ends the 172 m run. **Play again** generates a fresh first level.
