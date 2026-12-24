// Mission recipes (tests/check_missions.js): the Academy -- mathematical
// methods (the course `math-methods`; a file a course, acad-<course id>.js).
// Canvas points are in the sim's own drawing, W × H, as a phone lays it out.
//
// A simulation is named by its lesson, '<chapter id>.<section id>', with a
// recipe for each of its missions, in the missions' order:
//
//   { sim: 'mm-calculus.mm-derivative', missions: [
//     { steps: [['set', '<slider id>', 0.1]], band: { slider: '<slider id>', values: [0.05, 0.1] } }] },
//
// (the steps and the bands: the head of tests/check_missions.js). A written
// lesson whose simulation has no recipes here fails check_missions.
//
// Here every recipe begins with FRESH (step 0; a drag's band counts it): the
// kit is armed by a key the sims ignore and, one drawing later, no mission of
// the sim may be finished -- the opening state finishes none of them. A band
// is set, where the format allows, at the last value that still finishes the
// mission, so that a threshold moved inwards fails it; where a mission is
// reached by exact presses, NOT_YET holds the press before the last to the
// mission still open, and so brackets the threshold within the recipe itself.
// A change of a mission changes its recipe in the same commit.

// a mission of this sim, finished
const DONE = (key, id) => `!!((state.missions||{})['${key}']||{})['${id}']`;
// one drawing after the kit is armed (a Shift on the canvas: no sim uses it), the
// missions finished: none of the sim's (id null), or not this one
const CHECK = (key, id, what) => ['eval', `new Promise((ok, no) => {
  document.getElementById('sim-canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift', bubbles: true, cancelable: true }));
  setTimeout(() => { const g = Object.keys((state.missions || {})['${key}'] || {})${id ? `.filter(k => k === '${id}')` : ''};
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250); })`];
const FRESH = key => CHECK(key, null, 'at the opening state');
const NOT_YET = (key, id, what) => CHECK(key, id, what);
// and finished now (within a second)
const NOW = (key, id) => ['until', DONE(key, id), 1];
// the sim's probe, in an expression of 'until'
const PR = 'document.getElementById(\'sim-canvas\')._probe()';
// a run of a pendulum timed and recorded: the n-th run is on the plot
const RUNS = (n, s) => ['until', `${PR}.runs.length>=${n}`, s || 15];
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas
const times = (n, step) => Array(n).fill(step);

const DA = 'mm-calculus.mm-dimensional-analysis', DV = 'mm-calculus.mm-derivative', IN = 'mm-calculus.mm-integral',
  TY = 'mm-calculus.mm-taylor-series', SA = 'mm-calculus.mm-small-approximations';
// a point of a plot's data on the canvas, from the probe's frame and range
const XOF = 'const X=v=>p.plot.x0+(v-p.plot.xmin)/(p.plot.xmax-p.plot.xmin)*(p.plot.x1-p.plot.x0);';

// ── chapter B (mm-complex-numbers) ──
const CP = 'mm-complex-numbers.mm-complex-plane', CM = 'mm-complex-numbers.mm-complex-multiplication';
// Chapter B's sims judge only when a gesture ends (design A-B5), so the Shift of FRESH, which
// none of them handles, judges nothing: OPENED adds a key there and back (→, ←), the opening
// state itself judged, and no mission may be finished by it
const OPENED = (key, what) => [FRESH(key), ['key', 'ArrowRight'], ['key', 'ArrowLeft'], NOT_YET(key, null, what || 'the opening state, judged')];
// a point of a complex plane on the canvas (the probe's {x0, y0, s} and the half-width h)
const ZL = 'const X=v=>p.planeL.x0+(v+3)*p.planeL.s,Y=v=>p.planeL.y0+(3-v)*p.planeL.s;';
// the probe now meets a condition (a sweep that does not move the handle would prove nothing)
const AT = (cond, what) => ['eval', `(()=>{const P=${PR};if(!(${cond}))throw new Error(${JSON.stringify(what)}+': '+JSON.stringify(P.z||P.w)+' '+(P.r!=null?P.r+'∠'+P.a:''));})()`];
// the coarse drag of the handle to a point of the left plane, and one drag in the loupe (B-61): the
// finger lands where z³ is, or on the loupe's edge toward it, and moves by what is missing to T
const COARSE = (re, im) => ['drag', '(W,H,p)=>{' + ZL + `return [[p.handle.x,p.handle.y],[X(${re}),Y(${im})]];}`];
const LOUPE = (re, im) => ['drag', `(W,H,p)=>{const Q=p.loupe,cx=Q.x0+Q.s,cy=Q.y0+Q.s,dx=(p.z3.re-(${re}))*Q.s,dy=((${im})-p.z3.im)*Q.s,k=v=>Math.max(-0.95*Q.s,Math.min(0.95*Q.s,v)),x=cx+k(dx),y=cy+k(dy);return [[x,y],[x-dx,y-dy]];}`];
const ZW = 'const X=v=>p.plane.x0+(v+p.plane.half)*p.plane.s,Y=v=>p.plane.y0+(p.plane.half-v)*p.plane.s,R=(r,a)=>[X(r*Math.cos(a*Math.PI/180)),Y(r*Math.sin(a*Math.PI/180))];';

// ── chapter B, lessons 3 and 4 ──
const EU = 'mm-complex-numbers.mm-euler-formula', PH = 'mm-complex-numbers.mm-phasors';
// chapter 4, vectors and fields
// ── chapter D, lesson 1 ──
const DC = 'mm-vectors-fields.mm-dot-cross-products';
// the verdict of a nudge or a key is given when the gesture is over (acadSettle)
const SETTLED = ['until', 'document.getElementById("sim-canvas")._settled()', 3];
// before the answer the angle and the tab ״במרחב״ do not move; the prediction's sweep to 150° finishes nothing
const OPEN = [FRESH(DC), ['set', 'mm-dc-th', 119], ['click', 'sk-mm-dc-s'], ['until', `${PR}.shut&&${PR}.tab==='p'&&${PR}.s.th.toFixed(3)==='30.000'`, 2], ANSWER(2),
  ['until', `${PR}.stage===2&&Math.abs(${PR}.s.dot+8.660)<0.001&&Math.abs(${PR}.s.crs-5)<0.001`, 8], NOT_YET(DC, null, 'the prediction\'s sweep')];
const TRY = (b, th, id) => [['set', 'mm-dc-b', b], ['set', 'mm-dc-th', th], NOT_YET(DC, id, `B = ${b} at ${th}°`)];
const AIM = (x, y, z) => [['set', 'mm-dc-bx', x], ['set', 'mm-dc-bz', z], ['set', 'mm-dc-by', y]];
const MISS = (x, y, z) => [...AIM(x, y, z), NOT_YET(DC, 'aim', `B = (${x}, ${y}, ${z})`)];
// ── chapter D, lesson 2 ──
const PS = 'mm-vectors-fields.mm-polar-spherical-coordinates';
// a wrong setting: judged (its share, in %, on the coral chip), and the mission still open
const TRY_PS = (id, sl, v, pc) => [['set', sl, v], SETTLED, ['until', `(p=>p.wrong&&p.chip.text.includes('${pc}%'))(${PR})`, 1], NOT_YET(PS, id, `${v}: ${pc}%`)];
// the question answered; its reveal finishes nothing
const OPEN_PS = [FRESH(PS), ANSWER(3), ['until', `${PR}.rev>=3.6`, 8], NOT_YET(PS, null, 'the reveal')];
// ── chapter D (mm-vectors-fields) ──
const GR = 'mm-vectors-fields.mm-gradient';
// ״צאו לדרך״, then ״לסוף״: the path walked to its end, judged there
const WALK = [['click', 'mm-gr-go'], ['click', 'mm-gr-go']];
const TURN = b => [['set', 'mm-gr-b', b], ['click', 'mm-gr-is']];
// ── chapter D, lesson 5 ──
const LI = 'mm-vectors-fields.mm-line-integral';
// the answer, and the reveal cut to its end: nothing is finished by it. Point 1 is the chosen one, field b
const REVEALED_LI = [FRESH(LI), ANSWER(4), ['click', 'mm-li-run'], NOT_YET(LI, null, 'the reveal, 14.0 J')];
const AT_LI = (x, y) => [['set', 'mm-li-x', x], ['set', 'mm-li-y', y]];
const NEXT_LI = ['click', 'mm-li-pt'];
// a finger that takes point i of the road and puts it at (x, y) m
const DRAG_LI = (i, x, y) => ['drag', `(W,H,p,cv)=>{const d=cv._dbg();return [d.pt[${i}],[d.x0+(${x})*d.s,d.y0-(${y})*d.s]];}`];
const RECT_LI = q => [].concat(...q.map(v => [...AT_LI(...v), NEXT_LI]));
// chapter 5, vector calculus
// ── chapter E, lesson 1 ──
const FL = 'mm-vector-calculus.mm-flux';
// a wrong setting: judged (the chip says so, with its number), and the mission still open. `says` is a number, never a word:
// the recipes run on both editions
const TRY_FL = (id, sets, says, also = '1') => [...sets.map(([s, v]) => ['set', 'mm-fl-' + s, v]), SETTLED, ['until', `(p=>p.chip&&p.chip.text.includes('${says}')&&(${also}))(${PR})`, 1], NOT_YET(FL, id, `${sets}: ${says} ${also}`)];
// the question answered; its reveal, which leaves the ball tab open, finishes nothing
const OPEN_FL = [FRESH(FL), ANSWER(1), ['until', `${PR}.stage===2`, 8], NOT_YET(FL, null, 'the reveal')];
// ── chapter E, lesson 2 ──
const KEY_DV = 'mm-vector-calculus.mm-divergence';
const DV_SETTLED = ['until', 'document.getElementById("sim-canvas")._settled()', 3];
// (`late`: the side last. Every step is judged on the way, so the way must not cross a solution)
const AT_DV = (x, y, s, late) => { const q = [['set', 'mm-dv-s', s], ['set', 'mm-dv-x', x], ['set', 'mm-dv-y', y]]; return [...(late ? [q[1], q[2], q[0]] : q), DV_SETTLED]; };
// a wrong place: judged there, with the ratio `q` on the screen, and the mission still open
const TRY_DV = (id, x, y, s, q, late) => [...AT_DV(x, y, s, late), ['until', `(p=>p.tried&&p.hold!==${{ drain: 0, quiet: 1, seep: 2 }[id]}&&p.x===${x}&&p.y===${y}&&p.q===${q})(document.getElementById('sim-canvas')._probe())`, 1], NOT_YET(KEY_DV, id, `(${x}, ${y}), side ${s}`)];
// the controls wait; the question answered; its reveal finishes nothing
const OPEN_DV = [FRESH(KEY_DV), ['click', 'mm-dv-x-up'], ['until', "document.getElementById('sim-canvas')._probe().x===-1.1", 1], ANSWER(2),
  ['until', "document.getElementById('sim-canvas')._probe().rev>=4.2", 8], NOT_YET(KEY_DV, null, 'the reveal')];
// ── chapter E, lesson 4 ──
const CU = 'mm-vector-calculus.mm-curl';
// the loop's side first: the hub is held inside the picture by it
const PLACE = (s, x, y) => [['set', 'mm-cu-s', s], ['set', 'mm-cu-x', x], ['set', 'mm-cu-y', y]];
const FREE = [ANSWER(3), ['until', "document.getElementById('sim-canvas')._probe().stage==='free'", 20], NOT_YET(CU, null, 'the reveal')];
// ── chapter E, lesson 5 ──
const ST = 'mm-vector-calculus.mm-stokes-theorem';
// the answer (−0.85) and its reveal, 3 s: nothing is finished by them. The bag then is a = 1.00, h = 0.5
const REVEALED_ST = [FRESH(ST), ANSWER(2), ['until', 'document.getElementById("sim-canvas")._probe().rev===1', 5], NOT_YET(ST, null, 'the reveal, a = 1.00, h = 0.5')];
const BAG_ST = (a, h) => [['set', 'mm-st-a', a], ['set', 'mm-st-h', h]];
const SETTLED_ST = ['until', 'document.getElementById("sim-canvas")._settled()', 3];
// chapter 6, probability
// Mission recipes of mm-probability.mm-probability-density (chapter F, lesson 2), in the form of tests/missions/acad-math-methods.js.
// To merge: everything named PD_ and the entry go into that file; its helpers are repeated here under this lesson's own prefix, so
// that the file runs by itself and nothing clashes.
const PD_KEY = 'mm-probability.mm-probability-density';
const PD_CHECK = (id, what) => ['eval', `new Promise((ok, no) => {
  document.getElementById('sim-canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift', bubbles: true, cancelable: true }));
  setTimeout(() => { const g = Object.keys((state.missions || {})['${PD_KEY}'] || {})${id ? `.filter(k => k === '${id}')` : ''};
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250); })`];
const PD_NOW = id => ['until', `!!((state.missions||{})['${PD_KEY}']||{})['${id}']`, 1];
const PD_P = "document.getElementById('sim-canvas')._probe()";
const PD_SETTLED = ['until', "document.getElementById('sim-canvas')._settled()", 3];
// a wrong try: its numbers stand on the screen, it was judged, and the mission is still open
const PD_OPEN = (id, seen, what) => [PD_SETTLED, ['until', `(p=>p.okHold==null&&${seen})(${PD_P})`, 1], PD_CHECK(id, what)];
// the figure opens on the cart: its speed waits; the question answered (the first of four); its two falls finish nothing
const PD_FREE = [PD_CHECK(null, 'at the opening state'), ['click', 'mm-pd-v-dn'], ['until', `${PD_P}.v0===1.2`, 1], ['click', '.sk-predict .sk-opt:nth-of-type(1)'],
  ['until', `${PD_P}.stage==='free'`, 12], ['until', `${PD_P}.v0===2.4`, 1], PD_CHECK(null, 'the reveal')];
const PD_PEND = [['click', 'sk-mm-pd-pe'], ['until', `${PD_P}.tab==='pe'`, 1]];
// the handle i (0: the left one) to x cm, by way of a place 28 px to its left: the browser gives a page the finger only after some
// 15 px, so a way of less than 1 cm goes out and comes back, as a learner's finger does
const PD_HAND = (i, x) => ['drag', `(W,H,p)=>{const y=p.frame[3]+4;return [[p.h[${i}],y],[p.h[${i}]-28,y],[p.frame[0]+(${x}+10)/20*(p.frame[2]-p.frame[0]),y]];}`];
const PD_SPEED = v => ['set', 'mm-pd-v', v];
const PD_COLS = m => ['set', 'mm-pd-c', m];
const PD_QUARTER = [...PD_FREE, ...PD_PEND, PD_CHECK(null, 'the pendulum as it opens'),
  PD_HAND(1, 2), PD_HAND(0, -2), ...PD_OPEN(null, "p.v.join()==='-2,2'&&p.L===4&&p.q===13", '-2…2 cm'),
  PD_HAND(1, 10), PD_HAND(0, 8), ...PD_OPEN(null, "p.v.join()==='8,10'&&p.q===20", '8…10 cm'),
  PD_HAND(0, 7.2), ...PD_OPEN(null, "p.v.join()==='7.2,10'&&p.q===24", '7.2…10 cm'), PD_HAND(0, 6.6)];
// chapter 7, linear algebra
// Mission recipes of mm-linear-algebra.mm-determinant (chapter G, lesson 2), in the form of tests/missions/acad-math-methods.js.
// To merge: everything named DT_ and the entry go into that file; its helpers are repeated here under this lesson's own prefix, so
// that the file runs by itself and nothing clashes.
const DT_KEY = 'mm-linear-algebra.mm-determinant';
const DT_CHECK = (id, what) => ['eval', `new Promise((ok, no) => {
  document.getElementById('sim-canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift', bubbles: true, cancelable: true }));
  setTimeout(() => { const g = Object.keys((state.missions || {})['${DT_KEY}'] || {})${id ? `.filter(k => k === '${id}')` : ''};
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250); })`];
const DT_P = "document.getElementById('sim-canvas')._probe()";
const DT_SETTLED = ['until', "document.getElementById('sim-canvas')._settled()", 3];
// a wrong try: its numbers stand on the screen, it was judged, and no mission (or only not this one) is finished
const DT_OPEN = (id, seen, what) => [DT_SETTLED, ['until', `(p=>${seen})(${DT_P})`, 1], DT_CHECK(id, what)];
// the figure opens with a ship that waits: dragged before the answer it stays; the question answered (the second of four); the sailing finishes nothing
const DT_GO = (x, y) => ['drag', `(W,H,p)=>{const [a,b]=p.ship,X=p.x0+(${x})*p.s,Y=p.y0-(${y})*p.s,o=a>W/3?-30:30;return [[a,b],[a+o,b],[X,Y]];}`];
const DT_FREE = [DT_CHECK(null, 'at the opening state'), DT_GO(0, 3), ['until', `(p=>p.shut&&p.x===3&&p.y===-3&&p.a==null)(${DT_P})`, 1], ['click', '.sk-predict .sk-opt:nth-of-type(2)'],
  ['until', `${DT_P}.stage==='free'`, 12], ['until', `(p=>p.x===-1.5&&p.y===2.6&&p.A===400)(${DT_P})`, 1], DT_CHECK(null, 'the reveal')];
const DT_TWIN = [...DT_FREE, DT_GO(0.6, 0), ...DT_OPEN(null, 'p.a===3.6&&p.b===2.4', 'on the line, 3.6 and 2.4'),
  DT_GO(-0.6, 1.8), ...DT_OPEN(null, 'p.a===3&&p.b===4', 'the readings exchanged'),
  DT_GO(0.6, 1.8), ...DT_OPEN(null, 'p.a===4&&p.b===3&&p.tw[0]&&!p.tw[1]', 'one place'),
  DT_GO(0.4, 1.9), ...DT_OPEN(null, 'p.x===0.4&&p.tw[0][0]===0.4&&!p.tw[1]', 'a second place on the same side'), DT_GO(0.6, -1.8)];
const DT_HIDDEN = [...DT_FREE, DT_GO(0, 0.1), ...DT_OPEN(null, 'p.A===5970&&p.b===3', 'between the beacons, 3.0 km from both'),
  DT_GO(7, 2), ...DT_OPEN(null, 'p.A===1521', '1521 m²'), DT_GO(5, 0), ...DT_OPEN(null, 'p.d===0&&p.A==null&&p.b===2', 'on the line itself, 2.0 km from beacon 2'), DT_GO(7.4, 0.4)];
const DT_CIRCLE = [...DT_FREE, DT_GO(2, 3), ...DT_OPEN(null, 'p.A===410&&!p.ms.length', '410 m²'),
  DT_GO(0, 3), ...DT_OPEN(null, 'p.ms.length===1', 'one mark'), DT_GO(1, 3), ...DT_OPEN(null, 'p.A===401&&p.ms.length===1', '1.0 km from the first mark'),
  DT_GO(2.1, 2.1), ...DT_OPEN(null, 'p.ms.length===2', 'two marks'), DT_GO(-2.1, 2.1)];
// ── chapter G, lesson 5 ──
const DG = 'mm-linear-algebra.mm-diagonalization', PR_DG = 'document.getElementById("sim-canvas")._probe()';
// the answer and its reveal, 5 s on the screen at the figure's own pace: nothing is finished by them. The springs stay 100 and 100 N/m, at 60°
const REVEALED_DG = [FRESH(DG), ANSWER(2), ['until', `${PR_DG}.stage==='shown'`, 6], NOT_YET(DG, null, 'the reveal')];
const SPRING_DG = (k, b) => [['set', 'mm-dg-k', k], ['set', 'mm-dg-b', b]];
// the puck taken where it is and let go at (x, y) cm; and what is printed when it has been judged
const PULL_DG = (x, y) => ['drag', `(W,H,p,cv)=>{const g=cv._dbg(),X=v=>g.o[0]+v*g.cm,Y=v=>g.o[1]-v*g.cm;return [[X(p.at[0]),Y(p.at[1])],[X(${x}),Y(${y})]];}`];
const FOUND_DG = id => ['until', DONE(DG, id), 4];
const JUDGED_DG = (w, n) => ['until', `${PR_DG}.judged&&${PR_DG}.w==='${w}'&&${PR_DG}.n==='${n}'`, 4];
const OPEN_DG = (id, x, y, w, n, what) => [PULL_DG(x, y), JUDGED_DG(w, n), NOT_YET(DG, id, what)];
// chapter 8, Fourier
// Mission recipes of mm-fourier.mm-fourier-coefficients (chapter H, lesson 2), in the form of tests/missions/acad-math-methods.js.
// To merge: everything named FC_ and the entry go into that file; its helpers are repeated here under this lesson's own prefix, so
// that the file runs by itself and nothing clashes.
const FC_KEY = 'mm-fourier.mm-fourier-coefficients';
const FC_P = "document.getElementById('sim-canvas')._probe()";
const FC_CHECK = (id, what) => ['eval', `new Promise((ok, no) => setTimeout(() => { const g = Object.keys((state.missions || {})['${FC_KEY}'] || {})${id ? `.filter(k => k === '${id}')` : ''};
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250))`];
// a wrong try: its numbers stand on the screen, it was judged, and this mission (id null: none) is not finished
const FC_OPEN = (id, seen, what) => [['until', "document.getElementById('sim-canvas')._settled()", 3], ['until', `(p=>${seen})(${FC_P})`, 1], FC_CHECK(id, what)];
// the figure opens with the question, which the other tabs do not wait for; answered with its fourth option, the arrows turn (2.5 s) and nothing is finished
const FC_ANSWER = [FC_CHECK(null, 'at the opening state'), ['until', `(p=>p.shut&&p.stage==='ask')(${FC_P})`, 1], ['click', '.sk-predict .sk-opt:nth-of-type(4)'],
  ['until', `${FC_P}.stage==='free'`, 12], FC_CHECK(null, 'the reveal')];
// a handle taken and brought to a direction: i the plane (null: the box's)
const FC_DRAG = (i, d) => ['drag', i == null
  ? `(W,H,p)=>{const [x,y,r]=p.box,a=p.dir*Math.PI/180,b=${d}*Math.PI/180,m=(a+(((b-a)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)/2);return [[x+r*Math.cos(a),y-r*Math.sin(a)],[x+r*Math.cos(m),y-r*Math.sin(m)],[x+r*Math.cos(b),y-r*Math.sin(b)]];}`
  : `(W,H,p)=>{const [x,y,r]=p.pl[${i}],a=p.sh[${i - 1}]*Math.PI/180,b=${d}*Math.PI/180,m=(a+(((b-a)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)/2);return [[x+r*Math.cos(a),y-r*Math.sin(a)],[x+r*Math.cos(m),y-r*Math.sin(m)],[x+r*Math.cos(b),y-r*Math.sin(b)]];}`];
const FC_TONE = n => ['click', `mm-fc-n${n}`];
const FC_TAKE = ['click', 'mm-fc-take'];
const FC_NEW = ['click', 'mm-fc-new'];
// 1: every tone once in the direction 0° (tone 3 has nothing there); tones 1 and 3 alone; each 15° beside its arrow
const FC_EMPTY = [FC_CHECK(null, 'at the opening state'), ['click', 'sk-mm-fc-b'], ['until', `(p=>p.tab==='b'&&p.left==='100.0')(${FC_P})`, 1],
  ...[1, 2, 3, 4, 5, 6].flatMap(n => [FC_TONE(n), FC_TAKE]), ...FC_OPEN(null, "p.left==='64.9'&&p.tried===6", 'each tone once, at 0°'),
  FC_NEW, FC_TONE(1), FC_DRAG(null, 310), FC_TAKE, FC_TONE(3), FC_DRAG(null, 270), FC_TAKE, ...FC_OPEN(null, "p.left==='10.5'&&p.dir===270", 'tones 1 and 3 only'),
  FC_NEW, FC_TONE(1), FC_DRAG(null, 325), FC_TAKE, FC_TONE(3), FC_DRAG(null, 285), FC_TAKE, FC_TONE(5), FC_DRAG(null, 165), FC_TAKE, ...FC_OPEN(null, "p.left==='6.7'", 'each 15° beside'),
  FC_NEW, FC_DRAG(null, 150), FC_TAKE, FC_TONE(3), FC_DRAG(null, 270), FC_TAKE, FC_TONE(1), FC_DRAG(null, 310)];
// 2: where tone 2 fits first (4 with it, 5 against); where tone 4 alone fits; one step short; one where tone 5 alone fits
const FC_LATE = [...FC_ANSWER, ...[[35, '0,0,180'], [10, '180,0,90'], [80, '36,72,90'], [65, '144,72,0']].flatMap(([v, o]) =>
  [['set', 'mm-fc-d', v], ...FC_OPEN(null, `p.wv==='B'&&p.d===${v}&&p.off.join()==='${o}'`, `a delay of ${v} %`)]), ['set', 'mm-fc-d', 85]];
// 3: judged by the button alone. Tone 2 turned right over; both at 90°; spread evenly; tone 3 against and tone 2 at 45°; and the right shape before the button
const FC_LOW = [FC_CHECK(null, 'at the opening state'), ['click', 'sk-mm-fc-s'], ['until', `${FC_P}.tab==='s'`, 1],
  ...[[180, 0, '2.00'], [90, 90, '1.80'], [120, 240, '1.80'], [45, 180, '1.51']].flatMap(([a, b, v]) =>
    [FC_DRAG(1, a), FC_DRAG(2, b), ['until', `(p=>p.sh.join()==='${a},${b}'&&p.pk==null)(${FC_P})`, 1], ['click', 'mm-fc-ok'], ...FC_OPEN(null, `p.pk==='${v}'`, `the arrows at ${a}° and ${b}°`)]),
  FC_DRAG(1, 0), ['until', `(p=>p.sh.join()==='0,180'&&p.pk==null)(${FC_P})`, 1], FC_CHECK(null, 'the shape found, the button not pressed'), FC_DRAG(1, 90), FC_DRAG(1, 0)];
// ── chapter H, lesson 5 ──
const DD = 'mm-fourier.mm-dirac-delta', PR_DD = 'document.getElementById("sim-canvas")._probe()';
// the answer and its reveal (0.7 s of the figure's own time): nothing is finished by them
const REVEALED_DD = [FRESH(DD), ANSWER(2), ['until', `${PR_DD}.stage==='shown'`, 3], NOT_YET(DD, null, 'the reveal')];
const FOUND_DD = id => ['until', DONE(DD, id), 4];
// a push of so many ms, and the two shares that are printed for it
const PUSH_DD = ms => [['set', 'mm-dd-tau', ms], ['click', 'mm-dd-push']];
const WRONG_PUSH_DD = (ms, a, b) => [...PUSH_DD(ms), ['until', `${PR_DD}.judged&&${PR_DD}.a===${a}&&${PR_DD}.b===${b}`, 3], NOT_YET(DD, 'two', `a push of ${ms} ms`)];
// the kick i taken by its handle to a moment, and what is left when the kicks have run
const KICK_DD = (i, ms) => ['drag', `(W,H,p,cv)=>{const g=cv._dbg(),X=t=>g.x0+g.px*t;return [[X(p.ks[${i}]),g.hy],[X(${ms}),g.hy]];}`];
const RUN_DD = ['click', 'mm-dd-go'];
const WRONG_KICKS_DD = (id, ks, a) => [RUN_DD, ['until', `${PR_DD}.judged&&${PR_DD}.ks.join()==='0,${ks}'&&${PR_DD}.a===${a}`, 4], NOT_YET(DD, id, `kicks at 0, ${ks} ms`)];
const KICKS_DD = [...REVEALED_DD, ['click', 'sk-mm-dd-k']];

module.exports = [
  // ── one pendulum, four worlds: a run is timed from the first passage through
  // θ = 0 to the next one in the same direction (some 1¼ periods of the sim's clock)
  { sim: DA, missions: [
    // 1 collapse: four runs at the same amplitude in three worlds, at three lengths 0.10 m
    // apart (the least that counts), and the Π view: still open with one mass (B-23); a fifth
    // run at 2.0 kg finishes it. Short pendulums: 4 s of runs.
    // Every θ₀ up to 10° counts (11° does not): 6 of the slider's 116 positions
    { steps: [FRESH(DA), ['set', 'mm-da-amp', 8],
        ['click', 'sk-mm-da-jupiter'], ['set', 'mm-da-L', 0.3], ['click', 'mm-da-go'], RUNS(1),
        ['click', 'sk-mm-da-earth'], ['set', 'mm-da-L', 0.2], ['click', 'mm-da-go'], RUNS(2),
        ['click', 'sk-mm-da-mars'], ['set', 'mm-da-L', 0.1], ['click', 'mm-da-go'], RUNS(3),
        ['click', 'sk-mm-da-jupiter'], ['click', 'mm-da-go'], RUNS(4),
        ['click', 'mm-da-view'], NOT_YET(DA, 'collapse', 'one mass'),
        ['set', 'mm-da-m', 2], ['click', 'mm-da-go'], RUNS(5)],
      band: { slider: 'mm-da-amp', values: [5, 10] } },
    // 2 moon-clock: on the Moon L = 0.16 m (0.20 m, then four presses of L −): T = 1.977 s at 8°,
    // 1.976 … 1.978 s from 5° to 10°. (0.17 m gives 2.038 s; 0.15 and 0.18 m, 1.914 and 2.097 s,
    // miss 2.00 ± 0.04 s.) Every θ₀ up to 10° counts, 11° does not
    { steps: [FRESH(DA), ['click', 'sk-mm-da-moon'], ['set', 'mm-da-L', 0.2], ...times(4, ['click', 'mm-da-L-dn']),
        ['set', 'mm-da-amp', 8], ['click', 'mm-da-go'], RUNS(1)],
      band: { slider: 'mm-da-amp', values: [5, 10] } },
    // 3 amplitude: the question answered first -- it sets Earth, 1.00 m and 90° by itself, and
    // that must finish nothing (B-22). Then one amplitude of 60° or more, two worlds, two
    // lengths 0.10 m apart (0.09 m does not count): Earth 0.30 m and Jupiter 0.20 m.
    // Π = 7.42 at 90°, 6.74 at 60°, 8.63 at 120°; 59° does not count: 61 of the slider's 116 positions
    { steps: [FRESH(DA), ANSWER(2), NOT_YET(DA, null, 'the question answered (Earth, 1.00 m, 90°)'),
        ['set', 'mm-da-amp', 90],
        ['set', 'mm-da-L', 0.3], ['click', 'mm-da-go'], RUNS(1),
        ['click', 'sk-mm-da-jupiter'], ['set', 'mm-da-L', 0.2], ['click', 'mm-da-go'], RUNS(2)],
      band: { slider: 'mm-da-amp', values: [60, 120] } }] },

  // ── the derivative
  { sim: DV, missions: [
    // 1 straight: the point stays on 1.00 m; zoom from ×14.1 (1.15) up gives less than 1 %
    // (1.10 gives 1.034 %)
    { steps: [FRESH(DV), ['set', 'mm-dv-zoom', 2]], band: { slider: 'mm-dv-zoom', values: [1.15, 3] } },
    // 2 half-step (B-38(4)): the step let go at exactly +0.20 m, then at exactly +0.10 m, at
    // one point within 0.02 m of 1.00 m. First what must not finish it: +0.10 m alone (+0.11 m and
    // back); +0.20 m at 1.00 m, the
    // step back to +0.15 m, the point moved to 1.02 m (that starts it again), +0.10 m there.
    // Then at 1.02 m, the window's edge (1.03 m does not count): +0.20 m (gap 8.89 ms), +0.10 m
    // (2.32 ms). Every press lets the value go
    { steps: [FRESH(DV), ['click', 'mm-dv-dx-up'], ['click', 'mm-dv-dx-dn'], NOT_YET(DV, 'half-step', '+0.10 m alone'),
        ...times(10, ['click', 'mm-dv-dx-up']), ...times(5, ['click', 'mm-dv-dx-dn']),
        ...times(2, ['click', 'mm-dv-x0-up']), ...times(5, ['click', 'mm-dv-dx-dn']),
        NOT_YET(DV, 'half-step', '+0.10 m after the point moved'),
        ...times(10, ['click', 'mm-dv-dx-up']), ...times(9, ['click', 'mm-dv-dx-dn']),
        NOT_YET(DV, 'half-step', '+0.20 m, then +0.11 m'), ['click', 'mm-dv-dx-dn']],
      band: { open: 'exact nudge positions: the step at +0.20 m, then at +0.10 m, at one point of the five from 0.98 to 1.02 m (1.02 m, the edge, here)' } },
    // 3 corner: the ball; the point dragged on the map to the first bounce; ×10; the lens
    // panned so that the corner comes to the centre; ×100 (solved when the drag is let go)
    { steps: [FRESH(DV), ['click', 'sk-mm-dv-ball'],
      ['drag', '(W,H,p)=>{const M=p.map,X=v=>M.x0+(v-M.xmin)/(M.xmax-M.xmin)*(M.x1-M.x0);return [[p.pt.x,p.pt.y],[p.pt.x+10,p.pt.y],[X(p.bounces[0]),p.pt.y+20]];}'],
      ['set', 'mm-dv-zoom', 1],
      ['drag', '(W,H,p)=>{const L=p.lens,cx=L.x0+(p.bounces[0]-(p.x0-p.w))/(2*p.w)*(L.x1-L.x0),y=Math.round((L.y0+L.y1)/2);return [[cx,y],[cx+(cx<(L.x0+L.x1)/2?12:-12),y],[(L.x0+L.x1)/2,y]];}'],
      ['set', 'mm-dv-zoom', 2]],
      band: { drag: 4, r: 6 } }] },

  // ── the integral: the height slider is log10(h / km), 2.00 … 5.00 in 301 steps
  { sim: IN, missions: [
    // 1 one-slice (B-49): one slice, the force at its bottom, is mgh, off by h/R: between 4.5 %
    // and 5.5 % from 288 to 347 km. From the opening 400 km (+6.28 %), h − five times reaches
    // 354.8 km (+5.57 %, open), the sixth 346.7 km (+5.44 %)
    { steps: [FRESH(IN), ...times(5, ['click', 'mm-in-h-dn']), NOT_YET(IN, 'one-slice', '354.8 km, +5.57 %'),
        ['click', 'mm-in-h-dn']],
      band: { open: 'the nudge button: 2.46 … 2.54 (288.4 … 346.7 km), 9 of the slider\'s 301 positions; 2.54, the first from the opening, here, and 2.55 held open' } },
    // 2 geo: geostationary (the preset button, 35,790 km), the bottom rule: N = 67 slices give
    // +4.96 % (66: +5.04 %), and more do better (200: +1.63 %)
    { steps: [FRESH(IN), ['click', 'mm-in-geo'], ['set', 'mm-in-N', 120]], band: { slider: 'mm-in-N', values: [67, 200] } },
    // 3 midpoint: geostationary, the force at the middle of each slice: N = 8 gives −4.20 %
    // (7: −5.29 %; 11 is −2.36 % but more than ten)
    { steps: [FRESH(IN), ['click', 'mm-in-geo'], ['click', 'sk-mm-in-mid'], ...times(6, ['click', 'mm-in-N-up']),
        NOT_YET(IN, 'midpoint', 'N = 7, −5.29 %'), ['click', 'mm-in-N-up']],
      band: { open: 'the nudge button: N = 8, 9 and 10 finish it (3 of the slider\'s 200 positions); 8, the fewest, here, and 7 held open' } }] },

  // ── Taylor: the probe θ (0.5° steps) and the expansion point a (1° steps) are handles on the plot
  { sim: TY, missions: [
    // 1 fifteen (B-61): until it is solved the zone's ends are not tagged and the probe does not
    // snap to them, so the phone's way is θ −: 13.5° … 14.5° (0.931 … 1.075 %) are inside
    // 0.9–1.1 %. From 30°, the 30th press (15.0°, 1.152 %) leaves it open, the 31st (14.5°)
    // finishes it, and the 32nd stops on the zone's end, 14.0° (1.002 %)
    { steps: [FRESH(TY),
        // P3-R2-01: a sweep of the probe from 30° across the 1% zone, let go at 2.5°, finishes nothing
        ['drag', '(W,H,p)=>{' + XOF + 'const o=[];for(let t=30;t>=2.5;t-=0.25)o.push([X(t),p.probe.y]);return o;}'],
        NOT_YET(TY, 'fifteen', 'swept from 30° across the zone, let go at 2.5°'), ['set', 'mm-ty-th', 30],
        ...times(30, ['click', 'mm-ty-th-dn']), NOT_YET(TY, 'fifteen', '15.0°, 1.152 %'),
        ['click', 'mm-ty-th-dn'], NOW(TY, 'fifteen'), ['click', 'mm-ty-th-dn']],
      band: { open: 'the nudge button: 13.5°, 14.0° and 14.5° finish it (3 of the slider\'s 521 positions); 14.5°, the first from 30°, here, and 15.0° held open' } },
    // 2 ninety: order 5 reaches 100.7° (and 6, its even neighbour, adds nothing); 4 reaches 57.7°, 7 is too many
    { steps: [FRESH(TY), ['set', 'mm-ty-N', 5]], band: { slider: 'mm-ty-N', values: [5, 6] } },
    // 3 top: the ▲ of a (at 0°) dragged past the axis' 180°, to 195°: a stops at 180° (178–180°
    // finish it at order 1, 177° does not; nor does 180° at order 2)
    { steps: [FRESH(TY), ['drag', '(W,H,p)=>{' + XOF + 'return [[p.aPt.x,p.aPt.y],[X(195),p.aPt.y]];}']],
      band: { drag: 1, r: 6 } }] },

  // ── the true pendulum and the approximation: both timed over one period, as in DA
  { sim: SA, missions: [
    // 1 one-percent: 23° (from 20°, three presses of θ₀ +) gives a gap of 1.017 %; 22° 0.929 %;
    // 21° (0.846 %) and 24° (1.108 %) miss 0.9–1.1 %
    { steps: [FRESH(SA), ...times(3, ['click', 'mm-sa-amp-up']), ['click', 'mm-sa-go'], RUNS(1)],
      band: { open: 'the nudge button: 22° and 23° finish it (2 of the slider\'s 89 positions); 23° is set here' } },
    // 2 second-order: the question answered (it asks for 20° and 10°; on a fresh sim mission 1 is
    // the next one, and the ×2 and ×½ notches -- and their snap -- are there only for mission 2 or
    // for the question); a run at 20°, then the swinging bob taken and dragged to the ×½ notch,
    // where it snaps within 8 px, and let go: a run at 10°, the gap ×4.02
    { steps: [FRESH(SA), ANSWER(2), ['click', 'mm-sa-go'], RUNS(1),
        ['drag', '(W,H,p)=>{const r=10*Math.PI/180,x=p.pivot.x+p.side*p.Lpx*Math.sin(r),y=p.pivot.y+p.Lpx*Math.cos(r);return [[p.bob.x,p.bob.y],[x,y]];}'],
        RUNS(2)],
      // (along x the finger misses the notch by 6 px across the swing -- 4.7° unsnapped, and 12 px
      // does not snap; along y, at 10°, it would only slide along the string)
      band: { drag: 4, r: 6, axis: 'x' } },
    // 3 coefficient: three runs of 30° or less (20°, 10°, and the band's; 31° does not count) on a
    // quarter-metre pendulum (a run is 1.3 s, not 2.5 s: T/T₀ − 1 does not depend on L), then c₂
    // down by its nudge pair (B-71), exact steps of 0.0025, from 0.1000: the 13th press (0.0675)
    // leaves it open, the 14th (0.0650, the window's top; 0.0600 … 0.0650 finish it) finishes it
    { steps: [FRESH(SA), ['set', 'mm-sa-L', 0.25], ['click', 'mm-sa-go'], RUNS(1), ['set', 'mm-sa-amp', 10], ['click', 'mm-sa-go'], RUNS(2),
        ['set', 'mm-sa-amp', 25], ['click', 'mm-sa-go'], RUNS(3),
        // P3-R2-01: the model handle swept from c₂ = 0.100 across the window to the plot's floor finishes nothing
        ['drag', '(W,H,p)=>{const h=p.handle,o=[];for(let i=0;i<=80;i++)o.push([h.x,h.y+(p.plot.y1-h.y)*i/80]);return o;}'],
        NOT_YET(SA, 'coefficient', 'c₂ swept from 0.100 across the window, let go below it'), ['set', 'mm-sa-c2', 0.1],
        ...times(13, ['click', 'mm-sa-c2-dn']), NOT_YET(SA, 'coefficient', 'c₂ = 0.0675'), ['click', 'mm-sa-c2-dn']],
      band: { slider: 'mm-sa-amp', values: [2, 30] } }] },

  // ── the complex plane: z on a 0.01 grid (sliders −3 … 3, 601 positions each), z³ judged when
  // a gesture ends. Each root is met by the 3 × 3 grid points around it and no others
  // (calc/design-l1.js): no slider band can be 5 % of the travel, so every recipe brackets its
  // threshold by exact nudge presses (NOT_YET at the press before the last); mission 1, by the
  // loupe's drag, whose scale is a finger's (B-61)
  { sim: CP, missions: [
    // 1 bombelli: the question answered first (it changes nothing and arms nothing); a sweep of z
    // across the root 2 + i, let go at 2.6 + i, finishes nothing (P3-R2-01); Re z set to 1.90
    // (z³ misses by 1.44), then Re + eight times: 1.98 + 1.00i misses by 0.298 (open). Then as a
    // finger does it (B-61): from 1 + i a coarse drag of z to about 2.06 + 0.94i (z³ misses by
    // 1.29, open), and one drag in the loupe, which carries z³ onto the ring; it may end 6 px off
    { steps: [...OPENED(CP), ANSWER(3), ['key', 'ArrowRight'], ['key', 'ArrowLeft'], NOT_YET(CP, null, 'the question answered'),
        ['drag', '(W,H,p)=>{' + ZL + 'return [[p.handle.x,p.handle.y],[X(2),Y(1)],[X(2.6),Y(1)]];}'],
        AT('Math.hypot(P.z.re-2.6,P.z.im-1)<0.05', 'the sweep let go at 2.6 + i'), NOT_YET(CP, 'bombelli', 'swept across 2 + i, let go at 2.6 + i'),
        ['set', 'mm-cp-y', 1], ['set', 'mm-cp-x', 1.9], ...times(8, ['click', 'mm-cp-x-up']), NOT_YET(CP, 'bombelli', '1.98 + 1.00i, 0.298'),
        ['set', 'mm-cp-x', 1], COARSE(2.06, 0.94),
        AT('Math.hypot(P.z.re-2.06,P.z.im-0.94)<0.05', 'the coarse drag let go at 2.06 + 0.94i'), NOT_YET(CP, 'bombelli', 'the coarse drag alone'),
        LOUPE(2, 11)],
      band: { drag: 26, r: 6 } },
    // 2 second-root: a fresh sim set to −1.87 + 1.23i finishes mission 1 and not mission 2 in the
    // same judgement (found is read as it was); a sweep from there across 2 + i, let go at
    // 2.6 + i, finishes nothing; then Im z 0.90 and Re z 2.00 (1.47), Im + eight times: 2.00 + 0.98i
    // (0.299) is not pinned, the ninth, 2.00 + 0.99i (0.150), at least 1 from the first root, is --
    // and leaves the mission open: it asks for the third root (B-62). Then Im z −2.19 and Re z −0.13
    // (0.622), Im − twice: −0.13 − 2.21i (0.333) open, the third press, −0.13 − 2.22i (0.189), finishes it
    { steps: [...OPENED(CP), ['set', 'mm-cp-x', -1.87], ['set', 'mm-cp-y', 1.23], NOW(CP, 'bombelli'), NOT_YET(CP, 'second-root', 'the first root found'),
        ['key', 'ArrowRight'], ['key', 'ArrowLeft'], NOT_YET(CP, 'second-root', 'the found root again'),
        ['drag', '(W,H,p)=>{' + ZL + 'return [[p.handle.x,p.handle.y],[X(2),Y(1)],[X(2.6),Y(1)]];}'],
        AT('Math.hypot(P.z.re-2.6,P.z.im-1)<0.05', 'the sweep let go at 2.6 + i'), NOT_YET(CP, 'second-root', 'swept across 2 + i, let go at 2.6 + i'),
        ['set', 'mm-cp-y', 0.9], ['set', 'mm-cp-x', 2], ...times(8, ['click', 'mm-cp-y-up']), AT('P.found1===1', 'one root pinned at 2.00 + 0.98i'),
        ['click', 'mm-cp-y-up'], AT('P.found1===2', 'the second root pinned at 2.00 + 0.99i'), NOT_YET(CP, 'second-root', 'the second root found, the third not'),
        ['set', 'mm-cp-y', -2.19], ['set', 'mm-cp-x', -0.13], ...times(2, ['click', 'mm-cp-y-dn']), NOT_YET(CP, 'second-root', '−0.13 − 2.21i, 0.333'),
        ['click', 'mm-cp-y-dn']],
      band: { open: 'exact nudge positions: the 3 × 3 grid points about the third root, once two are found (9); −0.13 − 2.22i, the first from −0.13 − 2.19i, here, and −0.13 − 2.21i held open; the second root alone held open' } },
    // 3 minus-eight: z³ = −8 met at z = 1.00 + 1.73i in tab 1 finishes nothing (each mission its
    // own tab; z is moved off before the tab, whose change is judged too); tab 2 at −2 (the given real root, miss 0) finishes nothing; a sweep across
    // 1 + 1.73i, let go at 1 + 2.4i, nothing; Im z 1.70 (0.379), Im + once 1.71 (0.262) open,
    // twice 1.72 (0.144) finishes it
    { steps: [...OPENED(CP), ['set', 'mm-cp-y', 1.73], NOT_YET(CP, 'minus-eight', '1.00 + 1.73i in tab 1'),
        ['set', 'mm-cp-y', 1], ['click', 'sk-mm-cp-t2'], ['set', 'mm-cp-x', -2], ['set', 'mm-cp-y', 0], NOT_YET(CP, 'minus-eight', 'z = −2, the given root'),
        ['set', 'mm-cp-x', 1], ['set', 'mm-cp-y', 1],
        ['drag', '(W,H,p)=>{' + ZL + 'return [[p.handle.x,p.handle.y],[X(1),Y(1.73)],[X(1),Y(2.4)]];}'],
        AT('Math.hypot(P.z.re-1,P.z.im-2.4)<0.05', 'the sweep let go at 1 + 2.4i'), NOT_YET(CP, 'minus-eight', 'swept across 1 + 1.73i, let go at 1 + 2.4i'),
        ['set', 'mm-cp-x', 1], ['set', 'mm-cp-y', 1.7], ['click', 'mm-cp-y-up'], NOT_YET(CP, 'minus-eight', '1.00 + 1.71i, 0.262'),
        ['click', 'mm-cp-y-up']],
      band: { open: 'exact nudge positions: the 3 × 3 grid points about each of 1 ± 1.732i (18); 1.00 + 1.72i, the first from 1.00 + 1.70i, here, and 1.71 held open' } }] },

  // ── multiplication: w = |w|∠arg w on two sliders (|w| 0 … 2.5 by 0.01, 251 positions; arg w
  // −180° … 180° by 1°, 361), judged when a gesture ends; each mission in its own tab. Passing
  // positions (calc/design-l2.js): 29, 48 and 2 of 90,611 -- under 5 % of either slider's
  // travel, so every recipe brackets its threshold by exact nudge presses
  { sim: CM, missions: [
    // 1 match (|w − w₀| ≤ 0.05, w₀ = 1.5∠60°): the question answered (it sets 1.41∠135°, judged
    // after: 1.773, open); a sweep of the handle across w₀, let go at 2∠75° (0.674), nothing;
    // |w| 1.50 and arg 62° (0.052) open, arg − once, 61° (0.026), finishes it
    { steps: [...OPENED(CM), ANSWER(2), ['key', 'ArrowRight'], ['key', 'ArrowLeft'], AT('Math.abs(P.r-1.41)<1e-6&&P.a===135', 'the question answered sets 1.41∠135°'), NOT_YET(CM, null, 'the question answered, 1.41∠135°'),
        ['drag', '(W,H,p)=>{' + ZW + 'return [[p.handle.x,p.handle.y],R(1.5,60),R(2,75)];}'],
        AT('Math.abs(P.r-2)<0.03&&Math.abs(P.a-75)<1.5', 'the sweep let go at 2∠75°'), NOT_YET(CM, 'match', 'swept across w₀, let go at 2∠75°'),
        ['set', 'mm-cm-r', 1.5], ['set', 'mm-cm-a', 62], NOT_YET(CM, 'match', '1.50∠62°, 0.052'), ['click', 'mm-cm-a-dn']],
      band: { open: 'exact nudge positions: 29 of the 90,611 (|w| 1.45 … 1.55 at 60°, 1.46 … 1.54 at 59° and 61°); 1.50∠61°, from 62°, here, and 62° held open' } },
    // 2 minus-four (|w² + 4| ≤ 0.2): 2∠90° in tab 1 finishes nothing; ״פעמיים״ at 2∠88° (0.279)
    // open -- the tab itself judged; a sweep across 2i, let go at 2.4∠90° (1.76), nothing; back to
    // 2∠88° and arg + once, 89° (0.140), finishes it
    { steps: [...OPENED(CM), ['set', 'mm-cm-a', 90], ['set', 'mm-cm-r', 2], NOT_YET(CM, 'minus-four', '2∠90° in tab 1'),
        ['set', 'mm-cm-a', 88], ['click', 'sk-mm-cm-twice'], NOT_YET(CM, 'minus-four', '2∠88°, 0.279'),
        ['drag', '(W,H,p)=>{' + ZW + 'return [[p.handle.x,p.handle.y],R(2,90),R(2.4,90)];}'],
        AT('Math.abs(P.r-2.4)<0.05&&Math.abs(P.a-90)<1.5', 'the sweep let go at 2.4∠90°'), NOT_YET(CM, 'minus-four', 'swept across 2i, let go at 2.4∠90°'),
        ['set', 'mm-cm-a', 88], ['set', 'mm-cm-r', 2], NOT_YET(CM, 'minus-four', '2∠88° again'), ['click', 'mm-cm-a-up']],
      band: { open: 'exact nudge positions: 48 of the 90,611 (24 about each of ±90°); 2.00∠89°, from 88°, here, and 88° held open' } },
    // 3 spiral (|w⁸ − 0.5| ≤ 0.05, arg w 44° … 46°: 0.91∠45° and 0.92∠45° only, B-70): ״חזקות״; a sweep across 0.92∠45°, let go
    // at 0.6∠45°, nothing; the right length at the wrong angles -- 0.92∠90° (two turns), 0.92∠−45°
    // (clockwise) -- nothing; 0.92∠46° and 0.92∠44° (0.072 off the ring) open; 0.93∠45° (0.060)
    // open, |w| − once, 0.92 (0.013), finishes it
    { steps: [...OPENED(CM), ['click', 'sk-mm-cm-powers'],
        ['drag', '(W,H,p)=>{' + ZW + 'return [[p.handle.x,p.handle.y],R(0.92,45),R(0.6,45)];}'],
        AT('Math.abs(P.r-0.6)<0.02&&Math.abs(P.a-45)<1.5', 'the sweep let go at 0.6∠45°'), NOT_YET(CM, 'spiral', 'swept across 0.92∠45°, let go at 0.6∠45°'),
        ['set', 'mm-cm-a', 90], ['set', 'mm-cm-r', 0.92], NOT_YET(CM, 'spiral', '0.92∠90°, two turns'),
        ['set', 'mm-cm-a', -45], NOT_YET(CM, 'spiral', '0.92∠−45°, clockwise'),
        ['set', 'mm-cm-a', 46], NOT_YET(CM, 'spiral', '0.92∠46°, 0.072'), ['set', 'mm-cm-a', 44], NOT_YET(CM, 'spiral', '0.92∠44°, 0.072'),
        ['set', 'mm-cm-r', 0.93], ['set', 'mm-cm-a', 45], NOT_YET(CM, 'spiral', '0.93∠45°, 0.060'), ['click', 'mm-cm-r-dn']],
      band: { open: 'exact nudge positions: 2 of the 90,611 (|w| 0.91 or 0.92 at 45°); 0.92∠45°, from 0.93, here, and 0.93∠45°, 0.92∠44° and 0.92∠46° held open' } }] },

  // ── Euler's formula: the pad holds z = a + iθ (a across, θ up); the walk's N is 10^v,
  // v the slider mm-eu-N (0 … 3 in 301 steps); the series' order is mm-eu-n (0 … 20)
  { sim: EU, missions: [
    // 1 walk: θ = π (3.14 or 3.15), a = 0, and N steps of 1 + z/N within 0.01 of e^z = −1, by
    // the smallest N that does it (B-73): the walk lands at v = 2.70 (N = 501, miss 0.0099) and
    // at no other position of the slider. 2.69 (N = 490) misses by 0.0101; from 2.71 (N = 513)
    // up to the slider's end, 3.00 (N = 1000, 0.0049), the walk lands too, but so does the stop
    // before, and the mission stays open. First what must finish nothing: the question answered
    // (a = 0 and the sweep of θ from 0 to 10, which moves no slider); the pad dragged from θ = 1
    // up through θ = π (where it snaps, with N = 501, which passes there) and let go at 4.5
    // (P3-R2-01); N = 490; N = 1000; N = 513. From 2.69, N + gives 2.70.
    // The band: until round 3 this was {slider: 'mm-eu-N', values: [2.70, 3.00]}; B-73 takes 3.00
    // away and leaves the one position 2.70, 1 of 301 (0.3 % of the travel), which no slider band
    // may be (RULES.travel, 5 %): it is held by the nudge, as the missions of this file that a
    // slider band cannot hold are
    { steps: [FRESH(EU), ANSWER(3), NOT_YET(EU, null, 'the question answered (the sweep of θ)'),
        ['set', 'mm-eu-N', 2.70],
        ['drag', '(W,H,p)=>{const P=p.pad,Y=t=>P.y1-(t+10)/20*(P.y1-P.y0),o=[];for(let t=1;t<=4.5001;t+=0.05)o.push([p.padHandle.x,Y(t)]);return o;}'],
        ['until', `Math.abs(${PR}.th-4.5)<0.03&&${PR}.a===0`, 2], NOT_YET(EU, 'walk', 'the pad swept through θ = π with N = 501, let go at θ = 4.5'),
        ['set', 'mm-eu-N', 2.69], ['set', 'mm-eu-th', 3.14], NOT_YET(EU, 'walk', 'N = 490, a miss of 0.0101'),
        ['set', 'mm-eu-N', 3.00], NOT_YET(EU, 'walk', 'N = 1000 lands (0.0049), but so does the stop before, 977'),
        ['set', 'mm-eu-N', 2.71], NOT_YET(EU, 'walk', 'N = 513 lands (0.0097), but so does the stop before, 501'),
        ['set', 'mm-eu-N', 2.69], ['click', 'mm-eu-N-up'], NOW(EU, 'walk')],
      band: { open: 'the nudge button N + (or the + key): v = 2.70, N = 501, the smallest N that lands, finishes it at θ 3.14 or 3.15, and no other of the N slider\'s 301 positions does; 2.70, the first from 2.69, here, and 2.69, 2.71 and 3.00 held open' } },
    // 2 series: the same target with the series: order 10 misses by 0.0071 and order 9 by 0.0248,
    // so 10 is the smallest. Order 12 reaches it too but is not the smallest (11 already does),
    // and must not finish it. The order slider has 21 positions: 10 is the one
    { steps: [FRESH(EU), ['click', 'sk-mm-eu-series'], ['set', 'mm-eu-th', 3.14],
        ['set', 'mm-eu-n', 9], NOT_YET(EU, 'series', 'order 9, a miss of 0.0248'),
        ['set', 'mm-eu-n', 12], NOT_YET(EU, 'series', 'order 12 reaches it, but 11 does too'),
        ['set', 'mm-eu-n', 10]],
      band: { slider: 'mm-eu-n', values: [10, 10] } },
    // 3 minus-two: e^z = −2 within 0.05, at z ≈ ln 2 + iπ: a from 0.67 to 0.71 at θ 3.12 … 3.16
    // (19 points of the pad about π, and as many about −π, ±3π). The pad dragged through
    // (0.69, 3.14) and let go at (0.69, 4.5) finishes nothing (P3-R2-01); nor do (0.69, 3.10),
    // a miss of 0.083, and (0.66, 3.14), 0.065. From a = 0.66, a + gives 0.67: 0.046
    { steps: [FRESH(EU),
        ['drag', '(W,H,p)=>{const P=p.pad,X=a=>P.x0+(a+1.5)/3*(P.x1-P.x0),Y=t=>P.y1-(t+10)/20*(P.y1-P.y0),o=[[p.padHandle.x,p.padHandle.y]];for(let t=1;t<=4.5001;t+=0.05)o.push([X(0.69),Y(t)]);return o;}'],
        ['until', `Math.abs(${PR}.th-4.5)<0.03&&Math.abs(${PR}.a-0.69)<0.005`, 2], NOT_YET(EU, 'minus-two', 'the pad swept through (0.69, 3.14), let go at θ = 4.5'),
        ['set', 'mm-eu-a', 0.69], ['set', 'mm-eu-th', 3.1], NOT_YET(EU, 'minus-two', 'z = 0.69 + 3.10i, a miss of 0.083'),
        ['set', 'mm-eu-a', 0.66], ['set', 'mm-eu-th', 3.14], NOT_YET(EU, 'minus-two', 'z = 0.66 + 3.14i, a miss of 0.065'),
        ['click', 'mm-eu-a-up'], NOW(EU, 'minus-two')],
      band: { open: 'the nudge button a +: a from 0.67 to 0.71 finishes it at θ 3.12 … 3.16 (5 of the a slider\'s 301 positions, 5 of θ\'s 2001); 0.67, the first from 0.66, here, and 0.66 held open' } }] },

  // ── two speakers: the microphone's y on the 0.005-m grid (801 positions, nudges and keys),
  // A₂ in 0.05 steps (31 positions), the delay τ in 0.01 ms (151 positions, nudges and keys)
  { sim: PH, missions: [
    // 1 third: equal speakers, no delay, |A₁ + A₂| within 5 % of A₁: |y| 0.340 … 0.355 m (and
    // 0.720 … 0.735, 1.800 … 1.840), 0.350 gives 0.9908. What must finish nothing: the microphone
    // dragged from 0 across 0.35 m and let go at 0.60 m (P3-R2-01); the question answered, from
    // there with speaker 2 at half: its answer sets the question's scene (the microphone at the centre, equal speakers, τ = 0.37 ms), so that the
    // two arrows stand at right angles as the why says (B-79; Δφ = −90.6°, the sum 1.41 A₁);
    // 0.350 with that delay; 0.360 without it (0.940). From 0.360, y − gives 0.355
    { steps: [FRESH(PH),
        ['drag', '(W,H,p)=>{const o=[];for(let y=0;y<=0.6001;y+=0.005)o.push([p.lineX,p.y0px-y*p.pxPerM]);return o;}'],
        ['until', `Math.abs(${PR}.y-0.6)<0.003`, 2], NOT_YET(PH, 'third', 'the microphone swept across 0.35 m, let go at 0.60 m'),
        ['set', 'mm-ph-a2', 0.5], ANSWER(2), ['until', `Math.abs(${PR}.y)<0.001&&Math.abs(${PR}.a2-1)<0.001&&Math.abs(${PR}.tau-0.37)<0.005&&Math.abs(${PR}.dphi+90.6)<0.1`, 2],
        NOT_YET(PH, null, 'the question answered (the microphone at the centre, τ = 0.37 ms)'),
        ['set', 'mm-ph-y', 0.35], NOT_YET(PH, 'third', 'y = 0.350 m with τ = 0.37 ms'),
        ['set', 'mm-ph-y', 0.36], ['set', 'mm-ph-tau', 0], NOT_YET(PH, 'third', 'y = 0.360 m, 0.940 A₁'),
        ['click', 'mm-ph-y-dn'], NOW(PH, 'third')],
      band: { open: 'the nudge buttons (or ↑ ↓): |y| 0.340 … 0.355 m finish it at A₂ = 1 (4 of the y slider\'s 801 positions on each side, a band under 1 px of the line: no slider or drag band can hold it); 0.355, the first from 0.360, here, and 0.360 held open' } },
    // 2 half: A₂ = 0.50 (the one position of 0.48 … 0.52), no delay, |y| ≤ 0.8 m, the sum at most
    // 0.52 A₁: |y| 0.500 … 0.565 m, the floor 0.5000 A₁ at 0.530. Open: 0.530 with A₂ 0.55
    // (0.55 A₁) and with 0.45 (no position passes); 0.495 at 0.50 (0.5202). From 0.495, y + gives 0.500
    { steps: [FRESH(PH), ['set', 'mm-ph-y', 0.53], ['set', 'mm-ph-a2', 0.55], NOT_YET(PH, 'half', 'y = 0.530 m, A₂ = 0.55'),
        ['set', 'mm-ph-a2', 0.45], NOT_YET(PH, 'half', 'y = 0.530 m, A₂ = 0.45'),
        ['set', 'mm-ph-y', 0.495], ['set', 'mm-ph-a2', 0.5], NOT_YET(PH, 'half', 'y = 0.495 m, 0.5202 A₁'),
        ['click', 'mm-ph-y-up'], NOW(PH, 'half')],
      band: { open: 'the nudge buttons (or ↑ ↓): |y| 0.500 … 0.565 m finish it at A₂ = 0.50 (14 of the y slider\'s 801 positions on each side, under 4 px of the line); 0.500, the first from 0.495, here, and 0.495 held open' } },
    // 3 delay: equal speakers, the microphone at the centre (|y| ≤ 0.02 m), the sum at most
    // 0.10 A₁: τ 0.72 … 0.75 ms (0.73 gives 0.0226, 0.735 0.001). Open: 0.73 ms with y 0.03 m;
    // 0.76 ms (0.106) at the centre. From 0.76, τ − gives 0.75 (0.063)
    { steps: [FRESH(PH), ['set', 'mm-ph-y', 0.03], ['set', 'mm-ph-tau', 0.73], NOT_YET(PH, 'delay', 'τ = 0.73 ms, y = 0.030 m'),
        ['set', 'mm-ph-tau', 0.76], ['set', 'mm-ph-y', 0], NOT_YET(PH, 'delay', 'τ = 0.76 ms, 0.106 A₁'),
        ['click', 'mm-ph-tau-dn'], NOW(PH, 'delay')],
      band: { open: 'the nudge buttons (or ← →): τ 0.72 … 0.75 ms finish it (4 of the τ slider\'s 151 positions); 0.75, the first from 0.76, here, and 0.76 held open' } }] },
  // chapter C · mm-exponential-decay
  ...(() => {
  // ── chapter C (mm-differential-equations) ──
  const ED = 'mm-differential-equations.mm-exponential-decay';
  // ״פריקה״, then ״לסוף״: the run completed, its half-time and its remainder judged on the way
  const DISCHARGE = [['click', 'mm-ed-run'], ['click', 'mm-ed-run']];
  const RC = (R, C) => [['set', 'mm-ed-R', R], ['set', 'mm-ed-C', C]];

  return [
    // ── the capacitor: 32 of the 4,416 settings (R, C) halve every 2.0 ± 0.05 s, 20 leave 0.9–1.1 % after 10 s
    { sim: ED, missions: [
      // 1 product: ״פריקה״ pressed before the answer runs nothing; the answer's own two runs (20 kΩ, 100 μF) judge
      // nothing. RC = 2.0 s (1.386 s, the half-life taken for τ), 2.8 s (1.94 s) and 3.0 s (2.08 s) leave it open; from
      // 30 kΩ and 100 μF, R − once: 29 kΩ, 2.01 s
      { steps: [FRESH(ED), ['click', 'mm-ed-run'], NOT_YET(ED, null, 'the run button before the answer'), ANSWER(2),
          ['until', "document.getElementById('sim-canvas')._probe().rev===3", 15], NOT_YET(ED, null, 'the answer\'s own runs'),
          ...RC(20, 100), ...DISCHARGE, NOT_YET(ED, 'product', 'RC = 2.0 s, 1.39 s'),
          ...RC(28, 100), ...DISCHARGE, NOT_YET(ED, 'product', 'RC = 2.8 s, 1.94 s'),
          ...RC(30, 100), ...DISCHARGE, NOT_YET(ED, 'product', 'RC = 3.0 s, 2.08 s'),
          ['click', 'mm-ed-R-dn'], NOT_YET(ED, 'product', '29 kΩ set, not run'), ...DISCHARGE],
        band: { open: 'the nudge button: at 100 μF only 29 kΩ finishes it, at 50 μF 57 to 59 kΩ, 32 pairs (R, C) in all, RC from 2.82 to 2.95 s; 28 and 30 kΩ held open' } },
      // 2 percent: mission 1's setting (24 kΩ, 120 μF: 3.1 %), RC = 2.5 s (1.8 %) and RC = 2.0 s (0.67 %, ״after 5τ״)
      // leave it open; from there R + once, 21 kΩ (0.86 %), open, twice, 22 kΩ (1.06 %), finishes it
      { steps: [FRESH(ED), ANSWER(2), ...RC(24, 120), ...DISCHARGE, NOT_YET(ED, 'percent', 'RC = 2.88 s, 3.1 %'),
          ...RC(25, 100), ...DISCHARGE, NOT_YET(ED, 'percent', 'RC = 2.5 s, 1.8 %'),
          ...RC(20, 100), ...DISCHARGE, NOT_YET(ED, 'percent', 'RC = 2.0 s, 0.67 %'),
          ['click', 'mm-ed-R-up'], ...DISCHARGE, NOT_YET(ED, 'percent', '21 kΩ, 0.86 %'),
          ['click', 'mm-ed-R-up'], ...DISCHARGE],
        band: { open: 'the nudge button: at 100 μF only 22 kΩ finishes it, 20 pairs (R, C) in all, RC from 2.15 to 2.21 s; 21 kΩ held open' } },
      // 3 tail: needs no answer. The right slope with the probe at 30 s (110 % off), and at 400 s the slopes 100 s (38 %),
      // 33 s, 70 s (123 %) and 200 s (32 %) leave it open; at 400 s the slider's 136 … 150 s finish it (135 and 151 do not)
      { steps: [FRESH(ED), ['click', 'sk-mm-ed-silver'], ['set', 'mm-ed-ts', 30], ['set', 'mm-ed-Th', 143], NOT_YET(ED, null, '143 s through the point at 30 s'),
          ['set', 'mm-ed-Th', 100], ['set', 'mm-ed-ts', 400], NOT_YET(ED, null, '100 s'),
          ...[33, 70, 200, 135, 151].flatMap(v => [['set', 'mm-ed-Th', v], NOT_YET(ED, null, v + ' s')]),
          ['set', 'mm-ed-Th', 143]],
        band: { slider: 'mm-ed-Th', values: [136, 150] } }] },
  ];
  })(),
  // chapter C · mm-euler-method
  ...(() => {
  const EM = 'mm-differential-equations.mm-euler-method';
  // one run of the present tab, whole: ״הרצה״, then ״לסוף״
  const RUN = [['click', 'mm-em-run'], ['click', 'mm-em-run'], ['until', `${PR}.state==='done'`, 2]];
  // a setting tried and run, the mission still open; `cond` holds the probe to the value meant
  const TRY = (slider, i, id, cond, what) => [['set', slider, i], ...RUN, ['until', `(p=>${cond})(${PR})`, 1], NOT_YET(EM, id, what)];

  return [
    { sim: EM, missions: [
      // 1 tenth: |miss| at t = τ from 0.45 % to 0.55 %: Δt = 0.02 s alone (0.502 %). Open: 0.2 s, the
      // opening (5.22 %); 0.1 s, half the step (2.55 %); 0.05 s, for a miss that goes as Δt² (1.26 %);
      // 0.025 s (0.63 %) and 0.01 s (0.25 %), the neighbours. Set without a run it finishes nothing
      { steps: [FRESH(EM),
          ...TRY('mm-em-dt', 7, 'tenth', 'Math.abs(p.miss+0.05219)<1e-4', 'Δt = 0.2 s'),
          ...TRY('mm-em-dt', 6, 'tenth', 'Math.abs(p.miss+0.02553)<1e-4', 'Δt = 0.1 s'),
          ...TRY('mm-em-dt', 4, 'tenth', 'Math.abs(p.miss+0.01263)<1e-4', 'Δt = 0.05 s'),
          ...TRY('mm-em-dt', 2, 'tenth', 'Math.abs(p.miss+0.00628)<1e-4', 'Δt = 0.025 s'),
          ...TRY('mm-em-dt', 0, 'tenth', 'Math.abs(p.miss+0.00251)<1e-4', 'Δt = 0.01 s'),
          ['set', 'mm-em-dt', 1], NOT_YET(EM, 'tenth', 'Δt = 0.02 s, not run'), ...RUN, NOW(EM, 'tenth')],
        band: { slider: 'mm-em-dt', values: [1, 1] } },
      // 2 edge: |V| within 2 % of 8 V after six steps: Δt = 4 s alone. The slider ends at 1 s until the
      // question is answered; its answer plays 5 s and finishes nothing. Open: 2 s (0 V), 3 s (0.13 V),
      // 5 s (91 V), 6 s (512 V); and 0.01 s, whose six steps have hardly begun (7.76 V, 3 % off)
      { steps: [FRESH(EM), ['set', 'mm-em-dt', 14], ['until', `${PR}.iDt===11`, 1],
          ANSWER(4), ['until', `${PR}.state==='done'&&${PR}.iDt===15`, 8], NOT_YET(EM, null, 'the question answered, 5 s played'),
          ...TRY('mm-em-dt', 0, 'edge', 'Math.abs(p.v6-7.763)<1e-3', 'Δt = 0.01 s'),
          ...TRY('mm-em-dt', 12, 'edge', 'p.v6===0', 'Δt = 2 s'),
          ...TRY('mm-em-dt', 13, 'edge', 'p.v6===0.125', 'Δt = 3 s'),
          ...TRY('mm-em-dt', 15, 'edge', 'p.v6===91.125', 'Δt = 5 s'),
          ...TRY('mm-em-dt', 16, 'edge', 'p.v6===512', 'Δt = 6 s'),
          ['set', 'mm-em-dt', 14], NOT_YET(EM, 'edge', 'Δt = 4 s, not run'), ...RUN, NOW(EM, 'edge')],
        band: { slider: 'mm-em-dt', values: [14, 14] } },
      // 3 energy: E/E₀ ≤ 1.10 after one period, by Euler's rule: 500 (×1.082) or 1000 (×1.040) steps a
      // period. Open: 10 (×27.9), 20 (×6.57), 50 (×2.19), 100, the opening (×1.48), 200 (×1.22)
      { steps: [FRESH(EM), ['click', 'sk-mm-em-osc'],
          ...TRY('mm-em-n', 0, 'energy', 'Math.abs(p.E-27.866)<1e-3', '10 steps'),
          ...TRY('mm-em-n', 1, 'energy', 'Math.abs(p.E-6.570)<1e-3', '20 steps'),
          ...TRY('mm-em-n', 2, 'energy', 'Math.abs(p.E-2.189)<1e-3', '50 steps'),
          ...TRY('mm-em-n', 3, 'energy', 'Math.abs(p.E-1.483)<1e-3', '100 steps'),
          ...TRY('mm-em-n', 4, 'energy', 'Math.abs(p.E-1.218)<1e-3', '200 steps'),
          ['set', 'mm-em-n', 5], NOT_YET(EM, 'energy', '500 steps, not run'), ...RUN, NOW(EM, 'energy')],
        band: { slider: 'mm-em-n', values: [5, 6] } }] },
  ];
  })(),
  // chapter C · mm-harmonic-oscillator
  ...(() => {
  // ── chapter C, lesson 3 ──
  const HO = 'mm-differential-equations.mm-harmonic-oscillator';
  // a release, and the same button completes the run (the judging is at the second maximum)
  const GO = [['click', 'mm-ho-run'], ['click', 'mm-ho-run']];
  // the prediction answered, its two releases completed: nothing is judged by them (C-10)
  const OPEN = [FRESH(HO), ANSWER(3), ['click', 'mm-ho-run'], ['click', 'mm-ho-run'], NOT_YET(HO, null, 'the prediction\'s two releases')];
  // a start tried and refused
  const TRY = (x, v, id) => [...(x == null ? [] : [['set', 'mm-ho-x0', x]]), ['set', 'mm-ho-v0', v], ...GO, NOT_YET(HO, id, `x₀ = ${x == null ? '6.0 (locked)' : x} cm, v₀ = ${v} cm/s`)];
  // the plane on the canvas, from the probe: the start's handle to (its own Re, im)
  const DOWN = im => ['drag', `(W,H,p)=>[[p.hx,p.hy],[p.hx,p.oy-(${im})*p.s]]`];
  // mission 1 solved: x₀ is free from there on
  const FIRST = [...OPEN, ['set', 'mm-ho-v0', 80], ...GO, NOW(HO, 'amp')];

  const AMP = [...OPEN, ...TRY(null, 40, 'amp'), ...TRY(null, 60, 'amp'), ...TRY(null, 75, 'amp'), ['set', 'mm-ho-v0', 0], DOWN(-9.5), ...GO, NOW(HO, 'amp')];

  return [
    // ── the start chooses the arrow: x₀ and v₀, a release, A and φ measured from the run
    { sim: HO, missions: [
      // 1 amp: x₀ locked at 6.0 cm, A = 10.0 ± 0.1 cm: v₀ = +80 or −80 cm/s, the ends of the travel (the hand pulls the
      // start to the bottom of the plane and past it).
      // Open with 40 (7.21 cm: "4 cm are missing"), 60 (8.49) and 75 (9.60)
      { steps: AMP, band: { drag: AMP.findIndex(q => q[0] === 'drag'), r: 6, axis: 'y' } },
      // 2 late: φ between −100° and −80°, A = 4.0 ± 0.1 cm: v₀ = +40 with x₀ −0.5 … 0.5 cm.
      // Open with −40 (+90°, a lead), (4.0, 0) (0°) and (1.0, 40) (−76°)
      { steps: [...FIRST, ...TRY(0, -40, 'late'), ...TRY(4, 0, 'late'), ...TRY(1, 40, 'late'), ['set', 'mm-ho-x0', 0], ...GO, NOW(HO, 'late')],
        band: { slider: 'mm-ho-x0', values: [-0.5, 0.5] } },
      // 3 match (C-10: x₀ = −2.0 cm, v₀ = −50 cm/s; A within 0.3 cm and φ within 10°): with −50, x₀ −2.5 … −1.5 cm.
      // Open with the slope's sign (−2, +50), rest (−2, 0), the worked example (3, 40) and its three reflections
      { steps: [...FIRST, ...TRY(-2, 50, 'match'), ...TRY(-2, 0, 'match'), ...TRY(3, 40, 'match'), ...TRY(-3, 40, 'match'), ...TRY(3, -40, 'match'), ...TRY(-3, -40, 'match'),
          ['set', 'mm-ho-v0', -50], ['set', 'mm-ho-x0', -2], ...GO, NOW(HO, 'match')],
        band: { slider: 'mm-ho-x0', values: [-2.5, -1.5] } }] },
  ];
  })(),
  // chapter C · mm-damped-oscillator
  ...(() => {
  // ── chapter C, lesson 4 ──
  const DO = 'mm-differential-equations.mm-damped-oscillator';
  // the run button twice: ▶ and ⏭, a run and its end. After the answer the two runs of the reveal
  // are skipped in the same way; nothing is finished by them
  const RUN_DO = [['click', 'mm-do-run'], ['click', 'mm-do-run']];
  const REVEALED_DO = [FRESH(DO), ANSWER(3), ...RUN_DO, NOT_YET(DO, null, 'the reveal')];

  return [
    // ── one mass, one damping: runs are integrated, the roots are drawn beside them
    { sim: DO, missions: [
      // 1 half: the measured ratio of the second maximum to the first, 0.50 ± 0.02: γ = 1.1 (0.499).
      // Open: 1.0 (0.532), 1.2 (0.468). Judged on a run only. From 1.2, γ − gives 1.1
      { steps: [...REVEALED_DO, ['set', 'mm-do-g', 1], ...RUN_DO, NOT_YET(DO, 'half', 'γ = 1.0, ratio 0.532'),
          ['set', 'mm-do-g', 1.2], ...RUN_DO, NOT_YET(DO, 'half', 'γ = 1.2, ratio 0.468'),
          ['click', 'mm-do-g-dn'], NOT_YET(DO, 'half', 'γ = 1.1, not released yet'), ...RUN_DO, NOW(DO, 'half')],
        band: { open: 'the nudge buttons: one press from the opening γ = 1.0 (γ + ) or from 1.2 (γ −); only 1.1 of the slider\'s 151 positions gives a half' } },
      // 2 twin: a run (S-09) at a γ above 10 with the slow root within 0.1 of −5.0: γ 12.4 … 12.6.
      // Open: 5.0 (weak), 10.0 (−10), 12.3 (−5.14), 12.7 (−4.87). From 12.7, γ − gives 12.6 (−4.93), open until it is released
      { steps: [...REVEALED_DO, ['set', 'mm-do-g', 5], ...RUN_DO, NOT_YET(DO, 'twin', 'γ = 5.0'), ['set', 'mm-do-g', 10], ...RUN_DO, NOT_YET(DO, 'twin', 'γ = 10.0'),
          ['set', 'mm-do-g', 12.3], ...RUN_DO, NOT_YET(DO, 'twin', 'γ = 12.3, −5.14'), ['set', 'mm-do-g', 12.7], ...RUN_DO, NOT_YET(DO, 'twin', 'γ = 12.7, −4.87'),
          ['click', 'mm-do-g-dn'], NOT_YET(DO, 'twin', '12.6, not released yet'), ...RUN_DO, NOW(DO, 'twin')],
        band: { open: 'the nudge buttons: γ 12.4 … 12.6 finish it (3 of the slider\'s 151 positions); 12.6, the first from 12.7, here, and 12.7 and 12.3 held open' } },
      // 3 band: the measured entry into ±5% for good, 0.32 s as it is shown: γ 7.0 (0.290) … 7.7 (0.322).
      // Open: 10 (0.474), 6.9 (0.438: the overshoot leaves the strip), 7.8 (0.328). From 7.8, γ − gives 7.7
      { steps: [...REVEALED_DO, ['set', 'mm-do-g', 10], ...RUN_DO, NOT_YET(DO, 'band', 'γ = 10.0, 0.47 s'),
          ['set', 'mm-do-g', 6.9], ...RUN_DO, NOT_YET(DO, 'band', 'γ = 6.9, 0.44 s'), ['set', 'mm-do-g', 7.8], ...RUN_DO, NOT_YET(DO, 'band', 'γ = 7.8, 0.33 s'),
          ['click', 'mm-do-g-dn'], ...RUN_DO, NOW(DO, 'band')],
        band: { open: 'the nudge buttons: γ 7.0 … 7.7 finish it (8 of the slider\'s 151 positions, 4.7% of its travel); 7.7, the first from 7.8, here, and 7.8 and 6.9 held open' } }] },
  ];
  })(),
  // chapter C · mm-resonance
  ...(() => {
  // ── lesson 5 of chapter C: the driven oscillator ──
  const RE = 'mm-differential-equations.mm-resonance';
  // a run to its end (״הרצה״, then ״לסוף״), and its two measurements on the probe
  const RUN = (A, lag) => [['click', 'mm-re-run'], ['until', `${PR}.state==='run'`, 2], ['click', 'mm-re-run'],
    ['until', `${PR}.state==='done'&&Math.abs(${PR}.A-${A})<0.006*${A}&&Math.abs(${PR}.lag-${lag})<0.6`, 2]];
  // the prediction is answered; its two runs leave 2.64 and 2.66 cm, finish nothing, and free γ
  const REVEAL = [FRESH(RE), ['set', 'mm-re-g', 3], ['until', `${PR}.g===1&&${PR}.shut`, 2], ANSWER(3), ['until', `${PR}.stage===1`, 2], ['click', 'mm-re-run'],
    ['until', `${PR}.stage===3`, 4], ['click', 'mm-re-run'], ['until', `${PR}.stage===4&&Math.abs(${PR}.rev.a-2.643)<0.006&&Math.abs(${PR}.rev.b-2.661)<0.006`, 2],
    NOT_YET(RE, null, 'the prediction\'s two runs')];

  return [
    { sim: RE, missions: [
      // peak (S-14): the highest dot at γ = 3.0 from 8.9 to 9.2 rad/s, with a dot on each side of it. Wrong with 9.0 alone, then
      // at ω₀ itself (3.33 cm); after ״נקו את הגרף״ with 10, 8.5 and 9.3 (the highest), and with 9.0 at γ = 2.9
      { steps: [...REVEAL, ['set', 'mm-re-g', 3], ['set', 'mm-re-w', 9], ...RUN(3.492, 70.6), NOT_YET(RE, 'peak', 'ω = 9.0 alone'),
          ['set', 'mm-re-w', 10], ...RUN(3.333, 90), NOT_YET(RE, 'peak', 'ω = 9.0 and 10.0, none below'), ['click', 'mm-re-clear'],
          ...RUN(3.333, 90), NOT_YET(RE, 'peak', 'ω = 10.0, 3.33 cm'),
          ['set', 'mm-re-w', 8.5], ...RUN(3.447, 61.5), NOT_YET(RE, 'peak', 'ω = 8.5'), ['set', 'mm-re-g', 2.9], ['set', 'mm-re-w', 9], ...RUN(3.602, 70), NOT_YET(RE, 'peak', 'γ = 2.9, ω = 9.0'),
          ['set', 'mm-re-g', 3], ['set', 'mm-re-w', 9.3], ...RUN(3.483, 76.4), NOT_YET(RE, 'peak', 'ω = 9.3'),
          ['click', 'mm-re-w-dn'], NOT_YET(RE, 'peak', 'ω = 9.2 set, not run'), ...RUN(3.490, 74.5), NOW(RE, 'peak')],
        band: { open: 'the nudge button: ω from 8.9 to 9.2 at γ = 3.0, between two other dots, finishes it (4 of the ω slider\'s 181 positions); 9.2, the first from 9.3, here, and 9.3, 8.5 and 10.0 held open' } },
      // quarter: two runs at γ = 3.0, 45° ± 2° (7.3 … 7.5) and 135° ± 2° (13.2 … 13.7), in either order; one is not both; not at another γ
      { steps: [...REVEAL, ['set', 'mm-re-g', 3], ['set', 'mm-re-w', 10], ...RUN(3.333, 90), ['set', 'mm-re-w', 13.8], ...RUN(1.631, 137.5), ['until', `!${PR}.found.b`, 1],
          ['click', 'mm-re-w-dn'], ...RUN(1.664, 136.8), ['until', `!!${PR}.found.b`, 1], ['click', 'mm-re-clear'], NOT_YET(RE, 'quarter', '135° alone'),
          ['set', 'mm-re-w', 9.5], ['set', 'mm-re-g', 1], ...RUN(9.365, 62.8), ['set', 'mm-re-w', 7.6], ['set', 'mm-re-g', 3], ...RUN(3.218, 47.2), NOT_YET(RE, 'quarter', 'ω = 7.6, 47.2°'),
          ['click', 'mm-re-w-dn'], ...RUN(3.187, 45.8), NOW(RE, 'quarter')],
        band: { open: 'the nudge button: ω 7.3, 7.4 and 7.5, and 13.2 … 13.7, at γ = 3.0 (3 and 6 of the ω slider\'s 181 positions); 13.7 from 13.8 and 7.5 from 7.6 here, both held open one step before' } },
      // gain: Q = 10 at ω₀; wrong at γ = 1.0, 0.4 and 0.6, and at ω = 10.1
      { steps: [...REVEAL, ['set', 'mm-re-g', 1], ['set', 'mm-re-w', 10], ...RUN(9.98, 90), NOT_YET(RE, 'gain', 'γ = 1.0'), ['set', 'mm-re-g', 0.4], ...RUN(24.93, 90), NOT_YET(RE, 'gain', 'γ = 0.4'),
          ['set', 'mm-re-g', 0.6], ...RUN(16.62, 90), NOT_YET(RE, 'gain', 'γ = 0.6'), ['set', 'mm-re-g', 0.5], ['set', 'mm-re-w', 10.1], ...RUN(19.41, 101.2), NOT_YET(RE, 'gain', 'ω = 10.1'),
          ['click', 'mm-re-w-dn'], ...RUN(19.96, 90), NOW(RE, 'gain')],
        band: { open: 'the nudge button: ω = 9.9 and 10.0 at γ = 0.5, 9.7 and 10.3 at γ = 0.4, and 10.4 at γ = 0.3, the amplitude as it is shown (5 of the 8,869 settings); 10.0, the first from 10.1, here, and 10.1 held open' } }] },
  ];
  })(),
  // ── the two products of two arrows, on their board and in space
  { sim: DC, missions: [
    // pair: within 1.0 of (−5, 9) on the board: 45 settings, one patch, B 2.4 … 2.8 and θ 114 … 124°. Open with 61° (the shadow's
    // sign), −119° (the width's sign), 2.5 at 90°, 3.0 at 119° (1.7 off), and 2.6 at 125° (1.08 off), one press before
    { steps: [...OPEN, ...TRY(2.6, 61, 'pair'), ...TRY(2.6, -119, 'pair'), ...TRY(2.5, 90, 'pair'), ...TRY(3, 119, 'pair'), ['set', 'mm-dc-th', 125], ['set', 'mm-dc-b', 2.6],
        NOT_YET(DC, 'pair', 'B = 2.6 at 125°'), ['click', 'mm-dc-th-dn'], SETTLED, NOW(DC, 'pair')],
      band: { open: 'the nudge buttons: 2.5 and 2.6 at 114 … 124°, 2.4 and 2.7 at 115 … 123°, 2.8 at 117 … 121° finish it (45 settings); 2.6 at 124°, the first from 125°, here, and 125° held open' } },
    // shear: a length of 4.5 or more and 10.39 ± 0.4: from 4.5 at 34 … 36° or 144 … 146° to 5.0 at 30 … 32° or 148 … 150°. Open with
    // 4.5 at 60° (longer, the same direction), 4.5 at 90°, 4.5 at −35° (the sign), 3.0 at 120° (too short), and 4.4 at 36°, one press before
    { steps: [...OPEN, ...TRY(4.5, 60, 'shear'), ...TRY(4.5, 90, 'shear'), ...TRY(4.5, -35, 'shear'), ...TRY(3, 120, 'shear'), ['set', 'mm-dc-b', 4.4], ['set', 'mm-dc-th', 36],
        NOT_YET(DC, 'shear', 'B = 4.4 at 36°'), ['click', 'mm-dc-b-up'], SETTLED, NOW(DC, 'shear')],
      band: { open: 'the nudge buttons: 36 settings finish it, three angles on each side of 90° at every length from 4.5 to 5.0; 4.5 at 36°, the first from 4.4, here, and 4.4 held open' } },
    // aim: A×B along L within 8° (the 23 settings that pass are all at 0°): (0, 1 … 3, 0), (1, 1 … 3, 1), (−1, 0 … 3, −1) … Open with
    // (0, −2, 0) (180°: the hand), (2, 2, 0) (45°), (−1, 2, 0) (an aim at K: 41.8° from it, the least there is, and 18° from L) and (−3, 3, −2) (10.0°)
    { steps: [...OPEN, ['click', 'sk-mm-dc-s'], ...MISS(0, -2, 0), ...MISS(-1, 2, 0), ...MISS(2, 2, 0), ...MISS(-3, 3, -2), ['set', 'mm-dc-by', 0], ['set', 'mm-dc-bz', 0], ['set', 'mm-dc-bx', 0],
        NOT_YET(DC, 'aim', 'B = 0'), ['set', 'mm-dc-by', 2], NOW(DC, 'aim')],
      band: { slider: 'mm-dc-by', values: [1, 3] } }] },
  // ── how much of the area: sums over thin strips of a sphere and thin rings of a disc
  { sim: PS, missions: [
    // 1 half-disc: r/R 0.70 (49.0 %), 0.71 (50.4), 0.72 (51.8). Open: 0.50, half the radius (25 %); 0.75; 0.73; 0.69,
    // whose 47.6 % a whole percent would show as 48. From 0.69, r + gives 0.70
    { steps: [...OPEN_PS, ['click', 'sk-mm-ps-disc'], ...TRY_PS('half-disc', 'mm-ps-r', 0.5, '25.0'), ...TRY_PS('half-disc', 'mm-ps-r', 0.75, '56.3'),
        ...TRY_PS('half-disc', 'mm-ps-r', 0.73, '53.3'), ...TRY_PS('half-disc', 'mm-ps-r', 0.69, '47.6'),
        ['click', 'mm-ps-r-up'], SETTLED, NOW(PS, 'half-disc')],
      band: { open: 'the nudge buttons: r/R 0.70 … 0.72 finish it (3 of the slider\'s 86 positions); 0.70, the first from 0.69, here, and 0.69 and 0.73 held open' } },
    // 2 half-cell: θ 29° … 31° in the north, 149° … 151° in the south. Open: 45° (70.7 %), 60° (86.6 %), 28°, 32°, 152°.
    // From 152°, θ − gives 151° (48.5 %)
    { steps: [...OPEN_PS, ...TRY_PS('half-cell', 'mm-ps-th', 45, '70.7'), ...TRY_PS('half-cell', 'mm-ps-th', 60, '86.6'),
        ...TRY_PS('half-cell', 'mm-ps-th', 32, '53.0'), ...TRY_PS('half-cell', 'mm-ps-th', 28, '46.9'), ...TRY_PS('half-cell', 'mm-ps-th', 152, '46.9'),
        ['click', 'mm-ps-th-dn'], SETTLED, NOW(PS, 'half-cell')],
      band: { open: 'the nudge buttons: θ 29° … 31° and 149° … 151° finish it (6 of the slider\'s 171 positions); 151°, the first from 152°, here, and 28°, 32° and 152° held open' } },
    // 3 half-sphere: θ₁ 59° … 61°. Open: 45°, half of the angles (70.7 %); 30° (86.6 %); 58°; 62°. The same share in the
    // cell mode finishes nothing here. From 62°, θ₁ − gives 61° (48.5 %)
    { steps: [...OPEN_PS, ['set', 'mm-ps-th', 30], SETTLED, NOT_YET(PS, 'half-sphere', 'the cell at 30°'), ['click', 'mm-ps-band'],
        ...TRY_PS('half-sphere', 'mm-ps-t1', 45, '70.7'), ...TRY_PS('half-sphere', 'mm-ps-t1', 30, '86.6'),
        ...TRY_PS('half-sphere', 'mm-ps-t1', 58, '53.0'), ...TRY_PS('half-sphere', 'mm-ps-t1', 62, '46.9'),
        ['click', 'mm-ps-t1-dn'], SETTLED, NOW(PS, 'half-sphere')],
      band: { open: 'the nudge buttons: θ₁ 59° … 61° finish it (3 of the slider\'s 81 positions); 61°, the first from 62°, here, and 58° and 62° held open' } }] },
  // ── chapter D, lesson 3 · two cuts of one hill (from here to the last })(), into the common file) ──
  ...(() => {
  const PD = 'mm-vectors-fields.mm-partial-derivatives';
  const SETTLED = ['until', `document.getElementById('sim-canvas')._settled()`, 3];
  // the prediction is answered: its walk ends at 71 m east and 71 m north, +2.45 m, and finishes nothing
  const REVEAL = [FRESH(PD), ['set', 'mm-pd-x', 1.5], ['until', `${PR}.x===1&&${PR}.shut`, 2], ANSWER(2),
    ['until', `${PR}.rev!=null&&!${PR}.going&&Math.abs(${PR}.dH-2.4496)<0.001&&Math.abs(${PR}.dh-2.828)<0.002`, 6], NOT_YET(PD, null, 'the prediction\'s own step')];
  const CUT = [...REVEAL, ['click', 'sk-mm-pd-cut'], ['until', `${PR}.tab==='cut'`, 2]];
  const AT = (x, y) => [['set', 'mm-pd-x', x], ['set', 'mm-pd-y', y], ['until', `Math.abs(${PR}.x-(${x}))<1e-9&&Math.abs(${PR}.y-(${y}))<1e-9`, 2]];
  const STEP = (x, y) => [['set', 'mm-pd-dx', x], ['set', 'mm-pd-dy', y], ['until', `Math.abs(${PR}.dx-(${x}))<1e-6&&Math.abs(${PR}.dy-(${y}))<1e-6`, 2]];
  // a finger: the probe, or the tip of the step, taken and let go at a point of the map
  const PROBE = (x, y) => ['drag', `(W,H,p)=>[p.at,[p.map.x0+((${x})+2)*p.map.s,p.map.y0+(1.5-(${y}))*p.map.s]]`];
  const TIP = (dx, dy) => ['drag', `(W,H,p)=>[p.at,[p.map.x0+(0.3+(${dx})/1000)*p.map.s,p.map.y0+(0.225-(${dy})/1000)*p.map.s]]`];

  return [
    { sim: PD, missions: [
      // 1 east: ∂h/∂x within 10 of 0 and ∂h/∂y at least +100. Open: the high summit (−4, 0), (0.5, −0.5) (+80, +100), (1.5, 0.5) (+40, −20),
      // and (1.5, −0.24) (+10, +98). Done at x = 1.50 for y = −0.76 … −0.26: the band
      { steps: [...CUT, ...AT(1.6, 0.4), NOT_YET(PD, 'east', 'the high summit'), PROBE(0.5, -0.5), ['until', `Math.abs(${PR}.x-0.5)<0.05&&Math.abs(${PR}.y+0.5)<0.05`, 1], NOT_YET(PD, 'east', '(0.5, −0.5): +80, +100'),
          ['set', 'mm-pd-y', 0.5], ['set', 'mm-pd-x', 1.5], NOT_YET(PD, 'east', '(1.5, 0.5): +40, −20'), ['set', 'mm-pd-y', -0.24], NOT_YET(PD, 'east', '(1.5, −0.24): +10, +98'),
          ['set', 'mm-pd-y', -0.5], NOW(PD, 'east')],
        band: { slider: 'mm-pd-y', values: [-0.76, -0.26] } },
      // 2 pass: both within 10, and the west-east cut bends up. Open: (0, 0) (+20 east), both summits, (−0.02, −0.02) (+16 east). From
      // (−0.02, −0.02), two presses of x −: −0.06 (+8) is the first that finishes it (−0.04: +12)
      { steps: [...CUT, ...AT(0, 0), NOT_YET(PD, 'pass', '(0, 0): +20 east'), ...AT(1.6, 0.4), NOT_YET(PD, 'pass', 'the high summit'), ...AT(-1.48, -0.38), NOT_YET(PD, 'pass', 'the low summit'),
          ...AT(0, -0.02), ['click', 'mm-pd-x-dn'], SETTLED, NOT_YET(PD, 'pass', '(−0.02, −0.02): +16 east'),
          ['click', 'mm-pd-x-dn'], ['click', 'mm-pd-x-dn'], ['until', `Math.abs(${PR}.x+0.06)<1e-9`, 1], SETTLED, NOW(PD, 'pass')],
        band: { open: 'the nudge buttons and the arrow keys: 38 points of the sliders\' grid finish it, x from −0.16 to −0.04 and y from −0.10 to 0.04 (9 by 11 px on the map); (−0.06, −0.02) here, and (−0.02, −0.02) held open' } },
      // 3 level: 100 … 200 m from A, the height within 2.00 m of A's. Open: (80, 60) +5.3 m, (100, 100) +3.2 m, (110, 160) −3.4 m, (50, 70) 86 m long.
      // A finger moves the tip and does not finish it there; from (80, 80), +2.71 m, one press of dy + gives (80, 90), 120 m, +1.41 m
      { steps: [...REVEAL, ...STEP(80, 60), NOT_YET(PD, 'level', '(80, 60)'), ...STEP(100, 100), NOT_YET(PD, 'level', '(100, 100)'), ...STEP(110, 160), NOT_YET(PD, 'level', '(110, 160)'),
          ...STEP(50, 70), NOT_YET(PD, 'level', '(50, 70): 86 m'), TIP(150, 20), ['until', `Math.abs(${PR}.dx-150)<11&&Math.abs(${PR}.dy-20)<11`, 1], NOT_YET(PD, 'level', 'a finger at (150, 20)'),
          ...STEP(80, 80), NOT_YET(PD, 'level', '(80, 80)'), ['click', 'mm-pd-dy-up'], ['until', `Math.abs(${PR}.dy-90)<1e-6`, 1], SETTLED, NOW(PD, 'level')],
        band: { open: 'the nudge buttons and the arrow keys: 41 steps of the 10-m grid finish it, 20 to the north-east (60, 80 … 130, 150) and 21 to the south-west (−60, −80 … −120, −160); (80, 90) here, and (80, 80) held open' } }] },
  ];
  })(),
  { sim: GR, missions: [
    // 1 fog: before the answer the button, the slider and the tabs do nothing; the answer's own turn and the first
    // press of the button (which brings the fog down) judge nothing. The edges of the reading ״13%״, 40° and 62°,
    // the first degrees outside the band, 46° and 57°, and the steepest way down, −129°, leave it open, and so does
    // the right direction until the button is pressed. From 46° the button +1° finishes it
    { steps: [FRESH(GR), ['click', 'mm-gr-is'], ['click', 'sk-mm-gr-up'], NOT_YET(GR, null, 'the controls before the answer'), ANSWER(3),
        ['until', "document.getElementById('sim-canvas')._probe().stage==='still'", 20], ['click', 'mm-gr-is'], NOT_YET(GR, null, 'the button that brings the fog down'),
        ...[40, 62, 57, -129].flatMap(b => [...TURN(b), NOT_YET(GR, null, b + '°')]),
        ['set', 'mm-gr-b', 51], NOT_YET(GR, null, '51° set, not said'), ...TURN(46), NOT_YET(GR, null, '46°'),
        ['click', 'mm-gr-b-up'], ['click', 'mm-gr-is']],
      band: { open: 'the nudge buttons: 47° to 56° finish it, ten degrees of the arrow, 10 px of its tip on a phone; 46° and 57° held open' } },
    // 2 climb: 96 starts of the sliders' grid pass, (−0.10, −0.05) and (−0.10, 0.00) beside the pass among them. (0, −1) ends at the low summit, (0, 0) is only 109 m nearer to it,
    // (0.5, −0.5) is nearer to the high one, (−0.10, −0.10) goes by the pass and ends at the low one. At y = −1.00 x = 0.05 … 0.15 passes, and
    // (0.20, −1.30) of the brief too: the band is on y at x = 0.10
    { steps: [FRESH(GR), ANSWER(3), ['click', 'sk-mm-gr-up'],
        ...[[0, -1], [0, 0], [0.5, -0.5], [-0.1, -0.1]].flatMap(q => [['set', 'mm-gr-x', q[0]], ['set', 'mm-gr-y', q[1]], ...WALK, NOT_YET(GR, null, '(' + q + ')')]),
        ['set', 'mm-gr-x', 0.1], ['set', 'mm-gr-y', -1], NOT_YET(GR, null, '(0.10, -1.00) set, not walked'), ...WALK],
      band: { slider: 'mm-gr-y', values: [-1.5, -0.65] } },
    // 3 trail: 0° (20 %), 45° (14.1 %), 55° (11.5 %), 59° (10.3 %) are too steep, 67° (1.38 km) and 70° (1.52 km) too
    // long, 85° leaves the map; from 59° the button α + finishes it
    { steps: [FRESH(GR), ANSWER(3), ['click', 'sk-mm-gr-trail'], ...WALK, NOT_YET(GR, null, '0°'),
        ...[45, 55, 67, 70, 85, -59, -64, 59].flatMap(a => [['set', 'mm-gr-a', a], ...WALK, NOT_YET(GR, null, a + '°')]),
        ['click', 'mm-gr-a-up'], ...WALK],
      band: { open: 'the nudge buttons: 60° to 66° and −60° to −63° finish it, eleven positions; ±59°, 67° and −64° held open' } }] },
  // ── a road of three legs in two fields: the work is summed along it
  { sim: LI, missions: [
    // 1 zero: field b, |W| ≤ 0.2 J: 1 = (0, −0.1), 2 = (1, 0.6): 0.00. Open: the straight road (2.0),
    // (0, 0), (1, 1) (−2.0), and with the same point 1, y₂ = 0.5 (0.4) and 0.7 (−0.4)
    { steps: [...REVEALED_LI, ['set', 'mm-li-y', 0], NEXT_LI, ['set', 'mm-li-y', 1], ['set', 'mm-li-x', 1], NEXT_LI, ['set', 'mm-li-x', 0], NOT_YET(LI, 'zero', '(0, 0), (1, 1): −2.0 J'),
        ['set', 'mm-li-y', -0.4], ['set', 'mm-li-x', -0.1], NEXT_LI, ...AT_LI(0.8, 0.2), NOT_YET(LI, 'zero', 'the straight road, 2.0 J'),
        ['set', 'mm-li-x', 1], ['set', 'mm-li-y', 0.7], NEXT_LI, ...AT_LI(0, -0.1), NOT_YET(LI, 'zero', 'y₂ = 0.7, −0.4 J'),
        NEXT_LI, ['set', 'mm-li-y', 0.5], NOT_YET(LI, 'zero', 'y₂ = 0.5, 0.4 J'), ['set', 'mm-li-y', 0.6], NOW(LI, 'zero')],
      band: { slider: 'mm-li-y', values: [0.6, 0.6] } },
    // 2 ends: field a, B at 2 m or more from A with |W| ≤ 0.1 J, then point 1 or 2 moved by 0.5 m. The finger puts B
    // at (0, 0) (−2.0, open), at (−1.5, −0.7) (0.10, but 0.6 m from A, open) and at (1, 1) (0.00); then point 1 from
    // (2, −1) by 0.4 m (open) and to (0, y): any road will do. (2, 0.5) and 13 more points of the grid do as well
    { steps: [...REVEALED_LI, ['click', 'mm-li-fa'], DRAG_LI(3, 0, 0), NOT_YET(LI, 'ends', 'B = (0, 0), −2.0 J'), DRAG_LI(1, 1.6, -1), NOT_YET(LI, 'ends', 'another road to (0, 0)'),
        DRAG_LI(3, -1.5, -0.7), DRAG_LI(1, 0.6, -1), NOT_YET(LI, 'ends', 'B = (−1.5, −0.7), 0.6 m from A'), DRAG_LI(3, 1, 1), NOT_YET(LI, 'ends', 'B = (1, 1), the road not changed'),
        DRAG_LI(1, 0.2, -1), NOT_YET(LI, 'ends', 'point 1 moved by 0.4 m'), ...AT_LI(0, 0.6), NOW(LI, 'ends')],
      band: { slider: 'mm-li-y', values: [0.2, 1.5] } },
    // 3 loops: field b, two loops of 12 ± 0.5 J whose lengths differ by 2 m. 2 × 2 (16.0) and 1.5 × 2 clockwise (−12) are open;
    // 1.5 × 2.0 (12.0 J, 7.0 m) with 1 × 3 (12.0 J, 8.0 m) is open; 3.9 × 0.8 (12.5 J, 9.4 m) finishes it
    { steps: [...REVEALED_LI, ['click', 'sk-mm-li-l'], ...RECT_LI([[-1, -1], [1, -1], [1, 1], [-1, 1]]), NOT_YET(LI, 'loops', '2 × 2, 16.0 J'),
        ...RECT_LI([[-1, 1], [0.5, 1], [0.5, -1], [-1, -1]]), NOT_YET(LI, 'loops', '1.5 × 2.0 clockwise, −12.0 J'),
        ...RECT_LI([[-1, -1], [0.5, -1], [0.5, 1], [-1, 1]]), NOT_YET(LI, 'loops', 'one loop'),
        ...RECT_LI([[0, -1.5], [1, -1.5], [1, 1.5], [0, 1.5]]), NOT_YET(LI, 'loops', '7.0 and 8.0 m'),
        ...RECT_LI([[-1.9, -0.5], [2, -0.5], [2, 0.3]]), ...AT_LI(-1.9, 0.3), NOW(LI, 'loops')],
      band: { slider: 'mm-li-y', values: [0.2, 0.3] } }] },
  // ── a lamp of 60 W, a square frame, a closed ball: the flux as a sum of S·dA over the cells
  { sim: FL, missions: [
    // 1 sixth: 14 settings of 629: d 0.50 at 0° … 25° (10.00 … 10.36 W), d 0.55 at 40° … 75° (9.64 … 10.40). Open: 0.70 at 0°, where
    // the field at the middle times the area says 9.74 (6.58 W); 0.55 at 0° (8.97); 0.55 at 35° (9.49); 0.50 at 30° (10.52).
    // One recipe a mission: every setting is judged against the solid angle in work/ch5/sim1/gest.js
    { steps: [FRESH(FL), ...TRY_FL('sixth', [['d', 0.7]], '6.58 W'), ...TRY_FL('sixth', [['d', 0.55]], '8.97 W'), ...TRY_FL('sixth', [['t', 35]], '9.49 W'),
        ...TRY_FL('sixth', [['t', 30], ['d', 0.5]], '10.52 W'), ['set', 'mm-fl-t', 0], SETTLED, NOW(FL, 'sixth')],
      band: { slider: 'mm-fl-t', values: [0, 25] } },
    // 2 nine: d = R/2, one place for each of the 8 radii. Open: (0.50, 0.30), 16; (0.50, 0.20), 5.4; (0.50, 1.00), 9.0 with the lamp outside;
    // (0.50, 0.50), the lamp on the skin, where nothing is judged
    { steps: [...OPEN_FL, ...TRY_FL('nine', [['c', 1]], '9.0', '!p.q.inside'), ...TRY_FL('nine', [['c', 0.5]], '', '!p.q.b'), ...TRY_FL('nine', [['c', 0.3]], '16.0'),
        ...TRY_FL('nine', [['c', 0.2]], '5.4'), ['set', 'mm-fl-c', 0.25], SETTLED, NOW(FL, 'nine')],
      band: { slider: 'mm-fl-c', values: [0.25, 0.25], exact: 'the ratio leaves 8 … 10 within one step of 0.05 m: 5.4 and 16.0 beside it; the − and + buttons move one step' } },
    // 3 tenth: 13 settings, d/R 1.61 … 1.72, at least one for each radius. Open: (0.60, 1.20), 4.02 W; (0.60, 0.90), 7.64; (0.90, 1.40), 7.02; (0.90, 1.60), 5.20.
    // Until ״nine״ is found the chip speaks of it: here the number is read from the readout
    { steps: [...OPEN_FL, ['set', 'mm-fl-R', 0.6], ...[[1.2, 4.02], [0.9, 7.64]].flatMap(([d, w]) => [['set', 'mm-fl-c', d], SETTLED, ['until', `Math.abs(${PR}.q.b.I-${w})<0.006`, 1], NOT_YET(FL, 'tenth', `0.60, ${d}`)]),
        ['set', 'mm-fl-R', 0.9], ...[[1.4, 7.02], [1.6, 5.2]].flatMap(([d, w]) => [['set', 'mm-fl-c', d], SETTLED, ['until', `Math.abs(${PR}.q.b.I-${w})<0.006`, 1], NOT_YET(FL, 'tenth', `0.90, ${d}`)]),
        ['set', 'mm-fl-c', 1.5], SETTLED, NOW(FL, 'tenth')],
      band: { slider: 'mm-fl-c', values: [1.45, 1.55] } }] },
  // ── a box of water in the pool: the flux out of it per volume
  { sim: KEY_DV, missions: [
    // 1 drain: 127 places pass (side 0.2 to 0.6). Open: half of the box beside the drain (−58.4), the drain in a box of 1.0
    // (−35.0), the grate (99.5), and (0.35, −0.80), −78.0; from there x − finishes it at (0.30, −0.80)
    { steps: [...OPEN_DV, ...TRY_DV('drain', -1.1, 0.5, 0.2, 99.5), ...TRY_DV('drain', 0.4, -0.7, 0.2, -58.4), ...TRY_DV('drain', 0.1, -0.7, 1, -35),
        ...TRY_DV('drain', 0.35, -0.8, 0.2, -78, true), ['click', 'mm-dv-x-dn'], DV_SETTLED, NOW(KEY_DV, 'drain')],
      band: { open: 'the nudge buttons and the hand: at side 0.2, 77 places of 0.05 m finish it, half a metre across; (0.30, -0.80), its edge, here, and (0.35, -0.80) held open' } },
    // 2 quiet: 1085 places pass. Open: the middle of the grate (0.24 cm/s), fast water at the drain's edge (−58.4), slow water
    // (0, 0.80), the prediction's own place (1.06 cm/s), and (−0.35, 0.00) with side 1.2: 1.41 cm/s and 0.4, but its quarters are 25.3 and −23.8
    { steps: [...OPEN_DV, ...TRY_DV('quiet', -1.1, 0.5, 0.2, 99.5), ...TRY_DV('quiet', 0.4, -0.7, 0.2, -58.4), ...TRY_DV('quiet', 0, 0.8, 0.2, 0),
        ...TRY_DV('quiet', -1.1, 1.15, 0.4, 0), ...TRY_DV('quiet', -0.35, 0, 1.2, 0.4), ...AT_DV(-0.6, 0.3, 0.2), NOW(KEY_DV, 'quiet')],
      band: { slider: 'mm-dv-y', values: [0, 0.4] } },
    // 3 seep: 1855 places pass (side 0.2 to 1.4). Open: the grate's edge, 11.3 with quarters 0, 41.1, 0, 4.0; the seep's own edge, 11.1
    // with a quarter of 7.3; the empty place (0, 0.80); the whole seep in a box of 1.6
    { steps: [...OPEN_DV, ...TRY_DV('seep', -1.6, 0.3, 0.4, 11.3), ...TRY_DV('seep', 0, 0.8, 0.4, 0), ...TRY_DV('seep', 1.5, 0.7, 1, 11.1),
        ...TRY_DV('seep', 1.2, 0.45, 1.6, 9.8), ...AT_DV(1.2, 0.4, 0.4), NOW(KEY_DV, 'seep')],
      band: { slider: 'mm-dv-y', values: [0.1, 0.8] } }] },
  // ── chapter E, lesson 3 · walls that cancel (from here to the last })(), into the common file) ──
  ...(() => {
  const GT = 'mm-vector-calculus.mm-gauss-theorem';
  const SETTLED = ['until', `document.getElementById('sim-canvas')._settled()`, 3];
  const XY = i => `[p.map.x0+${i % 8 + 0.5}*p.map.t,p.map.y0+${Math.floor(i / 8) + 0.5}*p.map.t]`;
  const TAP = i => ['tap', `(W,H,p)=>${XY(i)}`];
  const RUN = (a, b) => ['drag', `(W,H,p)=>[${XY(a)},${XY(b)}]`];
  const RIM = v => ['until', `Math.abs(${PR}.rim-(${v}))<0.06&&Math.abs(${PR}.rim-${PR}.tiles)<1e-9`, 2];
  // shut before the answer, the buttons too, with 12 tiles marked; then tile 9 is unmarked, 33.56 L/s through the rim, and nothing is finished
  const REVEAL = [FRESH(GT), ['click', 'mm-gt-all'], TAP(30), ['until', `${PR}.shut&&${PR}.n===12`, 1], ANSWER(4),
    ['until', `${PR}.n===11`, 6], RIM(33.56), NOT_YET(GT, null, 'the prediction\'s own region')];
  const CLEAR = [['click', 'mm-gt-clear'], ['until', `${PR}.n===0`, 1]];
  return [
    { sim: GT, missions: [
      // 1 fifteen: the whole grate, and 14 … 16 L/s through the rim. Open: the drain's four alone (−35), the grate with one tile of the drain
      // (28.3) and with its two lower ones (18.8). A finger's run over the drain's lower row, whose end may be 15 px off
      { steps: [...REVEAL, ...CLEAR, RUN(27, 28), RUN(35, 36), RIM(-35), NOT_YET(GT, 'fifteen', 'the drain alone'),
          ...CLEAR, RUN(9, 10), RUN(17, 18), RIM(50), TAP(36), RIM(28.3), NOT_YET(GT, 'fifteen', 'the grate and one tile of the drain: 28.3'),
          TAP(35), RIM(18.84), NOT_YET(GT, 'fifteen', 'the grate and the two lower tiles of the drain: 18.8'), TAP(35), TAP(36),
          RUN(27, 28), NOT_YET(GT, 'fifteen', 'the grate and the two upper tiles of the drain: 46.2'), RUN(35, 36), RIM(15), NOW(GT, 'fifteen')],
        band: { drag: 29, r: 15 } },
      // 2 zero: within 1 L/s of 0, with a tile that gives more than 5. Open: a region without a source (0.0), a tile of the seep with one of the
      // drain (3.1 − 3.1 = 0.0), two tiles of the grate (32.9). By the keys: 10 with 35 (8.6 − 9.5)
      { steps: [...REVEAL, ...CLEAR, RUN(40, 47), RIM(0), NOT_YET(GT, 'zero', 'no source inside'), ...CLEAR, TAP(22), TAP(28), RIM(0), NOT_YET(GT, 'zero', 'a source of 3.1 only'),
          ...CLEAR, TAP(9), TAP(17), RIM(32.87), NOT_YET(GT, 'zero', 'two tiles of the grate'), ...CLEAR, TAP(35), RIM(-9.46), NOT_YET(GT, 'zero', 'one tile of the drain'),
          TAP(10), RIM(-0.9), NOW(GT, 'zero')],
        band: { drag: 30, r: 15 } },
      // 3 most: more than 70 L/s. Open: the whole pool (40.0), the grate and the four strongest tiles of the seep (62.3), all but one tile of the drain
      // (49.5). All but the two lower ones, 71.2, finishes it; the second is unmarked by the keys
      { steps: [...REVEAL, ...CLEAR, RUN(9, 10), RUN(17, 18), RUN(13, 14), RUN(21, 22), RIM(62.3), NOT_YET(GT, 'most', 'the grate and four tiles of the seep'),
          ['click', 'mm-gt-all'], RIM(40), NOT_YET(GT, 'most', 'the whole pool'), TAP(35), RIM(49.46), NOT_YET(GT, 'most', 'all but tile 35'),
          ['key', 'ArrowRight'], ['key', 'Enter'], ['until', `${PR}.cur===36&&${PR}.n===46`, 1], SETTLED, RIM(71.16), NOW(GT, 'most')],
        band: { open: 'a threshold: 779 choices among the 22 tiles that have a flux finish it, and any tile without one may be added; all but 35 and 36 here (71.2), all but the four of the drain gives the most (75.0)' } }] },
  ];
  })(),
  { sim: CU, missions: [
    // 1 half: the channel is open before the answer; in the vortex the wheel is held. y = 0.50 (0.15 rad/s: 0.30 is there the
    // curl, not the wheel), 0.85 (0.255), 1.15 (0.345) and −1.00 (clockwise) leave it open; 0.90 … 1.10 finish it, at any x
    { steps: [FRESH(CU), ['click', 'mm-cu-y-up'], ['click', 'sk-mm-cu-ch'], NOT_YET(CU, null, 'the channel as it opens'),
        ...[0.5, 0.85, 1.15, -1].flatMap(y => [...PLACE(0.4, 0, y), NOT_YET(CU, null, 'y = ' + y)]), ...PLACE(0.4, -1, 1), NOW(CU, 'half')],
      band: { slider: 'mm-cu-y', values: [0.9, 1.1] } },
    // 2 ride: (1.00, 0): 0.50 m/s; (0.50, 0): 1.00 m/s, but 0.99 rad/s; (0.30, 0): 0.60 m/s, but 2.00 rad/s; (0.85, 0): 0.59 m/s.
    // On the line y = 0 x = 0.55 … 0.80 finish it, with any loop
    { steps: [FRESH(CU), ...FREE, ...[[1, 0], [0.5, 0], [0.3, 0], [0.85, 0]].flatMap(q => [...PLACE(0.2, ...q), NOT_YET(CU, null, '(' + q + ')')]), ...PLACE(0.4, 0.7, 0), NOW(CU, 'ride')],
      band: { slider: 'mm-cu-x', values: [0.55, 0.8] } },
    // 3 ring: side 0.8 at (0, 0): 2.49 m²/s; side 1.0: 3.14, but 0.99 rad/s in the middle of its sides; side 1.4 at (1.30, 0): 0.00, it
    // does not go round. At (0, 0) every side from 1.2 finishes it, and so does side 2.0 at (0.30, 0)
    { steps: [FRESH(CU), ...FREE, ...[[0.8, 0, 0], [1, 0, 0]].flatMap(q => [...PLACE(...q), NOT_YET(CU, 'ring', 'side ' + q[0] + ' at (0, 0)')]),
        ['set', 'mm-cu-x', 1.3], ['set', 'mm-cu-s', 1.4], NOT_YET(CU, 'ring', 'side 1.4 at (1.30, 0)'), ...PLACE(2, 0.3, 0), NOW(CU, 'ring'), ...PLACE(1.2, 0, 0)],
      band: { slider: 'mm-cu-s', values: [1.2, 2.4] } }] },
  // ── a bag on a ring in water that is stirred from above: two sums, along the ring and over the bag
  { sim: ST, missions: [
    // 1 back: 1.0 m²/s or more against the normal: (0.50, 1.0) gives 1.39, and (0.50, −1.5) 1.58.
    // Open: (1.00, 1.0) 0.35, (0.50, 0.5) 0.02, (0.50, −1.0) 0.49, (0.50, 0.9) 0.99
    { steps: [...REVEALED_ST, ['set', 'mm-st-h', 1], NOT_YET(ST, 'back', '(1.00, 1.0): 0.35'), ['set', 'mm-st-h', 0.5], ['set', 'mm-st-a', 0.5], NOT_YET(ST, 'back', '(0.50, 0.5): 0.02'),
        ['set', 'mm-st-h', -1], NOT_YET(ST, 'back', '(0.50, −1.0): 0.49'), ['set', 'mm-st-h', 0.9], NOT_YET(ST, 'back', '(0.50, 0.9): 0.99'), ['set', 'mm-st-h', 1], NOW(ST, 'back')],
      band: { slider: 'mm-st-h', values: [1, 1.5] } },
    // 2 halfring: a flux of 2.9 to 3.4 through a bag 0.5 m high or more: a from 0.68 to 0.73, h up or down.
    // Open: (0.50, 0.5) 1.57, a quarter; (1.00, 1.5) 6.28; (0.70, 0.3) too shallow; (0.67, 0.5) 2.82; (0.74, 0.5) 3.44
    { steps: [...REVEALED_ST, ['set', 'mm-st-h', 1.5], NOT_YET(ST, 'halfring', '(1.00, 1.5): 6.28'), ...BAG_ST(0.5, 0.5), NOT_YET(ST, 'halfring', '(0.50, 0.5): 1.57'),
        ['set', 'mm-st-h', 0.3], ['set', 'mm-st-a', 0.7], NOT_YET(ST, 'halfring', '(0.70, 0.3): too shallow'), ['set', 'mm-st-a', 0.74], ['set', 'mm-st-h', -0.5], NOT_YET(ST, 'halfring', '(0.74, −0.5): 3.44'),
        ['set', 'mm-st-a', 0.66], ['click', 'mm-st-a-up'], SETTLED_ST, NOT_YET(ST, 'halfring', 'a button to (0.67, −0.5): 2.82'), ['set', 'mm-st-a', 0.7], NOW(ST, 'halfring')],
      band: { slider: 'mm-st-a', values: [0.68, 0.73] } },
    // 3 closed: 6 m² of net or more and a flux under 0.3: (0.15, ±1.4), a from 0.10 to 0.21 with h of 1.4 or 1.5, up or down.
    // Open: (0.20, 1.2) 0.25 but 4.65 m²; (0.30, 1.5) 7.35 m² but 0.57; (0.22, 1.5) 0.30
    { steps: [...REVEALED_ST, ['set', 'mm-st-h', 1.2], ['set', 'mm-st-a', 0.2], NOT_YET(ST, 'closed', '(0.20, 1.2): 4.65 m²'), ['set', 'mm-st-a', 0.3], ['set', 'mm-st-h', 1.5], NOT_YET(ST, 'closed', '(0.30, 1.5): 0.57'),
        ['set', 'mm-st-a', 0.22], NOT_YET(ST, 'closed', '(0.22, 1.5): 0.30'), ['set', 'mm-st-h', -1.4], NOT_YET(ST, 'closed', '(0.22, −1.4): 0.30'), ['set', 'mm-st-a', 0.15], NOW(ST, 'closed')],
      band: { slider: 'mm-st-a', values: [0.1, 0.21] } }] },
  // ── chapter F, lesson 1 · a board on its beam, two errors (from here to the last })(), into the common file) ──
  ...(() => {
  const MV = 'mm-probability.mm-mean-variance';
  const SETTLED = ['until', `document.getElementById('sim-canvas')._settled()`, 3];
  // the middle of the block in the column of c ms (−4 … 4), h blocks up
  const XY = (c, h) => `[cv._dbg().X0+${c + 4.5}*cv._dbg().cw,cv._dbg().Y1-${h - 0.5}*cv._dbg().ch]`;
  const TAP = (c, h) => ['tap', `(W,H,p,cv)=>${XY(c, h)}`];
  const BOARD = s => ['until', `${PR}.n.join('')==='${s}'`, 1];
  const SAYS = x => ['until', `(q=>!!q.chip&&q.chip.text.includes('${x}'))(${PR})`, 1];
  // the chip that tells what is missing is on, and why, in no language: tall −1, the tallest column is not at 2; 2, two are as tall
  const OPEN = f => ['until', `(q=>!!q.chip&&q.chip.state==='todo'&&${f})(${PR})`, 1];
  const TWO = [FRESH(MV), ['click', 'sk-mm-mv-tb'], ['until', `${PR}.tab==='b'`, 1], NOT_YET(MV, null, 'the second tab as it opens')];
  const PAIR = (a, b) => [['set', 'mm-mv-a', a], ['set', 'mm-mv-b', b], SETTLED];
  return [
    { sim: MV, missions: [
      // 1 lopsided: 3839 boards of ten million: 012210310 here; 013210410, 021012300 and 011001200 (2.10) too, and from the first board by two taps
      // 114343511 (0.09, 2.00). Open: 002000200 (a tie), the first board, 112343511 (only column 2 raised: 0.29). The last run, a finger's,
      // sets columns 2 and 3 together, and its end may be 6 px off
      { steps: [FRESH(MV), TAP(2, 5), BOARD('112343211'), ANSWER(3), ['until', `${PR}.stage===2`, 8], NOT_YET(MV, null, 'the reveal'),
          TAP(2, 5), BOARD('112343511'), SAYS('0.29'), NOT_YET(MV, 'lopsided', 'only column 2 raised'),
          ['click', 'mm-mv-none'], TAP(-2, 2), TAP(2, 2), BOARD('002000200'), OPEN('q.tall===2'), NOT_YET(MV, 'lopsided', 'two equal columns'),
          TAP(2, 2), TAP(2, 1), TAP(-3, 1), TAP(-1, 2), TAP(0, 1), BOARD('012210000'), OPEN('q.tall===-1'), NOT_YET(MV, 'lopsided', 'nothing beyond 0'),
          ['drag', `(W,H,p,cv)=>[${XY(2, 3)},${XY(3, 1)}]`], BOARD('012210310'), NOW(MV, 'lopsided')],
        band: { drag: 24, r: 6 } },
      // 2 shared: one source, subtracted, both 10 ms or more: 439 settings, every pair less than 1 ms apart. Open: 10 and 10 without a link (14.1);
      // from one source added (20.0); subtracted, 10 and 12 (2.0) and 12 and 11 (1.0)
      { steps: [...TWO, ...PAIR(10, 10), SAYS('14.1'), NOT_YET(MV, 'shared', 'no link: 14.1'), ['click', 'mm-mv-link'], SAYS('20.0'), NOT_YET(MV, 'shared', 'one source, added: 20.0'),
          ['set', 'mm-mv-b', 12], SETTLED, ['click', 'mm-mv-sub'], SAYS('2.0'), NOT_YET(MV, 'shared', 'one source, subtracted: 2.0'),
          ['set', 'mm-mv-b', 11], ['set', 'mm-mv-a', 12], SETTLED, SAYS('1.0'), NOT_YET(MV, 'shared', '1.0'),
          ['set', 'mm-mv-b', 12.4], SETTLED, NOW(MV, 'shared')],
        band: { slider: 'mm-mv-b', values: [11.2, 12.8] } },
      // 3 coarse: 15.0 with 7.0 … 8.0, six settings (16.6 … 17.0). Open: 2.0 (15.1), 6.8 (16.5), 8.2 (17.1), 10.0 (18.0), and 2.0 from one source, added: 17.0
      { steps: [...TWO, ...[[2, '15.1'], [6.8, '16.5'], [8.2, '17.1'], [10, '18.0']].flatMap(([b, t]) => [...PAIR(15, b), ['until', `${PR}.total==='${t}'`, 1], NOT_YET(MV, 'coarse', `15 and ${b}: ${t}`)]),
          ['set', 'mm-mv-b', 2], SETTLED, ['click', 'mm-mv-link'], OPEN('q.link'), ['until', `${PR}.total==='17.0'`, 1], NOT_YET(MV, 'coarse', 'from one source: 17.0'), ['click', 'mm-mv-link'],
          ['set', 'mm-mv-b', 7.4], SETTLED, NOW(MV, 'coarse')],
        band: { slider: 'mm-mv-b', values: [7, 8] } }] },
  ];
  })(),
  { sim: PD_KEY, missions: [
    // 1 quarter: twelve stretches pass: 6.0 … 7.0 cm to 10 cm (30 % … 25 %) and their mirror images. Open: −2…2 (13 %), 8…10 (20 %), 7.2…10 (24 %)
    { steps: PD_QUARTER, band: { drag: PD_QUARTER.length - 1, r: 6, axis: 'x' } },
    // 2 thrice: 1.04 (3.26), 1.05 (3.00) and 1.06 (2.80) pass. Open: 1.20 (1.77), 1.00 (7.07), 1.03 (3.62), 1.07 (2.63); one step down from there finishes it
    { steps: [...PD_FREE, ...[[1.2, 1.77], [1, 7.07], [1.03, 3.62], [1.07, 2.63]].flatMap(q => [PD_SPEED(q[0]), ...PD_OPEN(null, `p.v0===${q[0]}&&p.r===${q[1]}`, q[0] + ' m/s')]),
        ['click', 'mm-pd-v-dn'], PD_SETTLED, PD_NOW('thrice')],
      band: { open: 'the nudge buttons: three steps of 0.01 m/s pass, 1.04 to 1.06; 1.03 and 1.07, on both sides of them, held open here' } },
    // 3 sharp: 36 … 70 columns with 10,000 photographs, 36 … 80 with 100,000. Open: 40 columns with 1000 (a jump of 25 %), 10 and 34 with 100,000 (3.2 and 5.9 times), 72 with 10,000 (11 %)
    { steps: [...PD_FREE, ...PD_PEND, PD_COLS(40), ...PD_OPEN(null, 'p.m===40&&p.n===1000&&p.j===25', '40 columns, 1000 photographs'),
        PD_COLS(10), ['click', 'mm-pd-4'], ...PD_OPEN(null, 'p.m===10&&p.n===100000&&p.e===3.2', '10 columns, 100,000 photographs'),
        PD_COLS(34), ...PD_OPEN(null, 'p.m===34&&p.n===100000&&p.e===5.9', '34 columns, 100,000 photographs'),
        ['click', 'mm-pd-3'], PD_COLS(72), ...PD_OPEN(null, 'p.m===72&&p.n===10000&&p.j===11', '72 columns, 10,000 photographs'), PD_COLS(50)],
      band: { slider: 'mm-pd-c', values: [36, 70] } }] },
  // ── chapter F, lesson 3 · a thousand walkers (from here to the last })(), into the common file) ──
  ...(() => {
  const RW = 'mm-probability.mm-random-walk';
  const SETTLED_RW = ['until', `document.getElementById('sim-canvas')._settled()`, 3];
  const STEPS_RW = v => ['set', 'mm-rw-n', v], RIGHT_RW = v => ['set', 'mm-rw-p', v];
  // the printed numbers: σ in steps, the drift, the share right of the start in percent, σ of the mean in ms
  const SHOWN_RW = (i, v) => ['until', `${PR}.shown&&${PR}.shown[${i}]==='${v}'`, 2];
  // the third tab waits for the answer; then 5000 games lie there, the sliders are gone, and nothing is finished
  const GAMES_RW = [['click', 'sk-mm-rw-lead'], ['until', `${PR}.tab==='sum'&&${PR}.shut&&!!${PR}.note`, 1], ANSWER(1), ['until', `${PR}.tab==='lead'&&${PR}.fallen===5000`, 6],
    ['until', `document.getElementById('inp-mm-rw-n').offsetParent===null&&document.getElementById('btn-mm-rw-games').offsetParent!==null`, 1], NOT_YET(RW, null, 'the games')];
  return [
    { sim: RW, missions: [
      // 1 triple: σ from 11.5 to 12.5 as printed, 132 … 156 steps. Open: 48, three times the steps (6.9); 100 (10.0); 130 (11.4);
      // 144 with a biased coin (12.0 there too), and 144 in the tab of the mean
      { steps: [FRESH(RW), STEPS_RW(48), SHOWN_RW(0, '6.9'), NOT_YET(RW, 'triple', 'three times the steps'), STEPS_RW(100), SHOWN_RW(0, '10.0'), NOT_YET(RW, 'triple', '100 steps'),
          STEPS_RW(130), SHOWN_RW(0, '11.4'), NOT_YET(RW, 'triple', '130 steps'), RIGHT_RW(0.52), STEPS_RW(144), SHOWN_RW(0, '12.0'), NOT_YET(RW, 'triple', 'a biased coin'),
          STEPS_RW(16), RIGHT_RW(0.5), ['click', 'mm-rw-new'], NOT_YET(RW, 'triple', 'new walkers'), STEPS_RW(144), NOW(RW, 'triple')],
        band: { slider: 'mm-rw-n', values: [132, 156] } },
      // 2 drift: p = 0.55, and 94 to 96 percent as printed, 248 … 344 steps. Open: 16 (56), 100 (82), 246 (93), 400 (97), and 290 at 0.54
      { steps: [FRESH(RW), RIGHT_RW(0.55), SHOWN_RW(2, '56'), STEPS_RW(100), SHOWN_RW(2, '82'), NOT_YET(RW, 'drift', '100 steps'), STEPS_RW(400), SHOWN_RW(2, '97'), NOT_YET(RW, 'drift', '400 steps'),
          STEPS_RW(246), SHOWN_RW(2, '93'), NOT_YET(RW, 'drift', '246 steps'), ['click', 'mm-rw-p-dn'], STEPS_RW(290), SETTLED_RW, NOT_YET(RW, 'drift', 'at 0.54'),
          STEPS_RW(100), ['click', 'mm-rw-p-up'], SETTLED_RW, STEPS_RW(290), NOW(RW, 'drift')],
        band: { slider: 'mm-rw-n', values: [248, 344] } },
      // 3 mean: σ of the mean from 0.34 to 0.36 ms as printed, 188 … 222 readings. Open: 14 (5/0.35: 1.34), 100 (0.50), 186 (0.37), and 204 in the first tab
      { steps: [FRESH(RW), ...GAMES_RW, ['click', 'sk-mm-rw-sum'], STEPS_RW(204), NOT_YET(RW, 'mean', 'the sum of 204'), STEPS_RW(14), ['click', 'sk-mm-rw-mean'], SHOWN_RW(3, '1.34'), NOT_YET(RW, 'mean', '14 readings'),
          STEPS_RW(100), SHOWN_RW(3, '0.50'), NOT_YET(RW, 'mean', '100 readings'), STEPS_RW(186), SHOWN_RW(3, '0.37'), NOT_YET(RW, 'mean', '186 readings'),
          RIGHT_RW(0.51), STEPS_RW(204), NOT_YET(RW, 'mean', 'a systematic error'), STEPS_RW(100), RIGHT_RW(0.5), STEPS_RW(204), NOW(RW, 'mean')],
        band: { slider: 'mm-rw-n', values: [188, 222] } }] },
  ];
  })(),
  // ── chapter F, lesson 4 · a factory of bells (from here to the last })(), into the common file) ──
  ...(() => {
  const GA = 'mm-probability.mm-gaussian';
  const GA_N = v => ['set', 'mm-ga-n', v], GA_S = v => ['set', 'mm-ga-s', v];
  // a printed number: gap, dip (percent) or half (the middle half against one reading)
  const GA_SHOWN = (what, v) => ['until', `${PR}.${what}==='${v}'`, 2];
  const GA_LEAVE = (id, what, v, why) => [GA_SHOWN(what, v), NOT_YET(GA, id, why)];
  // the tabs, the view and the sliders wait for the answer; the reveal finishes nothing
  const GA_FREE = [FRESH(GA), ['click', 'sk-mm-ga-w'], ['until', `${PR}.tab==='p'&&${PR}.shut&&!!${PR}.note`, 1], ANSWER(4), ['until', `${PR}.stage==='free'`, 20], NOT_YET(GA, null, 'the reveal')];
  return [
    { sim: GA, missions: [
      // 1 skew: the gap of the waits from 11.0 to 12.0 % as printed, 19 (11.8), 20 (11.5), 21 (11.2). Open: 4 (31.3), 18 (12.2), 22 (10.9),
      // and 3 pendulums (12.1) or 19 of them
      { steps: [...GA_FREE, GA_N(3), ...GA_LEAVE(null, 'gap', '12.1', 'three pendulums'), GA_N(19), NOT_YET(GA, null, '19 pendulums'), GA_N(4), ['click', 'sk-mm-ga-w'],
          ...GA_LEAVE('skew', 'gap', '31.3', '4 waits'), GA_N(18), ...GA_LEAVE('skew', 'gap', '12.2', '18 waits'), GA_N(22), ...GA_LEAVE('skew', 'gap', '10.9', '22 waits'), GA_N(20), NOW(GA, 'skew')],
        band: { slider: 'mm-ga-n', values: [19, 21] } },
      // 2 ruler: 12 pendulums and a dip from 0.1 to 3.0 % as printed, the larger one 4.4 (0.1) … 4.9 (2.6). Open: all equal, 4.3 (0.0), 5.0 (3.3), and
      // a dip of the right size with 11 of them
      { steps: [...GA_FREE, GA_N(12), ...GA_LEAVE('ruler', 'dip', '0.0', 'all equal'), GA_S(4.3), ...GA_LEAVE('ruler', 'dip', '0.0', '4.3 times'), GA_S(5), ...GA_LEAVE('ruler', 'dip', '3.3', '5.0 times'),
          GA_N(11), GA_S(4.5), ['until', `+${PR}.dip>=0.1&&+${PR}.dip<=3`, 2], NOT_YET(GA, 'ruler', '11 pendulums'), GA_S(2), GA_N(12), GA_S(4.7), NOW(GA, 'ruler')],
        band: { slider: 'mm-ga-s', values: [4.4, 4.9] } },
      // 3 useless: the mean of 16 or more flashes, 1.00 of one. Open: 16 pendulums (0.17), 16 waits (0.30) and 40 (0.19), 15 flashes, the sum of 16 flashes
      { steps: [...GA_FREE, ['click', 'mm-ga-m'], GA_N(16), ...GA_LEAVE('useless', 'half', '0.17', '16 pendulums'), ['click', 'sk-mm-ga-w'], ...GA_LEAVE('useless', 'half', '0.30', '16 waits'),
          GA_N(40), ...GA_LEAVE('useless', 'half', '0.19', '40 waits'), GA_N(15), ['click', 'sk-mm-ga-l'], ...GA_LEAVE('useless', 'half', '1.00', '15 flashes'),
          ['click', 'mm-ga-m'], GA_N(16), NOT_YET(GA, 'useless', 'the sum of 16 flashes'), GA_N(15), ['click', 'mm-ga-m'], GA_N(24), NOW(GA, 'useless')],
        band: { slider: 'mm-ga-n', values: [16, 40] } }] },
  ];
  })(),
  // ── chapter G, lesson 1 · a machine of three cards, two arrows (from here to the last })(), into the common file) ──
  ...(() => {
  const MX = 'mm-linear-algebra.mm-matrices';
  const SLOT = j => ['tap', `(W,H,p,cv)=>cv._probe().slots[${j}].slice(0,2)`];
  const CARDS = (...a) => a.map(c => ['click', `mm-mx-${c}`]);
  // the row has played: its cards from the first one, and the product as it is printed
  const ROW = (cards, m) => ['until', `(q=>!q.playing&&q.stage===0&&q.row.join()==='${cards}'&&q.m.replace(/\\u2212/g,'-')==='${m}')(${PR})`, 9];
  // the chip that tells what is missing is on
  const OPEN = f => ['until', `(q=>!!q.chip&&q.chip.state!=='ok'&&${f})(${PR})`, 1];
  // the arrow on the dashed line, as the chip prints it
  const LINE = (l, a) => OPEN(`q.on.join()==='${l},${a}'&&q.chip.text.includes('${l}')`);
  const REVEAL = [FRESH(MX), ANSWER(3), ['until', `${PR}.stage===2`, 9], NOT_YET(MX, null, 'the reveal')];
  // the head of arrow i to (x, y)
  const HEAD = (i, x, y) => ['drag', `(W,H,p,cv)=>(q=>[q.px[${i}],[q.o[0]+${x}*q.unit,q.o[1]-(${y})*q.unit]])(cv._probe())`];
  const AT = s => ['until', `${PR}.at.join()==='${s}'`, 1];
  return [
    { sim: MX, missions: [
      // 1 outline: x̂ to (−1.2, 0.4), ŷ to (0.6, 1.2), each component within 0.1: 81 settings of 13,845,841. Open: the cloth on the
      // other side of the pole; the corner beside the pole's head taken for x̂; the arrows exchanged. The last run ends 6 px off
      { steps: [FRESH(MX), ['click', 'sk-mm-mx-ta'], ['until', `${PR}.tab==='a'`, 1], NOT_YET(MX, null, 'the second tab as it opens'),
          HEAD(1, 0.6, 1.2), AT('1,0,0.6,1.2'), HEAD(0, 1.2, 0.4), AT('1.2,0.4,0.6,1.2'), OPEN('q.fits[1]&&q.det>0'), NOT_YET(MX, 'outline', 'the cloth on the other side'),
          HEAD(0, -0.6, 1.6), AT('-0.6,1.6,0.6,1.2'), OPEN('q.fits[1]&&!q.fits[0]'), NOT_YET(MX, 'outline', 'the corner taken for the image of x̂'),
          HEAD(1, -1.2, 0.4), HEAD(0, 0.6, 1.2), AT('0.6,1.2,-1.2,0.4'), OPEN('!q.fits[0]&&!q.fits[1]'), NOT_YET(MX, 'outline', 'the two exchanged'),
          HEAD(1, 0, -1), HEAD(0, -1.2, 0.4), HEAD(1, 0.6, 1.2), NOW(MX, 'outline')],
        band: { drag: 21, r: 6 } },
      // 2 clockwise: two mirrors, the diagonal one first; three layouts of the 216, at every φ. Open: the row of the prediction (the other
      // way), three mirrors (a mirror again), and the turn of −φ at 90°, whose flag is the right one but whose card is no mirror
      { steps: [...REVEAL, ...CARDS('cd'), ROW('cx,cd,cd', '1.00,0.00;0.00,-1.00'), OPEN('q.det<0'), NOT_YET(MX, 'clockwise', 'three mirrors'),
          SLOT(2), SLOT(2), ROW('cx,cd,', '0.00,-1.00;1.00,0.00'), OPEN('q.chip.state==="todo"'), NOT_YET(MX, 'clockwise', 'the other way'),
          ['set', 'mm-mx-phi', 90], SLOT(0), ...CARDS('cm'), SLOT(1), ROW('cm,,', '0.00,1.00;-1.00,0.00'), OPEN('q.chip.state==="todo"'), NOT_YET(MX, 'clockwise', 'a turn is no mirror'),
          SLOT(0), ...CARDS('cd', 'cx'), ROW('cd,cx,', '0.00,1.00;-1.00,0.00'), NOW(MX, 'clockwise')],
        band: { open: 'a row of cards, no value: 3 of the 216 rows finish it, at each of the slider\'s 19 angles' } },
      // 3 slant: −30°, stretch, 30°: one of the 4104 rows and angles. Open: stretch then turn (1.80 at 46°), turn back and stretch (2.00 at 0°),
      // the turns exchanged (1.32 at 11°), and the right row at 25° (1.99 at 28°)
      { steps: [...REVEAL, ['set', 'mm-mx-phi', 30], SLOT(0), ...CARDS('cs', 'cp'), ROW('cs,cp,', '1.73,-0.50;1.00,0.87'), LINE('1.80', 46), NOT_YET(MX, 'slant', 'stretch, then turn'),
          SLOT(0), ...CARDS('cm', 'cs'), ROW('cm,cs,', '1.73,1.00;-0.50,0.87'), LINE('2.00', 0), NOT_YET(MX, 'slant', 'turn back, stretch'),
          SLOT(0), ...CARDS('cp', 'cs', 'cm'), ROW('cp,cs,cm', '1.75,-0.43;-0.43,1.25'), LINE('1.32', 11), NOT_YET(MX, 'slant', 'the turns exchanged'),
          ['set', 'mm-mx-phi', 25], SLOT(0), ...CARDS('cm', 'cs', 'cp'), ROW('cm,cs,cp', '1.82,0.38;0.38,1.18'), LINE('1.99', 28), NOT_YET(MX, 'slant', 'the right row at 25°'),
          ['set', 'mm-mx-phi', 30], NOW(MX, 'slant')],
        band: { slider: 'mm-mx-phi', values: [30, 30] } }] },
  ];
  })(),
  { sim: DT_KEY, missions: [
    // 1 twin: 56 places pass on each side of the line (x 0.2 … 0.9, |y| 1.1 … 2.3 km). Open: (0.6, 0), (−0.6, 1.8), one place, two on one side
    { steps: DT_TWIN, band: { drag: DT_TWIN.length - 1, r: 6 } },
    // 2 hidden: 358 places pass, |x| from 7 km on, |y| 0 … 0.9 km; on the line itself the patch has no end. Open: (0, 0.1) 3.0 km away, (7, 2) 1521 m², (5, 0) 2.0 km away
    { steps: DT_HIDDEN, band: { drag: DT_HIDDEN.length - 1, r: 6 } },
    // 3 circle: 1098 places pass, 2.60 … 3.47 km from the middle; three of them, 2.0 km apart. Open: (2, 3) 410 m², one, two, and one too near the first
    { steps: DT_CIRCLE, band: { drag: DT_CIRCLE.length - 1, r: 6 } }] },
  // ── chapter G, lesson 3 · a row of filters and two screws (from here to the last })(), into the common file) ──
  ...(() => {
  const OB = 'mm-linear-algebra.mm-orthonormal-basis';
  const SETTLED_OB = ['until', `!${PR}.going&&document.getElementById('sim-canvas')._settled()`, 3];
  const SEEN_OB = id => `document.getElementById('${id}').offsetParent!==null`;
  // the printed percent of what comes out, and the printed miss in millimetres with its count of turns
  const OUT_OB = v => ['until', `!${PR}.going&&${PR}.tab==='f'&&${PR}.I==='${v}'`, 3];
  const MISS_OB = (v, n) => ['until', `!${PR}.going&&${PR}.miss==='${v}'&&${PR}.turns===${n}`, 3];
  // before the answer: one filter, no controls, and a tap on it asks for the answer; then the three stand there with 53.1
  const ANSWERED_OB = [FRESH(OB), ['until', `${PR}.shut&&${PR}.I==='25.0'&&!${SEEN_OB('inp-mm-ob-a')}&&!${SEEN_OB('btn-mm-ob-add')}`, 2],
    ANSWER(1), ['until', `!${PR}.going&&!${PR}.shut&&${PR}.A.length===3`, 8], OUT_OB('53.1'), ['until', SEEN_OB('inp-mm-ob-a'), 1], NOT_YET(OB, 'turnlight', 'the three of the prediction')];
  // the n-th filter chosen by its place on the canvas, and turned to a
  const TURN_OB = (n, a) => [['eval', `(()=>{const c=document.getElementById('sim-canvas'),p=${PR},r=c.getBoundingClientRect(),k=r.width/p.W;
    c.dispatchEvent(new MouseEvent('click',{clientX:r.left+p.xs[${n}]*k,clientY:r.top+p.Y0*k,bubbles:true}));})()`], ['until', `${PR}.cur===${n}`, 1], ['set', 'mm-ob-a', a]];
  const ADD_OB = n => [['click', 'mm-ob-add'], ['until', `${PR}.A.length===${n}&&${PR}.xs.length===${n + 1}`, 2], ['wait', 0.9]];
  const S1_OB = v => ['set', 'mm-ob-1', v], S2_OB = v => ['set', 'mm-ob-2', v], N1_OB = ['click', 'mm-ob-n1'], N2_OB = ['click', 'mm-ob-n2'], ZERO_OB = ['click', 'mm-ob-zero'];
  const SCREWS_OB = [FRESH(OB), ['click', 'sk-mm-ob-s'], ['until', `${PR}.tab==='s'&&${PR}.beta===90&&${SEEN_OB('inp-mm-ob-1')}`, 1], MISS_OB('88.5', 0)];
  // the two buttons in turn: every press one turn, with the miss that is printed after it
  const GO_OB = (first, L) => L.flatMap((v, i) => [(i + first) % 2 ? N1_OB : N2_OB, MISS_OB(v, i + 1)]);
  return [
    { sim: OB, missions: [
      // 1 turnlight: 62.0 percent or more as printed. Open: four evenly spread (60.5), five at 10 … 50 (50.4)
      { steps: [...ANSWERED_OB, ...ADD_OB(4), ...TURN_OB(0, 18), ...TURN_OB(1, 36), ...TURN_OB(2, 54), ...TURN_OB(3, 72), OUT_OB('60.5'), NOT_YET(OB, 'turnlight', 'four filters'),
          ...ADD_OB(5), OUT_OB('60.5'), NOT_YET(OB, 'turnlight', 'a fifth beside the fourth'), ...TURN_OB(4, 50), ...TURN_OB(3, 40), ...TURN_OB(2, 30), ...TURN_OB(1, 20), ...TURN_OB(0, 10), OUT_OB('50.4'), NOT_YET(OB, 'turnlight', '10 to 50'),
          ...TURN_OB(0, 15), ...TURN_OB(1, 30), ...TURN_OB(2, 45), ...TURN_OB(3, 60), ...TURN_OB(4, 75), NOW(OB, 'turnlight')],
        band: { slider: 'mm-ob-a', values: [65.5, 84.5] } },
      // 2 nearest: both directions, from 0, with the two buttons only. Open: one direction alone, two presses at 60 degrees, a slider moved by hand
      { steps: [...SCREWS_OB, S1_OB(60), S2_OB(65), MISS_OB('0.0', 2), NOT_YET(OB, 'nearest', 'by hand'), ZERO_OB, MISS_OB('88.5', 0),
          ...GO_OB(1, ['65.0', '0.0']), SETTLED_OB, NOT_YET(OB, 'nearest', 'one direction only'), N1_OB, MISS_OB('0.0', 2),
          ['click', 'mm-ob-b60'], ['until', `${PR}.beta===60`, 1], MISS_OB('88.5', 0), ...GO_OB(1, ['65.0', '32.5']), SETTLED_OB, NOT_YET(OB, 'nearest', 'two presses'),
          ...GO_OB(1, ['16.5', '8.3', '4.4', '2.2']).map(st => st[0] === 'until' ? ['until', st[1].replace(/turns===(\d)/, (m, n) => 'turns===' + (+n + 2)), st[2]] : st), SETTLED_OB, NOT_YET(OB, 'nearest', '2.2 mm'),
          N1_OB, MISS_OB('0.9', 7), NOW(OB, 'nearest'), ZERO_OB, ['until', `${PR}.ring[0]===20&&${PR}.ring[1]===90`, 1]],
        band: { open: 'two procedures of button presses; no value is set by hand' } },
      // 3 twoturns: at 60 degrees, one turn of each screw. Open: the two nearest points (32.5 with the first ring), the ring's own 60 and 65, the target in three turns, and at right angles
      { steps: [...SCREWS_OB, S1_OB(60), S2_OB(65), MISS_OB('0.0', 2), NOT_YET(OB, 'twoturns', 'at right angles'), ['click', 'mm-ob-b60'], MISS_OB('88.5', 0),
          S1_OB(60), S2_OB(65), MISS_OB('33.6', 2), NOT_YET(OB, 'twoturns', 'the own distances of the ring'), S1_OB(22), MISS_OB('10.3', 3), S2_OB(75), MISS_OB('0.5', 4), NOT_YET(OB, 'twoturns', 'four turns'),
          ZERO_OB, N1_OB, MISS_OB('65.0', 1), N2_OB, MISS_OB('32.5', 2), SETTLED_OB, NOT_YET(OB, 'twoturns', 'the two nearest points'), ZERO_OB, S1_OB(22), S2_OB(73), MISS_OB('2.3', 2), NOT_YET(OB, 'twoturns', '2.3 mm'),
          S2_OB(75), MISS_OB('0.5', 2), NOW(OB, 'twoturns')],
        band: { open: 'whole millimetres, 73 to 77 with the first screw at 23: the buttons − and + make the last steps, as the mission asks for the place and not for a fine hand' } }] },
  ];
  })(),
  // ── chapter G, lesson 4 · an arrow and its image, two fuel elements (from here to the last })(), into the common file) ──
  ...(() => {
  const EV = 'mm-linear-algebra.mm-eigenvalues';
  const EV_F = v => ['set', 'mm-ev-f', v], EV_G = v => ['set', 'mm-ev-g', v], EV_P = v => ['set', 'mm-ev-p', v];
  const EV_REST = ['until', `document.getElementById('sim-canvas')._settled()`, 3];
  // the arrow by its buttons, half a degree a press, the short way round, and the verdict of the rest after them
  const EV_AT = a => [['eval', `(()=>{const n=Math.round(((${a}-${PR}.a+540)%360-180)*2),b=document.getElementById('btn-mm-ev-a-'+(n>0?'up':'dn'));for(let i=0;i<Math.abs(n);i++)b.click();})()`],
    ['until', `Math.abs(${PR}.a-${a})<1e-6`, 2], EV_REST];
  // the arrow by a finger on its ray, k px from the middle, along the arc to the angle a (a > 360: round through the x axis)
  const EV_TURN = (a, k) => ['drag', `(W,H,p)=>{const o=[],n=Math.max(1,Math.ceil(Math.abs(${a}-p.a)/6));for(let i=0;i<=n;i++){const t=(p.a+(${a}-p.a)*i/n)*Math.PI/180;o.push([p.o[0]+${k}*Math.cos(t),p.o[1]-${k}*Math.sin(t)]);}return o;}`];
  // before the answer the arrow turns and nothing is finished; the reveal finishes nothing, and its first touch frees the slider
  const EV_FREE = [FRESH(EV), ...EV_AT(43.5), ...EV_AT(60), NOT_YET(EV, null, 'before the answer'), ANSWER(1), ['until', `${PR}.stage==='end'`, 20], NOT_YET(EV, null, 'the reveal')];
  const EV_TAB = v => [['click', 'sk-mm-ev-' + v], ['until', `${PR}.tab==='${v}'`, 2]];
  const EV_OWN = [...EV_FREE, ...EV_AT(27.5), ...EV_AT(82.5), NOT_YET(EV, 'own', 'both directions at 20 degrees'), EV_F(30), ...EV_AT(60.5), ...EV_AT(60), NOT_YET(EV, 'own', '60 degrees'),
    ...EV_AT(27), ...EV_AT(83), ['until', `!${PR}.mk[0]&&!${PR}.mk[1]`, 1], NOT_YET(EV, 'own', '27 and 83 degrees'),
    ...EV_AT(76.5), ['until', `${PR}.mk[1]`, 2], ...EV_AT(256.5), NOT_YET(EV, 'own', 'one direction twice'), ...EV_AT(60), EV_TURN(43.5, 130), NOW(EV, 'own')];
  return [
    { sim: EV, missions: [
      // 1 own: φ = 30.0 and a release within 2.0° of each own direction: 40.0 … 47.0 and 75.0 … 78.0. Open: 60 between them (6.6°), 27 and 83 (those of
      // the prediction, 10.3° and 10.8°), one direction twice (43.5 and 223.5), and both directions of φ = 20. The last one is found by a finger
      { steps: EV_OWN,
        band: { drag: EV_OWN.length - 2, r: 6 } },
      // 2 none: φ = 37.0 and the whole ring painted. Open: a blank ring at 37.0, 36.5 (two left, 59.5 and 67.0), 37.5, 40
      { steps: [...EV_FREE, EV_F(37), NOT_YET(EV, 'none', 'a ring with blanks'), EV_F(20), EV_TURN(160, 76), EV_TURN(245, 76), ['until', `${PR}.seen===360`, 2],
          EV_F(36.5), NOT_YET(EV, 'none', '36.5 degrees'), EV_F(40), NOT_YET(EV, 'none', '40 degrees'), EV_F(37.5), NOT_YET(EV, 'none', '37.5 degrees'), EV_F(37), NOW(EV, 'none')],
        band: { open: 'the smallest value of the slider is the question itself: one step of 0.5°, reached with − and +, and the ring says on which side of it one stands' } },
      // 3 safe: the factor prints 0.95 (coupling 24 … 26) and the share of element 1 moves by 2.0 at most (48 … 52): 13 settings. Open: 25 and 100 (the
      // lines bend), 41 and 55 (straight, factor 1.00), 23 and 49 (0.94). The tab needs no answer to the prediction
      { steps: [FRESH(EV), ...EV_TAB('b'), NOT_YET(EV, null, 'the tab as it opens'), EV_G(25), ['until', `${PR}.lam==='0.95'&&${PR}.s1==='50.9'`, 2], NOT_YET(EV, 'safe', 'all in element 1'),
          EV_G(41), EV_P(55), ['until', `${PR}.lam==='1.00'&&${PR}.sw<=2`, 2], NOT_YET(EV, 'safe', 'straight and level'), EV_G(23), EV_P(49), ['until', `${PR}.lam==='0.94'`, 2], NOT_YET(EV, 'safe', '23 percent'),
          EV_P(60), EV_G(25), NOT_YET(EV, 'safe', '60 percent in element 1'), EV_P(50), NOW(EV, 'safe')],
        band: { open: 'two printed numbers to be met, 13 settings of the two sliders: 24 … 26 % with 48 … 52 % (5 of 101 positions, a hair under the 5 % rule), one step a press of − and +' } }] },
  ];
  })(),
  // ── a puck on two springs: its trail draws the own directions
  { sim: DG, missions: [
    // 1 line: 300 N/m at 60°, trails up to 0.4 cm wide from 3 cm or more, one on each of the lines 50.4° and 140.4°.
    // Open: along spring 1 (5.1), 45° and 135° from the theory (0.8), along spring 2 (1.4), a short pull, the same line from its other end, another spring
    { steps: [...REVEALED_DG, ...SPRING_DG(300, 60), ...OPEN_DG('line', 4, 0, '5.1', '2.215', 'along spring 1'), ...OPEN_DG('line', 2.8, 2.8, '0.8', '2.215', '45°'), ...OPEN_DG('line', -2.8, 2.8, '0.8', '2.215', '135°'),
        ...OPEN_DG('line', 2, 3.5, '1.4', '2.215', 'along spring 2'), ...OPEN_DG('line', 2.5, 3, '0.0', '2.215', 'one line'), ...OPEN_DG('line', -2.5, -3, '0.0', '2.215', 'the same line, from its other end'),
        ...OPEN_DG('line', -2.1, 1.7, '0.1', '2.215', 'a pull of 2.7 cm'), ['set', 'mm-dg-k', 200], ...OPEN_DG('line', -2.8, 2.8, '0.0', '1.932', 'at 200 N/m'), ['set', 'mm-dg-k', 300], PULL_DG(-3.1, 2.6), FOUND_DG('line')],
      band: { drag: 32, r: 6 } },
    // 2 round: 100 N/m at 90°, let go 3 cm or more from the middle and 15° or more from both springs.
    // Open: 200 N/m at 90° (6.0), 100 N/m at 60° (2.2), the right springs with a pull along one of them, and with a short pull
    { steps: [...REVEALED_DG, ...SPRING_DG(200, 90), ...OPEN_DG('round', 3, 3, '6.0', '1.414', '200 N/m at 90°'), ...SPRING_DG(100, 60), ...OPEN_DG('round', 3, 3, '2.2', '1.732', '100 N/m at 60°'),
        ['set', 'mm-dg-b', 90], ...OPEN_DG('round', 4, 0.4, '0.0', '1.000', 'along spring 1'), ...OPEN_DG('round', 0, -4, '0.0', '1.000', 'along spring 2'), ...OPEN_DG('round', 2, 2, '0.0', '1.000', 'a pull of 2.8 cm'), PULL_DG(3, 3), FOUND_DG('round')],
      band: { drag: 24, r: 14 } },
    // 3 curve: the ratio within 0.001 of 2, 3 or 4 and a trail 1.0 cm wide or more: 400 or 25 N/m at 90° or 89°, 325 N/m at 45°.
    // Open: 1.500, which crosses itself; 1.732, not closed; 2.002, a band; the right springs with a trail of 0.6 cm
    { steps: [...REVEALED_DG, ...SPRING_DG(225, 90), ...OPEN_DG('curve', 3, 3, '6.0', '1.500', '225 N/m at 90°'), ...SPRING_DG(100, 60), ...OPEN_DG('curve', 3, 3, '2.2', '1.732', '100 N/m at 60°'),
        ...SPRING_DG(200, 58), ...OPEN_DG('curve', 0, 4, '5.5', '2.002', '200 N/m at 58°'), ...SPRING_DG(400, 90), ...OPEN_DG('curve', 4, 0.3, '0.6', '2.000', 'a trail of 0.6 cm'), PULL_DG(3, 3), FOUND_DG('curve')],
      band: { drag: 24, r: 20 } }] },
  // ── chapter H, lesson 1 · six tones, a jump, a string (from here to the last })(), into the common file) ──
  ...(() => {
  const FS = 'mm-fourier.mm-fourier-series';
  const TAB = t => [['click', `sk-mm-fs-t${t}`], ['until', `${PR}.tab==='${t}'`, 1]];
  // the head of bar n (1 … 6) to the height v; the six bars as they stand
  const BAR = (n, v) => ['drag', `(W,H,p,cv)=>(q=>[q.bars[${n - 1}],[q.bars[${n - 1}][0],q.bars[${n - 1}][1]-(${v}-q.b[${n - 1}])*q.bu]])(cv._probe())`];
  const BARS = s => ['until', `${PR}.b.join()==='${s}'`, 1];
  // the chip that tells what is missing is on
  const OPEN = f => ['until', `(q=>!!q.chip&&q.chip.state!=='ok'&&${f})(${PR})`, 1];
  const REVEAL = [FRESH(FS), ANSWER(3), ['until', `${PR}.stage===2`, 12], NOT_YET(FS, null, 'the reveal')];
  const TAU = v => ['set', 'mm-fs-tau', v], N = v => ['set', 'mm-fs-n', v];
  const OVER = (n, tau, o) => OPEN(`q.N===${n}&&q.tau===${tau}&&q.over==='${o}'`);
  // a hand to its place in cm: the one that plucks, the finger (from beside the string too); and a pluck, judged
  const PLUCK = v => ['drag', `(W,H,p,cv)=>(q=>[q.hands[0],[q.hands[0][0]+(${v}-q.p)*q.cm,q.hands[0][1]]])(cv._probe())`];
  const TOUCH = v => ['drag', `(W,H,p,cv)=>(q=>[q.hands[1],[q.hands[1][0]+(${v}-q.q)*q.cm,q.lane]])(cv._probe())`];
  const GO = (p, q) => [['until', `(q=>q.p===${p}&&q.on&&q.q===${q}&&!q.ran)(${PR})`, 1], ['click', 'mm-fs-pluck'], ['until', `${PR}.judged`, 9]];
  return [
    { sim: FS, missions: [
      // 1 hidden: tones 2 and 3 at 0.5; 21 of the 63 patterns finish it, each bar 0.2 or more. Open: tone 1 beside them, 2 alone, 2 with 4
      // (both T/2), and 2, 3, 4 with bar 3 at 0.1, whose period is T already but nobody sees it. The last bar may end 6 px off
      { steps: [FRESH(FS), ...TAB('b'), NOT_YET(FS, null, 'the tab as it opens'),
          BAR(2, 0.5), BAR(3, 0.5), BARS('1,0.5,0.5,0,0,0'), OPEN('q.b[0]!==0'), NOT_YET(FS, 'hidden', 'tone 1 is on'),
          BAR(3, 0), BAR(1, 0), BARS('0,0.5,0,0,0,0'), OPEN('q.g===2'), NOT_YET(FS, 'hidden', 'tone 2 alone'),
          BAR(4, 0.5), BARS('0,0.5,0,0.5,0,0'), OPEN('q.g===2'), NOT_YET(FS, 'hidden', 'tones 2 and 4'),
          BAR(3, 0.1), BARS('0,0.5,0.1,0.5,0,0'), OPEN('q.g===1'), NOT_YET(FS, 'hidden', 'tone 3 too weak'),
          BAR(4, 0), BAR(3, 0.5), NOW(FS, 'hidden')],
        band: { drag: 23, r: 6 } },
      // 2 edge: 16 tones for a passage of 2.5 %, the fewest whose overshoot is 2.0 % or less as it is printed. Open: 20 (enough, not the
      // fewest), 8, 15; 8 at a passage of 5 % (2.0 % there), and 16 at a jump that takes no time
      { steps: [...REVEAL, TAU(2.5), OVER(20, 2.5, '1.2'), NOT_YET(FS, 'edge', '20 tones'), N(8), OVER(8, 2.5, '6.6'), NOT_YET(FS, 'edge', '8 tones'),
          TAU(5), OVER(8, 5, '2.0'), NOT_YET(FS, 'edge', 'a passage of 5 %'), TAU(0), N(16), OVER(16, 0, '9.0'), NOT_YET(FS, 'edge', 'a jump'),
          N(15), TAU(2.5), OVER(15, 2.5, '2.4'), NOT_YET(FS, 'edge', '15 tones'), N(16), NOW(FS, 'edge')],
        band: { slider: 'mm-fs-n', values: [16, 16] } },
      // 3 fifth: the finger at 24 cm, the pluck at 6; 298 of the 1829 settings. Open: the finger at 30 (tone 2 is left), 24 with the pluck at 12
      // (silence), and the finger at 12, outside the stretch, where tone 5 is left too. The finger may end 6 px off
      { steps: [FRESH(FS), ...TAB('m'), NOT_YET(FS, null, 'the tab as it opens'),
          PLUCK(6), TOUCH(30), ...GO(6, 30), OPEN('q.low===2'), NOT_YET(FS, 'fifth', 'the finger in the middle'),
          PLUCK(12), TOUCH(24), ...GO(12, 24), OPEN('q.mute'), NOT_YET(FS, 'fifth', 'a pluck where tone 5 stands'),
          PLUCK(6), TOUCH(12), ...GO(6, 12), OPEN('q.low===5'), NOT_YET(FS, 'fifth', 'the finger outside the stretch'),
          TOUCH(24), ['until', `!${PR}.ran`, 1], ['click', 'mm-fs-pluck'], ['until', `${PR}.judged`, 9], NOW(FS, 'fifth')],
        band: { drag: 25, r: 6 } }] },
  ];
  })(),
  { sim: FC_KEY, missions: [
    // 1 empty: one direction for each tone, a step of 5° beside each still passes (0.8 %). Open: 0° only (64.9 %), without tone 5 (10.5 %), 15° beside (6.7 %)
    { steps: [...FC_EMPTY, FC_TAKE], band: { drag: FC_EMPTY.length - 1, r: 6 } },
    // 2 late: 85 % alone, one of 20 places. Open: 35, 10, 80, 65
    { steps: FC_LATE, band: { slider: 'mm-fc-d', values: [85, 85] } },
    // 3 low: 30 settings of 576, tone 2 within a step of 0° or 180° and tone 3 within two of 180°. Open: (180°, 0°) 2.00, (90°, 90°) and (120°, 240°) 1.80, (45°, 180°) 1.51
    { steps: [...FC_LOW, ['click', 'mm-fc-ok']], band: { drag: FC_LOW.length - 1, r: 6 } }] },
  // ── chapter H, lesson 3 · a spectrum painted by a finger, and taps (from here to the last })(), into the common file) ──
  ...(() => {
  const FT = 'mm-fourier.mm-fourier-transform';
  // the line pulled along the axis to w: the hand takes it a little under its handle, and lets it go there
  const AXIS_FT = w => ['drag', `(W,H,p)=>[[p.line[0],p.line[1]+4],[p.frame[0]+(p.frame[2]-p.frame[0])*(${w}-p.range[0])/(p.range[1]-p.range[0]),p.line[1]+4]]`];
  // the curve pulled under the line in the close-up, until w is reached: it goes to the other side, so many pixels for each rad/s
  const DIAL_FT = w => ['drag', `(W,H,p)=>(d=>[[p.dial[0]+d/2,p.dial[1]],[p.dial[0]-d/2,p.dial[1]]])((${w}-p.w)*p.perRad)`];
  const AT_FT = (w, e) => ['until', `Math.abs(${PR}.w-(${w}))<${e || 0.026}`, 1];
  // the last hundredths with the buttons − and +
  const STEP_FT = w => ['eval', `(()=>{const d=Math.round((${w}-${PR}.w)*20),b=document.getElementById('btn-mm-ft-w-'+(d>0?'up':'dn'));for(let i=0;i<Math.abs(d);i++)b.click();})()`];
  const MARK_FT = n => [['click', 'mm-ft-mark'], ['until', `${PR}.mk.length===${n}`, 1]];
  const Q_FT = (a, b) => ['until', `(q=>!!q&&q.p[0]===${a}&&q.p[1]===${b})(${PR}.q)`, 1];
  // before the answer there is no line; the answer plays 7 s, and a press ends it at its last picture
  const OPEN_FT = rec => [FRESH(FT), ['until', `${PR}.shut&&document.getElementById('btn-mm-ft-mark').offsetParent===null`, 1], ANSWER(1),
    ['until', `${PR}.stage==='free'&&${PR}.pair&&${PR}.w===9&&${PR}.ang.slice(1)==='43.5'`, 9], NOT_YET(FT, null, 'the reveal'),
    ['click', 'mm-ft-' + rec], ['until', `${PR}.rec==='${rec}'&&!${PR}.pair`, 1]];
  const PAIR_FT = (a, b) => [AXIS_FT(a), AT_FT(a, 0.4), DIAL_FT(a), AT_FT(a), STEP_FT(a), AT_FT(a, 0.001), ['click', 'mm-ft-mark'], AXIS_FT(b), AT_FT(b, 0.4), DIAL_FT(b), AT_FT(b), STEP_FT(b), AT_FT(b, 0.001), ...MARK_FT(2)];
  const TAPS_FT = (T, v) => [['set', 'mm-ft-t', T], ['until', `${PR}.T===${T}&&${PR}.ran===null`, 1], ['click', 'mm-ft-go'], ['until', `!${PR}.going&&${PR}.v==='${v}'`, 7]];
  return [
    { sim: FT, missions: [
      // 1 long: both sides of the peak at 16, each mark 35 to 65 percent of its height as printed: 45 pairs, 15.50 to 15.70 with 16.50 to 16.90.
      // Open: the high peak at its half height, the feet of the right one, two marks on one side, one mark on each peak. The last mark may end 8 px off in the close-up
      { steps: [...OPEN_FT('b'), ...PAIR_FT(6, 9.15), Q_FT(51, 49), NOT_YET(FT, 'long', 'the high peak'),
          ...PAIR_FT(14.5, 17.5), Q_FT(3, 19), NOT_YET(FT, 'long', 'the feet of the right peak'),
          ...PAIR_FT(15.3, 15.65), ['until', `${PR}.q.side`, 1], NOT_YET(FT, 'long', 'two marks on one side'),
          ...PAIR_FT(10.25, 16.65), ['until', `${PR}.q.two&&${PR}.q.p[1]>=35&&${PR}.q.p[1]<=65`, 1], NOT_YET(FT, 'long', 'a mark on each peak'),
          ...PAIR_FT(16.2, 15.6), NOT_YET(FT, 'long', 'the top'),
          DIAL_FT(16.7), AT_FT(16.7, 0.2), ...MARK_FT(2), NOW(FT, 'long')],
        band: { drag: 91, r: 6, axis: 'x' } },
      // 2 own: a mark from 11.9 to 12.1, where the arrow points straight down. Open: the top of the curve, the middle between its half heights, the frequency
      // that is seen in time, 10.0, and 11.80. The last pull starts from 10.8: a finger's first 15 px reach no page, so a pull of 0.2 is for the buttons
      { steps: [...OPEN_FT('o'), ...[10.6, 9.4, 11.3, 10, 11.8].flatMap(w => [AXIS_FT(w), DIAL_FT(w), STEP_FT(w), AT_FT(w, 0.001), ['click', 'mm-ft-mark'], ['until', `(q=>!!q.chip&&q.chip.state!=='ok')(${PR})`, 1], NOT_YET(FT, 'own', String(w))]),
          AXIS_FT(10.8), AT_FT(10.8, 0.4), DIAL_FT(12), AT_FT(12, 0.11), ['click', 'mm-ft-mark'], NOW(FT, 'own')],
        band: { drag: 44, r: 6, axis: 'x' } },
      // 3 taps: every 4.00 s or more, and 1.20 or more as printed: 4.32 to 4.48. Open: 4.00, 4.50, 4.72, the slider's end (4.80) and 3.76, strong and too often
      { steps: [FRESH(FT), ['click', 'sk-mm-ft-k'], ['until', `${PR}.tab==='k'&&${PR}.v===null`, 1],
          ...TAPS_FT(4, '0.79'), NOT_YET(FT, 'taps', '4.00'), ...TAPS_FT(4.5, '1.15'), NOT_YET(FT, 'taps', '4.50'), ...TAPS_FT(4.72, '0.77'), NOT_YET(FT, 'taps', '4.72'), ...TAPS_FT(4.8, '0.82'), NOT_YET(FT, 'taps', '4.80, the end'),
          ...TAPS_FT(3.76, '1.63'), NOT_YET(FT, 'taps', '3.76'), ['set', 'mm-ft-t', 4.4], ['until', `${PR}.ran===null`, 1], NOT_YET(FT, 'taps', '4.40 before the taps'), ['click', 'mm-ft-go'], ['until', DONE(FT, 'taps'), 7]],
        band: { slider: 'mm-ft-t', values: [4.32, 4.48] } }] },
  ];
  })(),
  // ── chapter H, lesson 4 · a flash in glass, a map of tones (from here to the last })(), into the common file) ──
  ...(() => {
  const BW = 'mm-fourier.mm-bandwidth-theorem';
  const BW_T = v => ['set', 'mm-bw-t', v], BW_B = v => ['set', 'mm-bw-b', v], BW_W = v => ['set', 'mm-bw-w', v];
  // send the flash that is set, and wait until this number stands behind the glass
  const BW_OUT = n => [['click', 'mm-bw-go'], ['until', `${PR}.run==='done'&&${PR}.out==='${n}'`, 12]];
  // the flash that finishes a mission: the check moves its slider to both ends of the band, so no number is waited for here
  const BW_LAST = t => [BW_T(t), ['click', 'mm-bw-go'], ['until', `${PR}.run==='done'`, 12]];
  const BW_TRY = (t, n, id) => [BW_T(t), ...BW_OUT(n), NOT_YET(BW, id, 'a flash of ' + t + ' fs')];
  const BW_FREE = [FRESH(BW), ANSWER(1), ['until', `${PR}.stage==='end'`, 12], NOT_YET(BW, null, 'the reveal')];
  // the window, and the two printed distances in σ: clicks, tones
  const BW_SEE = (w, c, t) => [BW_W(w), ['until', `${PR}.c==='${c}'&&${PR}.to==='${t}'`, 3]];
  return [
    { sim: BW, missions: [
      // 1 shortest: 9.0, 9.5 or 10.0 fs (out 13.5, 13.4, 13.5). Open: the flash as it stands (20 fs: 20.5), 3 (30.1), 8.5 and 10.5 (13.6), and a good flash not sent
      { steps: [...BW_FREE, ...BW_OUT('20.5'), NOT_YET(BW, null, 'the flash as it stands'), ...BW_TRY(3, '30.1', null), ...BW_TRY(8.5, '13.6', null), ...BW_TRY(10.5, '13.6', null),
          BW_T(9), NOT_YET(BW, null, 'a flash that was not sent'), ...BW_LAST(9.5), NOW(BW, 'shortest')],
        band: { slider: 'mm-bw-t', values: [9, 10] } },
      // 2 mirrors: 4 or 5 bounces with 3.0 … 4.5 fs (8 of 455 settings), after mission 1. Open: 9.5 fs with 4 (9.6), 5 fs with 4 (5.4), 4 fs with 3 (8.5) and with 6 (8.5)
      { steps: [...BW_FREE, BW_T(9.5), ...BW_OUT('13.4'), NOW(BW, 'shortest'), BW_B(4), ...BW_TRY(9.5, '9.6', 'mirrors'), ...BW_TRY(5, '5.4', 'mirrors'), BW_B(3), ...BW_TRY(4, '8.5', 'mirrors'),
          BW_B(6), ...BW_TRY(4, '8.5', 'mirrors'), BW_B(4), ...BW_LAST(4), NOW(BW, 'mirrors')],
        band: { slider: 'mm-bw-t', values: [3, 4.5] } },
      // 3 window: 9.0, 9.5 or 10.0 ms. Open: 3 (clicks 16.7, tones 1.7), 20 (2.5, 11.3), 8.5 (5.9, 4.8), 10.5 (4.8, 5.9). The tab needs no answer to the prediction
      { steps: [FRESH(BW), ['click', 'sk-mm-bw-b'], ['until', `${PR}.tab==='b'`, 2], NOT_YET(BW, null, 'the tab as it opens'), ...BW_SEE(3, '16.7', '1.7'), NOT_YET(BW, null, 'a window of 3 ms'),
          ...BW_SEE(20, '2.5', '11.3'), NOT_YET(BW, null, '20 ms'), ...BW_SEE(8.5, '5.9', '4.8'), NOT_YET(BW, null, '8.5 ms'), ...BW_SEE(10.5, '4.8', '5.9'), NOT_YET(BW, null, '10.5 ms'),
          BW_W(9.5), NOW(BW, 'window')],
        band: { slider: 'mm-bw-w', values: [9, 10] } }] },
  ];
  })(),
  // ── kicks and pushes on a mass and its spring
  { sim: DD, missions: [
    // 1 two: 40 to 51 ms, 12 places of 196. Open: 5 ms, ״short is a kick״ (100.0 and 98.0); 20; the two edges 39 and 52; two periods of the fast one, 90; 200
    { steps: [...REVEALED_DD, ...WRONG_PUSH_DD(5, 100, 98), ...WRONG_PUSH_DD(20, 99.8, 70.4), ...WRONG_PUSH_DD(39, 99.4, 14.7), ...WRONG_PUSH_DD(52, 98.9, 13.1),
        ...WRONG_PUSH_DD(90, 96.7, 0.3), ...WRONG_PUSH_DD(200, 84.1, 7.1), ['set', 'mm-dd-tau', 45], ['click', 'mm-dd-push'], FOUND_DD('two')],
      band: { slider: 'mm-dd-tau', values: [40, 51] } },
    // 2 stop: the second kick at 300, 310 or 320 ms. Open: 150, where it opens (146 %); a whole period, 630 (200); 160 (139); the two edges 290 (24) and 330 (16)
    { steps: [...KICKS_DD, ...WRONG_KICKS_DD('stop', '150', 146), KICK_DD(1, 630), ...WRONG_KICKS_DD('stop', '630', 200), KICK_DD(1, 160), ...WRONG_KICKS_DD('stop', '160', 139),
        KICK_DD(1, 290), ...WRONG_KICKS_DD('stop', '290', 24), KICK_DD(1, 330), ...WRONG_KICKS_DD('stop', '330', 16), KICK_DD(1, 310), RUN_DD, FOUND_DD('stop')],
      band: { drag: 24, r: 6 } },
    // 3 three: the second at 200 to 220 with the third at 410 to 430, 7 settings of 2415. The third kick comes with mission 2.
    // Open: half a period after each, 310 and 630 (100 %); 160 and 310 (104); 100 and 200 (208); 220 and 440 (18)
    { steps: [...KICKS_DD, KICK_DD(1, 310), RUN_DD, FOUND_DD('stop'), KICK_DD(2, 630), ...WRONG_KICKS_DD('three', '310,630', 100), KICK_DD(1, 160), KICK_DD(2, 310), ...WRONG_KICKS_DD('three', '160,310', 104),
        KICK_DD(1, 100), KICK_DD(2, 200), ...WRONG_KICKS_DD('three', '100,200', 208), KICK_DD(2, 440), KICK_DD(1, 220), ...WRONG_KICKS_DD('three', '220,440', 18), KICK_DD(1, 210), KICK_DD(2, 420), RUN_DD, FOUND_DD('three')],
      band: { drag: 28, r: 6 } }] },
];
