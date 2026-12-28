# English glossary and style guide

The binding reference for everyone translating or reviewing the English
edition. When a Hebrew term is below, use its English term — everywhere, in
every subject, in text, quiz options, hints, canvas labels and buttons. If you
need a term that is not here, choose the standard term of English-language
high-school physics (OpenStax *College Physics* / *University Physics*,
Halliday–Resnick, AP and IB usage) and list it in your report so the glossary
can grow.

## Style

- **US English**: color, center, meter, analyze, fiber, behavior. SI units and
  symbols, decimal point, a space between number and unit (`9.8 m/s²`).
- **Register**: a clear, warm, rigorous high-school textbook (OpenStax tone).
  Short sentences. Address the student as *you*, in the imperative for
  instructions ("Drag the block…", "Compute…"). Hebrew plural imperatives
  (גררו, חשבו) are simply English imperatives.
- **Headings and titles**: sentence case ("Constant-velocity motion"), except
  proper names ("Newton's second law", "Snell's law").
- **Chapters**: "פרק א: קינמטיקה" → "Chapter 1: Kinematics" (Hebrew letters
  א ב ג ד … are numbers 1 2 3 4 …). Quiz option letters א ב ג ד → A B C D.
- **Quotation marks**: curly “…” and ‘…’ in text. Never put a straight `"`
  inside reading text (it can end an HTML attribute). Apostrophes: ’ or '.
- **Dashes**: em dash — for asides, en dash – for ranges (380–700 nm).
- **Numbers and formulas are not yours to change.** Formulas, numbers and
  values computed by the code are placeholders ⟦0⟧ ⟦1⟧ …; move them where
  English word order needs them, never drop or duplicate one. Numbers written
  in the text must stay the same numbers (the checker compares them).
- **HTML**: keep every tag and attribute exactly; translate only the reading
  text (and `title`/`aria-label`/`alt`/`placeholder` values).
- **Canvas labels and buttons** (the `sims-*` files, button labels in `ui`):
  English is ~30 % longer than Hebrew and the canvas does not grow. Stay within
  about the Hebrew length; abbreviate the way a textbook figure would
  ("vel.", "accel.") only when a full word cannot fit.
- **Hebrew-specific remarks** — a note about Hebrew wording, the maqaf, the
  plural address, two Hebrew synonyms — are adapted, not translated literally:
  "בבגרות אומרים גם מקדם השבירה" → "also called the index of refraction".
- **Bagrut** (the Israeli matriculation exam): where the text speaks of it,
  write "the Bagrut exam" (first mention in a unit: "the Bagrut (Israeli
  matriculation) exam"). The app's title becomes neutral (see `ui`).
- **Units written in Hebrew** (rare, e.g. in a problem's `unit` field): use the
  SI symbol (ק״מ → km, מ׳ → m, ש׳ → s).

## Terms

| Hebrew | English |
|---|---|
| קינמטיקה | kinematics |
| מיקום · ציר מקום · ראשית | position · position axis · origin |
| העתק | displacement |
| דרך (שעבר הגוף) | distance traveled (path length) |
| מהירות | velocity (vector); **speed** when only the magnitude is meant |
| גודל המהירות | speed |
| מהירות ממוצעת · רגעית | average velocity · instantaneous velocity |
| תאוצה | acceleration |
| תנועה שוות-מהירות · שוות-תאוצה | uniform motion (constant velocity) · uniformly accelerated motion |
| נפילה חופשית · תאוצת הנפילה החופשית | free fall · acceleration due to gravity (g) |
| וקטור · סקלר · רכיבים · גודל וכיוון | vector · scalar · components · magnitude and direction |
| כוח · כוח שקול | force · net force |
| כוח נורמלי | normal force |
| כוח הכובד · משקל · מסה | gravitational force · weight · mass |
| חיכוך סטטי · קינטי · מקדם חיכוך | static friction · kinetic friction · coefficient of friction |
| מתיחות | tension |
| כוח הקפיץ · קבוע הקפיץ · חוק הוק | spring force · spring constant · Hooke's law |
| התמדה · מערכת ייחוס אינרציאלית | inertia · inertial reference frame |
| החוק הראשון/השני/השלישי של ניוטון | Newton's first/second/third law |
| פעולה ותגובה | action and reaction (an action–reaction pair) |
| מישור משופע · מדרון | inclined plane · incline |
| מכונת אטווד | Atwood machine |
| תרשים כוחות | free-body diagram |
| מד-כוח | spring scale |
| מומנט כוח · זרוע המומנט | torque · lever arm |
| שיווי משקל · מרכז מסה · כוח משען | equilibrium · center of mass · support (reaction) force |
| צוג כוחות | couple |
| תנועה בליסטית · זריקה אופקית/משופעת | projectile motion · horizontal/angled launch |
| טווח · גובה מרבי · זמן מעוף | range · maximum height · time of flight |
| תנועה מעגלית · תאוצה צנטריפטלית · כוח צנטריפטלי | circular motion · centripetal acceleration · centripetal force |
| מהירות זוויתית · זמן מחזור · תדירות | angular velocity · period · frequency |
| תנע · מתקף · שימור תנע | momentum · impulse · conservation of momentum |
| התנגשות אלסטית · פלסטית | elastic collision · perfectly inelastic collision |
| מקדם התקומה | coefficient of restitution |
| עבודה · הספק · אנרגיה קינטית · פוטנציאלית | work · power · kinetic energy · potential energy |
| אנרגיה פוטנציאלית כובדית · אלסטית | gravitational · elastic potential energy |
| משפט עבודה-אנרגיה · כוח משמר | work–energy theorem · conservative force |
| תנועה הרמונית פשוטה · משרעת (אמפליטודה) | simple harmonic motion · amplitude |
| מטוטלת פשוטה · ריסון | simple pendulum · damping |
| אורך גל · ספקטרום · גל אלקטרומגנטי | wavelength · spectrum · electromagnetic wave |
| מדד שבירה (מקדם השבירה) | refractive index (index of refraction) |
| החזרה · שבירה · הניצב | reflection · refraction · the normal |
| זווית פגיעה · החזרה · שבירה | angle of incidence · reflection · refraction |
| מראה מישורית · קעורה · קמורה | plane · concave · convex mirror |
| מוקד · מרחק מוקד · מרכז העקמומיות | focal point · focal length · center of curvature |
| תמונה ממשית · מדומה · ישרה · הפוכה | real · virtual · upright · inverted image |
| הגדלה | magnification |
| חוק סנל | Snell's law |
| החזרה פנימית מלאה (גמורה) · זווית קריטית (זווית הגבול) | total internal reflection · critical angle |
| סיב אופטי · מפתח נומרי | optical fiber · numerical aperture |
| פריזמה · נפיצה (פיזור) | prism · dispersion |
| עדשה מרכזת · מפזרת · עוצמה (דיופטר) | converging · diverging lens · optical power (diopter) |
| קרנית · רשתית · אישון · הסתגלות | cornea · retina · pupil · accommodation |
| קוצר ראייה · רוחק ראייה · נקודה קרובה | nearsightedness (myopia) · farsightedness (hyperopia) · near point |
| עינית · עדשת אובייקטיב | eyepiece · objective |
| התאבכות בונה · הורסת | constructive · destructive interference |
| עקיפה · סדק יחיד · סדקים כפולים · סריג עקיפה | diffraction · single slit · double slit · diffraction grating |
| קרום דק · הפרש דרכים · מופע (פאזה) | thin film · path difference · phase |
| קיטוב · מקטב · מנתח · חוק מאלוס | polarization · polarizer · analyzer · Malus's law |
| אפקט דופלר · הסחה לאדום · לכחול | Doppler effect · redshift · blueshift |
| פליטה מאולצת (מעוררת) · היפוך אוכלוסין | stimulated emission · population inversion |
| פוטון · אפקט פוטואלקטרי · קרינה מייננת | photon · photoelectric effect · ionizing radiation |
| מטען חשמלי · חוק קולון · קולון | electric charge · Coulomb's law · coulomb |
| שדה חשמלי · קווי שדה | electric field · field lines |
| פוטנציאל חשמלי · הפרש פוטנציאלים · מתח | electric potential · potential difference · voltage |
| אנרגיה פוטנציאלית חשמלית · משטח שווה-פוטנציאל | electric potential energy · equipotential surface |
| מוליך · מבודד · הארקה | conductor · insulator · grounding |
| טעינה במגע · בהשראה · אלקטרוסקופ | charging by contact · by induction · electroscope |
| כלוב פאראדיי · חוק גאוס · צפיפות מטען משטחית | Faraday cage · Gauss's law · surface charge density |
| קבל · קיבול · חומר דיאלקטרי | capacitor · capacitance · dielectric |
| ניסוי מיליקן · מהירות סופית · חוק סטוקס | Millikan oil-drop experiment · terminal velocity · Stokes' law |
| זרם חשמלי · התנגדות · נגד · חוק אוהם | electric current · resistance · resistor · Ohm's law |
| התנגדות סגולית | resistivity |
| כא״מ · התנגדות פנימית · מתח הדקים | emf · internal resistance · terminal voltage |
| חיבור בטור · במקביל · התנגדות שקולה | series · parallel connection · equivalent resistance |
| חוקי קירכהוף · חוק הצמתים · חוק הלולאות | Kirchhoff's laws · junction rule · loop rule |
| אמפרמטר · וולטמטר · גלוונומטר · גשר ויטסטון | ammeter · voltmeter · galvanometer · Wheatstone bridge |
| מפסק · מעגל פתוח · סגור · קצר | switch · open · closed · short circuit |
| מהירות הסחיפה · הענף המשותף (שתי לולאות) | drift velocity · common branch (two loops) |
| גשש (של וולטמטר) · COM | probe (of a voltmeter) · COM |
| טעינה ופריקה של קבל · קבוע זמן | charging and discharging a capacitor · time constant |
| נורת להט · קילוואט-שעה | incandescent bulb · kilowatt-hour (kWh) |
| שדה מגנטי · קוטב צפוני · דרומי · מצפן | magnetic field · north pole · south pole · compass |
| תיל נושא זרם · כריכה · סליל · סולנואיד | current-carrying wire · loop · coil · solenoid |
| כלל יד ימין | right-hand rule |
| כוח לורנץ · ספקטרומטר מסות · בורר מהירויות · ציקלוטרון | Lorentz force · mass spectrometer · velocity selector · cyclotron |
| מנוע חשמלי · מחליף כיוון (קומוטטור) · טבעות החלקה | electric motor · commutator · slip rings |
| שטף מגנטי · חוק פאראדיי · חוק לנץ | magnetic flux · Faraday's law · Lenz's law |
| כא״מ מושרה · זרם מושרה · זרמי מערבולת · כא״מ תנועתי | induced emf · induced current · eddy currents · motional emf |
| גנרטור · זרם חילופין · שנאי · ליפוף ראשוני · משני | generator · alternating current (AC) · transformer · primary · secondary coil |

## Interface

| Hebrew | English |
|---|---|
| תיאוריה · סימולציה · חידון · בעיה | Theory · Simulation · Quiz · Problem |
| דוגמה פתורה · נתון · שלב · הלקח | Worked example · Given · Step · Takeaway |
| העשרה · קראו עוד | Going further · Read more |
| טעות נפוצה | Common misconception |
| רמז · רמז נוסף · פתרון מודרך | Hint · Another hint · Worked solution |
| בדקו · הבא · סיימתי · התחילו מחדש | Check · Next · Done · Start over |
| ↺ איפוס | ↺ Reset |
| ⏸ עצרו · ▶ הפעילו · המשיכו | ⏸ Pause (Stop) · ▶ Start · Continue |
| גררו על התרשים · הקישו על התרשים | Drag on the diagram · Tap the diagram |
| ניסיון | attempt |
| דף נוסחאות · יומן גרסאות · מה חדש | Formula sheet · Changelog · What's new |
| נושאים · פרק · סעיף | Topics · Chapter · Section |
| עיצוב כהה · בהיר | Dark theme · Light theme |
| טעות נפוצה / הסבר / תשובה נכונה | Common misconception / Explanation / Correct answer |

## Conventions settled during translation

These were decided while the first areas were translated; they bind every area.

- **גוף** → *object* (never “body”, except in “free-body diagram”, “celestial body”, “rigid body” (גוף קשיח) and a living body — the human body, a bird’s body).
- **משותף** (series/parallel): “the same voltage across both” / “the same charge on both” — never “shared”, which reads as “divided”.
- **כוח תגובה** of a surface → “constraint force” (or simply “normal force”), never “reaction force”: it is not the action–reaction partner of the weight.
- **שווים** for forces of an action–reaction pair → “equal in magnitude” (and opposite in direction).
- **Factor changes** (quiz options above all): גדל פי N / קטן פי N → “Increases by a factor of N” / “Decreases by a factor of N”; נחלש / מתחזק פי N → “Weakens / Strengthens by a factor of N”; ללא שינוי → “Unchanged”; אינו משתנה → “Does not change”. Never “doubles/halves” for one option and “by a factor of 4” for its neighbor.
- **Quiz options** start with a capital letter, even when they complete the stem. One object: “Is attracted / Is repelled”; two: “Are attracted / Are repelled”.
- **Formula-box parameter names** are in sentence case (“Total charge”, “Focal length”).
- **Image properties** (shared by quiz options and simulation readouts, capitalized): Real · Virtual · Upright · Inverted · Enlarged · Reduced · Same size.
- **Yes/no answers**: a problem whose answer is typed text compares the typed word with the translated answer — לא → “No”, כן → “Yes”.
- **Buttons named in text** (sim descriptions, hints) use exactly the label of that button in its own unit (grep `i18n/en/*.json` for it).
- **Arrows** in a sequence written right-to-left (א ← ב ← ג) become left-to-right (A → B → C). Bidi control characters (RLM/LRM) are dropped.
- **Apostrophes and quotes**: typographic ’ “ ” in reading text (Newton’s, Snell’s); the serial comma is used.
- **Hebrew synonyms and glosses** written in brackets — (core), (Additive), ״זווית הגבול״ — are dropped when English needs only one term.

## Terms added during translation

| Hebrew | English |
|---|---|
| דרך | distance (“distance traveled” where introduced) |
| מיתר · משיק (on a graph) | secant line · tangent line |
| תנועה קצובה | uniform motion |
| פונקציית / נוסחת מקום-זמן | position–time function / equation |
| המשוואה חסרת-הזמן | the time-independent equation |
| שקול | net force (forces) · resultant (other vector sums) |
| פירוק לרכיבים · ראש-לזנב · כלל המקבילית | resolving into components · head-to-tail method · parallelogram rule |
| מכפלה סקלרית | dot product |
| משקל נמדד | apparent weight |
| אורך רפוי · התארכות · דחיסה · כוח משחזר | natural (relaxed) length · extension · compression · restoring force |
| גבול האלסטיות · עיוות פלסטי | elastic limit · plastic deformation |
| זווית ההחלקה · חיכוך גלגול | angle of repose · rolling friction |
| מסה כבידתית · התמדתית · עקרון השקילות | gravitational · inertial mass · equivalence principle |
| התארכות הזמן | time dilation |
| תנופה (the everyday notion) | impetus (kept apart from momentum = תנע) |
| בדיקת שפיות | sanity check |
| מצלמת חריר · מודל הקרן · אופטיקה גיאומטרית | pinhole camera · ray model · geometric optics |
| תווך · צפוף · דליל (אופטית) | medium · (optically) denser · less dense |
| החזרה ספקולרית · דיפוזית | specular · diffuse reflection |
| ציר ראשי · קדקוד | principal axis · vertex |
| מרחק עצם · מרחק תמונה | object distance · image distance |
| עומק נדמה · ממשי | apparent · actual depth |
| זווית הראש · פאה · סטייה מינימלית | apex angle · face · minimum deviation |
| ליבה · מעטה · זווית / חרוט קבלה | core · cladding · acceptance angle / cone |
| הנחתה · רוחב פס | attenuation · bandwidth |
| פיזור ריילי | Rayleigh scattering (פיזור = dispersion or scattering, by context) |
| ערבוב חיבורי · חיסורי · צבעי יסוד · מטמריזם | additive · subtractive mixing · primary colors · metamerism |
| מדוך (בעין) | cone (of the retina) |
| פינת קובייה · חלון סנל · פאטה מורגנה | corner cube · Snell’s window · Fata Morgana |
| אבירציה כרומטית · זכוכית פלינט | chromatic aberration · flint glass |
| שאיבה · סף · הגברה (לייזר) | pump · threshold · gain |
| תמונת ביניים | intermediate image |
| סגול (בספקטרום) · ורוד (R+B) | violet · magenta |
| משוואת העדשה הדקה · שלוש הקרניים | thin-lens equation · the three principal rays |
| אורך הטובוס · הגדלה זוויתית · שטח איסוף | tube length · angular magnification · collecting area |
| כוח שבירה (של העין) | refractive power |
| פרסביופיה · אסטיגמטיזם · השריר הריסי · מדוכים · קנים · עצב הראייה | presbyopia · astigmatism · ciliary muscle · cones · rods · optic nerve |
| מרחק הראייה הברורה | standard near-point distance (25 cm) |
| כושר הפרדה · קריטריון ריילי | resolving power · Rayleigh criterion |
| עקרון הויגנס-פרנל · גל משני · צרורות גלים | Huygens–Fresnel principle · secondary wavelet · wave trains |
| מרווח פסים · פס מרכזי · סדר (עקיפה) · נקודת פואסון | fringe spacing · central band (maximum) · (diffraction) order · Poisson’s spot |
| היפוך פאזה · ציפוי אנטי-החזרה · שכבת רבע גל · צבע מבני | phase reversal · anti-reflection (AR) coating · quarter-wave layer · structural color |
| חריצים (סריג) · קווי בליעה / פליטה | grooves · absorption / emission lines |
| גל רוחבי · זווית ברוסטר · מקטבים מוצלבים · גביש נוזלי · סנוור | transverse wave · Brewster’s angle · crossed polarizers · liquid crystal · glare |
| מהירות התרחקות · חוק האבל · פעימות · קו הראייה | speed of recession · Hubble’s law · beats · line of sight |
| פליטה ספונטנית · רמה יציבה-למחצה · חלל תהודה · תווך פעיל · מראה חלקית | spontaneous emission · metastable level · resonant cavity · active medium · partially reflecting mirror |
| דואליות גל-חלקיק · אור עז / חלש | wave–particle duality · bright / dim light |
| מבט ניצב (קרום דק) | normal incidence (“viewed straight on” in a question) |
| סגול שאינו צבע ספקטרלי (פיגמנט, ציפוי) | purple — “violet” is kept for the spectral color only |
| סדר נופל (סריג) | an order drops out / does not exist — not “missing order”, which has a technical meaning |
| חלק (משטח, מדרון, גלגלת) | frictionless (“smooth” only in “Smooth surface: μ = 0”) |
| אי-אלסטית חלקית (0 < e < 1) | partially inelastic |
| תדירות זוויתית (תנועה הרמונית) · מהירות זוויתית (תנועה מעגלית) | angular frequency · angular velocity |
| מהירות משותפת · מהירות התרחקות / התקרבות | common velocity · speed of separation / approach |
| קו הפעולה · נקודת ההפעלה | line of action · point of application |
| גוף בעל גודל · מוט חסר משקל · כוח מדומה · מטוטלת שניות | extended object · massless rod · fictitious force · seconds pendulum |
| גרר (תווית כוח) | drag force |
| הופכים את הנוסחה · חלצו את המהירות | solve … for (rearrange) · solve for the speed — never “invert”, never “extract” |
| חתך (ערך ב־mm²) · חתך (מישור ספירה) | cross-sectional area · cross-section |
| מאמ״ת · לוח החשמל · מגע רופף | circuit breaker · electrical panel · loose contact |
| זרועות היחס · מד מאמץ · מקור תבנין · שגיאת העמסה | ratio arms · strain gauge · Thévenin equivalent · loading error |
| מומנט מגנטי · כא״מ נגדי · טבעת מפוצלת | magnetic moment · back emf · split ring |
| ערך אפקטיבי · ערך שיא | rms (effective) value · peak value |
| שנאי מעלה / מוריד מתח · יחס הליפופים · המתח במשני | step-up / step-down transformer · turns ratio · the voltage ACROSS the secondary |
| קו הולכה · הפסד · עומס | transmission line · (I²R) loss · load |
| השטף שמשתלב בסליל (NΦ) | flux linkage |
| קוטב בודד · נקודה ניטרלית · תחומים מגנטיים · טמפרטורת קירי | isolated pole (monopole) · neutral point · magnetic domains · Curie temperature |
| בלימה מגנטית · רגנרטיבית · מחוג (גלוונומטר) | magnetic · regenerative braking · needle |
| מטען בוחן · גשוש · מטען היסוד | test charge · probe · elementary charge |
| הולכה (טעינה) · עקרון החוד | conduction (charging by contact) · the sharp-point effect |
| שדה הפריצה · חוזק הפריצה | breakdown field · dielectric strength |
| הסטה (קפיץ) · משקולת | displacement (from equilibrium) · an (extra) load |
| קבוע קולון · חדירות הריק | Coulomb constant · permittivity of free space |
| סופרפוזיציה · משפט ארנשו · שיווי משקל אלקטרוסטטי | superposition · Earnshaw’s theorem · electrostatic equilibrium |
| פריקת חוד (קורונה) · כליא ברק | point (corona) discharge · lightning rod |
| חוזק הפריצה · פריצת אוויר · אפקט שוליים | dielectric strength · air breakdown · fringing (edge effect) |
| מטען כבול · קבוע דיאלקטרי | bound charge · dielectric constant |
| אנרגיה עצמית · מצב קשור · אנרגיית קשר | self-energy · bound state · binding energy |
| גרר · צמיגות · ריחוף (מיליקן) | drag · viscosity · hovering |
| מרווח (בין לוחות) · לוחות מסיטים | plate separation (gap) · deflection plates |

## Style decisions of the language reviews

Settled by the four scientific-language editors; they bind every later edit.

- **Misconception boxes:** “⚠️ Common misconception:” + the belief in curly quotes, then the correction; a mistaken *action* opens with a lowercase gerund. Every later misconception box of the same section is “⚠️ Another common misconception:” (טעות נפוצה נוספת), never a filler such as “And one more:”; a heading that says something precise (“⚠️ A dangerous mistake:”, “⚠️ The opposite mistake:”, “⚠️ An important subtlety:”) stays, without a leading “And”. Explanations listing the errors behind the distractors open “Common mistakes:”.
- **Corrections:** ההפך → “The opposite is true:”; ולהיפך / מהכיוון ההפוך → “Conversely,”.
- **Quiz stems** never start with a bare number or formula. A stem the options complete ends “… is:” when the options are nouns or values, and “The force:” when they are verb phrases. “What happens if …?”, not “What will happen if …?”. The Hebrew “X=?” stays “X=?” (the checker compares maths symbols), with the givens as a sentence.
- **Problem statements and worked-example givens** are full sentences: “A ⟦0⟧ battery is connected to …”, “An object of mass m=5 kg …”, “Take g=10 m/s².”, “Use sin37°=0.6 and cos37°=0.8.”. נתונים → “the given values”, never “the data”. The Hebrew states such a value the same way everywhere, a sentence after the description, never in brackets: קחו g=9.8 m/s². → “Take g=9.8 m/s².”; קחו a, b ו־c. → “Use a, b, and c.”; before a question, “Taking g=10, what …?”; a value that belongs to a place, על הירח, שבו g=1.6 → “on the Moon, where g=1.6”.
- **Nudges** are imperatives (“Apply Ohm’s law to …”); hints may be terse but are shorter than the step’s explanation (the tests enforce it). In explanations write “so by P=…, X …” rather than “so P=… — X”.
- **Worked-example steps:** questions end with “?”, other headings take no period; checks are “Check: …?” or “Check with …”, never “A check:”. The inline-example labels are “Takeaway:” (then lowercase) and “Check:” (or a precise “Unit check:”, “Energy check:”); not “A surprise:”.
- **Simulation descriptions:** “Change … and watch …”; a short noun-phrase caption may open them. “Tap” for things on the canvas, “press” for buttons; a button named in text is quoted with its exact label (no comma after a label ending in “!”); a control without one is described without quotes.
- **Interface names, one per element:** Formula sheet · Changelog (panel) · What’s new (version badge) · Topics / topic list · Sensor lab · answer box. Tabs: Theory · Simulation · Quiz · Problem; running text says “guided problem”.
- **Interface verbs:** a button that opens a tab carries that tab’s own name — “🔬 Simulation”, “🎯 Quiz”, “📝 Problem”, never “Go to …”; a stage’s last button says it is done and where it leads: “✅ Got it · 🔬 Simulation →” (theory), “✅ Done · 🎯 Quiz →” (simulation), “✅ Finish quiz”; after a topic, “▶ Next topic: …” / “▶ Next subject: …”. “🔄 Retake quiz”, “🔄 Solve again” (problem), “🔄 Start over” (simulation), “↺ Restart” (animation), “↺ Reset” (values); sensor labs “▶ Start sensor” / “⏹ Stop” / “⏸ Freeze”; the welcome tour ends “🚀 Get started”.
- **One emoji, one role** in the interface: 🔬 the simulation · 🎯 the quiz · 📝 the problem · 💡 a hint (✏️ the second one) · 🤔 a prediction (“🤔 Prediction”, “🤔 Predict first:”) · 🏁 the simulation’s missions · 🗂️ the topic list (the phone’s “🗂️ Topics” panel; 📚 is the Theory tab) · ✅ done. An emoji is followed by one space.
- **Feedback:** “✅ Correct!” / “❌ Incorrect.”; numbers: “❌ Not quite (attempt n/3). Try again.”; completion: “Quiz complete!”, “Perfect!”, “Problem solved!”, “Chapter complete!”, “✅ Theory complete”, “✅ Simulation complete”.
- **Changelog:** “Topic: what is true now”, in the present tense (“now …”, “no longer …”); the old bug in the simple past. A note about a Hebrew-only fix says so (“In the Hebrew edition, …”).
- **Inclusive language:** generic people (a passenger, a child, a student) do not default to “he”; rephrase or use “they”. Named characters keep their pronouns.
- **US forms:** “around” (not “round”), “eyeglasses”, “i.e.,” and “e.g.,” with a comma, “in a vacuum”, “household supply” (not “mains”), “rated limit”. Serial comma everywhere, titles included.
- **Never** add a digit or a maths symbol the Hebrew lacks, and never make a canvas label longer (a label that does not fit is not drawn).

| Hebrew | English |
|---|---|
| מעבדת חיישנים · השדה (תשובה) | sensor lab · answer box |
| גוף קשיח · אלגוריתם פתרון | rigid body · problem-solving strategy |
| רשת החשמל · זרם ראשי · מקור זרם · מתח חולף | household supply · total current · current source · transient voltage |
| מעגל מעורב · צירוף / צמד מקבילי · נגד טורי · מכפלה חלקי סכום | combination circuit · parallel combination / pair · series resistor · product over sum |
| כיוון ההליכה (חוק הלולאות) · נקודת האיזון (גשר) | walking direction · balance point |
| צפיפות ליפופים · חד- / דו-מטעני · דיפול מגנטי | turn density (n = N/L) · singly / doubly charged · magnetic dipole |
| כבלי התנעה · כרטיס רב-קו | jumper cables · contactless transit card |
| מראת כיפה · מד מהירות (משטרתי) · מכ״ם מזג אוויר · מצביע לייזר | dome mirror · speed gun · weather radar · laser pointer |
| סופר-קבל · בנק קבלים · מכונת ואן דה גראף · נקודת איפוס (שדה) | supercapacitor · capacitor bank · Van de Graaff generator · null point |

## Terms added with the gravitation and modern-physics chapters (v28.46)

| Hebrew | English |
|---|---|
| נצילות · הספק מועיל · הספק מושקע · כוח סוס | efficiency · useful power · input power · horsepower |
| חוק הכבידה העולמי · קבוע הכבידה · תאוצת הכובד | law of universal gravitation · gravitational constant · acceleration due to gravity |
| לוויין · מסלול מעגלי · רדיוס המסלול · חג | satellite · circular orbit · orbit radius · orbits |
| לוויין גאוסטציונרי · חוסר משקל | geostationary satellite · weightlessness |
| כוכב לכת · הגוף המרכזי · שביט · ירח (של כוכב לכת) | planet · central body · comet · moon |
| חוק האליפסות · חוק השטחים · חוק המחזורים | law of ellipses · law of areas (“sweeps out equal areas in equal times”) · law of periods |
| מוקד (אליפסה) · חצי־הציר הגדול · אקסצנטריות | focus (plural foci) · semi-major axis · eccentricity |
| פריהליון · אפהליון · יחידה אסטרונומית | perihelion · aphelion · astronomical unit (AU) |
| אנרגיה פוטנציאלית כבידתית · מהירות מילוט · מערכת קשורה | gravitational potential energy · escape speed · bound system |
| פונקציית העבודה · תדירות סף · אורך גל הסף · מתח עצירה · מתח הפוך | work function · threshold frequency · threshold wavelength · stopping voltage · reverse voltage |
| מנות (של אור) · אלקטרון־וולט | packets · electron volt (eV) |
| רמת אנרגיה · מצב היסוד · אטום מעורר · יינון · המספר הקוונטי | energy level · ground state · excited atom · ionization · quantum number |
| ירידה / עלייה (בין רמות) · מעבר | drop / rise · transition |
| סדרת ליימן · בלמר · פשן · ספקטרום פליטה / בליעה | Lyman · Balmer · Paschen series · emission / absorption spectrum |
| אורך הגל של דה־ברויי | de Broglie wavelength |
| רדיואקטיביות · דעיכה · מתפרק · גרעין | radioactivity · decay · decays · nucleus (plural nuclei) |
| זמן מחצית חיים · קבוע הדעיכה · אקטיביות · בקרל | half-life · decay constant · activity · becquerel (Bq) |
| מספר אטומי · מספר מסה · איזוטופ | atomic number · mass number · isotope |
| קרינת אלפא · בטא · גמא · ביקוע · היתוך · אנרגיית קשר | alpha · beta · gamma radiation · fission · fusion · binding energy |

## Terms added with the enrichment labs (v28.48)

The five labs have their own files (`labs.json` for the list, the cards and the
inquiry tasks; `lab-*.json` for each lab). Their register is that of the
artifacts they were built from: a notch above the course, with the terms of
the research literature, each glossed in the Hebrew where a Bagrut student
would not know it. A lab's name is a proper name, in title case.

| Hebrew | English |
|---|---|
| מעבדות העשרה · משימות חקר | enrichment labs · inquiry tasks |
| שולחן המעגלים · לאן אנחנו נעים? · התמזגות חורים שחורים · ספירה לאחור לקריסת הליבה · חרוט צ׳רנקוב | Circuit Bench · Which Way Am I Moving? · Binary Black Hole Merger · Countdown to Core Collapse · Cherenkov Cone Lab |
| תיל אידיאלי / אמיתי · סוללה אידיאלית / אמיתית | ideal / real wire · ideal / real battery |
| נקודת הייחוס · גשש · חלונית הנתונים | reference (the 0 V mark) · probe · inspector |
| אופיין · קו עומס · נקודת העבודה | (i–v) characteristic · load line · operating point |
| משפט תבנין · מקור תבנין · מתח מעגל פתוח · זרם קצר | Thévenin’s theorem · Thévenin source · open-circuit voltage · short-circuit current |
| מאזן האנרגיה · משפט טלגן · מוסכמת הסימנים (פסיבית) | energy ledger · Tellegen’s theorem · (passive) sign convention |
| זרם הרוויה · מקדם האידיאליות · ממתח קדמי / אחורי | saturation current · ideality factor · forward / reverse bias |
| קרינת הרקע הקוסמית · דיפול · אפקס | cosmic microwave background (CMB) · dipole · apex |
| תקן המנוחה המקומי · המהירות העצמית (של השמש) · התנועה העצמית (של קשת A*) | Local Standard of Rest (LSR) · peculiar motion · proper motion (of Sgr A*) |
| מישור המילקה · עלייה ישרה ונטייה · קו אורך / רוחב גלקטי | ecliptic · right ascension and declination · Galactic longitude / latitude |
| יממה כוכבית · שנה גלקטית · נקיפה · אברציה | sidereal day · Galactic year · precession · aberration |
| גודלי המהירויות · חיבור החצים | speeds · adding the arrows (the vector sum) |
| גלי כבידה · מעוות · ציוץ · מסת הציוץ | gravitational waves · strain · chirp · chirp mass |
| התקרבות ספירלית · התמזגות · צלצול ודעיכה | inspiral · merger · ringdown |
| החור השחור שנותר · רתע (״בעיטה״) · אופק · חור שחור של קר | remnant black hole · recoil (kick) · horizon · Kerr black hole |
| אופנים קוואזי־נורמליים · הסחה לאדום · משפט השטח של הוקינג | quasinormal modes · redshift · Hawking area theorem |
| הקירוב הפוסט־ניוטוני · יחסות נומרית | post-Newtonian approximation · numerical relativity |
| קריסת הליבה · ניתור · גל הלם (תקוע) · פריצת גל ההלם | core collapse · bounce · (stalled) shock · shock breakout |
| בעירת מימן בליבה / בקליפה · בעירה נפיצה · אפר | core / shell hydrogen burning · explosive burning · ash |
| ליבה הסעתית · הסעה (קונבקציה) · מעטפת · על־ענק אדום | convective core · convection · envelope · red supergiant |
| שבר האלקטרונים · לכידת אלקטרונים · פוטו־פירוק | electron fraction (Yₑ) · electron capture · photodisintegration |
| לחץ הניוון · מסת צ׳נדרסקאר · כוכב נייטרונים (ראשוני) | degeneracy pressure · Chandrasekhar mass · (proto-)neutron star |
| ספיחה · רדיוס הרווח · מתכתיות · בהירות | accretion · gain radius · metallicity · luminosity |
| קרינת צ׳רנקוב · מהירות הסף · חזית הגל · מעטפת (של גלים) · בום על־קולי | Cherenkov radiation · threshold speed · wavefront · envelope · sonic boom |

- **Numbers with units, formulas and Latin names inside Hebrew** are written as
  explicit left-to-right islands in the labs (`ltr(...)` in a lab's code,
  `<span class="ltr-run">` in a task). A translation keeps the island and
  moves it where English word order needs it.
- **A circuit as text** (the Circuit Bench's “Copy the circuit as text”) is
  data: its keywords (`resistor`, `battery`, `emf=`…) are the same in every
  language and are never translated.

## Terms added with the Academy (v28.58)

The Academy is the university-level track. Its catalogue is in
`academy-courses.json`, its own pages in `academy.json`, each course's
lessons in `academy-<course id>.json` and its simulations in
`sims-academy.json`. Its register is that of a first-degree textbook
(Griffiths, Goldstein, Taylor, Schroeder, Townsend): the standard
English term of the field, not a high-school paraphrase. A course's name is in
sentence case ("Statistical mechanics"). A lesson's formula line is the same
formula in both languages; only the words around it are translated.

| Hebrew | English |
|---|---|
| האקדמיה · מסלול · קורס · שיעור · תכנית הקורס | the Academy · track · course · lesson · course plan |
| בגרות (שם המסלול) · בגרות: מכניקה | High school (the track’s name) · High school: Mechanics |
| בקרוב · נפתח · השיעור הושלם | Soon · Opened · Lesson completed |
| → כל הקורסים | ← All courses (the arrow turns with the page) |
| כלים מתמטיים | Mathematical methods |
| מכניקה אנליטית · יחסות פרטית · אלקטרודינמיקה | Analytical mechanics · Special relativity · Electrodynamics |
| תרמודינמיקה · מכניקה סטטיסטית · תורת הקוונטים | Thermodynamics · Statistical mechanics · Quantum theory |
| ניתוח ממדים · טור טיילור · קירוב ליניארי | dimensional analysis · Taylor series · linear approximation |
| מספר מרוכב · ערך מוחלט · ארגומנט · צמוד · פאזור | complex number · modulus · argument · conjugate · phasor |
| הפרדת משתנים · שיטת אוילר · פתרון נומרי | separation of variables · Euler’s method · numerical solution |
| תנודות מרוסנות · מאולצות · תהודה · משרעת | damped · driven oscillations · resonance · amplitude (of an oscillation) |
| נגזרת חלקית · גרדיאנט · דיברגנץ · רוטור · שטף | partial derivative · gradient · divergence · curl · flux |
| מקורות ובורות · צירקולציה · שדה משמר · אינטגרל קווי / משטחי | sources and sinks · circulation · conservative field · line / surface integral |
| שונות · סטיית תקן · צפיפות הסתברות · הילוך מקרי | variance · standard deviation · probability density · random walk |
| ערך עצמי · וקטור עצמי · לכסון · בסיס אורתונורמלי | eigenvalue · eigenvector · diagonalization · orthonormal basis |
| טור פורייה · התמרת פורייה · חבילת גלים | Fourier series · Fourier transform · wave packet |
| התמרה (פורייה) · טרנספורמציה (לורנץ, קנונית) | transform (Fourier) · transformation (Lorentz, canonical) |
| עקרון הפעולה המינימלית · פונקציונל · לגראנז׳יאן | principle of least action · functional · Lagrangian |
| קואורדינטות מוכללות · דרגות חופש · אילוץ הולונומי | generalized coordinates · degrees of freedom · holonomic constraint |
| כופלי לגראנז׳ · קואורדינטה ציקלית · תנע מוכלל · משפט נתר | Lagrange multipliers · cyclic coordinate · generalized momentum · Noether’s theorem |
| מסה מצומצמת · הפוטנציאל האפקטיבי · חתך פעולה | reduced mass · effective potential · cross-section |
| אופנים נורמליים · משוואות מצומדות · פעימות | normal modes · coupled equations · beats |
| טנזור ההתמד · צירים ראשיים · נקיפה · נוטציה | inertia tensor · principal axes · precession · nutation |
| מרחב הפאזה · דיוקן הפאזה · סוגרי פואסון | phase space · phase portrait · Poisson brackets |
| התארכות הזמן · התקצרות האורך · יחסיות הבו־זמניות | time dilation · length contraction · relativity of simultaneity |
| האינטרוול · קו עולם · חרוט האור · זמן עצמי | (spacetime) interval · world line · light cone · proper time |
| דמוי־זמן · דמוי־מרחב · דמוי־אור | timelike · spacelike · lightlike |
| ארבע־וקטור · מערכת מרכז התנע · אנרגיית סף · פחת מסה | four-vector · center-of-momentum frame · threshold energy · mass defect |
| בעיות שפה · משפט היחידות · שיטת הדמויות · הפיתוח המולטיפולי | boundary-value problems · uniqueness theorem · method of images · multipole expansion |
| קיטוב · מטענים כבולים · שדה ההעתקה · דיאלקטרי ליניארי | polarization · bound charges · displacement field · linear dielectric |
| הפוטנציאל הווקטורי · מגנוט · זרמים כבולים · היסטרזיס | vector potential · magnetization · bound currents · hysteresis |
| זרם ההעתקה · וקטור פוינטינג · לחץ קרינה | displacement current · Poynting vector · radiation pressure |
| חופש הכיול · פוטנציאלים מעוכבים · קרינת דיפול | gauge freedom · retarded potentials · dipole radiation |
| משתני מצב · משוואת מצב · תהליך קוואזי־סטטי · פונקציית מצב | state variables · equation of state · quasistatic process · state function |
| קיבול חום · תהליך אדיאבטי · נצילות · מקדם הביצוע | heat capacity · adiabatic process · efficiency · coefficient of performance |
| הזהות התרמודינמית · אנרגיה חופשית · יחסי מקסוול · פוטנציאל כימי | thermodynamic identity · free energy · Maxwell relations · chemical potential |
| פאזה (של חומר; וגם פאזה קוונטית) · מופע (של גל קלאסי) | phase (of matter; also a quantum phase) · phase (of a classical wave) |
| קווי דו־קיום · נקודה משולשת · נקודה קריטית · חום כמוס | coexistence lines · triple point · critical point · latent heat |
| גז ממשי · משוואת ון דר ואלס · הלולאה של ון דר ואלס | real gas · the van der Waals equation · the van der Waals loop |
| מצב מיקרוסקופי / מקרוסקופי · ריבוי · צבר | microstate / macrostate · multiplicity · ensemble |
| גורם בולצמן · פונקציית החלוקה · משפט החלוקה השווה | Boltzmann factor · partition function · equipartition theorem |
| צפיפות המצבים · אכלוס · גז מנוון · לחץ הניוון | density of states · occupancy · degenerate gas · degeneracy pressure |
| עיבוי בוז־איינשטיין · קירוב השדה הממוצע · פלוקטואציות | Bose–Einstein condensation · mean-field approximation · fluctuations |
| אמפליטודה · וקטור המצב · כלל בורן · ערך תוחלת | (probability) amplitude · state vector · Born rule · expectation value |
| קומוטטור · עקרון אי־הוודאות · מצבים סטציונריים | commutator · uncertainty principle · stationary states |
| שזירה · מתאמים · משתנים חבויים · דה־קוהרנציה | entanglement · correlations · hidden variables · decoherence |
| פונקציית הגל · מנהור · אנרגיית נקודת האפס · אופרטורי סולם | wave function · tunneling · zero-point energy · ladder operators |
| הרמוניות ספריות · ניוון · עקרון האיסור של פאולי · תורת ההפרעות | spherical harmonics · degeneracy · Pauli exclusion principle · perturbation theory |

### Mathematical methods, chapter A: thinking like a physicist (v28.60)

The terms the course's first chapter fixes (its notation is in the comment at
the head of the course's lessons). The standard term of a first-degree text
(Boas; Riley, Hobson and Bence; Taylor).

| Hebrew | English |
|---|---|
| ממד · חסר ממדים · מספר טהור | dimension · dimensionless · pure number (״יחידה״ is a unit, never a dimension) |
| סדר גודל · ״~״ (שווה עד כדי מספר טהור) | order of magnitude · "~" (equal up to a pure number) |
| דיפרנציאל · שינוי יחסי | differential · relative (fractional) change |
| צפיפות אורכית | linear density (not "line density") |
| פולינום טיילור · סדר (קירוב מסדר n) · נקודת הפיתוח | Taylor polynomial · order (nth-order approximation) · expansion point |
| פרמטר קטן · האיבר המוביל · תיקון מסדר שני | small parameter · leading term · second-order correction |
| הקירוב הבינומי · קירוב הזוויות הקטנות | binomial approximation · small-angle approximation |
| בור פוטנציאל · שיווי משקל יציב / לא יציב | potential well · stable / unstable equilibrium |
| פונקציה קדומה · כלל השרשרת · עצרת | antiderivative · chain rule · factorial |
| תג (על משתנה / על פונקציה) · משתנה הסיכום | prime (on a variable / on a function) · dummy (integration) variable |
| הערכה ביתר / בחסר | overestimate / underestimate |
| קנה מידה (של זמן) · גובה אופייני | (time) scale · scale height (״הגובה האופייני של האטמוספרה״ = H) |
| אינטרפולציה · מספר מדומה · קירוב מבוקר | interpolation · imaginary number · controlled approximation |
| החודש הכוכבי · מטוטלת ״סבכה״ | sidereal month · gridiron pendulum |
| מופע (של תנודה) | phase (of an oscillation) (B-32: ״המופע של התנודה״) |
| אזור ה־1% | 1% zone (the sim's measured band in lesson 4; the general idea is "the region where the polynomial can be trusted"; ״אזור האמון״ is retired, B-94) |
| סטייה מהישר | deviation from the straight line (the zoom lens's measure in lesson 2, a fraction of the window's height; not the optics term "minimum deviation"); on the canvas, where room is short, "Deviation from the line" |
| שגיאת התחזית · פער · שגיאה יחסית | prediction error · gap · relative error (lesson 2's step card: its title, then its two rows, the absolute gap with its unit and the percentage; B-39) |
| מוט קל | light rod (lesson 1's pendulum, B-26; "massless rod" stays for the Bagrut's מוט חסר משקל) |
| משקולת (של מטוטלת) · נקודת התלייה · כוח מחזיר · נקודת המפנה | bob · point of suspension · restoring force · turning point |
| ממדי יסוד · יחידות היסוד · צירוף חסר ממדים · פאי גדולה (Π) | base dimensions · base units · dimensionless combination · capital pi |
| קצב שינוי · חוק חזקה · סימון לייבניץ · קליפה דקה · פינה (בגרף) | rate of change · power law · Leibniz notation · thin shell · corner (on a graph) |
| פרוסה · לפרוס · הסכום המצטבר | slice · to slice · running sum |
| תחום ההתכנסות · סכומים חלקיים · טור קטוע · האיבר הראשון שהושמט | interval of convergence · partial sums · truncated series · first omitted term |
| פונקציה זוגית / אי־זוגית · עד כדי סימן | even / odd function · up to sign |
| גשש · רצועה (בסימולציה) | probe · band (the sims' draggable probe and shaded band) |
| הגדלה (של תצוגת גרף) | magnification (the zoom of lesson 2's graph; the unit is shared with the optics term) |
| ״🔬 חזרה לסימולציה״ (בסוף ״קראו עוד״) | "🔬 Back to the simulation" (not the tab's name: the button marks the theory done and returns to the sim) |

### Mathematical methods, chapter B: complex numbers (v28.61)

The terms the course's second chapter fixes. The standard term of a
first-degree text (Boas; Riley, Hobson and Bence; Griffiths for the tilde
convention).

| Hebrew | English |
|---|---|
| היחידה המדומה · החלק הממשי · החלק המדומה | imaginary unit · real part · imaginary part (the imaginary part is a real number: Im(3 − 4i) = −4) |
| המישור המרוכב (מישור גאוס) · הציר הממשי · הציר המדומה · מעגל היחידה | complex plane (Argand plane) · real axis · imaginary axis · unit circle |
| הצגה קרטזית · הצגה קוטבית (ההצגה הקוטבית: אורך כפול כיוון) | Cartesian form · polar form ("length times direction") |
| תמונת ראי · שיקוף (בציר הממשי) | mirror image · reflection (in the real axis) |
| סיבוב · מתיחה · ״האורכים מוכפלים, הזוויות מתחברות״ | rotation · stretch (scaling) · "lengths multiply, angles add" |
| נוסחת אוילר · נוסחת דה־מואבר · שורשי היחידה | Euler's formula · De Moivre's formula · roots of unity |
| המשפט היסודי של האלגברה · ״המקרה האי־פריק״ | fundamental theorem of algebra · *casus irreducibilis*, "the irreducible case" (keep the Latin, as the Hebrew does) |
| שורש מסדר n · מתפרק לגורמים / אי־פריק | n-th root · factors / irreducible (of a polynomial) |
| עותק (של חץ) | copy (of an arrow; never ״העתק״, which is "displacement") |
| טילדה (הסימן ~ מעל אות) | tilde (the ~ over a letter; never "wave") |
| קווטרניונים · ריבית דריבית · טור הנדסי | quaternions · compound interest · geometric series |
| משרעת מרוכבת · מופע התחלתי · הפרש מופע · מקדים / מפגר במופע | complex amplitude · initial phase · phase difference · leads / lags in phase |
| היטל · צל (של חץ מסתובב) | projection · shadow (of a rotating arrow) |
| איבר ההתאבכות · עוצמה (של גל) | interference term · intensity (of a wave; not the optics "power" of a lens) |
| תלת־פאזי · ״פאזה״ (של רשת החשמל) · חוט האפס · עומס מאוזן | three-phase · phase (a line of the grid) · neutral wire · balanced load |
| מקדם ההספק | power factor (lesson 1's guided problem only) |
| אבן שנתקעה בצמיג | stone stuck in the tire's tread (lesson 3's guided problem; the tracked point is on the tire, not a valve on the rim) |
| לחץ הקול p(t) | sound pressure p(t) |
| מיתר (של מעגל היחידה) | chord (of the unit circle; lesson 4's problem; the glossary's "secant line" is the row for a graph) |
| אוזניות מבטלות רעש · ביטול רעשים אקטיבי · ״אנטי־רעש״ | noise-canceling headphones · active noise cancellation · "anti-noise" |
| שגיאת המופע · השהיה · מה שנשאר (משרעת שיורית) | phase error · delay · what is left (residual amplitude) |
| הליכה (בצעדים) · החטאה | (stepwise) walk · miss (the sims' distance from the target, a ring or, in lesson 2, the dashed outline; not "error") |
| ראש לזנב · הילוך איטי | head to tail · slow motion |

Notes for the translator:

- **The tilde.** A complex amplitude carries a tilde and its length does not:
  Ã (complex amplitude, "phasor"), A = |Ã| (the amplitude), likewise Ã₁, Ã₂,
  Ṽ_R, Ṽ_C (complex voltages), θ̃₀ (the pendulum's), B̃ (quiz 6 of lesson 4).
  The formula lines stay exactly as written. The prose names Ã "the complex
  amplitude"; ״פאזור״ is "phasor" (already in the glossary).
- **מופע and פאזה are both "phase".** The Hebrew keeps ״מופע״ for the angle and
  ״פאזה״ for a line of the grid (״שלוש פאזות״ = "three phases"). Lesson 4 bridges
  once to the Bagrut course's names, ״(בקורס הבגרות: ״פאזה ראשונית״; ומה שנקרא שם
  ״הפרש פאזה״ נקרא כאן ״הפרש מופע״)״ (B-44); in English, where both editions say
  "phase" ("initial phase", "phase difference"), the bridge reads "(the φ of the
  Bagrut course)" or is dropped, and its second half is always dropped.
- **z\*, not z̄.** Lesson 1 says once that school books may write z̄ ("if you met
  it"); keep that "if". Lesson 2's nod to `r cis α` is phrased the same way.
- **arg z** is in (−180°, 180°]; lesson 1 says once that some books use
  [0°, 360°). "Argument", not "phase", for arg z.
- **i, not j.** Lesson 1's enrich explains why engineers write j; keep it.
- **Degrees describe; radians compute.** Every exponent is in radians
  (e^(iπ/2), never e^(i90°)); lesson 3's misconception box rests on the
  difference. Keep both units as written.
- **"Miss" (החטאה) and "error" (שגיאה) stay apart**, as in chapter A ("gap" ·
  "error", B-39): a miss is a distance on the plane; lesson 4's "phase error"
  is an error of the headphones' electronics.
- **Titles quoted inside lessons** (״טור טיילור״, ״קירובים לגדלים קטנים״,
  ״הנגזרת״, ״תנודות מרוסנות״, ״מטריצה היא העתקה ליניארית״, ״מטוטלות מצומדות
  ופעימות״, ״קיטוב ליניארי, מעגלי ואליפטי״, ״מצבים סטציונריים: רק פאזה משתנה״,
  ״תנודה היא היטל של סיבוב״, ״המישור המרוכב״) take the English titles of those
  lessons in `academy-courses.json`, word for word.
- **Feynman's words** in lesson 3's hook are quotations from *The Feynman
  Lectures on Physics*, vol. I, ch. 22: "our jewel" and "the most remarkable
  formula in mathematics". Use Feynman's English exactly.

Decisions of the language edit of chapter B (they bind later chapters):

- **שקע → "outlet"** (a wall outlet; never "socket"). ״מה שהשקע מראה״ → "what the outlet shows".
- **משוואה ממעלה שלישית → "cubic equation"; שורש שלישי → "cube root"; חזקה שלישית → "cube", "cubed"**; a higher
  power is "to the eighth power"; "an nth root" for ״שורש מסדר n״. A bare ״שורש של מספר שלילי״ is "square root of
  a negative number".
- **ראי (the operation) → "a mirror"**, said with "be" ("multiplication cannot be a mirror"); תמונת ראי → "mirror
  image"; שיקוף → "reflection".
- **באותו מופע → "in phase"; במופע הפוך → "in opposite phase"; מקדים / מפגר ב־90° → "leads / lags by 90°".**
- **רבע מחזור → "a quarter of a period"; חצי מחזור → "half a period"; רבע / חצי / סיבוב שלם → "a quarter turn / a
  half turn / a full turn".** A count of rotations is "turns"; the operation is "rotation".
- **״בדיקה לכל השיעור.״** (the bold lead of a theory's closing check) → "A check for the whole lesson." The ban on
  "A check:" is for the worked examples' "Check:" label.
- **בחשמל, of the engineers' custom → "in electrical engineering"**; רשת החשמל, where the three-phase supply is
  meant → "the power grid" / "the grid" ("household supply" stays for the high-school course).
- **סליל stays "coil"** in the Academy too, as in the high-school course (not "inductor").
- **Explanations of a quiz:** a sentence that names an option which is a bare number or letter opens
  "The answer 3A …"; no sentence opens with a numeral.
- **Stems that open with formulas in Hebrew** (״⟦0⟧ ו־⟦1⟧. מהו ⟦2⟧?״) → "Given ⟦0⟧ and ⟦1⟧, what is ⟦2⟧?"; with a
  description, "An oscillation is given by ⟦0⟧, with ⟦1⟧. What …?".
- **A quotation ending in a formula** takes the period or comma after the closing quotation mark; otherwise US
  order (inside).
- **Formula-sheet rows and formula-box names** have no leading article; a box's description (the tooltip's second
  line) is a phrase that may have one.
- **Simulation microcopy:** "Go back to the … tab" / "Switch to the … tab"; "(to within N)" in a mission,
  "(need N or less)" in a chip; "Miss"; nudge labels "one step less / more"; key hints without the bidi isolates;
  "Top view"; "Up close".
- **A short option that an older unit already holds** (״אינסוף״, ״פי 2״) takes that unit's English, whatever the
  question; where that reads wrongly, the master gives the option a text of its own (״אינסוף מספרים״ →
  "Infinitely many").

Conventions of the Academy, in both languages:

- **Signs**: `ΔU = Q + W`, with `W` the work done on the system
  (`W = −∫P dV`); the spacetime interval is `s² = (cΔt)² − Δx²`; SI units in
  electrodynamics.
- **Names in a pair** take an en dash (Stern–Gerlach, Euler–Lagrange,
  Bose–Einstein); a possessive takes ’ (Gauss’s law, Stokes’ theorem).
- **An index or a power in plain text** is written `T_c`, `e^(iθ)`; the page
  sets it. A translation keeps a formula exactly as the Hebrew has it.

## Terms added with the Rutherford lab (v28.62)

| Hebrew | English |
|---|---|
| פיזור רתרפורד · רדיד · אלומה | Rutherford scattering · foil · beam |
| פרמטר הפגיעה · זווית הפיזור · מרחק הקרבה המזערי | impact parameter · scattering angle · distance of closest approach |
| פוזר לאחור · חזר לאחור | scattered backwards · turned back |
| זווית ההשקה · מחסום (גרעיני) · מרחק המגע | grazing angle · (nuclear) barrier · distance of contact |
| פיזור יחיד · פיזור מרובה · מיסוך | single scattering · multiple scattering · screening |
| רתיעה · נבלע · נעצר (ברדיד) | recoil · absorbed · stopped (in the foil) |
| מסך נצנוץ · אבץ גופרי | scintillation screen · zinc sulfide |
| מודל הקיטוע החד · פוטנציאל וודס–סקסון | sharp-cutoff model · Woods–Saxon potential |
| מערכת מרכז המסה · מערכת המעבדה | center-of-mass frame · laboratory (lab) |

## Terms added with Mathematical methods, chapter 3 (v28.63)

| Hebrew | English |
|---|---|
| משוואה דיפרנציאלית · פתרון (של משוואה) · תנאי התחלה | differential equation · solution · initial condition(s) |
| משוואה מסדר ראשון · מסדר שני | first-order · second-order equation |
| דעיכה מעריכית · גידול מעריכי | exponential decay · exponential growth |
| קבוע הזמן · זמן ההכפלה · אורך החיים הממוצע | time constant · doubling time · mean life (mean lifetime) |
| ציר לוגריתמי · זנב (של עקומה) | logarithmic axis · tail (of a curve) |
| התקרבות לערך סופי · הפער (מהערך הסופי) | approach to a final value · the gap (to the final value) |
| צעד הזמן · צעד אוילר · שיטה מסדר ראשון | time step · Euler step · first-order method |
| יציב · מתפוצץ (פתרון נומרי) | stable · blows up (of a numerical solution) |
| נקודת האמצע (שיטת נקודת האמצע) | midpoint (the midpoint method) |
| פתרון ניסיון · המשוואה האופיינית · שורש (של המשוואה האופיינית) | trial solution · characteristic equation · root |
| מתנד הרמוני · משוואת המתנד ההרמוני · תדירות עצמית | harmonic oscillator · the harmonic oscillator equation · natural frequency |
| ליניארי · ליניאריות · סכום של פתרונות | linear · linearity · sum (superposition) of solutions |
| מתנד מרוסן · קבוע הריסון · מרסן | damped oscillator · damping constant · damper |
| ריסון חלש · ריסון קריטי · ריסון חזק | weak damping (underdamped) · critical damping · strong damping (overdamped) |
| מעטפת (של תנודה דועכת) | envelope (of a decaying oscillation) |
| גורם האיכות | quality factor (the Q factor) |
| חריגה (לצד השני) · רצועה (של סטייה מותרת) | overshoot · (tolerance) band |
| חצייה (של שיווי המשקל) | crossing (of equilibrium) |
| כוח מאלץ · תדירות האילוץ · מתנד מאולץ | driving force · driving frequency · driven oscillator |
| המצב המתמיד · מצב המעבר | steady state · transient |
| פיגור (במופע) · רבע מחזור | (phase) lag · a quarter of a period |
| רוחב התהודה · נקודות חצי ההספק · עקומת התהודה | resonance width · half-power points · resonance curve |
| המתיחה הסטטית | static displacement (static stretch) |
| ריפרוף | flutter (aeroelastic flutter) |
| מחזיר דלת · בולם זעזועים · מתלה · מהמורה | door closer · shock absorber · suspension · bump |
| כסף מופעל · איזוטופ | activated silver · isotope |
| צונחת · מהירות סופית | skydiver · terminal velocity |
| עגלה (על מסילת אוויר) · מסילת אוויר | glider (on an air track) · air track |
| מזלג קול · מקלט (רדיו) · גלים בינוניים | tuning fork · (radio) receiver · medium wave |
| הקו השבור (של אוילר) | polygonal line (never "broken line", which reads as dashed) |
| המכפיל (של צעד) | factor ("each step multiplies by a factor of …") |
| האיברים המעורבים | cross terms |
| המעריך (e^(rt)) | exponent; "the exponential e^(rt)" when the function is meant |
| זחילה · לזחול חזרה | a crawl · crawl back |
| צלצול (Q גדול) | a long ring |
| קצה (של תנודה) | endpoint |
| פתרון מדויק | exact solution |
| סטייה (בצעד אחד) | the error of one step |
| מה שנשאר / הכמות | what is left / the quantity |
| ״גובה מחצית״ | "half-height" |
| לאלץ (מתנד) · כשמאלצים לאט / מהר | drive · when the driving is slow / fast |
| ההספק הממוצע | average power |
| משרעת ההעתק / המהירות / התאוצה | displacement / velocity / acceleration amplitude |
| קפיץ פיתול | torsion spring |
| נטרקת · משקוף | slam · (door) frame |
| מרכב (המכונית) | car body |
| גלים בינוניים · תחום הגלים הבינוניים | medium-wave (adj.) · medium-wave band |
| חיכוך יבש | dry friction |
| לזייף (בשירה) | be off pitch |
| לצעוד בקצב אחד · להפסיק | in unison · break step |
| אוילר־קרומר · רונגה־קוטה מסדר רביעי | Euler–Cromer method · fourth-order Runge–Kutta method |
| מגילות קומראן / המגילות העתיקות | parchment from the Qumran caves / the Dead Sea Scrolls |

- **״ריסון חלש / חזק״** are the lessons' words; give the standard English pair
  once in each lesson ("weak damping, also called underdamped") and then keep
  one form. ״ריסון קריטי״ is always "critical damping", and its fixed wording
  is "the fastest return that does not cross equilibrium", never "the fastest
  decay".
- **״פיגור״** is a "lag" and is spoken as a positive size ("lags by 90°", "a
  lag of a quarter of a period") while the formula carries a negative `φ`
  (`φ = −90°`). Do not translate ״פיגור של 90°״ as "a phase of 90°".
- **״מופע״** stays "phase" (of an oscillation), as in chapter B; ״מצב המעבר״ is
  "the transient", not "transition state"; ״המצב המתמיד״ is "the steady
  state".
- **״תדירות עצמית״** is "natural frequency" (not "eigenfrequency", which the
  course keeps for chapter D); ״תדירות האילוץ״ is "driving frequency".
- **״קבוע הזמן״** (τ) and **״קבוע הדעיכה״** (λ) are different quantities, each
  the reciprocal of the other: "time constant", "decay constant". ״קבוע
  הריסון״ (γ) is "damping constant".
- **״החטאה״** stays "miss" for the signed, relative distance of a numerical
  solution from the exact one; "error" is kept for ״שגיאה״. The one exception
  in lesson 2: ״הסטייה בצעד אחד״ is "the error of one step", against
  ״ההחטאה הכוללת״, "the total miss".
- **Resonance peaks.** Where the Hebrew says ״שיא משרעת ההעתק״, ״שיא ההספק״,
  keep the noun: "the displacement amplitude peaks", "the power peaks". Never
  shorten either to "the resonance frequency".
- Formula-sheet rows follow the existing rule: no leading article, a colon
  where the Hebrew has one.
- **"Weak" and "very weak" damping:** weak means γ < ω₀. Where the text needs γ ≪ ω₀ (the peaks almost
  coincide, the half-power width) it says "very weak".

## Terms added with Mathematical methods, chapter 4 (v28.64)

| Hebrew | English |
|---|---|
| מכפלה סקלרית · מכפלה וקטורית | dot product (scalar product, once as an alias) · cross product (vector product) |
| לאורך · לרוחב (של חץ) | along · across (an arrow) |
| חץ באורך 1 | unit vector ("an arrow of length 1" where the Hebrew explains it) |
| מקבילית · מקבילון | parallelogram · parallelepiped |
| קו לולייני (מסלול של חלקיק בשדה) | helix (never "coil", which is ״סליל״) |
| לוח המכפלות | product board (the sim's plot of A·B against A×B) |
| קואורדינטות קוטביות · גליליות · כדוריות | polar · cylindrical · spherical coordinates |
| הזווית הקוטבית (θ) · זווית האזימוט (φ) | polar angle (θ, from the z axis) · azimuthal angle (φ, around it) |
| אלמנט שטח · אלמנט נפח · משבצת | area element · volume element · cell |
| טבעת · דיסקה · קליפה | ring · disc · shell |
| רצועה (על פני כדור) · כיפה | band (on a sphere) · cap (spherical cap; never "dome") |
| קו רוחב · קו אורך · קו המשווה | circle of latitude (parallel) · meridian · equator |
| מוחזק · קפוא (משתנה) | held fixed ("frozen" only where the Hebrew plays on it) |
| הדיפרנציאל השלם · מישור משיק | total differential · tangent plane |
| הנגזרת המעורבת | mixed (second) partial derivative |
| חתך (של ההר) | section, or cut (in the simulation) |
| פסגה · אוכף | summit · saddle (pass, of the hill) |
| השגיאה במקרה הגרוע | worst-case error |
| קו גובה · קווי גובה צפופים / דלילים | contour line · closely / widely spaced contours |
| כיוון העלייה התלולה ביותר · תלילות | direction of steepest ascent · steepness |
| נאבלה (∇) · במורד (הגרדיאנט) | nabla, "del" · downhill, down the gradient (gradient descent) |
| מד שיפוע · אגן (של פסגה) | slope meter · basin (of a summit) |
| מלקחיים של אור | optical tweezers |
| דיפול חשמלי · דיפול נקודתי | electric dipole · point dipole |
| לולאה (סגורה) · היקף הלולאה | (closed) loop · perimeter of the loop |
| שדה מסתחרר | swirling field ("curl" stays for רוטור, chapter E) |
| קו שווה־פוטנציאל | equipotential line |
| המבחן (לשדה משמר) | the test (for a conservative field) |
| ביטטרון | betatron |
| זוהר הקוטב · הזוהר הצפוני | aurora · northern lights |

## Terms added with Mathematical methods, chapter 5 (v28.65)

| Hebrew | English |
|---|---|
| שטף (דרך משטח) · שטף יוצא ליחידת נפח | flux (through a surface) · outward flux per unit volume |
| דיברגנץ · רוטור · לפלסיאן | divergence · curl · Laplacian |
| צירקולציה · צירקולציה ליחידת שטח | circulation · circulation per unit area |
| מקור · בור | source · sink (in the mathematical sense only) |
| ניקוז · סבכה · נביעה (בבריכה) | drain (never "sink") · grate · seep |
| משפט גאוס | Gauss’s theorem ("the divergence theorem" once, as an alias) |
| חוק גאוס | Gauss’s law (of the electric field; never exchanged with the theorem) |
| משפט סטוקס · משוואת הרציפות | Stokes’ theorem · continuity equation |
| השפה (של משטח, של גוף, של אזור) | the boundary, or the edge where it is seen; never "rim" for a region's |
| גוף · קליפה · מעטפת (של חרוט) · קודקוד החרוט | solid (mathematical), object (physical) · shell · lateral surface · apex |
| פאה · צלע · תא · אריח · קופסה · קיר | face · side · cell · tile · box · wall (between boxes) |
| מסגרת · רשת · שק · טבעת · חישוק | frame · mesh (net, for butterflies) · bag · ring · ring |
| מקיף · מסתחרר | goes around · swirls (a vortex 1/r goes around and does not swirl) |
| גלגל כפות · זרוע · ציר | paddle wheel · arm · axle |
| מערבולת · ליבה · ערוץ | vortex · core · channel |
| נגד הניצב | against the normal |
| צפיפות זרם · כא״מ מושרה · פלנימטר | current density · induced emf · planimeter |

## Terms added with Mathematical methods, chapter 6 (v28.66)

| Hebrew | English |
|---|---|
| ממוצע | mean (of a distribution, a random quantity, squares, a coming wait) · average (of readings that were made, and in "on average") |
| שונות · סטיית תקן · סטייה | variance · standard deviation · deviation (from the mean) |
| פיזור · רוחב הפיזור · הפיזור הכולל | spread · width of the spread · total spread |
| שגיאה · שיטתית · מקרית | error · systematic · random |
| הסתברות · צפיפות הסתברות · סיכוי · נרמול | probability · probability density, short "density" · chance · normalization |
| בלתי תלויים · בלי קשר ביניהם · אותו מקור | independent · with no connection between them ("unrelated" only on a label) · same source |
| צפוי · מחושב | expected (computed, not counted; kept wherever the Hebrew has it) · calculated |
| קריאה · מדידה · מדגם · הגרלה · ריצה | reading · measurement · sample · draw · run |
| הטלה · ראש · קוביית משחק · קובייה (על הקורה) | toss (coin), roll (die) · heads · die · block |
| תוצאה · שכיח · נדיר · פי N נדיר | result · common · rare · 1 in N |
| הילוך מקרי · הולך · סחיפה · מוצא · מסלול | random walk · walker · drift · the start · path |
| התפלגות אחידה · בינומית · ניסוי, הצלחה, כישלון · עצרת | uniform, binomial distribution · trial, success, failure · factorial |
| התפלגות גאוס · פעמון · זנב | the Gaussian distribution ("the Gaussian" only in the lesson's title) · the bell curve (never "the bell") · tail |
| משפט הגבול המרכזי · מחובר · שולט (בסכום) | the central limit theorem · term · dominates |
| פסגה · שקע · בליטה · עודף · הפער | peak · dip · bump · excess · the gap |
| המתנה · זמן המתנה · פער (בין אוטובוסים) | wait · waiting time · gap |
| מונה · פעימה · עיוור | counter · click · blind ("the counter goes blind") |
| היסטוגרמה · עמודה · תא (של אנרגיה) | histogram · column · bin |
| קפיצה (של עמודה, ממדגם למדגם) | jitter; one rare rise of the noise "jumps" |
| קורה · ציר · זרוע · נקודת איזון | beam (a "lightweight beam": a "light beam" is light) · pivot · lever arm · balance point |
| קטע · אמצע, קצה (של התנודה) · משקולת | interval · middle, end (of the swing) · bob |
| קרונית · קומה תחתונה, עליונה | cart · lower, upper level (never "the lower speed": that is the smaller one) |
| מגדלור · פנס · הבזק · קרן · חוף | lighthouse · lamp · flash · beam of light · shore |
| קלף · מושבה · מאזניים א, ב | parchment · colony · scale A, scale B |

## Terms added with Mathematical methods, chapter 7 (v28.67)

| Hebrew | English |
|---|---|
| מטריצה · עמודה · שורה · איבר | matrix · column · row · entry |
| האלכסון הראשי · סכום האלכסון · מטריצת היחידה | the main diagonal · the sum along the diagonal (never "trace") · the identity matrix |
| העתקה ליניארית · תמונה (של חץ) · נשלח אל | linear map · image (never "copy", "picture") · is sent to |
| מכפלה · הרכבה · קודם … אחר כך | product · composition · first … then, in the order of the Hebrew, beside every product |
| תורן · בד · קלף · מקום (לקלף) · המכונה | flagpole (never "column", "pole") · the cloth · card · place (never "slot") · the machine |
| מתיחה (של המישור) · מתיחה (מאמץ) · כיווץ · סיבוב · סיבוב של בורג | stretch · tension · shrinking · rotation · turn of the screw |
| שיקוף · משוקף · כתב ראי · התהפך | reflection ("reflects in a mirror") · mirrored · mirror writing · has turned over |
| דטרמיננטה · נמעכה · המטריצה ההפוכה · דרך חזרה | determinant · flattened · the inverse matrix · the way back |
| צל · היטל, הטלה · רכיב | shadow · projection · component (three words in Hebrew, kept apart) |
| בסיס אורתונורמלי · מכפלה פנימית · משוחלפת | orthonormal basis · inner product · transpose |
| כיוון עצמי · וקטור עצמי · ערך עצמי | eigen-direction (a line, with a hyphen) · eigenvector (an arrow on it) · eigenvalue; never exchanged |
| הגדול בערכו המוחלט · כמעט מכל התחלה · בטווח הארוך | largest in absolute value · from almost every start · in the long run |
| סימטרית · לכסון, ללכסן · צירים ראשיים | symmetric · diagonalization, to diagonalize · principal axes |
| קשיחות · הציר הקשה, הרך · קו של אנרגיה שווה | stiffness · the stiff, the soft axis · a line of equal energy |
| דסקית · שולחן אוויר · שביל · מקום המנוחה | puck · air table · trail · the place of rest |
| משואה · קריאה · פס · כתם (של מקומות) · מתלכדים · בלי גבול | beacon · reading · strip · patch · coincide · unbounded |
| מד חמצן · המוגלובין עם / בלי חמצן · בליעה · ריכוז | pulse oximeter · hemoglobin with / without oxygen · absorption · concentration |
| מקטב · משרעת · עוצמה · עובר, מעביר | polarizer · amplitude · intensity · passes |
| בורג · כתם לייזר · טבעת · ההחטאה | screw · the spot · ring · the miss |
| מארז (דלק) · במחסן · צמודים · צימוד | fuel element · in storage (a "store" is a shop) · side by side · coupling |
| דור · שרשרת · לגווע · גורם לדור · תערובת | generation · chain · to die out · factor per generation · mixture |
| מאמץ · מאמץ גזירה · לחיצה · פיתול · כפיפה · פריך | stress · shear stress · compression · twisting · bending · brittle |
| מעבר הרים · פסגה · קערה | mountain pass · summit · bowl |

## Terms added with Mathematical methods, chapter 8 (v28.68)

| Hebrew | English |
|---|---|
| צליל · תו · גל · קול | tone (one sine; never "sound" or "wave") · note (what an instrument plays) · wave (the whole shape) · sound |
| טור פורייה · מקדם · הקבוע שבטור · יורדים כמו 1/n | Fourier series · coefficient · the constant term of the series · fall like 1/n |
| גל ריבועי · גל משולש · שן מסור · קשת · גבעה | square wave · triangle wave · sawtooth · arch · hill (of a rectified wave) |
| קפיצה · פינה · אמצע הקפיצה · חריגה | jump · corner · the middle of the jump · overshoot |
| משך המעבר, τ | how long the jump takes; on the slider "transition time" |
| מיתר · לפרוט · מגע · עומד במקום · מתעורר | string · to pluck · touch · stands still · is excited |
| לכפול ולמצע · צלילים ניצבים · חץ ניצב | multiply and average · orthogonal tones · perpendicular arrow |
| איחור · הקלטה · קופסה · צורה · בקו מתאר | delay (a part of the period) · recording · box · shape · in outline |
| זמזום · רעש · אות · מיישר · מסנן | hum · noise · signal · rectifier · filter |
| התמרת פורייה · הדרך חזרה · צפיפות · צמוד | Fourier transform · the way back · density · conjugate |
| ספקטרום · קו · פסגה · רוחב מלא בחצי הגובה | spectrum · line · peak · full width at half maximum |
| נקישה · מכה · דחיפה · מתקף | tap · kick · push · impulse; never exchanged (a hammer strikes a bell) |
| תגובה למכה · מכה של יחידה אחת · שורה של מכות | the response to a kick · a kick of one unit · a row of kicks |
| רוחב פס · רצועה · משפט רוחב הפס | bandwidth · band · the bandwidth theorem |
| כל הגלים מסכימים · חבילת גלים · הבזק | all the waves are in step · wave packet · flash (of light) |
| פעימה · פעימות · חלון · מפה · החזרה | pulse (radar, ultrasound) · beats (two tones) · window · map · bounce |
| דלתא של דיראק · מקור נקודתי · קליפה | the Dirac delta function, a delta · point source · shell |
| פי 1.2 לפחות · פי כמה X מ־Y | at least 1.2 times · "X is how many times Y?" (never "How many times Y is X?") |
| צר, קצר, קטן פי 2 | half as wide, half as long, half as large (never "two times narrower") |

## Terms added with Analytical mechanics, chapter 1 (v28.70)

| Hebrew | English |
|---|---|
| דרך (של אור, של חרוז) · דרך שכנה | path (of light, of a bead) · neighboring path |
| תנועה (אפשרית, שכנה) · התנועה האמיתית · מסלול | (possible, neighboring) motion: where and when · the real motion · trajectory: the line in space, without times |
| סטציונרי · בסדר ראשון | stationary (never "least" or "minimal" where the Hebrew does not say so) · to first order |
| עקרון הפעולה המינימלית · פעולה | the principle of least action (a title only; in the text the action is stationary) · action |
| פונקציונל · לגראנז׳יאן · כניסה (של F) | functional · Lagrangian · entry (of F) |
| משוואת אוילר־לגראנז׳ · קיצור הדרך | the Euler–Lagrange equation · the shortcut |
| לסכם | to add up |
| T · t · τ | kinetic energy · a time · a period (letters of this course) |
| חץ · שרשרת · ראש לזנב · האות · העוצמה | arrow · chain · head to tail · the signal · the power |
| כיסוי · פתח · פסים · המרחק מפס לפס · סריג עקיפה | cover · opening · stripes · the distance from stripe to stripe (the period, not the gap) · diffraction grating |
| מגלשה · חרוז · קרש · קשת מעגל · שכבה | slide · bead · plank · circular arc · layer |
| קרום סבון · טבעת · מותן · חישוק · לקרוס · להיסגר | soap film · ring · waist · hoop · to collapse · to close |
| רצועה · קטע · פרוסה | strip (around a point) · segment (between two points) · slice (of an integral) |
| מד · כרטיס · סימון | gauge · card · mark |
| שיא · שפל | the top (of a throw) · the lowest point ("low" on a label) |
| אוכף · רכס · מקום המנוחה · סטייה | saddle · ridge · place of rest · deviation |

## Terms added with Analytical mechanics, chapter 2 (v28.71)

| Hebrew | English |
|---|---|
| אילוץ (הולונומי, תלוי בזמן) · דרגות חופש | (holonomic, time-dependent) constraint · degrees of freedom |
| קואורדינטות מוכללות · העתק וירטואלי | generalized coordinates · virtual displacement |
| מקום (של גוף) | place (where an object is; not "position" beside it) |
| משקולת · מוט קל · נקודת התלייה | weight · light rod · point of suspension |
| מסגרת · ציר (בין מוטות) · בורג · עומדת / זזה | frame · hinge · screw · holds / moves |
| עגלה (שמושכים ביד) · ידית · עגלה על מסילה | hand cart · handle · cart on a track |
| ארכובה · בוכנה · טריז · תיבה · חריץ | crank · piston · wedge · block · groove |
| המתכון · המכונה · מה שכתבתם | the recipe · the machine · what you wrote (beside "the real motion") |
| קצב (Ω, φ̇) · תדירות זוויתית (ω) | rate · angular frequency (never mixed) |
| חישוק · חרוז · מקום המנוחה · סף | hoop · bead · place of rest · threshold |
| הנוף · בור · ראש גבעה · הפוטנציאל האפקטיבי | the landscape · well · top of a hill · the effective potential |
| וסת (של מנוע קיטור) · כוחות מדומים | governor · fictitious forces |
| משוואות מצומדות · האופנים הנורמליים · יחד, באותו קצב | coupled equations · normal modes · in step, with one frequency |
| תאומות · הזמן יחד · נפרדו · תחזית | twins · the time together · parted · forecast |
| רגישות לתנאי ההתחלה · כאוס · שומר (האנרגיה) | sensitivity to initial conditions · chaos · watchman |
| צעד של פי 10 · סרגל | a step of a factor of 10 (it "buys" seconds) · ruler |
| כופל לגראנז׳ · אגף ימין | Lagrange multiplier · right-hand side |
| שביל · פסגה (של הר) · פסגה (של כיפה, של מעגל) · קו גובה | path · summit · the top · contour line |
| כיפה עגולה וחלקה · תחנה · פנימה / החוצה | round, smooth dome · station · inward / outward |
| חוט · התרופף · מתוח | string · went slack · taut |
| קרון · מסילה (ברכבת הרים) · מחיר צל | car · track · shadow price |
| נעצר (לשונית) | It stops (a released unit; the texts quote the tab so) |

## Terms added with Analytical mechanics, chapter 3 (v28.72)

| Hebrew | English |
|---|---|
| תנע מוכלל · קואורדינטה ציקלית · אות חסרה | generalized momentum · cyclic coordinate · a missing letter |
| גודל נשמר · חוק שימור · נשמר · נשאר | conserved quantity · conservation law · is conserved (a law) · stays (a bar, a line, a number) |
| סימטריה · סימטריה רציפה · אינווריאנטית | symmetry (of `L`, never of the path) · continuous symmetry · invariant |
| הומוגני · איזוטרופי | homogeneous · isotropic |
| הזזה · סיבוב · שיקוף | shift (never "push"; the titles say "translation", and lessons 2 and 3 name it once) · rotation ("turn" is the verb, and one round) · reflection |
| בסדר ראשון · בכל תנועה אפשרית · לא הרגישה | to first order · in every possible motion · did not notice (of `L` only) |
| תנע זוויתי (סביב נקודה, סביב ציר) | angular momentum (about a point, about an axis; the point is always named) |
| חוק השטחים · מכסה שטח · נקודת המשיכה | the law of areas · sweeps out area · the point of the pull |
| סיכה · חור · גומייה · מסמר | pin · hole · rubber band · nail |
| לקחת (יחד) · נשאר מאחור · בד | to take along · left behind · cloth |
| עמק · דופן · לאורך / לרוחב | valley · wall · along / across |
| נדנדה · קמה · מתיישבת · מעבר · קצה | swing · stands up · sits down · pass · end |
| הרגליים נתנו, קיבלו · נשאר בנדנדה · המתנה | the legs gave, got · left in the swing · wait |
| בא מבחוץ · כל המשתתפים | comes from outside · all who take part |
| גודל אחר · האנרגיה פחות … | another quantity · the energy less … |
| מתח חילופין · מעבר (ברווח) | alternating voltage · crossing |
| השעה | the hour (of the day; "the laws of nature do not depend on the hour") |
| החלק של `q` בשינוי (η) | the share of `q` in the change |
| פתית שלג · דיסקה · גלגל שיניים · שיניים | snowflake · disc (the puck stays "puck") · gear · teeth |
| סוכריית מקל · פס (כרוך) · צינור · כיסוי | candy cane · strip (wound) · tube · cover |
| מתקדם בסיבוב · פסיעה | how far it advances in a turn · pitch |
| בורג רגיל · בורג הפוך · לאותו צד | an ordinary screw · a left-handed screw · in the same sense |
| רצועה (שאינה מחליקה) · היקף | belt (that does not slip) · rim |
| אופקי (קו בגרף) | horizontal (not "flat") |

## Terms added with Analytical mechanics, chapter 4 (v28.73)

| Hebrew | English |
|---|---|
| בעיית שני הגופים · מסה מצומצמת · מרכז המסה · הקו שביניהם | two-body problem · reduced mass · center of mass · the line between them |
| גוף · כוכב לכת · כוכב חמה · כוכב לבדו · הנעלם | object · planet · Mercury · a star alone · the unseen companion (never "the unknown") |
| ענק · זוג | giant · pair (of stars) |
| דרך · מסלול | path (the drawn line, which need not close) · orbit (its size and its energy) |
| הקפה · זמן ההקפה · סיבוב · תנודה | round · period · turn (an angle) · swing (one in and out). The three clocks are never mixed: "after 3 swings, which are 2 turns" |
| הפוטנציאל האפקטיבי · נוף · קו · קיר | effective potential · landscape · line · wall ("centrifugal barrier" once; "centrifugal force" only in the misconception) |
| בור · תחתית · עמק · ראש הקיר | well · bottom · valley · top of the wall |
| האנרגיה של ההקפה · האיבר של ההקפה | the energy of going around · the term of going around (a part of the kinetic energy) |
| נקודת מפנה · הנקודה הקרובה, הרחוקה | turning point · near point, far point |
| קשור · מחובר בקפיץ | bound · attached by a spring (never "connected" for bound) |
| לוותר על ℓ · ההתחלה קובעת · חזר ממרחק | to give up ℓ · the start sets · came back from |
| חתך חרוט · אליפסה · פרבולה · היפרבולה | conic section · ellipse · parabola · hyperbola |
| אקסצנטריות · חצי הציר הגדול (הארוך) · מוקד | eccentricity · semi-major axis · focus (foci) |
| קפיץ בתחפושת · שני ריבועים, שוב · באותו משקל, שוקל | a spring in disguise · two squares, again · weigh the same, weighs |
| לבלום · להאיץ · דחיפה · בלי דחיפה | to brake · to speed up · push · no push |
| להשיג · להגיע אל · לפגוש, פגישה | to catch up with · to reach · to meet |
| המהירות: כמו של התחנה · נמוכה ב־ · גבוהה ב־ | your speed: like the station’s · lower by · higher by (the buttons: Slower, Faster) |
| ״כאן״ · כך רואה אתכם התחנה · מבט מדרום | "here" · how the station sees you · seen from the south |
| מקרוב לקרוב · רוזטה · הדרך נסגרת | from nearest to nearest · rosette · the path closes |
| כל דרך קשורה · בתנודות קטנות | every bound path · for small swings (neither is ever dropped) |
| משיכה כמו 1/r² · יורדת כמו · תלולה · החזקה | a pull like 1/r² · falls off as · steep · the power |
| עודף · חסרות (מעלות) | too far (by) · short (by) |
| הדרך האפורה | the gray path (American spelling) |
| נקיפת הפריהליון · מתקדמת · עומדת במקום | perihelion precession · advances · stays in place |
| שניית קשת · דקת קשת · פחוס · בליטה | arcsecond · arcminute · flattened · bulge (around the equator) |
| פיזור · אלומה · חצי אלומה | scattering · beam · half the beam |
| פרמטר הפגיעה · זווית הסטייה · זווית מרחבית | impact parameter · angle of deflection · solid angle |
| חתך הפעולה | cross section: an area of the beam |
| נקודה שדוחפת, שמושכת · כאן הנקודה מושכת · כדור קשה · החוזק | a point that pushes, that pulls · here the point pulls · a hard ball · the strength (α) |
| לירות · חור · מונה · ספירה | to shoot · hole · counter · count |
| חלקיקי אלפא · יריעה · מגה־אלקטרון־וולט | alpha particles (in words; α is the strength) · foil · megaelectron volts (spoken) |

## Terms added with Analytical mechanics, chapter 5 (v28.74)

| Hebrew | English |
|---|---|
| קצב (של תנודה) · תדירות זוויתית · רעידות בשנייה | frequency (ω; never "rate", which stays for a motor or a turning) · angular frequency · vibrations per second (hertz) |
| תנודה · נדנדה · משרעת, גודל התנודה | swing (the motion) · playground swing · amplitude (never "swing width") |
| משקולת (של מטוטלת) · משקולת על קפיץ | bob · a mass on a spring. The bob stands at a place, the swing has a size |
| עקמומיות · תחתית · ראש גבעה · מעבר הרים | curvature · bottom · top of a hill · mountain pass |
| לרעוד, רעידה (של אטומים, של סרגל) | to vibrate, vibration |
| עומק (של בור) · שפה · הקיר הימני · צעד החוצה, פנימה | depth · rim · the right wall · a step outward, inward |
| ליד התחתית · על הפרבולה (ערכים ליד מחוון) | Near bottom · Not bent (beside a slider, for the room; in a text "near the bottom", "on the parabola") |
| תנודה קטנה מאוד · קו בכל חזרה | a very small swing · a stroke at every return |
| מקדים · מאחר · נשאר מאחור | is ahead · is late · falls behind |
| מצב · מישור הפאזה · דיוקן הפאזה · המפה | state · phase plane · phase portrait · the map |
| תנודה · סיבוב · הגבול, הספרטריקס (שתי משפחות של קווים) | swing · rotation · the boundary, the separatrix |
| הפסגה (של מטוטלת) · חסר עד הפסגה · בקצה | the top · short of the top · at the end (of the swing) |
| דחיפה · מתי · כמה | push · when · how much |
| מצומדות · הסכום · ההפרש · חץ | coupled · the sum · the difference · arrow |
| פעימות · להתחלף · האנרגיה עוברת · סרט | beats · to exchange (swings), to trade places · the energy passes over · ribbon |
| יחד · זו מול זו | together · in opposite directions (chip: Opposite); in a molecule "against" ("the carbon against the oxygens"). Never "opposite each other" |
| לא זהות · לכוון (מטוטלת) · בולם | not identical · to tune · damper |
| אופן נורמלי · צורה (של אופן) | normal mode: a motion in which all the parts pass through their places of rest at the same moment · shape |
| גלישה, גולשת · סימטריה להזזה | the gliding, it glides · symmetry under a shift |
| ניצבות לפי המסות · המתכון · איבר (במטריצה) | perpendicular, according to the masses · the recipe · entry |
| סימן · חזרו יחד · ברגע הטוב ביותר | mark · back together · at the best moment |
| הקצב האיטי, המהיר · האופן האיטי, המהיר | the slow, the fast frequency · the slow, the fast mode |
| דחיפה שהמולקולה כמעט אינה מרגישה · אטום כבד באמצע | a push that the molecule hardly feels · heavy atom in the middle |
| ״יש אופנים שהאור דוחף היטב, ובראשם הכיפוף״ | "modes that light pushes well, above all the bend": some of them, never all |
| קומה · תקרה (של קומה) | story · ceiling |
| שרשרת · מרווח · שכנה | chain · spacing · neighbor |
| מספר הגל · אורך הגל · פסגה (של גל) · סינוס שרץ | wave number · wavelength · crest · a sine that travels |
| קו · גל (בלשונית ״בין המסות״) | line (what is drawn) · wave (what is counted along the chain) |
| משוואת הגלים · מיתר | the wave equation · string |
| היד · הקצה (של השרשרת) · הגבול (של הקצב) | the hand · the end · the limit |
| פס ברזל · דפיקה · מסנן | iron rail · knock · filter |
| הכוח השקול | net force |
| גומייה · פי 2 קל יותר | rubber band · half as heavy |
| האנרגיה לפי הקפיץ | the energy according to the spring |

## Terms added with Analytical mechanics, chapter 6 (v28.75)

| Hebrew | English |
|---|---|
| גוף קשיח, גוף (בפרק זה) | rigid body, body (elsewhere in the course: object) |
| התמד סביב הציר · טנזור ההתמד · ההתמדים הראשיים | moment of inertia about the axis · inertia tensor · principal moments of inertia. "Moment" alone is not used: מומנט is torque |
| ציר (מוט פלדה במסבים) · ציר (קו) · ציר סימטריה | axle · axis · axis of symmetry |
| ציר שקט · ציר ראשי | quiet axle (steel in bearings) · principal axis (a direction in the body) |
| מסב · לצדדים הפוכים · לאותו צד | bearing · in opposite directions · in the same direction |
| מוט נטוי · נטייה · תמונת המראה | slanting rod · tilt · mirror image |
| מהירות זוויתית · קצב הסיבוב | angular velocity (the arrow) · rate of rotation |
| לוח בצורת האות ר · גג · רגל | plate in the shape of a 7 · bar · leg |
| שיפוד · פאה · אלכסון ארוך | skewer · face · long diagonal |
| היפוך · להתהפך | turnover · to turn over (never "turn" alone) |
| הציר הארוך, האמצעי, הקצר · סטייה | the long, the middle, the short axis · deviation (on a slider: angle from the middle axis) |
| כדור (של כיוונים) · כדור (גוף) | sphere · ball |
| העיניים · ה־X · מי שיושב על הספר | the eyes · the X · whoever sits on the book |
| ראש הספר · גב הספר · הכריכה הקדמית | head of the book · spine · front cover. The English page shows a book bound the English way: its spine is on the left |
| אום כנפיים · הלוויין נשכב | wing nut · the satellite lies down |
| נקיפה · לנקוף | precession · to precess |
| תנודה (של הקצה) · נוטציה | nod, to nod · nutation |
| סביב עצמו · סביב היד · סביב העמוד | spin · around the hand (in the text) · around the post (in the simulation) |
| הקצה · יורד · משחררים | the end, the free end · dips ("falls" only for a real fall) · letting go |
| קדימה · אחורה · פיגר · הקדים | forward (along its way around) · back · fell behind · got ahead |
| סביבון · סביבון (של חנוכה) · גירוסקופ | top · Hanukkah top (a disk here; "dreidel" only for one with four sides) · gyroscope |
| היגוי · כידון | steering · handlebars |
| הקוטב · קוטב השמיים | the pole · the celestial pole |
| הזמן איטי פי 4 · בזמן אמת | 4× slow motion (on a canvas; in a sentence: time runs slower by a factor of 4) · in real time |

## Terms added with Analytical mechanics, chapter 7 (v28.76)

| Hebrew | English |
|---|---|
| המילטוניאן · משוואות המילטון | Hamiltonian · Hamilton’s equations |
| מצב · מקום | state (a position and a momentum) · position |
| הדף · המפה · דרך | page (the two axes) · map (the page with states and paths) · path |
| נוף · הולכים בנוף של · קו גובה · במעלה הנוף | landscape · to walk in the landscape of · contour line · uphill |
| בור (בנוף של H) · תחתית הבור · גבעה · אוכף · רכס | hollow · the bottom of the hollow · hill · saddle · ridge |
| העקמומיות לאורך p · רבע סיבוב · הקפה אחת | the curvature along p · a quarter turn · one round |
| מנוף · עגלה · כבל · גוש · להשקיט | crane · trolley · cable · block · to still |
| טיפה (של מצבים) · שפת הטיפה · היקף · חוט | drop · the edge of the drop · perimeter · thread |
| נמעך · לדחוס · לזרוק מצבים | squashed · to compress · to throw states away |
| משפט ליוביל | Liouville’s theorem |
| אלומה · חצי הרוחב · חצי הגובה · חריר | beam · half-width · half-height · pinhole |
| כתם (של אור, על מטרה) · כתם (על הרצפה) · זכוכית מגדלת | spot · stain · magnifying glass |
| הסוגר של g ו־f · סוגרי פואסון | the bracket of g and f (the order is the sign) · Poisson brackets |
| הזזה · דחיפה · סיבוב · לולאה · הפער · הלוך וחזור | shift · push · turn · loop · gap · there and back |
| טרנספורמציה קנונית · החלפה · מותר · ליישר מעגל | canonical transformation · exchange · allowed · to straighten a circle |
| לאט · ברכות · בבת אחת | slowly · softly · at one stroke |
| האורך בסוף · משך השינוי | the length at the end · the duration of the change |
| מנות · מדרגות | portions · steps (of energy) |
| משוואת המילטון־יעקובי · מספר לכל סוף | the Hamilton–Jacobi equation · a number for every end |
| חזית · קרן · פסגות · פתח · פסים | front · ray · crests · opening · fringes |
| מדרכה · הגה · גלגל (בלוויין) | curb · steering wheel · wheel |
| הזמן מהיר פי 2 | 2× fast motion, or fast motion ×2 (on a canvas; in a sentence: time runs faster by a factor of 2) |

## Terms added with Special relativity, chapter 1 (v28.77)

| Hebrew | English |
|---|---|
| לפי הרציף · לפי הרכבת · לפי מי? | by the platform · by the train · by whom? (first in the sentence, with a comma; never "from the point of view of", "in the frame of", "relative to") |
| לפיכם · לפי הגולש (הופעה ראשונה בקורס) | by your measurements · by the surfer’s account (once, before the word is explained) |
| ליד הרציף · ביחס ל־ | beside the platform (never "by" it) · relative to (a velocity) |
| הצדדים · חלוקים על · מסכימים על · ויכוח | the sides · differ about · agree on · dispute |
| על מה חלוקים, על מה מסכימים | what we differ about, what we agree on (the last box of every chapter) |
| רואה · מודד · מראה · רושם · רואים בשעון | sees · measures · shows (a clock) · records (a clock) · is seen on (a clock) |
| באותו רגע · באותו מקום · נפגשים, פגישה | at the same moment · at the same place · meet, meeting |
| יחסיות הבו־זמניות | the relativity of simultaneity (the name of the lesson and of its box; in the text: at the same moment) |
| לכוון שעונים · מכוון · לתקן (שעון שטועה) | to synchronize clocks · synchronized · to set right |
| מקדים · מאחר (שעון) · רואים בו איחור | ahead · behind · seen … behind |
| מאחר (אור, שחיין) · איחור | late, comes later · delay |
| כלל · פוסטולט · חוק · להיכשל | rule (agreed on; neither true nor false) · postulate · law · to fail |
| אירוע · שעוני הרציף · רשת של שעונים | event · the platform’s clocks · a network of clocks |
| מערכת ייחוס אינרציאלית · מערכת המנוחה | inertial frame of reference · rest frame (once, lesson 3) |
| עקרון היחסות · תא סגור · התג | the principle of relativity · closed cabin · the prime |
| את מהירות האור אין מחסרים | with light, velocities are not subtracted |
| המרחק נסגר ב־ | the distance closes at (nothing moves at c + v) |
| זמן הדרך של האור · לחסר | the light’s travel time · to subtract (not "to correct") |
| הלוך ושוב · הלוך · חזור | there and back · the way there · the way back |
| גל קפוא · גל עומד (של מיתר) · הגל עומד | frozen wave · standing wave · the wave stands still |
| גבעה · שקע · פסגה · פקק · שובל | hill · hollow · crest · cork · trail |
| מתרחק · נסוג (גל, פקק) | runs ahead · goes back |
| האֶתֶר · רוח של אֶתֶר · תווך | the ether · ether wind · medium |
| רפסודה עוגנת · מצוף · לאורך הזרם · לרוחבו · במורד | anchored raft · buoy · along the current · across it · downstream |
| זרוע · מראה חצי שקופה · פס · רבע סיבוב | arm · half-silvered mirror · fringe · quarter turn |
| קרון · הדלת האחורית, הקדמית · לאורך המסילה, לרוחבה | train car, then car (never "wagon", "carriage") · the rear, the front door · along the track, across it |
| פנס, מנורה · הבזק · ברק · סימן פיח | lamp · flash · lightning bolt, bolt · scorch mark |
| סרט מדידה · כיף · מכה במצח | tape measure · high five · a bump on the forehead |
| פיונים · מטאור · התפרצות על השמש | pions · meteor · solar flare |
| הסרט מואט פי מיליון | the film is slowed down by a factor of 1 million (on a canvas: slowed down 1 million times) |
| להזניק (שחיינים) | to start the race |

## Terms added with Special relativity, chapter 2 (v28.78)

| Hebrew | English |
|---|---|
| שעון אור · תקתוק · מתקתק לאט | light clock · a tick · ticks slowly |
| באלכסון · האלכסון | along a slant · the slant |
| איטי פי · קצר פי · נמוך פי | slow by a factor of · shorter by a factor of · lower by a factor of |
| נמשך פי 2 יותר זמן · פי 1.41 (בתמונה) | lasts twice as long · 1.41 times as long |
| הגורם · להפוך את הנוסחה | the factor (never "Lorentz factor") · to turn the formula upside down |
| זמן עצמי · אורך עצמי | proper time · proper length |
| השעון שהיה בשני האירועים | the clock that was at both events |
| לפי עצמו (שעון, מיואון) | by its own clock, by its own measure (never "by itself") |
| התארכות הזמן · התקצרות האורך | time dilation · length contraction (names; in the text: slow, short) |
| מוט · עמוד · סרט מידה · כתם צבע | rod · post · tape measure · spot of paint |
| לסמן את הקצוות · ללכוד | to mark the ends · to catch (in the simulation) |
| הקצה הקדמי · הקצה האחורי | the front end · the rear end |
| לאורך התנועה · לרוחב התנועה | along the motion · across the motion |
| השעון האחורי מקדים · מקדים ב־ | the rear clock is ahead · ahead by (never "runs ahead", "is fast") |
| הקדים מההתחלה · התקדם ב־ | was ahead from the start · advanced by |
| מכוונים לפי הרכבת | synchronized by the train |
| מיואון · דועך · נשארו · זמן חיים | muon · decays · are left · lifetime |
| לפי ההר · לפי כדור הארץ · לפי המעבדה | by the mountain · by Earth · by the lab |
| מונה · מסלול · הדרך אליו | counter · track · the way to it |
| שנת אור · חללית · מגדל | light-year · spaceship · tower |
| לפגישה הבאה · צלמו · בין התמונות | Next meeting · Take a photo · Between the photos |
| מוגדל פי 10, והסרט מואט פי 10 | Enlarged 10×, the film slowed 10× (narrow: Film 10× larger and slower) |
