# Chapter H, simulation 2: `mm-fourier-coefficients`, notes

## State at the pause (24 December 2026)
**Done:** the simulation, the animation, the three recipes; all three files are whole. The repository's checks named below pass on this form, with the repaired check_dock, check_bidi and check_academy.
**Left:**
1. The English edition: not built, not checked.
2. On the chapter's whole page only check_dock was run, and the lesson opened; the other checks ran on a page of this lesson and lesson 5.
3. Smoothness on a real phone, and a fair comparison with the other figures (see Smoothness).
4. For the panel to decide: departures 1 (85 % instead of 35 %), 2 (when the other wave comes) and 7 (12 s).

**Faults open:** none known in this lesson. It needs the page's rule `.sk-model[hidden]{display:none;}` (in the 28.67 candidate, not in 28.66): without it an empty model box should show before the answer.

Files: `work/ch8/src/sims/h2-mm-fourier-coefficients.js`, `work/ch8/src/anims/h2-mm-fourier-coefficients.js`, `mm/ch8/missions/mm-fourier-coefficients.js`.
Scripts and pictures: `work/ch8/sim2/` (`ref.js` my own numbers, node only; `ref2.js` the page against them, 7 openings, reduced motion; `gest.js` hand, keys, turn, restart, tabs; `shots.js`, `pages.js`, `anim.js`; `checks.sh`).

## What it computes
- The box is 720 numbers. A reading is `2⟨f cos(nωt+φ)⟩`, summed over them; ״הוציאו״ subtracts that much of the tone from them; ״נשאר״ is their `⟨f²⟩` against the first one (0.76). The arrow of a tone is printed (״החץ 1.00, 310°״) only when nothing is left of that tone, and it is then the sum of what the learner took out.
- My control: arrows and closed forms. On the page 2364 numbers (the box, 432 readings, 20 delays, 576 shapes): none different. They are also those of `calc/missions.js 2`, except the place of 2 below.

## Missions
| | Pass | Held open in the recipe |
|---|---|---|
| `empty` | one direction for each tone: 49 triples of 46,656 (5° steps, both ends of a direction counted once); one step beside each, 0.8 % | every tone once at 0°, 64.9 %; tones 1 and 3 only, 10.5 %; each 15° beside, 6.7 % |
| `late` | 85 %, one of 20 places | 35 % (2 and 4 fit, 5 opposed); 10 % (4 alone); 80 % (none, 36° off at the least); 65 % (5 alone) |
| `low` | 30 settings of 576 | (180°, 0°) 2.00 downwards; (90°, 90°) and (120°, 240°) 1.80; (45°, 180°) 1.51; the right shape before the button |

Played as a learner who has read the theory only. `empty`: tone after tone at 0°, because the first tab says nothing about a direction: 64.9 %, refused with the question. `late`: the slider pulled up from 0 until tone 2 fits: 35 %, refused. `low`: tone 2 turned over first, the peak goes down to 2.00.

## Departures from the brief, with reasons
1. **`late` is 85 %, not 35 %.** From 0, or from the reveal's 25 %, the first place where tone 2 fits is 35 %: with the brief's number the natural first try is right, and the learner is told in the why about a choice that was never met. With 85 % the first try is the trap, and 85 % is found by tone 5. Text, hint, why and chips stand word for word. To go back: `LATE=35` in the simulation, and in the recipe 85 for 35 and `180,0,90`, `0,0,180` … exchanged.
2. **When the other wave comes.** The brief does not say. The reveal's end state (tones 1, 2, 3) stands until the slider is moved for the first time, or until the tab is opened again (then at 0 %). A line over the wave says ״גל אחר: צלילים 2, 4 ו־5״, and it is spoken.
3. **Two periods of the wave, not one,** in ״איחור״: a recording that starts at 95 % needs its whole period on the picture. The bracket is that period.
4. **Under each plane its number:** the angle, and with the other wave ״הפרש 108°״, the number that is judged (20° at most).
5. **The model line of ״קופסה״** is ״הצל: 2⟨f cos(3ωt + φ)⟩״ and under it ״= −0.34״. ״A₃ =״ is true in one direction only: A₃ is the length, and the reading changes with φ. In ״צורה״: `⟨f²⟩ = ½(1² + 0.5² + 0.5²)`, `= 0.75`.
6. **What was taken out is drawn** as thin arrows, tip to tail, in the plane of its tone; the dots of that tone begin again, since the wave has changed.
7. **The animation lasts 12 s, not 8:** in 8 s ״הממוצע: 0״ stood for half a second. In the second half of the period the tone is seen to turn over (times −1). Two lobes of tone 3 stay, a third.

## For the page and the merge
- The empty model box before the answer goes with `.sk-model[hidden]{display:none;}` (`work/release67/base.py`); this lesson needs it.
- The mission's third why gets its number from the learner's own peak; one that was solved on an earlier visit shows 1.25.
- While the arrows of the reveal turn, `_probe()` gives only `{rev, shut, W, H}`; a recipe waits for `stage==='free'`.
- At 320 px the six tone buttons are 40 px wide and 44 high (six in one row, H3-18).

## For the English edition
Names that stand in little room: ״צליל 3״, ״זווית 270°״, ״הפרש 144°״ under a plane 90 px wide (320 px); ״כיוון״, ״הצל״, ״החץ״, ״נשאר״ beside their values. ״ההקלטה הראשונה, באיחור 35%״ falls back to ״באיחור 35%״. The planes and the readouts change sides with the page; time does not.

## Smoothness (`sim2/perf.js`, 390 px, DPR 3, real touches; no graphics card, load about 7 on this machine)
| | Processor ×1: between frames, median / 95 % | ×4: between frames | ×4: the page's own work in a frame |
|---|---|---|---|
| the reveal | 16.7 / 16.8 ms | 33 / 50 | 0.8 / 6.4 |
| the delay slider | 16.7 / 16.7 | 33 / 67 | 3.5 / 10.2 |
| the box, a finger | 16.7 / 16.7 | 17 / 50 | 0.1 / 9.5 |
| the shape, a finger | 16.7 / 16.7 | 17 / 33 | 0.1 / 5.3 |

- Full rate at the processor's own speed. Slowed 4 times, about 30 frames a second in the reveal and with the slider; an earlier run of the same script, on the same file, gave 50 ms there, so the ×4 numbers move with the machine.
- The page's own work is the small part of a slow frame; the rest is probably the painting of the picture without a graphics card. Not proved: the run at DPR 1 was stopped by the pause.
- The animation at ×4: 0.1 ms a picture, 95 % under 2.8.
- `cmp.js` (the same redraw in other lessons' figures) is not to be relied on: it gave 4 to 8 ms between frames for two of them, which a 60 Hz screen cannot. Its repair was not run.

## Checks (private copy, `KATEX=local`; all on the last form of the files; the pages are built on the 28.67 candidate, `work/ch7/cand`)
- Page of this lesson and lesson 5: check_missions (this lesson), check_pace (this lesson), check_readable (`canvas math-methods`), check_bidi (`mm-fourier`), check_academy 150/150, check_simkit 32, check_kit_bidi, check_anims, check_sims, check_security 99/99: pass.
- check_dock, on the chapter's whole page: 3330/3330 passed. On the page of two lessons it stops with an error in its second part, apparently because `mm-matrices`, which it opens by name, is not there. Lesson 5's failure of the old check is gone.
- My own: `gest.js` 44/44 at 390 px, 39/39 at 1280. `ref2.js`: 2364 numbers, 0 different; opened 7 times, 1 canvas and 1 panel stay, no listener on the window; reduced motion gives the end state at once.
