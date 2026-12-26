<!-- Kept as the authors use it. `$ACAD` is their staging folder (not in the repository); its lessons are the regions ACADEMY:CONTENT and ACADEMY:SIMS of the master. -->
# מכניקה אנליטית (`analytical-mechanics`, key `am`) — notation and conventions

Fixed by the professor before the first lesson, **for all seven chapters**; examined by P1, and closed by the chair's rulings K-1 to K-6; opened once more, by `ch1/chair-1.md`, for the sentence on ״סדר ראשון״ (§1), the local letters of chapter A (§4) and the conventions of the figures (§7). A later chapter that finds a collision reports it, and the chair decides. Refer to it as *am* §n. Everything in `$ACAD/mm/NOTATION.md` holds here too (relations, units, figures and tolerances, KaTeX, Hebrew around numbers, the rules for simulations, §14.5 and §15.6), **except what §0 names**. A chapter may add a letter in its own subsection; it may not change one of these.

## 0. Where this course departs from the first one, and why

| Letter | In *mm* | Here, in all seven chapters | Why, and how it is said to the learner |
|---|---|---|---|
| `T` | the period; the Bagrut's too | **kinetic energy, and nothing else** | `T − U`, `T + U` and `½Σ…` are written so in every book. Once, in A4: ״`T` היא האנרגיה הקינטית, `E_k` של הבגרות״ |
| the period | `T`, `T₀` | **`τ`**; `τ₀ = 2π/ω₀` for the small swing; mostly `2π/ω` written out | `T` is taken. Once, where it first comes (B or E): ״זמן המחזור, שסימנו ב־`T`, הוא כאן `τ`״ |
| `τ` | a delay, a time constant, a torque | the period only | A time constant is `1/γ`. A torque has no letter: `r×F` or `dℓ/dt`. A proper time is said in words |
| a travel time | – | **`t`**; as a functional `t[y]` | The catalogue had `T[y]`. A stopwatch reads `t` in every lesson of the Bagrut course |
| `L` | the pendulum's length | **the Lagrangian, and nothing else** | |
| the pendulum's length | `L` | **`R`**; `R₁, R₂` for the double one | It hangs on a light **rod**, never on a thread (a thread goes slack; `2√(gR)` is true on a rod only). The weight moves on a circle of radius `R`, like the bead on its hoop: ״מטוטלת היא חרוז על חישוק עומד״. The two Lagrangians are then one line. Once: ״אורך המוט, `L` של המטוטלת הקודמת, הוא כאן `R`״ |
| `R` | Earth's radius | the fixed distance of a body from a point or an axis: the pendulum's light rod, the hoop, the top's centre of mass from its tip | Earth's radius is `R_E` here. `\vec R` with an arrow is the centre of mass (D1 only) |
| angular momentum | – (`r×p` once) | **`ℓ`**, `\vec{ℓ}`, everywhere, also of a rigid body (the letter is typed: `\ell` prints "ell" offline) | `L` is taken. In quantum theory `L` returns, and there it is said |
| `p` | a momentum, a dipole, a density, a pressure | **a momentum**: `mv`, or `p_i = ∂L/∂q̇_i` | The conic has another parameter: |
| the conic | – | **`r = r₀/(1 + e cos φ)`**; `r₀ = ℓ²/(μα)`; **for an attraction only** (D1–D4) | `r₀` is the radius of the circle with the same `ℓ`: a thing the learner knows, in place of a "semi-latus rectum". `e` in D is the eccentricity only; no exponential appears there |
| `q` | charge | a generalized coordinate; its unit is said each time (m, rad) | In D5 the charges have no letter. `Z₁, Z₂` are the numbers of protons, and the strength is given as a number: `α = Z₁Z₂ · 1.44 MeV·fm` (helium on gold: 227.5 MeV·fm) |
| `δ` | kept for Dirac's delta | before a quantity, the change **to first order** when the way is changed: `δy`, `δS` | Dirac's delta always has its argument in brackets, `δ(t)`: the two cannot be confused. `d` is a step *along* the motion, `δ` a step *to a neighbour* at the same moment. That sentence is said where `δS` first comes (A4) |
| `S` | light power per area | **the action, J·s** | |
| `h` | a height | **`Σ p_i q̇_i − L`** | A height is `y` or `z`, always. Planck's constant only as `ħ`: in a formula the character `ℏ` (U+210F), in plain text `ħ`; never `\hbar` |
| `H` | the atmosphere's scale height | the Hamiltonian | |
| `F` | a force, a transform | in A2 and A3 **the integrand** `F(x, y, y′)`; a force otherwise | In A2 and A3 no force has a letter; in A4 the force is written `−dU/dy` |
| `Ω` | a flow's rotation | **a rotation that is imposed or slow**: the hoop's, the precession of a top | `ω₀` a small oscillation's own frequency, `ω` a mode's frequency (E), `\vec ω` a body's rotation (F). `Ω` as a solid angle only in D5, where nothing turns |
| `λ` | wavelength, decay constant, eigenvalue | a multiplier (B5) | A wavelength in words. The eigenvalue in E and F is written `ω²`, `I₁` |
| `i` | the imaginary unit | a subscript that counts coordinates or points | The imaginary unit returns in G5 alone, where the subscript is `n` |
| `M` | – | a large mass (D, F); the matrix of masses in E4 only, with `K`, that of springs | |
| `P`, `Q` | probability, quality factor | new canonical variables (G4 only) | |
| `θ₀` | the amplitude | the bead's place of rest | An amplitude is `θ_m`. Once, in E2: ״המשרעת, `θ₀` של הקורס הקודם, היא כאן `θ_m`״ |
| `I` | the unit matrix | the matrix of inertia (F) | The unit matrix is not written; an own value is subtracted along the diagonal |
| `κ` | a torsion constant | the weak spring between two bodies (E3, E4) | *mm*'s torsion constant does not occur here |

### The catalogue's lines that change

| id | Now | New | Why |
|---|---|---|---|
| `am-fermat-principle`, title | עקרון פרמה: הדרך המהירה של האור | **עקרון פרמה: איך האור מוצא את דרכו** | the lesson's own discovery is that the way need not be the quickest; and it is the course's question |
| the same, sub | זמן מינימלי ⇒ חוק סנל | **זמן סטציונרי ⇒ חוק סנל** | the same |
| `am-brachistochrone`, sub | הברכיסטוכרון: פונקציונל T[y], ציקלואידה | **הברכיסטוכרון: פונקציונל t[y], ציקלואידה** | `T` |
| `am-bead-on-hoop`, sub | אילוץ תלוי זמן, cos θ₀ = g/(ω²R) | **אילוץ תלוי זמן, cos θ₀ = g/(Ω²R)** | `Ω` is imposed, `ω` is the bead's |
| `am-kepler-orbits`, sub | r = p/(1+e cos φ), … | **r = r₀/(1+e cos φ), …** | `p` |
| `am-inertia-tensor`, sub | L = Iω: … | **ℓ = Iω: …** | `L` |
| `am-harmonic-approximation`, sub | …, ω² = U″(q₀)/m | **…, ω₀² = U″(q₀)/m** | `ω₀` is a small swing's own frequency |
| the course's `lede`, first sentence | מדוע כדור, כוכב לכת ואפילו קרן אור בוחרים דווקא במסלול שלהם? | **איך כדור, כוכב לכת ואפילו קרן אור מוצאים את דרכם?** | nobody chooses |

All the other lines stand. ״עקרון הפעולה המינימלית״ stays as a title: it is the principle's name in every book; the lesson says that the name says too much, and shows where it is right (the ball) and where it is not (the spring, after half a swing). It says so where the learner has just seen it, in the why of the mission `half`: ״השם ״הפעולה המינימלית״ נכון רק עד שם״.

Titles that released lessons quote, and that therefore do not change: ״כל בור פוטנציאל הוא מתנד הרמוני״, ״דיוקן הפאזה של מטוטלת״, ״מטוטלות מצומדות ופעימות״, ״בעיית שני הגופים״, ״אופנים נורמליים״, ״צירים ראשיים״.

## 1. One number for a whole curve
- A functional is written with square brackets, `t[y]`, `J[y]`, `S[y]`: ״מספר לכל עקומה״. `t` is a time, `S` an action, `J` any other. Once: ״סוגריים מרובעים: בפנים עומדת עקומה שלמה, לא מספר״.
- The integrand is `F(x, y, y′)`; `y′ = dy/dx` is a slope and has no unit when x and y are lengths. In A the prime is a derivative by `x`; in E `U″` is by its own argument; the dot is by time, always.
- Ends: `A` (start) and `B` (end), of a road, a slide, a motion. They never move. For a motion the times `t_A`, `t_B` are fixed too.
- **A neighbour of a curve:** `y + εη(x)`, `η` the shape of the change, 0 at both ends. In A `ε` is a small number without a unit and `η` has the unit of `y`. In C it is the reverse: `ε` carries the metre or the radian, and `η` is the pattern. There `q + εη(q)` is a shift. **If `L` does not change** to first order in `ε`, the conserved number is `Σ p_i η_i`. If `L` changes by `ε dΛ/dt`, it is `Σ p_i η_i − Λ` (the ball moved up: `Λ = −mgt`, and `p + mgt` is conserved). A shift in time is its own case and gives `h`.
- **Stationary** (״סטציונרי״): the change of the number is 0 to first order in `ε`. **First order** (״סדר ראשון״) is the part of a change that grows like the error itself. It is explained once for the whole course, in A1 on the lifeguard who is 1 m and then 2 m off: ״חלק שגדל כמו הטעות עצמה נקרא ״סדר ראשון״, וכאן אין כזה. נשאר רק הריבוע״, and then: ״שינוי קטן בדרך אינו משנה את הזמן בסדר ראשון. כשמקטינים את השינוי פי 10, ההפרש בזמן קטן פי 100 בערך. לזמן כזה קוראים סטציונרי.״ The definition is the first of these sentences, and the numbers illustrate it: the factor 100 holds where the time has a second-order part; where it has none (a focus, a well that is flat to second order) the difference falls faster, 1000 for a third-order part. Later lessons say ״בסדר ראשון״ and do not explain it again; a lesson that leans on it hard may point to ״המצילה״. "Least" is said only where it is proved or computed. The words ״הטבע בוחר״, ״רוצה״, ״חוסך״ are not used by the text.
- The curve as points: `y_0, y_1, … y_N` with equal steps `Δx`; the slope in a segment (״קטע״, between two points) `(y_{i+1} − y_i)/Δx`; the height belongs to a strip (״רצועה״, `Δx` wide, round a point). ״פרוסה״ is the slice of an integral only. The derivative by one point is `∂J/∂y_i`.
- Heights: in A2 `y` is measured **down** from the start (״`y` נמדד כלפי מטה״, printed on the figure), so `v = √(2gy)`. In A3 `y` is the distance from the axis of the rings. In A4 and after it `y` points up.

## 2. Euler and Lagrange
- `∂F/∂y − d/dx(∂F/∂y′) = 0`, in this order and sign, as the catalogue; for motions `d/dt(∂L/∂q̇) − ∂L/∂q = 0` (B2's line; A4 writes `d/dt(∂L/∂ẏ) = ∂L/∂y`, which reads as Newton's law).
- **`y′` (or `q̇`) as a variable of its own.** `F` is a machine with separate entries: height and slope. `∂F/∂y′` asks what `F` does when the slope entry is turned and the height entry is held. Said with these words in A3, once more in one line in B2: ״`q` ו־`q̇` הן שתי כניסות נפרדות של `L`. הקשר ביניהן, `q̇=dq/dt`, חוזר רק כשמציבים תנועה.״
- `∂/∂` is a derivative by one entry; `d/dt`, `d/dx` is the change met by whoever walks along the curve. A lesson that has both says so once.
- When `x` (or `t`) is not among the entries: `y′ ∂F/∂y′ − F = const`. **This sign**, because it is the sign of `h = q̇ ∂L/∂q̇ − L`. The constant is written `C` with a sign of our choice.
- **Table of the bridge** (A4): `x → t`, `y → y`, `y′ → ẏ`, `F → L`, `J → S`.

## 3. Energy, action, momentum
- `L = T − U`, J. `E = T + U`. `U` as in *mm* (`E_p` of the Bagrut); forces are `−dU/dy`. Work is `W`, done by the named force.
- **The zero of `U`:** the ball's hands; the lowest point of a pendulum or a hoop, `U = mgR(1 − cos θ)`, so that the pendulum's separatrix is at `2mgR`; infinity in D. A constant added to `U` moves every `S` between the same two times by the same amount, and so changes no comparison.
- `S = ∫L dt`, **J·s, always written with the unit**. `ħ = 1.05×10⁻³⁴ J·s`. An angular momentum has the same unit: said in C2, used in G5.
- `p_i = ∂L/∂q̇_i`: ״התנע המוכלל״. Its unit is J·s over the unit of `q_i`: kg·m/s for a length, J·s for an angle.
- `h = Σ p_i q̇_i − L` as a function of `q, q̇` (B3, C3); **`H` the same number written with `p`** (G). `h = E` when the places of the bodies depend on the `q`s alone, with no `t` written in, and `U` has no velocity in it. `h` is conserved when `∂L/∂t = 0`. These are two separate questions, and the hoop answers no to the first and yes to the second. Every sentence says which one is conserved.
- `q̇ = ∂H/∂p`, `ṗ = −∂H/∂q`. Bracket: `{f₁, f₂} = Σ_i (∂f₁/∂q_i ∂f₂/∂p_i − ∂f₁/∂p_i ∂f₂/∂q_i)`, hence `{q, p} = 1`, `df/dt = {f, H} + ∂f/∂t`.
- `S[y]` is a number for any motion; `S(q, t)` (G5) is that of the motion that happens and arrives at `q` at `t`. For the ball `my²/(2t) − mgyt/2 − mg²t³/24`; at the catch `∂S/∂y = −2.45 kg·m/s = mv` and `∂S/∂t = −12.0 J = −E`.
- "Orbits do not cross" (G2) holds when `H` has no `t` in it; `Ω = MgR/(I₃ω₃)` (F4) is for a fast top, `≈` in the lesson and `=` in the `sub`.
- Not in the course, and not by a letter: a generalized force `Q_i` (״הכוח המוכלל״, `∂L/∂q_i`), friction inside `L`. Where friction matters (E) it is *mm*'s `−bẋ`, added to the equation.
- A constraint: `f(q, t) = 0`; multiplier `λ`, `L + λf`; the force of the constraint is `λ∇f`.

## 4. Letters by chapter
| | |
|---|---|
| **A** | A1: `v₁, v₂` speeds in two media, `n = c/v`, given in one line and not assumed; `θ₁, θ₂` from the normal; `x` the crossing point. The arrow of a way has the angle `−ω·t`, a lag, as in *mm*; the arrow of a motion (A4, G5) has `+S/ħ`. A2: `r` radius and `φ` turning angle of the wheel that draws the cycloid, `x = r(φ − sin φ)`, `y = r(1 − cos φ)`. A3: `R` radius of the rings, `D` the distance between them, `C` the constant of the first integral = the waist's radius; `cosh` is built in one line, `cosh u = (e^u + e^{−u})/2`; `x` is measured from the middle between the rings. A4: `m`, `ω₀` of the spring. **Local, in one lesson only:** `s₁, s₂` the two parts of a way, `ω` the angular frequency of light (A1; the same letter as for any oscillation); `s` the distance along the ramp from its lowest point (A2, problem); `β` a ray's angle from the horizontal (A3, problem); `z, φ` height and angle on the can, `z` in the place of `x` and `φ` in the place of `y` (A3, example); `a, b, c` the coordinates of the two maps (A4, code only). A temperature has no letter |
| **B** | `q₁ … q_n`; `θ` from the downward vertical, as in *mm*; `φ` round the vertical axis; `Ω` the hoop's rotation, `Ω_c = √(g/R)`; `θ₀` the bead's place of rest; for the bead `U_eff = U − ½m(ΩR sin θ)²`: as in D, `U_eff` is all of `h` that has no velocity in it. `λ > 0` pushes outwards, `λ < 0` pulls in |
| **C** | `ε, η` as in §1; `\vec p`, `\vec ℓ`, `h` |
| **D** | `μ = m₁m₂/(m₁+m₂)`, `M = m₁+m₂`, the sum only (the Earth's `3.98×10¹⁴` is written `Gm₁` there); `r, φ`; `U = −α/r` with `α = Gm₁m₂`; `U_eff = U + ℓ²/(2μr²)`; `E`; `e`, `r₀`, half axes `a, b`; the turn of the perihelion is `Δφ`; `1/r` is written out. D5: `U = +α/r`, no conic: `tan(θ/2) = α/(2Eb)`; `b` the distance by which it would miss (it is the hyperbola's half axis: one letter, one length), `θ` the angle of scattering, `σ` an area; ״חלקיקי אלפא״ in words |
| **E** | `u` a small deviation (as *mm* ch. C); `ω₀² = U″(q₀)/m`, where `m` is what stands beside `½q̇²`: a mass for a length, `mR²` for an angle; `U″` a derivative by its argument; `k` the spring at the wall and `κ` the one between, in E3–E4; mode `n`; `A` an amplitude; `K, M` matrices (E4); in E5 `a` the spacing and `k` the wave number, the spring's stiffness there in words |
| **F** | `I` the matrix; F2–F3: `I₁ < I₂ < I₃`; F4: `I₃` about the body's own axis, `I₁ = I₂` across it, about the tip, and either may be the larger; `ω₁, ω₂, ω₃` components along the body's axes; top: `θ` tilt, `φ` precession, `Ω = φ̇`; `R` tip to centre of mass, `M` its mass |
| **G** | `H, q, p`; `Q, P`; `ρ` density in phase space; `S(q, t)`; `ψ` |

## 4a. Chapter B, local letters
Each in one lesson only, unless it says otherwise. Added by the professor with `ch2/blueprint.md`; nothing above is changed.
- **B1:** `\vec N` the force of the rod or the wire on the body (the Bagrut's normal); `\delta\vec r` a step to a neighbour that the constraint allows; `φ` the angle of the crank (`example`). `f(x,y,t)=0` the constraint, written with places and not with `q`: once `q` is chosen no constraint is left.
- **B2:** `X` the place of the cart or the wedge, `θ` the rod's angle, `x, y` the place of the weight, `y` up from the cart; `s` the way along a slope, and in quiz 1 the place of a small box from a mark on the big one, whose place is `X` (masses `m` and `M`); `V` the constant speed of a train; `M` the cart's mass, in the figure's model line only; `φ′` the angle as seen from a merry-go-round (`enrich`): there the prime is a name, not a derivative.
- **B3:** as in the row **B** above. The friction that is added to the equation has no letter. In the problem `f` is the distance of the focus.
- **B4:** `θ₁, θ₂`, both from the vertical; one `R` for both rods, one `m`; `Δθ₁` the difference between the twins. No letter for the time they stay together.
- **B5:** `z(x, y)` the height of a hill; `f` the constraint, `f = r − R`; `λ > 0` outwards. The angle from the top of a dome is `α`, in the problem, the figure and the sheet only.
- `τ` does not occur in B: its sentence (§0) stays for E.
- **Reported, not solved:** `α` is `Gm₁m₂` in D; `f` is a constraint in B1 and B5 and a focal distance in B3's problem.

## 4b. How the letters are typed (P1 ran the page's offline renderer)
| Wanted | Write | Not |
|---|---|---|
| ℓ, its arrow | `ℓ`, `\vec{ℓ}` | `\ell` ("ell") |
| ħ in a formula | `ℏ` (U+210F) | `\hbar`; `ħ` in KaTeX changes the font |
| φ̇, θ̇ | `\dot{\varphi}`, `\dot{\theta}` | `\dot\varphi` ("dot φ") |
| θ̈, ÿ | the letter with the combining sign U+0308 | `\ddot` |
| {q, p} | `\{ \}`: the integrator adds it to the renderer with this chapter (K-4) | `\lbrace` |

## 4c. Chapter C, local letters
Each in one lesson only, unless it says otherwise. Added by the professor with `ch3/blueprint.md`; nothing above is changed.
- **C1:** `p_X` the generalized momentum of the cart's place, `p_φ` that of the angle; from C2 on `p_φ` of a body in the plane is called `ℓ`. `X`, `θ`, `s`, `M`, `m` as in B2. The half axes of an ellipse stand in words. `dt` a short time.
- **C2:** `x₁, x₂`, `p₁, p₂` two pucks on one line; `δL` the change of `L`, to first order, when a whole motion is moved, `ε` how far (it carries the metre or the radian). `A, B, C, D` are names of pucks, not letters of quantities.
- **C3:** `R(t)`, `r(t)`, `k(t)` lengths and a spring's constant that somebody else sets: given functions, not coordinates. `V` the constant speed of a train (as in B2).
- **C4:** `η_i` the share of `q_i` in a change; `η_x = −y`, `η_y = x` for a turn; `η_i = q̇_i` for a motion moved in time. `a` how far a tube is pushed for each radian by which it is turned, in cm; `p_z` along the tube, `ℓ` round it. `a` > 0 is an ordinary screw: on a tube that lies across, the strip goes down from left to right on the near side, whichever way `z` runs. The strip's advance in one turn has no letter: `2πa` in a formula, words otherwise. `Λ` (§1) is not written: `−mgt` stands in its place. `R₁, R₂`, `ℓ₁, ℓ₂` two wheels with a belt (`example`).
- No letter for the conserved mixture `ℓ + a p_z`, nor for the areas of C1.
- **Reported, not solved:** `a` is a half axis in D, a spacing in E, and the push per radian in C4; `b` is taken by the half axis and the impact parameter, which is why the advance of the strip has none.

## 4d. Chapter D, local letters
Each in one lesson only, unless it says otherwise. Added by the professor with `ch4/blueprint.md`; nothing above is changed.
- **D1:** `\vec R` the centre of mass, `\vec r` from body 1 to body 2, `v` the speed of the one against the other. `μ` and `α = Gm₁m₂` hold in D1 to D4; `τ` the time of one round, from D1 on.
- **D2:** in the tab with the black hole the learner reads distances in radii of the hole and no number on the vertical axis; the level is ״הקו״ and never ״האנרגיה״. In the calculation alone `r` is counted in `GM/c²`, half such a radius, and `U_eff` in `mc²`: `−1/r + ℓ²/2r² − ℓ²/r³`. The same term with its letters in D4: `−αℓ²/(μ²c²r³)`.
- **D3:** `a` the half axis (said once, in a parenthesis of 3.6: in C4 it counted centimetres for each radian), `e`, `r₀`, as in §0.
- **D4:** a pull of size `krⁿ`, `F = −krⁿ`: `n` its power, `k` its strength (a spring's constant only for `n` = 1). `φ₁` the angle from one nearest point to the next, `360°/√(n + 3)` for small swings; `Δφ = φ₁ − 360°` the turn of the perihelion in one round.
- **D5:** `p` the momentum far away, the same before and after; `b`, `θ`, `σ` as in row D; `dΩ = 2π sin θ dθ` a solid angle (״זווית מרחבית״, built there, since no lesson before it has the word); `R` the radius of a hard ball. `E` is the energy far away, `μ` is nearly the mass of the projectile, the nucleus being much heavier.
- **Reported, not solved:** `n` and `k` are a mode's number and a spring's constant, or a wave's number, in E; `a` is a spacing there. The sentence on `τ` (§0) falls in D1, not in B or E. ״דרך״ and ״מסלול״ (§6) both occur in D: the second for an orbit with a size and an energy, the first for its drawn line.

## 4e. Chapter E, local letters
Each in one lesson only, unless it says otherwise. Added by the professor with `ch5/blueprint.md`; nothing above is changed.
- **All of E:** ״קצב״ of a swing is its angular frequency `ω`, by the chair's ruling C-1 (`ch5/chair-0.md`): defined in E1 1.3, ״הקצב `ω`״ once in E3, E4 and E5; where a motor turns, and in every quiz question, ״תדירות זוויתית״ or the letter. In English "frequency", never "rate" but for a motor. `ω₀² = U″(q₀)/m`, `m` being whatever stands beside `½q̇²` (`mR²` for an angle).
- **E1:** `u = q − q₀` the deviation from a place of rest; `D` the depth and `b` the width of a molecule's well, `U = D(1 − e^(−u/b))²`; `γ` the growth on a hill, `γ² = |U″|/m`; `μ` as in D1. In the calculation of the tab ״קירות״ alone: `r`, `l` how far the two walls are moved.
- **E2:** `θ_m` the amplitude (said once: ״המשרעת, `θ₀` של הקורס הקודם, היא כאן `θ_m`״), `p = mR²θ̇`, `τ` the time of a swing at any amplitude.
- **E3:** `x₁, x₂` the deviations along the way, `s = x₁ + x₂`, `d = x₁ − x₂`, `κ` (״קפא״) the spring between the two, `A` the deviation of the start, `ω₁` of `s` and `ω₂` of `d`.
- **E4:** `x` a column of all deviations (angles too), `K` and `M` symmetric matrices, `v` and `w` shapes, `v_n` the shape number `n`, `c_n` how much of it there is at the start; `k` the spring of one bond, `m_O`, `m_C` the masses; `λ = ω²R/g` in the `example`, `ω²/1000` in the problem; `k₁`, `k₂` the walls of the house. The transpose `ᵀ` as in *mm*, upright.
- **E5:** `a` the spacing (said: ״באות הזאת סימנו כבר דברים אחרים״), `j` the number of a mass, `u_j` its deviation, `k` the wave number (said: ״ולא קפיץ״), `N` the number of masses, `n` of an own motion; `c = aω₀` the speed of long waves; `λ` and `f` once, in 5.5 (`λf = ω/k`); `Y` in the problem only. The stiffness of a spring has no letter there: ״קבוע הקפיץ״.
- **Reported, not solved:** `k` (a spring in E1 to E4, a wave number in E5, a strength in D4); `n` (a mode, in D4 a power); `a` (C4 for each radian, D a half axis); `b` (D5's impact parameter); `M` (in D the sum of two masses); `λ` (a wave's length in E5, an own value in E4). ״קצב״ is ruled: above.

## 4f. Chapter F, local letters
Each in one lesson only, unless it says otherwise. Added by the professor with `ch6/blueprint.md`; nothing above is changed.
- **All of F:** `\vec{\omega}` an arrow along the axis of the turning, by the right hand (said in F1 1.2, against the swing's rate of E), `ω` its size, ״קצב״ again the rate of a turning; `\vec{ℓ}` the sum of `r×p`: about a point of the axle (F1, F2), about the centre of mass (F3), about the hold (F4), said once in each. `I` the matrix, ״טנזור ההתמד״; one value ״ההתמד סביב הציר״. ״מומנט״ is a torque and nothing else; that books say ״מומנט ההתמד״ stands in one parenthesis (F1 1.7). No letter for a torque: `\vec r\times\vec F`.
- **F1:** `x, y, z` with `z` along the axle and `x` in the plane that is drawn, at the moment that is drawn. In the calculation alone: `ρ` a weight's distance from the axle, `z` its place along it.
- **F2, F3:** `I₁ < I₂ < I₃`, `ω_i`, `ℓ_i = I_iω_i` along the body's own axes: ״ציר 1״ the long one, ״ציר 2״ the middle one (״האמצעי״), ״ציר 3״ the short one, through the cover. `λ` an own value as long as it is unknown (F2 2.2 and `example`).
- **F3:** `γ` the growth near the middle axis; a dot on `\vec{ℓ}` or `\omega_i` is the change seen from the body; typed `\dot{\omega}_1`, with braces. In the problem `L` and `r` are a cylinder's length and radius.
- **F4:** `I₃` about the wheel's own axle, `R` from the hold to the centre of mass, `Ω` the going round, `θ` from the vertical, `φ` round it. The simulation shows the free end's height over the level and never `θ`. `I₁` across, about the hold, in the calculation and in the notes only. `a` a disc's radius in the `example`, a cylinder's in F2's mission `ball`.
- **Reported, not solved:** `λ` as an own value (§0 has "`ω²`, `I₁`"); `L` as a cylinder's length in F3's problem and on the sheet, while it is the Lagrangian in F4 4.8; `I₁, I₂, I₃` are ordered by size in F2 and F3 and by the body's shape in F4; `r` a radius and a place.

## 4g. Chapter G, local letters
Each in one lesson only, unless it says otherwise. Added by the professor with `ch7/blueprint.md`, brought to its second version (names of `ch7/chair-2.md`); nothing above is changed.
- **All of G:** `H(q, p)` the Hamiltonian: the number `h` of C3, written with `p` and without rates (said in G1 1.4, with half a sentence that it is not Planck's; seen in 1.8 on the ball). `q̇ = ∂H/∂p`, `ṗ = −∂H/∂q`. ״הדף״ is the two axes, `q` to the right and `p` upward, never mirrored, and what one may exchange (G4); ״המפה״ is that page with states, ways or contour lines on it; a hollow of `H` is walked **with the clock**. ״מצב״ a point of it, ״טיפה״ a set of states, ״דרך״ a way on it (״מסלול״ is a way in space). Any function of the page is ״נוף״, and one walks ״בנוף של״ it, a quarter turn from uphill (never ״הולכים לפי״; ״לפי״ is "with respect to"). ״תלול״ is said of one place, ״עקמומיות״ of the whole landscape, ״תחתית הבור״ (not ״קרקעית״), ״הקפה״ of going round. Areas on it are in J·s; the area of a drop stays, its width times its height does not (never less than the area).
- **G1:** `X` the trolley's place, in the model line only. In the simulation `H = ½(Ap² + Bq²)`: `A, B` two curvatures, named in words on the sliders (״העקמומיות לאורך p״).
- **G2:** `2γ` with E's `γ` (`ẍ + 2γẋ + …`): a swing falls as `e^(−γt)`, an area as `e^(−2γt)`. In the beam `p` is the momentum sideways, given as a slope in mrad; 1.0 mm·mrad is half width times half opening at the lens, `1/π` of the area. A lens's strength in 1/m, ״עוצמת העדשה״, no letter.
- **G3:** `f`, `g` any quantities; `s` how far one has walked in the landscape of `f` (a length for `p`, an angle for `ℓ`, a time for `H`), sign fixed by `dq/ds = +∂f/∂p`. `{g, f} = Σ(∂g/∂q ∂f/∂p − ∂g/∂p ∂f/∂q)`, typed `\{g,f\}`: how fast `g` changes when one walks in the landscape of `f`; ״לולאה״ is the four steps there and back; `{q, p} = 1`, `{ℓ_x, ℓ_y} = ℓ_z`, `df/dt = {f, H} + ∂f/∂t`. `x, y, z` stand in the room; `z` towards us.
- **G4:** `Q, P` the new pair, `{Q, P} = 1`; on the unrolled page (״ליישר מעגל״) `Q` is the angle, counted with the clock, and `P = A/2π = E/ω`, with `A` the area that the way encloses (`E/ω` for a spring and for small swings). Liouville keeps the area in any pull, slowness keeps one energy. **No `J`.** The pendulum hangs on a *string* through a ring here, `R` its length at the moment, `θ_m` the swing.
- **G5:** `S(q, t)` the action of the true motion that comes to `q` at `t`, the start fixed; `∂S/∂q = p`, `∂S/∂t = −H`, in the plane `\vec p = ∇S`. The arrow of a motion has the angle `+S/ℏ`; `ψ ∼ e^{iS/ℏ}`, `i` the imaginary unit (here only); `λ = 2πℏ/p`. The ball's `S(y,t) = my²/2t − mgyt/2 − mg²t³/24`; a free body's `mx²/2t`. `ℏ = 1.05×10⁻³⁴ J·s`.
- **Reported, not solved:** `λ` a wavelength as a letter in G5 (§0 has it in words, and a multiplier in B5, an own value in F2; ruled: it stays, and the lesson says that it is the Bagrut's); `A` an area in G4, a curvature in G1, the start of a motion in A; `P` a momentum, in the Bagrut a power; `g` a quantity beside `f` in G3 and gravity everywhere (never in one formula); `i` counts in `Σp_iη_i` (G3) and is imaginary in G5; `J`, the books' letter for `P` of G4, is said in no lesson.

## 5. Constants
Those of *mm* §6 (`g = 9.8`, `GM = 3.98×10¹⁴`, `R_E = 6.37×10⁶ m`, `c = 3.00×10⁸`), and: `ħ = 1.05×10⁻³⁴ J·s`; electron 9.11×10⁻³¹ kg; Sun `GM = 1.327×10²⁰ m³/s²`; 1 AU = 1.496×10¹¹ m. The running systems and their numbers: `COURSE.md`, which is binding.

## 6. Hebrew terms (* = to add to `i18n/en/glossary.md` before translation)
| Hebrew | English | Use |
|---|---|---|
| דרך | path (of light, of a slide) * | a line in space: of light, of a slide |
| תנועה (אפשרית, שכנה) | (possible, neighboring) motion * | **where and when**: a whole `y(t)`. Never ״מסלול״ in this sense |
| מסלול | orbit, trajectory * | the line in space that a body leaves, without times |
| דרך שכנה · תנועה שכנה | neighboring path · neighboring motion * | differs a little everywhere, equal at the ends |
| התנועה האמיתית | the real motion * | the motion that obeys the equation; never said of a path of light (there: ״ההחזרה שרואים״) |
| לסכם | to add up | pieces along a curve, slices of time; as in the first course |
| סטציונרי · סדר ראשון | stationary · first order | |
| פונקציונל · לגראנז׳יאן · פעולה | functional · Lagrangian · action | ״הפעולה״ with J·s |
| משוואת אוילר־לגראנז׳ | the Euler–Lagrange equation * | |
| כניסה (של F) | entry (of F) * | the slope is one of its entries |
| מגלשה · ברכיסטוכרון · ציקלואידה | slide · brachistochrone · cycloid * | |
| קרום סבון · מותן | soap film · waist * | |
| קואורדינטה מוכללת · תנע מוכלל · כוח מוכלל | generalized coordinate, momentum, force | |
| אילוץ · כופל לגראנז׳ | constraint · Lagrange multiplier | |
| גודל נשמר · גודל קבוע לאורך העקומה | conserved quantity · constant along the curve * | the second in A3 only |
| חישוק · חרוז | hoop · bead | A3's ״חישוק דק״, which holds the film's waist, is a **thin hoop** |
| רצועה · קטע · פרוסה | strip · segment · slice | round a point · between two points · of an integral (A3) |

The older rows (glossary, "Terms added with the Academy") stand: מסה מצומצמת, הפוטנציאל האפקטיבי, אופנים נורמליים, דיוקן הפאזה, נקיפה and the rest.

## 7. What a simulation of this course may show (added to *mm* §14.5, §15.6)
- **A number for each way stands beside the way it belongs to**, and is of the way that is drawn at that instant.
- Of two ways compared, the difference is computed as a difference (an integral of the difference), not by subtracting two rounded numbers.
- A slider or a drag that changes a way keeps its ends in place. An end that the hand cannot move is drawn as a pin.
- The way that happens is not drawn before the learner has found it, or before the reveal; its number may stand as a target.
- Reduced motion: the bodies at the end, their way drawn, and the times beside them.
- **Nothing moves for ever.** A figure at rest is still: colours, bodies and waves stand. A run is played once, or twice after a release, ends, and shows its end; a tap shows it again. (A thing that moves by itself for more than 5 s beside a text needs a way to stop it, and it costs every phone its battery.)
- **One scale in a tab.** What the learner is asked to compare is drawn at one fixed scale at every setting; nothing is "scaled to fit" beside a number. A chain of arrows may be turned as a whole, so that its sum lies flat: only the differences between the angles mean anything, and the `desc` says so.
- **A map and the thing that its point stands for** share an axis where they can, with a dashed line between them.
- **A colour scale never gives an answer away:** no numbers beside a map whose lowest place is to be found.
- **Fingers, keys, voice:** Tab to the next handle, arrows move it (Shift: five steps), Enter lets go; − and + for all that is dragged; a button with the chosen handle's name goes on to the next one; after each step `acadSay` says where the handle stands and what the picture answers. The full rule: `ch1/blueprint.md` §0.
- **A verdict comes when the thing has happened** (the bead has arrived, the film is at rest), not while the hand is down.
- **The brief of a simulation begins with one line: what the hand finds here that the text has not said** (C-2). If it cannot be written, theory or simulation must change.
