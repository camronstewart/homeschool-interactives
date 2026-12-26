/* Art & Music Detective — leveled recognition content
   Stewart Homeschooling Resources
   Public-domain / CC0 works hosted locally. Narration keys are ready for a later V2. */
window.AMD_DATA = {
  brand: "Stewart Homeschooling Resources",
  levels: [
    { id: "easy", label: "Easy", say: "Easy. Two very different makers.", count: 2, choices: 2, clues: "always", periods: false },
    { id: "medium", label: "Medium", say: "Medium. Four makers, with a few clues.", count: 4, choices: 4, clues: "some", periods: false },
    { id: "hard", label: "Hard", say: "Hard. Six makers. Clues only if you ask.", count: 6, choices: 3, clues: "ask", periods: false },
    { id: "expert", label: "Expert", say: "Expert. Eight makers, and the time they worked.", count: 8, choices: 4, clues: "ask", periods: true }
  ],
  sets: {
    art: {
      easy: ["kandinsky", "vermeer"],
      medium: ["michelangelo", "monet", "vangogh", "kandinsky"],
      hard: ["monet", "vangogh", "turner", "homer", "vermeer", "davinci"],
      expert: ["michelangelo", "davinci", "vermeer", "monet", "vangogh", "turner", "homer", "kandinsky"]
    },
    music: {
      easy: ["vivaldi", "debussy"],
      medium: ["vivaldi", "mozart", "tchaikovsky", "debussy"],
      hard: ["bach", "handel", "vivaldi", "mozart", "haydn", "beethoven"],
      expert: ["vivaldi", "bach", "handel", "mozart", "haydn", "beethoven", "tchaikovsky", "debussy"]
    }
  },
  artists: [
    {
      id: "michelangelo",
      name: "Michelangelo",
      short: "Michelangelo",
      period: "High Renaissance",
      years: "1475–1564",
      portrait: "img/portrait-michelangelo.webp",
      clue: "Strong figures that look carved, like marble.",
      sayClue: "Michelangelo makes strong figures that look carved, like marble.",
      clues: {
        brushwork: "Smooth paint and crisp carved stone. No fuzzy dabs.",
        light: "Clear daylight that makes bodies look solid.",
        subject: "Bible heroes, prophets, and lifelike people."
      },
      works: [
        { id: "michelangelo-creation", title: "The Creation of Adam", year: "c. 1512", img: "img/dec-michelangelo-creation.webp", look: "Two hands almost touch." },
        { id: "michelangelo-sibyl", title: "The Delphic Sibyl", year: "1509", img: "img/dec-michelangelo-sibyl.webp", look: "A strong figure holding a scroll." },
        { id: "michelangelo-david", title: "David", year: "1501–1504", img: "img/dec-michelangelo-david.webp", look: "White marble with curly hair." },
        { id: "michelangelo-pieta", title: "Pietà", year: "1498–1499", img: "img/dec-michelangelo-pieta.webp", look: "Marble carved to look like soft cloth." }
      ]
    },
    {
      id: "davinci",
      name: "Leonardo da Vinci",
      short: "Leonardo",
      period: "High Renaissance",
      years: "1452–1519",
      portrait: "img/portrait-davinci.webp",
      clue: "Soft, smoky shadows and quiet faces.",
      sayClue: "Leonardo uses soft, smoky shadows and quiet faces.",
      clues: {
        brushwork: "Soft edges that melt, called smoky shadow.",
        light: "Gentle light, with no hard outlines.",
        subject: "Portraits, holy scenes, and careful drawings."
      },
      works: [
        { id: "davinci-mona", title: "Mona Lisa", year: "c. 1503–1519", img: "img/davinci-mona.webp", look: "A quiet smile and soft shadows." },
        { id: "davinci-ermine", title: "Lady with an Ermine", year: "c. 1489–1491", img: "img/davinci-ermine.webp", look: "A woman holding a white ermine." },
        { id: "davinci-supper", title: "The Last Supper", year: "c. 1495–1498", img: "img/davinci-supper.webp", look: "Jesus and the apostles at a long table." },
        { id: "davinci-vitruvian", title: "Vitruvian Man", year: "c. 1490", img: "img/davinci-vitruvian.webp", look: "A drawing of a man in a circle and square." }
      ]
    },
    {
      id: "vermeer",
      name: "Johannes Vermeer",
      short: "Vermeer",
      period: "Baroque",
      years: "1632–1675",
      portrait: "img/portrait-vermeer.webp",
      portraitNote: "No confirmed portrait of Vermeer survives. This picture shows his painting Girl with a Pearl Earring.",
      clue: "Quiet pictures, soft daylight, and deep blue.",
      sayClue: "Vermeer paints quiet pictures with soft daylight and deep blue.",
      clues: {
        brushwork: "Smooth, quiet paint. Tiny dots of light.",
        light: "Soft daylight, often from a window.",
        subject: "People at home, and a city across the water."
      },
      works: [
        { id: "vermeer-pearl", title: "Girl with a Pearl Earring", year: "c. 1665", img: "img/vermeer-pearl.webp", look: "A girl looking back, with a pearl earring." },
        { id: "vermeer-milkmaid", title: "The Milkmaid", year: "c. 1658", img: "img/vermeer-milkmaid.webp", look: "A woman pouring milk by a window." },
        { id: "vermeer-letter", title: "Girl Reading a Letter at an Open Window", year: "c. 1657", img: "img/vermeer-letter.webp", look: "A girl reading a letter by a window." },
        { id: "vermeer-delft", title: "View of Delft", year: "c. 1660–1661", img: "img/vermeer-delft.webp", look: "A city across the water under big clouds." }
      ]
    },
    {
      id: "monet",
      name: "Claude Monet",
      short: "Monet",
      period: "Impressionism",
      years: "1840–1926",
      portrait: "img/portrait-monet.webp",
      clue: "Quick dabs of outdoor light and color.",
      sayClue: "Monet uses quick dabs of outdoor light and color.",
      clues: {
        brushwork: "Short dabs. Up close like confetti, far away it glows.",
        light: "Shimmering sunlight and soft shadows.",
        subject: "Gardens, water, bridges, and skies."
      },
      works: [
        { id: "monet-lilies", title: "Water Lilies", year: "1906", img: "img/jan-monet-water-lilies.webp", look: "Floating flowers on shining water." },
        { id: "monet-bridge", title: "Bridge over a Pond of Water Lilies", year: "1899", img: "img/jan-monet-bridge.webp", look: "A green bridge over a garden pond." },
        { id: "monet-sunrise", title: "Impression, Sunrise", year: "1872", img: "img/jan-monet-sunrise.webp", look: "An orange sun over misty water." },
        { id: "monet-parasol", title: "Woman with a Parasol", year: "1875", img: "img/jan-monet-parasol.webp", look: "A windy, sunny walk outdoors." }
      ]
    },
    {
      id: "vangogh",
      name: "Vincent van Gogh",
      short: "Van Gogh",
      period: "Post-Impressionism",
      years: "1853–1890",
      portrait: "img/portrait-vangogh.webp",
      clue: "Thick, swirling strokes and glowing yellow.",
      sayClue: "Van Gogh uses thick, swirling strokes and glowing yellow.",
      clues: {
        brushwork: "Thick strokes you can almost feel.",
        light: "Glowing yellows and deep blues.",
        subject: "Starry skies, sunflowers, rooms, and night cafés."
      },
      works: [
        { id: "vangogh-starry", title: "The Starry Night", year: "1889", img: "img/vangogh-starry.webp", look: "Swirling stars over a quiet town." },
        { id: "vangogh-sunflowers", title: "Sunflowers", year: "1888", img: "img/vangogh-sunflowers.webp", look: "Yellow sunflowers in a vase." },
        { id: "vangogh-bedroom", title: "The Bedroom", year: "1888", img: "img/vangogh-bedroom.webp", look: "A yellow bed in a blue room." },
        { id: "vangogh-cafe", title: "The Night Café", year: "1888", img: "img/vangogh-cafe.webp", look: "A café at night with a green table." }
      ]
    },
    {
      id: "turner",
      name: "J. M. W. Turner",
      short: "Turner",
      period: "Romanticism",
      years: "1775–1851",
      portrait: "img/portrait-turner.webp",
      clue: "Golden mist, storm light, and glowing skies.",
      sayClue: "Turner paints golden mist, storm light, and glowing skies.",
      clues: {
        brushwork: "Loose paint that melts into mist.",
        light: "Blazing sun, fog, and storm glow.",
        subject: "Ships, trains, mountains, and wild weather."
      },
      works: [
        { id: "turner-temeraire", title: "The Fighting Temeraire", year: "1839", img: "img/turner-temeraire.webp", look: "A tall ship towed at sunset." },
        { id: "turner-rain", title: "Rain, Steam and Speed", year: "1844", img: "img/turner-rain.webp", look: "A train rushing through rain and mist." },
        { id: "turner-hannibal", title: "Snow Storm: Hannibal and his Army Crossing the Alps", year: "1812", img: "img/turner-hannibal.webp", look: "A wild snowstorm over mountains." }
      ]
    },
    {
      id: "homer",
      name: "Winslow Homer",
      short: "Homer",
      period: "American Realism",
      years: "1836–1910",
      portrait: "img/portrait-homer.webp",
      clue: "Real outdoor light, sea spray, and everyday life.",
      sayClue: "Winslow Homer paints real outdoor light, sea spray, and everyday life.",
      clues: {
        brushwork: "Clear, honest paint. Not swirly, not dotted.",
        light: "Bright outdoor sun and stormy sea light.",
        subject: "Children playing, boats, and the ocean."
      },
      works: [
        { id: "homer-snap", title: "Snap the Whip", year: "1872", img: "img/homer-snap.webp", look: "Children playing snap-the-whip outdoors." },
        { id: "homer-breezing", title: "Breezing Up (A Fair Wind)", year: "1876", img: "img/homer-breezing.webp", look: "A sailboat on a breezy day." },
        { id: "homer-gulf", title: "The Gulf Stream", year: "1899", img: "img/homer-gulf.webp", look: "A small boat on a rough sea." },
        { id: "homer-herring", title: "The Herring Net", year: "1885", img: "img/homer-herring.webp", look: "Fishermen hauling a net at sea." }
      ]
    },
    {
      id: "kandinsky",
      name: "Wassily Kandinsky",
      short: "Kandinsky",
      period: "Early Modern",
      years: "1866–1944",
      portrait: "img/portrait-kandinsky.webp",
      clue: "Circles, lines, and colors dancing like music.",
      sayClue: "Kandinsky paints circles, lines, and colors dancing like music.",
      clues: {
        brushwork: "Shapes and colors, not a real-life scene.",
        light: "Bright color itself is the light.",
        subject: "Circles, squares, and lines that feel like music."
      },
      works: [
        { id: "kandinsky-comp8", title: "Composition VIII", year: "1923", img: "img/kandinsky-comp8.webp", look: "Circles and lines on a pale ground." },
        { id: "kandinsky-circles", title: "Squares with Concentric Circles", year: "1913", img: "img/kandinsky-circles.webp", look: "A grid of squares with glowing circles." },
        { id: "kandinsky-yrb", title: "Yellow-Red-Blue", year: "1925", img: "img/kandinsky-yrb.webp", look: "A yellow circle and a blue circle." },
        { id: "kandinsky-white2", title: "On White II", year: "1923", img: "img/kandinsky-white2.webp", look: "Sharp shapes floating on white." }
      ]
    }
  ],
  composers: [
    {
      id: "vivaldi",
      name: "Antonio Vivaldi",
      short: "Vivaldi",
      period: "Baroque",
      years: "1678–1741",
      portrait: "img/portrait-vivaldi.webp",
      clue: "A bright violin and a steady dancing beat.",
      sayClue: "Vivaldi uses a bright violin and a steady dancing beat.",
      clues: {
        instruments: "Solo violin with strings.",
        tempo: "Crisp and steady, like dancing feet.",
        mood: "Weather pictures: snow, rain, spring, harvest."
      },
      works: [
        { id: "vivaldi-1", title: "Winter, from The Four Seasons", file: "audio/dec-vivaldi-1.mp3", listen: "Quick notes like shivering in snow." },
        { id: "vivaldi-2", title: "Winter, slow movement", file: "audio/dec-vivaldi-2.mp3", listen: "Soft plucked notes, like rain by a fire." },
        { id: "vivaldi-3", title: "Spring, from The Four Seasons", file: "audio/dec-vivaldi-3.mp3", listen: "A bright spring song." },
        { id: "vivaldi-4", title: "Autumn, from The Four Seasons", file: "audio/dec-vivaldi-4.mp3", listen: "A lively harvest dance." }
      ]
    },
    {
      id: "bach",
      name: "Johann Sebastian Bach",
      short: "Bach",
      period: "Baroque",
      years: "1685–1750",
      portrait: "img/portrait-bach.webp",
      clue: "Musical lines woven together like a braid.",
      sayClue: "Bach weaves musical lines together like a braid.",
      clues: {
        instruments: "Keyboard, strings, or a small ensemble.",
        tempo: "Steady and walking, with busy inner lines.",
        mood: "Clear, ordered, and singing."
      },
      works: [
        { id: "bach-1", title: "Goldberg Variations, Aria", file: "audio/bach-1.mp3", listen: "A gentle keyboard song." },
        { id: "bach-2", title: "Goldberg Variations, Variation 1", file: "audio/bach-2.mp3", listen: "The same song, now dancing." },
        { id: "bach-3", title: "Badinerie", file: "audio/bach-3.mp3", listen: "A light, playful flute tune." },
        { id: "bach-4", title: "Jesu, Joy of Man's Desiring", file: "audio/bach-4.mp3", listen: "A flowing line over a steady pulse." }
      ]
    },
    {
      id: "handel",
      name: "George Frideric Handel",
      short: "Handel",
      period: "Baroque",
      years: "1685–1759",
      portrait: "img/portrait-handel.webp",
      clue: "Grand, festive music with horns and a royal feel.",
      sayClue: "Handel writes grand, festive music with a royal feel.",
      clues: {
        instruments: "Orchestra with horns and bright strings.",
        tempo: "Stately dances and bold steps.",
        mood: "Festive, outdoor, and ceremonial."
      },
      works: [
        { id: "handel-1", title: "Water Music, Allegro", file: "audio/handel-1.mp3", listen: "Bright orchestral steps." },
        { id: "handel-2", title: "Water Music, Alla hornpipe", file: "audio/handel-2.mp3", listen: "A famous hornpipe dance." },
        { id: "handel-3", title: "Water Music, Minuet", file: "audio/handel-3.mp3", listen: "A graceful court dance." },
        { id: "handel-4", title: "Water Music, Bourrée", file: "audio/handel-4.mp3", listen: "A quick, cheerful dance." }
      ]
    },
    {
      id: "mozart",
      name: "Wolfgang Amadeus Mozart",
      short: "Mozart",
      period: "Classical",
      years: "1756–1791",
      portrait: "img/portrait-mozart.webp",
      clue: "Clear, singing tunes that feel balanced and bright.",
      sayClue: "Mozart writes clear, singing tunes that feel balanced and bright.",
      clues: {
        instruments: "Strings and a Classical orchestra.",
        tempo: "Light, dancing, and easy to follow.",
        mood: "Playful, elegant, and songlike."
      },
      works: [
        { id: "mozart-1", title: "Eine kleine Nachtmusik, Allegro", file: "audio/mozart-1.mp3", listen: "A bright opening everyone knows." },
        { id: "mozart-2", title: "Eine kleine Nachtmusik, Romance", file: "audio/mozart-2.mp3", listen: "A gentle singing middle." },
        { id: "mozart-3", title: "Eine kleine Nachtmusik, Minuet", file: "audio/mozart-3.mp3", listen: "A courtly dance." },
        { id: "mozart-4", title: "Eine kleine Nachtmusik, Rondo", file: "audio/mozart-4.mp3", listen: "A tune that keeps coming back." }
      ]
    },
    {
      id: "haydn",
      name: "Joseph Haydn",
      short: "Haydn",
      period: "Classical",
      years: "1732–1809",
      portrait: "img/portrait-haydn.webp",
      clue: "Witty tunes, with little surprises.",
      sayClue: "Haydn writes witty tunes, with little surprises.",
      clues: {
        instruments: "String quartet: two violins, viola, and cello.",
        tempo: "Light, neat, and playful.",
        mood: "Cheerful, with a wink."
      },
      works: [
        { id: "haydn-1", title: "Lark Quartet, first movement", file: "audio/haydn-1.mp3", listen: "A high violin sings like a lark." },
        { id: "haydn-2", title: "Lark Quartet, slow movement", file: "audio/haydn-2.mp3", listen: "A calm, singing line." },
        { id: "haydn-3", title: "Lark Quartet, minuet", file: "audio/haydn-3.mp3", listen: "A neat dance." },
        { id: "haydn-4", title: "Lark Quartet, finale", file: "audio/haydn-4.mp3", listen: "A quick, happy ending." }
      ]
    },
    {
      id: "beethoven",
      name: "Ludwig van Beethoven",
      short: "Beethoven",
      period: "Classical",
      years: "1770–1827",
      portrait: "img/portrait-beethoven.webp",
      clue: "Big contrasts: a whisper, then thunder.",
      sayClue: "Beethoven uses big contrasts: a whisper, then thunder.",
      clues: {
        instruments: "Full orchestra or strong piano.",
        tempo: "Driving, with sudden changes.",
        mood: "Bold, stormy, and unforgettable."
      },
      works: [
        { id: "beethoven-1", title: "Symphony No. 5, opening", file: "audio/beethoven-1.mp3", listen: "The famous short-short-short-long knock." },
        { id: "beethoven-2", title: "Symphony No. 5, slow movement", file: "audio/beethoven-2.mp3", listen: "A warmer, singing middle." },
        { id: "beethoven-3", title: "Egmont Overture", file: "audio/beethoven-3.mp3", listen: "A bold orchestral opening." },
        { id: "beethoven-4", title: "Pathétique Sonata, first movement", file: "audio/beethoven-4.mp3", listen: "Stormy piano, then a rushing theme." }
      ]
    },
    {
      id: "tchaikovsky",
      name: "Pyotr Ilyich Tchaikovsky",
      short: "Tchaikovsky",
      period: "Romanticism",
      years: "1840–1893",
      portrait: "img/portrait-tchaikovsky.webp",
      clue: "Sweeping, emotional melodies.",
      sayClue: "Tchaikovsky writes sweeping, emotional melodies.",
      clues: {
        instruments: "Lush orchestra and singing strings.",
        tempo: "Big waves of feeling.",
        mood: "Dramatic, tender, and grand."
      },
      works: [
        { id: "tchaikovsky-1", title: "Pathétique Symphony, first movement", file: "audio/tchaikovsky-1.mp3", listen: "A dark, singing opening." },
        { id: "tchaikovsky-2", title: "Pathétique Symphony, waltz", file: "audio/tchaikovsky-2.mp3", listen: "A graceful, unusual waltz." },
        { id: "tchaikovsky-3", title: "Pathétique Symphony, march", file: "audio/tchaikovsky-3.mp3", listen: "A rushing march." },
        { id: "tchaikovsky-4", title: "1812 Overture", file: "audio/tchaikovsky-4.mp3", listen: "A grand, festive orchestra." }
      ]
    },
    {
      id: "debussy",
      name: "Claude Debussy",
      short: "Debussy",
      period: "Impressionism",
      years: "1862–1918",
      portrait: "img/portrait-debussy.webp",
      clue: "Floating music, like moonlight or water.",
      sayClue: "Debussy writes floating music, like moonlight or water.",
      clues: {
        instruments: "Piano, or shimmering orchestra.",
        tempo: "Unhurried. Hard to march to.",
        mood: "Misty, soft, and colorful."
      },
      works: [
        { id: "debussy-1", title: "Clair de Lune", file: "audio/jan-debussy-1.mp3", listen: "Soft moonlight on piano." },
        { id: "debussy-2", title: "Arabesque No. 1", file: "audio/jan-debussy-2.mp3", listen: "Rippling piano notes." },
        { id: "debussy-3", title: "La Mer", file: "audio/jan-debussy-3.mp3", listen: "Ocean waves rising and falling." },
        { id: "debussy-4", title: "Cakewalk, from Children's Corner", file: "audio/jan-debussy-4.mp3", listen: "A playful, bouncy dance." }
      ]
    }
  ],
  credits: [
    "Artworks and portraits are public-domain images from Wikimedia Commons, stored locally.",
    "Michelangelo, Monet, Vivaldi, and Debussy files were already in this app.",
    "New paintings: Van Gogh, Leonardo, Vermeer, Turner, Homer, and Kandinsky, all published long before 1930.",
    "Vermeer has no confirmed portrait. His choice picture is Girl with a Pearl Earring.",
    "The Vivaldi picture is the traditional portrait long used for him. Scholars are not sure it shows Vivaldi.",
    "Music clips are short excerpts of public-domain or CC0 recordings from Wikimedia Commons: Musopen performances, the United States Marine Band, and the Vivaldi and Debussy clips already in this app.",
    "Picture-book scenes and buttons were made for Stewart Homeschooling Resources."
  ]
};
