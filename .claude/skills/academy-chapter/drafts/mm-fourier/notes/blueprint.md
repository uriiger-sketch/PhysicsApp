# כלים מתמטיים · פרק ח: טור פורייה והתמרת פורייה (`mm-fourier`) — blueprint

Professor's step 1, **second version**: after the examination by P1, P2 and P3 and the rulings H-1 to H-22. The table of §13 says where each finding went in. The first version is `blueprint-v1.md`. Notation: `$ACAD/mm/NOTATION.md` §1–§14 (binding) and §9 of this file (to become its §15). Every number comes from `$ACAD/mm/ch8/calc/` (list in §12); all run with `node` in a few seconds. Hebrew is learner-facing text, English is instruction. "(from memory)" marks a fact for which P1 found no page; the sources that P1 did find stand in §7.

**How to read a theory section.** The blocks `[1.1]`, `[1.2]` … are a full draft: the writer polishes the Hebrew and does not add to it. A backtick span is one inline `M('…')`, and so is a bare letter in the prose (both are counted). `MLINE` is one formula on a centred line of its own; `FBOX latex | name | letter, meaning | …` is an `fBox` with its parameters; `ANIM id | caption` an `animCanvas`. Lines that begin with `>` or `|` are not counted. A `b` block (`[2.3b]`) is a block of its own.

**Budget (model: 110 words/min, 3.5 s per formula, 1 min for the animation).** Measured on the drafts by `count.js`:

<!--T-->
| Lesson | Words | Inline formulas | Boxes | Theory, min | Simulation | `example` + quiz | Problem | Total |
|---|---|---|---|---|---|---|---|---|
| 1 `mm-fourier-series` | 516 | 32 | 1 | 8.7 | 11 | 6 | 6 | **32** |
| 2 `mm-fourier-coefficients` | 469 | 39 | 2 | 8.8 | 11 | 6 | 6 | **32** |
| 3 `mm-fourier-transform` | 421 | 43 | 3 | 8.7 | 11 | 6 | 6 | **32** |
| 4 `mm-bandwidth-theorem` | 462 | 26 | 1 | 7.8 | 11 | 6 | 5.5 | **30** |
| 5 `mm-dirac-delta` | 520 | 33 | 3 | 9.0 | 10.5 | 6 | 6 | **32** |
<!--/T-->

The ceiling is 55 inline formulas *in the finished lesson*. Whoever polishes may replace a formula, not add one.

---

## 0. The arc

**One question:** *of which pure tones is a thing made?* It is asked of a flute and a clarinet that play the same note, and answered for a note, a switch, a dying bell, a flash of light and at last a kick. The same thing is told twice, in time and in frequency; neither tells more than the other, and what is short in one is wide in the other.

**One riddle runs through it.** In chapter C the learner drove the mass on its spring with one frequency after another and built the resonance curve point by point. In lesson 3 the same mass is struck once and left alone, and its dying swing holds the whole curve, to the last number. How did one kick know what fifty experiments took to find? Lesson 5 answers: **a kick is all frequencies at once, in equal measure.** The two lessons before it supply what the answer needs: a coefficient is a projection (2), and what is short is wide (4).

| # | Lesson | The one idea the learner leaves with | Uses, by name |
|---|---|---|---|
| 1 | `mm-fourier-series` | Whatever repeats is a sum of pure tones, at ω, 2ω, 3ω… A jump costs many of them, a corner fewer. | ch. C `mm-harmonic-oscillator`; ch. B `mm-phasors` (the modes of a string are explained in place: the Bagrut course has no lesson on them) |
| 2 | `mm-fourier-coefficients` | Different tones are perpendicular. A coefficient is a projection: multiply by the tone you look for, and average. The energy is the sum of the squares. | ch. G `mm-orthonormal-basis`; ch. B `mm-phasors` |
| 3 | `mm-fourier-transform` | What does not repeat has a density of tones, a spectrum. The spectrum of a dying oscillation is chapter C's resonance curve. | ch. F `mm-probability-density`; ch. C `mm-damped-oscillator`, `mm-resonance`; ch. B `mm-euler-formula` |
| 4 | `mm-bandwidth-theorem` | Short in time is wide in frequency, and no trick brings the product under ½. | ch. F `mm-mean-variance`, `mm-gaussian`; lesson 3 |
| 5 | `mm-dirac-delta` | A kick is known by what it does under an integral. It holds all frequencies equally, so the answer to one kick is the answer to every force. | ch. E `mm-gauss-theorem`; ch. C; lessons 3 **and** 4 together |

### How the five simulations differ

| # | The picture | What the hand does | What is discovered |
|---|---|---|---|
| 1 | six bars and the wave they add up to; a jump; a moving string | sets the bars; adds tones and gives the jump some time; plucks a string and touches it | a wave may have the period of a tone it does not contain; more tones do not lower the overshoot of a jump, and a passage four times quicker needs four times the tones; a pluck silences the tones that stand still there, a touch silences all the others |
| 2 | one arrow and its shadow on a direction, tone by tone | turns the direction, empties a sealed box; turns three arrows | each tone needs two readings; a delay turns every arrow by its own angle; the same lengths make other shapes |
| 3 | a walk in the complex plane, a curve that the finger paints, and the same curve from close by | drags along the frequency axis, and pulls the curve under a line like the dial of a radio | which bell rings longer is read from a width; the top of the curve is not ω₀; rare taps draw the same curve in lines |
| 4 | a flash that flies through glass, with its colours; a map with time along and frequency up | chooses the flash, the mirrors, the window | the shortest flash that goes in is not the shortest that comes out; what the glass spread, mirrors gather; one window has to serve two masters |
| 5 | a mass, the push that is on it, and chapter B's arrows in a chain | stretches a push, places kicks | how short is a kick; two and three kicks that leave no trace |

Lessons 1 and 5 show a graph against time, but as the smaller part. In 2 the picture is a direction, in 3 a plane and an axis of frequency, in 4 space and a map.

### Where this improves on the chair's arc, and why
1. **The transform of the kicked mass is `v_0/D(ω)`, exactly**, with the very `D` of chapter C, and not only "the same width". Kicked to 2.0 m/s the curve has the height that chapter C had with a force of 0.50 N, number for number: 2.64, 10.0 and 0.66 at 5, 10 and 20 rad/s (cm there, cm·s here; `calc/l3.js`). The equation itself says why, and lesson 5 reads it so: the force on the right is a kick, whose spectrum is a constant.
2. **Width: 2γ, not γ.** The chair's brief says "with the same width γ". By the course's own definition (NOTATION, the full width of the power curve at half height) it is `2γ`; so it stands in 3.6, and the words ״רוחב מלא״ stand beside it.
3. **Sound is heard, and the overshoot is seen.** The lesson's wave can be played, by a button only. No answer depends on hearing: each mission is decided by what is seen. And a jump costs tones in the hand, not only in the text: whoever wants a passage four times quicker has to find four times the tones (mission `edge`), which is lesson 4 before its theorem.
4. **A wave with a missing first tone** (lesson 1, mission 1). The bars 2 and 3 alone give a wave that repeats only after the whole `T`. This is why a telephone that does not carry a low voice's first tone still carries its pitch; and it shows that `ω` belongs to the period, not to the strongest tone.
5. **Two readings for every tone** (lesson 2). With the direction at 0° only, a box with three tones still holds 65 % of its energy after every tone "was taken out". Pythagoras is the accountant: he says that something is left, before anyone knows what.
6. **A delay turns the arrow of tone n by n times the angle** (lesson 2's prediction). It is needed in lesson 3 (backwards in time is `F*`), in lesson 4 (glass delays each colour by another time) and in lesson 5 (a later kick is a turned arrow). The learner meets it as an arrow and not as a theorem.
7. **Bandwidth has a price that the hand pays** (lesson 4): glass delays the short waves more than the long ones, so the flash with the most colours suffers most. The shortest flash behind the glass is a compromise. A second tab is a map of time and frequency, like a musician's page: two tones and after them two clicks, and one window that must part both pairs.
8. **Infinite σ is said, not hidden.** A signal that begins with a jump has an infinite `σ_ω` (the tail of `|F|²` falls only as `1/ω²`), so there ½ says nothing about the width at half height. The text says which width is meant where (4.7).
9. **The proof that ½ is the least** is in the `enrich` of lesson 4, in four lines and with nothing beyond chapter A: a parabola that never goes below zero.
10. **Lesson 5 ends the course where it began.** Pushes in a chain are chapter B's arrows; when the chain closes, the mass stands still. A crane driver does the same with the pendulum of the first lesson: it is the course's last guided problem.

### Promises kept
- `mm-euler-formula`: ״מכאן תתחיל התמרת פורייה, בפרק ח׳: כל אות הוא סכום של חצים מסתובבים.״ → 2.8 and 3.2.
- `mm-orthonormal-basis`, 3.5: ״בפרק הבא תהיה מכפלה פנימית גם לפונקציות, והרכיבים יהיו צלילים״ → 2.4; its `enrich` (the mean is a shadow) → `a_0/2`, 2.6.
- `mm-resonance`, `example`, step 4: ״צר בתדירות, ארוך בזמן: לקשר הזה מוקדש השיעור ״קצר בזמן, רחב בתדירות״ בפרק ח׳״ (50 μs, 6.4 kHz) → 4.7, with the same receiver.
- `mm-gauss-theorem`: a field with no divergence anywhere and yet a flux of `4πk`, ״האם המשפט נשבר?״ → 5.8: it does not.
- `mm-phasors`, `enrich`: two different frequencies give beats → seen on the map of lesson 4, when the window is short; the lesson for it stays `am-coupled-pendulums`.
- NOTATION §1 (`δ` kept for Dirac), §9.5 (the sign in the transform), §13 (a density has units of one over its variable) → 5.2, 3.3, 3.3.
- NOTATION §12.2 says that the course has no delta function. It held until this lesson; §15 of this file ends it.
- The catalogue's own line, ״מנגזרת ועד פורייה״ → the last block of lesson 5.

### Rules of this chapter for every author
- **״צליל״ is a pure tone**, one sine or cosine, also when nothing is heard (a voltage, light). What an instrument gives is ״תו״. ״צליל n״ is the tone at `nω`; the word ״הרמוניה״ is said once (1.3) and then not used.
- **`ω` in this chapter is the running frequency** (rad/s). `ω_0` is the oscillator's own, `ω=2π/T` in lessons 1 and 2 the frequency of the repetition. A number in Hz is always said to be `ω/2π`, ״מחזורים בשנייה״; `f` is a function and never a frequency.
- **The 2π stands with `dω`, in the way back, and nowhere else.** `dω/2π` is a step in hertz. No text writes `1/√(2π)` before an integral.
- **Whose width?** Every width says of what it is: ״של `|f|²`״ or ״של `|F|²`״; ״σ״ or ״רוחב מלא בחצי הגובה״. The two are never compared without a word.
- **״שווה״ at a jump:** the sum of a series equals the function except at a jump, where it gives the middle. Whoever writes "equals" near a jump says so.
- **״כל״ is tried on a special case first.** Every function that repeats *and is bounded and reasonable* (finitely many jumps and extremes in a period); almost every `t`. "One peak round 0, or two" depends on whether the signal swings.
- **The delta is not drawn as a function with a height.** It is an arrow whose length is its area; the area is written beside it.
- **Sound:** a button ״השמיעו״, never by itself: `acadTone` of the kit (§11), 330 Hz, 1.2 s, quiet, soft start and end, one voice at a time, silent when the lesson is left. While it sounds a line runs along the wave and the button reads ״מתנגן״ (a phone with its silent switch on may play nothing; from memory); with reduced motion only the word. The text of no task mentions what is heard.
- **Before the answer** a screen shows only what its question needs (14.5); each brief lists it. **After it** each brief says what plays, for how long and what stands at the end; with reduced motion the end state stands at once. The same for the learner's own runs: each brief says how long a run lasts, what stands at its end and what reduced motion shows; then the figure stops drawing.
- **What a turn of the screen keeps** (`K.keep`) is listed in each brief: every value the learner has set, painted or taken out.
- **A mission's answer is not a number that the theory has printed for another case** (G-19); where a theory prints one of the same kind, the mission has other numbers, and the copied one fails.
- **Every slider that aims has − and +**, and so has whatever is dragged (the chosen bar, finger, mark, arrow or kick); every drag has keys, and every key and button says aloud what it did (״צליל 3, 0.5״, ״כיוון 0°, הצל 0.64״, ״ω 12.0, זווית −90.0°״, ״מכה 2 ב־310 ms״); a chip names the control that has to be set back; recipes wait for a field of `_probe()`.
- **Bands (H-18), the rule of `check_missions`:** the settings that pass cover 5 % of the slider's travel, or the slider has at most 31 places; a drag may end 6 px off on each side, on a picture 364 px wide. `calc/missions.js` prints every band and ends with ״every band holds״ (§12).
- **What a mission says about a number in the simulation** is said of the simulation: ״בזכוכית שבסימולציה״, ״במראות שבסימולציה״ (H-17).

### The five predictions
| Lesson | Asks | Right answer | Kind | Place |
|---|---|---|---|---|
| 1 | what more tones do to the bump beside a jump | the same height, and narrower | what a growing sum does | 3 |
| 2 | what the arrows look like if the recording starts a quarter of a period late | each arrow turned by another angle, lengths unchanged | what a change of view changes | 4 |
| 3 | what playing the recording backwards does to `\|F\|²` | nothing at all | what cannot be seen | 2 |
| 4 | which of two flashes comes out of the glass shorter | the one that went in longer | a race | 1 |
| 5 | what the mass does after a push that lasted one whole period | it stands still | a fate | 3 |

---

## 1. `mm-fourier-series` — טור פורייה: צליל כסכום סינוסים

**One idea:** whatever repeats after `T` is a sum of pure tones at ω, 2ω, 3ω…, and its shape is written in how much there is of each. A jump needs many tones, a corner fewer.
**Sub (catalogue):** f(t) = a₀/2 + Σ(aₙ cos nωt + bₙ sin nωt).
**Time:** theory 8.7 · simulation 11 · example and quiz 6 · problem 6.

### Theory (draft)

**[1.1] Hook (44 w, 0 f)** חליל וקלרינט מנגנים אותו תו, זה אחר זה, באותה עוצמה. בשניהם האוויר רועד 262 פעמים בשנייה. ובכל זאת אף אחד לא מתבלבל ביניהם. במיקרופון רואים למה: שני הגלים חוזרים על עצמם באותו קצב, אבל לכל אחד צורה אחרת. מה יש בצורה? ממה היא עשויה?

**[1.2] מי מתאים למחזור (68 w, 5 f)** בפרק הזה ״צליל״ הוא תנודה טהורה: סינוס אחד או קוסינוס אחד. אם גל חוזר אחרי זמן `T`, הצליל הראשון שמתאים לו הוא זה שמשלים בזמן הזה סיבוב אחד, ותדירותו `\omega=2\pi/T`. מי עוד מתאים? גם צליל שמשלים בזמן `T` שני סיבובים, או שלושה, חוזר בסופו לנקודת ההתחלה. צליל שמשלים סיבוב וחצי אינו חוזר. לכן מתאימות רק התדירויות `\omega,2\omega,3\omega` וכן הלאה. וכל סכום של צלילים כאלה, בכל עוצמה ובכל מופע, חוזר גם הוא אחרי `T`.

**[1.3] ולהפך: המשפט (58 w, 4 f)** ז׳וזף פורייה טען גם את ההפך. כל פונקציה חסומה שחוזרת אחרי `T`, ובכל מחזור יש לה מספר סופי של קפיצות ושל שיאים, היא סכום של הצלילים האלה ועוד קבוע:

FBOX f(t)=\frac{a_0}{2}+\sum_{n=1}^{\infty}f_n(t) | טור פורייה | \dfrac{a_0}{2}, הממוצע של f | f_n, צליל n

MLINE f_n(t)=a_n\cos n\omega t+b_n\sin n\omega t

המספרים `a_n` ו־`b_n` הם המקדמים: הם אומרים כמה יש מכל צליל. המשפט מובא כאן בלי הוכחה. צליל 1 נקרא היסודי, והאחרים נקראים ההרמוניות.

**[1.3b] למה גם קוסינוס וגם סינוס (23 w, 4 f)** שניהם יחד הם צליל אחד. כמו ב״תנודה היא היטל של סיבוב״, `f_n` הוא תנודה אחת, שמשרעתה `\sqrt{a_n^2+b_n^2}`. היחס בין `a_n` ל־`b_n` קובע מתי היא מגיעה לשיא.

**[1.4] למה `a_0/2` (37 w, 3 f)** כל צליל עולה מעל האפס בדיוק כפי שהוא יורד מתחתיו, והממוצע שלו על מחזור שלם הוא 0. לכן ממוצע הטור כולו הוא הקבוע שבתחילתו. כותבים אותו `a_0/2`, ולא `a_0`, כדי שבשיעור הבא תתאים נוסחה אחת לכל המקדמים, גם ל־`n=0`.

**[1.5] ex-block: מתג (62 w, 5 f)** גל ריבועי שווה 1 בחצי מחזור ו־`-1` בחצי האחר. (את המקדמים נמצא בשיעור הבא.) הטור שלו:

MLINE f=\frac{4}{\pi}\left(\sin\omega t+\frac{\sin3\omega t}{3}+\frac{\sin5\omega t}{5}+\cdots\right)

1. באמצע החלק העליון, ב־`t=T/4`, הסינוסים שווים `1,-1,1` וכן הלאה.
2. צליל אחד נותן 1.273. שניים נותנים 0.849, שלושה 1.103, ארבעה 0.922, חמישה 1.063.

בדיקה: הסכומים מתקרבים ל־1 משני הצדדים. וברגע הקפיצה עצמו כל הסינוסים מתאפסים. הטור נותן 0, בדיוק באמצע בין `-1` ל־1. כך זה בכל קפיצה.

ANIM anim-mm-fourier-series | ארבעה חצים מסתובבים, כל אחד על קצה הקודם: הגובה של הקצה האחרון מצייר גל כמעט ריבועי

**[1.6] קפיצה ופינה (53 w, 5 f)** בגל הריבועי המקדמים קטנים לאט, כמו `1/n`. נסתכל עכשיו על גל משולש. אין בו קפיצה, רק פינות, והשיפוע שלו הוא גל ריבועי. גזירה כופלת את צליל `n` ב־`n\omega`. לכן אצל המשולש כל צליל קטן עוד פי `n`, והמקדמים שלו הם כמו `1/n^2`. בצליל 9 נשארו לריבועי תשיעית, ולמשולש 1/81. ככל שהצורה חלקה יותר, הצלילים הגבוהים חלשים יותר.

**[1.7] ליד הקפיצה (34 w, 0 f)** סכום של כמה צלילים הוא תמיד חלק, ואין לו קפיצות. במקום לקפוץ הוא עולה מהר, וחורג מעט מעבר לגובה של הגל. מה יקרה לחריגה הזאת כשנוסיף עוד ועוד צלילים? תנו תשובה משלכם, ובדקו בסימולציה.

**[1.8] mis-block (40 w, 0 f)** ״סכום של גלים חלקים הוא חלק, ולכן לגל עם קפיצה אין טור.״ החצי הראשון נכון לכל מספר סופי של צלילים. הטור אינו אחד מהסכומים האלה, אלא מה שהם מתקרבים אליו. בכל נקודה שאינה קפיצה הם מתקרבים לערך של הגל עצמו.

**[1.9] מיתר, חליל וקלרינט (59 w, 4 f)** מיתר רועד בכמה תבניות. בתבנית `n` יש `n` קשתות קצרות, והיא רועדת פי `n` מהר: זה צליל `n`. בתבניות הזוגיות אמצע המיתר עומד במקום. פורטים על המיתר בדיוק באמצע, כלומר מזיזים דווקא את האמצע, והתבניות הזוגיות אינן מתעוררות. גם בתווים הנמוכים של הקלרינט הצלילים הזוגיים הראשונים חלשים מאוד, מסיבה אחרת: הצינור סגור בקצה אחד. בחליל הם נשמעים היטב. זה חלק גדול מההבדל ששמעתם.

**[1.10] בדיקות, ושתי שאלות (38 w, 2 f)** יחידות: למקדמים יש היחידות של `f`. מקרה גבול: בצליל טהור מקדם אחד שונה מאפס, או שניים באותו `n`. נשארו שתי שאלות. איך מוצאים את המקדמים מתוך הגל? זה השיעור הבא. ומה עושים עם נקישה, שאינה חוזרת לעולם? זה השיעור שאחריו.

> `[1.1]` Middle C, 262 Hz (from memory). ״באותה עוצמה״: without attack and vibrato a steady note is easier to confuse; the text says ״זה אחר זה״ and claims no more.
> `[1.3]` The conditions are Dirichlet's, shortened: bounded, finitely many jumps and extremes in a period (the tangent has one break and no extreme, and no series). At a jump the sum is the middle: 1.5 says so, and that is the only place where "equals" is limited.
> `[1.6]` The proof is one line, and it is the only one of the lesson: leave it whole.
> `[1.9]` The clarinet's second and fourth tones are weak, the sixth is almost as strong as its neighbours: hence ״הראשונים״ and ״חלק גדול״ (UNSW, §7). For the flute no level of tone 2 was found; ״נשמעים היטב״ claims no number. ״מסיבה אחרת״: nobody plucks a clarinet.

**Not to print in the theory (M-2):** what becomes of the overshoot (its 9 %, its width), and that it can be brought down when the jump takes some time, or how many tones that costs; that a wave may have the period of a tone it lacks; what a *touch* does to a string, and that the nodes of tone 5 lie at 12, 24, 36, 48 cm. The rule for a pluck away from the middle is not stated; quiz 6 asks for it.

**`example` above the quiz: ״מיתר שנפרט באמצע״.** ״מיתר באורך 60 cm. מושכים את האמצע שלו 4.0 mm הצידה ועוזבים. ברגע השחרור צורתו משולש, ומשרעת צליל `n` (אי־זוגי) היא `8h/(\pi^2n^2)`, כאשר `h` הוא גובה המשולש.״
1. ״מה המשרעות של שלושת הצלילים הראשונים שמתעוררים?״ → צליל 1: 3.24 mm; צליל 3: 0.360 mm; צליל 5: 0.130 mm. ״פינה אחת, ולכן `1/n^2`: צליל 3 חלש פי 9.״
2. ״מה סכומם באמצע המיתר?״ → 3.73 mm מתוך 4.0. ״באמצע כל הצלילים האי־זוגיים נמצאים יחד בשיא. מה שחסר הוא הצלילים הגבוהים, שמחדדים את הפינה.״
3. ״ואם פורטים קרוב לקצה, 6 cm ממנו?״ → ״עכשיו גם צליל 2 מתעורר, ומשרעתו 48% מזו של צליל 1. לצליל 3 יש 29%, במקום 11%. לכן פריטה ליד הקצה נשמעת חדה, ופריטה באמצע נשמעת עגולה.״

**Quiz (6).**
1. ״גל חוזר על עצמו אחרי 2.0 ms. אילו תדירויות, במחזורים בשנייה, יכולות להופיע בטור שלו?״ — ״כל תדירות עד 500 Hz״ (the period is a ceiling) · **״רק הכפולות של 500 Hz״** · ״רק הכפולות של 250 Hz״ (half periods allowed) · ״רק הכפולות האי־זוגיות של 500 Hz״ (the square wave taken for the rule). Explain: ״מתאים רק צליל שמשלים בתוך 2.0 ms מספר שלם של סיבובים: 500, 1000, 1500 וכן הלאה. הזוגיים חסרים רק בגלים מסוימים.״
2. ״אות מתחלף בין 0 ל־5 V, חצי מהזמן כאן וחצי שם. מהו `a_0/2`?״ — ״0, כמו בכל גל״ (the square wave of the theory) · ״5 V״ (the height) · **״2.5 V״** · ״1.25 V״ (half once more). Explain: ״`a_0/2` הוא הממוצע. זה הגל הריבועי של השיעור, מוגדל פי 2.5 ומורם ב־2.5 V.״
3. ״מהו הטור של `\sin^2\omega t`?״ — ״צליל אחד, ב־`\omega`״ (a square of a tone is the tone) · **״קבוע `\tfrac12`, ועוד צליל ב־`2\omega`״** · ״צליל ב־`2\omega`, בלי קבוע״ (the mean forgotten) · ״אינסוף צלילים, כמו לכל גל שאינו סינוס״. Explain: ״`\sin^2\omega t=\tfrac12-\tfrac12\cos2\omega t`: שני איברים, וזה כל הטור. הממוצע אינו 0, כי ריבוע אינו שלילי.״
4. ״באיזה גל הצלילים הגבוהים הם החלשים ביותר?״ — ״בשן מסור: עולה באלכסון וצונח בבת אחת״ (a slope looks smooth) · ״בגל משולש״ (the smoothest the theory showed) · ״בגל ריבועי״ (flat means simple) · **״בגל של קשתות שמתחברות בלי פינה״**. Explain: ״קפיצה: `1/n`. פינה: `1/n^2`. כשגם השיפוע רציף, המקדמים קטנים עוד יותר מהר.״
5. ״גל קופץ ברגע מסוים מ־2 V ל־6 V. מה ערכו של הטור ברגע הזה?״ — ״2 V״ (the value before) · ״6 V״ (the value after) · **״4 V״** · ״אין לו ערך, כי שם אין צליל שמתאים״. Explain: ״בקפיצה הטור נותן את האמצע בין שני הצדדים. בגל הריבועי זה היה 0.״
6. ״פורטים על מיתר בשליש מאורכו. אילו צלילים אינם מתעוררים?״ — ״2, 4, 6 וכן הלאה״ (the middle's rule copied) · ״1 ו־2״ (whatever is under 3) · ״כל אלה שאינם כפולות של 3״ (the other way round) · **״3, 6, 9 וכן הלאה״**. Explain: ״בתבנית 3 שלוש קשתות, והנקודות שביניהן עומדות. אחת מהן בדיוק בשליש. מי שעומד במקום שבו פורטים אינו מתעורר.״

> Item 3 has formulas in the options, all four with one. Item 6 is a pluck; mission 3 is a touch, where the rule is the opposite one.

**Guided problem: ״למה הרדיו מזמזם ליד ספק הכוח״.** ״ספק כוח של מכשיר קטן מוריד 12 V בעזרת מתג. המתג מחובר רבע מהזמן ומנותק שלושה רבעים, 100,000 פעמים בשנייה. אחריו המתח הוא 12 V או 0. אם מודדים את הזמן מאמצע הפעימה, אין בטור סינוסים, והמקדמים הם `a_n=\dfrac{2V}{\pi n}\sin\dfrac{n\pi}{4}`, כאשר `V=12` V. (הזווית ברדיאנים. בשיעור הבא תדעו למצוא נוסחאות כאלה בעצמכם.)״

| # | Question | unit | answer | tol | Arithmetic; wrong routes |
|---|---|---|---|---|---|
| 1 | ״המסנן שאחרי המתג מעביר רק את הקבוע שבטור. מה המתח שהמכשיר מקבל?״ | V | 3.0 | 0.05 | the mean, 12/4. **slip 6**: ״זה `a_0`. הקבוע שבטור הוא `a_0/2`, והוא הממוצע.״ |
| 2 | ״מה המשרעת של צליל 1, שהמסנן צריך לעצור?״ | V | 5.40 | 0.05 | 2·12/π·sin 45°. **slip 7.64**: ״שכחתם את הסינוס.״ **slip 0.105**: ״המחשבון חישב במעלות. `\pi/4` רדיאן הם 45°.״ |
| 3 | ״יש צלילים שהמתג אינו מפיק כלל. באיזו תדירות נמצא הנמוך שבהם?״ | kHz | 400 | 2 | sin(nπ/4) = 0 first at n = 4. **slip 800**: ״שם הסינוס מתאפס בפעם השנייה. מתי בפעם הראשונה?״ |
| 4 | ״ליד הספק עומד רדיו שמכוון ל־1.00 MHz. מה המשרעת של הצליל שהמתג מפיק בתדירות הזאת?״ | V | 0.764 | 0.010 | n = 10, sin(10π/4) = 1: 24/(10π). **slip 0.540**: ״חילקתם את צליל 1 ב־10. גם הסינוס השתנה.״ |
| 5 | ״המהנדסת מאטה את המתג: כל מעבר נמשך עכשיו 0.80 μs, בקו ישר. הקפיצות הפכו לשיפועים, וצליל `n` נכפל ב־`\dfrac{\sin x}{x}`, כאשר `x=n\omega\tau/2` ו־`\tau` הוא משך המעבר. מה המשרעת עכשיו ב־1.00 MHz?״ | V | 0.179 | 0.004 | x = 10·2π·10⁵·0.4×10⁻⁶ = 2.513; 0.234 × 0.764. **slip 0.764**: ״זה בלי ההאטה. במה הוא נכפל?״ **slip 0.013**: ״`x` ברדיאנים, לא במעלות.״ |

Step 3's explain: ״`\sin(n\pi/4)=0` בפעם הראשונה כש־`n=4`. כשהמתג מחובר רבע מהזמן, צליל 4 משלים בדיוק מחזור אחד בזמן שהמתג מחובר, והממוצע שלו שם הוא 0.״ Step 5's: ״פי 4 פחות, והמכשיר כמעט לא מרגיש. קפיצות הפכו לפינות, ובמקום `1/n` המקדמים קטנים שם כמו `1/n^2`. כך עושים בספקים אמיתיים, כדי שלא יפריעו לרדיו.״ No answer equals a number in the text.

### SIMULATION BRIEF — type `mm-fourier-series`: ״צלילים, קפיצה ומיתר״
- **Controls.** Three tabs, one task in each.
  Tab ״צלילים״: six vertical bars, for `b_1` to `b_6`, each −1.0…1.0, snap 0.1; the hand drags the top of a bar (44 px wide each, 100 px for 1.0). Keys: ← → choose a bar, ↑ ↓ move it; − and + for the chosen bar. Button ״השמיעו״ (the rule of §0: `acadTone`, 1.2 s, `ω/2π` = 330 Hz; a line runs along the wave and the button reads ״מתנגן״); button ״איפוס״.
  Tab ״קפיצה״: the slider ״צלילים״, 1…20, − and + (tones 1, 3, 5 …: the text says ״צלילים של הגל הריבועי״), and the slider ״משך המעבר״, 0…20 % of T, step 2.5, − and +.
  Tab ״מיתר״: the string, 60 cm; one drag for the point of the pluck (1…59 cm), one for the finger that touches (1…59, or off, at its rest beside the string), snap 1 cm; button ״פרטו״. Keys: Tab chooses, arrows move by 1 cm; − and + for the chosen hand.
  **Before the prediction is answered** tab ״קפיצה״ shows the square wave, the sum of four tones and the bump marked with a bracket: no slider, no number.
- `desc` (draft): ״בלשונית ״צלילים״ גוררים שישה עמודים, אחד לכל צליל, ורואים את הגל שהם יוצרים יחד לאורך שני מחזורים. אפשר גם להשמיע אותו, אבל אין צורך בכך. בלשונית ״קפיצה״ בונים גל ריבועי מהצלילים שלו, ובוחרים כמה צלילים לקחת. ״משך המעבר״ הופך את הקפיצה לשיפוע ישר. ״חריגה״ היא כמה הסכום עולה מעל הגל, באחוזים מגובה הקפיצה. בלשונית ״מיתר״ בוחרים איפה לפרוט, ואיפה לגעת קלות באצבע השנייה. הנגיעה מחלישה כל צליל שהמיתר נע בו באותו מקום. אחרי הפריטה המיתר מצויר מוגדל, ולידו כתוב פי כמה.״
- **Computes.** Tab 1: `Σ b_n sin(nωt)` over two periods; the period of the sum from **every** bar that is not 0 (their common divisor); the scale of the sum is ±1.5, ±3 or ±6, the smallest that holds it, with the number on the axis. Tab 2: a wave that goes from −1 to 1 along a straight line in the share τ/T of the period: tone n of the square wave times `sin x/x`, `x = nπτ/T` (the factor of the problem's step 5; at τ = 0 it is 1), the first N odd tones; the overshoot is (largest value − 1)/2, in percent of the jump, one decimal, and −0.0 is printed as 0.0 (`calc/l1.js`). Tab 3: `A_n = sin(nπp/60)/n²`, n = 1…12; a touch at q weakens tone n by `e^{−25·sin²(nπq/60)}`; the lowest tone left is the lowest that has at least a fifth of the strongest; the string is silent when the strongest is under 0.004. The string is drawn as the sum of the modes, each `cos(nω't)` with the damping `e^{−0.15nω't}`, slowed about 300 times, and enlarged so that its largest reach is as high as the pluck was: chip ״מוגדל פי 11״, with the real number (11 at the recipe; `calc/l1.js`).
- **Shows.** Tab 1: the bars, below them the sum over 0…2T, a bracket ״T״ over the first period. Tab 2: the wave thin (square or with slopes), the sum bold, the bump enlarged in an inset (×4), one reading, ״חריגה״. Tab 3: the string and its nodes, the two hands, below it bars for tones 1…12.
- **Prediction** (first; tab ״קפיצה״). ״בתמונה גל ריבועי, ועליו הסכום של 4 הצלילים הראשונים שלו. ליד הקפיצה הסכום חורג מעבר לגל. מוסיפים עוד ועוד צלילים. מה יקרה לחריגה הזאת?״ — ״היא תקטן בהדרגה, עד שתיעלם״ · ״היא תגדל, כי נוספים עוד ועוד גלים״ · **״הגובה שלה יישאר, והיא תהיה צרה יותר״** · ״היא תתפשט לאורך הגל, ותהיה נמוכה יותר״.
  Why: ״החריגה נשארת בערך 9% מגובה הקפיצה, בין שלוקחים 4 צלילים ובין שלוקחים 20. אבל היא נדחקת אל הקפיצה ונעשית צרה יותר ויותר. לכן הטור מתקרב לגל בכל נקודה, ובכל זאת אף סכום סופי אינו צמוד אליו בכל הנקודות יחד. לתופעה קוראים על שם גיבס.״ After the answer N runs from 4 to 20, one tone each 0.25 s, and the bracket on the bump stays with it; the end: N = 20, the reading ״חריגה 9.0% מהקפיצה״ (9.2 at 4 tones). Reduced motion: the end state at once, the sum of 4 tones thin behind it.
- **Missions.**
  1. `hidden` (tab ״צלילים״) — ״בנו גל שחוזר על עצמו רק אחרי `T` שלם, בלי להשתמש בצליל 1.״ Done on release: `b_1 = 0`, at least two bars that are not 0, none of them under 0.2 in size, and their numbers have no common divisor. Recipe: `b_2 = b_3 = 0.5`. 21 of the 63 on/off patterns pass (`calc/missions.js`); of pairs 2+3, 3+4, 2+5, 3+5, 4+5, 5+6; a bar may stand anywhere from 0.2 up (30 px a side round 0.5). Fails: 2 alone (chip ״הגל הזה חוזר כבר אחרי T/2״), 2 with 4 (the same), 3 with 6 (״כבר אחרי T/3״), any bar on 1 (״צליל 1 פועל. החזירו את העמוד הראשון ל־0״), a bar that is not 0 and under 0.2, as 2 and 4 with 3 at 0.1: the period is already T, but nobody sees it (״צליל 3 חלש מדי. הגדילו אותו ל־0.2 לפחות״).
     Hint: ״צליל 2 חוזר אחרי T/2, וצליל 3 אחרי T/3. מתי שניהם חוזרים יחד?״ Why: ״לבדו כל אחד מהם חוזר מהר יותר, אבל יחד הם נפגשים רק אחרי `T` שלם. לכן ω שייכת למחזור, ולא דווקא לצליל שקיים בו. טלפון ישן אינו מעביר את הצליל הראשון של קול נמוך, ובכל זאת שומעים את הגובה הנכון.״ (A telephone line carries 300 to 3400 Hz; a man's voice starts at some 90 to 155: §7.)
  2. `edge` (tab ״קפיצה״) — ״גל שעובר מ־1− ל־1 בתוך 10% מהמחזור מסתפק ב־4 צלילים: החריגה כבר 2.0% או פחות. כמה צלילים לפחות דרושים לגל שעובר פי 4 מהר יותר, בתוך 2.5%?״ Done on release: passage 2.5 %, 16 tones. The fewest tones for an overshoot of 2.0 % or less, as printed: 2, 4, 8 and 16 at 20, 10, 5 and 2.5 % (1.6, 1.9, 2.0, 2.0 %), and more tones never bring it back over 2.0. Both sliders have few places (20 and 9), so an exact answer is allowed (H-18). Fails: 8 tones (6.6 %; chip ״החריגה 6.6%: הסכום עוד לא עולה מהר כל כך״); 15 (2.4 %, the same chip with its number); 20 (1.2 %; chip ״מספיק. אפשר גם בפחות״); passage 0 with any number (9.0 % and more; chip ״זו קפיצה ממש. בחרו מעבר של 2.5%״); any other passage (chip ״המעבר צריך להימשך 2.5%״).
     Hint: ״בדקו קודם מעבר של 5%. פי כמה הוא מהיר יותר, ופי כמה צלילים הוא צריך?״ Why: ״מעבר מהיר פי 4 דורש פי 4 צלילים. צליל גבוה חלש פי `n`, אבל משתנה מהר פי `n`, ולכן כל צליל מוסיף למעבר בערך אותו שיפוע. ובקפיצה ממש, שעוברת בזמן 0, שום מספר אינו מספיק. קצר בזמן דורש תדירויות גבוהות: בשיעור הרביעי זה יהיה משפט.״
  3. `fifth` (tab ״מיתר״) — ״געו במיתר קלות, במקום כלשהו בין 15 ל־45 cm, ופרטו כך שהצליל הנמוך ביותר שנשאר יהיה צליל 5.״ Done: after ״פרטו״, the touch between 15 and 45, the lowest tone left is 5. Recipe: touch at 24 cm, pluck at 6. With this pluck, or one in the middle, a touch at 23 to 25 or 35 to 37 cm passes (8 px a side); 298 of 1829 settings, no pluck at 12, 24, 36 or 48. Fails: a touch at 30 cm (tone 2 is left), at 20 or 22 (tone 3), at 26 (tone 7); a touch at 24 and a pluck at 12, the point ״של צליל 5״ (chip ״המיתר דומם: פרטתם במקום שבו צליל 5 עומד״); a touch at 12 (chip ״געו בין 15 ל־45 cm״). Chip of every other failure: ״הצליל הנמוך שנשאר: 3״, with its number.
     Hint: ״מגע עוצר כל צליל שהמיתר נע בו באותה נקודה. איפה עומד צליל 5?״ Why: ״הנגיעה משאירה רק את מי שעומד, או כמעט עומד, במקום שבו נגעתם. הפריטה מעוררת רק את מי שנע במקום שבו פרטתם. צליל 5 עומד כל 12 cm. ליד 24 cm הוא כמעט אינו נע, וצלילים 1 עד 4 נעים. גיטריסטים וכנרים מפיקים כך צלילים גבוהים וחלקים, בלי ללחוץ על המיתר.״
- **Not printed before found:** ״9%״; 8 and 16 tones (4 is printed in the mission); ״12, 24, 36, 48״; which pairs hide tone 1.
- **Model line.** Tab 1 `kit.m('f = Σ bₙ sin nωt')`; tab 2 `kit.m('f ≈ (4/π) Σ (sin x / x)·sin(nωt)/n')` with `kit.m('x = nπτ/T')`; tab 3 `kit.m('Aₙ ∝ sin(nπp/L)/n²')`.
- **Runs, and what is kept.** ״פרטו״: 6 s, then the string stands and the bars stay; with reduced motion the string's two extremes and the bars at once. `K.keep`: the six bars; N and the passage; both places and the last pluck.
- **Start.** Opens on ״קפיצה״ with the prediction. After it: 4 tones, passage 0. Tab ״צלילים״: `b_1` = 1.0, the rest 0. Tab ״מיתר״: pluck at 30 cm, no touch.
- **Reference.** `calc/l1.js`, `calc/missions.js 1`.

### THEORY ANIMATION
Chapter B's arrows in a chain: arrows of length 4/π, 4/3π, 4/5π, 4/7π, each on the tip of the one before, turning at ω, 3ω, 5ω, 7ω; a horizontal line carries the height of the last tip to the graph on the right, which writes the wave. One period in 5 s, twice. Then the whole wave stands, with the square wave thin behind it. Reduced motion: the chain at t = T/8 and the finished wave. The end of the chain is the only place where the bump is seen, and the caption does not speak of it. The same chain, with kicks in place of tones, is the picture of lesson 5.

**`enrich`: ״מכונה שמנבאת את הים״.** ״הגאות עולה ויורדת בגלל הירח והשמש. בשנות השבעים של המאה ה־19 בנה ויליאם תומסון, לימים לורד קלווין, מכונה שחוזה אותה. לכל צליל של הגאות היה בה גלגל משלו, וחוט אחד שעבר על כולם חיבר את התנודות וצייר על נייר את גובה הים, שנה שלמה בכמה שעות.
אבל זה אינו טור פורייה במובן של השיעור. הצליל העיקרי של הירח חוזר כל 12.42 שעות, וזה של השמש כל 12.00 שעות. ולגאות יש עוד צלילים רבים, בתדירויות שאינן כפולות של תדירות אחת. לכן היא אינה חוזרת אף פעם בדיוק על עצמה. שני הצלילים יוצאים מהקצב וחוזרים אליו כל 14.8 ימים: אז, סמוך לירח מלא או לירח חדש, הגאות חזקה במיוחד. מכונות כאלה חישבו גם את שעות השפל לנחיתה בנורמנדי, ב־1944.״
(Sources in §7: the machine of 1872, ten tones, a year in about four hours; the predictions for June 1944. 14.8 days: `calc/l1.js`.)

---

## 2. `mm-fourier-coefficients` — איך מוצאים את המקדמים?

**One idea:** two different tones are perpendicular: their product averages to zero. So a coefficient is a projection. Multiply by the tone you look for, average, and only it is left; and the energy is the sum of the squares.
**Sub (catalogue):** היטל: aₙ = (2/T)∫f(t) cos nωt dt.
**Time:** theory 8.8 · simulation 11 · example and quiz 6 · problem 6.

### Theory (draft)

**[2.1] Hook (43 w, 0 f)** אנטנה של רדיו קולטת מאות תחנות בבת אחת. כולן מתחברות בחוט לגל אחד, מתח אחד שמשתנה בזמן. ובכל זאת מסובבים כפתור, ושומעים רק תחנה אחת. איך מוציאים צליל אחד מתוך סכום? זו גם השאלה שנשארה לנו: כמה יש מצליל 3 בגל של הקלרינט?

**[2.2] לכפול ולמצע (75 w, 8 f)** כופלים את הגל בצליל שמחפשים, ובודקים מה הממוצע של המכפלה על מחזור שלם. ננסה קודם על צלילים בודדים. צליל כפול עצמו הוא ריבוע. הוא אינו שלילי אף פעם, והממוצע שלו `\tfrac12`. ומה בשני צלילים שונים? לפעמים הם באותו סימן, ולפעמים בסימנים הפוכים. מזהות טריגונומטרית:

MLINE 2\cos\alpha\cos\beta=\cos(\alpha-\beta)+\cos(\alpha+\beta)

אם `\alpha=n\omega t` ו־`\beta=k\omega t`, שני האיברים מימין הם שוב צלילים, ומשלימים בזמן `T` מספר שלם של סיבובים. הממוצע של כל אחד מהם 0. לכן, כאשר `n\neq k`:

MLINE \langle\cos n\omega t\,\cos k\omega t\rangle=0

כך גם בשני סינוסים שונים, וגם בסינוס ובקוסינוס, אפילו באותו `n`.

**[2.3] רק הוא נשאר (42 w, 7 f)** בוחרים צליל אחד, `n`, וכופלים בקוסינוס שלו את כל הטור. בממוצע כל השאר מתאפס, ונשאר רק `a_n` כפול `\tfrac12`. לכן `a_n` הוא פעמיים הממוצע של המכפלה:

FBOX a_n=\frac{2}{T}\int_0^T f(t)\cos n\omega t\,dt | מקדם הוא היטל | T, המחזור | n, מספר הצליל; ב־b_n כותבים סינוס במקום קוסינוס

ובשביל `n=0` הקוסינוס הוא 1, ויוצא פעמיים הממוצע של `f`. לכן בתחילת הטור עומד `a_0/2`.

**[2.4] פונקציה היא חץ (57 w, 2 f)** בפרק הקודם מצאנו רכיב של חץ במכפלה אחת, כי הצירים היו ניצבים. זה בדיוק מה שעשינו עכשיו. חשבו על `f` כרשימה של ערכים, אחד לכל רגע. זה חץ עם אינסוף רכיבים. במכפלה סקלרית כופלים רכיב ברכיב ומחברים, וכאן החיבור הוא אינטגרל.

| חץ | פונקציה |
|---|---|
| `\vec v\cdot\vec w` | `\int_0^T f\,g\,dt` |
| צירים ניצבים | צלילים שונים |
| רכיב: הצל על ציר | מקדם |

לכן כל מקדם נמצא לבדו. מי שמצא את `a_1` לא יצטרך לתקן אותו כשיגלה שיש גם צליל 7.

**[2.5] ex-block: הגל הריבועי (74 w, 8 f)**
1. הגל אי־זוגי: הוא הופך סימן כשהופכים את הזמן. לכן בכפל בקוסינוס שני הצדדים מתקזזים, ו־`a_n=0`.
2. צליל 1: המכפלה בסינוס היא `|\sin\omega t|`, שורה של גבעות. השטח של גבעה אחת הוא 2, ורוחבה `\pi`. לכן הממוצע הוא `2/\pi`, ו־`b_1=4/\pi=1.273`.
3. צליל 2: כל עוד הגל שווה 1, צליל 2 משלים סיבוב שלם. הממוצע 0, ו־`b_2=0`.
4. צליל 3: בחצי מחזור הוא משלים סיבוב וחצי. הסיבוב השלם מתקזז, ונשאר שליש מהשטח: `b_3=4/3\pi`.

בדיקה: כך נולד הטור `1,\tfrac13,\tfrac15` של השיעור הקודם.

ANIM anim-mm-fourier-coefficients | הגל הריבועי כפול צליל 2 וכפול צליל 3: השטח שמעל הציר מול השטח שמתחתיו

**[2.6] פיתגורס (52 w, 4 f)** באורך של חץ, `v^2=v_x^2+v_y^2`, כי הרכיבים ניצבים. אותו דבר בפונקציות. מעלים את הטור בריבוע וממצעים, וכל המכפלות המעורבות מתאפסות:

FBOX \langle f^2\rangle=\frac{a_0^2}{4}+\frac12\sum_{n=1}^{\infty}\left(a_n^2+b_n^2\right) | האנרגיה היא סכום הריבועים | \langle f^2\rangle, הממוצע של ריבוע הגל | a_n\,b_n, המקדמים

אם `f` היא מתח על נגד, `\langle f^2\rangle` פרופורציוני להספק. כל צליל מביא הספק משלו, בלי לשאול מי עוד נמצא שם. בגל הריבועי `\langle f^2\rangle=1`, וצליל 1 לבדו מביא 0.811 מזה.

**[2.7] mis-block (40 w, 0 f)** ״שני צלילים יכולים להחליש זה את זה, כמו בהתאבכות.״ בהתאבכות שני הגלים בעלי אותה תדירות, ולכן הממוצע של המכפלה שלהם תלוי בהפרש המופע: חיובי, שלילי או 0. בשתי תדירויות שונות יש רגעים חזקים ורגעים חלשים, אבל בממוצע ההספקים פשוט מתחברים.

**[2.8] שני היטלים במכה אחת (52 w, 5 f)** כדי לתפוס צליל במופע כלשהו צריך גם קוסינוס וגם סינוס. מספר מרוכב מחזיק את שניהם:

MLINE a_n-ib_n=\frac{2}{T}\int_0^T f(t)\,e^{-in\omega t}\,dt

למה מינוס? ב״נוסחת אוילר״ הבטחנו שכל אות הוא סכום של חצים מסתובבים. הכפל ב־`e^{-in\omega t}` מסובב את כולם אחורה. החץ שמסתובב ב־`n\omega` נעצר, וכל האחרים ממשיכים להסתובב ומתמצעים ל־0. המספר `a_n-ib_n` הוא החץ של צליל `n`: אורכו המשרעת, וזוויתו המופע.

**[2.9] בדיקות, ומה הלאה (34 w, 5 f)** יחידות: `dt/T` הוא מספר טהור, ולכן ל־`a_n` יש היחידות של `f`. מקרה גבול: אם `f=\cos3\omega t`, יוצא `a_3=1`, וכל האחרים 0. והרדיו? הוא כופל את המתח של האנטנה בצליל שהוא מייצר בעצמו, וממצע. סיבוב הכפתור משנה את הצליל הזה.

> `[2.2]` The mean over a whole period is what makes the zero exact. Over another time it is only small; how small is lesson 4's question, and no sentence here says "always 0".
> `[2.4]` ״בדיוק מה שעשינו״: the unit arrow of tone n is `√(2/T)·cos nωt`, hence the 2. If a reader asks: the note may stand in the table's caption, not in the text.
> `[2.5]` step 1: the shift of the origin is the same as in lesson 1 (the wave jumps up at t = 0).
> `[2.6]` The name is Parseval's; ״פיתגורס״ is what the course says, and the glossary has both.
> `[2.9]` A real receiver multiplies by a neighbouring tone first and by a second one later (superheterodyne, from memory). ״כופל … וממצע״ is true of the principle; ״מייצר בעצמו״ stays.

**Not to print in the theory (M-2):** what a delay does to the arrows, and that tone n turns n times as much; that one tone alone cannot fix a delay; that the shape changes while the lengths do not (״צורה״).

**`example` above the quiz: ״אות חלש פי מאה מהרעש״.** ״במעבדה מאירים גז בלייזר שמהבהב 1000 פעמים בשנייה, ומודדים אור חלש שחוזר ממנו. מתח הגלאי הוא סכום: האות, 1.0 μV ב־1000 Hz; זמזום מהחשמל, 1000 μV ב־50 Hz; ורעש אקראי שפיזורו 100 μV בכל קריאה, 10,000 קריאות בלתי תלויות בשנייה.״
1. ״כופלים בצליל של 1000 Hz, באותו מופע, ולוקחים פעמיים הממוצע במשך שנייה. מה נשאר מהאות?״ → 1.0 μV, המשרעת שלו.
2. ״ומה נשאר מהזמזום, שחזק ממנו פי 1000?״ → 0. ״בשנייה אחת שני הצלילים משלימים מספר שלם של סיבובים, ולכן הם ניצבים.״
3. ״ומהרעש?״ → ״הוא אינו צליל, והממוצע שלו קטן לאט: פי שורש של מספר הקריאות. אחרי שנייה נאספו 10,000 קריאות, והפיזור ירד פי 100, ל־1.0 μV. (כפול `\sqrt2`, כי כופלים בצליל ופי 2.) התוצאה מפוזרת אפוא ב־1.4 μV, יותר מהאות. אחרי 100 שניות ב־0.14 μV.״ ״מכשיר כזה נקרא מגבר נעילה. במעבדות רבות יש אחד.״

**Quiz (6).**
1. ״`f=3\cos\omega t+4\sin2\omega t`. מה הממוצע של `f\sin2\omega t` על מחזור?״ — ״4״ (the half forgotten) · **״2״** · ״3.5״ (the mean of the two) · ״0״ (all products vanish). Explain: ״צליל 1 ניצב ומתאפס. צליל 2 כפול עצמו נותן בממוצע `\tfrac12`, ולכן 4 כפול חצי. המקדם הוא פעמיים הממוצע הזה.״
2. ״איזה זוג אינו ניצב, על מחזור שלם?״ — ״1 ו־`\cos3\omega t`״ (a constant is not a tone) · ״`\sin\omega t` ו־`\cos\omega t`״ (the same frequency) · **״`\cos\omega t` ו־`\cos^3\omega t`״** · ״`\sin2\omega t` ו־`\sin3\omega t`״. Explain: ״המכפלה כאן היא `\cos^4\omega t`, והיא אינה שלילית אף פעם. בתוך `\cos^3\omega t` מסתתר צליל 1.״
3. ״מתח של 3 V קבוע, ועליו צליל שמשרעתו 4 V. מהו `\langle f^2\rangle`, ביחידות V²?״ — ״25״ (3-4-5, without the half) · ״49״ (squares the sum) · ״12.5״ (half of everything) · **״17״**. Explain: ״הקבוע מביא `3^2`, והצליל `\tfrac12\cdot4^2=8`. החצי שייך רק לצלילים.״
4. ״גל מקיים `f(-t)=f(t)`. מה בטוח בטור שלו?״ — **״אין בו סינוסים״** · ״אין בו קוסינוסים״ · ״אין בו צלילים זוגיים״ (even function, even tones) · ״הממוצע שלו הוא 0״ (symmetric means balanced). Explain: ״סינוס הופך סימן כשהופכים את הזמן, והגל לא. בכל מכפלה כזאת שני הצדדים מתקזזים. הקבוע יכול להיות כל מספר.״
5. ״מקלט כופל את האות של תחנה בצליל באותה תדירות בדיוק, אבל מאוחר ממנו ברבע מחזור. מה הממוצע?״ — ״חצי מהמשרעת״ (the usual half) · ״רבע מהמשרעת״ (a quarter gives a quarter) · **״0״** · ״כמו בלי האיחור, כי התדירות נכונה״. Explain: ״סינוס וקוסינוס של אותה תדירות ניצבים. לכן מקלט כופל בשניהם, ומחבר את הריבועים.״
6. ״בגל שממוצעו 0 נמצא `\langle f^2\rangle=10`. צליל 1 שלו במשרעת 4, ומלבדו יש עוד צליל אחד בלבד. מה המשרעת שלו?״ — ״6״ (10 − 4) · **״2״** · ״`\sqrt2`״ (the half forgotten) · ״4״ (shares alike). Explain: ״צליל 1 מביא `\tfrac12\cdot16=8`. נשארו 2, וזה `\tfrac12A^2`. פיתגורס יודע שמשהו חסר, עוד לפני שיודעים איפה.״

**Guided problem: ״ממתח חילופין למתח ישר״.** ״בשקע שבקיר המתח הוא `V_0\sin\omega t`, עם `V_0=325` V ו־50 מחזורים בשנייה. מיישר הופך כל חצי שלילי לחיובי, ויוצא ממנו `|V_0\sin\omega t|`: שורה של גבעות. כמה מזה הוא באמת מתח ישר, וממה עשוי השאר?״

| # | Question | unit | answer | tol | Arithmetic; wrong routes |
|---|---|---|---|---|---|
| 1 | ״כמה פעמים בשנייה חוזר על עצמו הגל שיוצא מהמיישר?״ | Hz | 100 | 1 | every hill is the same. **slip 50**: ״החצי השני נראה עכשיו בדיוק כמו הראשון. מתי הגל חוזר?״ |
| 2 | ״מה המתח הישר, הקבוע שבטור?״ | V | 207 | 2 | 2·325/π (the mean of \|sin\| is 2/π). **slip 414**: ״זה `a_0`. הקבוע הוא חצי ממנו.״ **slip 162.5**: ״הממוצע של סינוס על גבעה הוא `2/\pi`, לא חצי.״ |
| 3 | ״מה המקדם של הקוסינוס ב־100 Hz? בגבעה אחת `x=\omega t` עובר מ־0 ל־`\pi`, ולכן `\tfrac2T\int\ldots dt` הוא `\tfrac2\pi\int\ldots dx`. השתמשו ב־`\int_0^{\pi}\sin x\cos2x\,dx=-\tfrac23`.״ | V | −138 | 1.5 | (2/π)·325·(−2/3). **slip 138**: ״הגודל נכון. מה הגל עושה ברגע `t=0`: שיא או שפל?״ **slip −69**: ״זה הממוצע של המכפלה. המקדם הוא פעמיים הממוצע.״ |
| 4 | ״איזה חלק מ־`\langle f^2\rangle` אינו נמצא בקבוע? ענו באחוזים.״ | % | 18.9 | 0.4 | 1 − 207²/(325²/2) = 1 − 8/π². **slip 81.1**: ״זה החלק של הקבוע.״ **slip 59.5**: ״היישור אינו משנה את הריבוע. הממוצע של `V_0^2\sin^2\omega t` הוא חצי מ־`V_0^2`.״ |
| 5 | ״ומתוך השארית הזאת, איזה חלק נמצא בצליל של 100 Hz? ענו באחוזים.״ | % | 95 | 1.5 | ½·138²/(52,800 − 42,800) = 95.2 %. **slip 190**: ״יותר מהכול? החצי של הצליל חסר.״ |

Step 2's explain: ״השטח של גבעה אחת הוא 2, ורוחבה `\pi`. לכן הממוצע הוא `2/\pi` מהשיא.״ Step 3's: ״הצליל של 100 Hz הוא `\cos2x`. המינוס אומר שברגע `t=0`, כשהגל בשפל, גם הצליל בשפל.״ Step 5's: ״כמעט כל מה שמפריע נמצא בצליל אחד. לכן ספק כוח צריך לסנן היטב 100 Hz, וכל השאר כמעט הולך מאליו.״ Steps 2 to 5 use 325 and the printed answers. No answer equals a number in the text.

### SIMULATION BRIEF — type `mm-fourier-coefficients`: ״חץ וצל, צליל אחר צליל״
- **Controls.** Three tabs, one task in each.
  Tab ״איחור״: the slider ״איחור״, 0…95 % of T, step 5, − and +.
  Tab ״קופסה״: six buttons in one row for the tone, ״1״…״6״ (`aria-label` ״צליל 3״); a direction, dragged round the plane of that tone, step 5° (keys ← →; − and +); the button ״הוציאו מהקופסה״; the button ״הקופסה מחדש״ (the same box, full again).
  Tab ״צורה״: three small planes for tones 1, 2, 3; the arrow of tone 1 stands, those of 2 and 3 are turned, step 15°, lengths fixed. The hand takes an arrow anywhere in its plane; only the direction counts (keys: Tab chooses, ← → turn; − and +). The button ״זו הצורה״.
  **Before the prediction is answered** tab ״איחור״ shows three planes with an arrow in each, all at 0°, and the wave over one period with a bracket at T/4: no slider.
- `desc` (draft): ״לכל צליל יש מישור משלו, ובו חץ: אורכו המשרעת, וזוויתו המופע. בלשונית ״איחור״ שתי הקלטות של אותו גל. אחת מהן התחילה מאוחר יותר. בלשונית ״קופסה״ יש גל סגור, ואת החצים שלו לא רואים. בוחרים צליל וכיוון, והמד כופל את הגל בצליל הזה, ממצע ומכפיל ב־2: הוא קורא את הצל של החץ הנסתר על הכיוון שבחרתם. ״הוציאו מהקופסה״ מחסר מהגל את מה שהמד קרא. בלשונית ״צורה״ מסובבים חצים בלי לשנות את אורכם, ורואים מה קורה לגל. כשהצורה מוצאת חן בעיניכם, לחצו על ״זו הצורה״.״
- **Computes.** The reading for tone n in direction φ is `2⟨f cos(nωt+φ)⟩ = A cos(φ₀ − φ)`, by the sum over 720 points of the wave (as the text says it), not by the known arrow. The place of a reading is drawn as a dot at that distance along the direction (backwards when negative): turning the direction, the dots lie on a circle whose diameter is the hidden arrow. Taking out subtracts `m·cos(nωt+φ)` from the wave; at a reading that prints 0.00 nothing is taken out and the chip says ״בכיוון הזה אין מה להוציא״ (tone 3 reads 0.00 at 0°: a good trap, it stays). Box: tones 1 (1.00 at −50°), 3 (0.60 at −90°), 5 (0.40 at 150°), `calc/l2.js`. A recording that starts τ later has its arrow n turned by `+360°·nτ/T`.
- **Shows.** The planes with their arrows. Tab ״קופסה״: the direction as a line, the shadow on it as a thick segment, the dots; below it the product over one period, area above the axis and below it in two hatchings, and a bar ״נשאר״, in percent of `⟨f²⟩` at the beginning. Tab ״צורה״: the wave, live, with two dashed lines at ±1.40, and `⟨f²⟩`; the reading ״שיא״ appears with the button and goes when an arrow is turned.
- **Prediction** (first; tab ״איחור״). ״הגל הזה עשוי מצלילים 1, 2 ו־3. החצים שלהם מצוירים. מקליטים אותו שוב, אבל לוחצים על הכפתור רבע מחזור מאוחר יותר. איך ייראו החצים הפעם?״ — ״אותם חצים בדיוק, כי זה אותו גל״ · ״האורכים ישתנו, כי הגל מתחיל עכשיו מגובה אחר״ · ״כל החצים יסתובבו יחד, ברבע סיבוב״ · **״כל חץ יסתובב בזווית אחרת, באותו אורך״**.
  Why: ״ברבע מחזור של הגל צליל 1 מספיק להסתובב ברבע סיבוב, צליל 2 בחצי סיבוב וצליל 3 בשלושה רבעים. האורכים אומרים ממה עשוי הגל, והם אינם תלויים ברגע שבו התחלתם. הזוויות אומרות מתי.״ After the answer the bracket slides from 0 to 25 % in 2.5 s and the arrows turn with it; the end: 90°, 180°, 270°, the first positions in outline. Reduced motion: that end state at once.
- **Missions.**
  1. `empty` (tab ״קופסה״) — ״הוציאו מהקופסה את כל הצלילים שבה, עד שיישאר בה פחות מ־1.0% מהאנרגיה.״ Done: the bar, as printed, below 1.0 %. Recipe: tone 1 in the direction 310°, tone 3 at 270°, tone 5 at 150°, each taken out (0.0 %); or every tone at 0° and again at 90°. One step of 5° beside each direction still passes (0.8 %): 9 px a side at the rim of a plane of radius 70 px. Fails: every tone taken out once, at 0° (64.9 %; chip ״הוצאתם מכל צליל רק את הצל שעל כיוון אחד. מה נשאר בניצב לו?״); tones 1 and 3 only (10.5 %; chip ״נשארו 10.5%: יש שם עוד צליל״); each 15° beside the direction (6.7 %).
     Hint: ״סובבו את הכיוון. מתי הצל ארוך ביותר? ומתי הוא נעלם?״ Why: ״צל על כיוון אחד אינו מספר מה יש בניצב לו, ולכן לכל צליל דרושים שני צלים, או כיוון אחד שפונה בדיוק לאורך החץ. קל יותר למצוא את הכיוון שבו הצל נעלם, ולפנות ממנו ב־90°. ופיתגורס הוא רואה החשבון: הוא יודע כמה עוד חסר.״
  2. `late` (tab ״איחור״) — ״עכשיו גל אחר, עם צלילים 2, 4 ו־5. ההקלטה השנייה שלו התחילה מאוחר יותר. בכמה אחוזים מהמחזור?״ Two arrows in each plane: the first recording's full, the second's in outline; the slider delays the first. Done on release: all three pairs within 20°, which only 35 % gives (0° there, 90° at the places beside it). The slider has 20 places, so an exact one is allowed (H-18). Fails: 85 %, where tones 2 and 4 fit exactly and 5 is opposed (chip ״צלילים 2 ו־4 מתאימים. מה עם צליל 5?״); 10 %, where tone 4 alone fits; a drag that watches tone 2 only.
     Hint: ״צליל 2 מתאים פעמיים בכל מחזור. מי יבחר בין שתי האפשרויות?״ Why: ״צליל אחד חוזר על עצמו, ולכן הוא מודד איחור רק עד כדי מחזור שלם שלו. צליל 2 התאים גם ב־35% וגם ב־85%. רק צליל 5 הכריע. כך עובד גם מד מרחק בלייזר: הוא שולח אור שמהבהב בכמה תדירויות, ומשווה זוויות.״
  3. `low` (tab ״צורה״) — ״שלושת הצלילים מגיעים לשיא יחד, והגל עולה עד 2.00. סובבו את החצים, בלי לשנות אורכים, כך שהגל לא יעבור את 1.40 לשום צד. כשמצאתם, לחצו ״זו הצורה״.״ Done **on the button only**, never while an arrow turns: peak, as printed, ≤ 1.40. Recipe: tone 3 at 180°, tone 2 at 0° (1.25). 30 of 576 settings: tone 2 within one step of 0° or 180°, tone 3 within two steps of 180° (17 and 29 px a side at a rim of 44 px; at 1.30, the first version's line, tone 2 had 5.8 px). Fails: tone 2 at 180° and tone 3 at 0° (2.00, downwards; chip ״השיא עבר למטה: 2.00״); both at 90° (1.80); 120° and 240°, spread evenly (1.80); tone 3 at 180° with tone 2 at 45° (1.51) or 90° (1.57). Chip: ״השיא 1.80״.
     Hint: ״מי מהצלילים יכול להתנגד לצליל 1 גם בשיא וגם בשפל?״ Why (the first number is the learner's own peak): ״השיא ירד מ־2.00 ל־1.25, ו־`\langle f^2\rangle` נשאר 0.75: האורכים לא השתנו. צליל 3 מתהפך יחד עם צליל 1, ולכן הוא יכול לקצץ גם את השיא וגם את השפל. צליל 2 זהה בשניהם, ועוזר רק באחד. אותם צלילים, אותה אנרגיה, צורה אחרת: הצורה כתובה גם בזוויות.״
- **Not printed before found:** 90°, 180°, 270°; the arrows of the box (only their dots); 35 %; that tone 3 must oppose; the peak before the button.
- **Model line.** ״קופסה״: `kit.m('A₃ = 2⟨f cos(3ωt + φ)⟩')` and beside it the reading; ״איחור״: `kit.m('φₙ → φₙ + n·360°·τ/T')` only after the prediction; ״צורה״: `kit.m('⟨f²⟩ = 0.75')`.
- **What is kept** (`K.keep`): the delay; everything taken out of the box, the dots, the tone and the direction; the two arrows of ״צורה״ and whether they were judged. No run of the learner's own: every picture answers at once.
- **Height.** The box tab with its controls is 475 px at 390 and 644 at 320: hence the tones in one row and the short names (H3-18).
- **Start.** Opens on ״איחור״ with the prediction. Tab ״קופסה״: tone 1, direction 0°, bar 100 %. Tab ״צורה״: all three at 0°.
- **Reference.** `calc/l2.js`, `calc/missions.js 2`.

### THEORY ANIMATION
The square wave over one period, in outline. Above it tone 2 is laid, the product is filled, area above the axis and below it in two hatchings, and the two areas slide together: nothing is left. Then tone 3: a third is left. 8 s. Under the picture ״הממוצע: 0״ and ״הממוצע: 0.21״ (2/3π). Reduced motion: both products side by side, filled.

**`enrich`: ״תמונה שזורקים ממנה כמעט הכול״.** ״תמונה בטלפון בנויה מנקודות. בשיטת JPEG מחלקים אותה לריבועים של 8 על 8 נקודות. כל ריבוע הוא 64 מספרים, כלומר חץ עם 64 רכיבים. עכשיו מסובבים את הצירים. במקום ציר לכל נקודה לוקחים 64 צירים ניצבים אחרים: גלים של קוסינוס, לרוחב ולגובה, מהאיטי ביותר עד המהיר ביותר.
שום דבר לא הלך לאיבוד, אבל משהו השתנה. בתמונה של שמיים או של פנים כמעט כל האורך של החץ נמצא בכמה רכיבים בודדים. את השאר מעגלים, ורבים מהם הופכים ל־0. ומה גודל הטעות? פיתגורס עונה: סכום הריבועים של מה שנזרק. לכן רואים אותה דווקא ליד אותיות וקווים חדים. שם יש קפיצות, וקפיצה צריכה הרבה צלילים.״

---

## 3. `mm-fourier-transform` — התמרת פורייה: מזמן לתדירות

**One idea:** what does not repeat has a period without end: its lines close up into a density of tones, the spectrum. And the spectrum of a dying oscillation is the resonance curve of chapter C, all of it, from one kick.
**Sub (catalogue):** F(ω) = ∫f(t) e^(−iωt) dt, ספקטרום.
**Time:** theory 8.7 · simulation 11 · example and quiz 6 · problem 6.

### Theory (draft)

**[3.1] Hook (40 w, 0 f)** בפרק ג׳ הרעדתם מסה על קפיץ, בכל פעם בתדירות אחרת, ובניתם את עקומת התהודה נקודה אחר נקודה. עכשיו נקישה אחת, ומניחים לה. המסה מתנדנדת, דועכת ונעצרת, ואינה חוזרת על עצמה. מאילו צלילים היא עשויה? ומה היא יודעת על העקומה ההיא?

**[3.2] הטור בחצים (45 w, 6 f)** קוסינוס הוא שני חצים שמסתובבים לצדדים מנוגדים, כל אחד באורך חצי. לכן כל טור הוא סכום של חצים `c_n\,e^{in\omega t}`, ו־`n` עובר עכשיו גם על המספרים השליליים: אלה החצים שמסתובבים לצד השני. כש־`n` חיובי, `c_n` הוא חצי מהחץ `a_n-ib_n` של השיעור הקודם. לכן לפני האינטגרל עומד 1 במקום 2:

MLINE c_n=\frac1T\int_0^T f(t)\,e^{-in\omega t}\,dt

**[3.2b] מחזור בלי סוף (59 w, 4 f)** נקיש על המסה, נחכה עד שתיעצר, ונקיש שוב, פעם בכל `T`. התנועה חוזרת, ויש לה טור. הקווים שלו עומדים בכפולות של `2\pi/T`. עכשיו נחכה פי 2. הקווים מצטופפים. ומה קרה לאינטגרל? בכל מחזור נוסף רק שקט, והשקט אינו תורם דבר. לכן `T\,c_n` תלוי בתדירות של הקו, ולא ב־`T`. כל הקווים עומדים על עקומה אחת:

FBOX F(\omega)=\int_{-\infty}^{\infty}f(t)\,e^{-i\omega t}\,dt | התמרת פורייה | \omega, התדירות; מעכשיו כל מספר, ולא רק כפולות | f(t), האות; השטח שמתחת ל־|f| סופי

ANIM anim-mm-fourier-transform | נקישות שמתרחקות זו מזו: הקווים מצטופפים תחת עקומה אחת שאינה זזה

**[3.3] צפיפות, והדרך חזרה (39 w, 6 f)** כשהקווים צפופים, ברצועה `d\omega` יש `T\,d\omega/2\pi` קווים, וכל אחד מביא `F/T`. ה־`T` מצטמצם, והסכום הופך לאינטגרל:

FBOX f(t)=\frac{1}{2\pi}\int_{-\infty}^{\infty}F(\omega)\,e^{i\omega t}\,d\omega | הדרך חזרה; בקפיצה היא נותנת את האמצע | \dfrac{d\omega}{2\pi}, רוחב הרצועה בהרץ

לכן `F` היא צפיפות, כמו בפרק ו׳: כמה יש מהאות לכל הרץ. היחידות שלה הן היחידות של `f` כפול שנייה.

**[3.3b] תדירות שלילית (15 w, 2 f)** כשהופכים את סימן התדירות, מתהפך הסימן של `i`. לכן לאות ממשי `F(-\omega)=F^*(\omega)`, ודי לצייר את הצד החיובי.

**[3.4] ex-block: דעיכה פשוטה (40 w, 7 f)** האות הוא 0 עד `t=0`, ומשם `e^{-\gamma t}`.
1. האינטגרל של מעריך הוא המעריך חלקי המקדם שלו, גם כשהמקדם מרוכב. ב־`t` גדול החץ כבר התכווץ ל־0, ונשארת רק ההתחלה: `F=\int_0^\infty e^{-(\gamma+i\omega)t}\,dt=\dfrac{1}{\gamma+i\omega}`
2. `|F|^2=\dfrac{1}{\gamma^2+\omega^2}`. השיא ב־`\omega=0`, והגובה יורד לחצי ב־`\omega=\gamma`.

בדיקה: דעיכה מהירה נותנת עקומה רחבה ונמוכה.

**[3.5] המסה שקיבלה נקישה (46 w, 10 f)** הנקישה נתנה לה מהירות `v_0`.
1. התנועה, מ״תנודות מרוסנות״: `x=\dfrac{v_0}{\omega_1}e^{-\gamma t}\sin\omega_1t`.
2. סינוס הוא הפרש של שני חצים, חלקי `2i`. לכן יש כאן שתי דעיכות כמו בדוגמה, ובמקום `\gamma` עומד פעם `\gamma-i\omega_1` ופעם `\gamma+i\omega_1`:

MLINE X=\frac{v_0}{2i\omega_1}\left(\frac{1}{\gamma+i\omega-i\omega_1}-\frac{1}{\gamma+i\omega+i\omega_1}\right)

3. מכנה משותף. במונה נשאר `2i\omega_1`, והוא מצטמצם. במכנה נשאר `(\gamma+i\omega)^2+\omega_1^2`. ומפרק ג׳, `\omega_1^2+\gamma^2=\omega_0^2`:

FBOX X(\omega)=\frac{v_0}{\omega_0^2-\omega^2+2i\gamma\omega} | הספקטרום של נקישה אחת | v_0, המהירות מיד אחרי הנקישה | \gamma, קצב הדעיכה | \omega_0, התדירות העצמית, בלי ריסון

**[3.6] זו העקומה ההיא (75 w, 5 f)** את המכנה הזה אתם מכירים מ״תנודות מאולצות ותהודה״, מתחת ל־`F_0/m`. שם הוא תיאר מסה שדוחפים בלי הפסקה, וכאן מסה שהניחו לה. זו אותה עקומה, גם באורך וגם בזווית. למסה של פרק ג׳ עם `v_0=2.0` m/s יוצאים 2.64, 10.0 ו־0.66 cm·s בתדירויות 5, 10 ו־20 rad/s: המספרים שמצאתם שם, אחד לאחד (כי גם שם `F_0/m` היה 2.0). הרוחב המלא של `|X|^2` בחצי הגובה הוא כמעט `2\gamma`, כמו שם. איך ידעה נקישה אחת מה עושות כל התדירויות? נחזור לזה בשיעור האחרון.

**[3.7] הספקטרום (16 w, 2 f)** בטור האנרגיה הייתה סכום של ריבועים. גם כאן:

MLINE \int_{-\infty}^{\infty}f^2\,dt=\frac{1}{2\pi}\int_{-\infty}^{\infty}|F|^2\,d\omega

`|F|^2` נקרא הספקטרום: איפה, על ציר התדירות, נמצאת האנרגיה.

**[3.8] mis-block (23 w, 1 f)** ״`F(10)` היא המשרעת של הצליל ב־10 rad/s.״ כשאין מחזור, לתדירות אחת אין משרעת, כמו שלגובה אחד מדויק אין הסתברות. רק לרצועה של תדירויות יש.

**[3.9] בדיקות, ומה הלאה (23 w, 0 f)** מקרה גבול: כשהריסון שואף ל־0 המסה מתנדנדת בלי סוף, והעקומה הופכת לקו צר וגבוה בלי גבול: ארוך בזמן, צר בתדירות. ולהפך? בשיעור הבא.

> `[3.2]` `c_n = ½(a_n − ib_n)` for n > 0, `c_{-n} = c_n^*` and `c_0 = a_0/2`: the ½ is the half of the cosine's two arrows, and with it 2/T becomes 1/T.
> `[3.2b]` ״נחכה עד שתיעצר״ is the reason in words: a longer wait adds silence. In fact the lines stand on the curve at every `T`, also when the mass has not come to rest: the tail that runs into the next period is counted there with the same angle. That holds for the **steady** motion only, so the animation and tab ״נקישות״ draw the steady one (γ = 0.25, T = 2.00 s, line 3: 0.1649 on 0.1649; one motion cut at `T` would give 0.1486; `calc/l3.js`).
> `[3.2b]` ״השטח שמתחת ל־|f| סופי״ and not only ״דועך״: `1/√t` decays and its area is infinite. The bell and the flash are such signals; the eternal tone is not, and waits for 5.7 and 5.8.
> `[3.3]` In all the courses the `2π` stands with `dω` and nowhere else: the sheet's fifth row says it, the text only shows it (its sentence made room for Text A, H-15).
> `[3.5]` No integration by parts: only the block before it, twice. Check at ω = 0: `v_0/ω_0²`, the area under x(t) (quiz 2 is the same check on another function).
> `[3.6]` ״כמעט `2\gamma`״: 2.02 against 2.00 for the mass (`calc/l3.js`). With F₀/m = 2.0 m/s² (0.50 N on 0.25 kg) chapter C had 2.64, 10.0, 0.66 cm: the numbers are equal because v₀ and F₀/m are both 2.0.
> `[3.6]` The hand built that curve in chapter C's simulation; the text says ״בניתם״ to whoever did, and nothing hangs on it.

**Not to print in the theory (M-2):** what playing backwards does to `|F|²`, and that the spectrum has lost the angles; that the width and not the height tells who rings longer (3.4 says it of one decay; the two swings of the bridge wait); that ω₀ is where the angle is −90° and not where the top is; the 7 swings.

**`example` above the quiz: ״כוס יין, נקישה אחת״.** ״בפרק ג׳ שרה זמרת מול כוס יין, והיינו צריכים לנסות תדירות אחר תדירות. עכשיו נוקשים על הכוס פעם אחת, מקליטים, ומחשבים את `|F|^2`. הכוס מצלצלת ב־520 Hz, ודועכת כך ש־`\gamma=2.00` לשנייה.״
1. ״מה הרוחב המלא של הפסגה?״ → `2\gamma=4.00` rad/s, 0.637 Hz.
2. ״מה גובה `|F|` ב־515 Hz, לעומת השיא?״ → 6.4%. ״בדיוק החלק שיצא לזמרת ששרה 515 Hz. ההקלטה של נקישה אחת ענתה גם עליה.״
3. ״מה גורם האיכות?״ → ״מקום הפסגה חלקי רוחבה, שניהם ברדיאנים לשנייה: 3267 חלקי 4.00, כלומר 817, כמו בפרק ג׳. כך מודדים איכות של כוס ושל גשר: נוקשים ומקשיבים.״

**Quiz (6).**
1. ״`f` היא מתח, בוולטים. מה היחידות של `F(\omega)`?״ — ״V, כמו של המקדמים״ (a line taken for a density) · **״V·s״** · ״V/s״ (density as "per second") · ״חסרת יחידות״. Explain: ״האינטגרל מחבר מכפלות של `f` ב־`dt`. וולט־שנייה הוא וולט לכל הרץ.״
2. ״מה אומר המספר `F(0)`?״ — ״את הערך של `f` ברגע 0״ (zero for zero) · ״את הממוצע של `f` לאורך זמן״ (`a_0/2` carried over) · **״את השטח שמתחת ל־`f`״** · ״כלום: אין צליל בתדירות 0״. Explain: ״כש־`\omega=0` החץ `e^{-i\omega t}` עומד, ונשאר `\int f\,dt`. הממוצע של אות שנגמר, על פני זמן בלי סוף, הוא 0.״
3. ״הריסון חלש. מכפילים את `\gamma` פי 2, והנקישה אותה נקישה. מה קורה לפסגה של `|X|^2`?״ — ״נמוכה פי 2 ורחבה פי 2״ (|X| for |X|²) · ״באותו גובה, ורחבה פי 2״ · ״נמוכה פי 4, באותו רוחב״ · **״נמוכה פי 4 ורחבה פי 2״**. Explain: ״בשיא `|X|=v_0/2\gamma\omega_0`, ולכן `|X|^2` קטן פי 4. הרוחב הוא `2\gamma`. השטח קטן פי 2, כמו האנרגיה שנשארת במסה לאורך הזמן.״
4. ״לאות יש פסגה אחת ב־10 rad/s. משמיעים את ההקלטה פי 2 מהר יותר. איפה הפסגה עכשיו, ומה רוחבה?״ — **״ב־20, ורחבה פי 2״** · ״ב־20, באותו רוחב״ (only the pitch moves) · ״ב־5, וצרה פי 2״ (time and frequency the same way) · ״ב־10, ורחבה פי 2״. Explain: ״הכול קורה מהר פי 2: גם התנודה וגם הדעיכה. ציר התדירות כולו נמתח פי 2.״
5. ״לאות ממשי `F(3)=2-i`. מהו `F(-3)`?״ — ״`-2+i`״ (odd) · ״`2-i`״ (even) · **״`2+i`״** · ״אי אפשר לדעת״. Explain: ״בתדירות השלילית החץ מסתובב לצד השני, והתוצאה היא הצמוד. שני הצדדים יחד נותנים אות בלי חלק מדומה.״
6. ״תחנת רדיו משדרת `(1+\tfrac12\cos\Omega t)\cos\omega_0t`. באילו תדירויות יש לאות קווים?״ — ״רק ב־`\omega_0`״ (the carrier) · ״ב־`\omega_0` וב־`\Omega`״ (what is heard is what is sent) · **״ב־`\omega_0`, `\omega_0+\Omega`, `\omega_0-\Omega`״** · ״בכל התדירויות שבין `\omega_0-\Omega` ל־`\omega_0+\Omega`״ (a band without gaps). Explain: ״מכפלה של שני קוסינוסים היא סכום של שניים, בהפרש ובסכום של התדירויות. לכן תחנה צריכה רצועה, ולא תדירות אחת.״

**Guided problem: ״מים ושומן במכשיר MRI״.** ״במגנט חזק מצלצלים הגרעינים של אטומי המימן כמו פעמונים קטנים: אלה שבמים ב־63.87 MHz, ואלה שבשומן בתדירות נמוכה מזו ב־3.5 מיליוניות. סליל קולט את סכום שני הצלילים. שניהם דועכים כמו `e^{-\gamma t}`, וקבוע הזמן `1/\gamma` הוא 50 ms.״

| # | Question | unit | answer | tol | Arithmetic; wrong routes |
|---|---|---|---|---|---|
| 1 | ״כמה מחזורים בשנייה מפרידים בין השומן למים?״ | Hz | 224 | 2 | 3.5×10⁻⁶ × 63.87×10⁶ = 223.5. **slip 1405**: ״זה ברדיאנים לשנייה. שאלנו על מחזורים.״ |
| 2 | ״מיד אחרי ההתחלה שניהם יחד. אחרי כמה זמן הם מנוגדים זה לזה בפעם הראשונה?״ | ms | 2.24 | 0.03 | half a turn: 1/(2·223.5). **slip 4.47**: ״זה סיבוב שלם: הם שוב יחד.״ **slip 0.71**: ״כדי להיות מנוגדים דרוש פער של `\pi`, לא של רדיאן אחד.״ |
| 3 | ״מה הרוחב המלא של כל פסגה ב־`|F|^2`, במחזורים בשנייה?״ | Hz | 6.37 | 0.07 | 2γ/2π = 20/π. **slip 40**: ״זה ברדיאנים לשנייה.״ **slip 3.18**: ״זה מהשיא עד לצד אחד. הרוחב המלא הוא `2\gamma`.״ |
| 4 | ״ברקמה אחרת הפסגה של המים ב־`|F|` גבוהה פי 6 מזו של השומן, ושל השומן רחבה פי 2. גובה הפסגה ב־`|F|` הוא המשרעת ההתחלתית חלקי `2\gamma`. פי כמה גדול האות ההתחלתי של המים מזה של השומן?״ | | 3.0 | 0.05 | A ∝ height × width: 6 × ½. **slip 6**: ״זה יחס הגבהים. פסגה של אות שדועך מהר נמוכה יותר.״ **slip 12**: ״של מי הפסגה הרחבה?״ |
| 5 | ״ליד שתל מתכת האות דועך מהר. באיזה קבוע זמן מתרחבות הפסגות עד כדי ההפרש שביניהן, ואי אפשר עוד להבחין?״ | ms | 1.42 | 0.03 | 2γ = 2π·223.5: 1/(π·223.5). **slip 8.95**: ״`2\gamma` הוא ברדיאנים לשנייה. גם ההפרש צריך להיות כך.״ **slip 0.71**: ״השוויתם את `\gamma`. הרוחב המלא הוא `2\gamma`.״ |

Step 2's explain: ״בערך ברגע הזה מצלמים תמונה שבה נקודות עם מים ושומן יחד נראות כהות. כך רואים שומן בכבד.״ Step 4's: ״הגובה של פסגה תלוי בכמות וגם בקצב הדעיכה. לכן מי שמשווה כמויות כופל את הגובה ברוחב, כמו שעשיתם כאן.״ No answer equals a number in the text.

> Sources (§7): 3.5 parts in a million; the image with water and fat opposed at 2.3 ms at 1.5 T, in which a fatty liver darkens. 42.577 MHz per tesla and the 50 ms are from memory. Weak damping in quiz 3: at γ from 3 to 6 with ω₀ = 10 the factors are 2.8 and 1.6 (P1).

### SIMULATION BRIEF — type `mm-fourier-transform`: ״לצייר ספקטרום באצבע״
- **Controls.** Two tabs.
  Tab ״הקלטה״: three chips for the recording, ״מסה״, ״גשר״, ״שמן״; the axis of ω, 0…25 rad/s for ״מסה״ and ״שמן״, 4…20 for ״גשר״, on which the hand drags a line (step 0.05; keys ← →, with Shift 0.5; − and +); under it a strip ״מקרוב״, 4 rad/s wide (83 px for 1 rad/s) and 60 to 70 px high, with the line fixed in its middle: the hand pulls the curve under the line, like the dial of a radio; the button ״סמנו כאן״ (up to two marks; the third takes the place of the oldest, so no other button is needed).
  Tab ״נקישות״: the slider `T`, 2.00…5.00 s, step 0.02, − and +; the button ״הקישו״.
  **Before the prediction is answered** tab ״הקלטה״ shows the recording ״מסה״ in a strip, the same recording backwards in a second strip, and the axis with the curve `|F|²` of the first, already painted: no chips, no marks, no close-up, no readings.
- `desc` (draft): ״בלשונית ״הקלטה״ בוחרים תנועה שהוקלטה, וגוררים קו על ציר התדירות. בכל תדירות החץ `e^{-i\omega t}` מסתובב נגד האות, והמסלול שבמישור הוא האינטגרל שנבנה, רגע אחר רגע. נקודת הסיום שלו היא `F`, והעקומה שמתחתיו מצטיירת במקומות שעברתם בהם. בפס ״מקרוב״ מושכים את העקומה עצמה אל מתחת לקו. בלשונית ״נקישות״ מקישים על מסה שוב ושוב, פעם בכל `T`, ורואים את הקווים של הטור מתחת לעקומה של נקישה אחת. המסה כאן כמעט בלי ריסון.״ After the prediction one more sentence: ״בהקלטה ההפוכה המסלול מתחיל בצעדים קטנים שגדלים, ומסתיים בתמונת הראי.״
- **Computes.** `F(ω)` in closed form from `calc/l3.js` (and the walk by the partial integrals, 600 steps, whose end is checked against it: off by 0.002 at most, on a scale of 1.7): ״מסה״ ω₀ = 10, γ = 1.0, v₀ = 2.0 m/s; ״גשר״ `5e^{−1.5t} sin 8t + e^{−0.5t} sin 16t`; ״שמן״ ω₀ = 12, γ = 4, v₀ = 2.0. Between two marks: the distance, and `2/רוחב` in seconds. Tab ״נקישות״: ω₀ = 10, γ = 0.25; the lines `|T c_n|²` of the **steady** motion, which stand on the curve of one tap at every `T` (note at 3.2b); the swing after a tap, in the steady state, against that after one tap: `1/|1 − e^{(iω₁−γ)T}|`.
- **Shows.** Above, the complex plane with the arrow and **over it** the walk, equal scales, the angle of the arrow; below, the axis and what has been painted, then the close-up; a thin strip of the recording at the top. The plane after the prediction, for each recording: ״מסה״ Re ±0.11, Im −0.11…0.03; ״שמן״ ±0.023, −0.023…0.006; ״גשר״ ±1.8, −1.8…0.5 (the upper half serves only the reversed recording). **Painting:** between two events everything between them is painted, by hand, keys, − and +: a quick finger leaves no holes. The marks are vertical lines, on the axis and in the close-up, with the height as a percent of the highest point between them. Tab ״נקישות״: an axis of 5…15 rad/s, the curve, the lines, a strip of the motion over four taps. While `T` is dragged only the lines move on the curve; the reading ״פי 1.50״ and the chip come after ״הקישו״, and go when `T` is moved.
- **Prediction** (first; tab ״הקלטה״). ״הקלטתם מסה שקיבלה נקישה: היא מתחילה חזק ודועכת. עכשיו משמיעים את ההקלטה מהסוף להתחלה: התנודה גדלה לאט, ונפסקת בבת אחת. מה יקרה לעקומה `|F|^2`?״ — ״היא תתרחב, כי הפסקה פתאומית עשויה מהרבה צלילים״ · **״היא לא תשתנה כלל״** · ״היא תתהפך: שקע במקום פסגה״ · ״היא תזוז אל תדירויות נמוכות יותר״.
  Why: ״כל `F` הופכת לצמודה שלה: אותו אורך, זווית הפוכה. גם ההקלטה המקורית מתחילה בבת אחת, ולכן שתיהן רחבות באותה מידה. `|F|^2` אומר ממה עשוי האות. מה קדם למה כתוב רק בזוויות.״ After the answer the line runs along the axis for 3 s. Both recordings are 5 s long, and the reversed one **ends at t = 0** (with its time 0 elsewhere its arrow would have another angle, and not the conjugate's). Two walks grow together: the first with large steps that shrink, the second with small steps that grow; only their ends are mirror images. The second curve is painted on the first. The end: both walks at ω = 9.0 (0.076, −43.5° and +43.5°) and one curve; the `aria-label` says the same. Reduced motion: that end state at once.
- **Missions.**
  1. `long` (tab ״הקלטה״, recording ״גשר״) — ״משאית עברה, וגשר מתנדנד בשתי תנודות יחד. איזו מהן עוד תורגש אחרי 4 שניות? סמנו את הרוחב המלא שלה בחצי הגובה.״ Done: two marks on the two sides of the peak at 16, each between 35 % and 65 % of its height (9.8 and 17.7 px a side in the close-up; on the axis the whole peak is 21 px wide). Recipe: 15.65 and 16.65 (52 % and 51 %; width 1.00, `2/רוחב` = 2.0 s). Fails: the higher peak, 6.00 and 9.15 (chip ״הרוחב 3.15: התנודה הזאת דועכת לפי e בתוך 0.6 שניות״); the feet of the right one, 14.50 and 17.50 (chip ״גובה הסימנים: 3% ו־19%. חצי הגובה הוא 50%״); both marks on one side.
     Hint: ״הגובה אומר כמה חזק התחילו. מה אומר כמה זמן זה נמשך?״ Why: ״הפסגה הגבוהה התחילה חזק פי 5, אבל היא רחבה, ולכן דועכת תוך 0.6 שניות. הצרה מחזיקה כ־2 שניות. אחרי 4 שניות החלשה כבר גדולה מהחזקה פי 11. כך מודדים מהנדסים ריסון של גשרים ושל מגדלים: לפי הרוחב.״
  2. `own` (tab ״הקלטה״, recording ״שמן״) — ״גם המסה הזאת קיבלה נקישה, אבל בתוך שמן. מה הייתה התדירות שלה בלי השמן? סמנו את `\omega_0` על הציר, עד 0.1.״ Done: a mark from 11.9 to 12.1 (8 px a side in the close-up). Recipe: 12.0, where the arrow points straight down. Fails: the top of the curve, 10.6 (chip ״זה השיא. בריסון חזק הוא אינו ב־ω₀״); the middle between the half heights, 9.4; 11.3, the frequency read from the strip in time (`ω₁`; chip ״כך היא מתנדנדת בשמן. בלי שמן היא מהירה יותר״).
     Hint: ״בפרק ג׳, איזה מופע היה למסה כשדחפו אותה בדיוק בתדירות העצמית שלה?״ Why: ״ב־`\omega_0` החלק הממשי של המכנה מתאפס, ו־`X` פונה ישר למטה, בזווית 90°−. זה נכון בכל ריסון. השיא זז ל־10.6, והתנודה בזמן נראית כמו 11.3, אבל הזווית אינה מושפעת. מי שמסתכל רק על הגובה מפסיד חצי מהמידע.״
  3. `taps` (tab ״נקישות״) — ״הקישו לעתים רחוקות, פעם ב־4 עד 5 שניות, כך שאחרי כל נקישה המסה תתנודד פי 1.2 לפחות מאשר אחרי נקישה אחת.״ Done after ״הקישו״: T of 4.00 s or more and the reading, as printed, 1.20 or more: 4.32 to 4.48 s (5.3 % of the travel) and 4.96 to 5.00. Recipe: 4.40 (1.50). Fails: 4.00 (0.79: weaker than one tap); 4.50 (1.15); 4.72 (0.77); 3.76, strong and too often (chip ״פי 1.63, אבל בין נקישה לנקישה צריכות לעבור 4 שניות לפחות״). Chips: under 1 ״פי 0.79: הנקישות מפריעות זו לזו״, from 1 to 1.2 ״פי 1.15. אפשר יותר״.
     Hint: ״איפה צריך לעמוד אחד הקווים?״ Why, with the learner's own `T` and line (the seventh up to 4.48, the eighth from 4.96): ״ב־4.40 s הקו השביעי עומד סמוך לראש העקומה. ובזמן: בין נקישה לנקישה עוברות כמעט בדיוק 7 תנודות שלמות, והנקישה פוגשת מסה שנעה בכיוון שלה. שני תיאורים של אותו דבר. הזזתם קווים בלבד: העקומה שייכת למסה, ולא לקצב.״
- **Not printed before found:** ״לא תשתנה״ and the two walks; `γ` of the recordings; 12.0; the number of swings between taps; the swing after a tap before ״הקישו״; the caption of the animation says only that the curve does not move.
- **Model line.** `kit.m('F(ω) = ∫ f e^{−iωt} dt')` (braces: `kit.m` raises only what stands in them) with `kit.m('|F| = 0.076')` and `kit.m('−43.5°')`; tab ״נקישות״ `kit.m('ωₙ = 2πn/T')`.
- **Runs, and what is kept.** ״הקישו״: four taps in 4 s, then the strip stands; reduced motion: the strip and the reading at once. `K.keep`: the recording, ω, the marks, and for **each** recording what was painted; `T` and whether it was tapped.
- **Height.** With the close-up the picture is 470 px high, full size at 390 × 844; at 320 × 568 it falls to about 0.6.
- **Start.** Opens on ״הקלטה״ with the prediction. After it: ״מסה״, ω = 5. ״גשר״ opens at 6, ״שמן״ at 5. Tab ״נקישות״: T = 2.00.
- **Reference.** `calc/l3.js`, `calc/missions.js 3`.

### THEORY ANIMATION
Left, a strip of x(t) with a tap every `T`; right, the axis of ω with the lines `T|c_n|` as thin sticks and, faint, the curve on which their heads stand. `T` grows from 2 to 4 to 8 s, 2 s for each, and the sticks close up (one more between every two). At the end the other taps leave the strip, the sticks vanish, the curve is drawn in full. 8 s. Reduced motion: T = 8 with the curve in full. (`calc/l3.js`: the sticks of the steady motion lie on the curve exactly, 0.0913 and 0.0959.)

**`enrich`: ״השמש מצלצלת״.** ״פני השמש עולים ויורדים, פעם בחמש דקות בערך. בתוך השמש נעים גלי קול, מוחזרים מתחת לפנים שלה, ומרעידים אותה כמו פעמון. במדידה אחת רואים רק רעש. אבל כשמודדים את המהירות של פני השמש ברצף, במשך חודשים, ומחשבים `|F|^2`, מהרעש עולות אלפי פסגות צרות. כל אחת היא תבנית תנודה אחרת.
מקום הפסגה אומר כמה מהר עובר הקול בעומק שאליו התבנית מגיעה, ולכן מה הטמפרטורה שם. רוחב הפסגה אומר כמה זמן התבנית חיה, לרוב ימים אחדים. כך מדדו את פנים השמש, מקום שאף אור אינו מגיע ממנו ישירות. גם על כוכבים אחרים כבר עשו זאת, ומהצלצול שלהם מעריכים את גודלם ואת גילם.״
(Sources in §7: about 3500 modes; lives from half a day to some days, longer at the low frequencies. ״מעריכים״: ages lean on models of stars. Five minutes, about 3 mHz: from memory.)

---

## 4. `mm-bandwidth-theorem` — קצר בזמן, רחב בתדירות

**One idea:** what is short in time is wide in frequency. Between the two widths stands a number, ½, that no instrument and no trick can go below.
**Sub (catalogue):** Δt·Δω ≥ ½, חבילת גלים.
**Time:** theory 7.8 · simulation 11 · example and quiz 6 · problem 5.5.

### Theory (draft)

**[4.1] Hook (29 w, 0 f)** השמיעו צליל של 440 Hz במשך 10 אלפיות השנייה בלבד. רוב האנשים שומעים נקישה, וקשה מאוד לומר איזה תו זה היה. האם האוזן איטית מדי? או שבאמת אין תשובה?

**[4.2] כדי להבדיל צריך לחכות (76 w, 5 f)** שני צלילים, 440 ו־441 Hz, מתחילים יחד. איך מבחינים ביניהם? הזוויות שלהם נפרדות לאט: אחרי זמן `t` הפער הוא `\Delta\omega\,t`. כל עוד הפער קטן בהרבה מרדיאן אחד, שני הגלים כמעט זהים, וגם במכשיר טוב קשה מאוד להבדיל ביניהם. כאן צריך לחכות בערך 0.16 s. ובאופן כללי, בזמן `\Delta t` אפשר להבדיל רק בין תדירויות שמרוחקות זו מזו ב־`1/\Delta t` בערך. צליל שנמשך רק `\Delta t` מתאים באותה מידה לכל התדירויות שברצועה הזאת. לכן אין לו תדירות מדויקת. זו תכונה של הצליל, ולא של האוזן.

**[4.3] לכווץ ולמתוח (40 w, 0 f)** משמיעים הקלטה פי 2 מהר יותר. הכול קורה בחצי מהזמן, וכל תדירות עולה פי 2. הרוחב בזמן קטן פי 2, והרוחב בתדירות גדל פי 2. המכפלה שלהם לא השתנתה. היא תלויה רק בצורה של האות. האם יש לה גבול תחתון?

**[4.4] איזה רוחב? (72 w, 6 f)** `|f|^2` אומר איפה בזמן נמצאת האנרגיה, ו־`|F|^2` אומר איפה בתדירות. אם מחלקים כל אחד מהם בשטח שלו, מקבלים צפיפות כמו בפרק ו׳, ולכל צפיפות יש סטיית תקן. נסמן אותן `\Delta t` ו־`\Delta\omega`. (לאות ממשי שמתנדנד, כמו הבזק של אור, יש שתי פסגות, אחת ב־`\omega` ואחת ב־`-\omega`, ומודדים אחת מהן. כשהאות אינו מתנדנד יש פסגה אחת סביב 0, ומודדים את כולה.)

FBOX \Delta t\,\Delta\omega\ge\frac12 | משפט רוחב הפס | \Delta t, סטיית התקן של |f|² | \Delta\omega, סטיית התקן של |F|²

ההוכחה קצרה, והיא נמצאת בהרחבה שבסוף השיעור.

**[4.5] הפעמון מנצח (24 w, 5 f)** ההתמרה של פעמון גאוס היא שוב פעמון גאוס. (מובא בלי חישוב.) אם `f` עצמה היא פעמון כזה, ו־`|f|^2` ברוחב `\sigma`, אז `|F|^2` ברוחב `1/2\sigma`. רק אז מתקיים שוויון:

| צורת האות | `\Delta t\,\Delta\omega` |
|---|---|
| פעמון גאוס | 0.500 |
| משולש | 0.548 |
| קשת של קוסינוס | 0.568 |

**[4.6] ex-block: הבזק של 12 fs (65 w, 2 f)** לייזר פולט הבזקי אור סביב 800 nm, תדירות של 2.355 rad/fs. כל הבזק הוא פעמון עם `\Delta t=12` fs, הקצר ביותר שהצבעים שבו מאפשרים.
1. `\Delta\omega=\dfrac{1}{2\cdot12}=0.042` rad/fs, שהם 1.8% מהתדירות.
2. באורכי גל: מ־786 עד 814 nm, סטיית תקן אחת לכל צד.

בדיקה: בהבזק של 5 fs הטווח כבר מ־767 עד 835 nm. הבזק קצר אינו יכול להיות בצבע אחד. הוא חייב להכיל רצועה רחבה של אורכי גל.

ANIM anim-mm-bandwidth-theorem | מחברים גלים בצבעים שונים: הם מסכימים רק במקום אחד. ככל שיש יותר צבעים, המקום קצר יותר

**[4.7] אותו חוק, רוחב אחר (58 w, 4 f)** באות שמתחיל בקפיצה, כמו `e^{-\gamma t}`, הזנב של `|F|^2` קטן רק כמו `1/\omega^2`, וסטיית התקן שלו אינסופית. המשפט נכון גם אז, אבל אינו אומר הרבה. לכן בפסגות כאלה מודדים רוחב מלא בחצי הגובה, `2\gamma`. כך היה במקלט הרדיו של פרק ג׳: הוא דועך תוך 50 μs, ולכן קולט רצועה של 6.4 kHz. מי שרוצה מקלט חד יותר צריך להמתין לו זמן רב יותר.

**[4.8] mis-block (31 w, 0 f)** ״אפשר לקחת אור בצבע אחד ולחתוך ממנו הבזק קצר בצמצם מהיר. הצבע יישאר אותו צבע.״ החיתוך עצמו מוסיף צבעים. מה שיוצא מהצמצם הוא קצר, ולכן רחב בתדירות, בין שרצינו ובין שלא.

**[4.9] גם במרחב (33 w, 4 f)** הבזק כזה הוא חבילת גלים שאורכה כמה מיקרומטרים. במרחב במקום `\omega` עומד `k=2\pi/\lambda`, ואותו משפט אומר `\Delta x\,\Delta k\ge\tfrac12`. בתורת הקוונטים הוא יחול גם על אלקטרון. החדש שם אינו המתמטיקה, אלא ש־`k` יהיה התנע שלו, עד כדי קבוע.

**[4.10] בדיקות, ומה הלאה (34 w, 0 f)** יחידות: שנייה כפול רדיאן לשנייה, מספר טהור. מקרה גבול: צליל שנמשך לנצח יכול להיות תדירות אחת. ומה בקצה השני? אם אות נעשה קצר יותר ויותר, כמו נקישה, מה נשאר מהספקטרום שלו? זה השיעור האחרון.

> `[4.1]` 10 ms is 4.4 periods of 440 Hz. Some 12 to 15 ms are needed at 1000 Hz before a pitch is heard, more at lower tones (SFU, §7); trained ears manage with a little less, hence ״רוב האנשים״. ״קשה מאוד לומר״, not ״אי אפשר״: the spectrum still has its top near 440.
> `[4.2]` With little noise and a known form one does better than `1/Δt`, also with two tones: so the text says ״קשה מאוד״ and never that no instrument could, and quiz 2 offers ״אי אפשר לדעת״ as a wrong answer.
> `[4.4]` The theorem is on `|f|²`, not on `f`. Whoever takes σ of `f` itself gets 1 instead of ½ for a Gaussian: quiz and glossary say of what.
> `[4.4]` The proof in the `enrich` uses the whole peak of an `f` that does not swing; so do the triangle and the arch of the table (half of it would give 0.35 and 0.36, and a Gaussian 0.30). Whoever takes half a peak breaks the theorem.
> `[4.5]` `calc/l4.js`. ״`f` עצמה״ is the condition: behind the glass of this lesson's simulation `|f|²` is a bell and so is `|F|²`, and the product is 5.02, because the waves are no longer in step. The text says ״רק אז״ and gives nothing of the prediction away. The table stands in the text because "only the shape matters" (4.3) wants numbers.
> `[4.6]` ״רצועה רחבה של אורכי גל״ and not ״קשת של צבעים״: 767 to 835 nm is the last of the red and beyond it.
> `[4.7]` The simple decay jumps at t = 0. The kicked mass does not (it starts from 0 with a corner), its tail falls as 1/ω⁴ and its σ is finite; so the text says ״שמתחיל בקפיצה״ and names `e^{-γt}`.
> `[4.9]` In vacuum 12 fs of light are 3.6 μm (σ); ״כמה מיקרומטרים״.

**Not to print in the theory (M-2):** what glass does to a flash; that the shortest flash in is not the shortest out; that mirrors undo it; that a product above ½ can be shortened without new colours; what the map's window does.

**`example` above the quiz: ״כמה צהוב הוא האור הצהוב של נתרן?״.** ״אטום נתרן מעורר פולט אור צהוב, 589 nm, ודועך: האנרגיה שלו יורדת כמו `e^{-t/\tau}`, עם `\tau=16.2` ns.״
1. ״מה הרוחב המלא של הפסגה?״ → ״האנרגיה דועכת כמו `e^{-2\gamma t}`, ולכן `2\gamma=1/\tau`: 6.17×10⁷ rad/s, שהם 9.8 MHz.״
2. ״וכמה זה ביחס לתדירות עצמה?״ → ״5.09×10¹⁴ Hz: שני חלקים ממאה מיליון. תנועת האטומים במנורה מרחיבה אותו פי מאה ויותר, וגם אז הסריג מראה קו חד.״
3. ״כמה תנודות מספיק האור לעשות בזמן `\tau`?״ → ״כ־8 מיליון. ככל שמצב של אטום חי יותר, הקו שלו צר יותר. לכן שעונים אטומיים משתמשים במצבים שחיים שניות ויותר, ולא ננו־שניות.״

> Step 2: at 500 K the motion of the atoms makes the line 1.70 GHz wide, 173 times the 9.8 MHz (`calc/l4.js`).

**Quiz (6).**
1. ״מקצרים הבזק פי 3 בלי לשנות את צורתו. מה קורה ל־`\Delta\omega`?״ — ״קטן פי 3״ · **״גדל פי 3״** · ״גדל פי 9״ (a square somewhere) · ״לא משתנה, כי הצבע אותו צבע״. Explain: ״המכפלה תלויה רק בצורה, והצורה לא השתנתה.״
2. ״שני מיתרים מנגנים יחד, 440 ו־442 Hz. בערך כמה זמן צריך להקשיב כדי לדעת שאלה שני צלילים?״ — ״2 ms, מחזור אחד״ · **״80 ms״** (the gap reaches one radian) · ״2 s״ (one second for each hertz) · ״אי אפשר לדעת בשום זמן: ההפרש קטן מדי״. Explain: ״הפער גדל ב־12.6 רדיאן לשנייה, ומגיע לרדיאן אחד אחרי 0.08 s.״
3. ״להבזק שהספקטרום שלו פעמון יצא `\Delta t\,\Delta\omega=5`. מה נכון לומר עליו?״ — ״המדידה שגויה: צריך לצאת `\tfrac12`״ (an equality) · ״הוא סותר את המשפט״ · ״כדי לקצר אותו חייבים להוסיף צבעים״ · **״אפשר לקצר אותו בלי להוסיף צבעים״**. Explain: ״המשפט קובע רק מינימום. כאן יש די צבעים להבזק קצר פי 10, אבל הם אינם מגיעים יחד.״
4. ״מכ״ם צריך להבדיל בין מטוסים קרובים פי 2 מקודם. מה עליו לשדר?״ — ״פעימה חזקה פי 2״ (power sees better) · ״תדירות גבוהה פי 2, באותה רצועה״ (the carrier) · **״רצועת תדירויות רחבה פי 2״** · ״פעימה ארוכה פי 2״ (more time, more information). Explain: ״כדי להפריד הדים קרובים הפעימה צריכה להיות קצרה פי 2, ולזה דרושה רצועה רחבה פי 2. איפה הרצועה נמצאת לא משנה.״
5. ״חבילת גלים היא פעמון עם `\Delta x=2.0` μm. מהו ה־`\Delta k` הקטן ביותר האפשרי?״ — **״0.25 רדיאן למיקרומטר״** · ״0.50 רדיאן למיקרומטר״ (½ itself) · ״1.0 רדיאן למיקרומטר״ (½ times 2) · ״4.0 רדיאן למיקרומטר״ (the inverse). Explain: ״בפעמון יש שוויון: `\Delta k=1/(2\cdot2.0)`.״
6. ״תו נמשך 20 ms. בחליל שני תווים שכנים הם 880 ו־932 Hz, ובקונטרבס 41 ו־44 Hz. היכן אפשר להבדיל בין השכנים?״ — ״בשניהם: המרחק הוא חצי טון״ (the ear's ratio) · ״רק בקונטרבס: הצלילים איטיים״ · **״רק בחליל״** · ״באף אחד: 20 ms קצר מדי״. Explain: ״בחליל הפער מגיע ל־6.5 רדיאן, ובקונטרבס רק ל־0.4.״

**Guided problem: ״שתי שכבות באולטרסאונד״.** ״מכשיר אולטרסאונד שולח לגוף פעימת קול שהתדירות המרכזית שלה 5.0 MHz, ומקשיב להדים. מהירות הקול ברקמה 1540 m/s. הרופאה רוצה לראות בנפרד שתי שכבות שהמרחק ביניהן 0.30 mm.״

| # | Question | unit | answer | tol | Arithmetic; wrong routes |
|---|---|---|---|---|---|
| 1 | ״מה הפרש הזמנים בין שני ההדים?״ | μs | 0.390 | 0.005 | 2 × 0.30×10⁻³ / 1540. **slip 0.195**: ״הקול הולך וגם חוזר.״ |
| 2 | ״כדי שההדים לא יתמזגו, ההפרש צריך להיות לפחות `4\Delta t`. מה ה־`\Delta\omega` הקטן ביותר שמאפשר זאת?״ | rad/μs | 5.13 | 0.08 | Δt = 0.0974; ½/0.0974. **slip 1.28**: ״זה `\tfrac12` חלקי ההפרש כולו. ההפרש הוא `4\Delta t`.״ **slip 10.3**: ״בצד ימין של המשפט עומד חצי.״ |
| 3 | ״כמה זה ב־MHz?״ | MHz | 0.817 | 0.012 | 5.13/2π. **slip 32.2**: ״כפלתם ב־`2\pi`. רדיאן הוא פחות ממחזור.״ |
| 4 | ״כמה מחזורים של 5.0 MHz נכנסים ב־`4\Delta t`?״ | | 1.95 | 0.04 | 5.0 × 0.390. **slip 0.49**: ״זה ב־`\Delta t` אחד.״ |
| 5 | ״עכשיו רוצים לראות 0.10 mm, בפעימה עם אותו מספר מחזורים. מה צריכה להיות התדירות המרכזית?״ | MHz | 15 | 0.3 | three times shorter. **slip 1.67**: ״פעימה קצרה יותר, באותו מספר מחזורים: האם התדירות עולה או יורדת?״ |

Step 4's explain: ״שני מחזורים בלבד. זה כבר כמעט לא צליל, אלא דחיפה.״ Step 5's: ״תדירות גבוהה נבלעת ברקמה מהר יותר. לכן לאיברים עמוקים משתמשים בתדירות נמוכה, ולרקמות שליד העור בגבוהה: רואים פרטים קטנים, אבל רק מקרוב.״ No answer equals a number in the text.

### SIMULATION BRIEF — type `mm-bandwidth-theorem`: ״הבזק בזכוכית, ומפה של צלילים״
- **Controls.** Two tabs.
  Tab ״הבזק״: the slider ״משך ההבזק בכניסה״, 3.0…20.0 fs, step 0.5, − and +; the slider ״החזרות במראות״, 0…12, step 1, **shown only once mission 1 is solved** (`kit.solved(0)`), also on a later visit; the button ״שלחו״.
  Tab ״מפה״: the slider ״חלון״, 2.0…20.0 ms, step 0.5, − and +.
  **Before the prediction is answered** tab ״הבזק״ shows two lanes with a flash before each of two equal slabs, ״3 fs״ and ״20 fs״, and nothing else.
- `desc` (draft): ״בלשונית ״הבזק״ חבילת גלים קצרה עוברת 5 mm של זכוכית. לקצה של הגלים הקצרים נקרא כאן ״כחול״, ולקצה של הארוכים ״אדום״, אף שבהבזק כזה כולם אדומים או בלתי נראים: 800 nm נמצא בקצה מה שהעין רואה, והצבעים שבציור הם רק סימנים. בזכוכית הגלים הקצרים איטיים מעט מהארוכים. מתחת לחבילה מצויר הספקטרום שלה, והצבעים שבחבילה מצוירים לפי התדירות המקומית, מוגזמים. בלשונית ״מפה״ הקלטה של שני צלילים, ואחריהם שתי נקישות, מצוירת כמפה: זמן לרוחב ותדירות לגובה. כדי לדעת מה קורה סביב כל רגע המחשב מסתכל על ההקלטה דרך חלון קצר בצורת פעמון. רוחב החלון הוא `\Delta t`.״
- **Computes.** Glass of this simulation: 36 fs² per mm at 800 nm (`calc/glass.js`), 180 fs² in the slab; a bounce −40 fs²; the way out `Δt = √(Δt₀² + (G/2Δt₀)²)`, `Δω = 1/(2Δt₀)` unchanged; the local frequency along the packet as in the note below. Only the second order of the glass is taken; the chip says ״מודל: עיכוב שגדל בקו ישר עם התדירות״. Map: the recording holds two tones, 500 and 545 Hz, from 0 to 130 ms (soft over 8 ms at both ends), and after them two clicks, at 165 and 215 ms; `|S(t, ω)|²` is **summed** from the recording, 1 ms a sample, frequencies against 522.5 Hz, for a Gaussian window whose `|·|²` has σ = Δt (`calc/l4.js`), on a grid of about 110 × 64 cells for 0…250 ms and 200 Hz. The distances in σ, one decimal: clicks `50/Δt`, tones `2π·45·2Δt/1000`.
- **Shows.** Tab ״הבזק״: the lane with the packet: **its envelope, filled with a gradient of 12 colours, no cycles inside** (red to the right, for it is ahead); below it the spectrum with an axis in nm, and three readings: Δt at the way out, Δω, their product. Red here is a colour and not a fault, so no chip of this tab is red for a red packet. Tab ״מפה״: the map, an ellipse of one σ in its free upper corner between tones and clicks, two readings, ״צלילים״ and ״נקישות״. Each kind is drawn at the same greatest brightness at every window (at a fixed strength a tone would gain on a click a hundredfold from 2 to 20 ms, and one of them go dark): chip ״הבהירות מותאמת לחלון״. What is seen at 2, 9.5 and 20 ms: beats and two thin lines; two lines and two columns (6 % of the brightness is left in the middle of each pair); two thin tones, and clicks that turned into lines.
- **Prediction** (first; tab ״הבזק״). ״שני הבזקים באורך גל מרכזי של 800 nm נכנסים ללוחות זכוכית זהים. אחד נמשך 3 fs והאחר 20 fs. בזכוכית גלים קצרים (״כחולים״) איטיים מעט מגלים ארוכים (״אדומים״). איזה מהם יוצא קצר יותר?״ — **״זה שנכנס ארוך יותר״** · ״זה שנכנס קצר יותר, כי שניהם מתארכים באותה מידה״ · ״שניהם יוצאים באותו אורך: את האורך קובעת הזכוכית״ · ״כל אחד יוצא כמו שנכנס, כי הזכוכית שקופה״.
  Why: ״הבזק של 3 fs עשוי מרצועה רחבה של אורכי גל, וההפרש ביניהם בזכוכית גדול: בזכוכית שבסימולציה הוא יוצא 30 fs. בהבזק של 20 fs כל הגלים כמעט באותו אורך, והוא יוצא 20.5 fs. קצר בזמן, רחב בתדירות, ולכן פגיע.״ After the answer both fly through, 2.5 s; the end: both behind the glass, the first long, red ahead and blue behind; the two numbers. Reduced motion: that end state at once.
- **Missions.**
  1. `shortest` (tab ״הבזק״) — ״איזה הבזק ייצא מהזכוכית הקצר ביותר?״ Done after ״שלחו״, with 0 bounces: the way out within 1 % of the shortest possible (13.4 fs): in at 9.0, 9.5 or 10.0 fs, 5.9 % of the travel. Recipe: 9.5. Fails: 3 (30.1); 5 (18.7); 20 (20.5); 7 (14.6; chip ״14.6 fs. אפשר עוד קצת פחות״); on a later visit, any flash with mirrors (chip ״החזירו את המראות ל־0״).
     Hint: ״מה מאריך הבזק קצר מאוד, ומה מאריך הבזק שכבר נכנס ארוך?״ Why: ״קצר יותר בכניסה פירושו יותר צבעים, והזכוכית מפזרת אותם. ארוך יותר בכניסה פירושו פשוט ארוך יותר. הטוב ביותר באמצע: שם הזכוכית מוסיפה בדיוק כמו מה שנכנס, וההבזק יוצא ארוך פי `\sqrt2`. מיקרוסקופ לייזר שיש בו עדשות זכוכית משלם את המחיר הזה.״
  2. `mirrors` (tab ״הבזק״; the slider of the mirrors appears) — ״יש גם מראות מיוחדות, שמחזירות את הגלים הקצרים מעט לפני הארוכים. קבלו ביציאה הבזק של 5.0 fs או פחות.״ Until mission 1 is solved the chip under it is ״קודם משימה 1״. Done after ״שלחו״, on the number as printed: 4 or 5 bounces with 3.0 to 4.5 fs, 8 of 455 settings (8.8 % of the flash's travel; the bounces have 13 places). Recipe: 4 bounces, 4.0 fs (4.7). Fails: the 9.5 of the last mission with 4 bounces (9.6; chip ״המראות מסודרות, אבל אין כאן די צבעים״); 4 fs with 10 bounces (27.8; chip ״עכשיו הכחול מקדים״); 4 fs with 3 (8.5); 5 fs with 4 (5.4).
     Hint: ״מראה אינה מוסיפה צבעים. מה צריך להיות בהבזק עוד בכניסה?״ Why: ״הזכוכית לא הרסה דבר. Δω לא השתנה בה, ורק המכפלה גדלה. במראות שבסימולציה 4 או 5 החזרות אוספות את הצבעים בחזרה, והמכפלה יורדת קרוב ל־½. מתחת לזה אי אפשר: כדי לקבל 5 fs צריך להביא צבעים ל־5 fs כבר בכניסה. עודף מראות מפזר אותם שוב, בסדר הפוך.״
  3. `window` (tab ״מפה״) — ״בהקלטה שני צלילים שנבדלים ב־45 Hz, ואחריהם שתי נקישות במרחק 50 ms. מצאו חלון שמפריד בשני הזוגות: מרחק של 5.0σ לפחות בכל אחד.״ Done on release, on the numbers as printed: 9.0, 9.5 or 10.0 ms, 5.6 % of the travel. Recipe: 9.5 ms (5.3 and 5.4). Fails: 3 ms (16.7 and 1.7: the tones melt, and beat; chip ״הנקישות נפרדות, והצלילים התמזגו״); 20 ms (2.5 and 11.3; chip the other way round); 8.5 (5.9 and 4.8); 10.5 (4.8 and 5.9).
     Hint: ״חלון קצר מפריד נקישות. מה הוא עושה לצלילים?״ Why: ״זו גם התשובה לצליל הקצר מתחילת השיעור. הכתם שעל המפה יכול להיות צר או נמוך, אבל לא שניהם. בין הזוגות יש 50 ms על 283 rad/s, מכפלה של 14.1, והדרישה שלכם צרכה 12.5. אילו נבדלו הצלילים רק ב־36 Hz, לא היה חלון שמספיק. ובחלון קצר הם לא נעלמים: הם הופכים לפעימות, 45 בשנייה.״
- **Not printed before found:** 30.1 and 20.5; 9.5 and √2; the mirrors before mission 1 is solved; 14.1 and 12.5.
- **Model line.** ״הבזק״: `kit.m('Δt·Δω = 0.71')` with `kit.m('Δω = 0.053 rad/fs')`; ״מפה״: `kit.m('Δt = 9.5 ms')` and `kit.m('Δω = 53 rad/s')`.
- **Runs, and what is kept.** ״שלחו״: the flight, 2.5 s, then the flash stands behind the glass; reduced motion: it stands there at once. The map answers at once. `K.keep`: the flash, the bounces, the last flash sent; the window.
- **Height.** The flash tab with its controls is 527 px at 390 and 592 at 320.
- **Start.** Opens on ״הבזק״ with the prediction. After it: 20 fs, 0 bounces. Tab ״מפה״: window 3 ms.
- **Reference.** `calc/l4.js`, `calc/glass.js`, `calc/missions.js 4`.

> The packet's phase after a delay dispersion G: with `s = G/(2Δt₀²)` (a pure number), the frequency grows along the packet as `ω₀ + (s/(1+s²))·t/(2Δt₀²)`, t behind the middle positive. For the drawing the shift is enlarged so that the edge reaches full red and full blue at `s = 3`; the legend says ״הצבעים מוגזמים״. With cycles drawn inside, 3 fs on a scale that also holds 30 leaves 3.5 px for a cycle, saw teeth: hence the envelope alone (H3-11).
> Which way: longer waves run ahead in glass (n falls with the wavelength); the packet flies to the right, so its right end is red. In both editions.
> Why the tones come first and the clicks after (H3-03, H-20): sounding together they interfere, and at the right window the map is a chessboard under a ✓ that says ״נפרדו״.

### THEORY ANIMATION
Five thin waves in five colours, one above another, all with a crest at the same place; under them their sum: a packet, and far off a second and a third (five waves meet again). Then nine waves over the same band: the copies move away. Then nine waves over twice the band: the packet is half as long. 9 s; in the end the first sum and the last stand one above the other. Reduced motion: that end state. The packet is a graph in *space* (axis `x`), not in time.

**`enrich`: ״למה דווקא חצי?״.** ״הפעם ההוכחה, למי שרוצה אותה. ניקח `f` ממשית, סביב הזמן 0 והתדירות 0, עם `\int f^2dt=1`. התבוננו באינטגרל של ריבוע, `\int(tf+s f')^2dt`. הוא אינו שלילי בשום `s`. נפתח אותו:
האיבר הראשון הוא `\int t^2f^2dt=\Delta t^2`. באיבר האחרון `\int f'^2dt=\Delta\omega^2`: גזירה כופלת כל צליל ב־`\omega`, והאנרגיה נשמרת במעבר לתדירות. באיבר האמצעי עומד `2s\int tff'dt=s\int t\,(f^2)'dt`, וזה `-s`, כי `\int\left(tf^2\right)'dt=0`.
קיבלנו פרבולה ב־`s` שאינה יורדת מתחת לאפס: `\Delta t^2-s+s^2\Delta\omega^2\ge0`. לכן יש לה לכל היותר שורש אחד, והדיסקרימיננטה אינה חיובית: `1-4\Delta t^2\Delta\omega^2\le0`. זה המשפט. ומתי יש שוויון? כש־`tf+s f'=0`, כלומר `f'=-tf/s`. הפתרון הוא `e^{-t^2/2s}`: פעמון גאוס, ורק הוא.״

---

## 5. `mm-dirac-delta` — פונקציית דלתא של דיראק

**One idea:** a kick has an area and no width. It is known by what it does under an integral. It holds all frequencies equally; so the answer to one kick is the answer to every force.
**Sub (catalogue):** ∫f(x) δ(x−a) dx = f(a), מקור נקודתי.
**Time:** theory 9.0 · simulation 10.5 · example and quiz 6 · problem 6.

### Theory (draft)

**[5.1] Hook (51 w, 1 f)** פטיש מכה בפעמון. הכוח ענק, המגע נמשך פחות מאלפית השנייה, ואיש אינו יודע את צורתו המדויקת. לצליל הנמוך של הפעמון זה כמעט לא משנה. מה שנשאר אצלו הוא המתקף `p=\int F\,dt`, השטח שמתחת לגרף. איך מתארים דבר שיש לו שטח ואין לו רוחב? וחוב ישן: איך ידעה נקישה אחת את כל עקומת התהודה?

**[5.2] שטח 1, רוחב כמעט 0 (66 w, 6 f)** ניקח צפיפות שכל המשקל שלה בקטע ברוחב `\varepsilon` סביב `a`, והגובה שלה `1/\varepsilon`. השטח 1. נצמצם את הקטע: הגובה עולה בלי גבול, השטח נשאר 1. את מה שמתקבל בגבול מסמנים `\delta(x-a)`. אין לו גובה, ולכן אינו פונקציה רגילה. אבל יודעים מה הוא עושה בתוך אינטגרל. בקטע צר כל כך `f` כמעט קבועה, ושווה `f(a)`:

FBOX \int f(x)\,\delta(x-a)\,dx=f(a) | פונקציית דלתא של דיראק | f, פונקציה רציפה ב־a | a, הנקודה שבה נמצא כל המשקל; היא צריכה להיות בתוך תחום האינטגרציה

הצורה אינה חשובה: גם פעמון צר נותן בגבול אותו דבר.

**[5.3] ex-block: הגבול במספרים (24 w, 5 f)** `f(x)=x^2`, ו־`a=2`. הממוצע של `x^2` על קטע ברוחב `\varepsilon` סביב 2:
1. ברוחב 1: 4.0833.
2. ברוחב 0.1: 4.0008.
3. ברוחב 0.01: 4.00001.

בדיקה: בגבול 4, וזה `f(2)`.

**[5.4] יחידות (22 w, 4 f)** השטח הוא מספר טהור, `\int\delta(x)\,dx=1`. לכן ל־`\delta(x)` יש יחידות של אחד חלקי `x`, כמו לכל צפיפות. מכה ברגע 0 היא הכוח `F(t)=p\,\delta(t)`: ניוטון־שנייה חלקי שנייה.

**[5.5] mis-block (24 w, 3 f)** ״`\delta(2x)` ו־`\delta(x)` שוות: שתיהן 0 בכל מקום, ואינסוף ב־0.״ אינסוף אינו מתאר אותן, השטח כן. מלבן שמכווצים אותו פי 2 לרוחב מאבד חצי מהשטח. לכן `\delta(2x)=\tfrac12\delta(x)`.

**[5.6] ממה עשויה מכה? (74 w, 6 f)** נציב את המכה בהתמרת פורייה:

MLINE \int\delta(t)\,e^{-i\omega t}\,dt=1

אותו מספר בכל תדירות. זה הקצה של השיעור הקודם: קצר בלי גבול, רחב בלי גבול. מכה היא כל התדירויות בבת אחת, ובמידה שווה. וזו התשובה לחידה. המסה שקיבלה נקישה שמעה מקהלה שלמה, זמרת לכל תדירות, וענתה לכל אחת מהן כמו בפרק ג׳. ניקח את המשוואה של ״תנודות מאולצות ותהודה״. במקום `F_0\cos\omega t` עומד מימין `p\,\delta(t)`. מתמירים את שני האגפים, וכמו שם כל נגזרת כופלת ב־`i\omega`:

MLINE m\,(\omega_0^2-\omega^2+2i\gamma\omega)\,X=p

זה הספקטרום מהשיעור על התמרת פורייה, עם `v_0=p/m`.

**[5.7] כל כוח הוא שורה של מכות (55 w, 2 f)** נפרוס כוח כלשהו לרגעים קצרים. כל רגע הוא מכה קטנה, `F(t')\,dt'`. התגובה למכה של יחידה אחת היא התנודה הדועכת שאתם מכירים, `g(t)=\dfrac{1}{m\omega_1}e^{-\gamma t}\sin\omega_1t`. המשוואה ליניארית, ולכן התגובות מתחברות:

FBOX x(t)=\int_{-\infty}^{t}F(t')\,g(t-t')\,dt' | מי שיודע מכה אחת יודע הכול | g(t), התגובה למכה של יחידה אחת | t', הרגע של כל מכה; רק מכות שכבר היו, והמסה נחה לפניהן | t-t', הזמן שעבר מאז המכה

כך גם באולם קונצרטים. מחאת כף אחת והקלטה של מה שחוזר מספיקות כדי לחשב איך יישמע שם כל צליל שיושמע מאותו מקום.

**[5.8] והצד השני: צליל נצחי (23 w, 2 f)** ב־`e^{i\omega_0t}` כל המשקל נמצא בתדירות אחת. לכן הספקטרום שלו הוא `2\pi\,\delta(\omega-\omega_0)`: הציבו בדרך חזרה, ויצא הצליל. הקווים של טור פורייה הם שורה של דלתאות.

**[5.9] מקור נקודתי (68 w, 4 f)** במשפט גאוס נשארה שאלה פתוחה. לשדה `\hat r/r^2` דיברגנץ 0 בכל נקודה חוץ מהראשית, ובכל זאת יוצא מכל כדור שעוטף אותה שטף `4\pi`. האם המשפט נשבר? נחליף את הנקודה בכדור קטן שהמקור מפוזר בו. מחוץ לו השדה אותו שדה. נקטין את הכדור: הדיברגנץ שבתוכו עולה בלי גבול, והאינטגרל שלו נשאר `4\pi`. זו דלתא, בשלושה ממדים:

FBOX \nabla\cdot\frac{\hat r}{r^2}=4\pi\,\delta^3(\vec r) | מקור נקודתי | \delta^3(\vec r), המכפלה δ(x)δ(y)δ(z); ביחידות של אחד חלקי נפח

משפט גאוס נכון גם כאן. מטען נקודתי הוא הצפיפות `\rho=q\,\delta^3(\vec r)`.

ANIM anim-mm-dirac-delta | כדור טעון מתכווץ: הצפיפות עולה, השדה בחוץ והשטף דרך הקליפה אינם משתנים

**[5.10] מבט לאחור (60 w, 0 f)** השיעור הראשון של הקורס שאל מה אפשר לדעת על מטוטלת עוד לפני שפותרים. מאז היא חזרה שוב ושוב. קירבנו את הכוח שלה בטור, תיארנו אותה כצל של חץ מסתובב, כתבנו לה משוואה, ריסנו ודחפנו. הכלים התחלפו, ורעיון אחד חזר ברבים מהם: דבר מסובך הוא סכום של דברים פשוטים, אם יודעים איך להסתכל. חזקות בטור טיילור, כיוונים עצמיים במטריצה, צלילים בפורייה.

**[5.10b] ומכאן (53 w, 0 f)** שני קורסים באקדמיה דורשים רק את המכניקה של הבגרות ואת הכלים שכבר בידכם: מכניקה אנליטית, שבה תחזור המטוטלת, ותרמודינמיקה, שאחריה באה מכניקה סטטיסטית. שלושה נשענים גם על פרקים אחרים של הבגרות, חשמל, מגנטיות ואופטיקה: יחסות פרטית, אלקטרודינמיקה, שבה מטען רועד משדר ספקטרום, ותורת הקוונטים, שבה מקום ותנע הם שני צדדים של התמרת פורייה.

> `[5.2]` ״אין לו גובה״: the drawing is an arrow whose length is the area, with the area written beside it.
> `[5.6]` The equation is named by its lesson and only its right side is exchanged; that a derivative multiplies by `iω` was used there too. If asked: `x` and its velocity are 0 long before and long after, so `ẋ → iωX` with nothing left over (by parts, or: the arrow `e^{iωt}` is multiplied by `iω` when differentiated, and the function is a sum of such arrows; the second is the reason to give).
> `[5.7]` ״והמסה נחה לפניהן״: the formula is of a mass that was at rest before the force; whoever starts with a swing adds it. ״מאותו מקום״: one clap answers for one place on the stage and one seat. `g` here is a response, and `g` in 5.10's pendulum is not named. The gravity `g` of the guided problem is on another tab; its text says ״`g=9.8` m/s²״.
> `[5.9]` The passage in chapter E ends with ״האם המשפט נשבר?״: the same words on purpose.
> `[5.10b]` The needs are the catalogue's (`needs:`, read on Dec 24; compared again by P1): analytical mechanics and thermodynamics want the Bagrut's mechanics and this course; statistical mechanics also thermodynamics; relativity also `magnetism`; electrodynamics `electro` and `magnetism`; quantum theory `mechanics`, `optics`, `magnetism`. The text says what a course wants and never that its lessons are open: none is (H-7, H-10). That the course is finished is said by the page itself after the last step (`_acadCourseEnd`, H-16), with the course's name and its count of lessons.

**Not to print in the theory (M-2):** that a push of one whole period leaves the mass at rest, and what it has to do with the push's spectrum; how short is a kick (that it is a question of the period); half a period, a third of a period; ״השרשרת נסגרת״.

**`example` above the quiz: ״פטיש קשה, פטיש רך״.** ״פעמון מצלצל בכמה תדירויות, ביניהן 500, 1000 ו־3000 Hz. כשפטיש לוחץ עליו בכוח קבוע במשך `\tau`, כל תנודה מקבלת חלק `\left|\dfrac{\sin x}{x}\right|` ממה שהייתה מקבלת ממכה אמיתית, עם `x=\omega\tau/2`. זה הספקטרום של הדחיפה.״
1. ״פטיש פלדה: 0.10 ms. מה מקבלות 500, 1000 ו־3000 Hz?״ → ״כמעט הכול: 100%, 98% ו־86%.״
2. ״פטיש עטוף לבד: 0.80 ms.״ → ״76%, 23% ו־13%.״
3. ״איזה מהם נשמע בהיר?״ → ״הפלדה. במכה הקצרה נשארו גם הצלילים הגבוהים, והלבד מחק אותם. לכן פטיש רך נותן צליל עמום. בפסנתר פטישי הלבד מתקשים עם השנים, והצליל נעשה חד יותר.״

> No contact here lasts a whole period of a tone, so no share is 0: the example stands open before the simulation, and the zero belongs to the prediction (H-11).

**Quiz (6).**
1. ״מהו `\int_0^1x^3\,\delta(x-2)\,dx`?״ — ״8״ (f(a), without a look at the range) · ״1״ (the end of the range) · **״0״** · ״אינסוף״. Explain: ״הנקודה 2 נמצאת מחוץ לתחום, ובתוכו אין כלום.״
2. ״במכניקה סטטיסטית מופיעה `\delta(E-E_0)`, ו־`E` היא אנרגיה. מה היחידות שלה?״ — ״ג׳אול״ · **״אחד חלקי ג׳אול״** · ״אין לה יחידות: היא 0 או אינסוף״ · ״אחד חלקי מטר, כמו כל דלתא״ (the text's x). Explain: ״השטח הוא מספר טהור, ולכן היחידות הפוכות לאלה של המשתנה.״
3. ״מהו `\int f(x)\,\delta(3x-6)\,dx`, כשהתחום הוא כל הציר?״ — ״`f(2)`״ (the place, without the area) · ״`f(6)/3`״ (the number that stands there) · ״`3f(2)`״ (stretched the wrong way) · **״`f(2)/3`״**. Explain: ״המשקל נמצא במקום שבו `3x-6=0`, כלומר ב־2. הכיווץ פי 3 משאיר שליש מהשטח.״
4. ״שתי מכות שוות, בהפרש של שנייה אחת. איך נראה `|F|^2` שלהן?״ — ״שטוח, גבוה פי 2 ממכה אחת״ (energies add) · **״גלי, ויש בו תדירויות חסרות״** · ״שטוח, וגבוה פי 4 מזה של מכה אחת״ (amplitudes add) · ״פסגה אחת, ב־1 Hz״ (a rhythm is a tone). Explain: ״לכל תדירות יש שני חצים שווים, והזווית ביניהם `\omega` כפול שנייה. היכן שהם מנוגדים לא נשאר דבר. כך גם בשני סדקים.״
5. ״ידועה התגובה `g(t)` למכה של יחידה אחת. מפעילים על המסה, שנחה, כוח קבוע `F_0` מהרגע 0. מה תהיה ההעתקה ברגע `t`?״ — ״`F_0\,g(t)`״ (one kick only) · ״אי אפשר לדעת: מכה אחת נגמרת, והכוח נמשך״ · **״`F_0` כפול השטח שמתחת ל־`g`, מ־0 עד `t`״** · ״`F_0` כפול השיפוע של `g`״. Explain: ״כוח קבוע הוא שורה צפופה של מכות שוות, וכל אחת מביאה את `g` של הזמן שעבר מאז. בסוף מתקבל `F_0/k`, המתיחה הסטטית.״
6. ״מהו האינטגרל של `\nabla\cdot(\hat r/r^2)` על כדור ברדיוס 1 m סביב הראשית, ועל כדור ברדיוס 2 m?״ — **״`4\pi` ו־`4\pi`״** · ״`4\pi` ו־`16\pi`״ (as the area) · ״`4\pi` ו־`32\pi`״ (as the volume) · ״0 ו־0״ (zero everywhere). Explain: ״כל המקור בראשית, ושני הכדורים מכילים אותה.״

**Guided problem: ״מנוף בלי נדנוד״.** ״עגלה של מנוף נוסעת על קורה, וממנה תלוי מטען בכבל של 6.0 m. המטען הוא מטוטלת, כמו בשיעור הראשון של הקורס. העגלה צריכה להגיע למהירות של 1.5 m/s, והפועלים למטה רוצים שהמטען יהיה תלוי בשקט. התנודות קטנות, והחיכוך זניח. `g=9.8` m/s². ביחס לעגלה, כל שינוי מהירות שלה הוא מכה למטען.״

| # | Question | unit | answer | tol | Arithmetic; wrong routes |
|---|---|---|---|---|---|
| 1 | ״מהו זמן המחזור של המטען?״ | s | 4.92 | 0.04 | 2π√(6.0/9.8). **slip 0.78**: ״זה `\sqrt{L/g}`. חסר `2\pi`.״ |
| 2 | ״הנהג קופץ בבת אחת ל־1.5 m/s. מה תהיה משרעת התנודה של המטען?״ | m | 1.17 | 0.02 | v/ω₀ = 1.5/1.278. **slip 7.38**: ״כפלתם בזמן המחזור. משרעת היא מהירות חלקי `\omega_0`.״ **slip 1.92**: ״מהירות מרבית היא `\omega_0` כפול משרעת. מה צריך לחלק?״ |
| 3 | ״במקום זאת הוא מאיץ בתאוצה קבועה. מה התאוצה הגדולה ביותר שבסופה המטען תלוי בשקט?״ | m/s² | 0.305 | 0.005 | over one whole period: 1.5/4.92. **slip 0.610**: ״זה בחצי מחזור. מה קרה למסה שבסימולציה אחרי חצי מחזור?״ |
| 4 | ״ויש דרך מהירה יותר: שתי קפיצות של 0.75 m/s. כמה זמן צריך לחכות ביניהן?״ | s | 2.46 | 0.03 | half a period. **slip 4.92**: ״אחרי מחזור שלם המטען נע כמו ברגע הקפיצה הראשונה. השנייה תגדיל את התנודה.״ **slip 1.23**: ״ברבע מחזור המטען נמצא בקצה. הוא עוד לא חוזר.״ |
| 5 | ״הנהג מיהר, וקפץ בפעם השנייה כבר אחרי 2.00 s. איזו משרעת נשארה? חברו שני חצים.״ | m | 0.34 | 0.012 | arrows of 0.587 at an angle of 1.278·2.00 = 2.556 rad = 146°: 2·0.587·cos 73°. **slip 0.59**: ״זה החץ של קפיצה אחת.״ **slip 1.12**: ״הזווית בין החצים היא 146°. לסכום דרוש הקוסינוס של חציה, לא הסינוס.״ |

Step 3's explain: ״האצה קבועה היא שורה צפופה של מכות קטנות. אחרי מחזור שלם החצים שלהן פונים לכל הכיוונים, וסכומם 0. גם אחרי שניים ושלושה מחזורים, אבל אז התאוצה קטנה יותר.״ Step 4's: ״חצי מהזמן של שלב 3. הקפיצה השנייה פוגשת את המטען כשהוא חוזר בנקודה הנמוכה, ועוצרת אותו. יש מנופים שהמחשב שלהם עושה את זה בעצמו.״ Step 5's: ״נשארו 29% מהמשרעת של שלב 2. בשיעור הראשון של הקורס ידענו על המטוטלת דבר אחד, את זמן המחזור, וגם אותו רק עד כדי מספר. עכשיו אתם יודעים להביא אותה למנוחה בשתי מכות.״ No answer equals a number in the text.

### SIMULATION BRIEF — type `mm-dirac-delta`: ״מכות ודחיפות״
- **Controls.** Two tabs.
  Tab ״דחיפה״: the slider ״משך הדחיפה״, 5…200 ms, step 1, − and + (**after the prediction only**); the button ״דחפו״.
  Tab ״מכות״: a strip of time, 0…700 ms, on which kicks stand as arrows; the first is fixed at 0; the hand drags the second, and in mission 3 also the third, snap 10 ms (keys: Tab chooses, ← → move by 10 ms; − and + for the chosen kick); the button ״הריצו״.
  **Before the prediction is answered** tab ״דחיפה״ shows one mass at rest, the short kick with ״20 cm״ beside a ghost of its swing, and the long low push of the same area with the bracket ״מחזור אחד״: no slider, no arrows.
- `desc` (draft): ״מסה על קפיץ, בלי ריסון. בלשונית ״דחיפה״ בוחרים כמה זמן נמשכת הדחיפה. המתקף, כלומר השטח, תמיד אותו מתקף: דחיפה ארוכה יותר היא חלשה יותר. בלשונית ״מכות״ מניחים מכות שוות על ציר הזמן. מימין נבנית שרשרת של חצים: כל מכה מוסיפה חץ באורך קבוע, והזווית שלו נקבעת לפי הרגע שבו היא באה, ביחס לזמן המחזור. אורך הסכום הוא המשרעת שנשארת.״
- **Computes.** Kick `p` = 0.50 N·s on 0.25 kg, 25 N/m: ω₀ = 10, T = 628 ms, 20.0 cm. A push of length τ leaves the share `|sin x/x|`, `x = ω₀τ/2`; kicks at `t_k` leave `|Σe^{−iω₀t_k}|` (`calc/l5.js`; the motion during a push by its closed form, checked by a step-by-step integration). Mission 1's second mass: ω = 140 rad/s, period 45 ms. Everything runs 4 times slowed (`SIM_PACE` 0.25), and the fast mass is drawn with an amplitude enlarged; the chip says both.
- **Shows.** The mass on the spring; the push over it as a block (its area hatched) or the kicks as arrows; the trace x(t) thin below, on the strip's own axis, 0…700 ms: what comes after is seen on the mass; at the right the chain of arrows and its sum. What is left: in tab ״דחיפה״ in percent of one kick with one decimal, in tab ״מכות״ in whole percents.
- **Prediction** (first; tab ״דחיפה״). ״המסה נחה. מכה קצרה מעניקה לה תנודה של 20 cm. עכשיו נותנים לה אותו מתקף בדיוק, אבל מורחים אותו: כוח חלש וקבוע שנמשך זמן מחזור אחד שלה. מה תעשה המסה אחרי שהכוח ייפסק?״ — ״תתנודד ב־20 cm, כי המתקף אותו מתקף״ · ״תתנודד יותר, כי הכוח פעל עליה זמן רב״ · **״תעמוד במקום״** · ״תתנודד פחות, כי הכוח היה חלש״.
  Why: ״כל רגע של הדחיפה הוא מכה קטנה, ומוסיף חץ קטן. במשך מחזור שלם החצים פונים לכל הכיוונים, והשרשרת נסגרת לעיגול: הסכום 0. אפשר לומר זאת גם אחרת. הדחיפה היא אות, ובספקטרום שלה חסרה דווקא התדירות של המסה הזאת.״ After the answer the push runs (2.5 s): the mass goes out 6.4 cm, comes back and stops as the force ends, while the chain closes. The end: the mass at rest, the closed ring, the whole trace. Reduced motion: that end state at once.
- **Missions.**
  1. `two` (tab ״דחיפה״) — ״שתי מסות מקבלות אותה דחיפה. לאיטית זמן מחזור של 628 ms, ולמהירה 45 ms. בחרו משך דחיפה שהוא כמעט מכה בשביל האיטית (98.0% לפחות), ומשאיר את המהירה כמעט במנוחה (12.0% לכל היותר).״ Done after ״דחפו״, on the numbers as printed: 40 to 51 ms, 5.6 % of the travel. Recipe: 45 (99.2 and 0.3). Fails: 5 ms, ״קצר זה מכה״ (100.0 and 98.0); 20 (99.8 and 70.4); 90, two periods of the fast one (96.7 and 0.3); 200 (84.1 and 7.1).
     Hint: ״מה ראיתם בדחיפה שנמשכה מחזור שלם?״ Why: ״״קצר״ אינו תכונה של הדחיפה, אלא יחס בין המשך שלה לזמן המחזור של מי שמקבל אותה. לאיטית 45 ms הם פחות מעשירית מחזור, ולכן זו מכה. למהירה זה מחזור שלם, ולכן זה כלום. כך בוחרים פטיש לפעמון.״
  2. `stop` (tab ״מכות״) — ״המסה קיבלה מכה ברגע 0. תנו לה עוד מכה אחת, שווה לראשונה ובאותו כיוון, שתעצור אותה: שתישאר עד 15% מהתנודה.״ Done after ״הריצו״: 300, 310 or 320 ms (14, 4 and 6 % left), 7 px a side. Recipe: 310 ms. Fails: 630, a whole period (200 %); 160, when it stands at the end (139 %); 330 (16 %; chip ״כמעט: נשארו 16%״); 290 (24 %).
     Hint: ״מכה באותו כיוון יכולה גם לבלום. מתי?״ Why: ״אחרי חצי מחזור המסה חוזרת דרך נקודת ההתחלה, באותה מהירות ובכיוון ההפוך. אותה מכה מאפסת אותה. בחצים: הזווית היא 180°, והשניים מתקזזים. זוכרים את הילדה על הנדנדה? לכן דחיפות בקצב כפול כמעט לא הזיזו אותה.״
  3. `three` (tab ״מכות״) — ״עכשיו שלוש מכות שוות, כולן באותו כיוון, והראשונה ברגע 0. שהמסה תעמוד אחרי השלישית: עד 15% מהתנודה.״ Done after ״הריצו״: 7 of 2415 settings, the second at 200 to 220 with the third at 410 to 430, 7 px a side for each while the other stands right. Recipe: 210 and 420 ms (1 %). Fails: 310 and 630, each half a period after the last (100 %: two cancel and one is left); 160 and 310 (104 %); 100 and 200 (208 %); 220 and 440 (18 %).
     Hint: ״שני חצים שווים מתקזזים כשהם מנוגדים. איך צריכים לעמוד שלושה?״ Why: ״שלושה חצים שווים נסגרים למשולש, והזווית בין אחד לבא אחריו היא 120°: שליש מחזור. ארבעה ייסגרו לריבוע, ודחיפה רצופה לעיגול. זה החץ המסתובב מפרק ב׳, והוא מלווה אותנו עד השורה האחרונה של הקורס.״
- **Not printed before found:** ״תעמוד״; that the length of a push counts against the period; 314 and 209 ms; triangle, circle.
- **Model line.** Tab ״דחיפה״, two masses in one line: `'איטית '+kit.m('0.992')+' · מהירה '+kit.m('0.003')`, the formula being in the theory; after the prediction, with one mass, `kit.m('|sin x / x| = 0.000')` with `kit.m('x = ω₀τ/2')`; tab ״מכות״ `kit.m('|1 + e^{−iω₀t₂}| = 1.46')` and, in mission 3, `kit.m('|1 + e^{−iω₀t₂} + e^{−iω₀t₃}| = 1.04')`: braces, and a 1 for the kick at 0.
- **Runs, and what is kept.** ״דחפו״ and ״הריצו״: two periods of the slow mass after the last kick or the end of the push, then the figure stops drawing; reduced motion: the whole trace, the closed or open chain, and the mass at rest or a ghost at both ends of its swing. `K.keep`: τ, the kicks, the trace of the last run.
- **Start.** Opens on ״דחיפה״ with the prediction. After it: 5 ms, both masses. Tab ״מכות״: the second kick at 150 ms, the third (mission 3) at 600.
- **Reference.** `calc/l5.js`, `calc/missions.js 5`.

> The picture has an arrow chain and a trace against time, the trace small: lesson 4 had none, so two lessons in a row do not share it.
> The starts of tab ״מכות״ are no answers: 150 ms leaves 146 %; 150 and 600 leave 215 %.

### THEORY ANIMATION
A charged ball, its density as a shade, a shell round it at a fixed distance with the field's arrows on it. The ball shrinks in four steps to a tenth of its radius; the shade grows darker, the number ״צפיפות: פי 1000״ runs with it, and the arrows on the shell stand still, with ״שטף: 4πk״ beside them. In the end a dot with the sign `q δ³(r)`. 8 s. Reduced motion: first and last state side by side.

**`enrich`: ״בלון באיה סופיה״.** ״איה סופיה שבאיסטנבול הייתה יותר מתשע מאות שנה כנסייה, ושרו בה תחת כיפה ענקית. ההד בה נמשך יותר מעשר שניות. היום אי אפשר לשיר שם כמו אז. אבל חוקרים קיבלו רשות לפוצץ בה כמה בלונים, והקליטו.
פיצוץ של בלון הוא כמעט דלתא: קצר, חזק, ובו כל התדירויות. מה שהמיקרופון הקליט אחריו הוא `g(t)` של הבניין. מקהלה שרה באולפן יבש, בלי הד, והמחשב חישב את `\int F(t')\,g(t-t')\,dt'`: כל רגע של השירה הוא מכה קטנה, וכל מכה מקבלת את ההד של איה סופיה. התוצאה נשמעת כאילו שרו שם. כך עובד גם ההד המלאכותי בתוכנות להקלטת מוזיקה.״
(Sources in §7: four balloons, in 2010, with permission; a reverberation of 11 s. A church from 537 to 1453.)

---

## 6. The formula sheet block (`ACAD_FORMULAS['math-methods']`, eighth and last block)

`{ch:'פרק ח: טור פורייה והתמרת פורייה', rows:[…]}`. Thirteen rows; the four marked say what the chapter was about.

| `k:1` | `f` | `d` |
|---|---|---|
| ✓ | f(t) = a₀/2 + Σ(aₙ cos nωt + bₙ sin nωt), ω = 2π/T | טור פורייה: כל גל חסום שחוזר אחרי T; בקפיצה הטור נותן את האמצע |
| | aₙ = (2/T)∫f cos nωt dt, bₙ = (2/T)∫f sin nωt dt | על מחזור שלם; מקדם הוא היטל |
| | קפיצה: 1/n · פינה: 1/n² | כמה מהר קטנים המקדמים |
| | ⟨f²⟩ = a₀²/4 + ½Σ(aₙ² + bₙ²) | האנרגיה היא סכום הריבועים (פרסוול) |
| ✓ | F(ω) = ∫f(t) e^(−iωt) dt, f(t) = (1/2π)∫F(ω) e^(iωt) dω | התמרת פורייה והדרך חזרה (בקפיצה: האמצע); ה־2π עומד ליד dω, ורק שם |
| | ∫f² dt = (1/2π)∫\|F\|² dω | הספקטרום \|F\|²: איפה האנרגיה |
| | f = e^(−γt) מ־t = 0: F = 1/(γ + iω) | דעיכה פשוטה |
| | X(ω) = v₀/(ω₀² − ω² + 2iγω) | מתנד שקיבל מכה; רוחב מלא של \|X\|² בחצי הגובה: 2γ בקירוב, בריסון חלש |
| ✓ | Δt·Δω ≥ ½, Δx·Δk ≥ ½ | סטיות התקן של \|f\|² ושל \|F\|²; שוויון רק בפעמון גאוס |
| ✓ | ∫f(x) δ(x−a) dx = f(a) | דלתא של דיראק; f רציפה ב־a, והתחום מכיל את a |
| | δ(cx) = δ(x)/\|c\| | היחידות של δ(x): אחד חלקי x |
| | x(t) = ∫F(t′) g(t−t′) dt′, g = e^(−γt) sin ω₁t/(mω₁) | כל כוח הוא שורה של מכות; המתנד נח לפניהן |
| | ∇·(r̂/r²) = 4πδ³(r) | מקור נקודתי; ρ = qδ³(r) |

> The first and the fifth rows are the longest: `check_sheet` at 360 px; if one runs over, its second formula goes into the next row. The third row has words in `f`: if the sheet's rows must be formulas, `aₙ, bₙ ∝ 1/n` with ״ליד קפיצה״ in `d`.

---

## 7. Quantities and constants used in the chapter (with NOTATION §6, §9.10, §10.7)

| Quantity | Value | Where | Source |
|---|---|---|---|
| Middle C | 262 Hz | L1 | equal temperament, from memory |
| A clarinet's low notes: tones 2 and 4 are weak | | L1 | [UNSW](https://newt.phys.unsw.edu.au/jw/clarinetacoustics.html) (P1). For the flute no number was found, and none is claimed |
| A telephone line; a man's voice | 300 to 3400 Hz; from some 90 to 155 Hz | L1 mission 1 | [Canadian Audiologist](https://canadianaudiologist.ca/?p=934) (P1) |
| The string | 60 cm; plucked 4.0 mm at the middle | L1 | invented |
| Power supply with a switch | 12 V, a quarter of the time, 100 kHz, edges of 0.80 μs; radio at 1.00 MHz | L1 problem | invented, realistic (real ones switch in tens of nanoseconds, and the edges are slowed far less: the size is chosen so that the learner sees 1/4) |
| Tides: 12.42 h and 12.00 h | meet every 14.8 days | L1 `enrich` | from memory; computed |
| Thomson's machine; Normandy | 1872, ten tones, a year in about four hours; June 1944 | L1 `enrich` | [Science Museum](https://collection.sciencemuseumgroup.org.uk/objects/co53901), [Physics Today](https://physicstoday.aip.org/features/the-tide-predictions-for-d-day) (P1) |
| Lock-in: signal, hum, noise | 1.0, 1000 and 100 μV; 10,000 readings a second | L2 `example` | invented |
| A laser range finder flickers at several frequencies | | L2 mission 2 | [patent US5082364](https://patents.google.com/patent/US5082364) (P1) |
| Mains | 230 V, 50 Hz, V₀ = 325 V | L2 problem | Israel; Bagrut |
| Chapter C's mass | 0.25 kg, 25 N/m, ω₀ = 10 rad/s, γ = 1.0 s⁻¹; kick 0.50 N·s, 2.0 m/s | L3, L5 | chapter C |
| Wine glass | 520 Hz, γ = 2.00 s⁻¹, 2γ = 0.637 Hz, Q = 817 | L3 `example` | chapter C |
| Protons at 1.5 T | 63.87 MHz; fat 3.5 parts in a million lower; opposed at 2.24 ms here, 2.3 ms in practice; decay 50 ms | L3 problem | 3.5: [RadioGraphics](https://pubs.rsna.org/doi/10.1148/rg.291075123); 2.3 ms and the dark fatty liver: [PMC4064084](https://pmc.ncbi.nlm.nih.gov/articles/PMC4064084/figure/F4) (P1); 42.577 MHz/T and 50 ms from memory |
| The mass in oil; the soft mass of the taps | ω₀ = 12, γ = 4; ω₀ = 10, γ = 0.25 | L3 simulation | invented |
| Two swings of a bridge | 8 and 16 rad/s, 1/γ = 0.67 and 2.00 s; 5 to 1 at the start | L3 simulation | invented; the method (width at half height) is the engineers' own |
| The Sun's tones | some 3500 modes; lives from half a day to days, 20 days near 2 mHz | L3 `enrich` | [arXiv 1009.0852](https://arxiv.org/pdf/1009.0852), [astro-ph/9612120](https://arxiv.org/pdf/astro-ph/9612120) (P1); five minutes from memory |
| A tone too short to have a pitch | some 12 to 15 ms are needed at 1000 Hz, more at lower tones | L4 | [SFU](https://www.sfu.ca/sonic-studio-webdav/cmns/Handbook5/handbook/Click.html) (P1) |
| The flash | 800 nm, 2.355 rad/fs; 3 to 20 fs (σ of `\|f\|²`) | L4 | a titanium-sapphire laser, from memory |
| Glass of the simulation | 36 fs² per mm at 800 nm; 5 mm | L4 | fused silica, 36.16 by `calc/glass.js` (dispersion formula from memory; P1's own derivative agrees). No page with the number was found: no text calls it measured |
| Mirrors of the simulation | −40 fs² a bounce | L4 | a model; −50 was found for one kind of layered ("chirped") mirror: [Szipőcs](https://www.physics.utoronto.ca/~photonic/wwwphotonics/dloads/SziposChirpMirrors1997.pdf) (P1) |
| The map's recording | tones 500 and 545 Hz, 0 to 130 ms; clicks at 165 and 215 ms | L4 | invented |
| The radio receiver | 1/γ = 50 μs, 6.4 kHz | L4 | chapter C |
| Sodium's yellow line | 589 nm, 16.2 ns, 9.8 MHz; 1.70 GHz at 500 K from the motion of the atoms | L4 `example` | [arXiv 0802.0779](https://arxiv.org/pdf/0802.0779) (P1); the second computed (`calc/l4.js`) |
| Sound in tissue | 1540 m/s; low frequencies for deep organs, high ones near the skin; 5.0 MHz | L4 problem | [NCBI](https://www.ncbi.nlm.nih.gov/books/NBK570593/), [Radiopaedia](https://radiopaedia.org/articles/ultrasound-frequencies?lang=gb) (P1) |
| Hammers | 0.10 ms and 0.80 ms of contact, constant force: 100, 98, 86 % and 76, 23, 13 % at 500, 1000, 3000 Hz | L5 `example` | invented; order of magnitude from memory. Piano hammers harden with playing and sound brighter: [Wikipedia](https://en.wikipedia.org/wiki/Piano_maintenance) (P1) |
| Crane | rope 6.0 m, 1.5 m/s: 4.92 s, 1.17 m | L5 problem | invented; the method: [a study of such commands](https://www.doi.org/10.11113/JT.V80.10297) (P1) |
| Balloons in Hagia Sophia | four, in 2010, with permission; 11 s of reverberation | L5 `enrich` | [Stanford](https://arts.stanford.edu/excavating-an-echo/) (P1) |

P1 read the text that the search returned, and not the pages themselves. Two facts from memory carry a computed number, and whoever finds a page should check them first: 42.577 MHz/T (the 63.87 MHz that the problem of lesson 3 gives) and the two periods of the tide (the 14.8 days). The others only set a scale.

---

## 8. Where each answer may first be printed (M-2; for the panel and for `check_missions`)

| Answer | First printed in | Must not appear in |
|---|---|---|
| L1 prediction: the height stays, the bump gets narrower; 9 % | its reveal | theory 1.7 (asks); caption of the animation; `enrich` (Gibbs is not mentioned there, for this reason) |
| L1 a wave has the period of a tone it lacks | mission 1 | theory 1.2; quiz 1 |
| L1 four times quicker, four times the tones; 16 | mission 2, tab ״קפיצה״ | theory 1.6 and the prediction's why (says that no finite sum is close everywhere); the mission's own text prints 4 tones at 10 % |
| L1 a touch leaves who stands still, or nearly; 12, 24, 36, 48 cm | mission 3 | theory 1.9 (a pluck in the middle); quiz 6 (a pluck at a third) |
| L2 prediction: each arrow by another angle | its reveal | theory 2.8 (says what the angle is, and nothing of a delay) |
| L2 one shadow for a tone is not enough: 65 % left | mission 1 | theory 2.8 says that both are needed, without a number |
| L2 35 %, and that one tone alone gives two answers | mission 2 | the prediction's why |
| L2 tone 3 opposed: 1.25; same energy, other shape | mission 3 | theory 2.6 |
| L3 prediction: `\|F\|²` does not change | its reveal | theory 3.3b, 3.7 (what `\|F\|²` says, not what it hides) |
| L3 the narrow one lasts, not the high one | mission 1 | theory 3.4 says ״דעיכה מהירה נותנת עקומה רחבה ונמוכה״ of one decay; no two peaks are compared |
| L3 ω₀ = 12.0, where the arrow points down | mission 2 | theory 3.6 (״גם באורך וגם בזווית״, no angle); chapter C has it, and the hint sends there |
| L3 4.40 s, seven swings (eight at 5.00) | mission 3, after ״הקישו״ | theory 3.2b; the animation has 2, 4, 8 s |
| L4 prediction: the longer one comes out shorter; 30 and 20.5 fs | its reveal | theory 4.6 (no glass) |
| L4 9.5 fs, √2 | mission 1 | the prediction's why |
| L4 mirrors gather, and add no colour | mission 2, once mission 1 is solved | theory 4.8 (a shutter adds colours); quiz 3 comes after the simulation |
| L4 a window for both pairs: 9 to 10 ms | mission 3 | theory 4.2 |
| L5 prediction: it stands still | its reveal | theory 5.1 to 5.7; the `example` (0.10 and 0.80 ms: no share is 0, since it stands open before the simulation) |
| L5 how short is a kick | mission 1 | theory 5.1 (״פחות מאלפית השנייה״ and ״כמעט לא משנה״, no measure) |
| L5 half a period; a third | missions 2 and 3 | theory; the guided problem uses both later |

**Against ruling G-19** (a mission's answer is not a number that the theory prints for another case): the theory of lesson 3 prints 2.64, 10.0, 0.66 and `2γ`; the missions want a width of 1.00, 12.0 and 4.40, and the 10.0 copied to the mass in oil fails. The theory of lesson 4 prints flashes of 12 and 5 fs; copied they fail in both missions (12 comes out at 14.2; 5 at 18.7 without mirrors and at 5.4 with them). 440 Hz and 0.16 s are nowhere in the map. Theory 1.5 prints the partial sums of the square wave for one to five tones, and no overshoot; the 4 tones that mission `edge` prints for a passage of 10 % fail at 2.5 % (8.5 %). The numbers of the missions of lessons 2 and 5 stand in no theory; the 49 ms that keep 99 % for the slow mass are printed nowhere, and the text says only that a kick is ״קצרה״.

**Checked for repeats** inside the chapter and against earlier ones: chapter B's walk of a sum returns in lesson 3 with a new question (where does it end, for this ω); chapter C's resonance is not built again but recognized; the glass, the receiver and the mass are the same on purpose, with other questions; chapter F's σ is used, not explained; the crane is the first lesson's pendulum. Lessons 1 (a slope in place of a jump: mission `edge`, the problem's step 5) and 5 (a push) both have `sin x/x`, once as a given factor and once with its reason. The interference of quiz 4 (lesson 5) is the Bagrut's double slit, in frequency.

---

## 9. Notation additions (the text of NOTATION's new section; paste as it stands)

> Changes one line before it: §12.2 said that the course has no delta function. It held until `mm-dirac-delta`; §15.2 ends it.

## 15. Chapter H: Fourier (binding from `mm-fourier-series` on, and in every course after it)

### 15.1 Series
- `T` the time after which `f` repeats, `ω = 2π/T`, `n` the number of a tone (1, 2, 3 …; `k` a second one). In KaTeX the theory writes `f(t)=\frac{a_0}{2}+\sum f_n(t)` and under it `f_n(t)=a_n\cos n\omega t+b_n\sin n\omega t` (the whole line is too wide for a box at 390 px); on the sheet and in the catalogue the whole line.
- `a_0/2` is the mean of `f`. `a_n = (2/T)∫f cos nωt dt`: ״פעמיים הממוצע של המכפלה״.
- `c_n = (1/T)∫f e^{-inωt}dt`, `n` of both signs; `c_n = ½(a_n − ib_n)` for `n > 0`, `c_{-n} = c_n^*`, `c_0 = a_0/2`: 1/T and not 2/T, because a cosine is two arrows of half its length. The arrow of tone `n` is `a_n − ib_n`: length = amplitude, angle = phase (§9.5's `Ã`). A recording that begins later by `τ` has it turned by `+nωτ`.
- The conditions of the series: `f` bounded, finitely many jumps and extremes in a period. Of the transform: the area under `|f|` finite.
- ״צליל״ a pure tone, also of a voltage or of light; ״תו״ a musical note; ״היסודי״, ״הרמוניות״ said once.
- At a jump the sum is the middle of the two sides; an "equals" near a jump says so. The overshoot beside a jump: 9 % **of the jump** (Gibbs).

### 15.2 Transform and delta
- **For the whole track:** `F(ω) = ∫f(t)e^{-iωt}dt`, `f(t) = (1/2π)∫F(ω)e^{iωt}dω`. The 2π stands with `dω`, nowhere else; `dω/2π` is a step in hertz. In space `F(k) = ∫f(x)e^{-ikx}dx` with `dk/2π`. The sign is that of §9.5. **Quantum theory** keeps its own custom, with `1/√(2πħ)` on both sides and `e^{i(kx−ωt)}` for a wave that travels to the right, and its lesson says so where it begins.
- The transform of `x(t)` is `X(ω)`, of `f` is `F(ω)`. `F(ω)` is a density, ״כמה יש מהאות לכל הרץ״: units of `f` times second. At a jump the way back gives the middle. `|F|²` is ״הספקטרום״. In a lesson that has also a force `F(t)`, the transform of the force is given in words or by its value (as in 5.6).
- A real `f`: `F(−ω) = F*(ω)`; only the positive side is drawn.
- `\int f^2dt=\frac1{2\pi}\int|F|^2d\omega` (Parseval; in prose ״פיתגורס״).
- `δ(x−a)`, ״דלתא״, plural ״דלתאות״: units of one over its variable; `δ³(\vec r)` one over a volume; `∇·(\hat r/r²) = 4πδ³(\vec r)`; `ρ = qδ³(\vec r)`. Drawn as an arrow whose length is the area, the area beside it. Never "infinite at 0" as a definition.
- `g(t)` the response to a unit kick (`g = 0` for `t < 0`; `x = ∫F(t')g(t−t')dt'` is of a body at rest before the force); it never shares a formula with the gravity `g`. `t'` the running time, `ε` the width that shrinks.

### 15.3 Widths
- `Δt`, `Δω`, `Δx`, `Δk` in this inequality are **standard deviations of `|f|²` and of `|F|²`** (for a real `f` that swings: of one of its two peaks; for one that does not: of the whole peak round 0), said each time. Elsewhere `Δ` stays a difference.
- ״רוחב מלא בחצי הגובה״ is of `|F|²`; for the oscillator `2γ` (weak damping). The two are never compared without a word.
- Always with its condition: `Δt·Δω = ½` (`f` itself a Gaussian, all its waves in step; a bell-shaped `|f|²` is not enough: behind glass the product is far above ½); a flat spectrum (a kick short against the period of whoever receives it).

### 15.4 Letters of ch. H
`f` a function, never a frequency; a frequency in hertz in words, ״מחזורים בשנייה״. `h` the height of the plucked string; `τ` the length of a push or of a passage (L1 and L5), the mean life (L4 `example`), a delay (code of L2). `V`, `V₀` voltages. `λ` a wavelength in 4.9; the parameter in the `enrich` of lesson 4 is `s`. `p` an impulse (and from 5.6 on `p/m = v₀`).

### 15.5 Running examples added by ch. H
21. **The kicked mass:** chapter C's 0.25 kg with 2.0 m/s: `X = v₀/D(ω)`; 2.64, 10.0, 0.66 cm·s at 5, 10, 20 rad/s. Lessons 3, 5.
22. **The square wave:** 4/π(sin ωt + ⅓ sin 3ωt + …); 81 % of its energy in tone 1. Lessons 1, 2.
23. **The flash in glass:** 800 nm, 36 fs² per mm; to return in quantum theory (a free particle's packet spreads for the same reason).
24. **The crane:** a pendulum that is left at rest by two half-starts half a period apart. Lesson 5; it may return in analytical mechanics.

### 15.6 What a simulation of this chapter may show
- §14.5 holds. Sound: `acadTone` only, by a button ״השמיעו״ that reads ״מתנגן״ while a line runs along the wave; 330 Hz, 1.2 s, quiet, soft start and end, one voice, the page's one audio context (`pageAudio()`), silent when the lesson is left; no text says what is heard, and no task needs it.
- A mission's band obeys `check_missions` (H-18), and a number of the simulation's own glass or mirrors is called that.
- A spectrum's colour (red, blue) is the colour of light and never a verdict; where it stands, no chip is red for a colour.
- What is hidden (the arrows of a sealed box, the damping of a recording) is not in the `aria-label` either.

### Glossary rows (to `i18n/en/glossary.md`, before translation)

| Hebrew | English |
|---|---|
| טור פורייה · התמרת פורייה · התמרה, להתמיר | Fourier series · Fourier transform · transform, to transform |
| צליל (טהור) · תו · היסודי · הרמוניה | (pure) tone · note · fundamental · harmonic |
| צליל n | tone n (never "sound n") |
| מקדם · הקבוע שבטור | coefficient · the constant term |
| גל ריבועי · גל משולש · שן מסור | square wave · triangle wave · sawtooth |
| קפיצה · פינה · חריגה (ליד קפיצה) | jump · corner · overshoot |
| מעבר · משך המעבר (במקום קפיצה) | passage · how long the passage takes |
| פריטה · נגיעה (במיתר) · תבנית תנודה · קשת | pluck · touch · mode · arch |
| הממוצע של המכפלה · ניצבים (צלילים) | the mean of the product · perpendicular (glossary: orthogonal) |
| מגבר נעילה · זמזום (של רשת החשמל) | lock-in amplifier · (mains) hum |
| מיישר · שנאי | rectifier · transformer |
| ספקטרום · קו (בספקטרום) · פסגה | spectrum · line · peak |
| רצועה (של תדירויות) · רוחב פס · משפט רוחב הפס | band · bandwidth · bandwidth theorem |
| רוחב מלא בחצי הגובה | full width at half maximum |
| חבילת גלים · הבזק · צמצם (של מצלמה) | wave packet · flash · shutter |
| החזרה (במראה) · לאסוף את הצבעים | bounce · to gather the colours |
| חלון (של מפה) · פעימות | window · beats |
| דלתא של דיראק · דלתאות | Dirac delta · deltas |
| מכה · נקישה · דחיפה · מתקף | kick · tap · push · impulse |
| מקרוב (הפס שמתחת לציר) · נשאר · מוגדל פי 11 | close-up · left · enlarged 11 times |
| פי 1.50 (תנודה מול נקישה אחת) | 1.50 times |
| התגובה למכה | the response to a kick (impulse response) |
| מנוף · עגלה · כבל | crane · trolley · cable |

---

## 10. Pointers to real lessons (ids checked in the master; titles as in the outline)

| From | To | Title to quote | Purpose |
|---|---|---|---|
| 1.3b | `mm-phasors` | ״תנודה היא היטל של סיבוב״ | cos and sin of one frequency are one swing |
| 2.8 | `mm-euler-formula` | ״נוסחת אוילר״ | the promise |
| 3.5 | `mm-damped-oscillator` | ״תנודות מרוסנות״ | the motion after a kick |
| 3.6, 5.6 | `mm-resonance` | ״תנודות מאולצות ותהודה״ | the same denominator; the same equation with a kick on the right |
| 2.4 | `mm-orthonormal-basis` | (״בפרק הקודם״) | a component by one product |
| 3.8, 4.4 | `mm-probability-density` | (״בפרק ו׳״) | density |
| 4.9 | `qm-momentum-operator`, `qm-heisenberg-uncertainty` | (no title in the text; the writer may add ״הייזנברג: מקום מול תנע״) | forward |
| 5.9 | `mm-gauss-theorem` | ״משפט גאוס (משפט הדיברגנץ)״ | the open question |
| 5.10b | the six courses, by their names | | the road on |
| L1 problem, last sentence of its text | `mm-fourier-coefficients` | (״בשיעור הבא״) | |

At most two Bagrut and three Academy lessons per theory: all five keep it. No Bagrut lesson is quoted by title; `interference` (2.7, quiz 4 of lesson 5) and `grating` (L4 `example`) are alluded to in words that both lessons use.

---

## 11. What is open, and what was settled

**Open, all of it work and none of it a question**
1. **For the kit programmer, before the simulations.**
   (a) **Sound:** `acadTone(K, bars, hz)` in the kit, about 15 lines, one voice for the page. An oscillator with `createPeriodicWave(re, im, {disableNormalization:true})`, `im = [0, b₁ … b₆]`: no buffer and no loop, and the pitch is exact. Gain 0.12 divided by the peak of the sum, 1.2 s, soft start and end (60 ms), `resume()`, silent if the context cannot start; stopped when another is played or the figure is left (`acadAlive`, asked by a timer). P3 rendered it offline: it follows the drawn sum to 0.8 % of a bar's full height. The master has one change to make: `playXPSound` and the kit take the context from one function, `pageAudio()` (the chair, H-21). The page has no volume and no mute, so the button is quiet by itself.
   (b) **The map** is the figure's own, with chapter D's `acadMap`: the window goes into `id`, or the old picture stays; its two axes have equal scales, so the frequency is handed over in units that fill the box, with its own `yticks`. One table for each window (`acadOnce`); 50 ms at CPU × 4.
   (c) **The chain of arrows** (lesson 1's animation, lesson 5's simulation) is the figure's own: four lines round `acadArrow`. The closed ring and the walk of lesson 3 are one line of points.
   (d) To take up: `90-mm-phasors.js` (arrows tip to tail), `c5-mm-resonance.js` (the curve and its numbers), `acadSpring`, `acadMap`, `acadSettle`, `acadShow`, `acadPress` for − and +, `acadPlane`, `acadBars`, `acadPlot`, `acadArea`, `acadNudge`, `acadRun`; `acadRow` with `alt`, the short form of a name (H-22).
2. **For the chair, with the release:** `pageAudio()` (H-21) and `_acadCourseEnd` (H-16): after the last step the page says that the course is finished, by name and with its count of lessons.
3. **Not seen by anybody yet:** the tabs ״קפיצה״, ״איחור״, ״צורה״, ״נקישות״ and ״דחיפה״, the flight through the glass, the animations; the light theme, English, 360 px, a turned screen, a real phone, sound through a speaker. P3 drew the bars, the string, the box, the walk with its axis and close-up, the flash, the map and the kicks. No mission was wired to a verdict: the bands of §12 are computed.
4. **Widths.** The formulas in `example`, quizzes, problems and `enrich` were not measured. The theories' boxes and lines are those of the first version (§12): the second changed only their parameters and names.
5. **Still from memory** (§7): 262 Hz, 42.577 MHz per tesla, the 50 ms, five minutes for the Sun, the hammers' order of magnitude, a phone's silent switch.
6. **The offline renderer** takes all formulas of the five lessons as they are (165 of them tried in the master's own `_texFallback`; no macro is missing).
7. The catalogue lines stand as they are.

**Settled**
- *The width is `2γ`* (H-2), the full width of the power curve at half height, everywhere.
- *Three tabs in lessons 1 and 2* (vote H-6a: 3 to 0, and 2 to 1): in lesson 1 `edge` for `clean`; in lesson 2 `low` is judged by a button and its band is wide.
- *Lesson 3 is within reach* (H-6b, c) with the series in arrows first and the longer wait after it; the middle line of 3.5 stays, in three numbered steps.
- *Lesson 4 has the glass and the map* (H-6d); tones first, clicks after.
- *Lessons 3 and 5 did not grow* (H-15): 8.7 and 9.0 minutes, as before. What came in for it: Text A, the two reasons in 3.4, the equation of 5.6, P1's 5.10b. What went out: the sentence on the 2π (3.3; it is on the sheet), the cosine in 3.3b, the last sentence of 3.8, a question in 3.9, ״היום שאלנו ממה עשויה התנועה שלה״ in 5.10, and words here and there.
- *Order of the lessons 1 and 2:* the series comes with its coefficients given, and the next lesson earns them. The guided problem of lesson 1 gives its formula and says so.
- *Gibbs* is named in the why of the prediction only. Michelson's machine, a better known story, would have printed the answer in the `enrich`; the tide machine took its place.
- *No integration by parts* in a theory: 3.5 uses the block before it twice, and 5.6 the rule that a derivative multiplies by `iω`.
- *The answer "nothing changes"* is right once (lesson 3), which no prediction of chapter G had.
- *Beats* are seen on the map of lesson 4 and named; their lesson stays `am-coupled-pendulums`.
- *One sentence of quantum theory* (4.9), and it says what is new there: `k` is the momentum.
- Left out, each a subject of its own: the convolution theorem by name (5.7 has the thing), sampling, the discrete transform, windows other than the bell, the uncertainty of energy and time.

---

## 12. Calculation scripts (`$ACAD/mm/ch8/calc/`, `node <file>`)

| File | What |
|---|---|
| `lib.js` | complex numbers, Simpson's rule, the transform by direct integration |
| `l1.js` … `l5.js` | the numbers of the lesson: theory, `example`, quiz, problem, `enrich`, reference states of the simulation |
| `glass.js` | the delay dispersion of fused silica at 800 nm |
| `missions.js` | **all fifteen missions**: every setting of the controls tried, recipes, fails, and each band held to the rule of `check_missions` (lines ״BAND״; it ends with ״every band holds״). `node missions.js 3` for one lesson |
| `problems.js` | the five guided problems: answers, the checker's bands, every slip outside its band |
| `count.js` | words, formulas and minutes; `--fill` writes the table |
| `audit.py` | quiz options: length and place of the right one; words of the `enrich`; long blocks; stray marks |
| `widths.js` | the theories' formulas measured with KaTeX in a real page (uses P3's `work/ch7/pre-P3/lib.js`) |

**The fifteen missions at a glance** (for `check_missions`; the band as `missions.js` prints it: share of the slider's travel, or px a side on a picture 364 px wide)

| Mission | Recipe | What passes | Band | Two natural tries that fail |
|---|---|---|---|---|
| L1 `hidden` | bars 2 and 3 at 0.5, bar 1 at 0 | 21 of 63 on/off patterns, each bar 0.2 or more | drag, 30 px | 2 alone, or 2 with 4: repeats after T/2 · anything with bar 1 |
| L1 `edge` | passage 2.5 %, 16 tones: 2.0 % | this one | 20 and 9 places: exact allowed | 8 tones: 6.6 % · 20: enough, but more than needed |
| L1 `fifth` | touch 24 cm, pluck 6 cm | touch 23 to 25 or 35 to 37; 298 of 1829 | drag, 8.2 px | touch 30: tone 2 · touch 24 and pluck 12: silence |
| L2 `empty` | (1, 310°), (3, 270°), (5, 150°): 0.0 % | each within 5°: 0.8 %; or 0° and 90° for each | drag, 9.2 px at the rim | all tones at 0° only: 64.9 % · tones 1 and 3 only: 10.5 % |
| L2 `late` | 35 % | this one | 20 places: exact allowed | 85 %: tones 2 and 4 fit, 5 does not · 10 % |
| L2 `low` | tone 3 at 180°, tone 2 at 0°: 1.25; button | peak ≤ 1.40: 30 of 576 | drag, 17 px (tone 2), 29 px (tone 3) at the rim | tone 2 at 180° alone: 2.00 · 120° and 240°: 1.80 |
| L3 `long` | marks at 15.65 and 16.65: 2.0 s | each at 35 to 65 % of the height | drag in the close-up, 9.8 and 17.7 px | the higher peak: 0.6 s · its own feet, 3 and 19 % |
| L3 `own` | 12.0 | 11.9 to 12.1 | drag in the close-up, 8.3 px | the top: 10.6 · the swing in time: 11.3 |
| L3 `taps` | 4.40 s: 1.50; button | 4.32 to 4.48, and 4.96 to 5.00 | 5.3 % | 4.00: 0.79 · 4.50: 1.15 |
| L4 `shortest` | 9.5 fs: 13.4 | 9.0 to 10.0 fs | 5.9 % | 3: 30.1 · 20: 20.5 |
| L4 `mirrors` | 4 bounces, 4.0 fs: 4.7 | 3.0 to 4.5 fs with 4 or 5; 8 of 455 | 8.8 %; the bounces have 13 places | 9.5 with 4 bounces: 9.6 · 4.0 with 10: 27.8 |
| L4 `window` | 9.5 ms: 5.3σ, 5.4σ | 9.0 to 10.0 ms | 5.6 % | 8.5: 4.8σ for the tones · 10.5: 4.8σ for the clicks |
| L5 `two` | 45 ms: 99.2 %, 0.3 % | 40 to 51 ms | 5.6 % | 5 ms: 98.0 % for the fast one · 200 ms: 84.1 % for the slow one |
| L5 `stop` | 310 ms: 4 % | 300 to 320 ms | drag, 7.1 px | 630: 200 % · 160: 139 % |
| L5 `three` | 210 and 420 ms: 1 % | 200 to 220 with 410 to 430; 7 of 2415 | drag, 7.1 px each | 310 and 630: 100 % · 100 and 200: 208 % |

**Widths of the theories' formulas** (`widths.js`): a box holds 310 px at 390 and 280 at 360, a centred line 312 and 282. The widest boxes are that of 5.7, 243, and those of 2.6 and 3.3, 236: all fit at 360 px, and at 320 they scroll by up to 19. The whole series in one box would need 349 px, so 1.3 has a box and a line. The widest lines are the square wave (1.5), 278 px, and the identity of 2.2, 304: at 360 px each breaks once, at a sign.

---

## 13. Where each finding went

Places are those of this file; "text" means the finding's own ready text, unchanged.

**P1**

| Finding | Where it went in |
|---|---|
| H1-01 | 4.5, 4.6, quiz 5 of L4 (text); note `[4.5]`; §15.3 |
| H1-02 | 4.4 (text); note `[4.4]`; §15.3 |
| H1-03 | 2.7 (text) |
| H1-04 | L4 `mirrors`: judged as printed, 3.0 to 4.5 fs with 4 or 5 bounces. The slider now ends at 20 fs, so 8 of **455** settings and not of 975 |
| H1-05 | 5.10b (text, H-10); its note |
| H1-06 | L1 quiz 2 (text) |
| H1-07 | 3.2 and 3.2b in P2's Text A with ״בכל מחזור נוסף רק שקט״ (H-8); the steady motion: note `[3.2b]`, the brief of L3, the animation; numbers for the soft mass of the tab in `calc/l3.js` |
| H1-08 | L3 problem, step 4 (text) |
| H1-09 | L4 quiz 3 (text) |
| H1-10 | 1.3, 3.2b box, sheet row 1 (text); §15.1 |
| H1-11 | 3.3 box (text); sheet row 5; §15.2 |
| H1-12 | 4.2, L4 quiz 2 (text); note `[4.2]` |
| H1-13 | **Not taken:** H-9 chose ״רצועה רחבה של אורכי גל״ |
| H1-14 | 5.1 (text) |
| H1-15 | 5.7 box, L5 quiz 5 (text); sheet; §15.2 |
| H1-16 | 5.7 (text) |
| H1-17 | L3 quiz 3 (text) |
| H1-18 | L4 `example`, step 2 (text); 173 times at 500 K in `calc/l4.js` |
| H1-19 | L4 quiz 6: the sentence is out |
| H1-20 | **Not taken:** its mission `clean` is gone, and stripes beside sharp lines have no place in the why of `edge` (H-12) |
| H1-21 | L1 `hidden`: the period from every bar that is not 0, and P1's chip |
| H1-22 | 1.9 ״הראשונים״, ״חלק גדול״ (against P2's ״עיקר״: the source says less) |
| H1-23 | L1 `enrich` (text) |
| H1-24 | 1.4 (text) |
| H1-25 | L1 problem: a small device's power supply, in title, text, steps 1, 4 and 5; §7 |
| H1-26 | −0.0 is printed as 0.0. The rest went with `clean` |
| H1-27 | L2 `example` (text) |
| H1-28 | L3 `example`: 0.637 in step 1; no quartz clock. Step 3 divides 3267 by 4.00, as chapter C did: 520 by 0.637 gives 816 |
| H1-29 | L3 prediction: the reversed recording ends at t = 0 |
| H1-30 to H1-32 | L3 `enrich`; 4.1; L4 `example`, step 3 (texts) |
| H1-33 | L4 `mirrors`, why (text; 0.59 at the recipe) |
| H1-34 | L5 `enrich` (text) |
| H1-35 | L5 `stop`, why (text) |
| Sources | §7, row by row; the ultrasound sentence (L4 problem, step 5), ״בערך ברגע הזה״ (L3 problem, step 2), the cranes (L5 problem, step 4) |

**P2**

| Finding | Where it went in |
|---|---|
| H2-01 | 3.2, 3.2b (text) |
| H2-02 | L5 `example` = Text B, and the piano's hammers at its end; `calc/l5.js`; §7 |
| H2-03 | **Not taken:** P1's text stands in 5.10b (H-10) |
| H2-04 | L3 `long` with the bridge of 8 and 16 rad/s on the axis 4…20, and the close-up (H-19). Marks pass at 35 to 65 % and not at 40 to 60, where the left one would have 6.4 px |
| H2-05 | L4 `desc` and prediction (text); 4.6 by H-9 |
| H2-06 | L1 `edge` (Text E); `calc/l1.js`, `missions.js`; §8; the prediction's reading is the same ״חריגה״ |
| H2-07 | L3 `taps`: the reading after ״הקישו״ |
| H2-08 | 3.4 step 1, 3.5 in three steps (text) |
| H2-09 | 3.6 (one word fewer) |
| H2-10 | 3.3, L3 quiz 1 (text); the last sentence of 3.8 is out |
| H2-11 | L3 problem, step 4, question (text) |
| H2-12 | 1.9 (text, with H1-22) |
| H2-13 | 2.3, with ״בקוסינוס שלו״: the sine of the same tone vanishes too |
| H2-14 | 2.5 step 2; L2 problem, step 2, explain |
| H2-15 | L2 problem, step 3, question (text) |
| H2-16 | 4.2 (text) |
| H2-17, H2-18 | 5.6; 5.7 box (texts) |
| H2-19, H2-20 | 5.10, first sentence; L5 problem, step 5 (texts) |
| H2-21 | Lessons 3 and 5 stand where they stood, 8.7 and 9.0 minutes; what went out: §11 |
| H2-22 | L2 prediction: question and option 2 (text); the right option was made shorter, so that it is not the longest |
| H2-23 | L2 box, chip (text) |
| H2-24 | in H1-21's chip |
| H2-25 | L2 `example`, step 3 |
| H2-26 | **Not taken:** H1-06 mends the same sentence |
| H2-27 | L4 `window`, why (text) |
| H2-28 | the chair's (`_acadCourseEnd`, H-16); §11 |

**P3**

| Finding | Where it went in |
|---|---|
| H3-01 | the missions of all five briefs, §12, `calc/missions.js`. Computed again: `long` (new bridge, 9.8 and 17.7 px), `edge` (few places), `low` (≤ 1.40), `mirrors` (455 settings) |
| H3-02 | L3: the strip ״מקרוב״, for `long` and `own`; tab ״נקישות״ on 5…15 |
| H3-03 | L4, map: tones first, brightness, mission, why, chip; `calc/l4.js` sums the recording |
| H3-04 | L3 prediction (reveal, `aria-label`) and `desc` |
| H3-05 | L1 `fifth`: the graded touch and ״מוגדל פי 11״; `calc/l1.js` |
| H3-06 | model lines of L3 and L5, with braces |
| H3-07 | ״Runs״ in each brief; §0 |
| H3-08 | ״What is kept״ in each brief; §0 |
| H3-09, H3-10 | L3, ״Shows״: painting; the walk over the arrow; a plane for each recording |
| H3-11 | L4: the envelope with 12 colours; `desc` |
| H3-12 | L4: the mirrors after mission 1 |
| H3-13, H3-14 | L2: labels; the hand anywhere in the plane |
| H3-15 | L1 `hidden`, and the scale of the sum |
| H3-16 | §0; L1 |
| H3-17 | L5: model line, axis of the trace |
| H3-18 | L2: six buttons in one row; L3: no ״מחקו סימנים״; heights in the briefs |
| H3-19 | **Not taken:** `clean` is gone |
| H3-20 | L1: 330 Hz (H-21) |
| H3-21 | §0 (− and + for every hand, spoken lines); L1, L2, L5 |
| Kit, `keep`, released code | §11 |

**Rulings:** H-2 §11; H-3 L2 problem, step 5 (the sentence and its note are out); H-4 and H-17 §7, L4; H-5 and H-21 §0, §11, §15.6; H-6 §11; H-12 L1; H-15 §11; H-18 §0, §12; the others stand in the rows above.
