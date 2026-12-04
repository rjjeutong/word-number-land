# Word and Number Land

A learning game for Robert's son: Reading, Numbers, Tens and Ones, Spelling, Money, Time and
more worlds in one web app. Read `../CLAUDE.md` first for the player, the hard rules and the iPad
checklist. This file only covers what is specific to this game. Planned and
built 2026-11-14, after researching Reading Eggs, Teach Your Monster to Read,
Phonics Hero, DragonBox and Todo Math. We use their kinds of mechanics only,
never their names, characters or art.

## Where he is (Robert, 2026-11-14)

- Reading: reads short words, and Robert thinks he can read sentences. Robert
  said the first plan was too easy. Reading starts at level 5 (sentences).
- Numbers: simple adding. When Robert says "algebra" he means missing-number
  puzzles (2 + ? = 5). Numbers starts at level 1.

## Rules that differ from the shared brief

- Words on screen are allowed, because they are what he is learning.
  Instructions are still given by voice and icons only.
- The voice is a recorded teacher voice for praise and instructions (see Recorded voice) and
  the iPad's built-in speechSynthesis for the rest. Both work offline.
  Robert's own recordings may replace it later.
- No losing. A wrong tap gets a boing and that choice fades out. After two
  wrong taps the right answer wiggles. Nothing on screen ever says "wrong".

## Levels

Reading (`LEVELS.read`):
1. Short words to picture
2. Blends to picture
3. Long vowels to picture
4. Hear a sight word, tap it from look-alikes
5. Sentence to picture (the scenes are generated)
6. Silly or not (laughing face or thumbs up)
7. Missing word
8. Build the sentence (tap the word tiles in order)
9. Two sentences plus a picture question
10. Little stories
11. How do they feel? (he has to infer the feeling, the text never names it; added v0.3.0)
12. Story order: tap three sentences into first, next, last (a build round with sentence tiles)
13. Long stories (about 6 sentences, `LONG`) with written-phrase answers, so a picture cannot give it away. 14 stories with 4 questions each.
14. Riddles: read the clues, tap the written answer (`RIDDLES`; added v0.7.0 with 15-18)
15. Opposites and same-meaning words (`WORDQ`)
16. Which one does not belong: four sentences, three go together (`ODD`)
17. What happens next (`NEXT`)
18. Why: the text never gives the reason, he works it out (`WHY`)

Robert, 2026-11-21: "add more reading games and more difficult". Levels 14-18 have 30 to 49
items each and a goal of 20. `qaRound` builds any text + question + three written answers.

2026-11-14 playtest: levels 1-10 were too easy. He reads sentences and guesses well, and went
through them fast. Robert asked to "overload" reading. Add harder levels on top and more
content to `LONG`, `FEEL` and `ORDER` before anything else.

Numbers (`LEVELS.math`, rebuilt in v0.3.0 because he was lost at the equations):
1. Feed the monster (add pictures, sums to 5)
2. Add with pictures, with the written sum underneath (to 8)
3. Add numbers (to 10)
4. Mystery box (a + ? = c)
5. Take away with your finger (v0.7.0, Robert's idea): for 6 - 4 he sees 6 apples and taps 4
   away himself. The answer tiles are dimmed (`.choices.wait`) until he has taken 4. Then
   tapping the apples that are left counts them. One "watch me" round. `tapTakeRound`
   uses the `setup` hook, which `renderChoice` calls after it draws a round.
6. Take away (no pictures of the answer, and no "watch me" rounds: see Players below)
7. Frog hops forward on the number line (add)
8. Frog hops back (take away)
9. Frog hops both ways
Robert, 2026-11-14: he counts to any number easily, and it's the math itself that is hard.
So there are no counting levels (`countRound` still exists if it's ever wanted).

Teaching ("watch me"): every math round has an `explain()` that returns steps. Each step
runs `fn`, then speaks and waits for the voice to finish (`runSteps`). Apples light up one by
one with a number badge, the mystery box fills apple by apple, and take-away crosses
apples out and then counts what is left. The explanation plays:
- in the first `teach` rounds of a level, whenever he arrives at a level by moving up or
  down. Robert, 2026-11-21: on the adding levels this gave the answer away, so levels 1-4 now
  have `teach: 0`. Only the two levels with a new way of playing keep one demo round (take
  away with your finger, and the frog);
- automatically after his first wrong tap in a round;
- whenever he taps the lightbulb button.
Taught and lightbulb rounds don't change the streak or the miss count. A round where he
tapped wrong first still counts as a miss. `save.mathV = 3` makes the one-time reset of
older saves back to math level 1.

Reading levels are long on purpose (Robert: "we need volume, not so much the difficulty").
Each level has a `goal` of first-try right answers that don't need to be in a row:
15 for levels 1-4, 20 for 5-12, and 30 for 13. A progress bar shows how far through the
level he is. On these levels it takes 3 misses in 4 rounds to drop a level, and he lands 5
right answers short of climbing back. When adding content, add a lot of it.

Spelling (`LEVELS.spell`, added 2026-11-14 v0.2.0, starts at 1):
1. Missing vowel (picture + c_t)
2. Spell short words
3. Spell blends
4. Spell long vowels (letter tiles plus decoy letters)
5. Spell sight words (no picture)

Money (`LEVELS.money`, US coins drawn in CSS, starts at 1):
1. Find the coin
2. Count pennies
3. Nickels plus pennies (the voice counts up 5, 10, 11...)
4. Toy shop with pennies and nickels: tap coins to pay the exact price. If he
   pays too much, the coin bounces back. After two overpays the best coin to
   tap wiggles.
5. Toy shop with all four coins

Time (`LEVELS.time`, SVG clock with a short red hour hand and a long blue
minute hand, starts at 1):
1. Day or night
2. Read the clock (o'clock)
3. Find the clock
4. Half past
5. Quarter past and quarter to

The worlds are listed in the `WORLDS` array (tile icon, colours, cheer lines,
start level). To add a world, add an entry there and in `LEVELS`.

## Moving up and down

- He moves up a level after `need` first-try right answers in a row. That is
  2 for reading level 1, 3 for numbers level 1, and 4 everywhere else.
- He moves down a level, silently, when two of his last three rounds had a
  miss.
- The grown-up gear on the home screen shows his level and lets Robert set it
  with + and -.
- When reading levels 1-3 and 5-10 start, the voice does NOT read the text.
  After 5 seconds the speaker button wiggles and he can tap it to hear the
  text.

## Adding content

All content is in plain arrays near the top of the script: `WORDS1-3`,
`SIGHT`, `ANIMALS`, `THINGS`, `ITEMS`, `SILLY`, `SENSIBLE`, `MISSING`, `BUILD`,
`TWO`, `STORIES`. Use straight ASCII quotes. Wrap any string that contains an
apostrophe in double quotes. Every picture is an emoji, so check that it
renders on iOS.

Save key: `wordnumberland-v1`. Local server port: 8082.

## Livelier games (v0.8.0, 2026-11-21)

Robert asked for "more vibrant interactive educational games" with Higgsfield art. Four things
were added. Each has its own round `kind`, and `renderRound` picks the renderer.

- **Balloons world** (`pop`, kind `pop`, `renderPop`): five balloons float up for ever, so there
  is no hurry. The voice says what to pop (a number, a sight word, the answer to a sum, an opposite).
  A wrong balloon fades. After two wrong ones the right one glows. One balloon picture is tinted
  with `hue-rotate` to make the colours.
- **Frog on the number line** (Numbers levels 7-9, kind `frog`, `renderFrog`): pads 0 to 10. He
  taps the pad where the frog lands, or drags the frog there. The frog then hops one pad at a
  time while the voice counts, so he can see too many or too few. A miss plays `explain()`.
- **Thinking world** (`sort`, kind `sort`, `renderSort`): one thing at a time, drag it into one of
  two baskets or tap the basket. Five things a round. The sets are in `SORTS` (animal or food,
  wear or ride, land or water, hot or cold, flies or not, alive or not, less or more than 10,
  even or odd). To add a level, add a set there and a line in `LEVELS.sort`.
- **Sticker book**: 15 stickers in `STICKERS`, files `art/st-<id>.webp`. He gets one at every
  level-up, at every 25 stars (`STICKER_EVERY`), and one on his first finished round. New ones
  come first, then seconds with a count badge. Each player has their own (`save.stickers`). The
  star count on the home screen is the button that opens the book.

The home screen now has 8 worlds: four across when the iPad is wide, two across when it is tall.

Art for v0.8.0: 7 Higgsfield images, 7 credits (medium quality is now 1 credit each, not 0.5).
To stay cheap, small pictures are generated as one sheet (for example 6 stickers in a 3 by 2
grid on a transparent background) and cut apart with PIL by connected shapes. Two stickers
from the first sheet (a red car with a face, a purple dragon) were left out because they
looked too much like well-known film and game characters, and were replaced.

## More games and levels (v0.9.0, 2026-11-21)

Robert: "add more games and more levels". No new art was made for this.

- Thinking levels 9-11, "what comes next": picture patterns (`patternRound`, templates like
  'AB' or 'AABB') and number patterns that count by 1, 2, 5 or 10 (`numPatternRound`).
- Thinking levels 12-15, memory pairs (kind `match`, `renderMatch`): turn over two cards. A
  pair stays open, anything else turns back. Picture pairs (6 cards), then word and picture,
  sum and answer, and opposites (8 cards). A round only counts as a miss after a lot of wrong
  turns, because looking under cards is how the game is played. These levels need 2 rounds.
- Balloons levels 7-10: pop what comes next, pop the rhyme (`RHYMES`), pop the missing number,
  pop the double.
- Numbers levels 10-14: bigger or smaller to 99 (the elephant wants the bigger number, the ant
  the smaller), doubles, add to 20, take away within 20, add three numbers. These have no
  pictures. Their `explain()` counts on or back in yellow chips (`countChips`).
- Time levels 6-7: five-minute times (3:25), and find the clock for any time.

## Puzzles and Coloring (v0.10.0, 2026-11-21)

Robert: "maybe we should add puzzles and coloring games". Two more worlds, 10 on the home
screen now (five across when wide, three across when tall). No new art was made: these two
worlds show an emoji on their tile (`emo`) and borrow a helper and a background from another
world (`helper`, `bgArt` in `WORLDS`). Proper icons would cost 2 Higgsfield credits. Ask first.

- **Puzzles** (`puzzle`, kind `jig`, `renderJig`): a sticker on top of one of the backgrounds,
  cut into a grid. He drags each piece to its cell. A piece dropped on the wrong cell goes
  back, and after two wrong drops its cell lights up. Levels go 2, 4, 6, 9 pieces with a faint
  guide picture, then 9, 12, 16 without. A new sticker in `STICKERS` is a new puzzle.
- **Coloring** (`color`, kind `color`, `renderColor`): the pictures are SVG drawn in code, in
  `COLOR_PICS`. Each part is `[colour group, shape, label x, label y]` on a 200 by 200 box, and
  group -1 is a plain line. He taps a color, then a part. Level 1 is free coloring with a green
  tick to finish. Then color by number, by reading the color word, by adding and by taking
  away, where each part shows a sum and each swatch shows an answer. To add a picture, add
  an entry to `COLOR_PICS` with 3 or 4 groups and keep the labelled parts big enough for a label.

## Tens and Ones (v0.11.0, 2026-12-04)

The first of the new learning activities Robert asked for on 2026-12-04 (math first, one at a
time, each one described to him and OK'd before it is built). It teaches one thing: a number
like 34 is 3 tens and 4 ones. The other two he was shown, not built yet: Equal groups (early
multiplying) and Shapes.

- Its own world (`tens`, tile emoji, helper and background borrowed from Numbers), not Numbers
  levels 15 and up, because he would not reach those for a long time. 11 worlds on the home
  screen now: six across when wide, three across when tall.
- A blue stick (`rodHTML`) is a ten and an orange block (`cubeHTML`) is a one. The tens digit is
  blue (`.tt`) and the ones digit orange (`.oo`) wherever a number is being built.
- Levels 1-4, build it (kind `tens`, `renderTens`, `makeTenRound`): he sees the number and taps
  sticks and blocks into two boxes. The voice says the running total and a digit under each box
  counts the pieces, so the two digits end up spelling the number. Too much: the piece shakes and
  goes back, and after two the block tray wiggles. Ten blocks turn into one stick ("Ten ones
  make one ten!") and that is not a miss. Level 1 is whole tens with the stick tray only.
- Levels 5-6, read the sticks (`readSticksRound`). Wrong answers come from `tenChoices`: the
  digits swapped (62 for 26), ten more or less, one more or less.
- Level 7, how many tens or ones are in 47 (`placeRound`). Level 8, 30 + 4 (`expandRound`).
- Only levels 1 and 2 have a "watch me" round. `freshKid` gives `tens` one demo round the first
  time, the same way it does for `write`.

## Voice picker (v0.12.0, 2026-12-04)

Robert: "I don't like the default voice... more kids friendly". He chose a picker over recorded
lines, because the game speaks thousands of different lines and recordings could only cover the
fixed ones. The grown-up gear now lists every English voice on the device (`englishVoices`,
joke voices filtered by `VOICE_SKIP`); a tap picks it and plays a sample. "Voice tone" sets the
pitch: Normal 1.1, Bright 1.35, Brightest 1.6. Both are saved for the whole device as
`store.voice` (the voice name, '' means the game picks from `VOICE_PREFS`) and `store.pitch`.
Nicer iPad voices are a free download in Settings, Accessibility, Spoken Content, Voices.
Not known yet: which voice he picked and whether downloaded voices show up in Safari's list.

## Fingers for small numbers (v0.14.0, 2026-12-04)

Robert: "For small number 10 or less use fingers rather than sticks or apples or fruits. Change to
sticks or fruits when it's larger." He OK'd fingers for Numbers levels 1-6 and sticks for 11-14.

- Numbers levels 1-6 no longer show apples. `fingers(n, cls)` / `fingerRow(classes)` draw hands in
  CSS (`.hand`, five slots, `FINGER_UP` says which slots are up for 1 to 5). Every raised finger is
  an `.ap.fg`, so the counting, `gone`, `hid` and `counted` code is the same as for apples. A finger
  that is taken away folds down instead of getting a cross. `hideAp`/`showAp` also hide a hand
  whose fingers are all hidden (the mystery box). `handTaps` sends a tap on the palm to the nearest
  finger, because single fingers are narrow targets.
- Level 1 was "Feed the monster"; it is now "Count the fingers". Lines say fingers, not apples
  ("Tap 4 fingers to put them down"). v0.14.1 (same day, Robert asked): the 51 finger lines are
  recorded in the same voice and style (every number each line can take, e.g. tap-4-fingers-to-put-them-down;
  the prompt spelled the numbers as words, the clip key keeps the digit). 211 clips now. The sums
  themselves ("6 take away 4.", "5!") are still the device voice. `aps()` and the apples are still used by `countRound` only.
- Numbers levels 11-14 (sums to 20) show the ten-stick and blocks from Tens and Ones under the sum
  (`tensPic`, `sumPic`). On the adding levels the lightbulb lights the second number's blocks one
  at a time while the yellow chips count on. Take away within 20 shows only the first number.
- Not tested on the iPad yet: are the fingers easy for him to tap, and does he read a full hand as 5?

## Recorded voice (v0.13.0, 2026-12-04)

Robert did not like any iPad voice. He asked for a voice like a well-known children's presenter;
we do not copy a real person's voice, so he picked an original one from Higgsfield samples
(model `seed_audio`, preset voice "Annie", `speech_rate: -5`, `pitch_rate: 2`, lines written with
exclamation marks to sound jovial). He chose "core lines only": praise, instructions, level-ups.

- 154 clips in `voice/clips/<key>.m4a` (AAC mono 24 kHz, about 1.9 MB in all). The key is the
  sentence in lower case with everything but letters and digits turned into dashes (`clipKey`).
- `say()` splits the text into sentences (`voiceSegments`). A sentence with a clip plays through
  Web Audio (`playClip`); the rest goes to the device voice (`speakPart`). So he hears two voices,
  sometimes in one line. A clip that fails to load falls back to the device voice.
- `python voice/build.py` rewrites the `CLIPS` list in `index.html` and the clip list in `sw.js`.
  Run it after adding or removing a clip, then bump `CACHE_NAME`.
- Gear switch "Recorded voice for praise and instructions" (`store.recorded`, default on).
- v0.13.1, same day: Robert said she could be more jovial and picked the middle of three samples.
  Re-recorded on model `seed_audio_1_5` with the same preset voice and `voice_style`: "Very cheerful,
  playful preschool teacher. Big smile in the voice, sing-song and bouncy, excited and warm,
  celebrating a small child." (0.56 credits per 100 characters). 160 clips now. Four kept the
  first recording because the new take was doubtful: you-got-it, is-it-silly,
  write-the-sentence-on-your-own, ten-ones-make-one-ten. Still no clip: ha-ha, pick-a-color,
  and the numbers. The list of eight missing lines below is from v0.13.0.
- Not recorded: the numbers 0 to 100 (the service ran the numbers together or refused the
  job, so numbers stay on the device voice) and 8 lines whose recording came out wrong:
  ha-ha, twelve-pieces, sixteen-pieces, count-by-fives-around-the-clock, make-the-sentence,
  pick-a-color, tap-the-sticks-to-make-the-number, then-pick-that-number.
- v0.14.2 (2026-12-04, Robert asked): the numbers 0 to 100 are recorded too (`voice/clips/0.m4a` to
  `100.m4a`, 312 clips in all), on `seed_audio_1_5` with one number per line ("Forty-one!
Forty-two!").
  The service silently drops a number from a list now and then (15, 19, 64, 66, 67 the first time),
  so check every group against the list and re-record the missing ones alone or in pairs. A number
  spoken alone ("4", "5!") now plays the clip; a sum ("6 take away 4.") is still the device voice.
  Same version: the grown-ups panel was taller than the iPad screen with no way out (the Back
  button was at the bottom, off screen). Added `#btnCloseX`, a fixed X at the top right, a tap on
  the dark backdrop closes it, and the panel scrolls by touch (`touch-action: pan-y`).
- To record more: batch about 12 sentences per job (0.7 credits per 100 characters), cut them
  apart by word timing with faster-whisper, and listen back to each clip before adding it.
  Ask Robert before spending credits.

## Players (v0.6.0, 2026-11-21)

Robert asked for other kids to play without taking over his son's place. The save is now
`store`: `{ v: 2, cur, sound, rate, kids: [...] }`. Each kid has `face` (an animal emoji from
`FACES`), an optional `name`, `stars`, `w` (the per-world levels) and `mathV`. `save` always
points at `store.kids[store.cur]`, so the game code still reads `save.w` and `save.stars`.
Sound and voice speed are shared. An older one-player save becomes player 1 on load.

- The game still opens straight into the last player. With two or more players, their faces
  sit next to the star count on the home screen and a tap switches. With one player nothing shows.
- Players are added, named, given a face and removed in the grown-up gear (up to `MAX_KIDS`, 5).
  Names stay in localStorage on the device. Never put a child's name in the code.
- Player 1 starts at each world's `start` level. Added players start at level 1 everywhere, and
  Robert can place them with + and -. "Hold to reset" resets only the player who is playing.
- The home tiles show one progress bar (level out of levels) and one star. A star per level
  ran off the tile once Reading had 13 levels.

Take away (math level 6, `takeRound`) has `teach: 0` and draws every apple whole, because the faded
apples gave the answer away (Robert, 2026-11-21: "he never really thinks"). The crossing-out
only happens in `explain()` after a wrong tap or the lightbulb, and in `onRight`.

## Art (v0.4.0, 2026-11-14)

The pictures in `art/` are Higgsfield images that Robert approved after seeing samples. He said
"don't burn all my credit", so ask before making more. Model: `gpt_image_2_6`, medium
quality, transparent background for icons and helpers, 0.5 credits each. All 17 cost 8.5
credits. Prompt style: "Soft glossy 3D cartoon style like a modern kids' mobile game,
bright cheerful colors, gentle soft shading, thick rounded shapes".
Convert with PIL to WebP: icons and helpers at 420px (q85), backgrounds at 1400px (q78).
The whole set is about 550 KB.

- `icon-<world>.webp`: the home buttons. `icon-write` is ready for the Writing world.
- `helper-<world>.webp`: the corner helper in each world. The monster (math) chomps; the
  others hop on a right answer and show up big at a level-up. Reading is the owl, Spelling the
  turtle, Money the piggy, Time the clock.
- `bg-<world>.webp` and `bg-home.webp`: backgrounds with an empty middle for the cards.
- `sw.js` precaches every art file. Add any new picture to `ASSETS` there.

## Writing (v0.5.0, 2026-11-14)

Robert asked to "teach him how to write. draw letters and words and sentences". The `write`
world draws handwriting paper on a canvas (`renderTrace`): a blue top line, a dashed middle line
and a red base line. Letters are hand-made stroke paths in `LOWER_G` and `UPPER_G`, plain print
with the strokes in teaching order. A pulsing green dot (with an arrow on guided levels) shows
where to start and which way to go. His finger has to stay within about 0.2 of the letter
height of the path, and lifting his finger keeps his progress. Each stroke fills in with crayon
colour; dots (i, j, the full stop) are taps. A finished letter bursts and the voice says its name.
The first round of levels 1-3 runs `r.demo` ("Watch me first"), where the crayon writes the
first letter by itself.

Levels: 1 little letters, 2 big letters, 3 short words, 4 letters with only a faint guide,
5 words with a faint guide, 6 sentences, 7 sentences with a faint guide. These levels use `goal`
like reading. A tracing round can't be failed, so he never drops a level here.
Helper: the crayon. Background: an art room. These 2 pictures cost 1 credit.
To add a letter shape or punctuation, add strokes to the glyph tables. `__wnl.glyphOf(ch)` is
the test hook for drawing and checking them.
