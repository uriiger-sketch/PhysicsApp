# The Academy: what is done, and what comes next

Written at the release of v28.68.

## Done

The first course, **Mathematical methods**, whole: eight chapters, thirty-eight
lessons, in Hebrew and English, on the site and in the store apps' files (v28.60
to v28.68; v28.62 is the Rutherford lab). Each chapter was read, voted on and
re-read by a panel of five (physics, teaching, code, Hebrew, a student).

## Next: a version of its own for speed

The Academy's simulations, and about half of the Bagrut course's, draw their
background anew in every picture (`simBg`). Kept on the figure's canvas it gives lesson 2 of chapter 8 about 30
pictures a second in place of 22, on a machine without a graphics card. Code
reviewer's form, compared on 153 lessons without a difference:

```js
function simBg(ctx,W,H){
  var c=ctx.canvas,m=c&&ctx.getTransform?ctx.getTransform():null,g=c&&c._ground;
  if(!m||m.b||m.c||m.e||m.f||Math.abs(W*m.a-c.width)>1||Math.abs(H*m.d-c.height)>1)return _simBgDraw(ctx,W,H);
  if(!g||g.width!==c.width||g.height!==c.height||g._k!==m.a){
    g=c._ground=document.createElement('canvas');g.width=c.width;g.height=c.height;g._k=m.a;
    var q=g.getContext('2d',{alpha:false});q.setTransform(m.a,0,0,m.d,0,0);_simBgDraw(q,W,H);}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.drawImage(g,0,0);ctx.restore();
}
```

(`_simBgDraw` is today's `simBg`.) To measure on a real phone first; that is why it
did not go with chapter 8.

## Then: the next course

The catalogue (`ACADEMY` in the master) goes on with analytical mechanics, special
relativity, electrodynamics, thermodynamics, statistical mechanics and quantum
theory. None has a lesson written yet.

## Not yet tried by anyone

A real phone, a real screen reader, Safari, and the sound of chapter 8 by ear.

## Small things kept for a later version

- After the last lesson alone, the course page's button goes "on" to a lesson that is
  already done; the first lesson not yet done would serve better. The Academy's front
  page also says "go on" when every lesson is done.
- "You have finished all the open lessons" is said without asking whether they were done.
  It can appear again in the next course, while it opens chapter by chapter.
- The words of the end of a course come after the last quiz; they could wait for the last problem.
- `mm-fourier-series`, the tab of the jump at 20 %: "2 tones" in digits, better in words.
- `mm-dirac-delta`: while the reveal plays at half pace, its lit "¼×" is in truth 1/8.
- `mm-fourier-transform`, the recording "oil" at 12.00: the arrow's head touches the axis label.
- Lesson `mm-matrices`: mission 1's outline makes the corner (1, 1), which does not move, harder to see.
- `mm-determinant`: at 320 px a determinant beside a mark is not drawn at some places of the ship;
  `twin` says "the same two readings" over readings that differ slightly.
- `mm-orthonormal-basis`, mission 3: one component has two wordings in the three explanations.
- A formula's name for a screen reader: a subscript with no small letter of its own runs into its letter ("vy").
- `check_missions` could refuse a recipe that waits for a word of the page.
