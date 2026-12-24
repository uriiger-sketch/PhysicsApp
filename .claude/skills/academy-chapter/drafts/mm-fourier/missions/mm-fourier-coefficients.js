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

module.exports = [
  { sim: FC_KEY, missions: [
    // 1 empty: one direction for each tone, a step of 5° beside each still passes (0.8 %). Open: 0° only (64.9 %), without tone 5 (10.5 %), 15° beside (6.7 %)
    { steps: [...FC_EMPTY, FC_TAKE], band: { drag: FC_EMPTY.length - 1, r: 6 } },
    // 2 late: 85 % alone, one of 20 places. Open: 35, 10, 80, 65
    { steps: FC_LATE, band: { slider: 'mm-fc-d', values: [85, 85] } },
    // 3 low: 30 settings of 576, tone 2 within a step of 0° or 180° and tone 3 within two of 180°. Open: (180°, 0°) 2.00, (90°, 90°) and (120°, 240°) 1.80, (45°, 180°) 1.51
    { steps: [...FC_LOW, ['click', 'mm-fc-ok']], band: { drag: FC_LOW.length - 1, r: 6 } }] },
];
