/* Art & Music Detective — leveled recognition content
   Stewart Homeschooling Resources
   Public-domain / CC0 works hosted locally. Narration keys are ready for a later V2. */
window.AMD_DATA = {
  brand: "Stewart Homeschooling Resources",
  levels: [
    { id: "easy", label: "Easy", say: "Easy. Two very different makers.", count: 2, choices: 2, clues: "always", periods: false },
    { id: "medium", label: "Medium", say: "Medium. Four makers, with a few clues.", count: 4, choices: 4, clues: "some", periods: false },
    { id: "hard", label: "Hard", say: "Hard. Six makers. Clues only if you ask.", count: 6, choices: 6, clues: "ask", periods: false },
    { id: "expert", label: "Expert", say: "Expert. Eight makers, and the time they worked.", count: 8, choices: 8, clues: "ask", periods: true }
  ],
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
    },
    {
      id: "raphael",
      name: "Raphael",
      short: "Raphael",
      period: "High Renaissance",
      years: "1483–1520",
      portrait: "img/portrait-raphael.webp",
      clue: "Calm, balanced pictures with gentle faces.",
      sayClue: "Raphael paints calm, balanced pictures with gentle faces.",
      clues: {
        brushwork: "Smooth paint and graceful lines.",
        light: "Soft, even light on quiet faces.",
        subject: "Holy families, saints, and wise teachers."
      },
      works: [
        { id: "raphael-athens", title: "The School of Athens", year: "1509–1511", img: "img/raphael-athens.webp", look: "Teachers gathered under a great arch." },
        { id: "raphael-sistine", title: "Sistine Madonna", year: "1512", img: "img/raphael-sistine.webp", look: "Mary holding the child, with two small angels." },
        { id: "raphael-meadow", title: "The Madonna of the Meadow", year: "1506", img: "img/raphael-meadow.webp", look: "Mary with two children in a green meadow." },
        { id: "raphael-george", title: "Saint George and the Dragon", year: "c. 1506", img: "img/raphael-george.webp", look: "A knight on a white horse." }
      ]
    },
    {
      id: "durer",
      name: "Albrecht Dürer",
      short: "Dürer",
      period: "Northern Renaissance",
      years: "1471–1528",
      portrait: "img/portrait-durer.webp",
      clue: "Careful drawings of animals, plants, and hands.",
      sayClue: "Dürer makes careful drawings of animals, plants, and hands.",
      clues: {
        brushwork: "Tiny lines, almost like a fine pen.",
        light: "Clear light that shows every hair and leaf.",
        subject: "Hares, turf, praying hands, and a rhinoceros."
      },
      works: [
        { id: "durer-hare", title: "Young Hare", year: "1502", img: "img/durer-hare.webp", look: "A brown hare sitting still." },
        { id: "durer-hands", title: "Praying Hands", year: "1508", img: "img/durer-hands.webp", look: "Two hands folded in prayer." },
        { id: "durer-turf", title: "Great Piece of Turf", year: "1503", img: "img/durer-turf.webp", look: "Wild grasses and small plants." },
        { id: "durer-rhino", title: "Rhinoceros", year: "1515", img: "img/durer-rhino.webp", look: "A rhinoceros that looks like armor." }
      ]
    },
    {
      id: "caravaggio",
      name: "Caravaggio",
      short: "Caravaggio",
      period: "Baroque",
      years: "1571–1610",
      portrait: "img/portrait-caravaggio.webp",
      clue: "Strong light cutting through deep shadow.",
      sayClue: "Caravaggio uses strong light cutting through deep shadow.",
      clues: {
        brushwork: "Real-looking people and sharp contrast.",
        light: "A bright beam in a dark room.",
        subject: "Bible stories, fruit, and everyday faces."
      },
      works: [
        { id: "caravaggio-matthew", title: "The Calling of Saint Matthew", year: "1599–1600", img: "img/caravaggio-matthew.webp", look: "A beam of light points across a dark room." },
        { id: "caravaggio-fruit", title: "Basket of Fruit", year: "c. 1599", img: "img/caravaggio-fruit.webp", look: "A basket of apples, grapes, and leaves." },
        { id: "caravaggio-emmaus", title: "Supper at Emmaus", year: "1601", img: "img/caravaggio-emmaus.webp", look: "Friends at a table, amazed." },
        { id: "caravaggio-boyfruit", title: "Boy with a Basket of Fruit", year: "c. 1593", img: "img/caravaggio-fruitbasket.webp", look: "A boy holding a basket of fruit." }
      ]
    },
    {
      id: "rembrandt",
      name: "Rembrandt van Rijn",
      short: "Rembrandt",
      period: "Baroque",
      years: "1606–1669",
      portrait: "img/portrait-rembrandt.webp",
      clue: "Warm golden light on faces in the dark.",
      sayClue: "Rembrandt paints warm golden light on faces in the dark.",
      clues: {
        brushwork: "Rich browns and golds, with thick light.",
        light: "A glow that finds faces in shadow.",
        subject: "Night watches, storms, reunions, and self-portraits."
      },
      works: [
        { id: "rembrandt-watch", title: "The Night Watch", year: "1642", img: "img/rembrandt-watch.webp", look: "A company stepping out of the dark." },
        { id: "rembrandt-storm", title: "The Storm on the Sea of Galilee", year: "1633", img: "img/rembrandt-storm.webp", look: "A boat tossed on a wild sea." },
        { id: "rembrandt-prodigal", title: "The Return of the Prodigal Son", year: "c. 1668", img: "img/rembrandt-prodigal.webp", look: "A father welcoming his son home." },
        { id: "rembrandt-self", title: "Self-Portrait", year: "c. 1665", img: "img/rembrandt-self.webp", look: "The painter looking out, with two circles behind him." }
      ]
    },
    {
      id: "hokusai",
      name: "Katsushika Hokusai",
      short: "Hokusai",
      period: "Japanese Woodblock",
      years: "1760–1849",
      portrait: "img/portrait-hokusai.webp",
      clue: "Flat color, strong outlines, and Mount Fuji.",
      sayClue: "Hokusai uses flat color, strong outlines, and Mount Fuji.",
      clues: {
        brushwork: "Clean outlines and flat areas of color.",
        light: "Clear skies and patterned waves.",
        subject: "Waves, bridges, boats, and Mount Fuji."
      },
      works: [
        { id: "hokusai-wave", title: "The Great Wave off Kanagawa", year: "c. 1831", img: "img/hokusai-wave.webp", look: "A giant curling wave and tiny boats." },
        { id: "hokusai-fuji", title: "Fine Wind, Clear Morning", year: "c. 1831", img: "img/hokusai-fuji.webp", look: "Red Mount Fuji under a clear sky." },
        { id: "hokusai-mannen", title: "Under the Mannen Bridge at Fukagawa", year: "c. 1831", img: "img/hokusai-mannen.webp", look: "A high arched bridge over boats." },
        { id: "hokusai-kanaya", title: "The Fuji from Kanaya on the Tōkaidō", year: "c. 1830", img: "img/hokusai-kanaya.webp", look: "Travelers looking toward Mount Fuji." }
      ]
    },
    {
      id: "millet",
      name: "Jean-François Millet",
      short: "Millet",
      period: "Realism",
      years: "1814–1875",
      portrait: "img/portrait-millet.webp",
      clue: "Quiet farm work in soft country light.",
      sayClue: "Millet paints quiet farm work in soft country light.",
      clues: {
        brushwork: "Solid figures and earthy colors.",
        light: "Low sun over fields.",
        subject: "Sowers, gleaners, shepherds, and evening prayer."
      },
      works: [
        { id: "millet-angelus", title: "The Angelus", year: "1857–1859", img: "img/millet-angelus.webp", look: "Two people praying in a field at dusk." },
        { id: "millet-gleaners", title: "The Gleaners", year: "1857", img: "img/millet-gleaners.webp", look: "Three women gathering leftover grain." },
        { id: "millet-sower", title: "The Sower", year: "1850", img: "img/millet-sower.webp", look: "A farmer scattering seed." },
        { id: "millet-shepherdess", title: "Shepherdess with her Flock", year: "c. 1863", img: "img/millet-shepherdess.webp", look: "A shepherdess watching her sheep." }
      ]
    },
    {
      id: "bierstadt",
      name: "Albert Bierstadt",
      short: "Bierstadt",
      period: "American Landscape",
      years: "1830–1902",
      portrait: "img/portrait-bierstadt.webp",
      clue: "Huge mountains, golden light, and wide skies.",
      sayClue: "Bierstadt paints huge mountains, golden light, and wide skies.",
      clues: {
        brushwork: "Careful detail from far away to close up.",
        light: "Dramatic sun on cliffs and clouds.",
        subject: "Western mountains, valleys, and wagon trails."
      },
      works: [
        { id: "bierstadt-sierra", title: "Among the Sierra Nevada, California", year: "1868", img: "img/bierstadt-sierra.webp", look: "Shining peaks above a mountain lake." },
        { id: "bierstadt-rockies", title: "The Rocky Mountains, Lander's Peak", year: "1863", img: "img/bierstadt-rockies.webp", look: "A tall peak above a camp and waterfall." },
        { id: "bierstadt-yosemite", title: "Looking Down Yosemite Valley", year: "1865", img: "img/bierstadt-yosemite.webp", look: "A wide valley seen from high cliffs." },
        { id: "bierstadt-oregon", title: "The Oregon Trail", year: "1869", img: "img/bierstadt-oregon.webp", look: "Wagons and animals under a glowing sky." }
      ]
    },
    {
      id: "degas",
      name: "Edgar Degas",
      short: "Degas",
      period: "Impressionism",
      years: "1834–1917",
      portrait: "img/portrait-degas.webp",
      clue: "Dancers, horses, and unusual cut-off views.",
      sayClue: "Degas paints dancers, horses, and unusual cut-off views.",
      clues: {
        brushwork: "Pastel strokes and quick movement.",
        light: "Stage light and outdoor daylight.",
        subject: "Ballet class, dancers, races, and circus acts."
      },
      works: [
        { id: "degas-class", title: "The Dance Class", year: "1874", img: "img/degas-class.webp", look: "Ballet dancers waiting in a practice room." },
        { id: "degas-star", title: "The Star", year: "c. 1878", img: "img/degas-star.webp", look: "A dancer bowing on stage." },
        { id: "degas-races", title: "At the Races in the Countryside", year: "1869", img: "img/degas-races.webp", look: "Horses and riders in open country." },
        { id: "degas-lalala", title: "Miss La La at the Cirque Fernando", year: "1879", img: "img/degas-lalala.webp", look: "A circus performer high in the air." }
      ]
    },
    {
      id: "renoir",
      name: "Pierre-Auguste Renoir",
      short: "Renoir",
      period: "Impressionism",
      years: "1841–1919",
      portrait: "img/portrait-renoir.webp",
      clue: "Warm, rosy light and happy outdoor gatherings.",
      sayClue: "Renoir paints warm, rosy light and happy outdoor gatherings.",
      clues: {
        brushwork: "Soft, feathery strokes.",
        light: "Dappled sun on faces and clothes.",
        subject: "Lunches, dances, sisters, and children outdoors."
      },
      works: [
        { id: "renoir-sisters", title: "Two Sisters (On the Terrace)", year: "1881", img: "img/renoir-sisters.webp", look: "Two girls on a sunny terrace." },
        { id: "renoir-luncheon", title: "Luncheon of the Boating Party", year: "1881", img: "img/renoir-luncheon.webp", look: "Friends talking after a boat ride." },
        { id: "renoir-galette", title: "Dance at Le Moulin de la Galette", year: "1876", img: "img/renoir-galette.webp", look: "People dancing in a sunny garden." },
        { id: "renoir-watering", title: "A Girl with a Watering Can", year: "1876", img: "img/renoir-watering.webp", look: "A girl holding a watering can in a garden." }
      ]
    },
    {
      id: "cassatt",
      name: "Mary Cassatt",
      short: "Cassatt",
      period: "Impressionism",
      years: "1844–1926",
      portrait: "img/portrait-cassatt.webp",
      clue: "Gentle pictures of mothers, children, and daily care.",
      sayClue: "Cassatt paints gentle pictures of mothers, children, and daily care.",
      clues: {
        brushwork: "Clear shapes with soft Impressionist color.",
        light: "Indoor daylight and seaside sun.",
        subject: "Bath time, beaches, boats, and quiet rooms."
      },
      works: [
        { id: "cassatt-bath", title: "The Child's Bath", year: "1893", img: "img/cassatt-bath.webp", look: "A mother washing a child's feet." },
        { id: "cassatt-beach", title: "Children Playing on the Beach", year: "1884", img: "img/cassatt-beach.webp", look: "Children playing in the sand." },
        { id: "cassatt-boating", title: "The Boating Party", year: "1893–1894", img: "img/cassatt-boating.webp", look: "A family in a small boat." },
        { id: "cassatt-armchair", title: "Little Girl in a Blue Armchair", year: "1878", img: "img/cassatt-armchair.webp", look: "A child resting in a big blue chair." }
      ]
    },
    {
      id: "cezanne",
      name: "Paul Cézanne",
      short: "Cézanne",
      period: "Post-Impressionism",
      years: "1839–1906",
      portrait: "img/portrait-cezanne.webp",
      clue: "Solid shapes, apples, and a mountain built from color.",
      sayClue: "Cézanne paints solid shapes, apples, and a mountain built from color.",
      clues: {
        brushwork: "Patchy color that builds solid forms.",
        light: "Clear southern light on rock and fruit.",
        subject: "Mont Sainte-Victoire, apples, and card players."
      },
      works: [
        { id: "cezanne-victoire", title: "Mont Sainte-Victoire", year: "c. 1904", img: "img/cezanne-victoire.webp", look: "A mountain rising behind trees." },
        { id: "cezanne-apples", title: "The Basket of Apples", year: "c. 1893", img: "img/cezanne-apples.webp", look: "Apples spilling from a tilted basket." },
        { id: "cezanne-cards", title: "The Card Players", year: "c. 1892", img: "img/cezanne-cards.webp", look: "Men sitting quietly at a card game." },
        { id: "cezanne-oranges", title: "Still Life with Apples and Oranges", year: "c. 1899", img: "img/cezanne-oranges.webp", look: "Fruit, a pitcher, and a white cloth." }
      ]
    },
    {
      id: "seurat",
      name: "Georges Seurat",
      short: "Seurat",
      period: "Post-Impressionism",
      years: "1859–1891",
      portrait: "img/portrait-seurat.webp",
      clue: "Tiny dots of color that blend from far away.",
      sayClue: "Seurat uses tiny dots of color that blend from far away.",
      clues: {
        brushwork: "Small dots, called pointillism.",
        light: "Soft daylight made of colored specks.",
        subject: "Parks, harbors, towers, and quiet shores."
      },
      works: [
        { id: "seurat-jatte", title: "A Sunday Afternoon on the Island of La Grande Jatte", year: "1884–1886", img: "img/seurat-jatte.webp", look: "People relaxing by the river on a Sunday." },
        { id: "seurat-gravelines", title: "The Channel of Gravelines, Petit Fort Philippe", year: "1890", img: "img/seurat-gravelines.webp", look: "Sailboats in a quiet harbor." },
        { id: "seurat-eiffel", title: "The Eiffel Tower", year: "1889", img: "img/seurat-eiffel.webp", look: "The new tower rising over the city." },
        { id: "seurat-honfleur", title: "The Lighthouse at Honfleur", year: "1886", img: "img/seurat-honfleur.webp", look: "A lighthouse beside calm water." }
      ]
    },
    {
      id: "klimt",
      name: "Gustav Klimt",
      short: "Klimt",
      period: "Art Nouveau",
      years: "1862–1918",
      portrait: "img/portrait-klimt.webp",
      clue: "Gold patterns, gardens, and trees full of swirls.",
      sayClue: "Klimt paints gold patterns, gardens, and trees full of swirls.",
      clues: {
        brushwork: "Decorative patterns and mosaic-like gold.",
        light: "Glowing gold and flower color.",
        subject: "Trees, beech woods, flower gardens, and portraits."
      },
      works: [
        { id: "klimt-tree", title: "The Tree of Life", year: "1909", img: "img/klimt-tree.webp", look: "A swirling golden tree with curling branches." },
        { id: "klimt-beech", title: "Beech Grove I", year: "c. 1902", img: "img/klimt-beech.webp", look: "Tall thin trees in a quiet wood." },
        { id: "klimt-garden", title: "Farm Garden with Sunflowers", year: "1907", img: "img/klimt-garden.webp", look: "Sunflowers and bright garden flowers." },
        { id: "klimt-adele", title: "Portrait of Adele Bloch-Bauer I", year: "1907", img: "img/klimt-adele.webp", look: "A woman in a gold patterned gown." }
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
        { id: "handel-2", title: "Music for the Royal Fireworks, Overture", file: "audio/handel-2.mp3", listen: "A grand outdoor opening with brass." },
        { id: "handel-3", title: "Messiah, Hallelujah Chorus", file: "audio/handel-3.mp3", listen: "A choir singing Hallelujah." },
        { id: "handel-4", title: "Music for the Royal Fireworks, later passage", file: "audio/handel-4.mp3", listen: "Festive brass and drums." }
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
        { id: "mozart-2", title: "Symphony No. 40, first movement", file: "audio/mozart-2.mp3", listen: "A restless, singing orchestral theme." },
        { id: "mozart-3", title: "The Magic Flute, Overture", file: "audio/mozart-3.mp3", listen: "A bright opera opening." },
        { id: "mozart-4", title: "The Marriage of Figaro, Overture", file: "audio/mozart-4.mp3", listen: "A quick, bustling opera opening." }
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
        instruments: "Strings, sometimes a string quartet and sometimes a full orchestra.",
        tempo: "Light, neat, and playful.",
        mood: "Cheerful, with a wink."
      },
      works: [
        { id: "haydn-1", title: "Lark Quartet, first movement", file: "audio/haydn-1.mp3", listen: "A high violin sings like a lark." },
        { id: "haydn-2", title: "Symphony No. 87, first movement", file: "audio/haydn-2.mp3", listen: "A bright orchestral opening." },
        { id: "haydn-3", title: "Symphony No. 104, first movement", file: "audio/haydn-3.mp3", listen: "A grand London symphony opening." },
        { id: "haydn-4", title: "Clock Symphony, slow movement", file: "audio/haydn-4.mp3", listen: "A steady tick-tock under the tune." }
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
        { id: "tchaikovsky-2", title: "Swan Lake, Act II", file: "audio/tchaikovsky-2.mp3", listen: "A sweeping ballet scene by the lake." },
        { id: "tchaikovsky-3", title: "The Nutcracker, Russian Dance", file: "audio/tchaikovsky-3.mp3", listen: "A quick, stamping dance." },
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
        { id: "debussy-4", title: "The Snow Is Dancing, from Children's Corner", file: "audio/debussy-snow.mp3", listen: "Soft piano notes like falling snow." }
      ]
    },
    {
      id: "schubert",
      name: "Franz Schubert",
      short: "Schubert",
      period: "Early Romantic",
      years: "1797–1828",
      portrait: "img/portrait-schubert.webp",
      clue: "Songlike melodies that feel close and warm.",
      sayClue: "Schubert writes songlike melodies that feel close and warm.",
      clues: {
        instruments: "Piano, strings, or a singing violin.",
        tempo: "Flowing, like a song you could hum.",
        mood: "Tender, friendly, and a little wistful."
      },
      works: [
        { id: "schubert-1", title: "Ave Maria", file: "audio/schubert-1.mp3", listen: "A calm prayer-like song." },
        { id: "schubert-2", title: "Unfinished Symphony, first movement", file: "audio/schubert-2.mp3", listen: "A quiet opening, then a singing theme." },
        { id: "schubert-3", title: "Impromptu in G-flat", file: "audio/schubert-3.mp3", listen: "Rippling piano like a gentle stream." },
        { id: "schubert-4", title: "Impromptu in C minor", file: "audio/schubert-4.mp3", listen: "A bold piano march that turns songlike." }
      ]
    },
    {
      id: "mendelssohn",
      name: "Felix Mendelssohn",
      short: "Mendelssohn",
      period: "Romanticism",
      years: "1809–1847",
      portrait: "img/portrait-mendelssohn.webp",
      clue: "Light, fairy-like tunes and bright orchestral pictures.",
      sayClue: "Mendelssohn writes light, fairy-like tunes and bright orchestral pictures.",
      clues: {
        instruments: "Orchestra or singing piano.",
        tempo: "Nimble, dancing, and clear.",
        mood: "Fairy sparkle, wedding joy, and sea air."
      },
      works: [
        { id: "mendelssohn-1", title: "A Midsummer Night's Dream, Overture", file: "audio/mendelssohn-1.mp3", listen: "Fairy chords that open a magic forest." },
        { id: "mendelssohn-2", title: "Wedding March", file: "audio/mendelssohn-2.mp3", listen: "The famous wedding march." },
        { id: "mendelssohn-3", title: "Hebrides Overture", file: "audio/mendelssohn-3.mp3", listen: "Waves and wind around a sea cave." },
        { id: "mendelssohn-4", title: "Spring Song", file: "audio/mendelssohn-4.mp3", listen: "A light piano song of spring." }
      ]
    },
    {
      id: "chopin",
      name: "Frédéric Chopin",
      short: "Chopin",
      period: "Romanticism",
      years: "1810–1849",
      portrait: "img/portrait-chopin.webp",
      clue: "Piano music that sings like a human voice.",
      sayClue: "Chopin writes piano music that sings like a human voice.",
      clues: {
        instruments: "Almost always solo piano.",
        tempo: "Flexible, like speaking or dancing.",
        mood: "Night songs, waltzes, rain, and flying fingers."
      },
      works: [
        { id: "chopin-1", title: "Nocturne in E-flat, Op. 9 No. 2", file: "audio/chopin-1.mp3", listen: "A famous night song on piano." },
        { id: "chopin-2", title: "Minute Waltz", file: "audio/chopin-2.mp3", listen: "A quick, spinning waltz." },
        { id: "chopin-3", title: "Raindrop Prelude", file: "audio/chopin-3.mp3", listen: "A steady drip under a singing tune." },
        { id: "chopin-4", title: "Fantaisie-Impromptu", file: "audio/chopin-4.mp3", listen: "Rushing piano notes that never quite settle." }
      ]
    },
    {
      id: "schumann",
      name: "Robert Schumann",
      short: "Schumann",
      period: "Romanticism",
      years: "1810–1856",
      portrait: "img/portrait-schumann.webp",
      clue: "Short piano pieces with storybook feelings.",
      sayClue: "Schumann writes short piano pieces with storybook feelings.",
      clues: {
        instruments: "Piano, sometimes with orchestra.",
        tempo: "Gentle, playful, or dreamy.",
        mood: "Childhood scenes, daydreams, and warm songs."
      },
      works: [
        { id: "schumann-1", title: "Träumerei, from Kinderszenen", file: "audio/schumann-1.mp3", listen: "A dreamy piano reverie." },
        { id: "schumann-2", title: "Arabeske", file: "audio/schumann-2.mp3", listen: "A graceful piano piece that curves like a vine." },
        { id: "schumann-3", title: "Piano Concerto, first movement", file: "audio/schumann-3.mp3", listen: "Orchestra and piano calling to each other." },
        { id: "schumann-4", title: "Happiness, from Kinderszenen", file: "audio/schumann-4.mp3", listen: "A bright little piano smile." }
      ]
    },
    {
      id: "liszt",
      name: "Franz Liszt",
      short: "Liszt",
      period: "Romanticism",
      years: "1811–1886",
      portrait: "img/portrait-liszt.webp",
      clue: "Showy piano music with thunder and sparkle.",
      sayClue: "Liszt writes showy piano music with thunder and sparkle.",
      clues: {
        instruments: "Virtuoso piano.",
        tempo: "From a sigh to a wild dance.",
        mood: "Dreams, Hungarian fire, bells, and sighs."
      },
      works: [
        { id: "liszt-1", title: "Liebestraum No. 3", file: "audio/liszt-1.mp3", listen: "A famous love-dream melody." },
        { id: "liszt-2", title: "Hungarian Rhapsody No. 2", file: "audio/liszt-2.mp3", listen: "A proud opening that turns into a dance." },
        { id: "liszt-3", title: "La Campanella", file: "audio/liszt-3.mp3", listen: "High piano notes like little bells." },
        { id: "liszt-4", title: "Un Sospiro", file: "audio/liszt-4.mp3", listen: "A sighing piano song." }
      ]
    },
    {
      id: "verdi",
      name: "Giuseppe Verdi",
      short: "Verdi",
      period: "Romanticism",
      years: "1813–1901",
      portrait: "img/portrait-verdi.webp",
      clue: "Big opera tunes you can remember after one listen.",
      sayClue: "Verdi writes big opera tunes you can remember after one listen.",
      clues: {
        instruments: "Orchestra, chorus, and solo singers.",
        tempo: "Marching, hammering, or lilting.",
        mood: "Triumph, work songs, charm, and longing."
      },
      works: [
        { id: "verdi-1", title: "Triumphal March from Aida", file: "audio/verdi-1.mp3", listen: "A grand parade with trumpets." },
        { id: "verdi-2", title: "Anvil Chorus", file: "audio/verdi-2.mp3", listen: "Singers keeping time like hammers." },
        { id: "verdi-3", title: "La donna è mobile", file: "audio/verdi-3.mp3", listen: "A light, catchy opera song." },
        { id: "verdi-4", title: "Va, pensiero", file: "audio/verdi-4.mp3", listen: "A chorus remembering home." }
      ]
    },
    {
      id: "wagner",
      name: "Richard Wagner",
      short: "Wagner",
      period: "Romanticism",
      years: "1813–1883",
      portrait: "img/portrait-wagner.webp",
      clue: "Huge orchestral waves and famous opera themes.",
      sayClue: "Wagner writes huge orchestral waves and famous opera themes.",
      clues: {
        instruments: "A very large orchestra.",
        tempo: "Galloping, marching, or grand and slow.",
        mood: "Heroic rides, weddings, and shining preludes."
      },
      works: [
        { id: "wagner-1", title: "Ride of the Valkyries", file: "audio/wagner-1.mp3", listen: "A galloping ride through the sky." },
        { id: "wagner-2", title: "Bridal Chorus", file: "audio/wagner-2.mp3", listen: "The famous here-comes-the-bride tune." },
        { id: "wagner-3", title: "Tannhäuser Overture", file: "audio/wagner-3.mp3", listen: "A solemn pilgrims' song that grows grand." },
        { id: "wagner-4", title: "Die Meistersinger Prelude", file: "audio/wagner-4.mp3", listen: "A bright, proud orchestral opening." }
      ]
    },
    {
      id: "brahms",
      name: "Johannes Brahms",
      short: "Brahms",
      period: "Romanticism",
      years: "1833–1897",
      portrait: "img/portrait-brahms.webp",
      clue: "Warm, hearty tunes with a folk-song heart.",
      sayClue: "Brahms writes warm, hearty tunes with a folk-song heart.",
      clues: {
        instruments: "Orchestra, piano, or a lullaby voice.",
        tempo: "Dancing, rocking, or gently walking.",
        mood: "Hungarian fire, bedtime, waltz, and autumn song."
      },
      works: [
        { id: "brahms-1", title: "Hungarian Dance No. 5", file: "audio/brahms-1.mp3", listen: "A fiery dance everyone knows." },
        { id: "brahms-2", title: "Lullaby (Wiegenlied)", file: "audio/brahms-2.mp3", listen: "A gentle good-night song." },
        { id: "brahms-3", title: "Waltz in A-flat", file: "audio/brahms-3.mp3", listen: "A sweet piano waltz." },
        { id: "brahms-4", title: "Symphony No. 3, third movement", file: "audio/brahms-4.mp3", listen: "A warm orchestral song." }
      ]
    },
    {
      id: "saintsaens",
      name: "Camille Saint-Saëns",
      short: "Saint-Saëns",
      period: "Romanticism",
      years: "1835–1921",
      portrait: "img/portrait-saintsaens.webp",
      clue: "Animal pictures in music, plus a spooky dance.",
      sayClue: "Saint-Saëns writes animal pictures in music, plus a spooky dance.",
      clues: {
        instruments: "Orchestra, cello, piano, and xylophone.",
        tempo: "Gliding, shimmering, clattering, or dancing.",
        mood: "Swans, fish tanks, fossils, and midnight fun."
      },
      works: [
        { id: "saintsaens-1", title: "The Swan", file: "audio/saintsaens-1.mp3", listen: "A cello gliding like a swan." },
        { id: "saintsaens-2", title: "Aquarium", file: "audio/saintsaens-2.mp3", listen: "Shimmering notes like fish in water." },
        { id: "saintsaens-3", title: "Fossils", file: "audio/saintsaens-3.mp3", listen: "Clacking bones and a xylophone." },
        { id: "saintsaens-4", title: "Danse Macabre", file: "audio/saintsaens-4.mp3", listen: "A midnight violin dance." }
      ]
    },
    {
      id: "mussorgsky",
      name: "Modest Mussorgsky",
      short: "Mussorgsky",
      period: "Romanticism",
      years: "1839–1881",
      portrait: "img/portrait-mussorgsky.webp",
      clue: "Musical pictures of walks, chicks, gates, and night.",
      sayClue: "Mussorgsky writes musical pictures of walks, chicks, gates, and night.",
      clues: {
        instruments: "Piano or a full orchestra.",
        tempo: "Walking, pecking, marching, or storming.",
        mood: "Gallery walks, tiny chicks, great gates, and wild night."
      },
      works: [
        { id: "mussorgsky-1", title: "Promenade", file: "audio/mussorgsky-1.mp3", listen: "A walking theme through a picture gallery." },
        { id: "mussorgsky-2", title: "Ballet of the Unhatched Chicks", file: "audio/mussorgsky-2.mp3", listen: "Tiny pecking notes like chicks." },
        { id: "mussorgsky-3", title: "The Great Gate of Kiev", file: "audio/mussorgsky-3.mp3", listen: "A huge, proud gate in music." },
        { id: "mussorgsky-4", title: "Night on Bald Mountain", file: "audio/mussorgsky-4.mp3", listen: "A wild night storm of sound." }
      ]
    },
    {
      id: "dvorak",
      name: "Antonín Dvořák",
      short: "Dvořák",
      period: "Romanticism",
      years: "1841–1904",
      portrait: "img/portrait-dvorak.webp",
      clue: "Folk-like tunes with a New World longing.",
      sayClue: "Dvořák writes folk-like tunes with a New World longing.",
      clues: {
        instruments: "Orchestra, violin, or dancing strings.",
        tempo: "Slow song, bold finale, or spinning dance.",
        mood: "Homesick song, triumph, humor, and village dance."
      },
      works: [
        { id: "dvorak-1", title: "New World Symphony, Largo", file: "audio/dvorak-1.mp3", listen: "The famous going-home song." },
        { id: "dvorak-2", title: "New World Symphony, Finale", file: "audio/dvorak-2.mp3", listen: "A bold orchestral ending." },
        { id: "dvorak-3", title: "Humoresque", file: "audio/dvorak-3.mp3", listen: "A smiling, bouncing tune." },
        { id: "dvorak-4", title: "Slavonic Dance No. 2", file: "audio/dvorak-4.mp3", listen: "A lively village dance." }
      ]
    },
    {
      id: "grieg",
      name: "Edvard Grieg",
      short: "Grieg",
      period: "Romanticism",
      years: "1843–1907",
      portrait: "img/portrait-grieg.webp",
      clue: "Northern pictures: morning, caves, dances, and piano storms.",
      sayClue: "Grieg writes northern pictures: morning, caves, dances, and piano storms.",
      clues: {
        instruments: "Orchestra or piano with orchestra.",
        tempo: "Waking slowly, tiptoeing, dancing, or storming.",
        mood: "Sunrise, mountain halls, gentle dance, and piano thunder."
      },
      works: [
        { id: "grieg-1", title: "Morning Mood", file: "audio/grieg-1.mp3", listen: "Sunrise music from Peer Gynt." },
        { id: "grieg-2", title: "In the Hall of the Mountain King", file: "audio/grieg-2.mp3", listen: "A sneaky theme that grows faster and louder." },
        { id: "grieg-3", title: "Anitra's Dance", file: "audio/grieg-3.mp3", listen: "A light, swaying dance." },
        { id: "grieg-4", title: "Piano Concerto in A minor", file: "audio/grieg-4.mp3", listen: "A famous piano-and-orchestra opening." }
      ]
    },
    {
      id: "rachmaninoff",
      name: "Sergei Rachmaninoff",
      short: "Rachmaninoff",
      period: "Late Romantic",
      years: "1873–1943",
      portrait: "img/portrait-rachmaninoff.webp",
      clue: "Big piano chords and long, singing melodies.",
      sayClue: "Rachmaninoff writes big piano chords and long, singing melodies.",
      clues: {
        instruments: "Piano, often with a large orchestra.",
        tempo: "Broad, ringing, and songlike.",
        mood: "Bells, passion, dark preludes, and wordless song."
      },
      works: [
        { id: "rachmaninoff-1", title: "Piano Concerto No. 2", file: "audio/rachmaninoff-1.mp3", listen: "Deep piano bells, then a huge theme." },
        { id: "rachmaninoff-2", title: "Prelude in C-sharp minor", file: "audio/rachmaninoff-2.mp3", listen: "Three heavy chords like bells." },
        { id: "rachmaninoff-3", title: "Vocalise", file: "audio/rachmaninoff-3.mp3", listen: "A wordless song on violin." },
        { id: "rachmaninoff-4", title: "Piano Concerto No. 1", file: "audio/rachmaninoff-4.mp3", listen: "A bold piano-and-orchestra opening." }
      ]
    },
    {
      id: "ravel",
      name: "Maurice Ravel",
      short: "Ravel",
      period: "Impressionism",
      years: "1875–1937",
      portrait: "img/portrait-ravel.webp",
      clue: "Shimmering color, a growing snare drum, and fairy tales.",
      sayClue: "Ravel writes shimmering color, a growing snare drum, and fairy tales.",
      clues: {
        instruments: "Orchestra or sparkling piano.",
        tempo: "Steady pulse, slow dance, or rippling water.",
        mood: "Boléro rhythm, quiet pavane, bedtime tales, and fountains."
      },
      works: [
        { id: "ravel-1", title: "Boléro", file: "audio/ravel-1.mp3", listen: "A snare drum that never stops." },
        { id: "ravel-2", title: "Pavane for a Dead Princess", file: "audio/ravel-2.mp3", listen: "A slow, noble dance." },
        { id: "ravel-3", title: "Mother Goose Suite", file: "audio/ravel-3.mp3", listen: "A gentle fairy-tale pavane." },
        { id: "ravel-4", title: "Jeux d'eau", file: "audio/ravel-4.mp3", listen: "Piano notes like splashing water." }
      ]
    }
  ],
  credits: [
    "Artworks and portraits are public-domain images from Wikimedia Commons, stored locally.",
    "Michelangelo, Monet, Vivaldi, and Debussy files were already in this app.",
    "New paintings: Van Gogh, Leonardo, Vermeer, Turner, Homer, and Kandinsky, all published long before 1930.",
    "Vermeer has no confirmed portrait. His choice picture is Girl with a Pearl Earring.",
    "The Vivaldi picture is the traditional portrait long used for him. Scholars are not sure it shows Vivaldi.",
    "Music clips are short excerpts stored locally. Each clip was checked on its Wikimedia Commons file page.",
    "Handel Water Music, Allegro: a short excerpt already in this app, kept from the earlier public-domain collection.",
    "Handel Music for the Royal Fireworks: Paul Ayres, CC0.",
    "Handel Messiah, Hallelujah Chorus: Edison recording from 1916, public domain.",
    "Mozart Symphony No. 40, The Magic Flute Overture, and The Marriage of Figaro Overture: Musopen Symphony, public domain.",
    "Haydn Lark Quartet: Musopen String Quartet, public domain.",
    "Haydn Symphony No. 87: Les Arts Florissants, CC BY 3.0.",
    "Haydn Symphony No. 104: Evergreen Symphony Orchestra, CC BY 3.0.",
    "Haydn Clock Symphony: Geneva Camerata, CC BY 3.0.",
    "Tchaikovsky Pathétique Symphony: Czech National Symphony Orchestra for Musopen, public domain.",
    "Tchaikovsky Swan Lake, Act II: Musopen recording from the European Archive, public domain.",
    "Tchaikovsky Nutcracker, Russian Dance: Philip Milman and Lud and Schlatts Musical Emporium, CC BY 3.0.",
    "Debussy The Snow Is Dancing: Pracchia-78 piano recording of Children's Corner, public domain.",
    "Other clips already in this app are public-domain or CC0 recordings from Wikimedia Commons, including Musopen and the United States Marine Band.",
    "New paintings and portraits: Raphael, Dürer, Caravaggio, Rembrandt, Hokusai, Millet, Bierstadt, Degas, Renoir, Cassatt, Cézanne, Seurat, and Klimt, all published long before 1930.",
    "Hokusai prints are from the Metropolitan Museum of Art Open Access collection, CC0.",
    "New composer portraits are public-domain photographs, paintings, or drawings from Wikimedia Commons.",
    "Schubert Ave Maria: Yehudi Menuhin and Adolph Baller, public domain.",
    "Schubert Unfinished Symphony: Fulda Symphonic Orchestra, EFF Open Audio License.",
    "Schubert Impromptus: Chiara Bertoglio, see each Wikimedia Commons file page.",
    "Mendelssohn Midsummer Night's Dream Overture and Wedding March: European Archive recordings already used for public-domain sharing.",
    "Mendelssohn Hebrides Overture: Musopen Symphony, public domain.",
    "Mendelssohn Spring Song: ROSA Pianist, CC BY 3.0.",
    "Chopin Minute Waltz: Olga Gurevich, public domain.",
    "Chopin Fantaisie-Impromptu: Muriel Nguyen Xuan, CC BY-SA 4.0.",
    "Verdi Anvil Chorus: The Singing Sergeants and Concert Band of the U.S. Air Force Band, public domain.",
    "Verdi Va, pensiero: ICBSA recording, CC BY-SA 4.0.",
    "Wagner Tannhäuser Overture: United States Marine Band, public domain.",
    "Wagner Bridal Chorus: Wikimedia Commons recording, CC BY 2.0.",
    "Brahms Waltz in A-flat: Martha Goldstein, CC BY-SA 2.0.",
    "Brahms Symphony No. 3: Musopen Symphony, public domain.",
    "Saint-Saëns Danse Macabre: Philadelphia Orchestra, Leopold Stokowski, 1925, public domain.",
    "Mussorgsky Pictures at an Exhibition excerpts: Skidmore College Orchestra, CC0.",
    "Dvořák Slavonic Dance No. 2: Strolling Strings of the United States Air Force Band, public domain.",
    "Grieg Peer Gynt excerpts: Musopen Symphony, public domain.",
    "Ravel Boléro: 1930 recording conducted by Maurice Ravel, public domain.",
    "Other new clips are public-domain, CC0, or Creative Commons recordings from Wikimedia Commons, checked on each file page.",
    "Picture-book scenes and buttons were made for Stewart Homeschooling Resources."
  ]
};
