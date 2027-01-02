# Poetry Corner audio

Stewart Homeschooling Resources — Poetry Corner ("the belle âme way").

Each poem has one narration file, named after the poem's `id` in `../data.js`:

    audio/<poem-id>.mp3

Please loudness-normalize to -16 LUFS (for example with
`/workspace/homeschool/voice-lines/normalize_audio.py`) before committing.

## How the page finds a recording

`audio/manifest.json` lists the MP3 files that are present:

```json
{ "available": [] }
```

When someone taps **Listen**, the page plays a prerecorded clip. December and
January poems keep their existing recordings. The other poems and stanza readings
use Kokoro `af_heart` clips listed in `audio/clips.js`. Device speech is only a
last resort if a clip fails to load.

The manifest exists so a missing MP3 never causes a failed network request.
**After adding an MP3, add its filename to `available`.** A file that is not
listed will not be played.

## December and January starter poems

| Month | Role | Poem | Poem id | Expected file | Add to manifest |
|---|---|---|---|---|---|
| December | Family Anchor | Stopping by Woods on a Snowy Evening | `dec-stopping-by-woods` | `audio/dec-stopping-by-woods.mp3` | `"dec-stopping-by-woods.mp3"` |
| December | Little Ears Companion | Winter-Time | `dec-winter-time` | `audio/dec-winter-time.mp3` | `"dec-winter-time.mp3"` |
| January | Family Anchor | Paul Revere's Ride (stanzas 1–3) | `jan-paul-reveres-ride` | `audio/jan-paul-reveres-ride.mp3` | `"jan-paul-reveres-ride.mp3"` |
| January | Little Ears Companion | The Swing | `jan-the-swing` | `audio/jan-the-swing.mp3` | `"jan-the-swing.mp3"` |

Example once all four are in place:

```json
{
  "available": [
    "dec-stopping-by-woods.mp3",
    "dec-winter-time.mp3",
    "jan-paul-reveres-ride.mp3",
    "jan-the-swing.mp3"
  ]
}
```

## Rest of the rotation (text is ready; recordings are not)

The poem texts for every month are in `../data.js`. The four December and
January files above stay listed in `manifest.json`. Other poems and stanza
readings play Kokoro clips from `audio/clips.js`. A parent may still read aloud.

| Month | Family Anchor | Little Ears Companion |
|---|---|---|
| September | `sep-the-star.mp3` | `sep-escape-at-bedtime.mp3` |
| October | `oct-sea-fever.mp3` | `oct-where-go-the-boats.mp3` |
| November | `nov-the-village-blacksmith.mp3` | `nov-over-the-river.mp3` |
| February | `feb-hurt-no-living-thing.mp3` | `feb-who-has-seen-the-wind.mp3` |
| March | `mar-hope-is-the-thing-with-feathers.mp3` | `mar-time-to-rise.mp3` |
| April | `apr-o-captain-my-captain.mp3` | `apr-the-lamb.mp3` |
| May | `may-the-arrow-and-the-song.mp3` | `may-my-shadow.mp3` |
| June | `jun-in-flanders-fields.mp3` | `jun-bed-in-summer.mp3` |
| July | `jul-america-the-beautiful.mp3` | `jul-foreign-lands.mp3` |
| August | `aug-if.mp3` | `aug-try-try-again.mp3` |

Recordings read the whole poem (or the excerpt noted in `data.js`). The
Stanza Focus buttons only change what is shown and what `speechSynthesis` reads.
