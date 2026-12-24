/* Verified Public-Domain Classic Poems & Aesop's Fables in Rhyme
 * Stewart Homeschooling Resources — Poetry & Rhyme Builder
 */
window.POETRY_DATA = (function () {
  "use strict";

  const MODES = [
    {
      id: "rhyme",
      title: "Rhyme Weaver",
      ribbon: "Ruby Ribbon",
      ribbonColor: "ruby",
      tagline: "Feel the syllable beat and weave the missing end rhyme.",
      img: "img/garden-swing.webp",
      introClip: "02_mode_rhyme",
      introText: "Rhyme Weaver! Listen for the rhythm in each line, and choose the end word that completes the rhyme."
    },
    {
      id: "stanza",
      title: "Stanza Builder",
      ribbon: "Sapphire Ribbon",
      ribbonColor: "sapphire",
      tagline: "Arrange classic poetic lines so the rhyme ribbons sing in order.",
      img: "img/owl-pussycat.webp",
      introClip: "03_mode_stanza",
      introText: "Stanza Builder! Tap the lines in order so the story flows and the matching rhyme ribbons sing together."
    },
    {
      id: "painter",
      title: "Word Painter",
      ribbon: "Emerald Ribbon",
      ribbonColor: "emerald",
      tagline: "Choose the most vivid, musical word to illuminate each verse.",
      img: "img/golden-meadow.webp",
      introClip: "04_mode_painter",
      introText: "Word Painter! Choose the most vivid, musical word to make this classic poem come alive."
    }
  ];

  // Mode 1: Rhyme Weaver — 4 classic public-domain quatrains with syllable/meter beat dots (1 = stressed, 0 = unstressed)
  const RHYME_ROUNDS = [
    {
      id: "rhyme-swing",
      mode: "rhyme",
      title: "The Swing",
      author: "Robert Louis Stevenson (1885)",
      scheme: "ABAB",
      img: "img/garden-swing.webp",
      clip: "05_rhyme_swing",
      fullText: "How do you like to go up in a swing, up in the air so blue? Oh, I do think it the pleasantest thing ever a child can do!",
      prompt: "Tap the word that rhymes with “blue” and completes the bouncy rhythm:",
      lines: [
        { text: "How do you like to go up in a swing,", beats: [1, 0, 0, 1, 0, 0, 1, 0, 0, 1], rhymeTag: "A" },
        { text: "Up in the air so ", highlight: "blue", after: "?", beats: [1, 0, 0, 1, 0, 1], rhymeTag: "B" },
        { text: "Oh, I do think it the pleasantest thing", beats: [1, 0, 0, 1, 0, 0, 1, 0, 0, 1], rhymeTag: "A" },
        { text: "Ever a child can ", blank: true, after: "!", beats: [1, 0, 0, 1, 0, 1], rhymeTag: "B" }
      ],
      answer: "do",
      choices: ["do", "play", "see", "sing"],
      note: "Notice the swaying rhythm — ONE-two-three, ONE-two-three — just like pumping higher and higher on a garden swing!"
    },
    {
      id: "rhyme-wind",
      mode: "rhyme",
      title: "Who Has Seen the Wind?",
      author: "Christina Rossetti (1872)",
      scheme: "ABCB",
      img: "img/golden-meadow.webp",
      clip: "06_rhyme_wind",
      fullText: "Who has seen the wind? Neither I nor you: But when the leaves hang trembling, the wind is passing through.",
      prompt: "Find the rhyming partner for “you” to finish Christina Rossetti’s gentle question:",
      lines: [
        { text: "Who has seen the wind?", beats: [1, 0, 1, 0, 1], rhymeTag: "A" },
        { text: "Neither I nor ", highlight: "you", after: ":", beats: [1, 0, 1, 0, 1], rhymeTag: "B" },
        { text: "But when the leaves hang trembling,", beats: [0, 1, 0, 1, 0, 1, 0], rhymeTag: "C" },
        { text: "The wind is passing ", blank: true, after: ".", beats: [0, 1, 0, 1, 0, 1], rhymeTag: "B" }
      ],
      answer: "through",
      choices: ["through", "by", "near", "fast"],
      note: "“You” and “through” are spelled differently, yet they chime with the exact same smooth ‘oo’ sound."
    },
    {
      id: "rhyme-owl",
      mode: "rhyme",
      title: "The Owl and the Pussy-Cat",
      author: "Edward Lear (1871)",
      scheme: "ABCB",
      img: "img/owl-pussycat.webp",
      clip: "07_rhyme_owl",
      fullText: "The Owl and the Pussy-cat went to sea in a beautiful pea-green boat. They took some honey, and plenty of money, wrapped up in a five-pound note.",
      prompt: "Listen for the rhyme with “boat” to set sail with Edward Lear:",
      lines: [
        { text: "The Owl and the Pussy-cat went to sea", beats: [0, 1, 0, 0, 1, 0, 0, 1, 0, 1], rhymeTag: "A" },
        { text: "In a beautiful pea-green ", highlight: "boat", after: ",", beats: [0, 0, 1, 0, 0, 1, 1, 1], rhymeTag: "B" },
        { text: "They took some honey, and plenty of money,", beats: [0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0], rhymeTag: "C" },
        { text: "Wrapped up in a five-pound ", blank: true, after: ".", beats: [1, 1, 0, 0, 1, 1, 1], rhymeTag: "B" }
      ],
      answer: "note",
      choices: ["note", "bag", "jar", "box"],
      note: "Edward Lear also tucked a playful internal rhyme inside line 3: “honey” and “money”!"
    },
    {
      id: "rhyme-bed",
      mode: "rhyme",
      title: "Bed in Summer",
      author: "Robert Louis Stevenson (1885)",
      scheme: "AABB",
      img: "img/garden-swing.webp",
      clip: "08_rhyme_bed",
      fullText: "In winter I get up at night and dress by yellow candle-light. In summer, quite the other way, I have to go to bed by day.",
      prompt: "Complete this crisp AABB couplet with the word that rhymes with “way”:",
      lines: [
        { text: "In winter I get up at night", beats: [0, 1, 0, 1, 0, 1, 0, 1], rhymeTag: "A" },
        { text: "And dress by yellow candle-light.", beats: [0, 1, 0, 1, 0, 1, 0, 1], rhymeTag: "A" },
        { text: "In summer, quite the other ", highlight: "way", after: ",", beats: [0, 1, 0, 1, 0, 1, 0, 1], rhymeTag: "B" },
        { text: "I have to go to bed by ", blank: true, after: ".", beats: [0, 1, 0, 1, 0, 1, 0, 1], rhymeTag: "B" }
      ],
      answer: "day",
      choices: ["day", "noon", "sun", "dark"],
      note: "Every line marches in steady iambic meter (da-DUM, da-DUM, da-DUM, da-DUM) — eight crisp beats per line!"
    }
  ];

  // Mode 2: Stanza Builder — 4 classic public-domain stanzas to arrange into AABB / ABAB / ABCB order
  const STANZA_ROUNDS = [
    {
      id: "stanza-shadow",
      mode: "stanza",
      title: "My Shadow",
      author: "Robert Louis Stevenson (1885)",
      scheme: "AABB",
      img: "img/garden-swing.webp",
      clip: "09_stanza_shadow",
      fullText: "I have a little shadow that goes in and out with me, and what can be the use of him is more than I can see. He is very, very like me from the heels up to the head; and I see him jump before me, when I jump into my bed.",
      prompt: "Tap the lines in order to build an AABB stanza (me / see, then head / bed):",
      lines: [
        { id: "s1", tag: "A", text: "I have a little shadow that goes in and out with me," },
        { id: "s2", tag: "A", text: "And what can be the use of him is more than I can see." },
        { id: "s3", tag: "B", text: "He is very, very like me from the heels up to the head;" },
        { id: "s4", tag: "B", text: "And I see him jump before me, when I jump into my bed." }
      ],
      shuffleOrder: [2, 0, 3, 1],
      note: "In an AABB stanza, two rhyming couplets sit side by side: ‘me / see’ followed by ‘head / bed’."
    },
    {
      id: "stanza-windy",
      mode: "stanza",
      title: "Windy Nights",
      author: "Robert Louis Stevenson (1885)",
      scheme: "ABAB",
      img: "img/owl-pussycat.webp",
      clip: "10_stanza_windy",
      fullText: "Whenever the moon and stars are set, whenever the wind is high, all night long in the dark and wet, a man goes riding by.",
      prompt: "Weave an alternating ABAB stanza (set / high / wet / by):",
      lines: [
        { id: "w1", tag: "A", text: "Whenever the moon and stars are set," },
        { id: "w2", tag: "B", text: "Whenever the wind is high," },
        { id: "w3", tag: "A", text: "All night long in the dark and wet," },
        { id: "w4", tag: "B", text: "A man goes riding by." }
      ],
      shuffleOrder: [1, 3, 0, 2],
      note: "An ABAB rhyme scheme alternates like footsteps in the wind: ‘set’ answers ‘wet’, and ‘high’ answers ‘by’."
    },
    {
      id: "stanza-hope",
      mode: "stanza",
      title: "Hope is the Thing with Feathers",
      author: "Emily Dickinson (1861)",
      scheme: "ABCB",
      img: "img/golden-meadow.webp",
      clip: "11_stanza_hope",
      fullText: "Hope is the thing with feathers that perches in the soul, and sings the tune without the words, and never stops at all.",
      prompt: "Arrange Emily Dickinson’s famous opening stanza so the bird’s song unfolds:",
      lines: [
        { id: "h1", tag: "A", text: "“Hope” is the thing with feathers —" },
        { id: "h2", tag: "B", text: "That perches in the soul —" },
        { id: "h3", tag: "C", text: "And sings the tune without the words —" },
        { id: "h4", tag: "B", text: "And never stops — at all —" }
      ],
      shuffleOrder: [3, 0, 2, 1],
      note: "Emily Dickinson loved gentle slant rhymes like ‘soul’ and ‘all’, giving her verses a quiet, hymn-like grace."
    },
    {
      id: "stanza-tortoise",
      mode: "stanza",
      title: "The Tortoise and the Hare",
      author: "Aesop’s Fable in Rhyme",
      scheme: "AABB",
      img: "img/golden-meadow.webp",
      clip: "12_stanza_tortoise",
      fullText: "The boastful hare ran swift and proud, and laughed before the cheering crowd. The steady tortoise kept his pace, and calmly won the woodland race.",
      prompt: "Put this classic Aesop’s Fable into AABB rhyme order:",
      lines: [
        { id: "t1", tag: "A", text: "The boastful hare ran swift and proud," },
        { id: "t2", tag: "A", text: "And laughed before the cheering crowd." },
        { id: "t3", tag: "B", text: "The steady tortoise kept his pace," },
        { id: "t4", tag: "B", text: "And calmly won the woodland race." }
      ],
      shuffleOrder: [2, 1, 0, 3],
      note: "Fables in rhyme pair crisp couplets (‘proud / crowd’, ‘pace / race’) so the moral sticks in your memory."
    }
  ];

  // Mode 3: Word Painter — 4 classic verses where Eliza chooses the most vivid, musical word
  const PAINTER_ROUNDS = [
    {
      id: "paint-swing2",
      mode: "painter",
      title: "The Swing (Stanza 2)",
      author: "Robert Louis Stevenson (1885)",
      scheme: "ABAB",
      img: "img/garden-swing.webp",
      clip: "13_paint_swing2",
      fullText: "Up in the air and over the wall, till I can see so wide, rivers and trees and cattle and all over the countryside.",
      prompt: "Pick the vivid word that paints a sweeping view AND rhymes with “countryside”:",
      lines: [
        { text: "Up in the air and over the wall," },
        { text: "Till I can see so ", blank: true, after: "," },
        { text: "Rivers and trees and cattle and all" },
        { text: "Over the ", highlight: "countryside", after: "." }
      ],
      answer: "wide",
      choices: [
        { word: "wide", hint: "Opens the view across the whole valley and chimes with ‘countryside’!" },
        { word: "big", hint: "‘Big’ doesn’t rhyme with ‘countryside’ or paint a wide horizon." },
        { word: "far", hint: "‘Far’ makes sense, but listen to the last word of line 4: ‘countryside’." },
        { word: "much", hint: "Try a word that feels open like the sky and rhymes with ‘countryside’." }
      ],
      note: "“Wide” stretches your mouth open as you say it — matching the wide-open valley below the swing!"
    },
    {
      id: "paint-wind2",
      mode: "painter",
      title: "Who Has Seen the Wind? (Stanza 2)",
      author: "Christina Rossetti (1872)",
      scheme: "ABCB",
      img: "img/golden-meadow.webp",
      clip: "14_paint_wind2",
      fullText: "Who has seen the wind? Neither you nor I: But when the trees bow down their heads, the wind is passing by.",
      prompt: "Which vivid action word makes the trees feel like polite, living listeners?",
      lines: [
        { text: "Who has seen the wind?" },
        { text: "Neither you nor I:" },
        { text: "But when the trees ", blank: true, after: " down their heads," },
        { text: "The wind is passing by." }
      ],
      answer: "bow",
      choices: [
        { word: "bow", hint: "Personification! The trees ‘bow down their heads’ like courteous guests." },
        { word: "put", hint: "‘Put’ is plain — poets love verbs that paint a picture!" },
        { word: "drop", hint: "‘Drop’ sounds heavy and sudden, while a breeze is graceful." },
        { word: "move", hint: "‘Move’ is very general — which word pairs naturally with ‘down their heads’?" }
      ],
      note: "Giving trees a human action — “bow down their heads” — is called personification, one of poetry’s favorite brushes."
    },
    {
      id: "paint-owl2",
      mode: "painter",
      title: "The Owl and the Pussy-Cat (Serenade)",
      author: "Edward Lear (1871)",
      scheme: "ABCB",
      img: "img/owl-pussycat.webp",
      clip: "15_paint_owl2",
      fullText: "The Owl looked up to the stars above, and sang to a small guitar, O lovely Pussy! O Pussy, my love, what a beautiful Pussy you are!",
      prompt: "Choose the musical instrument that completes the rhyme with “you are”:",
      lines: [
        { text: "The Owl looked up to the stars above," },
        { text: "And sang to a small ", blank: true, after: "," },
        { text: "“O lovely Pussy! O Pussy, my love," },
        { text: "What a beautiful Pussy you ", highlight: "are", after: "!”" }
      ],
      answer: "guitar",
      choices: [
        { word: "guitar", hint: "A gentle moonlit strum — and ‘gui-TAR’ rhymes right with ‘you are’!" },
        { word: "flute", hint: "A flute is sweet, but listen for the rhyme with ‘you are’." },
        { word: "drum", hint: "A drum is loud for a quiet moonlit song — and doesn’t rhyme with ‘are’." },
        { word: "bell", hint: "Listen to the end of line 4: ‘you are’. Which instrument matches?" }
      ],
      note: "Notice how “small guitar” has two crisp syllables (gui-TAR) that land right on the musical rhyme with “are”!"
    },
    {
      id: "paint-sun",
      mode: "painter",
      title: "The North Wind and the Sun",
      author: "Aesop’s Fable in Rhyme",
      scheme: "ABCB",
      img: "img/golden-meadow.webp",
      clip: "16_paint_sun",
      fullText: "The North Wind blew a blustering gale, yet tighter wrapped the cloak; the gentle Sun shone warm and bright, and won without a stroke.",
      prompt: "Pick the vivid, rushing word that sounds like the North Wind itself:",
      lines: [
        { text: "The North Wind blew a ", blank: true, after: " gale," },
        { text: "Yet tighter wrapped the cloak;" },
        { text: "The gentle Sun shone warm and bright," },
        { text: "And won without a stroke." }
      ],
      answer: "blustering",
      choices: [
        { word: "blustering", hint: "Three tumbling syllables — BLUS-ter-ing — that gust right off the tongue!" },
        { word: "plain", hint: "A gale is wild and forceful, never plain!" },
        { word: "small", hint: "The North Wind is trying his very hardest — pick a mighty word!" },
        { word: "slow", hint: "A gale is a fierce rushing wind — which word sounds gusty?" }
      ],
      note: "“Blustering” is a rich descriptive word whose very consonants (‘bl-st-r’) gust like wind through oak leaves."
    }
  ];

  const ALL_ROUNDS = {
    rhyme: RHYME_ROUNDS,
    stanza: STANZA_ROUNDS,
    painter: PAINTER_ROUNDS
  };

  return {
    MODES,
    ALL_ROUNDS,
    FLAT_ROUNDS: [...RHYME_ROUNDS, ...STANZA_ROUNDS, ...PAINTER_ROUNDS]
  };
})();
