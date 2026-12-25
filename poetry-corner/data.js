/* Poetry Corner ("the belle âme way") — Stewart Homeschooling Resources
   12-month classic public-domain poetry rotation.
   siteMonth follows window.SHR_CATALOG months (1 = September … 4 = December, 5 = January … 12 = August).
   calendar = real calendar month number (1 = January … 12 = December).
   Poem texts for December and January were checked against public-domain sources
   (Poetry Foundation; Wikisource scans of the 1885 and 1861 first editions).
   Other months carry the rotation structure (title, author, year, role) with ready: false
   until their verified text is added. */
(function () {
  "use strict";

  var MONTHS = [
    {
      siteMonth: 1, calendar: 9, name: "September",
      themes: "1500s Exploration · Asia, Scandinavia & South Seas · Stars",
      poems: [
        { id: "sep-the-star", role: "anchor", title: "The Star", author: "Jane Taylor", year: 1806, note: "All 5 stanzas", ready: false, stanzas: [] },
        { id: "sep-escape-at-bedtime", role: "companion", title: "Escape at Bedtime", author: "Robert Louis Stevenson", year: 1885, ready: false, stanzas: [] }
      ]
    },
    {
      siteMonth: 2, calendar: 10, name: "October",
      themes: "1600s Colonies · Netherlands · Ocean & Ships",
      poems: [
        { id: "oct-sea-fever", role: "anchor", title: "Sea-Fever", author: "John Masefield", year: 1902, ready: false, stanzas: [] },
        { id: "oct-where-go-the-boats", role: "companion", title: "Where Go the Boats?", author: "Robert Louis Stevenson", year: 1885, ready: false, stanzas: [] }
      ]
    },
    {
      siteMonth: 3, calendar: 11, name: "November",
      themes: "1700s Independence · Britain & Legends · Rocks & Earth",
      poems: [
        { id: "nov-the-village-blacksmith", role: "anchor", title: "The Village Blacksmith", author: "Henry Wadsworth Longfellow", year: 1840, note: "Stanzas 1–2 for memorizing, then the full poem", ready: false, stanzas: [] },
        { id: "nov-over-the-river", role: "companion", title: "Over the River and Through the Wood", author: "Lydia Maria Child", year: 1844, note: "Stanzas 1–3", ready: false, stanzas: [] }
      ]
    },
    {
      siteMonth: 4, calendar: 12, name: "December",
      themes: "George Washington · Rome & Italy · Plants & Trees · Art",
      poems: [
        {
          id: "dec-stopping-by-woods", role: "anchor",
          title: "Stopping by Woods on a Snowy Evening", author: "Robert Frost", year: 1923,
          ready: true,
          stanzas: [
            ["Whose woods these are I think I know.", "His house is in the village though;", "He will not see me stopping here", "To watch his woods fill up with snow."],
            ["My little horse must think it queer", "To stop without a farmhouse near", "Between the woods and frozen lake", "The darkest evening of the year."],
            ["He gives his harness bells a shake", "To ask if there is some mistake.", "The only other sound’s the sweep", "Of easy wind and downy flake."],
            ["The woods are lovely, dark and deep,", "But I have promises to keep,", "And miles to go before I sleep,", "And miles to go before I sleep."]
          ],
          rhythm: {
            listen: "Read slowly, almost in a whisper, and let the quiet winter cadence settle. Pause after each stanza.",
            memorize: "Learn one quatrain at a time. Eliza and Ian can take a whole stanza; Luke and Theo echo the last rhyming word of each line (know, though … snow).",
            eliza: "Copy the final stanza in neat handwriting: “The woods are lovely, dark and deep…”",
            ian: "Pick one favorite word, such as “snow” or “bells,” and write or trace it.",
            little: "Draw the little horse with his harness bells, standing by the snowy woods. Magnet tiles can build the dark woods.",
            tea: "On Friday, sip warm cocoa and whisper the last repeated line together: “And miles to go before I sleep.”"
          }
        },
        {
          id: "dec-winter-time", role: "companion",
          title: "Winter-Time", author: "Robert Louis Stevenson", year: 1885,
          ready: true,
          stanzas: [
            ["Late lies the wintry sun a-bed,", "A frosty, fiery sleepy-head;", "Blinks but an hour or two; and then,", "A blood-red orange, sets again."],
            ["Before the stars have left the skies,", "At morning in the dark I rise;", "And shivering in my nakedness,", "By the cold candle, bathe and dress."],
            ["Close by the jolly fire I sit", "To warm my frozen bones a bit;", "Or with a reindeer-sled, explore", "The colder countries round the door."],
            ["When to go out, my nurse doth wrap", "Me in my comforter and cap:", "The cold wind burns my face, and blows", "Its frosty pepper up my nose."],
            ["Black are my steps on silver sod;", "Thick blows my frosty breath abroad;", "And tree and house, and hill and lake,", "Are frosted like a wedding-cake."]
          ],
          rhythm: {
            listen: "Read with a cozy, bundled-up feeling. Let the children notice the frosty pictures: a sleepy sun, a jolly fire, breath in the cold air.",
            memorize: "Start with the last stanza, which is easy to picture. Little ones echo the rhyme words: sod, abroad, lake, wedding-cake.",
            eliza: "Copy the last stanza, or any four lines she loves, in her best handwriting.",
            ian: "Trace one wintry word, such as “frosty” or “fire,” and say it aloud.",
            little: "Pretend to bundle up in a comforter and cap, then draw the frosted wedding-cake world.",
            tea: "On Friday, warm up by the fire or a sunny window and recite one stanza together."
          }
        }
      ]
    },
    {
      siteMonth: 5, calendar: 1, name: "January",
      themes: "American Revolution · France, Canada & Switzerland · Gardening · Poetry",
      poems: [
        {
          id: "jan-paul-reveres-ride", role: "anchor",
          title: "Paul Revere’s Ride", author: "Henry Wadsworth Longfellow", year: 1861,
          note: "Opening stanzas 1–3",
          ready: true,
          stanzas: [
            ["Listen, my children, and you shall hear", "Of the midnight ride of Paul Revere,", "On the eighteenth of April, in Seventy-Five:", "Hardly a man is now alive", "Who remembers that famous day and year."],
            ["He said to his friend,—“If the British march", "By land or sea from the town to-night,", "Hang a lantern aloft in the belfry-arch", "Of the North-Church-tower, as a signal-light,—", "One if by land, and two if by sea;", "And I on the opposite shore will be,", "Ready to ride and spread the alarm", "Through every Middlesex village and farm,", "For the country-folk to be up and to arm.”"],
            ["Then he said good-night, and with muffled oar", "Silently rowed to the Charlestown shore,", "Just as the moon rose over the bay,", "Where swinging wide at her moorings lay", "The Somersett, British man-of-war:", "A phantom ship, with each mast and spar", "Across the moon, like a prison-bar,", "And a huge, black hulk, that was magnified", "By its own reflection in the tide."]
          ],
          rhythm: {
            listen: "Read with a steady galloping beat, like a horse on a midnight road.",
            memorize: "Take one stanza at a time. Eliza and Ian learn the lines; Luke and Theo clap the galloping beat and echo the rhyme words.",
            eliza: "Copy the lantern lines: “One if by land, and two if by sea;”",
            ian: "Trace the word “lantern” or “ride,” and hold up fingers for the signal.",
            little: "Clap the galloping beat. Hold up 1 finger if the lanterns say by land, and 2 fingers if they say by sea.",
            tea: "On Friday, dim the lights, hold up pretend lanterns, and recite the opening lines together."
          }
        },
        {
          id: "jan-the-swing", role: "companion",
          title: "The Swing", author: "Robert Louis Stevenson", year: 1885,
          ready: true,
          stanzas: [
            ["How do you like to go up in a swing,", "Up in the air so blue?", "Oh, I do think it the pleasantest thing", "Ever a child can do!"],
            ["Up in the air and over the wall,", "Till I can see so wide,", "Rivers and trees and cattle and all", "Over the countryside—"],
            ["Till I look down on the garden green,", "Down on the roof so brown—", "Up in the air I go flying again,", "Up in the air and down!"]
          ],
          rhythm: {
            listen: "Read with a gentle swaying rhythm, up and down, like a swing.",
            memorize: "Swing your arms as you say each line. Little ones echo “blue,” “thing,” “do,” and the other rhyme words.",
            eliza: "Copy one stanza in neat handwriting, keeping the short lines short.",
            ian: "Trace “swing” or “up,” and draw the swing going high.",
            little: "Sway arms up and down to the meter, or swing a toy gently while you recite.",
            tea: "On Friday, recite “The Swing” together, swaying side to side."
          }
        }
      ]
    },
    {
      siteMonth: 6, calendar: 2, name: "February",
      themes: "A New Nation · Holy Land & Ancient Middle East · Insects",
      poems: [
        { id: "feb-hurt-no-living-thing", role: "anchor", title: "Hurt No Living Thing", author: "Christina Rossetti", year: 1872, ready: false, stanzas: [] },
        { id: "feb-who-has-seen-the-wind", role: "companion", title: "Who Has Seen the Wind?", author: "Christina Rossetti", year: 1872, ready: false, stanzas: [] }
      ]
    },
    {
      siteMonth: 7, calendar: 3, name: "March",
      themes: "1800s Expansion · Arabia & Crusades · Birds",
      poems: [
        { id: "mar-hope-is-the-thing-with-feathers", role: "anchor", title: "“Hope” is the thing with feathers", author: "Emily Dickinson", year: 1891, ready: false, stanzas: [] },
        { id: "mar-time-to-rise", role: "companion", title: "Time to Rise", author: "Robert Louis Stevenson", year: 1885, ready: false, stanzas: [] }
      ]
    },
    {
      siteMonth: 8, calendar: 4, name: "April",
      themes: "Abraham Lincoln · Africa & Ancient Egypt · Animals",
      poems: [
        { id: "apr-o-captain-my-captain", role: "anchor", title: "O Captain! My Captain!", author: "Walt Whitman", year: 1865, note: "Stanza 1 for memorizing, then the full poem", ready: false, stanzas: [] },
        { id: "apr-the-lamb", role: "companion", title: "The Lamb", author: "William Blake", year: 1789, ready: false, stanzas: [] }
      ]
    },
    {
      siteMonth: 9, calendar: 5, name: "May",
      themes: "Civil War · Latin America · Human Body",
      poems: [
        { id: "may-the-arrow-and-the-song", role: "anchor", title: "The Arrow and the Song", author: "Henry Wadsworth Longfellow", year: 1845, ready: false, stanzas: [] },
        { id: "may-my-shadow", role: "companion", title: "My Shadow", author: "Robert Louis Stevenson", year: 1885, note: "Stanzas 1–2", ready: false, stanzas: [] }
      ]
    },
    {
      siteMonth: 10, calendar: 6, name: "June",
      themes: "1900s & World Wars · Germany, Russia & Eastern Europe",
      poems: [
        { id: "jun-in-flanders-fields", role: "anchor", title: "In Flanders Fields", author: "John McCrae", year: 1915, ready: false, stanzas: [] },
        { id: "jun-bed-in-summer", role: "companion", title: "Bed in Summer", author: "Robert Louis Stevenson", year: 1885, ready: false, stanzas: [] }
      ]
    },
    {
      siteMonth: 11, calendar: 7, name: "July",
      themes: "America & World Overview",
      poems: [
        { id: "jul-america-the-beautiful", role: "anchor", title: "America the Beautiful", author: "Katharine Lee Bates", year: 1913, ready: false, stanzas: [] },
        { id: "jul-foreign-lands", role: "companion", title: "Foreign Lands", author: "Robert Louis Stevenson", year: 1885, ready: false, stanzas: [] }
      ]
    },
    {
      siteMonth: 12, calendar: 8, name: "August",
      themes: "American & World Biographies",
      poems: [
        { id: "aug-if", role: "anchor", title: "If—", author: "Rudyard Kipling", year: 1910, note: "Stanzas 1 and 4 for memorizing, then the full poem", ready: false, stanzas: [] },
        { id: "aug-try-try-again", role: "companion", title: "Try, Try Again", author: "W. E. Hickson", year: 1836, ready: false, stanzas: [] }
      ]
    }
  ];

  MONTHS.forEach(function (m) {
    m.poems.forEach(function (p) {
      p.audio = "audio/" + p.id + ".mp3";
      p.month = m.name;
    });
  });

  window.POETRY_CORNER = {
    brand: "Stewart Homeschooling Resources",
    audioManifest: "audio/manifest.json",
    months: MONTHS
  };
})();
