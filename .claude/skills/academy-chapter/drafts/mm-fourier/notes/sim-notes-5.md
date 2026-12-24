# Simulation 5, `mm-dirac-delta`: notes

Files: `work/ch8/src/sims/h5-mm-dirac-delta.js`, `work/ch8/src/anims/h5-mm-dirac-delta.js`, `mm/ch8/missions/mm-dirac-delta.js`.
Scripts and pictures: `work/ch8/sim5/` (`b.sh` builds the page of this lesson alone, `checks.sh` runs the repository's checks, `enum.js` the independent numbers, `s1.js`, `s2.js` a walk through both tabs, `s3.js` the animation, `s4.js` numbers, hand, keys, a turn, `s5.js` every text at 320 px, `leak.js`, `cost.js`, `shots/`).

## Choices the blueprint leaves open
- **When a run is judged:** half a period of the slow mass (1.3 s on the screen) after the push is over or after the last kick, so that the eye sees what the mass does before the number says it. ״לסוף״ cuts the run and judges at once; so does a change of tab. The printed numbers (percent, model line) come at the same moment, never before a run: a slider that is only moved shows ״–״.
- **The arrows of the kicks stand from the start, pale;** they turn while the hand moves a kick, and each lights up when its kick comes. The sum is drawn, and printed, only by the run. In tab ״דחיפה״ the chain comes by the run alone; before it a dashed arrow shows how long the arrow of one kick is.
- **The second mass** has the same 0.25 kg, so one kick gives it 1.43 cm, 14 times less. It is drawn 14 times larger, and one kick is then the same length for both. Under each mass stands its own ״20 cm״ or ״1.43 cm״; the dashed marks are the ends of the swing after one kick.
- **The status line** says ״הזמן מואט פי 4, והתנודה של המהירה מוגדלת פי 14״ until a verdict takes its place, and follows the 🐢 buttons (פי 2, or nothing at 1×).
- **The end of a run:** two periods after the force, and on to the next turning point of the slow mass: a picture that stops never shows a swinging mass in the middle, as if at rest. A dashed outline stands at both ends of the swing.
- **The last run stays as a shade** in the trace when a kick or the slider is moved: from it one sees where the mass came back through its place.
- **The third kick** comes with mission 2, pale, at 600 ms, beside the result that was just found; it takes part from the next touch or run. The second and the third do not pass each other (10 ms apart at least). The two buttons are named after the chosen kick: ״מכה 2 −״, ״מכה 3 +״.
- Force on the strip: the area is to scale. A push shorter than 45 ms would be taller than the strip and is cut near its top; the line above gives it in full, ״100 N · 5 ms = 0.50 N·s״ (the printed parts give 0.50 for every τ).
- Colours: amber pushes (block, kicks, their arrows), cyan and white answer (mass, trace, sum). Violet only the handles.
- The tab ״מכות״ is locked, with the usual sentence, until the prediction is answered: it shows arrows.

## Departures
- The kicks stand as arrows **upwards** from the axis, as the delta is drawn in the theory (P3's picture had them downwards); the handle is above the tip.
- Two F–t graphs side by side in the prediction, on the same scales (a kick of 12 px, a push of its area), so that the two areas can be compared by eye. On the strip itself the one-period push is 5 px high.
- The fast mass's chain at 100 ms and more is a small curl (at 200 ms 4.5 turns, 5 px across): the scale is one for all settings. A thin line there.
- The animation prints the field beside the flux: ״שדה בקליפה k/r²״, ״שטף 4πk״. The theory above it speaks of the field r̂/r² and of 4π, without k, and a k alone would come from nowhere.

## Settings that pass
- `two`: 40 … 51 ms, 12 places of 196 (11 of the 195 steps, 5.6 %). Not: 39 ms (99.4 and 14.7), 52 ms (98.9 and 13.1).
- `stop`: 300, 310, 320 ms of 70 places (14, 4, 6 %); 7 px a side on a phone of 390 px. Not: 290 (24), 330 (16).
- `three`: 7 of 2415: (200, 410) 9 %, (200, 420) 10, (210, 410) 9, (210, 420) 1, (210, 430) 11, (220, 420) 10, (220, 430) 11. Not: (200, 400) 17, (220, 440) 18.
- Played by a script (`s7.js`) in the order a learner who has read only the theory might try; no person has played it. `two`: 5 ms (98.0 % left to the fast one), 200 (84.1 % to the slow one), 45 passes. `stop`: 150 as it opens (146 %), 630, ״in the same rhythm״ (200 %), then 310, where the shade of the last run crosses its place (4 %). `three`: (310, 620) gives 100 %, the third kick alone; (210, 420), where the pale arrows close a triangle, gives 1 %. A run with the third kick left where it appears, (310, 600), gives 99 %.

## Numbers
`enum.js` (RK4 step by step, and a turn of (x, v) for the kicks) against the closed forms: 1.4e-11 and 1.3e-15 at worst; it gives the numbers of `calc/l5.js` and `calc/missions.js 5`. `s4.js` compares the figure itself with an integration of its own: every τ from 5 to 200 ms, every second kick from 10 to 700 ms except 300, 310 and 320 (they would solve the mission in the middle of the loop: 310 is run in its second part, 300 and 320 only in `enum.js`), places during the runs, the model line digit by digit. 765 and 27 comparisons, none off.

## Checks, on the last build (md5 dd42b81d…, this lesson alone in the page, `KATEX=local`)
- Pass: `check_missions` (this lesson), `check_pace academy`, `check_readable all academy`, `check_bidi academy`, `check_anims`, `check_sims`, `check_simkit` (32), `check_kit_bidi`, `check_security` (82/82), `check_academy` (150/150).
- **Fails: `check_dock`, 1 of 2548**, ״mm-dirac-delta @390x844: under the canvas״. The same line as `mm-diagonalization` in chapter G, for the same reason, measured here (`dockchk.js`): the test takes the first control in the page, shown or not, and the slider is hidden until the prediction is answered, so it stands at 0. Once shown it is at 690, under the canvas, which ends at 588. The change proposed for the test is in `mm/ch7/sim-notes-5.md`. Until it is made, the check stays red for this lesson.
- Not run: the English edition (there is no translation yet), the checks on the page of the whole chapter (`build.sh` builds it; only the pace was tried there), a real phone.
- Seven times opened and left: one canvas and one animation remain. No text lost or cut at 320 and 360 px, nor at 320 and 1280 px left to right.
- **Smoothness is not established.** The machine was at a load of 24 to 27 on 4 cores: 65 to 100 ms a frame in a run at DPR 3, beside 59 ms for the same page at rest. The script takes 8 to 12 ms of it. To be measured again on a quiet machine. (`cmp.js`, meant to compare the five figures, measured mine standing still: do not use it.)

## For the kit, the page, the lesson (nothing changed by me)
- **`check_dock.js`:** as above.
- **Page, `simSpeed`:** when a lesson is opened and its simulation's tab is set in the same instant (`openLesson(…);setTab('sim')`, up to 1 ms apart), the clock runs at 1× while the ¼× button is lit, and this lesson's status line says ״מואט פי 4״. Released lessons do the same (`mm-harmonic-oscillator`, `mm-diagonalization`; `pace2.js`). From 20 ms on, and with a real tap, the pace is right (`pace3.js`), so no learner meets it; a test that opens lessons this way measures the wrong pace. `render()` calls `_clkReset()`; why the pace set afterwards does not hold I did not trace, so I propose no change, only a pause of 20 ms or more in tests.
- **Text, for the editor:** the brief gives the flux of the animation as 4πk, the theory gives 4π for r̂/r². The animation prints k/r² beside 4πk so that the two agree.
