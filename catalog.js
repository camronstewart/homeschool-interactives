/* Stewart Homeschooling Resources — catalog
   Single source of truth for Home, Library, Printables, and month views.

   To add an item, append one object to APPS, PRINTABLES, or VIDEOS:
     slug / href  — keep existing URL paths so bookmarks keep working
     title, summary
     month        — 1–12 for the September-start rotation, or null for Anytime
     type         — "game" | "app" | "video" | "printable"
     ages         — any of "age8", "age6", "age4", "family"
     strand / tag — topic label used in search and on cards
     addedOrder   — higher = newer (Recently Added)
     img          — card picture path

   Month numbers: 1 September, 2 October, 3 November, 4 December,
   5 January … 12 August.
*/
window.SHR_CATALOG = {
  "brand": "Stewart Homeschooling Resources",
  "months": [
    {
      "month": 5,
      "calendar": 1,
      "name": "January",
      "themes": "American Revolution · France, Canada & Switzerland · Gardening · Poetry"
    },
    {
      "month": 6,
      "calendar": 2,
      "name": "February",
      "themes": "A New Nation · Holy Land & Ancient Middle East · Insects"
    },
    {
      "month": 7,
      "calendar": 3,
      "name": "March",
      "themes": "1800s Expansion · Arabia & Crusades · Birds"
    },
    {
      "month": 8,
      "calendar": 4,
      "name": "April",
      "themes": "Abraham Lincoln · Africa & Ancient Egypt · Animals"
    },
    {
      "month": 9,
      "calendar": 5,
      "name": "May",
      "themes": "Civil War · Latin America · Human Body"
    },
    {
      "month": 10,
      "calendar": 6,
      "name": "June",
      "themes": "1900s & World Wars · Germany, Russia & Eastern Europe"
    },
    {
      "month": 11,
      "calendar": 7,
      "name": "July",
      "themes": "America & World Overview"
    },
    {
      "month": 12,
      "calendar": 8,
      "name": "August",
      "themes": "American & World Biographies"
    },
    {
      "month": 1,
      "calendar": 9,
      "name": "September",
      "themes": "1500s Exploration · Asia, Scandinavia & South Seas · Stars"
    },
    {
      "month": 2,
      "calendar": 10,
      "name": "October",
      "themes": "1600s Colonies · Netherlands · Ocean & Ships"
    },
    {
      "month": 3,
      "calendar": 11,
      "name": "November",
      "themes": "1700s Independence · Britain & Legends · Rocks & Earth"
    },
    {
      "month": 4,
      "calendar": 12,
      "name": "December",
      "themes": "George Washington · Rome & Italy · Plants & Trees · Art"
    }
  ],
  "apps": [
    {
      "id": "paris-builders",
      "slug": "paris-builders/",
      "title": "Build the Eiffel Tower & Notre-Dame",
      "summary": "Snap iron lattice to raise the Eiffel Tower, fill Notre-Dame's rose window with colored glass, and notice how both landmarks are symmetrical.",
      "month": 5,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "month",
      "strand": "France",
      "addedOrder": 49,
      "added": "2027-01-02",
      "icon": "🗼",
      "img": "paris-builders/screenshot.jpg",
      "alsoChristmas": false,
      "href": "paris-builders/"
    },
    {
      "id": "st-lawrence-canoe",
      "slug": "st-lawrence-canoe/",
      "title": "Canoe the St. Lawrence",
      "summary": "Pack a birchbark canoe, paddle with Cartier and Champlain, spot beavers, moose, loons, and maples, and travel the river through the seasons.",
      "month": 5,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "month",
      "strand": "Canada",
      "addedOrder": 48,
      "added": "2027-01-02",
      "icon": "🛶",
      "img": "st-lawrence-canoe/screenshot.jpg",
      "alsoChristmas": false,
      "href": "st-lawrence-canoe/"
    },
    {
      "id": "swiss-alps",
      "slug": "swiss-alps/",
      "title": "Glockli the Goat's Alpine Adventure",
      "summary": "Climb the Alps with Glockli, echo an alphorn, herd cows by their bells, roll a cheese, play the William Tell legend, and bring the 1291 flags together.",
      "month": 5,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "month",
      "strand": "Switzerland",
      "addedOrder": 47,
      "added": "2027-01-02",
      "icon": "🏔️",
      "img": "swiss-alps/screenshot.jpg",
      "alsoChristmas": false,
      "href": "swiss-alps/"
    },
    {
      "id": "paul-revere",
      "slug": "paul-revere/",
      "title": "Paul Revere's Midnight Ride",
      "summary": "Hang one or two lanterns in the Old North Church, ride from Charlestown to Lexington with Dawes and Prescott, and tap the galloping beat of Longfellow's poem.",
      "month": 5,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "month",
      "strand": "American Revolution",
      "addedOrder": 46,
      "added": "2027-01-02",
      "icon": "🏮",
      "img": "paul-revere/screenshot.jpg",
      "alsoChristmas": false,
      "href": "paul-revere/"
    },
    {
      "id": "lafayette-voyage",
      "slug": "lafayette-voyage/",
      "title": "Lafayette's Voyage to America",
      "summary": "Follow 19-year-old Lafayette as he buys La Victoire, sails to America in 1777, meets Washington, and becomes the hero of two worlds.",
      "month": 5,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "month",
      "strand": "American Revolution",
      "addedOrder": 45,
      "added": "2027-01-02",
      "icon": "⛵",
      "img": "lafayette-voyage/screenshot.jpg",
      "alsoChristmas": false,
      "href": "lafayette-voyage/"
    },
    {
      "id": "art-music-detective",
      "slug": "art-music-detective/",
      "title": "Art & Music Detective",
      "summary": "A self-serve art and music session with 21 artists and 22 composers: choose Art or Music, pick a level, meet a fresh random set of makers, then recognize other paintings and songs by their look and sound.",
      "month": null,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "strand": "Art & Music Appreciation",
      "addedOrder": 44,
      "added": "2026-12-25",
      "icon": "🎨",
      "img": "art-music-detective/screenshot.jpg",
      "alsoChristmas": false,
      "href": "art-music-detective/"
    },
    {
      "id": "poetry-corner",
      "slug": "poetry-corner/",
      "title": "Poetry Corner",
      "summary": "The belle âme way: a gentle daily poetry rhythm with classic public-domain poems, read-aloud, word-fade memorization, and a printable copywork sheet.",
      "month": null,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "strand": "Poetry & Recitation",
      "addedOrder": 43,
      "added": "2026-12-24",
      "icon": "🪶",
      "img": "poetry-corner/screenshot.jpg",
      "alsoChristmas": false,
      "href": "poetry-corner/"
    },
    {
      "id": "parables-and-miracles",
      "slug": "parables-and-miracles/",
      "title": "Parables & Miracles of Jesus Christ",
      "summary": "Distinguish parables (stories with a lesson) from miracles (actual events) with interleaved flashcards and Leitner review.",
      "month": null,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "gospel",
      "strand": "Gospel & Scriptures",
      "addedOrder": 42,
      "added": "2026-12-24",
      "icon": "✨",
      "img": "parables-and-miracles/screenshot.jpg",
      "alsoChristmas": false,
      "href": "parables-and-miracles/"
    },
    {
      "id": "living-prophets",
      "slug": "living-prophets/",
      "title": "Living Prophets & Apostles",
      "summary": "Match faces, names, real General Conference voices, and verified life events for all 15 living leaders.",
      "month": null,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "gospel",
      "strand": "Gospel & Scriptures",
      "addedOrder": 41,
      "added": "2026-12-24",
      "icon": "🎙️",
      "img": "living-prophets/screenshot.jpg",
      "alsoChristmas": false,
      "href": "living-prophets/"
    },
    {
      "id": "gospel-symbols",
      "slug": "gospel-symbols/",
      "title": "LDS Symbols",
      "summary": "Explore 44 sacred LDS symbols, 113 themes, meanings, associated numbers, and 350 gallery images.",
      "month": null,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "gospel",
      "strand": "Gospel & Scriptures",
      "addedOrder": 40,
      "added": "2026-12-24",
      "icon": "🕊️",
      "img": "gospel-symbols/screenshot.jpg",
      "alsoChristmas": false,
      "href": "gospel-symbols/"
    },
    {
      "id": "articles-of-faith",
      "slug": "articles-of-faith/",
      "title": "Articles of Faith Studio",
      "summary": "Memorize all 13 Articles of Faith with chunking, progressive word-fade, and interleaved review.",
      "month": null,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "gospel",
      "strand": "Gospel & Scriptures",
      "addedOrder": 39,
      "added": "2026-12-24",
      "icon": "📜",
      "img": "articles-of-faith/screenshot.jpg",
      "alsoChristmas": false,
      "href": "articles-of-faith/"
    },
    {
      "id": "doctrinal-mastery",
      "slug": "doctrinal-mastery/",
      "title": "Doctrinal Mastery Explorer",
      "summary": "Learn 16 official Doctrinal Mastery passages across all four standard works with chunked phrases and scenarios.",
      "month": null,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "gospel",
      "strand": "Gospel & Scriptures",
      "addedOrder": 38,
      "added": "2026-12-24",
      "icon": "🧭",
      "img": "doctrinal-mastery/screenshot.jpg",
      "alsoChristmas": false,
      "href": "doctrinal-mastery/"
    },
    {
      "id": "early-church-history",
      "slug": "early-church-history/",
      "title": "Early Church History Trail",
      "summary": "Follow eight Restoration milestones from the Sacred Grove (1820) to the Salt Lake Valley (1847).",
      "month": null,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "gospel",
      "strand": "Church History",
      "addedOrder": 37,
      "added": "2026-12-24",
      "icon": "🛤️",
      "img": "early-church-history/screenshot.jpg",
      "alsoChristmas": false,
      "href": "early-church-history/"
    },
    {
      "id": "plan-of-salvation",
      "slug": "plan-of-salvation/",
      "title": "Plan of Salvation & Covenants",
      "summary": "Explore Heavenly Father’s Plan of Happiness centered on Jesus Christ and walk the five steps of the Covenant Path.",
      "month": null,
      "type": "app",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "category": "gospel",
      "strand": "Gospel & Scriptures",
      "addedOrder": 36,
      "added": "2026-12-24",
      "icon": "✨",
      "img": "plan-of-salvation/screenshot.jpg",
      "alsoChristmas": false,
      "href": "plan-of-salvation/"
    },
    {
      "id": "poetry-rhyme-builder",
      "slug": "poetry-rhyme-builder/",
      "title": "Poetry & Rhyme Builder",
      "summary": "Complete missing rhymes, build stanzas, and paint vivid words with classic public-domain poems and Aesop's fables in a golden-hour storybook parlor.",
      "month": null,
      "type": "game",
      "ages": [
        "age8"
      ],
      "category": "games",
      "strand": "Games · Age 8",
      "addedOrder": 35,
      "added": "Dec 24",
      "icon": "✒️",
      "img": "poetry-rhyme-builder/screenshot.jpg",
      "alsoChristmas": false,
      "href": "poetry-rhyme-builder/"
    },
    {
      "id": "math-trail",
      "slug": "math-trail/",
      "title": "Math Trail",
      "summary": "Hike a painted Utah canyon trail through self-paced multiplication, fractions, and mental-math rounds where streaks unlock scenic landmarks and badges.",
      "month": null,
      "type": "game",
      "ages": [
        "age8"
      ],
      "category": "games",
      "strand": "Games · Age 8",
      "addedOrder": 34,
      "added": "Dec 24",
      "icon": "🥾",
      "img": "math-trail/screenshot.jpg",
      "alsoChristmas": false,
      "href": "math-trail/"
    },
    {
      "id": "rhythm-echo",
      "slug": "rhythm-echo/",
      "title": "Rhythm Echo",
      "summary": "Listen to short beats and pentatonic marimba melodies in a sunlit wooden music workshop, tap them back for ear training, or jam in the studio.",
      "month": null,
      "type": "game",
      "ages": [
        "age6"
      ],
      "category": "games",
      "strand": "Games · Age 6",
      "addedOrder": 33,
      "added": "Dec 24",
      "icon": "🥁",
      "img": "rhythm-echo/screenshot.jpg",
      "alsoChristmas": false,
      "href": "rhythm-echo/"
    },
    {
      "id": "number-bond-shop",
      "slug": "number-bond-shop/",
      "title": "Number Bond Shop",
      "summary": "Run a cozy woodland bakery and general store: make 10s on a ten-frame tray, add and subtract within 20, and count US coins to serve friendly customers.",
      "month": null,
      "type": "game",
      "ages": [
        "age6"
      ],
      "category": "games",
      "strand": "Games · Age 6",
      "addedOrder": 32,
      "added": "Dec 24",
      "icon": "🧁",
      "img": "number-bond-shop/screenshot.jpg",
      "alsoChristmas": false,
      "href": "number-bond-shop/"
    },
    {
      "id": "letter-sound-hunt",
      "slug": "letter-sound-hunt/",
      "title": "Letter Sound Hunt",
      "summary": "Audio-first phonics hunt with giant touch targets and zero reading required: hear a letter sound and tap the matching hiding object or wooden letter.",
      "month": null,
      "type": "game",
      "ages": [
        "age4"
      ],
      "category": "games",
      "strand": "Games · Age 4",
      "addedOrder": 31,
      "added": "Dec 24",
      "icon": "🔎",
      "img": "letter-sound-hunt/screenshot.jpg",
      "alsoChristmas": false,
      "href": "letter-sound-hunt/"
    },
    {
      "id": "pattern-train",
      "slug": "pattern-train/",
      "title": "Pattern Train",
      "summary": "Audio-first train patterns for little hands: couple the next color, shape, or nature car to finish ABAB, AABB, and ABC trains and blow the steam whistle.",
      "month": null,
      "type": "game",
      "ages": [
        "age4"
      ],
      "category": "games",
      "strand": "Games · Age 4",
      "addedOrder": 30,
      "added": "Dec 24",
      "icon": "🚂",
      "img": "pattern-train/screenshot.jpg",
      "alsoChristmas": false,
      "href": "pattern-train/"
    },
    {
      "id": "two-worlds",
      "slug": "two-worlds/",
      "title": "Two Worlds, One Night",
      "summary": "Drag the golden star between painted Bethlehem and Zarahemla skies, match Samuel's five signs, meet the witnesses, and unite both worlds under one Savior.",
      "month": null,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "christmas",
      "strand": "Luke 2 · 3 Nephi 1",
      "addedOrder": 27,
      "added": "Dec 24",
      "icon": "⭐",
      "img": "two-worlds/screenshot.jpg",
      "alsoChristmas": false,
      "href": "two-worlds/"
    },
    {
      "id": "names-of-the-savior",
      "slug": "names-of-the-savior/",
      "title": "Names of the Savior",
      "summary": "Light eight stained-glass lanterns of the Savior's names from Isaiah 9:6 and the Book of Mormon, match each name to a moment, echo Isaiah 9:6 phrase by phrase, and make a Christmas name card.",
      "month": null,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "christmas",
      "strand": "Isaiah 9:6 · Names of Christ",
      "addedOrder": 26,
      "added": "Dec 24",
      "icon": "🕯️",
      "img": "names-of-the-savior/screenshot.jpg",
      "alsoChristmas": false,
      "href": "names-of-the-savior/"
    },
    {
      "id": "journey-to-bethlehem",
      "slug": "journey-to-bethlehem/",
      "title": "Journey to Bethlehem",
      "summary": "Pack in a sunlit Nazareth courtyard, trace an animated golden trail across a painted Holy Land map, follow the road to Egypt, and compare the 90-mile walk to Utah.",
      "month": null,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "christmas",
      "strand": "Luke 2 · Matthew 2",
      "addedOrder": 25,
      "added": "Dec 24",
      "icon": "🗺️",
      "img": "journey-to-bethlehem/screenshot.jpg",
      "alsoChristmas": false,
      "href": "journey-to-bethlehem/"
    },
    {
      "id": "prophets-birth",
      "slug": "prophets-birth/",
      "title": "Prophets Who Saw His Birth",
      "summary": "Unroll a prophecy scroll from 740 BC to Bethlehem and meet eight Bible and Book of Mormon prophets who saw Jesus' birth, then match their clues to Christmas night, compare the Old World and New World witnesses, and open the golden seal on the night every promise came true.",
      "month": null,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "christmas",
      "strand": "Prophecy · Old & New World",
      "addedOrder": 24,
      "added": "Dec 24",
      "icon": "📜",
      "img": "prophets-birth/screenshot.jpg",
      "alsoChristmas": false,
      "href": "prophets-birth/"
    },
    {
      "id": "temple-and-manger",
      "slug": "temple-and-manger/",
      "title": "Symbols of the Temple & the Manger",
      "summary": "Discover the hidden covenant symbols in the Bethlehem manger and meet Simeon and Anna at the Jerusalem temple, then match each symbol to how we remember Jesus today and light the temple courtyard.",
      "month": null,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "christmas",
      "strand": "Symbols · Luke 2",
      "addedOrder": 23,
      "added": "Dec 24",
      "icon": "🛕",
      "img": "temple-and-manger/screenshot.jpg",
      "alsoChristmas": false,
      "href": "temple-and-manger/"
    },
    {
      "id": "studio-coach",
      "slug": "studio-coach/",
      "title": "Studio Coach",
      "summary": "Draw 8 real-world subjects on paper, from basic shapes to finished polish.",
      "month": null,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "anytime",
      "strand": "Skill Studio",
      "addedOrder": 22,
      "added": "Dec 20",
      "icon": "✏️",
      "img": "studio-coach/screenshot.jpg",
      "alsoChristmas": false,
      "href": "studio-coach/"
    },
    {
      "id": "squire-to-knight",
      "slug": "squire-to-knight/",
      "title": "Squire to Knight",
      "summary": "Grow from page to squire to knight, and earn a virtue name.",
      "month": 3,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Britain & Legends",
      "addedOrder": 21,
      "added": "Dec 16",
      "icon": "🛡️",
      "img": "squire-to-knight/screenshot.jpg",
      "alsoChristmas": false,
      "href": "squire-to-knight/"
    },
    {
      "id": "round-table",
      "slug": "round-table/",
      "title": "The Round Table",
      "summary": "Meet King Arthur's knights and learn why the table was round.",
      "month": 3,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Britain & Legends",
      "addedOrder": 20,
      "added": "Dec 16",
      "icon": "⚔️",
      "img": "round-table/screenshot.jpg",
      "alsoChristmas": false,
      "href": "round-table/"
    },
    {
      "id": "heraldry-workshop",
      "slug": "heraldry-workshop/",
      "title": "Heraldry Workshop",
      "summary": "Design your own coat of arms with colors, symbols and a motto.",
      "month": 3,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Britain & Legends",
      "addedOrder": 19,
      "added": "Dec 16",
      "icon": "🏰",
      "img": "heraldry-workshop/screenshot.jpg",
      "alsoChristmas": false,
      "href": "heraldry-workshop/"
    },
    {
      "id": "roman-road",
      "slug": "roman-road/",
      "title": "Roman Road Builder",
      "summary": "Build a Roman road layer by layer, then raise arches for an aqueduct.",
      "month": 4,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Rome & Italy",
      "addedOrder": 18,
      "added": null,
      "icon": "🛣️",
      "img": "roman-road/screenshot.jpg",
      "alsoChristmas": false,
      "href": "roman-road/"
    },
    {
      "id": "sistine-ceiling",
      "slug": "sistine-ceiling/",
      "title": "Michelangelo's Ceiling",
      "summary": "Look up at the Sistine Chapel ceiling, then zoom in from the scaffold.",
      "month": 4,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Art · Rome & Italy",
      "addedOrder": 17,
      "added": null,
      "icon": "🎨",
      "img": "sistine-ceiling/screenshot.jpg",
      "alsoChristmas": false,
      "href": "sistine-ceiling/"
    },
    {
      "id": "inside-a-tree",
      "slug": "inside-a-tree/",
      "title": "Inside a Tree",
      "summary": "Peel back a trunk's layers and read the years in its rings.",
      "month": 4,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Plants & Trees",
      "addedOrder": 16,
      "added": null,
      "icon": "🌳",
      "img": "inside-a-tree/screenshot.jpg",
      "alsoChristmas": false,
      "href": "inside-a-tree/"
    },
    {
      "id": "roman-clock",
      "slug": "roman-clock/",
      "title": "Roman Numeral Clock",
      "summary": "Read and set a clock face written in Roman numerals.",
      "month": 4,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Rome & Italy",
      "addedOrder": 15,
      "added": null,
      "icon": "🕰️",
      "img": "roman-clock/screenshot.jpg",
      "alsoChristmas": false,
      "href": "roman-clock/"
    },
    {
      "id": "george-map",
      "slug": "george-map/",
      "title": "Young George's Map",
      "summary": "Follow George Washington's life across a 1783 map.",
      "month": 4,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "George Washington",
      "addedOrder": 14,
      "added": null,
      "icon": "🗺️",
      "img": "george-map/screenshot.jpg",
      "alsoChristmas": false,
      "href": "george-map/"
    },
    {
      "id": "valley-forge",
      "slug": "valley-forge/",
      "title": "Valley Forge Winter",
      "summary": "Help Washington's army through the cold winter at Valley Forge.",
      "month": 4,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "George Washington",
      "addedOrder": 13,
      "added": null,
      "icon": "🏕️",
      "img": "valley-forge/screenshot.jpg",
      "alsoChristmas": false,
      "href": "valley-forge/"
    },
    {
      "id": "venice",
      "slug": "venice/",
      "title": "Venice by Gondola!",
      "summary": "Ride a gondola past Venice's canals, bridges and islands.",
      "month": 4,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Rome & Italy",
      "addedOrder": 12,
      "added": null,
      "icon": "🛶",
      "img": "venice/screenshot.jpg",
      "alsoChristmas": false,
      "href": "venice/"
    },
    {
      "id": "delaware",
      "slug": "delaware/",
      "title": "Crossing the Delaware",
      "summary": "Cross the icy Delaware with Washington on Christmas night, 1776.",
      "month": 4,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "George Washington",
      "addedOrder": 11,
      "added": null,
      "icon": "🚣",
      "img": "delaware/screenshot.jpg",
      "alsoChristmas": false,
      "href": "delaware/"
    },
    {
      "id": "christmas-tree",
      "slug": "christmas-tree/",
      "title": "O Christmas Tree!",
      "summary": "Trim an evergreen tree and learn what its decorations mean.",
      "month": 4,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Plants & Trees",
      "addedOrder": 10,
      "added": null,
      "icon": "🎄",
      "img": "christmas-tree/screenshot.jpg",
      "alsoChristmas": true,
      "href": "christmas-tree/"
    },
    {
      "id": "man-of-war",
      "slug": "man-of-war/",
      "title": "Man-of-War!",
      "summary": "Explore a great warship's decks, cannons and a sailor's day.",
      "month": 2,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Ocean & Ships",
      "addedOrder": 9,
      "added": null,
      "icon": "⚓",
      "img": "man-of-war/screenshot.jpg",
      "alsoChristmas": false,
      "href": "man-of-war/"
    },
    {
      "id": "ships",
      "slug": "ships/",
      "title": "Ships Ahoy!",
      "summary": "Sail through ships of history, test floating, and build a ship.",
      "month": 2,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Ocean & Ships",
      "addedOrder": 8,
      "added": null,
      "icon": "⛵",
      "img": "ships/screenshot.jpg",
      "alsoChristmas": false,
      "href": "ships/"
    },
    {
      "id": "rock-cycle",
      "slug": "rock-cycle/",
      "title": "Rock Cycle Machine",
      "summary": "Melt, cool, press and squeeze rocks through the rock cycle.",
      "month": 3,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Rocks & Earth",
      "addedOrder": 7,
      "added": null,
      "icon": "🪨",
      "img": "rock-cycle/screenshot.jpg",
      "alsoChristmas": false,
      "href": "rock-cycle/"
    },
    {
      "id": "earth-layers",
      "slug": "earth-layers/",
      "title": "Journey to the Center of the Earth",
      "summary": "Dig from a Utah canyon down through the layers of the Earth.",
      "month": 3,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Rocks & Earth",
      "addedOrder": 6,
      "added": null,
      "icon": "🌋",
      "img": "earth-layers/screenshot.jpg",
      "alsoChristmas": false,
      "href": "earth-layers/"
    },
    {
      "id": "colonial-town",
      "slug": "colonial-town/",
      "title": "Liberty Village, 1774",
      "summary": "Meet the tradespeople of a colonial village in 1774.",
      "month": 3,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "1700s Independence",
      "addedOrder": 5,
      "added": null,
      "icon": "🏘️",
      "img": "colonial-town/screenshot.jpg",
      "alsoChristmas": false,
      "href": "colonial-town/"
    },
    {
      "id": "rock-lab",
      "slug": "rock-lab/",
      "title": "Rock Detective Lab",
      "summary": "Test real Utah rocks like a geologist and sort them.",
      "month": 3,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Rocks & Earth",
      "addedOrder": 4,
      "added": null,
      "icon": "🔍",
      "img": "rock-lab/screenshot.jpg",
      "alsoChristmas": false,
      "href": "rock-lab/"
    },
    {
      "id": "liberty-hall",
      "slug": "liberty-hall/",
      "title": "Liberty Hall, 1776",
      "summary": "Step into 1776 Philadelphia, ring the Liberty Bell and sign your name.",
      "month": 3,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "1700s Independence",
      "addedOrder": 3,
      "added": null,
      "icon": "🔔",
      "img": "liberty-hall/screenshot.jpg",
      "alsoChristmas": false,
      "href": "liberty-hall/"
    },
    {
      "id": "utah-valley",
      "slug": "utah-valley/",
      "title": "Utah Valley in 3D",
      "summary": "Fly over real Utah Valley mountains, seasons and ancient Lake Bonneville.",
      "month": null,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "anytime",
      "strand": "Home & Utah",
      "addedOrder": 2,
      "added": null,
      "icon": "🏔️",
      "img": "utah-valley/screenshot-overview.jpg",
      "alsoChristmas": false,
      "href": "utah-valley/"
    },
    {
      "id": "windmill",
      "slug": "windmill/",
      "title": "A Real Dutch Windmill",
      "summary": "Explore a real Dutch windmill and turn its sails into the wind.",
      "month": 2,
      "type": "app",
      "ages": [
        "family"
      ],
      "category": "month",
      "strand": "Netherlands",
      "addedOrder": 1,
      "added": null,
      "icon": "🌬️",
      "img": "windmill/screenshot-outside.png",
      "alsoChristmas": false,
      "href": "windmill/"
    }
  ],
  "printables": [
    {
      "id": "life-of-jesus-christ-timeline",
      "slug": "life-of-jesus-christ-timeline",
      "title": "Life of Jesus Christ Timeline",
      "summary": "Sorting board, untitled picture cards, and matching cards for placing and retelling actual events from the New Testament and the Book of Mormon, with a parent guide and answer key.",
      "month": null,
      "type": "printable",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "kids": [
        "family",
        "eliza",
        "ian",
        "luke",
        "theo"
      ],
      "pages": 11,
      "tag": "Gospel · Anytime",
      "strand": "Gospel & Scriptures",
      "href": "printables/life-of-jesus-christ-timeline.pdf",
      "img": "printables/thumbs/life-of-jesus-christ-timeline.jpg",
      "icon": "🖨️",
      "alsoGospel": true
    },
    {
      "id": "advent-2026-all",
      "slug": "advent-2026-all",
      "title": "Advent 2026: All Four Sundays",
      "summary": "The whole Advent set: Hope, Peace, Joy and Love, a family page plus a page for each child.",
      "month": 4,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 20,
      "tag": "Advent · December",
      "strand": "Advent · December",
      "href": "printables/advent-2026-all.pdf",
      "img": "printables/thumbs/advent-2026-all.jpg",
      "icon": "🖨️",
      "alsoChristmas": true
    },
    {
      "id": "advent-1-hope",
      "slug": "advent-1-hope",
      "title": "Advent 1: Hope",
      "summary": "Prophets look ahead to the birth of Jesus; a family page and pages for Eliza, Ian, Luke and Theo.",
      "month": 3,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 5,
      "tag": "Advent · November",
      "strand": "Advent · November",
      "href": "printables/advent-1-hope.pdf",
      "img": "printables/thumbs/advent-1-hope.jpg",
      "icon": "🖨️",
      "alsoChristmas": true
    },
    {
      "id": "advent-2-peace",
      "slug": "advent-2-peace",
      "title": "Advent 2: Peace",
      "summary": "The angels sing “Peace” to the shepherds; a family page and pages for each child.",
      "month": 4,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 5,
      "tag": "Advent · December",
      "strand": "Advent · December",
      "href": "printables/advent-2-peace.pdf",
      "img": "printables/thumbs/advent-2-peace.jpg",
      "icon": "🖨️",
      "alsoChristmas": true
    },
    {
      "id": "advent-3-joy",
      "slug": "advent-3-joy",
      "title": "Advent 3: Joy",
      "summary": "“Fear not,” the angel said: good tidings of great joy; a family page and pages for each child.",
      "month": 4,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 5,
      "tag": "Advent · December",
      "strand": "Advent · December",
      "href": "printables/advent-3-joy.pdf",
      "img": "printables/thumbs/advent-3-joy.jpg",
      "icon": "🖨️",
      "alsoChristmas": true
    },
    {
      "id": "advent-4-love",
      "slug": "advent-4-love",
      "title": "Advent 4: Love",
      "summary": "God’s gift of His Son and Nephi’s vision of the love of God; a family page and pages for each child.",
      "month": 4,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 5,
      "tag": "Advent · December",
      "strand": "Advent · December",
      "href": "printables/advent-4-love.pdf",
      "img": "printables/thumbs/advent-4-love.jpg",
      "icon": "🖨️",
      "alsoChristmas": true
    },
    {
      "id": "king-arthur-round-table-night-guide",
      "slug": "king-arthur-round-table-night-guide",
      "title": "Family Round Table Night",
      "summary": "A guide for a family Round Table evening, plus six seat shields to color.",
      "month": 3,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 2,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/king-arthur-round-table-night-guide.pdf",
      "img": "printables/thumbs/king-arthur-round-table-night-guide.jpg",
      "icon": "🖨️"
    },
    {
      "id": "king-arthur-knighting-ceremony-guide",
      "slug": "king-arthur-knighting-ceremony-guide",
      "title": "Knighting Ceremony Guide",
      "summary": "How to hold the knighting ceremony, with certificates for Eliza, Ian and Luke and a virtue tracker.",
      "month": 3,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 5,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/king-arthur-knighting-ceremony-guide.pdf",
      "img": "printables/thumbs/king-arthur-knighting-ceremony-guide.jpg",
      "icon": "🖨️"
    },
    {
      "id": "drawing-techniques-reference",
      "slug": "drawing-techniques-reference",
      "title": "Drawing Techniques",
      "summary": "Family reference sheet: eight ways to draw lines, shade, and bring back the light.",
      "month": null,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 1,
      "tag": "Drawing · Anytime",
      "strand": "Drawing · Anytime",
      "href": "printables/drawing-techniques-reference.pdf",
      "img": "printables/thumbs/drawing-techniques-reference.jpg",
      "icon": "🖨️"
    },
    {
      "id": "eliza-story-seeds-prompt-cards-and-planner",
      "slug": "eliza-story-seeds-prompt-cards-and-planner",
      "title": "Story Seeds",
      "summary": "Twelve story prompt cards to cut out, a story planner, and a page to write the story.",
      "month": 2,
      "type": "printable",
      "ages": [
        "age8"
      ],
      "kids": [
        "eliza"
      ],
      "pages": 4,
      "tag": "Writing · October",
      "strand": "Writing · October",
      "href": "printables/eliza-story-seeds-prompt-cards-and-planner.pdf",
      "img": "printables/thumbs/eliza-story-seeds-prompt-cards-and-planner.jpg",
      "icon": "🖨️"
    },
    {
      "id": "eliza-knights-code-copywork",
      "slug": "eliza-knights-code-copywork",
      "title": "The Knight’s Code Copywork",
      "summary": "Copy the Knight’s Code in careful handwriting, add more lines, and write your own promise.",
      "month": 3,
      "type": "printable",
      "ages": [
        "age8"
      ],
      "kids": [
        "eliza"
      ],
      "pages": 3,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/eliza-knights-code-copywork.pdf",
      "img": "printables/thumbs/eliza-knights-code-copywork.jpg",
      "icon": "🖨️"
    },
    {
      "id": "eliza-coat-of-arms",
      "slug": "eliza-coat-of-arms",
      "title": "My Coat of Arms",
      "summary": "Design a coat of arms: choose divisions, colors and symbols, then write a motto.",
      "month": 3,
      "type": "printable",
      "ages": [
        "age8"
      ],
      "kids": [
        "eliza"
      ],
      "pages": 1,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/eliza-coat-of-arms.pdf",
      "img": "printables/thumbs/eliza-coat-of-arms.jpg",
      "icon": "🖨️"
    },
    {
      "id": "eliza-knighthood-certificate",
      "slug": "eliza-knighthood-certificate",
      "title": "Certificate of Knighthood",
      "summary": "Eliza’s certificate for the knighting ceremony: “Be brave, be true, help those in need.”",
      "month": 3,
      "type": "printable",
      "ages": [
        "age8"
      ],
      "kids": [
        "eliza"
      ],
      "pages": 1,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/eliza-knighthood-certificate.pdf",
      "img": "printables/thumbs/eliza-knighthood-certificate.jpg",
      "icon": "🖨️"
    },
    {
      "id": "ian-pirate-time-clock-worksheet",
      "slug": "ian-pirate-time-clock-worksheet",
      "title": "Pirate Time",
      "summary": "Read and draw pirate clock faces, tell time to the hour and half hour, with an answer key.",
      "month": 2,
      "type": "printable",
      "ages": [
        "age6"
      ],
      "kids": [
        "ian"
      ],
      "pages": 3,
      "tag": "Telling Time · October",
      "strand": "Telling Time · October",
      "href": "printables/ian-pirate-time-clock-worksheet.pdf",
      "img": "printables/thumbs/ian-pirate-time-clock-worksheet.jpg",
      "icon": "🖨️"
    },
    {
      "id": "ian-treasure-sums-add-subtract-within-20",
      "slug": "ian-treasure-sums-add-subtract-within-20",
      "title": "Treasure Sums",
      "summary": "Add and subtract within 20 with treasure pictures and number lines, with an answer key.",
      "month": 2,
      "type": "printable",
      "ages": [
        "age6"
      ],
      "kids": [
        "ian"
      ],
      "pages": 3,
      "tag": "Math · October",
      "strand": "Math · October",
      "href": "printables/ian-treasure-sums-add-subtract-within-20.pdf",
      "img": "printables/thumbs/ian-treasure-sums-add-subtract-within-20.jpg",
      "icon": "🖨️"
    },
    {
      "id": "ian-knights-code-copywork",
      "slug": "ian-knights-code-copywork",
      "title": "The Knight’s Code Copywork",
      "summary": "Trace the gray words of the Knight’s Code, then write them yourself.",
      "month": 3,
      "type": "printable",
      "ages": [
        "age6"
      ],
      "kids": [
        "ian"
      ],
      "pages": 3,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/ian-knights-code-copywork.pdf",
      "img": "printables/thumbs/ian-knights-code-copywork.jpg",
      "icon": "🖨️"
    },
    {
      "id": "ian-coat-of-arms",
      "slug": "ian-coat-of-arms",
      "title": "My Coat of Arms",
      "summary": "Color and design a coat of arms: divisions, colors, symbols and a motto.",
      "month": 3,
      "type": "printable",
      "ages": [
        "age6"
      ],
      "kids": [
        "ian"
      ],
      "pages": 1,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/ian-coat-of-arms.pdf",
      "img": "printables/thumbs/ian-coat-of-arms.jpg",
      "icon": "🖨️"
    },
    {
      "id": "ian-knighthood-certificate",
      "slug": "ian-knighthood-certificate",
      "title": "Certificate of Knighthood",
      "summary": "Ian’s certificate for the knighting ceremony: “Be brave, be true, help those in need.”",
      "month": 3,
      "type": "printable",
      "ages": [
        "age6"
      ],
      "kids": [
        "ian"
      ],
      "pages": 1,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/ian-knighthood-certificate.pdf",
      "img": "printables/thumbs/ian-knighthood-certificate.jpg",
      "icon": "🖨️"
    },
    {
      "id": "luke-shape-friends-shapes-and-counting",
      "slug": "luke-shape-friends-shapes-and-counting",
      "title": "Shape Friends",
      "summary": "Say, trace and color shapes, hunt for triangles, count, and trace numbers.",
      "month": 2,
      "type": "printable",
      "ages": [
        "age4"
      ],
      "kids": [
        "luke"
      ],
      "pages": 2,
      "tag": "Shapes · October",
      "strand": "Shapes · October",
      "href": "printables/luke-shape-friends-shapes-and-counting.pdf",
      "img": "printables/thumbs/luke-shape-friends-shapes-and-counting.jpg",
      "icon": "🖨️"
    },
    {
      "id": "luke-knights-code-copywork",
      "slug": "luke-knights-code-copywork",
      "title": "The Knight’s Code Tracing",
      "summary": "Trace the Knight’s Code with a finger and a crayon, and color the knight’s shield.",
      "month": 3,
      "type": "printable",
      "ages": [
        "age4"
      ],
      "kids": [
        "luke"
      ],
      "pages": 2,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/luke-knights-code-copywork.pdf",
      "img": "printables/thumbs/luke-knights-code-copywork.jpg",
      "icon": "🖨️"
    },
    {
      "id": "luke-coat-of-arms",
      "slug": "luke-coat-of-arms",
      "title": "My Coat of Arms",
      "summary": "Color and design a coat of arms with big, simple shapes and colors.",
      "month": 3,
      "type": "printable",
      "ages": [
        "age4"
      ],
      "kids": [
        "luke"
      ],
      "pages": 1,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/luke-coat-of-arms.pdf",
      "img": "printables/thumbs/luke-coat-of-arms.jpg",
      "icon": "🖨️"
    },
    {
      "id": "luke-knighthood-certificate",
      "slug": "luke-knighthood-certificate",
      "title": "Certificate of Knighthood",
      "summary": "Luke’s certificate for the knighting ceremony: “Be brave, be true, help those in need.”",
      "month": 3,
      "type": "printable",
      "ages": [
        "age4"
      ],
      "kids": [
        "luke"
      ],
      "pages": 1,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/luke-knighthood-certificate.pdf",
      "img": "printables/thumbs/luke-knighthood-certificate.jpg",
      "icon": "🖨️"
    },
    {
      "id": "theo-shield-coloring",
      "slug": "theo-shield-coloring",
      "title": "Theo’s Shield",
      "summary": "A big, simple shield with a star to color any way he likes.",
      "month": 3,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "theo"
      ],
      "pages": 1,
      "tag": "King Arthur · November",
      "strand": "King Arthur · November",
      "href": "printables/theo-shield-coloring.pdf",
      "img": "printables/thumbs/theo-shield-coloring.jpg",
      "icon": "🖨️"
    },
    {
      "id": "ancestor-activity-packet",
      "slug": "ancestor-activity-packet",
      "title": "Our Family’s Faith Stories",
      "summary": "Ancestor activity packet: true family stories to read, color and remember, with worksheets and a family tree.",
      "month": null,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 18,
      "tag": "Family History · Anytime",
      "strand": "Family History · Anytime",
      "href": "printables/ancestor-activity-packet.pdf",
      "img": "printables/thumbs/ancestor-activity-packet.jpg",
      "icon": "🖨️"
    },
    {
      "id": "grandma-kim-side-packet",
      "slug": "grandma-kim-side-packet",
      "title": "Our Family’s Faith Stories: Grandma Kim’s Side",
      "summary": "Grandma Kim’s ancestors and their faith stories, with coloring pages, worksheets and a family tree.",
      "month": null,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 22,
      "tag": "Family History · Anytime",
      "strand": "Family History · Anytime",
      "href": "printables/grandma-kim-side-packet.pdf",
      "img": "printables/thumbs/grandma-kim-side-packet.jpg",
      "icon": "🖨️"
    },
    {
      "id": "american-heritage-packet",
      "slug": "american-heritage-packet",
      "title": "Our American Heritage: Colonial Ancestors",
      "summary": "Grandpa William Bradford, the Mayflower and our colonial ancestors, with stories, coloring pages and family lines.",
      "month": 2,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 37,
      "tag": "Family History · October",
      "strand": "Family History · October",
      "href": "printables/american-heritage-packet.pdf",
      "img": "printables/thumbs/american-heritage-packet.jpg",
      "icon": "🖨️"
    },
    {
      "id": "poetry-corner-family-packet",
      "slug": "poetry-corner-family-packet",
      "title": "Poetry Corner Family Packet",
      "summary": "Copywork pages and Friday poetry-tea read-aloud pages for all 12 months of Poetry Corner.",
      "month": null,
      "type": "printable",
      "ages": [
        "family"
      ],
      "kids": [
        "family"
      ],
      "pages": 48,
      "tag": "Poetry & Recitation · Anytime",
      "strand": "Poetry & Recitation · Anytime",
      "href": "printables/poetry-corner-family-packet.pdf",
      "img": "printables/thumbs/poetry-corner-family-packet.jpg",
      "icon": "🖨️"
    },
    {
      "id": "magnet-tile-challenge-cards",
      "slug": "magnet-tile-challenge-cards",
      "title": "Magnet-Tile Architecture Challenge Cards",
      "summary": "Build the Eiffel Tower, Arc de Triomphe, a Swiss chalet, a Canadian cabin and voyageur canoe, and a greenhouse with square and triangle magnet tiles. Easy, medium, and challenge cards for ages 4, 6, and 8.",
      "month": 5,
      "type": "printable",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "kids": [
        "family",
        "eliza",
        "ian",
        "luke"
      ],
      "pages": 17,
      "tag": "Architecture · January",
      "strand": "France, Canada & Switzerland · January",
      "href": "printables/magnet-tile-challenge-cards.pdf",
      "img": "printables/thumbs/magnet-tile-challenge-cards.jpg",
      "icon": "🖨️"
    },
    {
      "id": "lafayette-living-room-play",
      "slug": "lafayette-living-room-play",
      "title": "The Boy Who Sailed for Liberty",
      "summary": "A ten-minute living-room play about young Lafayette, the ship Victoire, and his friendship with Washington, with a director part for Eliza, short lines for Ian and Luke, and a bell-and-flag job for Theo.",
      "month": 5,
      "type": "printable",
      "ages": [
        "age8",
        "age6",
        "age4",
        "family"
      ],
      "kids": [
        "family",
        "eliza",
        "ian",
        "luke",
        "theo"
      ],
      "pages": 9,
      "tag": "American Revolution · January",
      "strand": "American Revolution · January",
      "href": "printables/lafayette-living-room-play.pdf",
      "img": "printables/thumbs/lafayette-living-room-play.jpg",
      "icon": "🖨️"
    }
  ],
  "videos": [
    {
      "id": "salt-lake-temple-timelapse",
      "slug": "salt-lake-temple-timelapse",
      "title": "Salt Lake Temple, 1853–1893",
      "summary": "Watch forty years of building pass by as the Salt Lake Temple rises from its first foundation stones to its dedication.",
      "month": null,
      "type": "video",
      "ages": [
        "family"
      ],
      "tag": "Utah History · Anytime",
      "strand": "Utah History · Anytime",
      "duration": "1:48",
      "href": "videos/salt-lake-temple-timelapse.mp4",
      "img": "videos/thumbs/salt-lake-temple-timelapse.jpg",
      "icon": "🎬"
    },
    {
      "id": "how-rainbows-work",
      "slug": "how-rainbows-work",
      "title": "How Do Rainbows Work?",
      "summary": "Follow sunlight into a raindrop to see how light bends, bounces and spreads into the colors of a rainbow.",
      "month": null,
      "type": "video",
      "ages": [
        "family"
      ],
      "tag": "Science · Anytime",
      "strand": "Science · Anytime",
      "duration": "1:26",
      "href": "videos/how-rainbows-work.mp4",
      "img": "videos/thumbs/how-rainbows-work.jpg",
      "icon": "🎬"
    },
    {
      "id": "why-do-football-players-wear-eye-black",
      "slug": "why-do-football-players-wear-eye-black",
      "title": "How Does Eye Black Work?",
      "summary": "Find out why football players wear black stripes under their eyes, and try a simple light experiment at home.",
      "month": null,
      "type": "video",
      "ages": [
        "family"
      ],
      "tag": "Science · Anytime",
      "strand": "Science · Anytime",
      "duration": "1:29",
      "href": "videos/why-do-football-players-wear-eye-black.mp4",
      "img": "videos/thumbs/why-do-football-players-wear-eye-black.jpg",
      "icon": "🎬"
    },
    {
      "id": "why-is-the-ocean-salty",
      "slug": "why-is-the-ocean-salty",
      "title": "Why Is the Ocean Salty?",
      "summary": "Follow rain, rivers and rocks to discover where the salt in the ocean comes from.",
      "month": 2,
      "type": "video",
      "ages": [
        "family"
      ],
      "tag": "Ocean & Ships · October",
      "strand": "Ocean & Ships · October",
      "duration": "1:28",
      "href": "videos/why-is-the-ocean-salty.mp4",
      "img": "videos/thumbs/why-is-the-ocean-salty.jpg",
      "icon": "🎬"
    },
    {
      "id": "how-does-a-seed-know-which-way-is-up",
      "slug": "how-does-a-seed-know-which-way-is-up",
      "title": "How Does a Seed Know Which Way Is Up?",
      "summary": "See how water and warmth wake a seed, how roots grow down, and how shoots grow up toward the light.",
      "month": 5,
      "type": "video",
      "ages": [
        "family"
      ],
      "tag": "Gardening · January",
      "strand": "Gardening · January",
      "duration": "1:35",
      "href": "videos/how-does-a-seed-know-which-way-is-up.mp4",
      "img": "videos/thumbs/how-does-a-seed-know-which-way-is-up.jpg",
      "icon": "🎬"
    }
  ],
  "kids": [
    {
      "id": "family",
      "name": "Family"
    },
    {
      "id": "eliza",
      "name": "Eliza",
      "age": 8
    },
    {
      "id": "ian",
      "name": "Ian",
      "age": 6
    },
    {
      "id": "luke",
      "name": "Luke",
      "age": 4
    },
    {
      "id": "theo",
      "name": "Theo",
      "age": 2
    }
  ],
  "accents": {
    "2": "#2f5f78",
    "3": "#8a5a2b",
    "4": "#8a3b32",
    "anytime": "#6b5a3e",
    "games": "#355c7d",
    "christmas": "#1f5f45",
    "default": "#5b6b4a",
    "gospel": "#3c5b74"
  }
};
