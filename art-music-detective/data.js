/* Art & Music Detective — 12-Month Rotation & Fingerprints
   Stewart Homeschooling Resources — 100% Public Domain Works & Local Assets */

window.AMD_DATA = {
  tiers: [
    {
      id: "luke",
      label: "Luke (4)",
      role: "Little Explorer",
      desc: "2 big picture or mood choices with warm clues."
    },
    {
      id: "ian",
      label: "Ian (6)",
      role: "Junior Detective",
      desc: "3 portrait choices with 1 auto-revealed clue + hint."
    },
    {
      id: "eliza",
      label: "Eliza (8)",
      role: "Master Detective",
      desc: "Spot both the Period and the Master with 3 tap-to-reveal clues."
    }
  ],

  offlineCue: {
    title: "5-Minute Offline Home Cue",
    subtitle: "Simple daily habits for the kitchen table — no prep needed.",
    picture: "Print or display one painting on the fridge or easel. At lunch, ask: “What is one new detail you noticed today?”",
    music: "Play one short track from the Composer of the Month during breakfast or lunch. Ask: “What instruments do you hear? Could you march to this, or float to it?”"
  },

  periods: [
    "High Renaissance",
    "Baroque",
    "Classical",
    "Romanticism",
    "American Realism",
    "Impressionism",
    "Post-Impressionism",
    "Early Modern / Abstract"
  ],

  // 12-month rotation aligned 1:1 with catalog.js
  months: [
    {
      siteMonth: 4,
      calendar: 12,
      slug: "dec",
      name: "December",
      themes: "George Washington · Rome & Italy · Plants & Trees · Art",
      ready: true,
      artist: {
        id: "michelangelo",
        name: "Michelangelo",
        period: "High Renaissance",
        country: "Italy",
        years: "1475–1564",
        portrait: "img/portrait-michelangelo.webp",
        clues: {
          brushwork: "Smooth fresco plaster and crisp carved stone lines — no fuzzy dabs.",
          light: "Even, clear daylight that makes bodies look 3D like marble statues.",
          subject: "Grand Bible heroes, prophets, and lifelike human figures."
        },
        reveal: "Michelangelo painted figures so strong and sculptural they look like marble statues — a hallmark of the High Renaissance.",
        works: [
          {
            id: "michelangelo-creation",
            title: "The Creation of Adam",
            year: "c. 1512",
            medium: "Fresco (Sistine Chapel detail)",
            img: "img/dec-michelangelo-creation.webp",
            lookFor: "Notice the two outstretched hands almost touching in the center, and how smooth and sculptural every figure looks.",
            lukePrompt: "Which picture shows two outstretched hands almost touching on a painted ceiling?",
            lukeCue: "Smooth painted ceiling with grand Bible figures"
          },
          {
            id: "michelangelo-sibyl",
            title: "The Delphic Sibyl",
            year: "1509",
            medium: "Fresco (Sistine Chapel)",
            img: "img/dec-michelangelo-sibyl.webp",
            lookFor: "Look at the bright swirling robes, the open scroll, and the strong, clear lighting across her face.",
            lukePrompt: "Which picture shows a prophetess holding an open scroll in bright flowing robes?",
            lukeCue: "Strong figure holding a scroll in clear light"
          },
          {
            id: "michelangelo-david",
            title: "David (Detail)",
            year: "1501–1504",
            medium: "Carved Carrara marble",
            img: "img/dec-michelangelo-david.webp",
            lookFor: "Look at the crisp curls of marble hair, his determined gaze, and his hand resting on the sling over his shoulder.",
            lukePrompt: "Which artwork is carved out of white marble with curly hair and a brave look?",
            lukeCue: "Crisp white marble statue"
          },
          {
            id: "michelangelo-pieta",
            title: "Pietà",
            year: "1498–1499",
            medium: "Carved Carrara marble",
            img: "img/dec-michelangelo-pieta.webp",
            lookFor: "Notice how soft and folded the stone drapery looks — hard marble carved to look like real cloth.",
            lukePrompt: "Which sculpture turns hard white marble into soft, gentle folds of cloth?",
            lukeCue: "Gentle marble sculpture with carved folds"
          }
        ]
      },
      composer: {
        id: "vivaldi",
        name: "Antonio Vivaldi",
        period: "Baroque",
        country: "Italy",
        years: "1678–1741",
        portrait: "img/portrait-vivaldi.webp",
        clues: {
          instruments: "A bright solo violin backed by strings and a sparkling harpsichord.",
          tempo: "Crisp, steady, energetic pulse like a ticking clock or dancing feet.",
          mood: "Paints vivid weather and outdoor nature scenes in sound."
        },
        reveal: "Vivaldi's solo violin and steady Baroque string pulse paint weather pictures — like shivering snow and spring birds.",
        clips: [
          {
            id: "dec-vivaldi-1",
            title: "The Four Seasons — Winter, Mvt. 1",
            subtitle: "Shivering strings in icy wind",
            file: "dec-vivaldi-1.mp3",
            listenFor: "Hear the quick, repeated chattering notes — like teeth shivering in freezing winter air!",
            lukePrompt: "Does this music feel like shivering in icy snow, or floating on a sleepy cloud?",
            lukeRight: "Shivering in icy snow",
            lukeWrong: "Floating on a sleepy cloud"
          },
          {
            id: "dec-vivaldi-2",
            title: "The Four Seasons — Winter, Mvt. 2",
            subtitle: "Gentle pizzicato raindrops by the fire",
            file: "dec-vivaldi-2.mp3",
            listenFor: "Listen for the plucked string raindrops while a warm solo violin sings by the fireside.",
            lukePrompt: "Does this music sound like cozy raindrops by a warm fire, or a loud marching parade?",
            lukeRight: "Cozy raindrops by a warm fire",
            lukeWrong: "A loud marching parade"
          },
          {
            id: "dec-vivaldi-3",
            title: "The Four Seasons — Spring, Mvt. 1",
            subtitle: "Cheerful opening & chirping violin birds",
            file: "dec-vivaldi-3.mp3",
            listenFor: "Hear the bright, sunny violin melody bouncing along to welcome springtime!",
            lukePrompt: "Does this music feel like a bright, sunny spring morning, or a dark stormy night?",
            lukeRight: "A bright, sunny spring morning",
            lukeWrong: "A dark stormy night"
          },
          {
            id: "dec-vivaldi-4",
            title: "The Four Seasons — Autumn, Mvt. 1",
            subtitle: "Lively harvest dance",
            file: "dec-vivaldi-4.mp3",
            listenFor: "Tap your foot to the crisp, joyful harvest dance played by the strings!",
            lukePrompt: "Does this music feel like a lively harvest dance, or a quiet bedtime lullaby?",
            lukeRight: "A lively harvest dance",
            lukeWrong: "A quiet bedtime lullaby"
          }
        ]
      }
    },
    {
      siteMonth: 5,
      calendar: 1,
      slug: "jan",
      name: "January",
      themes: "American Revolution · France, Canada & Switzerland · Gardening · Poetry",
      ready: true,
      artist: {
        id: "monet",
        name: "Claude Monet",
        period: "Impressionism",
        country: "France",
        years: "1840–1926",
        portrait: "img/portrait-monet.webp",
        clues: {
          brushwork: "Short, visible dabs and strokes of paint — up close it looks like confetti, far away it glows!",
          light: "Shimmering outdoor sunlight, reflections on water, and soft pastel shadows (no heavy black outlines).",
          subject: "Gardens, lily ponds, bridges, skies, and fleeting moments outdoors."
        },
        reveal: "Monet used quick, unblended dabs of sunlight and color to catch a fleeting outdoor moment — the heart of Impressionism.",
        works: [
          {
            id: "monet-water-lilies",
            title: "Water Lilies",
            year: "1906",
            medium: "Oil on canvas",
            img: "img/jan-monet-water-lilies.webp",
            lookFor: "Step back and watch the short dabs of pink, green, and blue turn into floating flowers on reflective water.",
            lukePrompt: "Which painting is full of colorful floating lily pads and glowing reflections on water?",
            lukeCue: "Dabs of sunlight on a lily pond"
          },
          {
            id: "monet-bridge",
            title: "Bridge over a Pond of Water Lilies",
            year: "1899",
            medium: "Oil on canvas",
            img: "img/jan-monet-bridge.webp",
            lookFor: "Spot the arched green garden bridge tucked under weeping willows and surrounded by dappled light.",
            lukePrompt: "Which painting shows a cozy green bridge curving over a sunny garden pond?",
            lukeCue: "Garden bridge over shimmering water"
          },
          {
            id: "monet-sunrise",
            title: "Impression, Sunrise",
            year: "1872",
            medium: "Oil on canvas",
            img: "img/jan-monet-sunrise.webp",
            lookFor: "Notice the glowing orange sun reflecting in quick horizontal dabs across the misty blue harbor.",
            lukePrompt: "Which painting shows a glowing orange sun rising over misty blue water?",
            lukeCue: "Glowing orange sun on misty harbor"
          },
          {
            id: "monet-parasol",
            title: "Woman with a Parasol",
            year: "1875",
            medium: "Oil on canvas",
            img: "img/jan-monet-parasol.webp",
            lookFor: "Feel the breezy outdoor day — soft clouds, tall grass, and sunlit shadows across her white dress.",
            lukePrompt: "Which painting shows a windy, sunny walk outdoors with a parasol against bright clouds?",
            lukeCue: "Breezy sunlit clouds and green grass"
          }
        ]
      },
      composer: {
        id: "debussy",
        name: "Claude Debussy",
        period: "Impressionism",
        country: "France",
        years: "1862–1918",
        portrait: "img/portrait-debussy.webp",
        clues: {
          instruments: "Dreamy solo piano or shimmering harp, flute, and muted strings.",
          tempo: "Floating and unhurried — like drifting clouds (hard to march to!).",
          mood: "Soft, misty, and colorful, like moonlight or ripples on a pond."
        },
        reveal: "Debussy's floating chords and shimmering piano colors paint moonlight and water — Impressionism for your ears.",
        clips: [
          {
            id: "jan-debussy-1",
            title: "Clair de Lune",
            subtitle: "Moonlight on solo piano",
            file: "jan-debussy-1.mp3",
            listenFor: "Notice how the gentle piano chords float softly without a strict marching beat — just like moonlight.",
            lukePrompt: "Does this music feel like soft moonlight floating on water, or stomping boots in a parade?",
            lukeRight: "Soft moonlight floating on water",
            lukeWrong: "Stomping boots in a parade"
          },
          {
            id: "jan-debussy-2",
            title: "Arabesque No. 1",
            subtitle: "Rippling piano arpeggios",
            file: "jan-debussy-2.mp3",
            listenFor: "Hear the piano notes rippling up and down like water streaming over smooth pebbles.",
            lukePrompt: "Does this music sound like rippling water in a garden stream, or banging drums?",
            lukeRight: "Rippling water in a garden stream",
            lukeWrong: "Banging drums"
          },
          {
            id: "jan-debussy-3",
            title: "La Mer (I. From Dawn to Noon)",
            subtitle: "Swelling ocean waves",
            file: "jan-debussy-3.mp3",
            listenFor: "Listen to the shimmering instruments rise and fall like big ocean swells under the sun.",
            lukePrompt: "Does this music feel like ocean waves rising and glowing, or a tiny ticking clock?",
            lukeRight: "Ocean waves rising and glowing",
            lukeWrong: "A tiny ticking clock"
          },
          {
            id: "jan-debussy-4",
            title: "Golliwogg's Cakewalk",
            subtitle: "Playful rhythmic bounce",
            file: "jan-debussy-4.mp3",
            listenFor: "Hear the quirky, cheerful piano bounce — Debussy wrote this playful piece for his young daughter!",
            lukePrompt: "Does this music feel like a silly, bouncy toy dance, or a sleepy thunderstorm?",
            lukeRight: "A silly, bouncy toy dance",
            lukeWrong: "A sleepy thunderstorm"
          }
        ]
      }
    },
    {
      siteMonth: 6, calendar: 2, slug: "feb", name: "February",
      themes: "A New Nation · Holy Land & Ancient Middle East · Insects",
      ready: false,
      preview: {
        artist: "Gilbert Stuart", artistPeriod: "Neoclassicism / Early American",
        artistFingerprints: "Smooth dignified portraits, dark backgrounds, glowing faces (George Washington).",
        composer: "Wolfgang Amadeus Mozart", composerPeriod: "Classical",
        composerFingerprints: "Crystal-clear catchy melodies, balanced phrases, playful elegance (Eine kleine Nachtmusik, Turkish March, Twinkle Variations)."
      }
    },
    {
      siteMonth: 7, calendar: 3, slug: "mar", name: "March",
      themes: "1800s Expansion · Arabia & Crusades · Birds",
      ready: false,
      preview: {
        artist: "Albert Bierstadt", artistPeriod: "American Romanticism",
        artistFingerprints: "Towering western mountains, golden shafts of light, tiny people in huge nature (Among the Sierra Nevada).",
        composer: "Camille Saint-Saëns", composerPeriod: "Romanticism",
        composerFingerprints: "Playful orchestral storytelling (Carnival of the Animals: The Swan, Aviary, Aquarium, Fossils)."
      }
    },
    {
      siteMonth: 8, calendar: 4, slug: "apr", name: "April",
      themes: "Abraham Lincoln · Africa & Ancient Egypt · Animals",
      ready: false,
      preview: {
        artist: "Henri Rousseau", artistPeriod: "Post-Impressionism",
        artistFingerprints: "Bold flat leaves, vivid dreamlike jungles, hidden animals (The Sleeping Gypsy, Tiger in a Tropical Storm).",
        composer: "Modest Mussorgsky", composerPeriod: "Romanticism",
        composerFingerprints: "Dramatic, bold Russian themes painting scenes (Pictures at an Exhibition: Promenade, Unhatched Chicks, Great Gate of Kiev)."
      }
    },
    {
      siteMonth: 9, calendar: 5, slug: "may", name: "May",
      themes: "Civil War · Latin America · Human Body",
      ready: false,
      preview: {
        artist: "Winslow Homer", artistPeriod: "American Realism",
        artistFingerprints: "Honest outdoor sunlight, kids playing, dramatic sea spray (Snap the Whip, Breezing Up).",
        composer: "Ludwig van Beethoven", composerPeriod: "Classical → Romantic",
        composerFingerprints: "Huge dynamic contrasts (whisper to thunder!) and unforgettable 4-note motifs (5th Symphony, Ode to Joy, Für Elise, Moonlight Sonata)."
      }
    },
    {
      siteMonth: 10, calendar: 6, slug: "jun", name: "June",
      themes: "1900s & World Wars · Germany, Russia & Eastern Europe",
      ready: false,
      preview: {
        artist: "Wassily Kandinsky", artistPeriod: "Early Modern / Abstract",
        artistFingerprints: "Bright geometric circles, lines, and colors dancing like music (Squares with Concentric Circles, Composition VIII).",
        composer: "Pyotr Ilyich Tchaikovsky", composerPeriod: "Romanticism",
        composerFingerprints: "Sweeping emotional strings and magical ballet melodies (Nutcracker, Swan Lake, 1812 Overture)."
      }
    },
    {
      siteMonth: 11, calendar: 7, slug: "jul", name: "July",
      themes: "America & World Overview",
      ready: false,
      preview: {
        artist: "Mary Cassatt", artistPeriod: "American Impressionism",
        artistFingerprints: "Soft pastel and oil brushwork capturing tender everyday family moments (The Child's Bath, Children Playing on the Beach).",
        composer: "Antonín Dvořák", composerPeriod: "Late Romanticism",
        composerFingerprints: "Warm folk-inspired melodies and rich brass and woodwinds (New World Symphony, Humoresque)."
      }
    },
    {
      siteMonth: 12, calendar: 8, slug: "aug", name: "August",
      themes: "American & World Biographies",
      ready: false,
      preview: {
        artist: "Leonardo da Vinci", artistPeriod: "High Renaissance",
        artistFingerprints: "Soft smoky shadows (sfumato), mysterious expressions, and invention sketches (Mona Lisa, Vitruvian Man).",
        composer: "Johann Sebastian Bach", composerPeriod: "Baroque",
        composerFingerprints: "Interweaving musical lines (like a braid!), steady rhythmic drive, organ, harpsichord, and cello (Cello Suite No. 1, Brandenburg No. 2)."
      }
    },
    {
      siteMonth: 1, calendar: 9, slug: "sep", name: "September",
      themes: "1500s Exploration · Asia, Scandinavia & South Seas · Stars",
      ready: false,
      preview: {
        artist: "Vincent van Gogh", artistPeriod: "Post-Impressionism",
        artistFingerprints: "Thick swirling brushstrokes, glowing yellow stars, and deep cobalt blues (The Starry Night, Sunflowers).",
        composer: "Edvard Grieg", composerPeriod: "Romanticism",
        composerFingerprints: "Crisp Nordic folk tunes that build from tiptoe to thunder (In the Hall of the Mountain King, Morning Mood)."
      }
    },
    {
      siteMonth: 2, calendar: 10, slug: "oct", name: "October",
      themes: "1600s Colonies · Netherlands · Ocean & Ships",
      ready: false,
      preview: {
        artist: "Johannes Vermeer", artistPeriod: "Dutch Baroque",
        artistFingerprints: "Quiet indoor rooms lit by a single left-hand window, luminous ultramarine blue and lemon yellow (Girl with a Pearl Earring, The Milkmaid).",
        composer: "George Frideric Handel", composerPeriod: "Baroque",
        composerFingerprints: "Grand royal horns, festive brass, and joyful soaring choruses (Water Music, Hallelujah Chorus, Royal Fireworks)."
      }
    },
    {
      siteMonth: 3, calendar: 11, slug: "nov", name: "November",
      themes: "1700s Independence · Britain & Legends · Rocks & Earth",
      ready: false,
      preview: {
        artist: "J. M. W. Turner", artistPeriod: "British Romanticism",
        artistFingerprints: "Glowing golden mist, dramatic swirling skies, and ships in stormlight (The Fighting Temeraire, Rain, Steam and Speed).",
        composer: "Joseph Haydn", composerPeriod: "Classical",
        composerFingerprints: "Bright, witty orchestra with musical jokes and sudden surprises (Surprise Symphony, Clock Symphony, Trumpet Concerto)."
      }
    }
  ]
};
