# Store questionnaires: the answers

What to answer in Play Console's *App content* and in App Store Connect, for
this app as built here. Every answer follows from how the app works:

- it is a course bundled inside the app;
- it makes no network connection, and its pages forbid one (CSP `connect-src
  'none'`; nothing remote is loaded);
- it has no account, no ads, no analytics and no third-party SDK;
- progress stays on the device;
- the motion sensor is read only on the learner's tap, and only into memory.

If any of that changes, so do these answers.

## Google Play Console → App content

| Section | Answer |
|---|---|
| Privacy policy | `https://uriiger-sketch.github.io/PhysicsApp/mobile-app/store/privacy-policy.html` |
| App access | **All functionality is available without special access** (no login) |
| Ads | **No**, the app does not contain ads |
| Content rating | Category **Reference, News, or Educational**. **No** to every question: violence, fear, sexuality, language, controlled substances, gambling or simulated gambling, users interacting or sharing content, sharing the user's location, digital purchases. Expected ratings: Everyone · PEGI 3 · USK 0 |
| Target audience | Age groups **13–15, 16–17, 18 and over** (a Bagrut course). “Could your store listing unintentionally appeal to children?” **No**. (Choosing *under 13* brings in the Families policy; leave it out unless you mean to target children.) |
| News app | **No** |
| Data safety | “Does your app collect or share any of the required user data types?” **No**. Nothing is collected and nothing is shared, so the rest of the form falls away. |
| Advertising ID | **No**: the app does not use it (it declares no `AD_ID` permission) |
| Government app | **No** |
| Financial features | **My app doesn't provide any financial features** |
| Health | **My app does not have any health features** |

**Store settings:**
- category **Education**;
- tags, up to five, e.g. *Education, Physics, Science, Exam prep*;
- contact email: yours. It is shown on the listing;
- price: **paid, USD 15**. Choose *Paid* when the app is created, and set up the payments profile Play Console asks for: Play does not let an app that was published free become paid.

**Two things reviewers sometimes ask about:**
- **The `INTERNET` permission.** It is Capacitor's standard web-view setup. The
  pages load nothing remote and their CSP forbids any connection.
- **Android backup.** If the user has device backup on, Android may include the
  app's local storage in the user's own Google-account backup. That is the
  system's backup, not data the developer receives, so it is not "collected"
  for Data safety.

## App Store Connect

| Item | Answer |
|---|---|
| App Privacy | **Data Not Collected** (“Do you or your third-party partners collect data from this app?” → No) |
| Age rating | Nothing ticked under in-app controls (no parental controls, no age assurance) and capabilities (no unrestricted web access, no user-generated content, no social media, no messaging, no shared location, no advertising). **None / No** to every content question: mature themes, medical or wellness, sexuality or nudity, violence, gambling, contests, loot boxes. *Age Categories and Override*: **Not Applicable** (it is not made for kids specifically). Result: **4+** |
| Category | Primary **Education**; secondary, optional, **Reference** |
| Content rights | **No**, it does not contain, show or access third-party content. The open-source code and fonts it includes are licensed for this: `www/licenses/NOTICE.txt` |
| Export compliance | Answered by the build: `ITSAppUsesNonExemptEncryption = NO` in Info.plist (the app uses no encryption of its own), so App Store Connect asks nothing |
| Sign-in required | **No** |
| Pricing | **Paid: USD 15**, all countries. Base country United States, 14.99 or 15.00 as the price list offers; Apple works out the other countries' prices, and any one of them can be set by hand. A paid app needs the **Paid Apps Agreement** active first: Business → Agreements → Paid Apps, then the bank account and the tax forms there. The tax category stays *App Store software* |
| Digital Services Act (EU): trader status | **Yours to declare**, once for the account. Apple's test is whether you publish the app for purposes of your trade, business, craft or profession; its example of a non-trader is a hobbyist with no intention of commercialising the app. A paid app is among the signs of a trader that Apple names (“a paid or ad-sponsored app — especially if you're transacting in large volumes”). A trader's address or P.O. box, phone and email are verified and shown on the product page in the EU; a non-trader gives none |
| Accessibility labels (optional) | Declare only what you have checked on a device. **Dark Interface** is true: the app opens in a dark theme and has a light one |

### App Review notes (paste into *App Review Information → Notes*)

```text
Physicsfun is a complete, offline physics course for high-school students: 115 topics in five subjects (mechanics, optics, electrostatics, DC circuits, magnetism), and the first two courses of the Academy, its university-level track; in Hebrew and English. Everything is bundled in the app; it makes no network requests and needs no account.

How to try it:
- The app opens in Hebrew in Israel and in English elsewhere, and after that always in the language of the last session; the globe button at the top switches between Hebrew and English (progress is kept).
- The topic list is at the side of the screen (on iPhone, behind the menu button, three lines, at the top). Every topic has four tabs: Theory, Simulation (interactive: drag the objects on the diagram), Quiz, and Problem (a guided, multi-step problem that unlocks once the quiz is done).
- The set-square button at the top opens the formula sheet.
- "Enrichment labs", at the head of the topic list, opens six open labs (a circuit bench, our velocity through the Universe, a black hole merger, a star's core collapse, the Cherenkov cone, Rutherford scattering). They are computed on the device like everything else; the circuit a learner builds is kept on the device only.
- "Academy", the second button of the switch at the head of the topic list, opens university-level courses in the same lessons. Its first two courses are open whole (Mathematical methods > Chapter 1: Thinking like a physicist, Chapter 2: Complex numbers, Chapter 3: Differential equations, Chapter 4: Vectors, fields, and the gradient, Chapter 5: Flux, divergence, and curl, Chapter 6: Probability and distributions, Chapter 7: Linear algebra, and Chapter 8: Fourier series and transform; thirty-eight lessons; Analytical mechanics > Chapter 1: Variational principles, Chapter 2: Lagrange's equations, Chapter 3: Symmetries and conservation laws, Chapter 4: Central force and the Kepler problem, Chapter 5: Small oscillations and normal modes, Chapter 6: Rotation of a rigid body, and Chapter 7: Hamilton and phase space; thirty-two lessons), and its third has begun (Special relativity > Chapter 1: Relativity and the speed of light, and Chapter 2: Time dilation and length contraction; eight lessons); the courses still being written are listed as "Soon".

Device feature: 14 mechanics topics include a sensor lab that reads the accelerometer after the user taps "Start sensor" (for example Mechanics > Chapter 10: Harmonic motion > Simple pendulum > Simulation). Readings are drawn on screen and never stored or sent.
```

The notes are plain text, like every App Store field: App Store Connect
refuses emoji and pictographs, so the buttons are named in words
(`scripts/appstore-metadata.mjs` stops on one).

The same notes in Hebrew, if you prefer them (reviewers read English):

```text
״פיזיכיף״ הוא קורס פיזיקה מלא לתיכון שפועל בלי אינטרנט: 115 סעיפים בחמישה נושאים, ושני הקורסים הראשונים של האקדמיה, המסלול לתואר ראשון; בעברית ובאנגלית. הכול נמצא בתוך האפליקציה; היא אינה פונה לרשת ואין בה חשבון.
```
