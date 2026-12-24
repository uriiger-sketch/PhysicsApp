# The figure kit, chapter H additions: binding for the simulations and animations of chapter H

One new part, the sound: `work/ch8/kit/block-h.js`, one block for the end of the kit. The time-frequency map, the chain of arrows and the close-up strip are figures of the parts that exist; below is how, each tried.
All four run in `work/ch8/kit/demo/h.js` (pictures in `work/ch8/kit/shots/`): copy from there.

| Lesson | What | With |
|---|---|---|
| 1 | ״השמיעו״ | `acadTone` (§1) |
| 1 (animation), 5 | arrows tip to tail | `acadArrow` (§3) |
| 3 | ״מקרוב״ | `acadFrameRect`, `acadCurve`, `simDrag` with `pad` (§4) |
| 4 | the map | `acadMap`, `acadOnce` (§2) |

## 1. `acadTone(K, id, o)` → `T`

```js
ACAD_CTRL[…]: btn('mm-fs-play','השמיעו','btn-secondary')
var T=acadTone(K,'mm-fs-play',{run:'השמיעו',on:'מתנגן',tones:function(){return b;},      // b = [b₁ … b₆]
  none:function(){acadNote(K,kit,'כל העמודים ב־0, ואין גל להשמיע');}});
// in draw, after the curve:
if(T.at!=null){var x=P.x0+(P.x1-P.x0)*T.at;line(c,[[x,P.y0],[x,P.y1]],C.PROBE,2);}
```
The kit binds the button; do not bind it again with `acadBtn`. A press plays `Σ bₙ sin nωt` once: 330 Hz, 1.2 s, 60 ms soft at each end. The button reads `on` meanwhile and keeps its width.

| | |
|---|---|
| `tones()` | the numbers as they are at the press. A bar moved while it sounds is heard at the next press |
| `run`, `on` | the two captions, whole literals. `run` is the caption that `btn` was given |
| `none()` | every tone is 0: nothing plays, and the button must say why |
| `gate` | `acadGate`'s `G`, if the button waits for a prediction. `hz` (330), `s` (1.2): leave them |
| `T.on` | it sounds: for `_probe()` |
| `T.at` | 0 … 1 for the line; `null` at rest, **and always with reduced motion**, where the word is all. The figure is redrawn by itself while the line runs, and not after |
| `T.stop()` | on ״איפוס״ and on a change of tab: a tab is not a new figure, and the kit cannot know |

- **Stops by itself** when the figure is left, restarted or turned, and when another figure's button is pressed. A press while it sounds starts from the beginning (two presses within 0.35 s are one, as for a run button).
- **The line is a clock, not the wave's own motion:** two periods stand on the picture and 396 are heard. Do not write that the line shows where the sound is.
- **How loud:** 0.12 at the highest point of every wave, so a wave of small bars is as loud as one of large ones. No text may say that a higher bar sounds louder. The six tones are heard as 330 to 1980 Hz.
- **It never depends on the sound.** The clock is the page's: with no audio, a refused context or a silent phone, the button, the line, `T.on` and `T.at` are the same.

**A recipe of `check_missions`** never needs the button, since no task does. If one presses it: `['click','mm-fs-play'],['until',PR+'.tone',1]`, with `tone:T.on` in `_probe()`. That press comes from a script, and a browser keeps the context asleep for it: the state goes on, silently. The test's browser is muted anyway.

**A screen reader** hears the button's name, which is its caption: ״השמיעו״, and ״מתנגן״ while it sounds. The kit says nothing else, so as not to talk over the sound; do not add a `kit.say`. The page itself speaks the model line 1.5 s after it last changed, and that can fall into the sound: in this tab the model line is a formula without numbers, so it does not change while bars move. Leave it so.

## 2. A map of time and frequency (lesson 4)

`acadMap` draws it. Three things it does not do by itself:

1. **The window goes into `id`**, `id:'tf '+s`: the map keeps one picture for each `id`, and with a fixed one the old picture stays when the slider moves. The table under it is kept the same way, `acadOnce(K,'table '+s,…)`.
2. **Its two axes have equal scales.** Hand the frequency over in units of the time axis that fill the box, and name the ticks yourself:
   ```js
   var U=MS*box.h/box.w,Y=function(f){return ((f-F0)/HZ+0.5)*U;};                          // MS = 250 ms across, HZ = 200 Hz up, F0 = 522.5
   acadMap(K,box,f,{id:'tf '+s,x:[0,MS],y:[0,U],z:[0,1.05],xname:'ms',xticks:…,yticks:[{v:Y(500),t:'500 Hz'},{v:Y(545),t:'545 Hz'}]})
   ```
   `f(t, y)` gets `y` in those units: `y/U` is the place in the table. The ellipse of one σ: `P.s*s` wide, `P.s*U/HZ*1000/(4π·s)` high (half axes, in px, for the σ of `|·|²` in time and in frequency).
3. **The table of 110 × 64 turns by recurrence**, not by a cosine for every sample: 18 to 69 ms a window at CPU × 4 on a loaded machine, against 51 to 271 with cosines. The code is in `demo/h.js`, `table`. Between its cells take the mean of the four neighbours; without it the map is squares.

## 3. A chain of arrows

Each arrow starts where the last ended; `acadArrow` does the rest. What P3 and I learned:
- **The sum steps aside when the chain is straight.** Drawn over it, the sum hides it, and that is the case the lesson speaks of. Measure how far the chain stands off its sum (`bulge`, px, with its side); under 10 px
  move the sum by the rest to the other side. It comes and goes smoothly, as long as the chain bends to one side (α from 0 up: the straight chain counts as that side, `bulge>1e-9?-1:1`). Two widths on top of one another were tried: a muddle.
- An arrow shorter than some 13 px has no head (`acadArrow`): more than 8 or 9 in a straight row on a phone are a line of dashes. Then draw one line of points and a head at its end.
- A closed chain has no sum to draw: under 6 px put a disc (`acadMarker`) at the start. `acadArrow` of no length draws a dot that looks like a fault.
- The scale: from the longest reach of **every** state that can be shown, not of this one, or the picture breathes while the hand moves. The walk of lesson 3 (600 steps) is one line, not arrows.
- The first arrow lies on the real axis; with `e^{−iα}` the next turns **clockwise**. On the canvas y runs down: `Y = oy − s·Im`.

## 4. The strip ״מקרוב״ (lesson 3 only, so it is the figure's own)

Under the axis stands a second frame, 4 rad/s wide, with the line fixed in its middle; the hand pulls the curve. The numbers that worked, at 390 px (`W` = 364, frames from 16 to `W−16`):

| | y |
|---|---|
| the handle of the line on the axis | 14 px above the axis's frame; the frame itself 60 px high (P3) or 110 (the demo) |
| the axis's numbers | 16 px under it |
| the strip | from 30 to 96 px under it: 66 px high, 83 px for 1 rad/s |
| its name | **under** the strip, 15 px: inside, the curve runs through it |

```js
var dial=function(){return acadFrameRect(K,x0,yA+30,x1,yA+96,w-2,w+2,0,PM);};              // same PM as the axis: a half height is the same half
simDrag(canvas,K.dpr,{hit:onLine,pad:onDial,down:function(p){hold=onDial(p)?2:onLine(p)?1:0;w0=w;p0=p.x;},
  move:function(p){if(hold===1)set(axis().Xinv(p.x));else if(hold===2)set(w0-(p.x-p0)*4/(x1-x0));},up:function(){hold=0;}});
```
- **The curve goes with the finger**, so pulling to the left raises ω. Count from where the finger came down (`w0`, `p0`), not from step to step: the rounding to 0.05 would eat a slow hand.
- **The strip is a `pad`, the line a `hit`:** the strip is as wide as the page, and as a `hit` it would hold every finger that wants to scroll. The line's zone ends above the strip, or a finger near the middle takes the wrong one.
- On the axis shade the 4 rad/s that the strip shows, cut at the axis's ends. In the strip draw inside `P.clip`, the marks too (`P.o.xmin`, `P.o.xmax` are its ends). Two small chevrons beside the line say that it moves.
- At the axis's end the strip shows what lies beyond it; let it, or 4 and 20 could not be brought to the middle.

## 5. For the translator, and for the chair

- The block holds no string. `השמיעו`, `מתנגן` and the sentence of `none` stand in lesson 1's file.
- To put it in: `python3 $ACAD/work/ch8/kit/scripts/put.py --src` adds the block, and its lines in the kit's index, to `src/sims/00-acad-kit.js` as it is then; it stops if the block is already there. The master's change: `mm/ch8/pageaudio.patch.md`. Either may go first.

**Checked.** Chapters A to G, the kit before and with the block, 2306 states each at 390 px (dark, left to right) and 1280 px: none differs (`work/ch8/kit/scripts/cmp.js`). The sound: `scripts/tone.js` (rendered offline it follows the drawn wave to 0.01 % of its height;
the button, the line, leaving, turning, no audio, reduced motion, keys). The strip, the map, the chain: `scripts/figs.js`. Not tried: Safari, a real telephone, the English edition.
