# The Academy: what is done, and what comes next

Written at v28.78.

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

The second course, **Analytical mechanics**, chapter 1 of 7 (v28.70): variational
principles, four lessons (Fermat's principle, the brachistochrone, the Euler-Lagrange
equation, least action), read, voted on and re-read by the same panel. Its letters stand in
`notation/analytical-mechanics.md`. The engine learnt one thing with it: a mission whose own
words would answer the prediction waits for the answer (`first` in a mission of `simKit`).

Chapter 2 (v28.71): Lagrange's equations, five lessons (constraints and generalized coordinates,
the recipe, the bead on a rotating hoop, the double pendulum, multipliers and forces of
constraint). With it the page learnt to keep the keyboard's focus in a simulation when the
screen is turned, and an arrow pressed inside a simulation no longer opens another lesson.

Chapter 3 (v28.72): symmetries and conservation laws, four lessons (a letter that is missing from
the Lagrangian, momentum out of a shift and a turn, when the energy is conserved, Noether's
theorem). Its kit parts: columns of what went in and out, a point that is dragged, areas swept,
a strip wound round a tube. The winding is physics: with an ordinary screw `ℓ + a·p_z` stays.

Chapter 4 (v28.73): the central force and the Kepler problem, five lessons (two bodies as one, the wall
near the centre, Kepler's orbits, why the ellipse closes, Rutherford's scattering). Its kit parts: a level
line lifted by hand over a landscape, axes for a frame given outright, what lies beyond the frame.
Its first and last lessons lead to the laboratories of the merging black holes and of Rutherford.

Chapter 5 (v28.74): small oscillations and normal modes, five lessons (every bottom is a spring, the map of the
pendulum, two coupled pendulums, the molecule's modes, a chain of masses that becomes a wave). Its kit parts: several
grips on one picture, places that run from left to right in both editions, a map whose sides are one line, a first
run that plays while the next ones follow the hand.

Chapter 6 (v28.75): the rotation of a rigid body, four lessons (the inertia tensor, principal axes, the tennis racket
theorem, the top). Its kit parts: solid bodies drawn back to front from every side, a still ball with the way of a
vector on it, a slider that goes round.

Chapter 7 (v28.76): Hamilton and phase space, five lessons (Hamilton's equations as a landscape, the drop that keeps
its area, Poisson's bracket, a new page for the same motion, the Hamilton-Jacobi equation and the way to the quanta).
Its kit parts: a map painted in a closed line of states, contours along one line, two lenses tied to a ring, a run that is
computed while it plays. A formula's name for a screen reader now says a bracket `{g, f}`.
What is spoken after an answer names each formula by its spoken name; before, the letters that KaTeX draws were
read out ("20112−5112" for 2011² − 511²). With it the second course is whole: seven chapters, thirty-two lessons, one formula sheet (v28.70 to v28.76).

The third course, **Special relativity**, chapter 1 of 7 (v28.77): the principle of relativity and the speed of light,
four lessons (chasing a ray of light, the Michelson-Morley experiment, Einstein's two postulates, "at the same moment").
Its letters and its rules of words stand in `notation/special-relativity.md`: every statement says by which side ("by the
platform", "by the train"), a picture shows one side at a time, and light runs at the same number of pixels a second in
every picture of the course. Its kit parts, made for all seven chapters: the wagon and the platform with their clocks,
light, and the button that goes from one side to the other (`acadTwo`).

Chapter 2 of 7 (v28.78): time dilation and length contraction, four lessons (the light clock and the moving clock that
ticks slowly, the moving rod that is short, the rear clock that is ahead, and the muons: two stories, the same facts).
Its panel passed all 28 items of its ballot, none rejected.

## Next: the third course goes on

Chapter 3, the Lorentz transformations (the transformation, the addition of velocities, the Doppler effect,
aberration and the headlight effect), is written and drawn and has been read by its panel, but not voted on: the four
lessons, their simulations with voice, animations and recipes, the formula sheet, the kit's new parts (`acadMany` for a
choice among several sides, `acadSteps` for a value of few places, `acadSpark`), and the five seats' 28 findings with
their exact pairs (none a blocker; three major: the Doppler missions do not say by whose clock, a side that runs into
the next noun, a held button that ends a film and wipes the result). What remains: the ballot and the vote, the fixes
and their re-check, the chapter's page checks, the English edition and its independent reading, and the release.
Then chapters 4 to 7 (`ACADEMY` in the master), and after them electrodynamics, thermodynamics, statistical mechanics and
quantum theory. Each course begins as the first three did: a professor's blueprint and the course's notation, an examination
of the blueprint by all five seats, and only then the lessons.

A promise to keep in quantum theory: lesson 5 of chapter 7 ends with Schrödinger's equation in sight, and says that a wave
whose crests are the lines of equal action is what classical mechanics was all along.

A promise to keep in electrodynamics: in a uniform magnetic field a shift keeps the generalized
momentum and not `mv` (chapter 3, lesson 2, speaks only of forces from a potential).

## Not yet tried by anyone

A real phone, a real screen reader, Safari, and the sound of chapter 8 of the first course by ear.

## For whoever writes a check that reloads the page

Serve it (`http://localhost`). Opened as a file, the Chromium of these checks forgets `localStorage`
in about one reload of ten, on an empty page too; from a server 0 of 210 reloads lost it.

## Small things kept for a later version

- After a turn of the screen, the explanation of an answered prediction is spoken a second time (all simulations with a prediction).
- `am-euler-lagrange` has the longest theory of the course so far, about ten minutes; in its prediction the right answer is also the longest.
- `am-euler-lagrange`: the film's colours in plain bands are drawn a fifth quicker here, but nobody has measured it on a phone, where they may be slower.
- `am-double-pendulum`: after the run of 10⁻⁹ the slider still shows the difference that stood there. In step 3 of its
  problem 0.295 (upside down) gets no word of its own, nor does 9.9 in step 4 of `am-lagrange-multipliers`.
- `am-generalized-coordinates`, simulation: the line that counts takes three rows at 320 px.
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
- `am-energy-conservation`: the chip at the end of the reveal, 33°, is after three passes and should say so; in its prediction the right answer is the only one without a reason.
- `am-momentum-from-symmetry`: under the cloth the model line speaks of "what you took", where nobody takes; in the chip there the shift should come before the limit; Enter does nothing, silently, while something is missing.
- Chapters 5 and 6 of analytical mechanics (`k51`, `k52`, `k54`, `k55`, `k62`): while the keyboard is on the picture, the line of keys
  stands over the result of a run. Chapter 7 has it right: `hint: run||chip ? null : …` in `acadStatus`.
- `am-poisson-brackets`: after the answer the picture shows 20° and 20°, and the sliders stand at 12°.
- `am-noether`: the text after the second mission has a word for the advance of the strip that stands nowhere else.
- `am-closed-orbits`: who changes the power and goes to the other tab before the path is drawn hears last the path of the tab left behind; better the reading of the tab that is seen.
- `am-effective-potential`, aloud: "ℓ" in the lines and in the names of its buttons; better the full name.
- `am-rutherford-scattering`, "half a beam" at a place not yet shot: the voice says only that the half is covered; the screen says that nothing was shot here yet.
- `am-two-body`, the closing text of the second mission: the motion "knows" the difference; better that one sees it from the motion.
- In the whole app, at 320 px with the phone's text at 130 %: a slider's label runs under the slider (`.range-wrap` does not wrap).
