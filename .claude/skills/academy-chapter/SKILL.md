---
name: academy-chapter
description: Write, review and open lessons of the Academy, the university-level track of Physicsfun (mathematical methods, analytical mechanics, special relativity, electrodynamics, thermodynamics, statistical mechanics, quantum theory), or add a course to it. Use when asked to write or "open" an Academy lesson, chapter or course, to change the Academy's syllabus, or to add a simulation, a quiz, a guided problem or a formula sheet to an Academy course.
---

# Writing the Academy

The Academy is the app's second track, beside the Bagrut course: first-degree
theoretical physics in the app's own form. A **course** is chapters, a
**chapter** is short lessons, a **lesson** is one idea, learnt in up to four
stages: theory, simulation, quiz, guided problem.

What is written, and what comes next, is in `NEXT.md` beside this file.

The infrastructure is finished and is not to be rebuilt. Writing the Academy
means writing lessons into it. Everything below is in
`physics_game_v28.html` (the Hebrew master; `CLAUDE.md` holds the rule for the
English edition and the store apps).

| What | Where (search for the marker) |
|---|---|
| The plan: every course, chapter and lesson | `ACADEMY` in `ACADEMY:CATALOG` |
| The switch that shows or hides the track | `ACADEMY_SHOW`, same place |
| The lessons | `ACAD_CONTENT` in `ACADEMY:CONTENT` |
| A course's formula sheet | `ACAD_FORMULAS`, same place |
| Simulations and theory animations | `ACAD_SIMS`, `ACAD_CTRL`, `initAcadAnims` in `ACADEMY:SIMS` |
| The Academy's own pages and words | `ACADEMY:CODE` |
| The registry every part of the app reads | `SUBJECTS` in `SUBJECT REGISTRY` |
| The test | `tests/check_academy.js` |

**A lesson opens by being written.** It is open when `CONTENT` has the key
`'<chapter id>.<section id>'`; until then the catalogue lists it as "בקרוב"
and it cannot be entered. There is no flag and no second list. The moment a
lesson exists, the sidebar, the course outline, the address bar, the search,
the mixed review, the progress count and the printed summary all have it.

## 1. The team

A lesson is made by specialists, each in an agent of its own, and nobody
reviews their own work.

1. **The professor** (`physics-professor` skill) writes the lesson in Hebrew:
   theory, example, quiz, guided problem, and the brief for the simulation.
   One professor per course keeps one voice and one notation.
2. **The designer** (`master-designer` skill) turns the brief into the
   simulation's picture and controls, in the language of the app's other
   simulations.
3. **The coder** writes the simulation and puts the lesson into the master.
4. **A second physicist**, who has not seen the draft, checks it against the
   sources: every derivation, number, unit, sign and limiting case, every
   quiz key and distractor. A lesson with an open physics finding does not
   ship.
5. **The translator and the language editor** make the English edition
   (`i18n/README.md`, `i18n/en/glossary.md`).
6. **A code and security reviewer** when a simulation or anything outside
   `ACAD_CONTENT` changed (`security-sweep` skill for what it must hold).

Give each agent the lesson's catalogue entry, the neighbouring lessons'
titles (so it neither repeats nor skips), the course's notation so far, and
the rules of section 3. A course's notation is fixed before its first
lesson, for all its chapters, and kept in `notation/<course id>.md` beside
this file; a chapter adds a section of its own and changes none before it.

## 2. What a lesson is

One idea. On a phone, a strong first-year student takes about half an hour
to forty minutes over all its stages, the theory ten to fourteen of them.
The catalogue entry is the brief: `title` is the idea, `sub` is the formula
or fact the learner leaves with.

- **Theory** opens with a phenomenon or a question, never a definition.
  Concept before equation; every symbol named when it first appears; the
  common wrong intuition stated and answered; at least one check (units, a
  limiting case, an order of magnitude). Mathematics at the level the
  course's `bg` line promises, and a tool the learner has not met is built
  on the spot or pointed to in *Mathematical methods* (`needs`).
- **Its length.** The theory keeps the hook, the worked reasoning (`ex-block`s),
  the misconceptions (`mis-block`s) and whatever a mission, the quiz or the
  problem relies on; that list comes before the length. What lies beyond
  the one idea (history, a second example, an aside) goes into
  `theory.enrich = {title, html}`, which the page folds behind
  "✨ קראו עוד". A chapter budgets each theory when its lessons are planned
  (the blueprint), not by cuts after the review.
- **Simulation**, where seeing it move teaches something the page cannot.
  A lesson may have none. It must compute the physics it shows (integrate
  the equation, diagonalise the matrix): a hand-drawn curve that only looks
  right is an error.
- **Quiz**: 4 to 6 questions on the idea, conceptual before numerical;
  distractors are the real misconceptions; every `explain` says why the
  right answer is right and the tempting one wrong.
- **Guided problem**: one situation, 3 to 5 steps of rising difficulty,
  each with `nudge`, `hint`, `answer`, `tolerance`, `unit` and an `explain`
  that states the answer (`tests/check_numbers.js`).
  A step may name up to two wrong routes a learner really takes, `slip:[[4.8,'…']]`: the value the
  route gives, and one sentence on what it forgot, never the answer. It is looked for before the
  answer is accepted, so it also catches a slip inside the 4 %. It reaches as far as the step's
  `tolerance`, so give a small one, and make sure that honest rounding of the answer stays outside.
- **Its numbers.** The checker (`chkStep`) accepts an answer within
  max(`tolerance`, 4 % of the answer, half a unit in the 2nd significant
  figure): a `tolerance` widens that band and never narrows it. Choose the
  numbers so that each wrong route the lesson names gives an answer outside
  that band, and check it by computing the routes.

A lesson shows the stages it has, in that order. It counts as learnt when
its quiz is done (its last stage, where it has no quiz). A worked `example`
is shown above the quiz, so only a lesson with a quiz may have one.

## 3. Rules of the format

```js
ACAD_CONTENT['qm-spin-amplitudes.qm-stern-gerlach']={
  theory:{title:'…',html:`…`,enrich:{title:'…',html:`…`}},   // required (enrich: beyond the one idea, folded)
  sim:{type:'qm-stern-gerlach',desc:'…'},           // optional
  example:{title:'…',text:`…`,steps:[{q:'…',a:`…`}]},
  quiz:[{q:'…',opts:['…','…','…','…'],correct:1,explain:'…'}],
  problem:{title:'…',text:'…',steps:[{q:'…',unit:'eV',answer:'13.6',tolerance:0.1,explain:'…',nudge:'…',hint:'…'}]},
};
```

- Copy the shape of a recent Bagrut lesson (`MAG_CONTENT`): the same
  blocks (`def-block`, `ex-*`, `enrich-card`), `M('…')` for inline maths,
  `fBox(latex,name,params)` for a formula box, `P(sym,name,desc,unit)` for a
  symbol chip.
- **Units are always written out here.** `P(…)` takes its fourth argument
  and a formula-box parameter its fourth element: a string, or `null` for
  "no badge". The Bagrut course guesses the unit from the Hebrew name; at
  this level `H` is a Hamiltonian, a field or an enthalpy.
  `tests/check_academy.js` fails on a missing one.
- **Ids are permanent.** They are the lesson's address (`#/chapter/section`)
  and its key in every learner's save. Lower-case letters, digits and
  hyphens, beginning with the course's key (`qm-`). A title may be
  reworded; an id of a lesson that has ever been open may not change.
- A simulation's `type`, its canvas ids and its `SIM_PACE` key begin with the
  course's key. Its controls come from `ACAD_CTRL[type]()`, its drawing from
  `ACAD_SIMS[type]`.
- A simulation's `desc` is shown as the tip under its canvas on the first
  visit, and as its footer. It does not list the readouts or the missions,
  which sit right under the tip; it still defines once a quantity the
  missions are judged by, when its label does not say it (the miss). It may
  carry `M()`, now that the tip renders KaTeX on one line.
- A mission whose own words would answer the open prediction carries `first`:
  what stands in its place, without its hint, until the prediction is
  answered (`simKit`; `half` in `am-least-action`).
- No combining dots (θ̇, θ̈, φ̇) on a canvas or a chip: in some fonts they slide
  beside the letter. The formula sheet draws them with `acadDots`; theory uses
  the formula renderer.
- A number and its unit before a Hebrew word (״15 N פנימה״) are one piece:
  `\u2066…\u2069` around the two, or the N changes sides.
- A key that the simulation does not use, but that would leave the lesson
  (← →), is answered by the picture's own key handler.
- The text above a prediction is read by somebody who has not answered yet: it
  says what is on the screen now, and names nothing that comes after the answer.
- "And the other way round" is a new claim: prove it, or leave it out.
- What winds (a screw, a coil) has a handedness, and the sign in a conserved
  sum depends on it: test the drawing against `r × p`, in both page directions.
- A label of one word (a tab, a tag on the canvas) gets the English that the
  same Hebrew word already has somewhere else. Look it up in `i18n/en`; where
  the meaning differs (״כדור״ was "Sphere", ״ישרה״ "Upright"), give the label
  a Hebrew string of its own.
- Docked on a phone, a canvas is as large as leaves its model line and
  sliders on the screen under it; one that cannot have that keeps 72 % of
  its size (or 62 % of the screen), and the sliders scroll beneath it
  (`_simFit`). That is the dock rule's own minimum, and no floor is added
  beyond it: the dock rule stands, and `_simFit` is not changed. A floor
  would push the controls below the canvas, which the dock exists to
  prevent.
- A catalogue `title` and `sub` are plain text: no markup, no quotes. In a
  `sub`, write an index as `T_c` and a power as `e^(iθ)`; the app sets them
  (and, in the Hebrew page, sets each formula left to right) wherever the
  line is shown: the outline, the lesson's header, the search.
- Notation inside a course is one notation. Across courses, the glossary's:
  `ΔU = Q + W` (work done on the system), SI units, `ħ`, `k` for
  Boltzmann's constant, metric signature `(+,−,−,−)` with `s² = (cΔt)² − Δx²`.
- Formulas, symbols and numbers read left to right inside Hebrew: use `M()`
  in html, and in plain strings follow what `tests/check_bidi.js` and
  `tests/check_ltr_islands.js` hold.
- Text is authored content and goes in as written. Nothing a learner types,
  the address bar or the save ever reaches HTML except through `_escHtml`;
  an inline handler's arguments are built-in ids only.

## 4. From draft to shipped

1. Professor drafts; second physicist reviews; fix; repeat until clean.
2. Put the lesson in the master, the simulation in `ACADEMY:SIMS`, the
   course's formulas in `ACAD_FORMULAS[course id]`. Mark the four rows that
   say what the chapter was about with `k:1`: the card of a finished chapter
   shows them (without marks, the chapter's first four rows).
3. Bump `APP_VERSION`, add the changelog entry.
4. `node tools/i18n.js extract en`, translate the new units
   (`i18n/en/academy-<course id>.json`, `sims-academy.json`), `check en`,
   `build en`. New terms go into the glossary first.
5. Run, on both editions (`APP_FILE=physics_game_en.html` for the English):
   `tests/check_academy.js`, `tests/check_security.js`, the fast tier of
   `.github/workflows/ci.yml`, and `node tests/check_i18n.js en`.
   `check_academy` walks the pages on a copy of the page with no lesson open
   and lessons of its own, so it does not change as lessons are written; what
   is written it checks on the page itself (in the catalogue, a theory page,
   code for its simulation, a unit on every symbol, opens on each stage).
   A chapter's own sweeps, with `academy` as the subject where the check
   takes one: `check_missions`, `check_pace`, `check_flow`, `check_dock`,
   `check_sims`, `check_anims`, `check_readable all academy`; and with
   KaTeX (`KATEX=local`): `smoke`, `check_bidi academy`, `check_sheet` and
   `check_quizstate` (a question keeps one identity with KaTeX and without).
   A new chapter's block of the sheet must pass `check_sheet` at 360 px
   before the panel sees it.
   The English page is looked at too, and not only tested: a simulation is
   tuned on the Hebrew page, and whatever the kit mirrors with the page's
   direction moves on the English one. As soon as the English edition is
   built, open each new simulation and animation on it at 390 px. (A
   complex plane does not mirror: `acadPlane` keeps one arrangement in both
   editions, because a tag tuned on the Hebrew page landed on a tick's
   number on the English one.)
6. `cd mobile-app && npm run build && npm run check`; when a chapter opens,
   the stores' texts say so (`mobile-app/store/listing.md`, `answers.md`).

## 5. Changing the plan

The catalogue is the syllabus. To add, reorder or reword lessons that are
still to come, edit `ACADEMY`; nothing else needs to know. A new course is
one more entry (its `needs` name only courses before it or Bagrut subjects,
and its `key` is new). Titles and taglines are translation units: after a
change, the English follows (`i18n/en/academy-courses.json`).

`ACADEMY_SHOW` is the one switch: `'preview'` shows the track with the plan,
`'ready'` shows it once a lesson is open, `'off'` hides it and ignores its
addresses and any saved place in it. The website's page carries `'preview'`.
The store apps are built with `'ready'` (`mobile-app/scripts/build.mjs`): a
track of lessons "to come" can draw an objection in app review, so there the
Academy appears with its first lesson. The release that opens that first
lesson is the one in which the stores' texts and screenshots gain the Academy
(`mobile-app/store/`, both languages).
