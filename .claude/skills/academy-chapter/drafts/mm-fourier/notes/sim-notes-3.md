# Simulation notes: chapter H, lesson 3, `mm-fourier-transform`

Files: `work/ch8/src/sims/h3-mm-fourier-transform.js`, `work/ch8/src/anims/h3-mm-fourier-transform.js`, `mm/ch8/missions/mm-fourier-transform.js`.
Working folder: `work/ch8/sim3/` (`num.js` own numbers, `phys.js` the page against them, `touch.js`, `dock.js`, `en.js`, `turn.js`, `anim.js`, `shots.js`).

## What is built
- **״הקלטה״**: three recordings (mass, bridge, oil). The line on the axis of ω is dragged; the curve |F|² is painted only where the line has been. Above, the way of the integral in the plane, whose end is F, with its angle printed. Under the axis the close-up of ±2 rad/s, in which the curve itself is pulled under the line. ״סמנו כאן״ puts a mark: its height in percent of the highest point between the marks, their width, and 2/width in seconds.
- **״נקישות״**: a tap every T. The steady motion on the strip, the swing after a tap beside that of one tap, the lines of the series on the still curve |X|².
- **The reveal**, 6.9 s: the line runs 25 → 0 and paints the curve of the reversed recording on the first; then at ω = 9.0 the two ways grow, mirror images, −43.5° and +43.5°. A tap, a key or any control ends it at that last picture; so do reduced motion and a turn of the screen.
- **The animation**: T = 2, 4, 8 s. Every second tap grows weaker down to nothing; the lines stay, and between every two a new one grows up to the curve, which does not move. (Taps of weights 1 and 1 − s: the lines per tap are X, and s/(2 − s) times X for the new ones.) Then one tap, and the curve in full. Reduced motion: T = 8 s with the full curve.

## Missions, on the numbers as printed
| | passes | near misses that fail |
|---|---|---|
| `long` | 45 pairs of marks: left 15.50 … 15.70, right 16.50 … 16.90 (`calc/missions.js` has 36: at 15.50 the height is 34.6 %, printed 35) | 14.50 and 17.50 (3 %, 19 %); 15.45 on the left; the high peak at its half height, 6.00 and 9.15; two marks on one side; one on each peak |
| `own` | 5 places: 11.90 … 12.10 | 11.80 (−87.1°); 11.30, what is seen in time; 10.60, the top; 10.00 |
| `taps` | 12 of 151 values of T: 4.32 … 4.48, 4.96, 4.98, 5.00 | 4.50 (1.15); 4.30 (1.16); 3.76, strong (1.63) and too often |

Marks at 9.9 … 10.55 on the left with 16.5 … 16.9 on the right would pass by their percent alone, across the valley: they are refused, with a chip of their own (״הסימנים על שתי פסגות״).

## Departures, with reasons
1. **The line of the reveal runs from 25 down to 0**, slowly where the arrow turns fast, then to 9.0, and stays there. The blueprint's place for the mass (5) would hide the picture that the why speaks of. The second recording leaves at the learner's first move.
2. **45 pairs, not 36**: the printed number is the judged one.
3. **Marks are kept for each recording**, and the texts of the missions begin with where to go (״בלשונית… בהקלטה…״).
4. **The sentence** ״בהקלטה ההפוכה המסלול מתחיל בצעדים קטנים שגדלים, ומסתיים בתמונת הראי״ is only spoken, at the end of the reveal: the final `desc` does not have it.
5. **The strip of ״נקישות״ shows the motion after many taps**, not the first four from rest: the printed swing is the steady one. The dashed lines are the swing of one tap.
6. **The turning arrow e^{−iωt}** of the `desc` is seen in the reveal only. In free use the way stands complete at every ω.
7. Under 350 px of canvas the model line has a shorter F, or it broke in three.

## For the recipes
A finger's first 15 px do not reach a page (the browser keeps them), so a pull in the close-up shorter than that does nothing; the buttons − and + are for it. The last pull of `own` therefore starts from 10.8. The indices in `band.drag` (91, 44) are the last drag of each recipe: a step added before them moves them.

## For the kit (not blocking, every lesson with `K.keep`)
A screen turned there and back within about 0.2 s loses the prediction and the state (`turn.js`; `mm-fourier-coefficients` does the same). `acadCanvas` gives the state back only if the width differs from that of the last start by 24 px, and after two quick turns it is the same, as after ״התחילו מחדש״. Proposed: note the turn, `window.addEventListener('resize',function(){_acadTurned=Date.now();});`, and add `||Date.now()-_acadTurned<1500` to the condition on `iw`. Not tried.

## Checks
Hebrew, KaTeX local, kit md5 d3a5ad8a… + `block-h.js` f0c0cc49…. My three files have not changed since the first of these runs; other lessons of the chapter have.

| check | page | result |
|---|---|---|
| `check_missions`, `check_pace` on this lesson | chapter H's build, and the same on chapter G's candidate shell (`repoG/`) | exit 0 on both |
| `check_kit_bidi` | both | 9/9 |
| `check_anims`, `check_sims`, `check_readable canvas math-methods` | chapter H's build | exit 0 |
| `check_dock`, the repaired one | chapter H's build | 3316/3316 (the old one fails here: controls hidden before the answer) |
| `check_bidi mm-fourier`, the repaired one | candidate shell | exit 0. On chapter H's build exit 1, 3 failed: its shell has no spoken names for formulas yet, in all five lessons |
| `check_academy`, the repaired one | chapter H's build, the last | **154/155**: a number glued to its unit, `mm-bandwidth-theorem` |
| `check_security` | chapter H's build, the last (md5 5afa0339…) | 99/99 (98/99 before lesson 4's file changed at 09:40) |
| `check_simkit` | chapter H's build, before that change | **1 of 32 failed**: `mm-bandwidth-theorem` turned and turned back, u 2.5 → 0 |

The two failures in bold are lesson 4's; `check_simkit` was not run again after its file changed.

`check_pace` failed on the first animation (1.52 of the canvas a second: T slid, and the taps ran off the strip). The one above replaced it: 0.04.

Own scripts: `phys.js` 1123 comparisons with an integration of its own (|F|, angle, end of the way, percents, width, swing, places of the lines, at the ends too), none different; the way ends within 0.002 of F. `touch.js`: a finger on the line, the axis and the close-up; a steep swipe scrolls the page over all of them, before the answer too; keys, speech; a turn of the screen in the reveal and in the taps gives the end state; seven openings leave no canvas in memory. `en.js`: with English names a third longer every name stands whole at 390 and 320 px.

**Smoothness** (`perf2.js`, 390 px at 3 dots a pixel; other checks were running, load 13 to 15 on 4 cores): median 16.7 ms between frames everywhere; 95 % 16.8 in most drags, 33 in the reveal, the taps, the slider of T. Script time 0.5 to 1.2 ms of processor a frame. With the processor slowed 4 times (`perf.js`, load 3 to 13) the page's own work is 0.1 to 7.8 ms a frame in the median, 17 to 28 at 95 %; the time between frames there, 17 to 67 ms in the median, was measured on a busy machine and is not to be relied on. The run at 6 times was cut short. No real phone was tried.

Not run: the English edition (nothing is translated yet); pictures at 360 px other than docked.
