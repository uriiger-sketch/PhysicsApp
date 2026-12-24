# Chapter H, simulation 1: `mm-fourier-series`, notes

Files: `work/ch8/src/sims/h1-mm-fourier-series.js`, `work/ch8/src/anims/h1-mm-fourier-series.js`, `mm/ch8/missions/mm-fourier-series.js`.
Work: `work/ch8/sim1/` (`enum.js` my own computation, against `mm/ch8/calc/l1.js`; `own.js` a second one, for the page; `gest.js` finger, keys, gate, reveal, every setting, a turn of the screen, restart, memory; `look.js`, `look2.js`, `anim.js` pictures; `build.sh`, `checks.sh`, `logs/`).

## Compared with an independent computation, on the page
- **״קפיצה״:** all 180 settings of the two sliders, the printed overshoot and the verdict (the passage computed as a moving average, not with sin x/x). No difference.
- **״צלילים״:** all 64 patterns of bars, by the keys: the period and the verdict (from the wave itself, not from a common divisor). No difference.
- **״מיתר״:** 694 plucks: the lowest tone left, the silence, the verdict. No difference.
- `enum.js` against `calc/l1.js`, node only: 63 patterns, 180 overshoots, the fewest tones 16, 8, 6, 4, 4, 3, 3, 2 at 2.5 … 20 %, 298 of 1829 places. No difference.
- **Reveal:** 4 → 20 tones in 4.3 s; end 9.0 %, the bump 5 times as narrow.

## Missions
| | Pass | Held open in the recipe |
|---|---|---|
| `hidden` | 21 patterns of 63 (every bar in use 0.2 or more) | tone 1 on beside 2 and 3; 2 alone; 2 and 4 (T/2); 2, 3, 4 with bar 3 at 0.1 |
| `edge` | 1 of 180: 16 tones, 2.0 % | 20 tones 1.2 % (enough, not the fewest); 15 tones 2.4 %; 8 tones 6.6 %; 8 at a passage of 5 % (2.0 %); 16 at a jump (9.0 %) |
| `fifth` | 298 of 1829 (touch 23, 24, 25, 35, 36, 37; the pluck not at 12, 24, 36, 48) | touch 30 → tone 2; touch 24 with the pluck at 12 → silence; touch 12, outside the stretch |

Near misses of `fifth` that are not in the recipe: touch 22 → tone 3, 26 → tone 7.

Played once as a learner who read only the theory: `hidden` falls at the second or third try (2 alone, 2 and 4, 2 and 3), each wrong one with its period. `edge`: the reveal leaves 20 tones, and at 2.5 % they are already enough; the chip asks for fewer. `fifth`: the first thought is 12 cm, a fifth of the string; the task's stretch excludes it, and the chip says so; the next node is 24.

## Departures from the brief, with reasons
1. **After the reveal the slider stays at 20 tones, not at 4.** The why speaks of the 20; the sum of 4 stays thin behind it.
2. **The string is judged 1.4 s after the pluck,** while it still swings, or at once at ״⏭ לסוף״; the run is 6 s. By then the weak tones are out of the picture, and nobody waits for the string to be still.
3. **The tones fade by e^(−0.15·n·t), t in seconds of the screen,** and all of them in the last 1.5 s, so that the picture ends at rest. The verdict uses the bars, not the fading.
4. **The dashed line at 1/5 and its caption** (״כמה יש מכל צליל. מי שמעל הקו, נשאר״): the verdict's rule stood nowhere on the picture.
5. **The string's reach is a pale band with dots where it stands still:** at 0.5 Hz a moving line alone did not show the nodes.
6. **The model line of ״קפיצה״ is in short pieces** (`bₙ = 4/(nπ) · (sin x)/x`, `x = nπτ/T`): the one formula broke inside a fraction at 320 px. The passage's part comes with the slider τ, after the answer.
7. **״צלילים −/+״ stand first in the DOM and are seen, locked, before the answer:** a hidden slider at the head fails `check_dock`.
8. **Reset reads ״↺ איפוס״,** as in the other lessons.
9. **Animation:** one period in 11 s, once, then it stands: at 5 s a period the tip ran at 0.67 of the canvas a second.

## For the kit (not touched; any simulation of the Academy)
- **A width that changes and returns within about a quarter of a second starts the figure afresh** (seen once here, repeated by `rz3.js`: the prediction is asked again). The page rebuilds with `initSim(…,true)`, but at the old width and dock mode, and `acadCanvas` takes that for ״start again״. A normal turn and a turn back keep everything. Proposed, in the master's `initSim`, after `_simLog(host);if(host)host._simClicks=[];`: `if(host)host._simKeep=!!keep;`. In `acadCanvas`: `var turn=!!(old&&(host._simKeep||Math.abs(iw-old.iw)>=24||old.dock!==dk));`, and `turn` in place of the two conditions that decide `K.kept` and `K.gateWas`.

## Small screens
At 390×844 the picture is whole (446 px high) in every tab. At 360×640 (400 px high) the dock draws ״קפיצה״ at 72 %, its lowest, once both sliders are there: the smallest words are then about 8 px. It is the dock's rule for every figure with two sliders; a shorter model line would not change it.

## Speed and memory
CPU ×4, ms a frame (median, 29th of 30): tones changing 18, 28; the string swinging 19, 33; bars 18, 27. The string at rest is not drawn again. Eight figures opened: none in memory after a collection; no listener on window or document.

## Checks (private copy, `KATEX=local`, page of chapter A and this lesson; as printed, all on the last form of the files)
- `check_missions`: ✅ EVERY MISSION CAN BE FINISHED, BY A SPECTRUM OF VALUES (the same on the whole page of `work/ch8/build.sh`)
- `check_academy`: 150/150 passed
- `check_simkit` (the Academy's courses): ✅ THE SIM KIT KEEPS ITS PROMISES (32 checks)
- `check_sims` (the Academy's lessons): ✅ ALL SIMULATION TESTS PASS
- `check_dock`: ✅ EVERY SIMULATION AND ITS CONTROLS ON ONE PHONE SCREEN
- `check_pace`: ✅ EVERYTHING THAT MOVES CAN BE FOLLOWED
- `check_anims`: ✅ ALL ANIMATION TESTS PASS
- `check_kit_bidi`: ✅ THE KIT'S MATHEMATICS READS LEFT TO RIGHT
- `check_readable all academy`: ✅ EVERY TEXT READABLE, EVERY FORMULA IN ORDER — BOTH THEMES
- `check_bidi academy`: ✅ ALL MATHS READS LEFT TO RIGHT
- `check_security`: 82/82 passed
- `gest.js`: ALL OK (before the last change of the animation, which it does not touch)

Not run: the English edition (not translated yet; the layout was looked at with `dir=ltr`). The sound was not heard by anyone: only its state, its line and its end were checked.
