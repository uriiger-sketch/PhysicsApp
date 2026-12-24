// ── Mathematical methods (mm) · כלים מתמטיים: דף הנוסחאות, פרק ח ──
// The eighth and last block of the course's sheet, after chapters A to G (10- to 70-math-methods*.js).
// `f` holds no Hebrew; `d` is short Hebrew. Letters as in NOTATION §15: f is a function and never a frequency; the 2π stands with dω, and only there.
// Every width says of what it is. A vector is a bold letter, as in chapters D and E; a unit vector has its hat.
// Four rows are marked for the end-of-chapter card (k:1): the series, the transform, the bandwidth theorem, the delta.
// The transform and its way back, and g with the integral over it, are two rows each: together they are cut at 360 px.
ACAD_FORMULAS['math-methods'].push(
{ch:'פרק ח: טור פורייה והתמרת פורייה',rows:[
  {k:1,f:'f = a₀/2 + Σ(aₙ\u2009cos\u2009nωt + bₙ\u2009sin\u2009nωt)',d:'טור פורייה, <bdi dir="ltr">ω\u00a0=\u00a02π/T</bdi>; בקפיצה: האמצע'},
  {f:'aₙ = (2/T) ∫f(t) cos nωt dt',d:'על מחזור שלם: מקדם הוא היטל. ב־<bdi dir="ltr">bₙ</bdi> כותבים <bdi dir="ltr">sin</bdi> במקום <bdi dir="ltr">cos</bdi>'},
  {f:'aₙ, bₙ ∝ 1/n',d:'כשיש בגל קפיצה; כשיש בו רק פינות: <bdi dir="ltr">1/n²</bdi>'},
  {f:'⟨f²⟩ = a₀²/4 + ½ Σ(aₙ² + bₙ²)',d:'פיתגורס לפונקציות (זהות פרסוול): האנרגיה היא סכום הריבועים'},
  {k:1,f:'F(ω) = ∫f(t) e<sup>−iωt</sup> dt',d:'התמרת פורייה, על כל הזמן'},
  {f:'f(t) = (1/2π) ∫F(ω) e<sup>iωt</sup> dω',d:'הדרך חזרה, על כל התדירויות; בקפיצה היא נותנת את האמצע'},
  {f:'∫f² dt = (1/2π) ∫|F|² dω',d:'הספקטרום, <bdi dir="ltr">|F|²</bdi>: איפה נמצאת האנרגיה'},
  {f:'f = e<sup>−γt</sup> ⇒ F = 1/(γ + iω)',d:'דעיכה פשוטה, מ־<bdi dir="ltr">t\u00a0=\u00a00</bdi> והלאה'},
  {f:'X(ω) = v₀/(ω₀² − ω² + 2iγω)',d:'מסה על קפיץ אחרי נקישה; רוחב מלא של <bdi dir="ltr">|X|²</bdi> בחצי הגובה: <bdi dir="ltr">2γ</bdi> בקירוב, בריסון חלש'},
  {k:1,f:'Δt·Δω ≥ ½ , Δx·Δk ≥ ½',d:'סטיות התקן של <bdi dir="ltr">|f|²</bdi> ושל <bdi dir="ltr">|F|²</bdi>; שוויון רק בפעמון גאוס'},
  {k:1,f:'∫f(x) δ(x − a) dx = f(a)',d:'דלתא של דיראק; <bdi dir="ltr">f</bdi> רציפה ב־<bdi dir="ltr">a</bdi>, והתחום מכיל את <bdi dir="ltr">a</bdi>'},
  {f:'δ(cx) = δ(x)/|c|',d:'היחידות של <bdi dir="ltr">δ(x)</bdi>: אחד חלקי <bdi dir="ltr">x</bdi>'},
  {f:'g(t) = e<sup>−γt</sup> sin ω₁t/(mω₁)',d:'התגובה של מסה על קפיץ למכה של יחידה אחת'},
  {f:'x(t) = ∫F(t′) g(t − t′) dt′',d:'כל כוח הוא שורה של מכות; המסה נחה לפניהן, ומחברים עד הרגע <bdi dir="ltr">t</bdi>'},
  {f:'∇·(r̂/r²) = 4π δ³(<b>r</b>)',d:'מקור נקודתי; הצפיפות של מטען נקודתי: <bdi dir="ltr">ρ\u00a0=\u00a0q\u00a0δ³(<b>r</b>)</bdi>'},
]});
