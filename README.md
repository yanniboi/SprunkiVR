# SprunkiVR

SprunkiVR runs on desktop, tablet and Quest 3 using Three.js, WebXR and Web Audio. Solo games run from static files. Two-player games use private invites, a relay on hosted sites and direct play on the home server. The `v0.1` tag preserves the original 19-performer stage. Version 0.2 adds an optional Phase 2 setting and four more games, all in the same browser tab.

## Start on the Mac

Use Node 22.12 or later and npm. In the project directory, run `npm ci` once. The following commands start separate servers. Leave each one running while using its URL. Use Control-C in the corresponding terminal to stop it.

| Device | Command | Where to play |
| --- | --- | --- |
| Mac | `npm run dev` | [Local game](http://127.0.0.1:5173/) |
| Mac with simulated Quest hands | `npm run dev` | [Hand tracking](http://127.0.0.1:5173/?quest=hands) or [controllers](http://127.0.0.1:5173/?quest=controllers) |
| Live editing on trusted Wi-Fi | `npm run local` | [Local HTTPS](https://local.sprunkivr.org/) or the printed IP address |
| Tablet on Wi-Fi | `npm run tablet -- --host "$(ipconfig getifaddr en0)"` | The printed HTTP address on port 4173 |
| Quest on Wi-Fi | `npm run quest` | The printed HTTPS address on port 4443 |

`npm run local` serves the source with Vite live reload. `npm run quest` serves a production build on the same port. Run one at a time. Both commands generate a temporary self-signed certificate, so a browser warning is expected. See [Quest](docs/quickref/quest.md). The tablet and Quest preview commands build the game before starting.

On this Mac, `ipconfig getifaddr en0` prints the current Wi-Fi address. If another interface is in use, replace the tablet host argument with its private IPv4 address or use `npm run local -- <address>` or `npm run quest -- <address>`. Keep devices on the same trusted Wi-Fi, avoid guest isolation, and keep the Mac awake. Anyone who can reach the development server can access source files. Keep it off public networks and do not forward these ports on your router.

## Domains

- **sprunkivr.org**: production game picker (**www** redirects).
- **dev.sprunkivr.org**: preview build behind a four-digit PIN.
- **local.sprunkivr.org**: redirect to the Mac on home Wi-Fi.

See [hostnames](docs/quickref/hostnames.md).

## Games

| Game | Reference |
| --- | --- |
| Vanilla Phase 1 / Phase 2 mixer | [mixer](docs/games/mixer.md) |
| Dinosaur Jam | [dinosaur-jam](docs/games/dinosaur-jam.md) |
| Sprunki Blaster | [blaster](docs/games/blaster.md) |
| Meadow Hop | [meadow-hop](docs/games/meadow-hop.md) |
| Simon Says | [simon-says](docs/games/simon-says.md) |
| Sprunki City | [city](docs/games/city.md) |

Phase 2 gore and Multiplayer sit behind **Parental Controls** (a maths sum) and reset on reload. Saves are per-device cookies in three profile slots, with no accounts. Two-player games use private eight-letter invites.

## Docs

Start at [docs/README.md](docs/README.md): commands, architecture, file map, audio timing, saves, multiplayer, deploy, testing, Quest, cards and assets. Vocabulary is in [GLOSSARY.md](GLOSSARY.md).

## Credits

The 19 Phase 1 performers use the supplied **Incredibox – Sprunki** project by NyankoBfLol, with modding resources credited to @craftyvision and @IncrediFedor1825. The icon and sound files retain their source artwork and audio. The 3D models, interaction code and meadow are part of SprunkiVR. See [assets](docs/assets.md).

## Verify

Before pushing to `main` (which deploys production):

```sh
npm test
npm run build
```

Browser suites (Chrome required) are listed in [testing](docs/quickref/testing.md).
