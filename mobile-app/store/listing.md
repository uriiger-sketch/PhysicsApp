# Store listing texts

Everything the two stores ask you to type, in Hebrew and English, ready to
paste. Each block is one field; the heading gives the store's limit, and every
text here is within it (`node scripts/listing-check.mjs` counts them).

The facts in the descriptions are the app's own: five subjects, 28 chapters,
115 topics, each with theory, a simulation, a quiz and a guided problem;
14 sensor labs in mechanics; six enrichment labs beyond the syllabus; the
Academy, university-level courses in the same lessons, of which the first
two are open whole (Mathematical methods, eight chapters: thirty-eight
lessons; Analytical mechanics, seven chapters: thirty-two lessons)
and the third has begun (Special relativity, two chapters: eight lessons);
offline, no account, no ads, nothing collected. Change a number here when the course changes, and the
Academy's lines when a chapter of it opens.

No emoji or pictographs in any field: App Store Connect refuses a text that
has one (`scripts/appstore-metadata.mjs` stops on it).

| | Hebrew (he / iw-IL) | English (en-US) |
|---|---|---|
| App name (30) | פיזיכיף | Physicsfun on Google Play · Physicsfun: Physics Lab on the App Store |
| Name under the icon (set in the app) | פיזיכיף | Physicsfun |
| App ID, both stores (permanent) | `com.physfun` | `com.physfun` |

A name on the App Store must be unique there, and another developer's app
already holds "Physicsfun" (App Store Connect refused it on 9 December 2026:
"The app name you entered is already being used"). So the English App Store
name carries a descriptive suffix, in a field of its own below, *App Store
name*; inside the app, under the icon and on Google Play the name is
Physicsfun alone. If the Hebrew name is ever refused the same way, give it an
*App Store name* field too: `פיזיכיף – פיזיקה לבגרות`.

Every change to the app is made in both languages, in the website's pages and
here (see CLAUDE.md at the repository root).

---

## Hebrew — עברית

### App name · שם האפליקציה (App Store 30, Google Play 30)
```text
פיזיכיף
```

### Subtitle · כותרת משנה (App Store 30)
```text
מכניקה, אופטיקה, חשמל ומגנטיות
```

### Promotional text · טקסט קידום (App Store 170)
```text
115 סעיפים לבגרות במכניקה, אופטיקה, חשמל ומגנטיות, ואחריהם האקדמיה: קורסים לתואר ראשון. בכל סעיף תיאוריה, סימולציה, חידון ובעיה מודרכת. בלי חשבון ובלי פרסומות.
```

### Short description · תיאור קצר (Google Play 80)
```text
פיזיקה לבגרות: תיאוריה, סימולציות, חידונים ובעיות מודרכות, גם בלי אינטרנט
```

### Keywords · מילות מפתח (App Store 100, comma-separated, no spaces)
```text
פיזיקה,בגרות,מכניקה,אופטיקה,חשמל,מגנטיות,מעגלים,קינמטיקה,כוחות,אנרגיה,סימולציה,חידון,תיכון,מדעים
```

### Description · תיאור (App Store 4000, Google Play 4000)
```text
פיזיכיף הוא קורס פיזיקה מלא לתיכון, בטלפון: תיאוריה ברורה, סימולציות אינטראקטיביות, חידונים ובעיות מודרכות בחמישה נושאים — לבגרות בפיזיקה, בעברית ובאנגלית.

חמישה נושאים, 115 סעיפים
• מכניקה — קינמטיקה, וקטורים, כוחות וחוקי ניוטון, חיכוך וקפיצים, סטטיקה, זריקה ותנועה מעגלית, תנע, אנרגיה והספק, תנודות, כבידה ולוויינים
• אופטיקה — טבע האור, החזרה ומראות, שבירה, עדשות ומכשירים אופטיים, אופטיקה גלית, אופטיקה מודרנית, פוטונים, אטומים וגרעינים
• חשמל סטטי — מטען וחוק קולון, שדה ופוטנציאל, קבלים, מטענים בתנועה
• מעגלי זרם ישר — זרם והתנגדות, חיבור בטור ובמקביל, מכשירי מדידה וסוללות אמיתיות, חוקי קירכהוף
• מגנטיות והשראה — שדות מגנטיים, כוחות מגנטיים ומנועים, השראה ושנאים

כל סעיף בארבעה שלבים
• תיאוריה — הסברים קצרים ומדויקים עם כל הנוסחאות, דוגמאות פתורות ותרשימים.
• סימולציה — גוררים, משגרים ומודדים: רואים איך נוצרת תמונה מאחורי עדשה, את קווי השדה של סליל, ועגלה שמחליפה אנרגיה קינטית בפוטנציאלית על מסילה שאתם מעצבים. משימות מכוונות מה לנסות. בטלפון התרשים נשאר על המסך יחד עם המחוונים, ותנועה מהירה אפשר להאט לחצי או לרבע מהירות.
• חידון — שאלות עם רמזים, דוגמאות פתורות והסברים, כך שגם טעות מלמדת.
• בעיה מודרכת — בעיה רב־שלבית שפותרים שלב אחר שלב, עם רמז כשצריך.

מודדים עם הטלפון
מעבדת החיישנים הופכת את הטלפון למכשיר מדידה: מודדים את זמן המחזור של מטוטלת, מוצאים את הזווית שבה הטלפון מתחיל להחליק, רואים את המשקל המדומה משתנה במעלית, תופסים את חוסר המשקל בזריקה ומוצאים את מרכז המסה של הטלפון עצמו.

מעבדות העשרה
שש מעבדות פתוחות, מעבר לתוכנית הלימודים, שבהן הפיזיקה של הקורס פוגשת את חזית המחקר — לכל אחת משימות חקר עם תשובות מלאות:
• שולחן המעגלים — בונים מעגל משלכם ומודדים בו כל מתח, זרם והספק
• לאן אנחנו נעים? — המהירות שלכם ביקום, מסיבוב כדור הארץ ועד קרינת הרקע הקוסמית
• התמזגות חורים שחורים — המסלול, גל הכבידה והחור השחור שנותר
• ספירה לאחור לקריסת הליבה — חייו של כוכב מסיבי, עד הסופרנובה
• חרוט צ׳רנקוב — חלקיק שנע מהר יותר מהאור שבמים
• פיזור רתרפורד — חלקיקי α על רדיד זהב, והניסוי שגילה את גרעין האטום

האקדמיה: אחרי הבגרות
קורסים לתואר ראשון, באותם שיעורים קצרים: תיאוריה, סימולציה, חידון ובעיה מודרכת. הקורס כלים מתמטיים פתוח כולו, שמונה פרקים: ״לחשוב כמו פיזיקאים״: ניתוח ממדים, הנגזרת, האינטגרל, טור טיילור וקירובים לגדלים קטנים; ״מספרים מרוכבים״: המישור המרוכב, כפל כסיבוב ומתיחה, נוסחת אוילר ופאזורים; ״משוואות דיפרנציאליות״: דעיכה מעריכית, שיטת אוילר, המתנד ההרמוני, ריסון ותהודה; ״וקטורים, שדות וגרדיאנט״: מכפלות של וקטורים, קואורדינטות כדוריות, נגזרות חלקיות, הגרדיאנט ואינטגרל קווי; ״שטף, דיברגנץ ורוטור״: שטף דרך משטח, משפט גאוס ומשפט סטוקס; ״הסתברות והתפלגויות״: ממוצע וסטיית תקן, צפיפות הסתברות, הילוך מקרי והתפלגות גאוס; ״אלגברה ליניארית״: מטריצות, דטרמיננטה, ערכים עצמיים ולכסון; ו״טור פורייה והתמרת פורייה״: גל כסכום של סינוסים, ספקטרום, משפט רוחב הפס והדלתא של דיראק. גם הקורס השני, מכניקה אנליטית, פתוח כולו, שבעה פרקים: ״עקרונות וריאציוניים״: עקרון פרמה, המגלשה המהירה ביותר, משוואת אוילר־לגראנז׳ ועקרון הפעולה המינימלית; ״משוואות לגראנז׳״: דרגות חופש, חרוז על חישוק מסתובב, המטוטלת הכפולה והכאוס, וכוחות אילוץ; ״סימטריות וחוקי שימור״: למה התנע והאנרגיה נשמרים, ומשפט נתר; ״כוח מרכזי ובעיית קפלר״: מסלולי כוכבי הלכת, ואיך גילו מה יש בתוך האטום; ״תנודות קטנות״: ממטוטלת אחת ועד גל; ״סיבוב של גוף קשיח״: ספר שמתהפך באוויר, וסביבון שאינו נופל; ו״המילטון ומרחב הפאזה״: מפה של מצבים, והדרך אל הקוונטים. הקורס השלישי, יחסות פרטית, נפתח בשני פרקים: לרדוף אחרי קרן אור, הרוח שלא נמצאה, ומה זה ״באותו רגע״; שעון נע שמתקתק לאט, מוט נע שמתקצר, והמיואונים שמגיעים לקרקע.

ועוד
• חזרה מעורבת: שאלות מכל הנושאים שסיימתם, בסדר מעורב — קודם אלה שטעיתם בהן
• חיפוש של נושא, מושג או נוסחה בכל הקורס
• בבעיה המודרכת, תשובה שגויה מקבלת אבחנה: סימן, חזקה של 10, גורם 2
• דף נוסחאות במרחק נגיעה אחת, עם קבועים, קידומות ויחידות
• XP והתקדמות בכל הנושאים, שנשמרים במכשיר
• עברית ואנגלית — מחליפים בכל רגע, וההתקדמות עוברת איתכם
• ערכת צבעים כהה ובהירה
• עובד גם בלי אינטרנט

פרטיות מהיסוד
בלי חשבון, בלי פרסומות, בלי מעקב. האפליקציה אינה אוספת דבר ואינה מתחברת לשום מקום; ההתקדמות שלכם נשארת במכשיר.
```

### What's new · מה חדש (App Store 4000, Google Play release notes 500)
```text
הגרסה הראשונה של פיזיכיף: הקורס כולו — חמישה נושאים ו־115 סעיפים, ושש מעבדות העשרה — ושני הקורסים הראשונים של האקדמיה, כלים מתמטיים ומכניקה אנליטית, באייפון, באייפד וב־Android, גם בלי אינטרנט.
```

---

## English

### App name (Google Play 30)
```text
Physicsfun
```

### App Store name (App Store 30)
```text
Physicsfun: Physics Lab
```

### Subtitle (App Store 30)
```text
High-school physics, hands-on
```

### Promotional text (App Store 170)
```text
115 high-school topics in mechanics, optics, electricity and magnetism, then the Academy's university courses. Each lesson has theory, a simulation, a quiz and a problem.
```

### Short description (Google Play 80)
```text
High-school physics: theory, simulations, quizzes and guided problems, offline
```

### Keywords (App Store 100, comma-separated, no spaces)
```text
physics,bagrut,mechanics,optics,electricity,magnetism,circuits,kinematics,forces,energy,science
```

### Description (App Store 4000, Google Play 4000)
```text
Physicsfun is a complete high-school physics course on your phone, in English and in Hebrew: clear theory, interactive simulations, quizzes and guided problems in five subjects. Built for the Bagrut, the Israeli matriculation exam.

FIVE SUBJECTS, 115 TOPICS
• Mechanics — kinematics, vectors, forces and Newton's laws, friction and springs, statics, projectiles and circular motion, momentum, energy and power, oscillations, gravitation and satellites
• Optics — the nature of light, reflection and mirrors, refraction, lenses and optical instruments, wave optics, modern optics, photons, atoms and nuclei
• Electrostatics — charge and Coulomb's law, field and potential, capacitors, charges in motion
• DC circuits — current and resistance, series and parallel, meters and real batteries, Kirchhoff's laws
• Magnetism and induction — magnetic fields, magnetic forces and motors, induction and transformers

EVERY TOPIC IN FOUR STEPS
• Theory — short, precise explanations with every formula, worked examples and diagrams.
• Simulation — drag, launch and measure: see how a lens forms an image, trace the field lines of a solenoid, watch a cart trade kinetic for potential energy on a track you shape. Missions suggest what to try. On a phone the diagram stays on screen with its sliders, and fast motion can be slowed to half or quarter speed.
• Quiz — questions with hints, worked examples and explanations, so a wrong answer still teaches.
• Guided problem — a multi-step problem, solved one step at a time, with a hint when you need one.

MEASURE WITH YOUR PHONE
The sensor lab turns the phone into a lab instrument: time a pendulum, find the angle at which the phone starts to slide, watch its apparent weight change in an elevator, catch the weightlessness of a toss, and find the phone's own center of mass.

ENRICHMENT LABS
Six open labs beyond the syllabus, where the physics of the course meets the frontier of research, each with inquiry tasks and full answers:
• Circuit Bench — build your own circuit and measure every voltage, current and power in it
• Which Way Am I Moving? — your velocity through the Universe, from Earth's spin to the cosmic microwave background
• Binary Black Hole Merger — the orbit, the gravitational wave and the black hole left behind
• Countdown to Core Collapse — the life of a massive star, up to the supernova
• Cherenkov Cone Lab — a particle moving faster than light does in water
• Rutherford Scattering — α particles on a gold foil, and the experiment that revealed the atomic nucleus

THE ACADEMY: AFTER HIGH SCHOOL
First-year university courses, in the same short lessons. Two are open whole. Mathematical methods, eight chapters: derivatives, integrals, Taylor series; complex numbers and phasors; differential equations, the oscillator, resonance; vector fields, gradient, flux, divergence, curl; probability and the random walk; matrices and eigenvalues; Fourier analysis, the Dirac delta. Analytical mechanics, seven chapters: Fermat's principle, least action; Lagrange's equations, the double pendulum and chaos; symmetries and Noether's theorem; planetary orbits; from one pendulum to a wave; a top that does not fall; phase space, and the way to the quanta. The third, Special relativity, has begun: chasing light, what "at the same moment" means, slow clocks, short rods, and the muons.

ALSO
• Mixed review: questions from every topic you have finished, in mixed order, the ones you got wrong first
• Search for a topic, a term or a formula across the whole course
• In a guided problem, a wrong number gets a diagnosis: sign, power of ten, factor of 2
• A formula sheet one tap away, with constants, prefixes and units
• XP and progress across every subject, saved on your device
• English and Hebrew: switch at any time, and your progress comes with you
• Dark and light themes
• Works offline

PRIVATE BY DESIGN
No account, no ads, no tracking. The app collects nothing and connects to nothing; your progress stays on your device.
```

### What's new (App Store 4000, Google Play release notes 500)
```text
The first release of Physicsfun: the whole course — five subjects and 115 topics, and six enrichment labs — and the first two courses of the Academy, Mathematical methods and Analytical mechanics, on iPhone, iPad and Android, offline.
```

---

## The other fields

| Field | Value |
|---|---|
| Category | **Education** (App Store primary; Play “Education”). App Store secondary, optional: Reference |
| Privacy policy URL | `https://uriiger-sketch.github.io/PhysicsApp/mobile-app/store/privacy-policy.html` (live once this folder is on `main`, which GitHub Pages serves) |
| Support URL (App Store) | `https://github.com/uriiger-sketch/PhysicsApp/issues` |
| Marketing URL (App Store, optional) | `https://uriiger-sketch.github.io/PhysicsApp/` (the website) |
| Contact email (Google Play, shown publicly) | yours — the stores require one; it is not written anywhere in this repository |
| Copyright (App Store) | `2026 <your name>` |
| Price | **USD 15**, in both stores: 14.99 or 15.00, whichever the store's price list offers. The other countries' prices follow from it (`answers.md`) |
