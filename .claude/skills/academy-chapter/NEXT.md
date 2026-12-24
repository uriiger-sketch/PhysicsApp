# The Academy: what is done, and what comes next

Written at v28.69.

## Done

The first course, **Mathematical methods**, whole: eight chapters, thirty-eight
lessons, in Hebrew and English, on the site and in the store apps' files (v28.60
to v28.68; v28.62 is the Rutherford lab). Each chapter was read, voted on and
re-read by a panel of five (physics, teaching, code, Hebrew, a student).

v28.69 keeps the background of a simulation on its canvas (`simBg`; `_simBgDraw` draws
it once a size). On a machine without a graphics card, with the processor slowed four
times, a picture's background costs 2 ms in place of 17. The gain on a real phone is not
measured. "Go on" now leads to the lesson the learner was at until it is finished, and
then to one not learnt yet.

The app is one script put together from many files, so a second `function x` silently
takes the place of the first, wherever that was used. `check_version` now refuses a name
that is declared twice; run it on every merged page before the long checks.

## Next: the second course

The catalogue (`ACADEMY` in the master) goes on with analytical mechanics, special
relativity, electrodynamics, thermodynamics, statistical mechanics and quantum
theory. None has a lesson written yet. *Analytical mechanics* is in work, from its
first chapter (`am-variational`, four lessons).

## Not yet tried by anyone

A real phone, a real screen reader, Safari, and the sound of chapter 8 by ear.

## Small things kept for a later version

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
