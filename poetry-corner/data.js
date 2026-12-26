/* Poetry Corner ("the belle âme way") — Stewart Homeschooling Resources
   12-month classic public-domain poetry rotation.
   siteMonth follows window.SHR_CATALOG months (1 = September … 4 = December, 5 = January … 12 = August).
   calendar = real calendar month number (1 = January … 12 = December).
   Poem texts were checked against public-domain sources (Wikisource scans and
   transcriptions of first or early editions, Project Gutenberg, and Internet Archive
   scans). December and January keep the starter texts already in this file.
   Stanza notes in each poem record which lines the rotation asks families to use. */
(function () {
  "use strict";

  var MONTHS = [
    {
      siteMonth: 1, calendar: 9, name: "September",
      themes: "1500s Exploration · Asia, Scandinavia & South Seas · Stars",
      poems: [
        {
          id: "sep-the-star", role: "anchor",
          title: "The Star", author: "Jane Taylor", year: 1806,
          note: "All 5 stanzas",
          ready: true,
          stanzas: [
            ["Twinkle, twinkle, little star,", "How I wonder what you are!", "Up above the world so high,", "Like a diamond in the sky."],
            ["When the blazing sun is gone,", "When he nothing shines upon,", "Then you show your little light,", "Twinkle, twinkle, all the night."],
            ["Then the trav’ller in the dark", "Thanks you for your tiny spark,", "He could not see which way to go,", "If you did not twinkle so."],
            ["In the dark blue sky you keep,", "And often thro’ my curtains peep,", "For you never shut your eye,", "Till the sun is in the sky."],
            ["’Tis your bright and tiny spark,", "Lights the trav’ller in the dark:", "Tho’ I know not what you are,", "Twinkle, twinkle, little star."]
          ],
          rhythm: {
            listen: "Read slowly, as if you were looking up at the night sky together. Pause after each short stanza.",
            memorize: "Learn one stanza at a time, starting with the first. Eliza and Ian can take a whole stanza; Luke echoes star, are, high, sky. Theo can twinkle his fingers on the last word.",
            eliza: "Copy the first stanza in neat handwriting, keeping the short lines short.",
            ian: "Trace “star” or “twinkle,” then draw one bright star.",
            little: "Twinkle fingers up high, or stick star magnets on a dark cloth. Theo can tap along on “star.”",
            tea: "On Friday, dim the lights, look at a paper star, and say the first and last stanzas together."
          }
        },
        {
          id: "sep-escape-at-bedtime", role: "companion",
          title: "Escape at Bedtime", author: "Robert Louis Stevenson", year: 1885,
          ready: true,
          stanzas: [
            ["The lights from the parlour and kitchen shone out", "Through the blinds and the windows and bars;", "And high overhead and all moving about,", "There were thousands of millions of stars."],
            ["There ne’er were such thousands of leaves on a tree,", "Nor of people in church or the Park,", "As the crowds of the stars that looked down upon me,", "And that glittered and winked in the dark."],
            ["The Dog, and the Plough, and the Hunter, and all,", "And the star of the sailor, and Mars,", "These shone in the sky, and the pail by the wall", "Would be half full of water and stars."],
            ["They saw me at last, and they chased me with cries,", "And they soon had me packed into bed;", "But the glory kept shining and bright in my eyes,", "And the stars going round in my head."]
          ],
          rhythm: {
            listen: "Read with a hushed, bedtime wonder. Let the children hear how many stars the child sees.",
            memorize: "Start with the last stanza, which is easy to picture. Little ones echo stars, bars, Mars, bed, head.",
            eliza: "Copy the last four lines, or any four lines she loves.",
            ian: "Trace “stars” and draw a pail that holds a few stars.",
            little: "Lie on the floor and point “up” at pretend stars. Theo can clap when he hears “stars.”",
            tea: "On Friday, look out a window or at a dark ceiling and recite one stanza together."
          }
        }
      ]
    },
    {
      siteMonth: 2, calendar: 10, name: "October",
      themes: "1600s Colonies · Netherlands · Ocean & Ships",
      poems: [
        {
          id: "oct-sea-fever", role: "anchor",
          title: "Sea-Fever", author: "John Masefield", year: 1902,
          ready: true,
          stanzas: [
            ["I must down to the seas again, to the lonely sea and the sky,", "And all I ask is a tall ship and a star to steer her by,", "And the wheel’s kick and the wind’s song and the white sail’s shaking,", "And a grey mist on the sea’s face and a grey dawn breaking."],
            ["I must down to the seas again, for the call of the running tide", "Is a wild call and a clear call that may not be denied;", "And all I ask is a windy day with the white clouds flying,", "And the flung spray and the blown spume, and the sea-gulls crying."],
            ["I must down to the seas again to the vagrant gypsy life,", "To the gull’s way and the whale’s way where the wind’s like a whetted knife;", "And all I ask is a merry yarn from a laughing fellow-rover,", "And quiet sleep and a sweet dream when the long trick’s over."]
          ],
          rhythm: {
            listen: "Read with a rolling, sea-wave rhythm. Let the long lines rise and fall.",
            memorize: "Take one stanza at a time. Eliza and Ian learn the lines; Luke and Theo echo sky, by, shaking, breaking.",
            eliza: "Copy the first two lines: “I must down to the seas again, to the lonely sea and the sky,”",
            ian: "Trace “ship” or “sea,” and draw a tall ship under one star.",
            little: "Rock side to side like a boat. Theo can hold a toy boat while you recite.",
            tea: "On Friday, sip something warm, sway gently, and say the first line together."
          }
        },
        {
          id: "oct-where-go-the-boats", role: "companion",
          title: "Where Go the Boats?", author: "Robert Louis Stevenson", year: 1885,
          ready: true,
          stanzas: [
            ["Dark brown is the river,", "Golden is the sand.", "It flows along for ever,", "With trees on either hand."],
            ["Green leaves a-floating,", "Castles of the foam,", "Boats of mine a-boating—", "Where will all come home?"],
            ["On goes the river", "And out past the mill,", "Away down the valley,", "Away down the hill."],
            ["Away down the river,", "A hundred miles or more,", "Other little children", "Shall bring my boats ashore."]
          ],
          rhythm: {
            listen: "Read lightly, as if little boats were floating past.",
            memorize: "Learn the first stanza first. Little ones echo river, sand, ever, hand.",
            eliza: "Copy the first stanza in neat handwriting.",
            ian: "Trace “boat” and draw a leaf-boat on a river.",
            little: "Float a leaf or paper boat in a basin. Theo can drop one leaf in the water.",
            tea: "On Friday, float a tiny boat in a bowl and recite the first stanza together."
          }
        }
      ]
    },
    {
      siteMonth: 3, calendar: 11, name: "November",
      themes: "1700s Independence · Britain & Legends · Rocks & Earth",
      poems: [
        {
          id: "nov-the-village-blacksmith", role: "anchor",
          title: "The Village Blacksmith", author: "Henry Wadsworth Longfellow", year: 1840,
          note: "Stanzas 1–2 for memorizing, then the full poem",
          ready: true,
          stanzas: [
            ["Under a spreading chestnut-tree", "The village smithy stands;", "The smith, a mighty man is he,", "With large and sinewy hands;", "And the muscles of his brawny arms", "Are strong as iron bands."],
            ["His hair is crisp, and black, and long,", "His face is like the tan;", "His brow is wet with honest sweat,", "He earns whate’er he can,", "And looks the whole world in the face,", "For he owes not any man."],
            ["Week in, week out, from morn till night,", "You can hear his bellows blow;", "You can hear him swing his heavy sledge,", "With measured beat and slow,", "Like a sexton ringing the village bell,", "When the evening sun is low."],
            ["And children coming home from school", "Look in at the open door;", "They love to see the flaming forge,", "And hear the bellows roar,", "And catch the burning sparks that fly", "Like chaff from a threshing-floor."],
            ["He goes on Sunday to the church,", "And sits among his boys;", "He hears the parson pray and preach,", "He hears his daughter’s voice,", "Singing in the village choir,", "And it makes his heart rejoice."],
            ["It sounds to him like her mother’s voice,", "Singing in Paradise!", "He needs must think of her once more,", "How in the grave she lies;", "And with his hard, rough hand he wipes", "A tear out of his eyes."],
            ["Toiling—rejoicing—sorrowing,", "Onward through life he goes;", "Each morning sees some task begin,", "Each evening sees it close;", "Something attempted, something done,", "Has earned a night’s repose."],
            ["Thanks, thanks to thee, my worthy friend,", "For the lesson thou hast taught!", "Thus at the flaming forge of life", "Our fortunes must be wrought;", "Thus on its sounding anvil shaped", "Each burning deed and thought."]
          ],
          rhythm: {
            listen: "Read the first two stanzas for memorizing, then read the whole poem so the story can land. Keep a steady, hammer-like beat.",
            memorize: "Learn stanzas 1 and 2 first. Eliza and Ian take those stanzas; Luke and Ian can clap the slow sledge beat. Theo echoes tree, stands, he, hands.",
            eliza: "Copy stanza 1, or the two lines “Something attempted, something done, / Has earned a night’s repose.”",
            ian: "Trace “smith” and draw the chestnut tree and the smithy door.",
            little: "Hammer fists gently on a pillow to the beat. Theo can tap two blocks together.",
            tea: "On Friday, recite stanzas 1 and 2, then listen once more to the whole poem."
          }
        },
        {
          id: "nov-over-the-river", role: "companion",
          title: "Over the River and Through the Wood", author: "Lydia Maria Child", year: 1844,
          note: "Stanzas 1–3",
          ready: true,
          stanzas: [
            ["Over the river, and through the wood,", "To grandfather’s house we go;", "The horse knows the way,", "To carry the sleigh,", "Through the white and drifted snow."],
            ["Over the river, and through the wood,", "To grandfather’s house away!", "We would not stop", "For doll or top,", "For ’tis Thanksgiving day."],
            ["Over the river, and through the wood,", "Oh, how the wind does blow!", "It stings the toes,", "And bites the nose,", "As over the ground we go."]
          ],
          rhythm: {
            listen: "Read with a jingling sleigh rhythm. These are the first three stanzas of the 1844 poem.",
            memorize: "Learn stanza 1 first. Little ones echo wood, go, way, sleigh, snow.",
            eliza: "Copy the first stanza, keeping the short middle lines short.",
            ian: "Trace “sleigh” and draw a horse pulling a sleigh through snow.",
            little: "Trot in place like a horse. Theo can jingle a bell while you recite.",
            tea: "On Friday, wrap up warm, jingle a bell, and recite the first stanza together."
          }
        }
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
        {
          id: "feb-hurt-no-living-thing", role: "anchor",
          title: "Hurt No Living Thing", author: "Christina Rossetti", year: 1872,
          ready: true,
          stanzas: [
            ["Hurt no living thing:", "Ladybird, nor butterfly,", "Nor moth with dusty wing,", "Nor cricket chirping cheerily,", "Nor grasshopper so light of leap,", "Nor dancing gnat, nor beetle fat,", "Nor harmless worms that creep."]
          ],
          rhythm: {
            listen: "Read gently, naming each small creature with care.",
            memorize: "The poem is one short stanza. Eliza and Ian can learn the whole poem; Luke echoes butterfly, wing, cheerily, leap, creep. Theo can cup his hands as if holding a ladybird.",
            eliza: "Copy the whole short poem, one creature on each line.",
            ian: "Trace “ladybird” and draw one small insect with care.",
            little: "Move like a hopping grasshopper or a slow worm. Theo can watch a toy bug and pat it gently.",
            tea: "On Friday, look at a picture of a ladybird or butterfly and recite the poem together."
          }
        },
        {
          id: "feb-who-has-seen-the-wind", role: "companion",
          title: "Who Has Seen the Wind?", author: "Christina Rossetti", year: 1872,
          ready: true,
          stanzas: [
            ["Who has seen the wind?", "Neither I nor you:", "But when the leaves hang trembling,", "The wind is passing thro’."],
            ["Who has seen the wind?", "Neither you nor I:", "But when the trees bow down their heads,", "The wind is passing by."]
          ],
          rhythm: {
            listen: "Read softly, then blow a tiny puff of air so the children feel the wind they cannot see.",
            memorize: "Learn stanza 1 first. Little ones echo wind, you, trembling, thro’.",
            eliza: "Copy both short stanzas.",
            ian: "Trace “wind” and draw leaves trembling.",
            little: "Wave scarves or arms like trees bowing. Theo can blow a feather or a scrap of paper.",
            tea: "On Friday, stand by a window, watch the trees, and recite both stanzas together."
          }
        }
      ]
    },
    {
      siteMonth: 7, calendar: 3, name: "March",
      themes: "1800s Expansion · Arabia & Crusades · Birds",
      poems: [
        {
          id: "mar-hope-is-the-thing-with-feathers", role: "anchor",
          title: "“Hope” is the thing with feathers", author: "Emily Dickinson", year: 1891,
          ready: true,
          stanzas: [
            ["Hope is the thing with feathers", "That perches in the soul,", "And sings the tune without the words,", "And never stops at all,"],
            ["And sweetest in the gale is heard;", "And sore must be the storm", "That could abash the little bird", "That kept so many warm."],
            ["I’ve heard it in the chillest land,", "And on the strangest sea;", "Yet, never, in extremity,", "It asked a crumb of me."]
          ],
          rhythm: {
            listen: "Read quietly, as if a small bird were singing nearby.",
            memorize: "Learn the first stanza first. Eliza and Ian take a stanza; Luke echoes feathers, soul, words, all.",
            eliza: "Copy the first stanza in neat handwriting.",
            ian: "Trace “bird” or “hope,” and draw a small bird perched.",
            little: "Flap arms softly like a bird staying warm. Theo can hold a feather or a stuffed bird.",
            tea: "On Friday, listen for birds, then recite the first stanza together."
          }
        },
        {
          id: "mar-time-to-rise", role: "companion",
          title: "Time to Rise", author: "Robert Louis Stevenson", year: 1885,
          ready: true,
          stanzas: [
            ["A birdie with a yellow bill", "Hopped upon the window sill,", "Cocked his shining eye and said:", "‘Ain’t you ’shamed, you sleepy-head?’"]
          ],
          rhythm: {
            listen: "Read the bird’s line in a bright, morning voice.",
            memorize: "This is one short stanza. Everyone can learn it. Luke and Theo echo bill, sill, said, sleepy-head.",
            eliza: "Copy the four lines in neat handwriting.",
            ian: "Trace “birdie” and draw the bird on the sill.",
            little: "Hop like the birdie, then stretch and “rise.” Theo can hop once or twice.",
            tea: "On Friday morning, look out a window and recite the four lines together."
          }
        }
      ]
    },
    {
      siteMonth: 8, calendar: 4, name: "April",
      themes: "Abraham Lincoln · Africa & Ancient Egypt · Animals",
      poems: [
        {
          id: "apr-o-captain-my-captain", role: "anchor",
          title: "O Captain! My Captain!", author: "Walt Whitman", year: 1865,
          note: "Stanza 1 for memorizing, then the full poem",
          ready: true,
          stanzas: [
            ["O Captain! my Captain! our fearful trip is done,", "The ship has weather’d every rack, the prize we sought is won,", "The port is near, the bells I hear, the people all exulting,", "While follow eyes the steady keel, the vessel grim and daring;", "But O heart! heart! heart!", "O the bleeding drops of red,", "Where on the deck my Captain lies,", "Fallen cold and dead."],
            ["O Captain! my Captain! rise up and hear the bells;", "Rise up—for you the flag is flung—for you the bugle trills,", "For you bouquets and ribbon’d wreaths—for you the shores a-crowding,", "For you they call, the swaying mass, their eager faces turning;", "Here Captain! dear father!", "This arm beneath your head!", "It is some dream that on the deck,", "You’ve fallen cold and dead."],
            ["My Captain does not answer, his lips are pale and still,", "My father does not feel my arm, he has no pulse nor will,", "The ship is anchor’d safe and sound, its voyage closed and done,", "From fearful trip the victor ship comes in with object won;", "Exult O shores, and ring O bells!", "But I with mournful tread,", "Walk the deck my Captain lies,", "Fallen cold and dead."]
          ],
          rhythm: {
            listen: "Read stanza 1 slowly first. Then read the whole poem in a quiet, respectful voice. This is a mourning poem about Abraham Lincoln; keep the tone gentle for little ears.",
            memorize: "Learn stanza 1. Eliza and Ian can take that stanza; Luke echoes done, won, red, dead. Theo can listen and rest a hand on a parent’s arm.",
            eliza: "Copy the first four lines of stanza 1.",
            ian: "Trace “Captain” and draw a ship coming into port.",
            little: "Walk slowly, as if on a quiet deck. Theo can hold a small boat.",
            tea: "On Friday, speak stanza 1 together in a quiet voice, then sit still for a moment."
          }
        },
        {
          id: "apr-the-lamb", role: "companion",
          title: "The Lamb", author: "William Blake", year: 1789,
          ready: true,
          stanzas: [
            ["Little lamb, who made thee?", "Dost thou know who made thee,", "Gave thee life and bid thee feed", "By the stream and o’er the mead;", "Gave thee clothing of delight,", "Softest clothing, woolly, bright;", "Gave thee such a tender voice", "Making all the vales rejoice;", "Little lamb, who made thee?", "Dost thou know who made thee?"],
            ["Little lamb, I’ll tell thee,", "Little lamb, I’ll tell thee.", "He is called by thy name,", "For he calls himself a Lamb:", "He is meek and he is mild,", "He became a little child.", "I a child and thou a lamb,", "We are called by his name.", "Little lamb, God bless thee,", "Little lamb, God bless thee."]
          ],
          rhythm: {
            listen: "Read softly, almost like a lullaby. The wording follows a public-domain reprint of Blake’s Songs of Innocence.",
            memorize: "Learn the first two lines, then the last two. Luke echoes thee, feed, mead, bright. Theo can pat a stuffed lamb.",
            eliza: "Copy the first four lines, or the last four.",
            ian: "Trace “lamb” and draw a woolly lamb by a stream.",
            little: "Pretend to be gentle lambs. Theo can stroke a soft cloth or stuffed animal.",
            tea: "On Friday, hold something soft and woolly and recite “Little lamb, God bless thee.”"
          }
        }
      ]
    },
    {
      siteMonth: 9, calendar: 5, name: "May",
      themes: "Civil War · Latin America · Human Body",
      poems: [
        {
          id: "may-the-arrow-and-the-song", role: "anchor",
          title: "The Arrow and the Song", author: "Henry Wadsworth Longfellow", year: 1845,
          ready: true,
          stanzas: [
            ["I shot an arrow into the air,", "It fell to earth, I knew not where;", "For, so swiftly it flew, the sight", "Could not follow it in its flight."],
            ["I breathed a song into the air,", "It fell to earth, I knew not where;", "For who has sight so keen and strong,", "That it can follow the flight of song?"],
            ["Long, long afterward, in an oak", "I found the arrow, still unbroke;", "And the song, from beginning to end,", "I found again in the heart of a friend."]
          ],
          rhythm: {
            listen: "Read the three stanzas as a little story: arrow, song, then the finding.",
            memorize: "Learn one stanza at a time. Luke echoes air, where, flight, song, friend.",
            eliza: "Copy the last stanza in neat handwriting.",
            ian: "Trace “song” or “friend,” and draw an oak tree.",
            little: "Toss a soft scarf “arrow” and sing one line. Theo can toss a soft ball.",
            tea: "On Friday, tell a friend one kind line, then recite the last stanza together."
          }
        },
        {
          id: "may-my-shadow", role: "companion",
          title: "My Shadow", author: "Robert Louis Stevenson", year: 1885,
          note: "Stanzas 1–2",
          ready: true,
          stanzas: [
            ["I have a little shadow that goes in and out with me,", "And what can be the use of him is more than I can see.", "He is very, very like me from the heels up to the head;", "And I see him jump before me, when I jump into my bed."],
            ["The funniest thing about him is the way he likes to grow—", "Not at all like proper children, which is always very slow;", "For he sometimes shoots up taller like an india-rubber ball,", "And he sometimes gets so little that there’s none of him at all."]
          ],
          rhythm: {
            listen: "Read playfully. These are the first two stanzas.",
            memorize: "Learn stanza 1. Luke echoes me, see, head, bed.",
            eliza: "Copy stanza 1, keeping the long lines on the page.",
            ian: "Trace “shadow” and draw himself with a long shadow.",
            little: "Jump and watch a shadow, or make shadow puppets. Theo can jump once.",
            tea: "On Friday, find a shadow on the wall or path and recite stanza 1 together."
          }
        }
      ]
    },
    {
      siteMonth: 10, calendar: 6, name: "June",
      themes: "1900s & World Wars · Germany, Russia & Eastern Europe",
      poems: [
        {
          id: "jun-in-flanders-fields", role: "anchor",
          title: "In Flanders Fields", author: "John McCrae", year: 1915,
          ready: true,
          stanzas: [
            ["In Flanders fields the poppies blow", "Between the crosses, row on row,", "That mark our place; and in the sky", "The larks, still bravely singing, fly", "Scarce heard amid the guns below."],
            ["We are the Dead. Short days ago", "We lived, felt dawn, saw sunset glow,", "Loved and were loved, and now we lie,", "In Flanders fields."],
            ["Take up our quarrel with the foe:", "To you from failing hands we throw", "The torch; be yours to hold it high.", "If ye break faith with us who die", "We shall not sleep, though poppies grow", "In Flanders fields."]
          ],
          rhythm: {
            listen: "Read slowly and quietly. This is a remembrance poem; keep the pictures of poppies, larks, and crosses gentle for young children.",
            memorize: "Learn the first stanza. Eliza and Ian can take it; Luke echoes blow, row, sky, fly, below. Theo can hold a red paper poppy.",
            eliza: "Copy the first stanza in neat handwriting.",
            ian: "Trace “poppies” and draw a field of red flowers.",
            little: "Place red paper circles like poppies. Theo can stick one red circle on a page.",
            tea: "On Friday, set a red flower on the table and recite the first stanza quietly together."
          }
        },
        {
          id: "jun-bed-in-summer", role: "companion",
          title: "Bed in Summer", author: "Robert Louis Stevenson", year: 1885,
          ready: true,
          stanzas: [
            ["In winter I get up at night", "And dress by yellow candle-light.", "In summer, quite the other way,", "I have to go to bed by day."],
            ["I have to go to bed and see", "The birds still hopping on the tree,", "Or hear the grown-up people’s feet", "Still going past me in the street."],
            ["And does it not seem hard to you,", "When all the sky is clear and blue,", "And I should like so much to play,", "To have to go to bed by day?"]
          ],
          rhythm: {
            listen: "Read with a little sigh, then a smile. Summer bedtime is hard, and the poem knows it.",
            memorize: "Learn the first stanza. Luke echoes night, candle-light, way, day.",
            eliza: "Copy the first stanza.",
            ian: "Trace “summer” and draw a bird still hopping at bedtime.",
            little: "Pretend to hop like the birds, then lie down. Theo can hop to the rhyme.",
            tea: "On Friday evening, look at the still-bright sky and recite the last stanza together."
          }
        }
      ]
    },
    {
      siteMonth: 11, calendar: 7, name: "July",
      themes: "America & World Overview",
      poems: [
        {
          id: "jul-america-the-beautiful", role: "anchor",
          title: "America the Beautiful", author: "Katharine Lee Bates", year: 1913,
          ready: true,
          stanzas: [
            ["O beautiful for spacious skies,", "For amber waves of grain,", "For purple mountain majesties", "Above the fruited plain!", "America! America!", "God shed His grace on thee", "And crown thy good with brotherhood", "From sea to shining sea!"],
            ["O beautiful for pilgrim feet,", "Whose stern, impassioned stress", "A thoroughfare for freedom beat", "Across the wilderness!", "America! America!", "God mend thine every flaw,", "Confirm thy soul in self-control,", "Thy liberty in law!"],
            ["O beautiful for heroes proved", "In liberating strife,", "Who more than self their country loved,", "And mercy more than life!", "America! America!", "May God thy gold refine,", "Till all success be nobleness,", "And every gain divine!"],
            ["O beautiful for patriot dream", "That sees beyond the years", "Thine alabaster cities gleam", "Undimmed by human tears!", "America! America!", "God shed His grace on thee", "And crown thy good with brotherhood", "From sea to shining sea!"]
          ],
          rhythm: {
            listen: "Read slowly, like a hymn. Pause after each “America! America!”",
            memorize: "Learn the first stanza, including the refrain. Luke echoes skies, grain, plain, sea.",
            eliza: "Copy the first stanza, keeping the refrain lines clear.",
            ian: "Trace “America” and draw mountains above a field.",
            little: "Wave arms wide for “spacious skies.” Theo can clap on “America!”",
            tea: "On Friday, stand together and recite the first stanza and its refrain."
          }
        },
        {
          id: "jul-foreign-lands", role: "companion",
          title: "Foreign Lands", author: "Robert Louis Stevenson", year: 1885,
          ready: true,
          stanzas: [
            ["Up into the cherry tree", "Who should climb but little me?", "I held the trunk with both my hands", "And looked abroad on foreign lands."],
            ["I saw the next door garden lie,", "Adorned with flowers, before my eye,", "And many pleasant places more", "That I had never seen before."],
            ["I saw the dimpling river pass", "And be the sky’s blue looking-glass;", "The dusty roads go up and down", "With people tramping in to town."],
            ["If I could find a higher tree", "Farther and farther I should see,", "To where the grown-up river slips", "Into the sea among the ships,"],
            ["To where the roads on either hand", "Lead onward into fairy land,", "Where all the children dine at five,", "And all the playthings come alive."]
          ],
          rhythm: {
            listen: "Read as if climbing higher with each stanza.",
            memorize: "Learn the first stanza. Luke echoes tree, me, hands, lands.",
            eliza: "Copy the first stanza.",
            ian: "Trace “climb” and draw a child in a cherry tree looking far away.",
            little: "Climb a sofa cushion “tree” and look around the room. Theo can stand on tiptoe.",
            tea: "On Friday, look out a high window and recite the first stanza together."
          }
        }
      ]
    },
    {
      siteMonth: 12, calendar: 8, name: "August",
      themes: "American & World Biographies",
      poems: [
        {
          id: "aug-if", role: "anchor",
          title: "If—", author: "Rudyard Kipling", year: 1910,
          note: "Stanzas 1 and 4 for memorizing, then the full poem",
          ready: true,
          stanzas: [
            ["If you can keep your head when all about you", "Are losing theirs and blaming it on you;", "If you can trust yourself when all men doubt you,", "But make allowance for their doubting too:", "If you can wait and not be tired by waiting,", "Or being lied about, don’t deal in lies,", "Or being hated don’t give way to hating,", "And yet don’t look too good, nor talk too wise;"],
            ["If you can dream—and not make dreams your master;", "If you can think—and not make thoughts your aim,", "If you can meet with Triumph and Disaster", "And treat those two impostors just the same:", "If you can bear to hear the truth you’ve spoken", "Twisted by knaves to make a trap for fools,", "Or watch the things you gave your life to, broken,", "And stoop and build ’em up with worn-out tools;"],
            ["If you can make one heap of all your winnings", "And risk it on one turn of pitch-and-toss,", "And lose, and start again at your beginnings", "And never breathe a word about your loss:", "If you can force your heart and nerve and sinew", "To serve your turn long after they are gone,", "And so hold on when there is nothing in you", "Except the Will which says to them: ‘Hold on!’"],
            ["If you can talk with crowds and keep your virtue,", "Or walk with Kings—nor lose the common touch,", "If neither foes nor loving friends can hurt you,", "If all men count with you, but none too much:", "If you can fill the unforgiving minute", "With sixty seconds’ worth of distance run,", "Yours is the Earth and everything that’s in it,", "And—which is more—you’ll be a Man, my son!"]
          ],
          rhythm: {
            listen: "Read stanzas 1 and 4 for memorizing, then read the whole poem. Keep a steady, encouraging voice.",
            memorize: "Learn stanza 1 first, then stanza 4. Luke echoes you, too, waiting, wise. Theo can squeeze a parent’s hand on “Hold on!”",
            eliza: "Copy the last four lines of stanza 4, beginning “If you can fill the unforgiving minute.”",
            ian: "Trace “Hold on!” and draw someone building something again.",
            little: "Build a block tower, knock it gently, and build again. Theo can stack two blocks.",
            tea: "On Friday, recite stanza 1, then say “Hold on!” together."
          }
        },
        {
          id: "aug-try-try-again", role: "companion",
          title: "Try, Try Again", author: "W. E. Hickson", year: 1836,
          ready: true,
          stanzas: [
            ["’Tis a lesson you should heed,", "Try, try again;", "If at first you don’t succeed,", "Try, try again;", "Then your courage should appear,", "For, if you will persevere,", "You will conquer, never fear;", "Try, try again."],
            ["Once or twice though you should fail,", "Try, try again;", "If you would at last prevail,", "Try, try again;", "If we strive, ’tis no disgrace", "Though we do not win the race;", "What should you do in the case?", "Try, try again."],
            ["If you find your task is hard,", "Try, try again;", "Time will bring you your reward,", "Try, try again.", "All that other folks can do,", "Why, with patience, should not you?", "Only keep this rule in view:", "Try, try again."]
          ],
          rhythm: {
            listen: "Read with a cheerful, steady beat. Let everyone join the refrain “Try, try again.”",
            memorize: "Learn the first stanza, especially the refrain. Luke and Theo can shout or whisper “Try, try again.”",
            eliza: "Copy the first stanza, writing the refrain each time it comes.",
            ian: "Trace “again” and draw himself trying a puzzle or a drawing twice.",
            little: "Try a simple hop or stack, miss, and try again. Theo can try stacking one block again.",
            tea: "On Friday, try one small family job, then recite “Try, try again” together."
          }
        }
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
