# The Academy: what is done, and what comes next

Written on 24 December 2026, at the release of v28.67.

## Done

Mathematical methods, chapters 1 to 7: thirty-three lessons, in Hebrew and
English, on the site and in the store apps' files (v28.60 to v28.67; v28.62 is
the Rutherford lab). Each chapter was read, voted on and re-read by a panel of
five (physics, teaching, code, Hebrew, a student).

## Next: chapter 8, Fourier (`mm-fourier`), v28.68

Five lessons, the last of the course: the Fourier series, its coefficients, the
transform, bandwidth, the Dirac delta. Not on the site; a safe copy of the drafts
is in `drafts/mm-fourier/`, to be removed at the release.

| Part | State |
|---|---|
| Lessons' text and the rows of the formula sheet (Hebrew) | final, before the panel |
| Simulations 1 (series), 2 (coefficients), 3 (transform) | built; their own checks pass |
| Simulation 5 (delta) | built; to run again with v28.67's `check_dock`, which mends the one line that failed |
| Simulation 4 (bandwidth) | built; `check_simkit` (a turn of the screen) and `check_security` to run again after a mend |
| Sound for the tones, one audio context for the page | ready |

Steps left, in order:

1. Done: lesson 4's text no longer reads as two seconds (`{s\int 2tff'dt}`).
2. Put the five lessons on one page and run the checks on it.
3. The panel: findings, ballot, vote, fixes, re-check. To decide among others:
   the departures of simulation 2 (mission `late` at 85 % and not 35 %; when the
   second wave comes), and the sound, which nobody has yet heard on a phone.
4. English: translation, independent reading, a section in `i18n/en/glossary.md`.
5. The page's words for a finished course ("you have finished the course", 38 lessons), store texts for
   eight chapters, version, changelog, all checks, release.

## Small things kept for a later version

- Lesson `mm-matrices`: mission 1's outline makes the corner (1, 1), which does not move, harder to see.
- `mm-determinant`: at 320 px a determinant beside a mark is not drawn at some places of the ship;
  `twin` says "the same two readings" over readings that differ slightly.
- `mm-orthonormal-basis`, mission 3: one component has two wordings in the three explanations.
- A formula's name for a screen reader: a subscript with no small letter of its own runs into its letter ("vy").
  No one has tried the names, or the figures' keys, with a real screen reader.
- `check_missions` could refuse a recipe that waits for a word of the page.

## After this course

The next courses of the catalogue (`ACADEMY` in the master): analytical
mechanics, special relativity, electrodynamics, thermodynamics, statistical
mechanics, quantum theory. None has a lesson written yet.
