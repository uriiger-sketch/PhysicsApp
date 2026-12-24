# Chapter H · the course editor's notes

**The five lessons are merged and edited:** `mm/ch8/80-mm-fourier.js` (merged 24 December, 06:31; the text is final). `mm/ch8/lessons/` stays as the writers left it (compared by md5: nothing changed there since the merge). No mission, number or band of the blueprint changes.
The sheet's block is `mm/ch8/80-math-methods-h.js`, 15 rows. Nothing was put into `src/`.
To build with both: `node tools/build.js --extra-content mm/ch8/80-mm-fourier.js --extra-formulas mm/ch8/80-math-methods-h.js --out <dir>`.

## For the simulations' authors
- One `sim.desc` changed, L4's: the first tab says the same in fewer words (the spectrum stands under the packet; ״כחול״ and ״אדום״ are signs only). Tabs, names and quantities as they were. L1's still says that the sound may be played and need not be.
- Words that hold in the whole chapter: ״צליל״ a pure tone, also of a voltage or of light, and ״תו״ what an instrument gives; ״קפיצה״ a jump, ״מעבר״ a passage that takes time, ״חריגה״ the overshoot; ״מכה״ the idea (an impulse without a duration), ״נקישה״ a tap or a click, ״דחיפה״ a push that lasts, ״מתקף״ its area. ״הספקטרום״ is |F|²; F and X are ״ההתמרה״. Every width says of what.
- The theory leaves these to you, by M-2: the whole list is in the header of the file.

## The coordinator's six points
1. **L4 and L2 shorter:** L4 545 words to 532, L2 567 to 539, by the writers' count (below). What went said something twice: in L4 the second reason for "no exact frequency", in L2 the limiting check, which ״רק הוא נשאר״ had just shown. The second half of L4's definition stands after the box, as a paragraph of its own, ״איזו פסגה מודדים?״
   I stopped above the draft's 462: the rest is asked for by a quiz, a mission or a ruling.
2. **Tables of L2 and L4 at 360 px:** both whole, nothing scrolls.
3. **L3:** both stay. ״F היא צפיפות״ says what F is and gives its units; the misconception now carries what follows from it, for one exact frequency, and there chapter F stands (it was in both).
4. **L5's choir:** ״המסה שמעה מקהלה שלמה, זמרת לכל תדירות, וענתה לכל זמרת כמו בפרק ג׳.״ Before it: ״גם היא מכה״, since the question is of a ״נקישה״ and the answer of a ״מכה״.
5. **L1's instruments:** two paragraphs, the guitar string and ״ומה מבדיל בין חליל לקלרינט?״, one reason in each.
6. **The sound:** the meaning in `desc` is kept; the kit's caption is ״השמיעו״.

## Other changes
- **L1:** ״מתג״ became ״גל ריבועי הוא הגל של מתג״; tone 9 is a ninth ״מצליל 1 שלו״. The unit check went. `\cdots` is `\ldots`: the backup renderer printed "cdots".
- **L2:** ״המכפלה הפנימית״ is named, as chapter G promised. ״במכה אחת״ is ״במספר אחד״: ״מכה״ is a word of lesson 5. The radio has a paragraph of its own. ״על ציר הזווית״ for the area of a hill, in the theory and in the problem.
- **L3:** the box is ״ההתמרה של התנודה אחרי נקישה אחת״; ״ספקטרום״ is only |F|².
- **L4:** quiz 2 has a loudspeaker in place of two strings, which would carry more tones than two; quiz 6's double bass has low ״תווים״, not slow ״צלילים״. Formulas inside three slips are plain signs, as in every other slip.
- **L5:** the eternal tone is ״החץ״ e^(iω₀t), whose transform is one delta (a real tone has two). ״בשיעור על משפט גאוס נשארה שאלה פתוחה״.
- **The end of the course,** read in one go: L3 asks ״איך ידעה נקישה אחת מה עושות כל התדירויות?״, and L5 opens with it and answers it in the same words; chapter E's ״האם המשפט נשבר?״ is asked again and answered ״המשפט אינו נשבר״; the crane's last step closes the course on lesson 1's pendulum. 5.10b is as it was: its prerequisites agree with the catalogue (`needs`).

## Sheet
Blueprint §6 with its four `k:1`: the series, the transform, the bandwidth theorem, the delta. I would mark the same. 15 rows in place of 13: the transform and its way back, and x(t) with g(t), were cut at 360 px as one row each. b_n is said in words. Nothing is cut at 390 or 360 px.

## Recomputed
All five problems, slips and right values through the page's own checker; the chair's `calc/problems.js` and `l1.js` to `l5.js` run again. Quiz places as in the blueprint: 232434 · 234132 · 234133 · 224313 · 324231. In no question is the right option alone the longest.

## Sizes (one count for all, `work/ch7/w5/count.js`; the plain merge in brackets; ceiling 10 minutes, 55 formulas)
| Lesson | Words | Inline formulas | Minutes | `enrich`, words |
|---|---|---|---|---|
| L1 | 579 (572) | 30 (31) | 9.2 (9.2) | 125 |
| L2 | 539 (567) | 41 (44) | 9.5 (10.0) | 106 |
| L3 | 451 (450) | 43 (43) | 8.8 (8.8) | 101 |
| L4 | 532 (545) | 34 (33) | 9.1 (9.1) | 92 |
| L5 | 569 (565) | 33 (33) | 9.3 (9.3) | 93 |

## Checks (private build without the chapter's simulations; logs in `work/ch8/ed/log`)
Pass, all on the final text: check_lessons, check_numbers, check_examples 4/4, check_sheet 24/24, check_ltr_islands, check_feedback 25/25, check_quizstate 38, `check_readable all academy` and `check_bidi academy` (KaTeX local).
Not run: check_academy, check_simkit, check_missions, which need the chapter's simulations and animations. To be run when they are there.
Looked at: the five theories with folds open at 390 px, those of L2 and L4 (the tables) at 360 and 1280 too; example, quiz with explanations and problem with hints, slips and solutions of all five at 360; the sheet and the end-of-chapter card at 390 and 360. Everything was also measured at 390 and 360: nothing scrolls sideways, and the few formulas that do not fit one line break after an equals sign.
Without KaTeX: 296 formulas through the backup renderer, no command left over; L1, L3 and L5 looked at whole.
