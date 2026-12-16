# Saves

First-party cookies, one-year lifetime, per hostname. No accounts, no cloud sync. Code: [saves.mjs](../../src/social/saves.mjs).

## Per profile (3 slots, letter A–Z)

- Solo stage mix and meadow placements
- Mute, Names toggle, selected pack, dino sound mode
- Cards, foils, Blaster rank XP, gold, best Blaster score
- Furthest Hop distance
- City town: edits, money, land, construction, tax timer, view prefs, collected goals (autosaves every 5 s)

## Not saved / reset on reload

- Phase 2 and Multiplayer switches (shared per tab)
- Arcade rounds, Blaster per-run XP/powers
- Audio output device
- Dev mode unlock (public site), Simon session recording, Close matches

## Other storage

- Simon missed words: browser storage, shared across profiles, per host.
- City slot 1 imports/mirrors the legacy local-storage town.
- Invitation request omits cookies.

## Compatibility rules

- Never key by display name. Use slot order / stable IDs.
- Append-only: pack slots, city building types, goal bits, district order.
- City grid encoding: two base-36 digits per plot (type + progress %), keeps a full 3 × 3 town compact.

## Details

Open **Players** between the two game tabs. Pick one of three slots, then choose **Change name**, one letter from A to Z and **Save name**. The alphabet works with touch, mouse, pinch and trigger. A physical keyboard works too.

Each slot remembers its chosen letter, solo stage and meadow placements, mute setting, selected pack, cards, foils, Blaster XP, best Blaster score, furthest Hop distance and town. A returning visitor starts at a fresh position on the meadow. Phase 2 and multiplayer start off after a reload and share their settings across profiles in this tab. Arcade rounds start fresh after a reload.

The browser stores these as first-party cookies with a one-year lifetime. Clearing site data removes the saves. Use the same browser and address to come back to them. There is no account or cloud sync. Browsers send cookies with normal requests to that host. The invitation request omits cookies. If cookies are blocked, the game can still run with temporary profiles. City can also recover the first slot from local storage when that storage remains available.
