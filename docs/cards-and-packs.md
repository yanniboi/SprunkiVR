# Cards and packs

| Fact | Value |
| --- | --- |
| Packs | Sprunkis, Dinosaurs; both unlocked |
| Slots | 0–18 regulars, 19 phase switch (Mr Black / Meteor) |
| Cards | 40 total; [printable PDF](print/sprunkivr-cards.pdf) |
| Card earned | Pad placement, new City resident, Blaster hit, Simon command |
| Foil earned | Hop rescue, Blaster zombie clear, playing phase switch |
| Pack applies to | Blaster, Meadow Hop, City (Simon always uses original trio) |
| 2P | Host picks pack; each keeps own album |

Rules: never reorder slots (saves, portraits, network frames depend on order). After rig changes run `node scripts/dino-portraits.mjs` (Chrome).

Code: [packs.mjs](../src/characters/packs.mjs), [resources.ts](../src/characters/resources.ts), [album.ts](../src/album.ts). Test: `test:packs`.

## Details

Open **Games → My cards**. Pick **Sprunkis** or **Dinosaurs**, then **Use Dinosaurs in other games** or **Use Sprunkis in other games**. Either pack is playable from the start. The choice changes the cast of Blaster, Meadow Hop and City, keeping your town and upgrades. In two-player games the host picks the pack for the round. Each player keeps their own album.

- Put a performer on a music pad, meet a new resident in City or hit an opponent in Blaster to earn their numbered card.
- Rescue a zombie in Meadow Hop or clear one in Blaster to earn a foil. Playing Mr Black or Meteor earns their special foil. The two special cards and the **See Phase 2** button only appear with Phase 2 allowed.
- [Print all 40 cards](print/sprunkivr-cards.pdf) on five landscape A4 sheets. Cut them out or tick the boxes as you play. Each Sprunki card pairs a [community story](characters/README.md) with a Wikipedia fact about its sound. The dinosaur cards use [museum references](dinosaur-reference.md). In the PDF, tap a card for its source. Meteor is fictional.

[Pack data](../src/characters/packs.mjs) keeps the card text, sources and saved slots together. [The model factory](../src/characters/resources.ts) supplies animated performers and lightweight crowd figures. Keep existing slots in order so saves still match. After changing the rigs, run `node scripts/dino-portraits.mjs` with Chrome installed to regenerate both packs’ day and night WebP sheets and the Dinosaur Jam cover.
