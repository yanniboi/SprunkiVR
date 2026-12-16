# Multiplayer

Two players. Host simulates, guest sends controls. No chat, voice or text.

## Flow

1. Both: **Players → Parental Controls** → solve sum → Multiplayer on.
2. Host: **Create Server** → 8-letter code (valid 5 min unused).
3. Guest: **Join Server** → code → **Request to join**.
4. Host has 90 s to **Accept** (consumes code) or **Reject**.
5. Host **Choose game**; each player passes own Phase 2 gate if needed.
6. **Leave server** or reload ends it. Brief relay drop → lobby on reconnect.

## Transport

| Where | Path |
| --- | --- |
| Vercel sites | `api/room.js` → tickets → `api/relay.js` WebSocket → Redis Pub/Sub. Always relay, even on same Wi-Fi. |
| Mac servers (loopback, private IPv4, `local.sprunkivr.org`, ports 4173/4443/5173) | `server/local.mjs` temp-file invitations → direct WebRTC (reveals IPs) |

Local and hosted codes are separate. Selection in [transport.mjs](../../src/social/transport.mjs).

## Limits

- Room API: origin, op and field checks; 16,000-byte payload.
- Tickets expire after 2 h. Redis stores invitations + tickets only, no game history.
- [protocol.mjs](../../src/social/protocol.mjs): closed control set. Drop malformed; close after 3 invalid in 10 s, or at once on flood/oversize.
- Simon sends move numbers only; typed text stays local.

## Per game

| Game | 2P behaviour |
| --- | --- |
| Vanilla / Dinosaur Jam | Shared stage from host's mix; take from other's hand; host wins ties. Audio local per device. |
| Blaster | Independent move/fire; shared lives, score, pause. Host rank sets bonuses. No gold spend. |
| Meadow Hop | Shared seed and lives; each camera follows own runner; both must reach portal. |
| Simon Says | Host picks Oren/Pinki; each directs own performer. |
| City | Solo only. |

## Code

`src/social/{lobby.ts,link.ts,transport.mjs,protocol.mjs,stage.ts}`, `src/arcade/duo.ts`, `server/{invitations,redis,relay}.mjs`.

Tests: `npm run test:multiplayer`, `npm run test:relay` (Docker + `redis:7`).

## Details

1. Open **Players → Parental Controls** on both devices. Solve the sum, turn on **Multiplayer**, then **Save & close**. Use the same hosted site, or use any two of the Mac servers above on the same trusted Wi-Fi. A Quest can use the HTTPS address and a tablet can use the HTTP address. For browsers that require HTTPS for multiplayer, use the Quest address on both.
2. One player chooses **Create Server**. Share the eight-letter code privately with the other player. The game has no public server list. An unused code lasts up to five minutes.
3. The other player chooses **Join Server**, enters the code and presses **Request to join**. The host has 90 seconds to choose **Accept** or **Reject** while the code is valid. Check with your friend before accepting. An initial is just a label and anyone with the code can request to join. Accepting uses up the code. Rejecting lets another request come in.
4. The host picks **Choose game**. For Blaster and Hop the host chooses E or J. For Simon Says the host picks Oren or Pinki. The other player gets the remaining character. Each player must pass their own maths check to enable scary content. Either player can back out.
5. Choose **Games** to bring both players back to the menu. Open the middle tab showing your initials and choose **Leave server** to return to solo play. A reload ends the session. A brief relay interruption returns both players to the lobby on reconnection. If the connection is lost entirely, create a new code.

In **Vanilla** and **Dinosaur Jam** both players can move different characters at the same time, take a character from the other player's hand, drop and throw visitors, shuffle or clear the stage. The room starts from the host's mix. Each device plays the music locally, so there can be a slight timing difference. Leaving restores each player's solo mix.

In **Sprunki Blaster** both players can move and fire independently through the same waves. In **Meadow Hop** each camera follows its own runner and both runners must reach the unlocked portal. Stomping a Sprunki makes it follow the runner who landed on it. Both games share lives, score, pause and restart. Team records count towards each local profile. **Sprunki City** stays solo.
