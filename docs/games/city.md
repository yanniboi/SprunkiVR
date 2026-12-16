# Sprunki City

| Fact | Value |
| --- | --- |
| Start | 3 residents, $135, a car, a train |
| Home | $12, 2 beds (3rd bed near non-park attraction) |
| Jobs | $16, 3 jobs; plot decides bakery or office |
| Taxes | Every 8 s: $2/worker with home, +$1 leisure, +$1 upgraded home |
| Land | 13 × 11 districts; $100 at 6 residents, $240 at 12, more at 14–19; 3 × 3 max, 1,287 plots |
| Goals | 6 one-time prizes, $530 total |
| Multiplayer | Solo only |

| Attraction | Cost | Places | Range |
| --- | ---: | ---: | ---: |
| Park | $10 | 5 | 4 |
| Duck pond | $28 | 4 | 3 |
| Fountain | $54 | 5 | 4 |
| Carousel | $72 | 7 | 5 |
| Big wheel | $95 | 9 | 5 |
| Observatory | $135 | 12 | 6 |

Code: [city.ts](../../src/arcade/city.ts), [town.mjs](../../src/arcade/town.mjs) (simulation), [districts.mjs](../../src/arcade/districts.mjs) (prices, save order), [city-goals.mjs](../../src/arcade/city-goals.mjs), `city-house*.ts` (interiors), [city-tiles.ts](../../src/arcade/city-tiles.ts). Review: [city-review](../reviews/city-review.md). Test: `test:city`.

## Details

A new city starts with three Sprunkis, $135, a car and a train. The top bar shows the budget, the next tax payment and what the town needs. Each new arrival needs a bed, a job and somewhere to have fun near home. Try **Fun + → Fountain** just to the right of the lower left house. Watch for yellow rings around the homes it will reach. That spot can attract a sixth resident and open the first land sale.

- **Move** is the default. Drag the ground to pan, or drag a neighbour, E or J. Flick to toss them. E’s T-rex runs after her. Tap a selected building tool again to return to Move. Double-click or double-tap a finished house, bakery, office, car, engine or carriage to go inside.
- In a **house**, walk with WASD, the arrows or the stick. Drag the scene to look up, down or around, or choose **Turn**. Try the cooker, lights, TV, taps and bathroom fixtures. Pick up individual books, pillows, toys and kitchen items, then flick to throw. Shake the smiling star back and forth to scatter the loose items. Grab one and drag it towards its glowing outline. Release when it snaps into place for a chime, stars and a thank you. Residents cook, read, dance, watch TV, sleep and help tidy up. Tap the front door or choose **Leave house** to return to town.
- **Jobs** plots with a loaf on the roof are bakeries. Staff use the till, bake, weigh ingredients and restock shelves. The blue office with a pencil on its roof has designers who type, sketch, print and draw. Try the equipment and tidy scattered objects just as you would at home. Portraits feature the household or staff assigned to that address. Décor takes its colours from their cards. Look for personal belongings on the play mat, including Oren’s stereo, Raddy’s trophy and Clukr’s wind-up robot. An unoccupied building has a visiting helper.
- Scroll to tilt, scroll sideways or hold Shift while scrolling to turn, and use Ctrl with the wheel to zoom. Swipe two fingers sideways to rotate around the centre or vertically to tilt. A two-finger tap turns 45°. Pinch to zoom and twist to rotate. Hold both Quest grip buttons and move or twist the controllers together. Choose **Reset** or tap the zoom number to face the original district at 1×.
- **Info** cycles through Hover, Off and On. Houses show a person for each assigned bed and a bed for each vacancy. Shops and attractions show how many places are taken. **Names** labels residents. **Dinos +** mixes Sprunkis and dinosaurs in the same 19 resident slots. Turn it off to use your selected card pack again.
- **Homes** cost $12 for two beds. **Jobs** builds a $16 bakery or office with three jobs. The plot decides which one. Drag across empty plots to zone several at once. Sprunkis in hard hats turn the coloured foundations into timber frames and then finished buildings. Only completed buildings count.
- **Fun +** shows six attractions. The duck pond has swimming ducks, the carousel has little dinosaurs, and the observatory turns its telescope. Every attraction except the basic park gives nearby homes a third bed. Use **Erase** to clear a tile. Removing the last qualifying attraction in range also removes the upgrade.

| Attraction | Cost | Places | Range in tiles |
| --- | ---: | ---: | ---: |
| Park | $10 | 5 | 4 |
| Duck pond | $28 | 4 | 3 |
| Fountain | $54 | 5 | 4 |
| Carousel | $72 | 7 | 5 |
| Big wheel | $95 | 9 | 5 |
| Observatory | $135 | 12 | 6 |

- **Fun + → Goals** has six one-time prizes worth $530 in total. Tap an unfinished goal for a clue or a yellow goal to collect its prize. Try building a duck pond next to the lower left house for the $20 Duck club prize. Completed buildings count toward goals. Each profile remembers which prizes you have collected.
- E and J visit town with E’s little T-rex. Residents run, chat, jump and show their moods between trips to work, parks and home. Picking one up interrupts the gesture.
- **Taxes** arrive every eight seconds. Each worker with a home pays $2, plus $1 for a local leisure spot and $1 for an upgraded home. If all income stops and you cannot afford the missing house or shop, the city gets a small grant to rebuild.
- **Land** highlights the next 13 × 11 district. Choose **Buy land** at six residents for $100 and again at twelve for $240. Further sales unlock at 14 through 19 residents. Eight purchases complete a 3 × 3 map with 1,287 plots. Build roads and tracks across the boundaries.
- **Move** or **Grab** a neighbour and drop them on a house with a free bed to move them in. Drop them on an empty car or train to drive for 12 seconds. Release gently elsewhere to put them down or flick to throw. On Quest, hold the trigger or pinch, then let go.
- **Transit** has roads, rails, cars and trains. Drag to lay a route and put a vehicle on a matching tile. A train pulls two coaches as it travels. To ride, double-tap in Move or choose **Ride** and tap a vehicle. Turn your head in VR, drag on the screen or use the left and right arrow keys to look around. **Leave ride** takes you back to building.

Each profile saves edits, home choices, view preferences, money, land, construction progress and the tax timer. The town also saves every five seconds during play. Older towns keep the centre district and receive a full district for each previous land purchase. Slot 1 imports the original local storage town and keeps that copy up to date.
