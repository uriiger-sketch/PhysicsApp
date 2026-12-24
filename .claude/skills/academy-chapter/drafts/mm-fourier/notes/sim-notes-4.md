# Simulation 4, `mm-bandwidth-theorem`: programmer's notes

> **Paused on 24 December, about 10:25 UTC, at the coordinator's word: the current version is released first.** The files are whole; no program of mine runs.
> **Done:** the simulation (last edit 09:40), the animation, three recipes, these notes; pictures at 320, 360, 390, 700, 1280 px, dark and light; every setting read off the page; gestures; smoothness. (The last edit, the spectrum kept as a picture, came after the reading of the settings and the gestures; after it I looked at 390 px and measured the smoothness.)
> **Checks on the last file** (page `work/ch8/sim4/i/`, built on the repository's page of 09:42; tests of `work/ch7/cand/tests`; logs in `work/ch8/sim4/logs2/`): check_missions, check_pace (this lesson), check_readable (this lesson), check_bidi (`mm-fourier`), check_dock, check_sims, check_anims, check_kit_bidi pass; check_academy 154/155.
> **Left:**
> 1. **"2s", open, in the lesson's text and not in the simulation:** `mm/ch8/80-mm-fourier.js`, line 263 (`enrich`, ״באיבר האמצעי״), is what check_academy stops at. Proposed: `{2s\\int tff'dt}` → `{s\\int 2tff'dt}`; the same integral, and it cannot be read as two seconds, as "2 s" would. Tried on the check's own rule: it passes. I did not touch the lesson.
> 2. **The turn of the screen, mended, not yet confirmed by check_simkit:** after the answer and a change of the flash, the probe's clock of the reveal came back as 0 and not 2.5; the picture itself was right. It now starts at the end. My own `gest.js` turns the screen in seven states and keeps each. check_simkit has to be run to its end (stopped in the middle).
> 3. **check_security:** 81/82 on an earlier build, because a map's name was written `id:'tf '`; now it is a variable. To be run again.
> 4. After any later edit of the kit: build again, check_missions and check_simkit.
> 5. `work/ch8/build.sh` prints an AssertionError from `work/ch7/kit/fb/patch.py` on the page v28.67, which already holds that patch, and ends with an error code; the page is written and is right. Its last step can go.

Files: `work/ch8/src/sims/h4-mm-bandwidth-theorem.js`, `work/ch8/src/anims/h4-mm-bandwidth-theorem.js`, `mm/ch8/missions/mm-bandwidth-theorem.js`. Work: `work/ch8/sim4/` (`own.js`, `nums.js`, `look.js`, `later.js`, `gest.js`, `anim.js`, `leak.js`, `chips.js`, `checks.sh`).
Control ids `mm-bw-`: sliders `t` (flash), `b` (bounces), `w` (window), each with `-dn`, `-up`; the button `go`; tabs `btn-sk-mm-bw-a` (הבזק), `-b` (מפה). Recipes' constants begin with `BW`.

## What it computes
Tab 1: G = 180 − 40n fs²; out √(t₀² + (G/2t₀)²); Δω = 1/(2t₀). While the flash crosses the slab G grows with the part already crossed, and falls across the mirrors in the same way. The packet is the envelope of the field, exp(−t²/4Δt²), up to 2.9 widths, its tails fading; its height goes as √(t₀/Δt), so its energy stays. Colour: full red and full blue from two widths on, at s = 3.
Tab 2: the map is summed from the recording (one table of 110 × 64 for a window, kept; computed once a change). Tones and clicks are summed apart, each brought to the same greatest brightness, then added as amplitudes.

## Numbers
`own.js` adds each flash up from its colours and takes the width from the sum: all 455 settings agree with the formula to 1e-7, and the local frequency to 2.4e-5 rad/fs. The map by a plain sum of cosines gives the widths 9.500 ms and 52.63 rad/s at a window of 9.5 ms. `calc/missions.js 4` agrees.
`nums.js` reads the page at every setting: 455 flashes (width, Δω, product) and 37 windows (both distances). None differs; every printed product is that of the printed parts; none is below 0.50; what the page would accept is exactly the table below.

| Mission | Passes | Near misses, all in the recipes |
|---|---|---|
| `shortest` | 9.0, 9.5, 10.0 fs (13.5, 13.4, 13.5): 3 of 35, 5.9 % | 8.5 and 10.5 (13.6); 20 as it stands (20.5); 3 (30.1); a good flash that was not sent |
| `mirrors` | 4 or 5 bounces with 3.0 to 4.5 fs: 8 of 455, 8.8 % of the flash's travel | 9.5 with 4 (9.6); 5 with 4 (5.4); 4 with 3 and with 6 (8.5) |
| `window` | 9.0, 9.5, 10.0 ms: 3 of 37, 5.6 % | 8.5 (5.9, 4.8); 10.5 (4.8, 5.9); 3; 20 |

## Departures, with reasons
| | What | Why |
|---|---|---|
| 1 | Mission 2's why: ״והמכפלה יורדת **לכיוון ½**״, not ״קרוב ל־½״ | the mission is also done with 3.0 fs, and there the product is 0.75 |
| 2 | The same why: ״Δω לא **השתנתה**״ | the edited lesson makes Δω feminine (quiz: ״קטנה פי 3 · גדלה פי 3״). If the blueprint's ״השתנה״ is wanted, it is one word |
| 3 | The product is that of the two printed numbers, and Δω gets a fourth decimal (rarely a fifth) where three do not lead to it: 30.1 × 0.1667 = 5.02 | ״printed parts lead to the printed result״. It may differ by 0.01 from the exact one: 9.6 × 0.053 = 0.51 (exact 0.505) |
| 4 | The chip ״החזירו את המראות ל־0״ is not there | it cannot come up: the mirrors show only when mission 1 is solved, and it stays solved |
| 5 | Out of the prediction, the two lanes give way to one lane and the spectrum at the learner's first change or ״שלחו״ | until then the end state stands, as the why speaks of it |
| 6 | The last flash stays as a dashed outline with its numbers, ״הקודם: 5.0 → 18.7 fs״ | mission 1 is a comparison |
| 7 | ״קודם משימה 1״ is written in the list, under the second mission, by this file | the kit has no such chip |
| 8 | Before the answer the model line reads `Δt·Δω ≥ ½` | the theorem itself, no number of the question |

## Played as a learner who read only the theory
Mission 1: the short flash of the theory first (3 or 5 fs), then a long one, then the middle; each try is answered with its number. 10.0 is accepted, with ״כמעט הקצר ביותר״. Mission 2: 9.5 is still set; raising the mirrors to 4 gives ״המראות מסודרות, אבל אין כאן די צבעים״. More mirrors: ״עכשיו הכחול מקדים״. No chip of this tab is red. Mission 3: the tab opens with no verdict; a first move to 20 ms shows the other pair melt. No try that is right in thought was refused, none that is wrong accepted.

## Gestures (`gest.js`, `later.js`)
A steep swipe on the picture scrolls the page. The held + of the window is judged after it is let go. A turn of the screen before the answer, in the middle of the reveal, in mid-flight, on the map: the state or the end of the run stands there. A tab left in mid-flight: the flash has arrived and is judged. A slider moved in mid-flight: the flash goes back, nothing is judged. A later visit: no mirrors in the question's picture, the mirrors' slider after the answer. Reduced motion: at once.
Seven openings, some left in mid-flight: no canvas stays in memory, no listener on the window (`leak.js`). Every sentence of the status line at full size at 320 and 360 px (`chips.js`).
The button's caption follows the run from the draw (`go.update()`), as in lesson 5: when a flight ends by itself nothing else calls it.

## Smoothness (`slow.js`, processor ×4 slower, load 7 on 4 cores, no graphics processor)
Milliseconds between frames, median and 29th of 30. DPR 2: a flash flies 17, 17; with ten bounces 17, 33; the reveal 17, 50. DPR 1: 17 throughout. DPR 3: 33 to 50, up to 67; there it is the painting of the pixels by the processor, the script itself took about 1.8 ms a frame at full speed (`prof.js`). A window dragged, a new map at every step: 55 (DPR 2), 70 (DPR 3). At rest nothing is drawn again.
The spectrum is a picture made once for each flash; before that a flight took 33, 83 at DPR 2.

Heights: canvas 372 px on a phone, 430 on a wide screen; at 360 × 640 picture and all controls with the mirrors fit on one screen.

## The animation
Five waves, nine over the same band, nine over twice the band; 9 s; the end and reduced motion: the first sum over the last. With twice the band the nine waves lie as far apart as the five did, so their copies come back to where they were: true, and the caption does not speak of them.
Widths from the waves drawn, half height at 18.7 px (five), 19.9 (nine), 10.0 (nine, twice the band).

The checks: see the top of this page. Not run: the English edition.
