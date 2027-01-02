# Stewart Homeschooling Resources

Interactive learning pages for our family homeschool. The public site is branded **Stewart Homeschooling Resources**.

## Catalog (for future additions)

All homepage, Library, Printables, and month-view content comes from [`catalog.js`](catalog.js). To add an item, append one object to `APPS`, `PRINTABLES`, or `VIDEOS` and keep the existing URL path.

| Field | Meaning |
|---|---|
| `slug` / `href` | Folder or file path. Do not rename published URLs. |
| `title`, `summary` | Card text and search |
| `month` | `1`–`12` for the September-start rotation, or `null` for Anytime |
| `type` | `game`, `app`, `video`, or `printable` |
| `ages` | Any of `age8`, `age6`, `age4`, `family` |
| `strand` / `tag` | Topic label used on cards and in search |
| `addedOrder` | Higher numbers appear first in Recently Added |
| `img` | Card picture path |

Month numbers: 1 September, 2 October, 3 November, 4 December, 5 January … 12 August.

Every app should keep the shared `← Home` pill by including `../site-home.css` and `../site-home.js`.

Pages that read aloud with the device voice should load [`native-speech.js`](native-speech.js) and speak through `SHRSpeech`. That helper keeps narration working on iPhone, iPad, and desktop: tap-tied `speak()`, a short gap after `cancel()`, a default-voice retry if a listed voice stays silent, and `navigator.audioSession.type = "playback"` when Safari exposes it. The same helper starts a quiet looping audio element on the first tap so Web Audio sound effects still play when an iPhone is on silent.

## Home Screen app

The whole site is one installable app named **Stewart Homeschooling Resources**. Installing from Home or from any activity adds a single icon that opens the main Home page. Keep each activity linked to `../manifest.webmanifest`, with `apple-mobile-web-app-title` set to `Stewart Homeschool`. Do not give an activity its own manifest or Home Screen name.

On the Home page, families can use the quiet **Add to Home Screen** card. It stays hidden while the site is already running as an installed app, and it does not appear inside kids' activities.

Each activity can be saved for offline use from the activity itself, from its listing card, or from **Offline downloads**. A download includes that activity’s pages, scripts, styles, fonts, pictures, and audio. Nothing is downloaded automatically.

## Offline downloads

Parents can open **Offline downloads** from Home (`#offline`) and save selected apps, printables, or videos to an iPad. The site does not download the full library automatically. The whole site stays one installable web app.

**Standing requirement:** every item listed in [`catalog.js`](catalog.js) must be available to download for offline use, including items added later. That covers apps, games, printable PDFs, videos, and any other catalog type. Later additions inside an existing item — a new poem, picture, audio clip, script, font, or other asset — must also be included, and a previously saved copy must show as an update. Do not rely on someone remembering a manual publish step.

The download screen uses the published `offline-manifest.json`. That file is generated from the catalog and the files on disk, so a new item is downloadable even when its pictures, audio, or scripts are loaded dynamically. Shared Home files used by activities are included with each activity download.

GitHub Pages currently publishes the `main` branch directly. After this change is merged, switch Pages to GitHub Actions. The deploy workflow then rebuilds the manifest before publishing, so every future item is complete from its first publication. Until that switch, the site keeps publishing from `main`.

Rebuild the manifest locally with:

```bash
node scripts/build-offline-manifest.js
```

That script reads `catalog.js` and includes every file in each app folder, plus printable PDFs, video MP4s, card pictures, shared Home files, and the local three.js bundle used by the 3D pages. The small Home shell, including card pictures, is cached automatically so the catalog can open offline. Full activities are saved only when a parent downloads them.

After adding or changing catalog content, run the offline download test:

```bash
npm install
npm run test:offline
npm run test:deploy
```

Utah Valley in 3D and A Real Dutch Windmill load three.js from `vendor/three/` so those pages can run without a CDN.

- **[Paul Revere's Midnight Ride](https://camronstewart.github.io/homeschool-interactives/paul-revere/)**: For everyone (Eliza, Ian and Luke): April 18, 1775. Hang one or two lanterns in the Old North Church, watch the signal from Charlestown, row with muffled oars, ride the night road to Lexington, meet William Dawes and Doctor Samuel Prescott, and tap along to the galloping beat of Longfellow's public-domain poem. A retell check puts the night in order. Easy tap is for little hands. Narration uses the device's own voice.
- **[Lafayette's Voyage to America](https://camronstewart.github.io/homeschool-interactives/lafayette-voyage/)**: For everyone (Eliza, Ian and Luke): follow 19-year-old Lafayette as he buys the ship La Victoire, sails to America in 1777, meets Washington, is cared for after Brandywine, stays at Valley Forge, and stands with French help at Yorktown. Learn why he is called the hero of two worlds and why France helped America. Easy tap is for little hands. Narration uses the device's own voice.
- **[Studio Coach](https://camronstewart.github.io/homeschool-interactives/studio-coach/)**: For everyone (Eliza, Ian and Luke; a small tag-along idea for Theo): a drawing companion for real paper sketchbooks. Barn Owl and Red Fox X-ray layers (look, hidden shapes, construction, contour, light and shadow), photo fade to ghosted or paper, age tiers for Luke (3 steps), Ian (4) and Eliza (5) with read-aloud coaching, an optional 1-minute eye warm-up, and sketchbook stamps. Photo credits are behind the "Photo credits" button.
- **[Squire to Knight](https://camronstewart.github.io/homeschool-interactives/squire-to-knight/)**: For everyone (Eliza, Ian and Luke): King Arthur unit. Grow from page (about 7) to squire (about 14) to knight (about 21). Brush a muddy horse clean, feed him hay, oats and water, and saddle him in order; find the servers, the duke and the dog in a real medieval New Year's feast and share bread at the castle gate; rub the rust off a real suit of armor, learn the names of its pieces, and arm the knight from the feet up; read the Round Table promise from Malory and Howard Pyle's young Arthur (courage, honesty, kindness, keeping your word, helping those in need) and choose what a true knight would do; then keep a candlelit vigil and be dubbed Sir or Dame with a virtue name. Big pictures, sounds and read-aloud, very little reading. Photo credits and fact sources are behind the "Photo credits" button on its home screen.
- **[Heraldry Workshop](https://camronstewart.github.io/homeschool-interactives/heraldry-workshop/)**: For everyone (Eliza, Ian and Luke): design your own coat of arms for the King Arthur unit. Pick a shield shape and a split (per pale, per fess, per bend, per chevron, quarterly, per saltire), choose the heraldic colors while following the rule of tincture (metal next to color), and add a symbol such as a lion, eagle, tree, crown or castle, each with what it traditionally means. Add a motto like Be Brave or Be Kind, see King Arthur's, England's and France's shields, then print the finished shield big on one page, print a black-outline color-in page, or save it to Photos.
- **[Roman Road Builder](https://camronstewart.github.io/homeschool-interactives/roman-road/)**: For everyone (Eliza, Ian and Luke): be a Roman builder. Tap a map of the empire's roads, dig a trench and drag in the real layers of a Roman road in order (statumen, rudus, nucleus, summa crusta, curbstones), then rain-test it and raise the middle so water runs off. Read a milestone written in Roman numerals, find a spring and keep a gentle downhill slope for an aqueduct, stack three rows of arches like the Pont du Gard, send water through a castellum to fountains, baths and homes, and compare Roman roads and water with Utah today. Big pictures, sounds and read-aloud, very little reading. Photo credits and fact sources are behind the "Photo credits" button on its home screen.
- **[Michelangelo's Ceiling](https://camronstewart.github.io/homeschool-interactives/sistine-ceiling/)**: For everyone (Eliza, Ian and Luke): Rome, 1508 to 1512. Look up at Michelangelo's Sistine Chapel ceiling from the chapel floor, then pan and pinch-zoom up close as if you had climbed his scaffold. Hear Michelangelo's story gently told (a sculptor first, who painted standing up, not lying down, in fresh plaster), tap the nine Genesis pictures and seven prophets for short retellings with King James verses, play I Spy with close-ups, spread wet plaster and paint a fresco before it dries, and do a calm Picture Study of The Creation of Adam. Big pictures, sounds and read-aloud, very little reading. Facts and photo credits are behind the Photo credits button.
- **[Inside a Tree](https://camronstewart.github.io/homeschool-interactives/inside-a-tree/)**: For everyone (Eliza, Ian and Luke): go inside a tree for December's Plants and Trees. Peel a trunk apart layer by layer (bark, inner bark, cambium, sapwood, heartwood) and find them on a real log, count rings on tree slices and read wide wet years and thin dry years, grow your own rings by choosing rainy or dry years, meet the ancient Great Basin bristlecone pines (Methuselah, Prometheus, and the ones at Bryce Canyon), make it rain and follow water from the root hairs up to the leaves, help a leaf make sugar from sunlight, air and water, watch a whole year go by as a new ring grows, and see how many rings a tree as old as each child, Mom and Dad, the 1847 pioneers, George Washington, Jesus' birth and Methuselah would have. Big pictures, sounds and read-aloud, very little reading. Science sources and photo credits are behind the "Photo credits" button on its home screen.
- **[Roman Numeral Clock](https://camronstewart.github.io/homeschool-interactives/roman-clock/)**: For everyone (Ian leads, Luke and Eliza have their own levels): Read and set a clock in Roman numerals, building on Ian's new clock skill: count like a Roman with fingers and notches, build I/V/X numbers, visit real clock towers (Big Ben, Salt Lake City & County Building, St. Mark's in Venice, Independence Hall), set a brass clock (with the IIII vs IV story), see a Roman sundial and water clock, and drag the family's day onto the clock face. Sounds, chimes and read-aloud, very little reading. Photo credits are behind the "Photo credits" button on its home screen.
- **[Venice by Gondola!](https://camronstewart.github.io/homeschool-interactives/venice/)**: For everyone (Eliza, Ian and Luke): ride a gondola through Venice on a 1729 map — the Grand Canal, the Rialto Bridge, St. Mark's Square, the Doge's Palace and the Bridge of Sighs, then across the lagoon to Murano and Burano. Explore paintings by Canaletto and Guardi, look at gold mosaics and the four bronze horses, blow a piece of Murano glass, paint Burano's colorful houses, and learn why a gondola is built lopsided, how Venice stands on wooden posts, and what acqua alta means. Big pictures, Vivaldi's Winter, Italian words to hear (ciao, grazie, gondola), and read-aloud, very little reading. Photo credits are behind the "Photo credits" button on its home screen.
- **[Young George's Map](https://camronstewart.github.io/homeschool-interactives/george-map/)**: For everyone (Eliza, Ian and Luke): walk through George Washington's life on a 1783 map of the United States. He grew up at Ferry Farm, copied the Rules of Civility, surveyed the Shenandoah as a teenager, crossed an icy river as a young soldier, farmed at Mount Vernon with Martha, led the army from Boston to Yorktown, gave the power back, became the first president, and came home again. Big pictures, sounds and read-aloud, very little reading. Photo credits are behind the "Photo credits" button on its home screen.
- **[Crossing the Delaware](https://camronstewart.github.io/homeschool-interactives/delaware/)**: For everyone (Eliza, Ian and Luke): Christmas night, 1776. Explore Leutze's famous painting Washington Crossing the Delaware up close, steer a Durham boat through drifting ice to bring soldiers, horses and cannons across, learn the parts of a real Durham boat and load it with 40 soldiers, follow the stormy night hour by hour (snow, sleet and the nine-mile march), hear the story of Trenton told gently with real paintings, and earn six medals for Washington's leadership and faith. Big pictures, sounds and read-aloud, very little reading. Photo credits are behind the "Picture credits" button on its home screen.
- **[Valley Forge Winter](https://camronstewart.github.io/homeschool-interactives/valley-forge/)**: For everyone (Eliza, Ian and Luke): help the Continental Army through the winter of 1777–78. Build a log hut from Washington's 14-by-16-foot plan and chink it with mud, gather firewood and mend socks and shoes, bake and share firecake, meet Martha Washington and hear the story of Washington at prayer (told with an 1866 engraving), follow Baron von Steuben's drill, then welcome spring with the shad run and news of the French alliance. A calendar follows the winter from December 19 to June 19. Big pictures, sounds and read-aloud, very little reading. Photo credits are behind the "Photo credits" button on its home screen.
- **[O Christmas Tree!](https://camronstewart.github.io/homeschool-interactives/christmas-tree/)**: For everyone (Eliza, Ian and Luke): an Evergreen Christmas. Trim a realistic tree and learn what each decoration points to (the star, lights, apples, angel, bells, candy canes and gifts), see why a fir stays green while a maple goes bare through the seasons, open the six gifts of the Giving Tree, follow the story of the Christmas tree from German paradise trees and Luther's candles to today (with O Tannenbaum), grow a fir from a seed for 10 years next to the kids, and light seven candles to remember that Jesus is the Light of the World. Big pictures, sounds and read-aloud, very little reading. Symbolism and structure draw on "#24 – O Christmas Tree" from The Ancient Tradition (https://theancienttradition.com/24-o-christmas-tree/), retold in our own words. Photo credits are behind the "Picture credits" button on its home screen.
- **[Ships Ahoy!](https://camronstewart.github.io/homeschool-interactives/ships/)**: For Ian: tap ships through history on a world map and timeline, test what floats or sinks and shape a clay boat to hold pennies, build and launch a wooden sailing ship, sail a boat with the wind, and learn the parts of the real USS Constitution. Big pictures, sounds and read-aloud, very little reading. Photo credits are behind the "Photo credits" button on its home screen.
- **[Man-of-War!](https://camronstewart.github.io/homeschool-interactives/man-of-war/)**: For Ian: explore a giant three-decker warship like HMS Victory inside and out (tap the decks, see how big it is in school buses and kids), load and fire a cannon with the gun crew, live a sailor's day (hammocks, ship's biscuit, scrubbing, powder monkey, ringing the ship's bell), climb the rigging to set sails, spot ships with a spyglass and spell words in signal flags, and hear a gentle story of the Battle of Trafalgar told with real paintings. Big pictures, sounds and read-aloud, very little reading. Photo credits are behind the "Photo credits" button on its home screen.
- **[Rock Cycle Machine](https://camronstewart.github.io/homeschool-interactives/rock-cycle/)**: Melt, cool, weather, press and squeeze to turn magma into granite, sand, sandstone, quartzite, limestone and marble. Photo credits are in the page footer.
- **[Journey to the Center of the Earth](https://camronstewart.github.io/homeschool-interactives/earth-layers/)**: Swipe down from a Utah canyon through soil, fossils, bedrock, crust and mantle to the iron core, finding something at every layer. Photo credits are in the page footer.
- **[Liberty Village, 1774](https://camronstewart.github.io/homeschool-interactives/colonial-town/)**: Drag the blacksmith, printer, Paul Revere the silversmith, cooper, farmer, miller and weaver to their shops on an old-style village map and learn how families got by without stores. Photo credits are in the page footer.
- **[Rock Detective Lab](https://camronstewart.github.io/homeschool-interactives/rock-lab/)**: Eight real Utah rocks to test like a geologist: magnify, scratch, drip vinegar, then sort them into igneous, sedimentary and metamorphic. Includes a Utah rock-hunt field guide. Photo credits are in the page footer.
- **[Liberty Hall, 1776](https://camronstewart.github.io/homeschool-interactives/liberty-hall/)**: Step into 1776 Philadelphia: ring the Liberty Bell, peek into the Assembly Room, meet Washington, Franklin and Jefferson, and sign your name with a quill next to John Hancock. Photo credits are in the page footer.
- **[Utah Valley in 3D](https://camronstewart.github.io/homeschool-interactives/utah-valley/)**: a terrain model of the mountains around Utah Valley (Nebo to Point of the Mountain plus the Oquirrhs) built from real USGS 3DEP lidar elevation and baked aerial imagery, with peaks, seasons and snow, time-of-day shadows, an ancient Lake Bonneville toggle, fly-to tours, real photogrammetry scans and kid-friendly fact cards.
- **[A Real Dutch Windmill](https://camronstewart.github.io/homeschool-interactives/windmill/)**: a 3D-scanned Dutch polder windmill with spinning sails, wind controls, a turning top, a peek-inside cutaway and kid-friendly hotspots.

## Credits

- **Windmill 3D scan:** "De Westermolen (Langerak) – Dutch Windmill" by [3DScanServiceAmsterdam](https://sketchfab.com/3DScanServiceAmsterdam) ([3dscanserviceamsterdam.nl](https://www.3dscanserviceamsterdam.nl)), [source](https://sketchfab.com/3d-models/df291df2e3cd4b1cb6cc2644176e4f4c), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: cropped, decimated, textures re-compressed, sails and upper house separated into moving parts.
- **Millstone 3D scan:** "Millstone" by [Thorus3D](https://sketchfab.com/Thorus3D), [source](https://sketchfab.com/3d-models/3538d8cd1d2e4918a3d01635baf858a5), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: simplified, textures resized and re-compressed.
- **Sky HDRI:** "Kloofendal 48d Partly Cloudy (Pure Sky)" by Greg Zaal, [Poly Haven](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky), CC0.
- **Ground texture:** "Aerial Grass Rock", [Poly Haven](https://polyhaven.com/a/aerial_grass_rock), CC0.
- Gears, water wheel, wind arrow, water and trees are drawn in code with [three.js](https://threejs.org) (MIT).

### Utah Valley in 3D

- **Elevation:** USGS 3D Elevation Program (3DEP) bare-earth DEM via [The National Map](https://apps.nationalmap.gov/), public domain. Resampled to a 37.5 m grid.
- **Imagery:** "Sentinel-2 cloudless 2024" by [EOX IT Services GmbH](https://s2maps.eu) (contains modified Copernicus Sentinel data 2024), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/); fine detail from USGS/USDA NAIP (public domain). This page is non-commercial and the baked imagery stays under the same license.
- **3D scans (CC BY 4.0, Sketchfab):** see the in-page Credits panel for each title, author and link.
- Fact-card sources are listed in the in-page Credits panel.
