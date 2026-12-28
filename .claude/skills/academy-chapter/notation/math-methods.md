<!-- Kept as the authors use it. `$ACAD` is their staging folder (not in the repository); its lessons are the regions ACADEMY:CONTENT and ACADEMY:SIMS of the master. -->
# כלים מתמטיים (`math-methods`, key `mm`) — notation and conventions

Owner: the professor. Fixed by chapter A (`mm-calculus`); later chapters add lines, never change them.
Learner-facing Hebrew is quoted as it must appear. "KaTeX" = inside `M('…')` / `fBox`; "plain" = quiz, problem, sim strings.

## 1. Derivatives and differentials
| Notation | Used for | Never for |
|---|---|---|
| `df/dx` (Leibniz) — KaTeX `\dfrac{df}{dx}` | the working notation: every derivation, every derivative with units, chain rule `dT/dt = (dT/dL)(dL/dt)`, anything treated as a ratio of small changes | — |
| `f′(x)`, `f″(x)`, `f⁽ⁿ⁾(a)` (prime) | a function of ONE variable differentiated by its own argument, where compactness helps: `df = f′(x) dx`, Taylor coefficients | time derivatives (except the general n-th one in a series, below); a quantity with a subscript or a named variable of time |
| `ẋ`, `ẍ`, `θ̇` (dot) | derivative with respect to TIME only (`ẋ = dx/dt`) | anything else |
| `∂f/∂x` | arrives in ch. D; not before | |
- A prime on a **function** is a derivative; a prime on a **variable** (`r′`, `x′`) is "another value of it" (dummy variable of an integral: `∫_R^r F(r′) dr′`). Both are standard; say so at first use (lesson 3).
- **Differential** `dx`, `df`: italic `d`, thin space before it in an integral (`\int F\,dx`). `df = f′(x)dx` is the change of `f` along the tangent. `Δx` = a finite, actual change; `Δf ≈ f′(x)Δx`. `δ` is NOT used for small changes (reserved: Dirac's `δ(x)`, ch. H; `δQ` in thermodynamics).
- A differential carries units: `[dx] = [x]`, `[df/dx] = [f]/[x]`, `[∫f dx] = [f]·[x]`. Every lesson checks this once.
- Relative (logarithmic) form for a power law `f = C·xⁿ`: `df/f = n·dx/x` ("אחוז ב־x, n אחוזים ב־f").
- In a lesson where the Taylor expansion point `a` appears, acceleration is written `ẍ` (never a bare `a`).
- **The general n-th derivative** (chair's ruling on B-56(b), round 2): `f⁽ⁿ⁾` — and `x⁽ⁿ⁾` for a function of time — is allowed for the general n-th derivative, in a series and in the Taylor coefficient `cₙ = f⁽ⁿ⁾(a)/n!` only. At its first use for time, say what it is (lesson 4: ״הנגזרת השלישית לפי הזמן״). A derivative of a named order stays in Leibniz form, or `ẋ`, `ẍ` for time.

## 2. Relations: = ≈ ~ ∝ ≪
| Sign | Meaning (state it in Hebrew at first use) | KaTeX / plain |
|---|---|---|
| `=` | exact within the stated model | |
| `≈` | controlled approximation or rounding: the error is known or estimated (`sin θ ≈ θ`, `T ≈ 2.01 s`) | `\approx` / `≈` |
| `~` | equal up to a pure number that is unknown or ignored, usually a number between a tenth and ten (lesson 1: ״שווה עד כדי מספר טהור שאיננו יודעים״, ״בדרך כלל מספר בין עשירית לעשרה״) (`T ~ √(L/g)`) | `\sim` / `~` (ASCII, as the catalogue) |
| `∝` | proportional: equal up to a constant factor, which may carry units (`T ∝ √L`) | `\propto` / `∝` |
| `≪`, `≫` | small/large enough that the SQUARE of the ratio is negligible for the purpose; rule of thumb ratio ≤ 0.1 | `\ll` / `≪` |
| `≡` | definition; sparingly (Hebrew: ״נגדיר״) | |
- No big-O symbol in this course. Write `+ …` and say ״עד סדר ראשון / שני ב־x״; "the error is about the first omitted term".
- **סדר גודל** (order of magnitude) = the nearest power of ten; "אותו סדר גודל" = ratio between about 1/3 and 3. (Not the band of `~`: the pure number that `~` hides is usually between a tenth and ten — 2π is one of them.) An estimate is written `~10⁵ Pa`, one significant figure.
- A **small parameter** is always dimensionless (a ratio of two quantities of the same dimension: `h/R`, `v/c`, `θ` in rad); generic symbol `ε`; in the toolbox formulas `x` (as the catalogue: `(1+x)ⁿ ≈ 1+nx`).

## 3. Dimensions and units
- Dimension of a quantity: square brackets, **sans-serif upright** capitals `𝖫 𝖬 𝖳` — KaTeX `\mathsf{L}`, `\mathsf{M}`, `\mathsf{T}` — so they cannot be mistaken for the pendulum's `L` and period `T` (italic): `[g] = \mathsf{L}\mathsf{T}^{-2}`. Dimensionless: `[θ] = 1`. In plain strings dimensions are written with `tex()`/`M()` (a template literal) or in words (״אורך חלקי זמן בריבוע״), never as bare letters L, M, T.
- A dimensionless combination: `Π` (e.g. `Π = T/√(L/g)`); a pure-number constant from dimensional analysis: `C`.
- SI only. Units upright after a thin space: KaTeX `9.8\,\text{m/s}^2`; plain `9.8 m/s²`. One slash at most (`J/(kg·K)`); `·` between units; Latin SI symbols also inside Hebrew (״4 cm״), time of day-scale in words where natural (״8.2 שניות ביממה״); day as a unit `d`, hour `h`, minute `min`.
- Angles: degrees to describe a situation (״משרעת של 15°״), **radians in every formula and series**; a number that is an angle in radians carries `rad` (`0.262 rad`) except inside `sin`/`cos`. Arguments of `sin, cos, exp, ln` are pure numbers.
- Products: `×` between numbers and before a power of ten (`2×10⁻⁷×20`, `6.37×10⁶ m`); `·` between symbols/units and for the scalar product.
- Decimal **point** (`0.25`). Hebrew prose: comma for thousands from five digits (״35,800 km״, ״86,400 s״); inside KaTeX no separator (`86400`) or a power of ten. Guided-problem `answer`: digits and point only.
- Percent `1.7%` (no space). Small relative changes: `9.5×10⁻⁵` or ״95 חלקים למיליון״.

## 4. Significant figures and tolerances
- Data are given with 2–3 significant figures; results with **3** (2 when the data have 2; 1 for an order-of-magnitude estimate). Intermediate values are carried with ≥ 4 figures and never rounded mid-calculation; a small difference of two close numbers is computed from the formula for the difference, not by subtraction.
- Guided-problem `tolerance`: about 1–2% of the answer, or one unit of the last quoted figure if larger; never wide enough to admit the value a named wrong method gives.
- Every worked example ends with ״בדיקה״: at least one of units, a limiting case, an order of magnitude, or comparison with the exact value.

## 5. Vectors, indices, letters
- Vector: arrow, `\vec F` (as the Bagrut course); magnitude `F` or `|\vec F|`; component `F_x`; unit vectors `\hat x, \hat y, \hat z, \hat r, \hat n`. Scalar product `\vec A\cdot\vec B`, vector product `\vec A\times\vec B`. Polar angle `θ`, azimuth `φ` (catalogue, ch. D).
- Sums: `Σ`, index `n` (Taylor, Fourier) or `i` (slices `xᵢ`, catalogue's `Σxᵢpᵢ`); `i` alone is the imaginary unit from ch. B on. Averages `⟨x⟩`.
- Letters fixed in ch. A: `T` period (`T₀ = 2π√(L/g)` its small-amplitude value); `L` pendulum length; `θ` angle from the downward vertical (rad), `θ₀` amplitude; `s = Lθ` arc; `m` mass; `g` acceleration of gravity; `R` Earth's radius, `r` distance from Earth's centre, `h` height above the ground (`r = R + h`); `GM` always as a product; `W` work **done by the named force**; `U` potential energy (bridge once: ״שסימנתם E_p בבגרות״), `E_k` kinetic (as the Bagrut; analytical mechanics will switch to `T`), `E` total; `λ` linear density, kg/m (redefined where it later means a decay constant or an eigenvalue); `ρ` density; `cₙ = f⁽ⁿ⁾(a)/n!` Taylor coefficients, `P_N(x)` the Taylor polynomial of order `N` (pressure gets no symbol in that lesson), `a` the expansion point, `n` an order or an exponent, `N` a count (slices; highest order kept in a simulation).
- The letter `d` is never a variable in a lesson that uses differentials: a distance is `Δx`, `D` (horizon) or `ℓ` (length of a rod; `L` is the pendulum).
- `T` is never a temperature in ch. A: a temperature change is written in words (״התחממות של 10 °C״). `f` is a generic function; frequency is `f` only where no function `f` is in play (decide per lesson from ch. C).

## 6. Constants and data (use exactly these)
| Quantity | Value |
|---|---|
| `g` | 9.8 m/s² (Moon 1.62, Mars 3.71, Jupiter 24.8 — the Bagrut simulation's values) |
| `R` Earth's radius · `GM` · `G` · `M_E` | 6.37×10⁶ m · 3.98×10¹⁴ m³/s² · 6.67×10⁻¹¹ N·m²/kg² · 5.97×10²⁴ kg (the Bagrut gravitation chapter's) |
| `GM/R` · escape speed | 6.25×10⁷ J/kg · 11.2 km/s |
| ISS · geostationary · Moon orbit radius | 6.77×10⁶ m (h = 400 km; T = 5548 s = 92.5 min; v = 7667 m/s) · 4.22×10⁷ m (h ≈ 35,800 km) · 3.84×10⁸ m |
| `c` · day | 3.00×10⁸ m/s · 86,400 s |
| air: `ρ₀`, scale height `H` · water `ρ` | 1.2 kg/m³, 8.4 km (isothermal model `ρ = ρ₀e^(−h/H)`) · 1000 kg/m³ |
| linear expansion: brass · steel | 19×10⁻⁶ per °C · 12×10⁻⁶ per °C |
| 1 kiloton TNT | 4.184×10¹² J |
Consistency rule: orbit-scale work and energy from `GM` and `R` (not from `g·R`); near-surface results from `g = 9.8`.

## 7. Hebrew terms (glossary pair; * = to add to `i18n/en/glossary.md` before translation)
| Hebrew | English | Note |
|---|---|---|
| ניתוח ממדים · טור טיילור · קירוב ליניארי | dimensional analysis · Taylor series · linear approximation | in the glossary |
| ממד · חסר ממדים · מספר טהור * | dimension · dimensionless · pure number | ״יחידה״ = unit, never for dimension |
| סדר גודל * | order of magnitude | |
| נגזרת · קצב שינוי · שיפוע · משיק | derivative · rate of change · slope · tangent | |
| דיפרנציאל * · שינוי יחסי * | differential · relative (fractional) change | |
| פרוסה · תרומה · סכום · אינטגרל (מסוים) | slice · contribution · sum · (definite) integral | the recipe: ״פורסים, מחשבים, מסכמים״ |
| צפיפות אורכית * | linear density | not ״קווית״ |
| פולינום טיילור * · סדר (קירוב מסדר n) * · מקדם · נקודת הפיתוח * | Taylor polynomial · order (nth-order approximation) · coefficient · expansion point | |
| פרמטר קטן * · האיבר המוביל * · תיקון מסדר שני * | small parameter · leading term · second-order correction | |
| הקירוב הבינומי * · קירוב הזוויות הקטנות * | binomial approximation · small-angle approximation | |
| בור פוטנציאל * · שיווי משקל יציב / לא יציב | potential well · stable / unstable equilibrium | |
| פונקציה קדומה * · כלל השרשרת * · עצרת * | antiderivative · chain rule · factorial | B-104 (P4-17) |
| תג (על משתנה / על פונקציה) * · משתנה הסיכום * | prime · dummy (integration) variable | lesson 3: a prime on a variable is another value of it |
| הערכה ביתר / בחסר * · קנה מידה (של זמן) * · גובה אופייני * | overestimate / underestimate · (time) scale · scale height | ״הגובה האופייני של האטמוספרה״ = H |
| אינטרפולציה * · מספר מדומה * · קירוב מבוקר * | interpolation · imaginary number · controlled approximation | |
| החודש הכוכבי * · מטוטלת ״סבכה״ * | sidereal month · gridiron pendulum | |
| מופע * | phase (of an oscillation) | B-32: ״המופע של התנודה״ (״האיבר המוביל״, B-67, is in the row above) |
| אזור ה־1% * | 1% zone | the sim's measured band (L4); the general zone is ״האזור שבו אפשר לסמוך על הפולינום״ (chair, B-59/B-94); ״אזור האמון״ is retired |
| סטייה מהישר * | deviation from the straight line | the lens's measure (L2), as a fraction of the window's height |
| שגיאת התחזית * · פער * · שגיאה יחסית * | prediction error · gap · relative error | L2's step card (chair, B-39): its title, then its two rows — the absolute gap (with its unit) and the percentage |
| מוט קל | light rod | L1's pendulum (B-26) |
| זמן מחזור · משרעת · כוח מחזיר · משקולת · תאוצת הכובד | period · amplitude · restoring force · bob · acceleration of gravity | as the Bagrut pendulum lesson |
Voice: second person plural, plural imperatives (״הגדילו״, ״שימו לב״), ״…״ quotation marks, maqaf before a Latin symbol (״ב־x״), ״פיזיקאים ופיזיקאיות״ where it reads naturally.

## 8. Running examples (named, with fixed numbers; later chapters build on them)
1. **המטוטלת** — `L = 1.00 m`, `g = 9.8 m/s²`: `√(L/g) = 0.319 s`, `T₀ = 2.007 s`; ״מטוטלת שניות״ `L = 0.993 m`; exact law `θ̈ = −(g/L) sin θ`, `T ≈ T₀(1 + θ₀²/16)`; well `U = mgL(1 − cos θ) ≈ ½mgLθ²`. Ch. A every lesson; ch. B (phasor of the small oscillation); ch. C (Euler's method on `θ̈ = −(g/L) sin θ`, harmonic, damped, driven); ch. D (the energy landscape); analytical mechanics.
2. **הסולם אל המסלול** — Earth's gravity from the ground up: `g(r) = GM/r²`, `W = GMm(1/R − 1/r)`; ISS and geostationary numbers of §6. Ch. A (derivative, integral, first-order terms); ch. D (potential, gradient, path independence); ch. E (flux of the field, Gauss).
3. **עמוד האוויר** — isothermal atmosphere `ρ(h) = ρ₀e^(−h/H)`: mass over 1 m² = `ρ₀H ≈ 10⁴ kg`, pressure ≈ 10⁵ Pa. Ch. A (integral, series); ch. C (the exponential law as a differential equation); ch. F (a density that integrates to 1).
4. **הכדור הקופץ** — dropped from 1.25 m, restitution 0.8: a graph with corners (no derivative at a bounce). Ch. A; ch. C (stepping through an event).
5. **השעון הנע** — `γ = 1/√(1 − v²/c²) ≈ 1 + v²/2c²` (airliner 250 m/s; GPS satellite 3.87 km/s): quoted, with a pointer to the special-relativity course. Ch. A lesson 5.
6. **מסה על קפיץ** — `U = ½kx²`, `T = 2π√(m/k)`: what every potential well becomes near its bottom. Ch. A lesson 4; ch. B–C.

---

## 9. Complex numbers (fixed by ch. B, `mm-complex-numbers`)

Added by chapter B (its blueprint §8, as amended by the chair's ruling 1). It adds; §1–§8 stand unchanged.
Lines that chapter B would have put into §6 (constants) and §8 (running examples) are here, as §9.10 and §9.11.

### 9.1 The imaginary unit
- `i`, italic (KaTeX default; plain `i`), with `i² = −1`. **Never `j`.** Electrical engineers write `j` because
  their `i` is a current; the course says so once (L1 enrich) and uses `i` everywhere, also in AC circuits.
- From ch. B on, in any lesson where `i` appears, `i` is nothing else: an index is `n`, `k` or `m`; a current is
  `I` or `I(t)` (in a lesson where `I` is an intensity, as L4, a current is named in words). The subscript `ᵢ`
  stays allowed in lessons with no complex numbers (ch. F's `Σxᵢpᵢ`).
- `√−121 = 11i` is written in L1's hook and the paragraph after it, and `√−4·√−9` in L1's quiz 6; nowhere else
  is a square root of a negative number written (`√a·√b = √(ab)` fails: L1 quiz 6).

### 9.2 Parts, length, direction
- `z = x + iy`, `x, y` real. Generic complex numbers `z, w`; complex amplitudes carry a tilde (§9.5): `Ã`,
  `Ã₁`, `Ã₂`, `B̃`, `θ̃₀`; complex voltages `Ṽ`, `Ṽ_R`, `Ṽ_C`, `Ṽ₁`…
- Real and imaginary parts: KaTeX `\operatorname{Re} z`, `\operatorname{Im} z` (upright), plain `Re z`, `Im z`;
  with brackets for an expression, `Re[Ã e^(iωt)]`. Never `ℜ`, `ℑ`. `Im z` is a real number: `Im(3 − 4i) = −4`.
- Length `|z|` (״הערך המוחלט של z״, also ״האורך״; ״מודולוס״ is not used). In the polar form `r = |z|` may be
  used where the lesson writes `r(cos φ + i sin φ)` (L2 only).
- Direction `arg z` (KaTeX `\arg z`), the angle from the positive real axis, counterclockwise positive, in the
  principal range **`−180° < arg z ≤ 180°`** (radians `(−π, π]`). Found with the quadrant in mind (the
  calculator's `atan2`), never as a bare `arctan(y/x)`. `arg 0` is undefined. The range `0°–360°` of some books
  is acknowledged once (L1) and not used.
- Letter for the argument of a given number: `φ` (`z = |z|e^(iφ)`), matching ch. D's azimuth `φ`. `θ` is a
  generic real angle in `e^(iθ)` (L3); in a lesson with the pendulum `θ` stays the pendulum's angle and its
  complex amplitude is `θ̃₀` (L4's example), with `θ₀ = |θ̃₀|` ch. A's amplitude.

### 9.3 The conjugate: `z*`
- **`z* = x − iy`**, KaTeX `z^*`, plain `z*`. Not `z̄`. Reasons: (1) quantum mechanics writes `ψ*`,
  `|ψ|² = ψ*ψ` and `⟨φ|ψ⟩ = ∫φ*ψ dx`; the course that needs the conjugate most should find it already familiar;
  (2) an overbar cannot be typed in a quiz option or a guided-problem string and is unreliable on the canvas and
  in the offline fallback; (3) `\bar{}` is kept free for averages where a course wants it (`⟨x⟩` remains the
  course's own average). Said once in L1, phrased as ״אם פגשתם בתיכון את הסימון z̄, זה אותו צמוד״ (ruling 9).
- `zz* = |z|²` is the course's standard way to get a real number out of a complex one.

### 9.4 Polar and exponential forms
- L1: components only (`x = |z| cos φ`, `y = |z| sin φ`). L2: `r(cos φ + i sin φ)` for one number, and `r(cos α + i sin α)`, `s(cos β + i sin β)` where two numbers are multiplied (two arguments need two letters); `cis` is named once, as
  ״אם פגשתם…״, and not used. From L3 on: **`|z| e^(iφ)`** only.
- Exponentials: KaTeX `e^{i\theta}`; plain strings as the catalogue, `e^(iθ)`, `e^(−iωt)`; formula sheet
  `e<sup>iθ</sup>`. Never `exp(iθ)` in learner text.
- **The engine raises the caret** (ch. B's M-8 (a)): "Authors type the caret as NOTATION §9.4 says (`e^(iθ)`),
  and `_supifyDom` raises it on the page." A plain string writes the power no other way.
- Rotation sense: `e^(+iωt)` counterclockwise, `e^(−iωt)` clockwise.

### 9.5 Phasors and the sign convention (chair's ruling 1)
- **This course:** `x(t) = Re[Ã e^(iωt)] = A cos(ωt + φ)`, with `Ã = A e^(iφ)` the complex amplitude
  (״המשרעת המרוכבת״, also ״פאזור״), `A = |Ã|` the real, positive amplitude of the Bagrut and of ch. C
  (״המשרעת״), `φ` the initial phase (״המופע ההתחלתי״; the Bagrut course's ״פאזה ראשונית״ and ״הפרש פאזה״,
  bridged once in L4), in rad. Positive `φ` = ahead (״מקדים במופע״). `d/dt ↔ ×iω`: velocity phasor `iωÃ`, acceleration `−ω²Ã`.
- **The tilde marks the complex stand-in of a real quantity** (Griffiths' convention, kept for the
  electrodynamics course): `Ã`, `Ã₁`, `Ã₂` (one source each), `B̃`, `Ṽ` (a complex voltage; `V = |Ṽ|`, an rms
  length unless said), `θ̃₀`. A letter without a tilde is real. Ch. C's sub `x = A cos(ωt + φ)` stays as it is.
- **Typing it.** Inside `M()` the tilde is the combining mark U+0303 after the letter: `M('A\u0303')`,
  `M('V\u0303_R')`, `M('θ\u0303_0')` — KaTeX reads it as `\tilde{…}` without a strict-mode warning, and the
  offline fallback (which has no `\tilde`, and would print the word "tilde") prints `Ã`. As with ch. A's
  `x\u0308` (§1), `\tilde` itself is not typed. The precomposed `Ã` (U+00C3) and `Ṽ` (U+1E7C) are for plain
  text only (formula sheet, fBox parameter descriptions); KaTeX warns on them in maths. Since E-2 (ch. B's
  B-02) the master's math-run class `_MR_C` contains them (the marked Latin letters, U+00C0–U+024F without `×`
  and `÷`, and U+1E00–U+1EFF), so a precomposed `Ã` or `Ṽ` stays inside its run in a plain string.
- Wave with path: `Re[Ã e^(i(ωt − kr))]`. A path difference `Δr = r₂ − r₁` (the Bagrut's `Δd`) makes the
  farther wave **lag**: `Δφ = φ₂ − φ₁ = −2πΔr/λ` (the blueprint's `+2πΔr/λ` had the sign of a lead; the
  lessons say ״הגל השני מפגר ב־2πΔr/λ״, and the formula sheet prints the minus). `k` is not introduced to the
  learner in ch. B. The interference results use `|cos(Δφ/2)|` and do not depend on the sign.
- **Relation to `e^(−iωt)`** (quantum mechanics, much of optics): `Re[Ã e^(iωt)] = Re[Ã* e^(−iωt)]`. Switching
  conventions = conjugating every complex amplitude, i.e. `i → −i` in every derived formula (an impedance
  `iωL` becomes `−iωL`). In quantum mechanics a stationary state is `ψ ∝ e^(−iEt/ħ)` (clockwise), a travelling
  wave `e^(i(kx − ωt))`, and **no real part is taken**: the complex function is the state; the sign is fixed by
  `iħ ∂ψ/∂t = Hψ`. Ch. H's `F(ω) = ∫f(t) e^(−iωt) dt` is consistent with this course's phasors (it extracts the
  coefficient of `e^(+iωt)`).
- **Bridging sentence for the QM course** (`qm-stationary-states`; ruling 14): ״בכלים מתמטיים כתבנו
  Re[Ã e^(iωt)]; כאן כותבים e^(−iEt/ħ), ואין לוקחים חלק ממשי: הפונקציה המרוכבת היא המצב.״

### 9.6 Degrees and radians
- §3's rule holds with one sharpening: **every exponent is in radians** — `e^(iπ/2)`, never `e^(i90°)`; the
  readouts and descriptions give angles in degrees (`arg z = 126.87°`), and a sentence may pair them
  (״π/2, כלומר 90°״). Guided-problem answers for an angle are in degrees unless the step says rad.

### 9.7 Letters fixed in ch. B
`z, w` complex numbers; `x, y` their parts (in L4 `x(t)` is a displacement and `y` the microphone's position;
there the plane's axes are labelled Re and Im); `Ã`, `B̃` complex amplitudes and `A = |Ã|`; `θ̃₀` the pendulum's
complex amplitude; `Ṽ` complex voltage (rms length unless said); `φ` argument or phase; `Δφ = φ₂ − φ₁` phase
difference; `θ` generic angle in `e^(iθ)`; `ω` angular frequency (rad/s); `f` frequency (Hz) in L4 only (no
function `f` there); `T` period; `λ` wavelength (L4; ch. A's linear density is not in ch. B); `Δr` path
difference (never `Δd`, by §5's rule on `d`); `τ` a time delay; `ε` a small phase error (rad; `δ` stays reserved,
§1); `I` intensity (the Bagrut's), in L4 only, never a current in the same lesson (the current there is the word
״הזרם״); `R` radius of a circle in L3 (minute hand, wheel), a resistance in L4; `C` a capacitance in L4; `v` the
bicycle's speed (L3); `N` the number of steps of L3's walk (written so that no digit touches it: `½(θ/N)²`, not
`θ²/2N²`, which the unit check reads as "2 N").

### 9.8 Complex numbers inside Hebrew
- KaTeX: the **whole** complex number, or the whole expression, is one `M('…')` island: `M('-3+4i')`, never
  ״−3 + ״`M('4i')`. Inside KaTeX the minus is typed `-` and set as a minus.
- Plain strings (quiz, problem, sim chips): the minus is U+2212 `−`; spaces around `+` and `−` inside the
  number (`3 − 4i`); a complex number, a signed number or an exponent expression after a Hebrew word is one
  isolate (`\u2066…\u2069` on the canvas, as ch. A's B-92), with punctuation after the isolate rephrased away
  where it would stick (ch. A's P4-R2-01). After a maqaf: ״ב־−53.1°״, the signed value inside the isolate.
- Quiz options are plain strings (E-1 isolates a lone signed token). The four options of a question share one
  typeface: all plain, or all `M()` when one of them needs KaTeX.
- The conjugate's asterisk stays inside the island or isolate with its letter (`z*`, `Ã*`).
- How it reads (for the screen-reader text and for the authors' ear): `3 − 4i` ״שלוש פחות ארבע i״; `e^(iθ)`
  ״e בחזקת iθ״; `z*` ״z צמוד״ (״הצמוד של z״); `|z|` ״הערך המוחלט של z״; `Re z` ״החלק הממשי של z״; `Ã` ״A
  טילדה״ (״המשרעת המרוכבת״).
- A complex number is never split across a line break in a hand-written chip; long expressions go to their own
  line.
- **The engine keeps a complex number on one line** (ch. B's M-4 (a)): "`tex()` braces a written-out complex
  number, and `fixInlineMath` keeps one whole inside a long run. Authors write complex numbers as they are." No
  `{…}` by hand.
- The offline fallback has no `\tilde`, `\mapsto`, `\longleftrightarrow`, `\big`, `\hbar`, `\sqrt[n]` or
  `pmatrix`: ch. B uses the combining tilde, `\to`, `\leftrightarrow`, plain brackets, words, `(…)^{1/3}` and a
  matrix in words instead.

### 9.9 Hebrew terms (glossary pairs; * = to add to `i18n/en/glossary.md` before translation)
| Hebrew | English | Note |
|---|---|---|
| מספר מרוכב · היחידה המדומה * | complex number · imaginary unit | ״מספר מדומה״ (in §7) = a real multiple of `i` |
| החלק הממשי * · החלק המדומה * | real part · imaginary part | the imaginary part is a real number |
| המישור המרוכב * (מישור גאוס) · הציר הממשי * · הציר המדומה * | complex plane (Argand plane) · real axis · imaginary axis | ״מישור גאוס״ once, as an alias |
| ערך מוחלט · ארגומנט | modulus (absolute value) · argument | ״אורך״ acceptable in prose |
| הצמוד · תמונת ראי * | complex conjugate · mirror image | ״הצמוד של z״ |
| הצגה קרטזית * · הצגה קוטבית * | Cartesian form · polar form | `r cis θ` named once, as ״אם פגשתם…״ |
| סיבוב · מתיחה * | rotation · stretch (scaling) | ״כפל הוא סיבוב ומתיחה״ |
| נוסחת אוילר * · נוסחת דה־מואבר * | Euler's formula · De Moivre's formula | not ״זהות אוילר״ except for `e^(iπ) + 1 = 0` |
| שורש יחידה * | root of unity | L2 enrich |
| פאזור · משרעת מרוכבת * | phasor · complex amplitude | `Ã` |
| מופע התחלתי * · הפרש מופע * · מקדים / מפגר במופע * | initial phase · phase difference · leads / lags in phase | §7's ״מופע״; ״פאזה ראשונית״ and ״הפרש פאזה״ (Bagrut course) named once, in L4's bridge |
| היטל * · צל | projection · shadow | ״התנודה היא היטל של סיבוב״; ״צל״ in prose |
| התאבכות בונה / הורסת · איבר ההתאבכות * · עוצמה * | constructive / destructive interference · interference term · intensity | as the Bagrut |
| זרם חילופין · ערך אפקטיבי · תלת־פאזי * · ״פאזה״ (של רשת החשמל) * · חוט האפס * | alternating current · rms value · three-phase · phase (line) · neutral wire | ״פאזה״ only for a line of the grid |
| מקדם ההספק * | power factor | L1 problem only |
| אוזניות מבטלות רעש * · ״אנטי־רעש״ * · שגיאת המופע * | noise-cancelling headphones · anti-noise · phase error | L4 problem |
| הליכה (בצעדים) * · החטאה * | (stepwise) walk · miss | the walk: L3 sim; ״החטאה״ (the sims of L1–L3) is a distance to the target, never ״שגיאה״ |

### 9.10 Constants of ch. B (to read with §6)
- Mains: 230 V rms, 325.3 V peak (`230√2`), 50 Hz, `ω = 2π·50 = 314 rad/s`; three phases 120° apart; between two
  of them `230√3 = 398.4 V` (״400 V״), peak 563.4 V. Consistent with the Bagrut's `mag-generator` (ruling 16).
- Sound in air: 340 m/s (L4 sim: 680 Hz, `λ = 0.500 m`, `T = 1.4706 ms`).
- `g = 9.8 m/s²` as §6 (L2 example, L4 example).
- `e = 2.71828`, `π = 3.14159`, `ln 2 = 0.6931`, `e² = 7.389`, `e^(−π/2) = 0.2079`.

### 9.11 Running examples added by ch. B (to read with §8)
7. **רשת החשמל** — 230 V rms, 50 Hz, three phases 120° apart, 400 V between them, sum zero in a balanced load.
   Ch. B (L1 problem: two voltmeters, 138 V and 184 V on 230 V; L3: the 325 V arrow; L4: the 400 V example and
   quiz 4); ch. C (resonance in a circuit, if C uses one); electrodynamics (impedance).
8. **שני רמקולים** — 680 Hz, `λ = 0.500 m`, 1.00 m apart, a microphone line 2.00 m in front; each speaker's
   amplitude taken as independent of distance (stated in the sim). Ch. B L4; ch. H (two frequencies, beats), if
   wanted.
- And to §8's item 1 (המטוטלת), for ch. B: the small oscillation as a phasor, `θ̃₀ = 0.10 e^(iπ/6) rad`,
  `ω = √(g/L) = 3.1305 rad/s`, `T = 2.007 s` (L4 example: `θ(0) = 0.0866 rad`, `θ̇(0) = −0.1565 rad/s`,
  `θ̈(0) = −0.849 rad/s²`, first pass through 0 at `t = 0.335 s = T/6`).

## 10. Chapter C: differential equations (binding from `mm-exponential-decay` on)

### 10.1 The equations and their standard forms
- Decay: `dN/dt = −λN`; growth with `+λ`. Solution `N₀e^(−λt) = N₀e^(−t/τ)`.
- Harmonic oscillator: `ẍ = −ω²x` (lesson 3), written `ẍ + ω₀²x = 0` from lesson 4 on.
- Damped: `ẍ + 2γẋ + ω₀²x = 0`. The factor 2 belongs to the definition of `γ`: `γ = b/2m`.
- Driven: `ẍ + 2γẋ + ω₀²x = (F₀/m) cos ωt`. The force is a cosine with zero initial phase; every phase
  in lesson 5 is measured from it.
- The trial solution is always written `e^(rt)`; `r` is "the root" (״שורש המשוואה האופיינית״), real or
  complex, unit 1/s. The dot is the time derivative (§1); `dN/dt` is written out for quantities that are
  not positions.

### 10.2 Letters fixed in ch. C
| Letter | Meaning | Unit | Note |
|---|---|---|---|
| `λ` | decay (or growth) constant | 1/s | Redefines §5's linear density, as announced there. Never a wavelength in ch. C. |
| `τ` | time constant, `τ = 1/λ`; for a capacitor `τ = RC`; for a damped amplitude `1/γ` | s | Redefines §9.7's time delay. |
| `T½` | half-life, `τ ln 2`; for growth, the doubling time | s | Typeset `T_{1/2}`; in plain strings `T½`. |
| `N`, `N₀` | the decaying amount and its initial value | — | |
| `V`, `V₀`, `V∞` | capacitor voltage, its initial and final values | V | |
| `q`, `I` | charge on a capacitor, current | C, A | Lower-case `q`: `Q` is the quality factor. `I` is not an intensity in ch. C (§9.7). |
| `Δt` | time step of a numerical solution | s | `n` counts steps; `Nₙ`, `xₙ` are the values after `n` steps. |
| `x₀`, `v₀` | initial conditions | m, m/s | |
| `ω₀` | natural (undamped) angular frequency, `√(k/m)` | rad/s | Lesson 3 writes it `ω`. |
| `γ` | damping constant, `b/2m`: the amplitude goes as `e^(−γt)`, the energy as `e^(−2γt)` | 1/s | Not the Lorentz factor of ch. A, lesson 5 (special relativity is another course; the two never share a lesson). |
| `b` | damper's constant, force `−bẋ` | kg/s = N·s/m | In the door example, torque `−bθ̇`, N·m·s. |
| `ω₁` | angular frequency of the damped oscillation, `√(ω₀² − γ²)` | rad/s | `T₁ = 2π/ω₁`. No letter for `√(ω₀² − 2γ²)`: it is written out. |
| `Q` | quality factor, `ω₀/2γ` | — | Never a charge or a heat in ch. C. |
| `F₀`, `ω` | amplitude and angular frequency of the driving force | N, rad/s | From lesson 5 a bare `ω` is the driver's. |
| `Ã` | complex amplitude of the steady state, `(F₀/m)/D` | m | Tilde as in §9.5. |
| `D` | the denominator `ω₀² − ω² + 2iγω` | 1/s² | Upright capital; drawn as an arrow. |
| `u` | a small deviation from equilibrium, or a temperature excess | | `T` is never a temperature (§5). |
| `κ` | torsion constant (the door) | N·m/rad | One example only. |

### 10.3 The phase of a driven oscillator (with §9.5)
`x(t) = Re[Ã e^(iωt)] = A cos(ωt + φ)` with `A = |Ã|` and `φ = arg Ã = −arg D`. Since `Im D = 2γω > 0`,
`φ` lies in (−180°, 0]: the displacement lags the force. A lag is written as a negative `φ`
(`φ = −90°` at `ω = ω₀`) and spoken as a positive lag (״פיגור של 90°״, ״מפגר ברבע מחזור״). No second
letter is used for the lag; `δ` stays unused (§1). In free motion (lessons 3, 4) the phase comes from the
start: `Ã = x₀ − i v₀/ω` without damping (lesson 3), `Ã = x₀ − i(v₀ + γx₀)/ω₁` with it (lesson 4), found from the quadrant, never from a bare `tan⁻¹`; a mass moving outwards at
`t = 0` has `φ < 0`.

### 10.4 Which peak
"Resonance" names three different maxima, and every sentence says which: the displacement's amplitude is
largest at `ω = √(ω₀² − 2γ²)` (it exists only for `γ < ω₀/√2`); the velocity's amplitude and the mean
absorbed power `⟨P⟩ = mγω²A²` are largest exactly at `ω₀`; the acceleration's amplitude above it. The lag
is exactly 90° at `ω₀` for every damping. "Width" is the full width of the power curve at half its
maximum, `2γ = ω₀/Q`.

### 10.5 Statements with a fixed wording
- Critical damping is "the fastest return that does not cross equilibrium (for a release from rest)",
  never "the fastest decay".
- Euler's method on decay: "without a change of sign for `λΔt < 1`, stable for `λΔt < 2`"; on the
  undamped oscillator: "each step multiplies the energy by `1 + ω²Δt²`".
- The Tacoma Narrows bridge is flutter (״ריפרוף״), not resonance.
- The miss of a numerical solution is ״החטאה״ (§9.9), relative and signed, measured at a stated time.

### 10.6 Hebrew terms (glossary pairs; * = to add to `i18n/en/glossary.md` before translation)
| Hebrew | English |
|---|---|
| משוואה דיפרנציאלית* · פתרון (של משוואה)* · תנאי התחלה* | differential equation · solution · initial condition(s) |
| קבוע הדעיכה · זמן מחצית החיים · אקטיביות | decay constant · half-life · activity (in the glossary) |
| קבוע הזמן* · זמן ההכפלה* · דעיכה מעריכית* · גידול מעריכי* | time constant · doubling time · exponential decay · exponential growth |
| הפרדת משתנים · שיטת אוילר · פתרון נומרי | separation of variables · Euler's method · numerical solution (in the glossary) |
| צעד הזמן* · שיטה מסדר ראשון* · יציב / מתפוצץ* · נקודת האמצע* | time step · first-order method · stable / blows up · midpoint |
| ציר לוגריתמי* · זנב (של עקומה)* | logarithmic axis · tail |
| פתרון ניסיון* · המשוואה האופיינית* · שורש (של המשוואה האופיינית)* | trial solution · characteristic equation · root |
| מתנד הרמוני* · תדירות עצמית* · ליניארי / ליניאריות* | harmonic oscillator · natural frequency · linear / linearity |
| תנודות מרוסנות · מאולצות · תהודה · משרעת | damped · driven oscillations · resonance · amplitude (in the glossary) |
| קבוע הריסון* · מרסן* · ריסון חלש · קריטי · חזק* · מעטפת (של תנודה)* | damping constant · damper · weak (under-) · critical · strong (over-) damping · envelope |
| גורם האיכות* | quality factor |
| כוח מאלץ* · תדירות האילוץ* · המצב המתמיד* · מצב המעבר* | driving force · driving frequency · steady state · transient |
| רוחב התהודה* · נקודות חצי ההספק* · המתיחה הסטטית* | resonance width · half-power points · static displacement |
| פיגור (במופע)* · רצועה (של סטייה מותרת)* · חריגה (לצד השני)* | (phase) lag · (tolerance) band · overshoot |
| ריפרוף* · מחזיר דלת* · בולם זעזועים* · מתלה* | flutter · door closer · shock absorber · suspension |

### 10.7 Constants of ch. C (to read with §6 and §9.10)
`1/e = 0.3679`; `T½(C-14) = 5730 y`; `T½(I-131) = 8.02 d`; one year = 365.25 days; Avogadro's number
`6.022×10²³`; the atomic mass unit `1.6605×10⁻²⁷ kg`.

### 10.8 Running examples added by ch. C (to read with §8 and §9.11)
9. **The discharging capacitor:** `R = 20 kΩ`, `C = 100 µF`, `τ = 2.0 s`, `V₀ = 8.0 V`
   (`T½ = 1.386 s`, `V(τ) = 2.943 V`). Ch. C lessons 1, 2.
10. **The mass on a spring:** `m = 0.25 kg`, `k = 25 N/m`, `ω₀ = 10 rad/s`, `T = 0.628 s`; damped with
    `b = 0.50 kg/s` (`γ = 1.0 s⁻¹`, `Q = 5`, `ω₁ = 9.950 rad/s`); driven with `F₀ = 0.50 N`
    (`F₀/k = 2.0 cm`, 10.0 cm at `ω₀`). Ch. C lessons 2–5; to return in ch. D (two such masses coupled).
11. **Carbon-14** (`τ = 8267 y`, about 14 decays per minute per gram of living carbon) and **iodine-131**
    (`λ = 1.00×10⁻⁶ s⁻¹`). Ch. C lesson 1.
The pendulum of §9.11 returns in lessons 2 and 3 (its phasor `0.10e^(iπ/6)` recovered from
the initial angle `θ(0) = 0.0866 rad` and rate `θ̇(0) = −0.1565 rad/s`; `θ₀` stays the amplitude, §9.2).

## 11. Chapter D: vectors, fields and the gradient (binding from `mm-dot-cross-products` on)

### 11.1 Vectors and products
- Arrow over the letter, as in §5. `\vec A\cdot\vec B`, `\vec A\times\vec B`; the small step `d\vec r` (its arrow is on `r` only). A plain `A` is the length.
- In a plain string (quiz option, chip, model line) a vector has no arrow: `A·B`, `F·dr`, `∇f`; components in round brackets, `(3.0, −1.6)`.
  Where a plain string needs a length beside a vector, the length is written `|A|` or in words.
- Unit vectors `x̂, ŷ, ẑ, r̂, θ̂, φ̂, n̂` (KaTeX `\hat x` …), never `î, ĵ`; the Bagrut course's `î, ĵ` are the same `x̂, ŷ` (said once, lesson 1). `θ̂` is said in words
  where it first appears (lesson 4's `example`).
- `θ` in lesson 1 is the angle between two arrows drawn from one point, 0…180° (in the plane, signed, from the first to the second, counterclockwise positive).
  In `z₁*z₂ = AB e^(iθ)` it is always the signed one. From lesson 2 on `θ` is only the polar angle; the angle between a step and a gradient is `α`.
- Right-hand rule: the fingers turn from the first vector to the second by the short way, the thumb gives the product. The Bagrut's rule (thumb `v`, fingers `B`,
  palm `F`) is the same rule in another pose.
- Torque `τ = r×F`; here `τ` is a torque only (lesson 1), not §10's time constant.

### 11.2 Coordinates (physicists' convention)
- Plane: `r, φ` (`φ` from the x axis, counterclockwise). Cylindrical: `r, φ, z`, `r` the distance from the axis. Spherical: `r` from the origin, `θ` from the z axis (0…π), `φ`
  round it (0…2π). Many mathematics books exchange `θ` and `φ`: said once, lesson 2.
- Cells: `r dr dφ`; `r dr dφ dz`; `r² sin θ dr dθ dφ`; on a sphere `R² sin θ dθ dφ`. Built from the lengths of the sides, never from a determinant (the determinant comes in `mm-determinant`).
- The step: `d\vec r = dr r̂ + r dφ φ̂`; in spherical coordinates `+ r dθ θ̂ + r sin θ dφ φ̂`.
- `r` is not §10's root of a characteristic equation; the two never share a lesson.
- Latitude is `90° − θ`. Compass azimuths are not used; a direction on the ground is said in words, ״30° דרומה מהמזרח״.

### 11.3 Partial derivatives
- `∂f/∂x` in Leibniz form only; no `f_x`, no `∂_x`. Second: `∂²f/∂x²`, `∂²f/∂x∂y`.
- What is held is named in words at each first use, and written as an index where the choice is not obvious: `(∂P/∂T)_V`. In a thermodynamic state always.
- `df` is the change along the tangent plane; `Δf` the actual one (§1).
- Worst-case errors add in absolute value; root-sum-square belongs to ch. F.

### 11.4 Gradient and force
- `∇f` (״הגרדיאנט של f״; ∇ is ״נאבלה״). `∇` stands before a scalar only in this chapter; `∇·` and `∇×` belong to ch. E.
- `df/ds = |∇f| cos α`; `ds` the length of a step. `F = −∇U` for a force that has a potential energy; `E = −∇V` for charges at rest.
- Slope: in m/km for derivatives of the map; in percent for a road (200 m/km = 20 %), never both in one sentence without saying they are the same.
- Directions on a map: from east, counterclockwise positive, −180° < β ≤ 180°; in words, ״36.9° דרומה מהמזרח״.

### 11.5 Line integral
- `W = ∫F·dr`, the work done BY the field (§5). Limits are the points A and B: `W = U(A) − U(B)`. `∮` for a closed loop, counterclockwise unless said.
- "Conservative" is said of a field (of position). Friction is ״כוח שאינו משמר״ but not a field.
- The test `∂F_y/∂x = ∂F_x/∂y` is always quoted with its condition, ״באזור בלי חורים״. The word ״צירקולציה״ is not used before ch. E; the field `c(−y, x)` is ״שדה מסתחרר״.

### 11.6 Letters of ch. D
`A, B, C` arrows (lesson 1), `A, B` the two marked points of the hill (lessons 3, 4) and the end points of the road (lesson 5); `K, L` the two target directions of lesson 1's simulation; `h(x, y)` height of the landscape, m; `x, y` km on the map, m elsewhere; `P` is a pressure
(lesson 3, as in the thermodynamics course) and a power is a word; `T` a temperature in lesson 3 only (redefines §5 there); `R` the radius of a circle, sphere or
tube, and the gas constant in lesson 3's gas; `c` a coefficient of a field, N/m (lesson 5); `Q` a volume per second in lesson 2's artery; `p` a dipole moment in lesson 4's example; `k₁, k₂`
stiffnesses; `α` the angle between a step and the gradient (lesson 4), the half-angle of a cone or cap (lesson 2), a force field's coefficient, eV/m² (lesson 5's problem).

### 11.7 Running example added by ch. D
12. **The hill:** `h = 300 + 20x + 90x² − 20x⁴ + 40xy − 80y²` (m; km), `A = (1, 1)`: 350 m, `∇h = (160, −120) m/km`, 20 %. Summits 444 m at (1.59, 0.40) and 383 m at (−1.49, −0.37),
    pass 299 m at (−0.11, −0.03). Lessons 3, 4, 5; may return in ch. G (its matrix of second derivatives) and in analytical mechanics (small oscillations about an equilibrium).

## 12. Chapter E: flux, divergence and curl (binding from `mm-flux` on)

### 12.1 Surfaces and flux
- `d\vec A`: a cell as an arrow, normal to it, of length its area. On a closed surface it points OUT, always. On an open one the side is chosen and said.
- `Φ = ∫F·dA` (״שטף״, ״השטף דרך …״). `∮` with `dA` is a closed surface, `∮` with `dr` a closed loop: the element decides, no second circle and no double integral signs.
- ״יוצא״ plus, ״נכנס״ minus; ״השטף הכולל״ is leaving minus entering. For a field in which nothing moves the same words are used, after block 1.3 has said so.
- On the map of a layer of constant depth, the flux is through the walls, `length × depth`, and "per volume" is per cubic metre of the layer.

### 12.2 Divergence
- `∇·F` (״הדיברגנץ של F״; the symbol, not `div`). ״מקור״ positive, ״בור״ negative (never ״כיור״).
- Defined as net flux out per volume of a shrinking box; the three derivatives are derived from the faces.
- `∇·` of `r̂/r²` is 0 for r ≠ 0; the origin is ״נקודה שבה השדה אינו מוגדר״. No delta function before `mm-dirac-delta` (§15.2).
- `v = Hr`, `∇·v = 3H` (block 2.5b): `H` is the Hubble constant here, not §11's or a Hamiltonian.
- `∇²f = ∇·(∇f)` (״לפלסיאן״) only in lesson 2's `enrich` and on the sheet.
- Continuity: `∂ρ/∂t = −∇·(ρv)`; the electrodynamics course writes `J` for `ρv`.

### 12.3 Gauss's theorem
- Called ״משפט גאוס״ (the mathematics, any field). ״חוק גאוס״ is the physical law of the electric field. Never exchanged; in English "the divergence theorem (Gauss's theorem)" and "Gauss's law".
- Condition, always with a point source: the field is smooth everywhere inside.

### 12.4 Curl and Stokes
- ״צירקולציה״ = `∮F·dr`; for a force it is the work round the loop. Units of a velocity's: m²/s.
- `∇×F` (״הרוטור של F״; the symbol, not `curl` or `rot`). In the plane, `(∇×F)_z = ∂F_y/∂x − ∂F_x/∂y`, positive counterclockwise; the other components by `x → y → z → x`, as in §11.1. No determinant.
- Loop and normal: right hand, fingers along the loop, thumb along `dA`. Counterclockwise on a map goes with a normal towards the reader.
- A small wheel turns at half the curl. ״מסתחרר״ describes a field with curl; a flow that goes round an axis is ״מקיף״ (it may have none).
- `∇×B = μ₀J` is always said with its condition, a steady current (or one that changes slowly); a changing electric field makes a curl of `B` too.
- ״נגד הניצב״ / ״עם הניצב״: the sense in which a field crosses a cell of an open surface; not ״לאחור״.
- ״רוטור״ is never the rotor of a motor in this course.
- `∇·(∇×F) = 0` and `∇×(∇f) = 0`: ״באזור שבו השדה חלק״.

### 12.5 Letters of ch. E
`Φ` flux; `S` light power per area, W/m² (an arrow when it matters), as in the electrodynamics course; `P` power in lesson 1 (a pressure in §11.6; here only in lesson 3's `enrich`); `V` volume (never a potential); `R` radius of a ball; `r̂` from the origin;
`k` the strength of a point source (and the heat conductivity in lesson 2's `enrich`;  `ρ` density; `Ω` angular velocity of a flow (`ω` of a body: the carousel); `a` the ring's radius, `h` the bag's height (lesson 5), `h` the cone's height (3.6) and depth (Archimedes); `c` as in §11.6; `α = 60 eV/m²` as in §11.6; `λ` latitude, once (L4 `enrich`), because `φ` is the azimuth.

### 12.6 Running examples added by ch. E
13. **The pool:** three discs in the floor, +50, −35, +25 L/s (table in §0 of the blueprint); lessons 2 and 3.
14. **The lamp:** 60 W to all sides; lesson 1, recalled in lesson 3.

## 13. Chapter F: probability and distributions (binding from `mm-mean-variance` on)

### 13.1 Averages
- `⟨x⟩` mean, always with angle brackets, KaTeX `\langle x\rangle`; `μ` only inside the Gaussian and beside it, equal to `⟨x⟩`. No bar over a letter.
- `σ²` variance (״שונות״), `σ` standard deviation (״סטיית תקן״). In running text ״הפיזור״, ״רוחב הפיזור״ mean one `σ`. A subscript names the quantity: `σ_x`. For readings at hand `σ` divides by `n`.
- `a ± b` for a measured value means one `σ` from this chapter on; chapter D's `±` was a worst case, and every sentence that adds errors says which.
- ״בלתי תלויים״ (independent) is a condition, said each time variances are added, and in every row of the sheet that rests on it. Its opposite here is ״אותו מקור״. No correlation coefficient in this chapter.

### 13.2 Probability and density
- `P(…)` with parentheses: a probability, a pure number (`P(k)`, `P(a ≤ x ≤ b)`). `p_i`: the probability of one of several results. `p(x)`: a density, with units one over those of `x`. A bare `p` in the binomial is the probability of success; it never shares a formula with `p(x)`.
- ״נרמול״, ״מנורמלת״: total area 1. Probabilities in words are percents, or ״1 ל־740״.
- ״באקראי״ and ״מקרי״ always say what is uniform: "a random instant" is uniform in time.
- An integral without limits over a density runs over all its values.

### 13.3 Walks, counts, sums
- `N` steps or trials, `a` the length of a step, `s_i` a step, `k` successes; `n` the number of readings averaged or of terms added. `N!` as in chapter A.
- "Typical distance" (״מרחק אופייני״) is `σ = a√N`, never the mean displacement (0) and never the mean of `|x|`.
- `Na²` has two conditions: independent steps, each of mean zero. With unequal steps the squares themselves are added.
- A count of `n` rare independent events scatters by `√n`.
- ״משפט הגבול המרכזי״ is quoted with its three conditions: independent, none rules the sum, finite `σ`. ״הפעמון״ is the Gaussian; ״התפלגות גאוס״ in titles and formula boxes; not ״נורמלית״ (told once in the glossary).
- The three shares are printed as 68.3 %, 95.4 % and 99.73 % (99.7 % on the sheet), so that the tails computed from them come out right. Tails: ״מעל 2σ״ is one-sided; ״מחוץ ל־2σ״ two-sided. `nσ` of an excess is one-sided.

### 13.4 Letters of ch. F
`P` probability (a power or a pressure in chapters D and E; the wind's power is a word); `p` as above (a dipole or a pressure elsewhere); `A` the pendulum's amplitude; `T` period; `τ` mean waiting time (chapter C's time constant, the same number); `R` radius of a table, of the Sun; `H` the scale height, in one quiz item; `C` a constant of normalisation; `I` a current (lesson 1), an integral (lesson 4's `enrich`); `s`, `u` waiting times in block 2.8; `v` speed. `λ` is not used in this chapter except once, for the rod's linear density (block 2.3): the lamp's wavelength and frequency are words.

### 13.5 Running examples added by ch. F
15. **The photographed pendulum:** `A = 10 cm`, `p(0) = 3.18` per metre, `σ = 7.07 cm`. Lessons 2, 4; to return in quantum theory beside |ψ|² of the oscillator.
16. **The cart on two floors:** 1.00 m and 1.00 m, step 5.0 cm; at 1.20 m/s 1.77 times as many photographs upstairs, at 2.40 only 1.10. Lesson 2; the classical picture of a well with a step.
17. **The scroll:** chapter C's 77 %, 2160 years; here with its error. Lesson 3.

### 13.6 Samples on the screen (every simulation that draws at random, in this chapter and after it)
- **No verdict reads a sample.** A mission is judged on what the learner has set, by an exact computation. No readout, chip or why prints a number taken from a sample; the word ״צפוי״ stands on the expected ones.
- **A verdict is taken on the number as it is printed**, with its decimals. The text of a mission, its chip and its verdict say the same band, and the list of passing settings in the brief is computed so.
- **A sample belongs to its settings.** When a control moves, the same random numbers are used again, and the columns follow the curve; only the button brings new ones. The generator is the prototype's own, seeded; the first sample of a visit is always the same.
- **A finished gesture is judged**, also when it is a tab, a switch or a button that sets something (`S.touch(); S.up()`); a button that only draws a sample is not.
- **After the answer to a prediction** the brief says what plays, for how many seconds, and the end state, which stays until the first touch. A turn of the screen in the middle of it: the end state.
- **Reduced motion:** that end state at once. The moving bodies stand, five faint copies show the motion, the paths are drawn whole. Otherwise a body that moves stops while a finger is on a control.

## 14. Chapter G: linear algebra (binding from `mm-matrices` on)

### 14.1 How a matrix is written
- In KaTeX: `\begin{pmatrix}a&b\\c&d\end{pmatrix}`, round brackets, on a line of its own in a theory; inside a line only in a quiz option, a problem's text or an `enrich`. The general 2×2 matrix is always `(a, b; c, d)`, rows first. A capital italic letter names it, with no arrow and no hat.
- In a plain string (chip, hint) by its columns: `x̂ → (2.0, −1.0)`, `ŷ → (−1.0, 2.0)`; in a model line each column is a `kit.m` of its own, for a dot inside one piece reads as a product and a long piece breaks only after `=`, `≈` or `×`. On the formula sheet only, by rows with a semicolon: `(a, b; c, d)`. In drawings by the kit's part, its columns in the colours of the two arrows they are: `EXACT` for x̂, `APPROX` for ŷ, never red. The letters x̂, ŷ stand at the tips, and no text names an arrow by its colour.
- A column is said ״לאן נשלח x̂״; ״את העמודות קוראים, בשורות מחשבים״. Rows have a meaning of their own only where the text gives one (the two beacons, the transpose).
- `A\vec v`, `BA`: no dot, no cross. **`BA` is first `A`, then `B`**, and the words ״קודם״, ״אחר כך״ stand beside every product. A row of cards has the first one on the right, in both editions. Light in a drawing runs from left to right; no product is written under it.

### 14.2 Signs and names
- `\det A`, plain `det A`; no bars. `A^{-1}`, plain `A⁻¹`, ״ההפוכה״. `A^{\mathsf T}`, plain `Aᵀ`, ״המשוחלפת״. `I` the unit matrix (״מטריצת היחידה״); it never shares a formula with a current or an intensity, and a lesson that has both says so in words. No letter for the zero matrix.
- `R(φ)` a rotation, counterclockwise positive; `R` any matrix whose columns are an orthonormal basis. `P` a projection on a line: `P = ê êᵀ` is not written, only `P\vec v=(\hat e\cdot\vec v)\hat e`. `K` a matrix of spring constants, displacement to force (sign apart); lesson 1's `A` is its inverse, cm/N.
- Orthonormal basis: `\hat e_1, \hat e_2, \hat e_3`, plain `ê₁`. The components on it `c_1, c_2`, or `s_1, s_2` (m) when they move in time. ״צל״ is the picture, ״היטל״ and ״הטלה״ the terms: ״היטל״ the result, ״הטלה״ the operation. ״מכפלה פנימית״ is another name of the dot product, said once.
- Own direction: ״כיוון עצמי״ the line, ״וקטור עצמי״ `\vec v` an arrow on it (never 0), ״ערך עצמי״ `λ` the factor, which may be negative. `λ₁` is the larger. **From this chapter on `λ` is an eigenvalue**; a wavelength, a decay constant or a linear density in the same lesson is named in words.
- ״סימטרית״: `Aᵀ = A`. ״לכסון״: turning the axes to the own directions; ״הצירים הראשיים״ are those axes.
- Always with its condition: a component is a shadow, `R⁻¹ = Rᵀ` (orthonormal); `A⁻¹` (det ≠ 0); perpendicular own directions (symmetric; for equal values, may be chosen); "the largest value wins" (from almost every start).

### 14.3 Letters of ch. G
`x, y` also the unknowns of two equations (2.5), with right sides `p, q`; `θ` the small angle of a ray (L1), the angle at a polariser (L3); `d` a distance along the axis of a lens, and the lower right entry of a matrix, never together; `f` a focal length; `u₁, u₂` temperature excesses (L4), `û₁, û₂` directions from the beacons (L2); `n` counts generations and hours; `g` the coupling of the two fuel elements, 0 to 1 (code only; ״הצימוד״ on the screen, in percent); `τ` a shear stress (L5), not a torque nor a time; `U` energy; `T` never a transpose in a plain string (the raised `ᵀ`); `c` the strength of the wind's part (L5 `enrich`), the speed of light (L4 `enrich`).

### 14.4 Running examples added by ch. G
18. **The puck on two slanting springs:** `A = (2, −1; −1, 2)` cm/N, det 3, own directions (1, 1) with 1 and (1, −1) with 3. Lessons 1, 2, 5; to return in analytical mechanics (small oscillations).
19. **Two fuel elements in a store:** side by side `(0.8, 0.6; 0.2, 0.9)`; 1.2 along (3, 2), 0.5 along (2, −1). With a coupling `g` the two entries off the diagonal are multiplied by it. Always as a question of safety, with no material, mass, size or distance. Lesson 4; to return in statistical mechanics if a chain of states is needed.
20. **A row of polarisers:** projections one after another; cos² of every step. Lesson 3; to return in quantum theory (״שלושה מגנטים בזה אחר זה״).

### 14.5 What a simulation of this chapter may show
- **Until the prediction is answered a screen shows only what its question needs.** The other cards, sliders, buttons and readouts of that tab appear when the reveal has ended. The second tab is free from the start; leaving for it does not answer the question.
- An own direction is not drawn, and its angle not printed, before the learner has found it or the reveal has shown it.
- What a card, a filter or a screw does is played in the order of the action; the product is written beside it in the order of the formula.
- A number on the screen follows from the numbers printed beside it: where a quotient is printed (the area from the determinant) it is computed from the printed divisor.
- A verdict that rests on a ratio of whole numbers has as many decimals as the eye can tell apart on the screen (three, for a trail of 40 swings).
- Where one mission leaves on the screen the numbers that answer the next, the next one gets another target (the ring of lesson 3).
- (From chapter F's panel.) A spoken label promises only keys that exist. The badge ״גררו״ stands only where something is dragged (`acadDragHint`). An expected number says ״צפוי״, on a chip and in speech too. No listener is left on the window (`acadHeld`). The picture that stays after an answer is the one the why speaks of. A red chip answers an act of the learner, never the opening of a tab.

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
