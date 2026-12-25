// Mission recipes (tests/check_missions.js): the Academy -- analytical mechanics
// (the course `analytical-mechanics`; a file a course, acad-<course id>.js). The
// form, and what FRESH and NOT_YET are for: the head of acad-math-methods.js. A
// lesson's own constants stand inside its block and begin with its two letters.
// Everything waited for is a printed number, as the figure's _probe() gives it.
// A change of a mission changes its recipe in the same commit.

const DONE = (key, id) => `!!((state.missions||{})['${key}']||{})['${id}']`;
const CHECK = (key, id, what) => ['eval', `new Promise((ok, no) => {
  document.getElementById('sim-canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift', bubbles: true, cancelable: true }));
  setTimeout(() => { const g = Object.keys((state.missions || {})['${key}'] || {})${id ? `.filter(k => k === '${id}')` : ''};
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250); })`];
const FRESH = key => CHECK(key, null, 'at the opening state');
const NOT_YET = (key, id, what) => CHECK(key, id, what);
const NOW = (key, id) => ['until', DONE(key, id), 1];
const PR = 'document.getElementById(\'sim-canvas\')._probe()';
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];
const BR_KEY = 'am-variational.am-brachistochrone';
const BR_P = "document.getElementById('sim-canvas')._probe()";
const BR_CHECK = (id, what) => ['eval', `new Promise((ok, no) => setTimeout(() => { const g = Object.keys((state.missions || {})['${BR_KEY}'] || {})${id ? `.filter(k => k === '${id}')` : ''};
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250))`];
const BR_OPEN = (id, seen, what) => [['until', `(p=>${seen})(${BR_P})`, 8], BR_CHECK(id, what)];
const BR_ANSWER = [BR_CHECK(null, 'at the opening state'), ['until', `(p=>p.shut&&p.stage==='ask')(${BR_P})`, 1], ['click', '.sk-predict .sk-opt:nth-of-type(1)'],
  ['until', `${BR_P}.stage==='free'`, 12], BR_CHECK(null, 'the reveal')];
const BR_QUICK = [BR_CHECK(null, 'at the opening state'), ['click', '.sk-predict .sk-opt:nth-of-type(1)'], ['until', `${BR_P}.stage==='rev'`, 2], ['click', 'am-br-pt'], ['until', `${BR_P}.stage==='free'`, 2]];
const BR_DRAG = (i, d) => ['drag', `(W,H,p)=>{const a=p.px[${i}],y=a[1]+(${d}-p.d[${i - 1}])*p.k;return [a,[a[0],(a[1]+y)/2],[a[0],y]];}`];
const BR_GO = ['click', 'am-br-go'];
const BR_RACE = (t, id, what) => [BR_GO, ['until', `${BR_P}.state==='run'`, 1], BR_GO, ...BR_OPEN(id, `p.state==='done'&&p.now&&${t ? `p.now.t==='${t}'` : 'p.now.stuck>0&&!p.now.t'}`, what)];
const BR_WON = id => [BR_GO, ['until', `!!((state.missions||{})['${BR_KEY}']||{})['${id}']`, 6]];
const BR_RESET = ['click', 'am-br-0'];
const BR_FIRST = [...BR_ANSWER, ...BR_RACE('1.86', null, 'the straight slide'), BR_DRAG(2, 0.9), ...BR_RACE('1.80', null, 'the middle point alone, at its best'),
  BR_RESET, BR_DRAG(3, 0.9), ...BR_RACE('1.84', null, 'the last point alone, at its best'), BR_DRAG(1, 0.9), ...BR_OPEN(null, 'p.moved.length===2', 'two points moved'), ...BR_RACE('1.46', null, 'two points'),
  BR_RESET, BR_DRAG(1, 2.0), ...BR_RACE('1.64', null, 'the first alone, too deep'), BR_DRAG(1, 0.95), BR_CHECK(null, 'the right place, not raced')];
const BR_BEAT = [...BR_QUICK, BR_DRAG(1, 1), BR_DRAG(2, 1), BR_DRAG(3, 1), ...BR_RACE('1.32', 'beat', "all at B's depth"),
  BR_DRAG(1, 2.5), BR_DRAG(2, 2.5), BR_DRAG(3, 2.5), ...BR_RACE('1.37', 'beat', 'all the way down'), BR_DRAG(2, 0), ...BR_RACE(null, 'beat', "a point at A's height"),
  BR_DRAG(1, 0.5), BR_DRAG(2, 1), BR_DRAG(3, 1.2), ...BR_RACE('1.45', 'beat', 'a slow start'), BR_DRAG(1, 1.4), BR_DRAG(3, 1.5), BR_DRAG(2, 1.6), BR_CHECK('beat', 'the right slide, not raced')];
const BR_RULE = [...BR_QUICK, ['click', 'sk-am-br-s'], ['until', `(p=>p.tab==='s'&&p.C===0.2)(${BR_P})`, 1], BR_CHECK(null, 'the tab at its opening'),
  ...[[0.21, '2.65'], [0.17, '4.92'], [0.182, '4.13'], [0.188, '3.78']].flatMap(([v, x]) => [['set', 'am-br-c', v], ...BR_OPEN(null, `p.C===${v}&&!p.exact&&p.chip&&p.chip.state==='todo'&&p.x.toFixed(2)==='${x}'`, `a number of ${v}`)])];
const LE_KEY = 'am-lagrange.am-lagrange-equations';
const LE_P = "document.getElementById('sim-canvas')._probe()";
const LE_CHECK = (id, what) => ['eval', `new Promise((ok, no) => setTimeout(() => { const g = Object.keys((state.missions || {})['${LE_KEY}'] || {})${id ? `.filter(k => k === '${id}')` : ''};
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250))`];
const LE_OPEN = (id, seen, what) => [['until', `(p=>${seen})(${LE_P})`, 8], LE_CHECK(id, what)];
const LE_ANSWER = [LE_CHECK(null, 'at the opening state'), ['until', `(p=>p.shut&&p.stage==='ask')(${LE_P})`, 1], ['click', '.sk-predict .sk-opt:nth-of-type(1)'],
  ['until', `${LE_P}.stage==='free'`, 12], LE_CHECK(null, 'the reveal')];
const LE_MARK = [LE_CHECK(null, 'at the opening state'), ['click', '.sk-predict .sk-opt:nth-of-type(1)'], ['until', `${LE_P}.stage==='rev'`, 2], ['click', 'sk-am-le-m'],
  ['until', `(p=>p.stage==='free'&&p.tab==='m'&&p.d===50&&p.M===0.3)(${LE_P})`, 2], LE_CHECK(null, 'the tab at its opening')];
const LE_GO = ['click', 'am-le-go'];
const LE_RUN = [LE_GO, ['until', `${LE_P}.state==='run'`, 1], LE_GO, ['until', `${LE_P}.state==='done'`, 2]];
const LE_WON = id => [['until', `!!((state.missions||{})['${LE_KEY}']||{})['${id}']`, 10]];
const LE_PAIR = (i, j, apart, what) => [['click', `am-le-x${i}`], ['click', `am-le-y${j}`], ...LE_RUN, ...LE_OPEN(null, `p.card.join()==='${i},${j}'&&p.state==='done'&&${apart === null ? 'p.apart===null&&!p.seen' : `p.apart!==null&&Math.abs(p.apart-${apart})<0.002`}&&p.chip.state==='todo'`, what)];
const LE_DRAG = d => ['drag', `(W,H,p)=>{const a=p.knob,s=${d}-p.d,b=[a[0]+s*p.dir[0],a[1]+s*p.dir[1]];return [a,[(a[0]+b[0])/2,(a[1]+b[1])/2],b];}`];
const LE_AT = d => ['until', `Math.abs(${LE_P}.d-${d})<=0.5`, 2];
const LE_SIDE = (id, lo, hi, what) => [...LE_RUN, ...LE_OPEN(id, `p.state==='done'&&p.side>=${lo}&&p.side<=${hi}`, what)];
const LE_MASS = (M, s) => [['set', 'am-le-m', M], ['until', `(p=>p.M===${M}&&p.state==='idle')(${LE_P})`, 1], ...LE_SIDE('middle', s, s, `a cart of ${M} kg`)];
const LE_25 = ['eval', `new Promise(async (ok, no) => { const f = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    for (let i = 0; i < 60; i++) { const v = ${LE_P}.d; if (v === 25) return ok(); document.getElementById(v > 25 ? 'btn-am-le-up' : 'btn-am-le-dn').click(); await f(); } no(new Error('the mark is not at 25')); })`];
const LE_BUILD = [...LE_ANSWER, ...LE_PAIR(0, 1, null, 'the right cards, and no wrong pair was run'), ...LE_PAIR(1, 1, 0.175, 'the cards as they lay'), ...LE_PAIR(2, 1, 0, 'the weight on the other side'),
  ...LE_PAIR(0, 0, 0, 'y with the other sign'), ...LE_PAIR(0, 2, 0.268, 'y with X in it'), ['click', 'am-le-x0'], ['click', 'am-le-y1'], LE_CHECK(null, 'the right cards, not run')];
const LE_STILL = [...LE_MARK, ...LE_SIDE(null, 38.6, 38.6, 'the weight'), LE_DRAG(25), LE_AT(25), ...LE_SIDE(null, 5.7, 7.1, 'the middle of the rod'),
  LE_DRAG(0), LE_AT(0), ...LE_SIDE(null, 25, 25.7, 'the cart'), LE_DRAG(20), LE_CHECK(null, 'the right place, not run')];
const LE_MIDDLE = [...LE_MARK, LE_DRAG(25), LE_AT(25), LE_25, ...LE_SIDE('middle', 6.4, 6.4, 'the mass it had'), ...LE_MASS(0.15, 4.6), ...LE_MASS(0.25, 3.6)];

module.exports = [
  // ── chapter A, lesson 1 · a bowl, two covers, stripes (from here to the last })(), into the common file) ──
  ...(() => {
  const FP = 'am-variational.am-fermat-principle';
  const TAB = t => [['click', `sk-am-fp-t${t}`], ['until', `${PR}.tab==='${t}'`, 1]];
  // the signal in whole percents as it is drawn, nothing moves and nothing waits to be judged
  const SIG = n => ['until', `(q=>q.rest&&!q.due&&q.pct===${n}&&q.drawn===${n})(${PR})`, 4];
  // edge i of the opening (0 the left one, 1 the right one) to v cm
  const EDGE = (i, v) => ['drag', `(W,H,p,cv)=>(q=>[q.hands[${i}],[q.hands[${i}][0]+(${v}-(${i}?q.r:q.l))*q.cm,q.hands[${i}][1]]])(cv._probe())`];
  const AT = (l, r) => ['until', `(q=>q.l===${l}&&q.r===${r})(${PR})`, 1];
  const REVEAL = [FRESH(FP), ANSWER(1), ['until', `${PR}.stage===2`, 12], SIG(171), NOT_YET(FP, null, 'the reveal')];
  const DEPTH = (e, n) => [['set', 'am-fp-e', e], SIG(n), NOT_YET(FP, 'equal', 'a bowl of ' + e + ' cm')];
  const OPENING = (l, r, n) => [AT(l, r), SIG(n), NOT_YET(FP, 'strip', 'an opening from ' + l + ' to ' + r)];
  const STRIPES = (d, n) => [['set', 'am-fp-d', d], SIG(n), NOT_YET(FP, 'stripes', 'stripes of ' + d + ' cm')];
  const strip = [FRESH(FP), ...TAB('c'), ...OPENING(-60, 60, 100),
    EDGE(0, -12), EDGE(1, 12), ...OPENING(-12, 12, 18), EDGE(1, 57), EDGE(0, 33), ...OPENING(33, 57, 18),
    EDGE(0, -57), EDGE(1, -33), ...OPENING(-57, -33, 9), EDGE(1, 25), EDGE(0, 16), ...OPENING(16, 25, 68),
    EDGE(1, 40), EDGE(0, 8), ...OPENING(8, 40, 130), EDGE(0, 11), ...OPENING(11, 40, 122), EDGE(1, 31)];
  return [
    { sim: FP, missions: [
      // 1 equal: a bowl of 25, 26, 27 or 28 cm of the 41 depths (520, 822, 885, 674 %). Near misses: 24 (238 %) and 29 (335 %)
      { steps: [...REVEAL, ...DEPTH(0, 100), ...DEPTH(20, 203), ...DEPTH(30, 239), ...DEPTH(24, 238), ...DEPTH(29, 335), ['set', 'am-fp-e', 27], NOW(FP, 'equal')],
        band: { slider: 'am-fp-e', values: [25, 28] } },
      // 2 strip: from 11 to 31, 131 %; 82 of the 7260 openings finish it. Near misses: 16 to 25 (68 %), 8 to 40 (130 %, but 32 cm).
      // Wrong too: the middle, under B, the left end. Either edge may end 6 px off
      { steps: [...strip, NOW(FP, 'strip')], band: { drag: strip.length - 1, r: 6 } },
      // 3 stripes: a period of 4.0, 4.2, 4.4 or 4.6 of the 31 (44, 52, 48, 40 %). Near misses: 3.8 (31 %) and 4.8 (33 %)
      { steps: [FRESH(FP), ...TAB('s'), SIG(4), NOT_YET(FP, null, 'the tab as it opens'), ['click', 'am-fp-st'], ['until', `${PR}.on`, 1], SIG(3), NOT_YET(FP, 'stripes', 'stripes of 2 cm'),
          ...STRIPES(8, 6), ...STRIPES(6, 11), ...STRIPES(3, 8), ...STRIPES(3.8, 31), ...STRIPES(4.8, 33), ['set', 'am-fp-d', 4.2], NOW(FP, 'stripes')],
        band: { slider: 'am-fp-d', values: [4, 4.6] } }] },
  ];
  })(),
  { sim: BR_KEY, missions: [
    // 1 first: the first point alone, 21 of its 51 places (0.55 to 1.55 m; best 1.48 s at 0.85). Open: the middle alone 1.80 at best, the last alone 1.84, two points, the first at 2.0 m 1.64
    { steps: [...BR_FIRST, ...BR_WON('first')], band: { drag: BR_FIRST.length - 2, r: 6, axis: 'y' } },
    // 2 beat: 5583 of 132 651 settings, best 1.25 s near (1.4, 1.6, 1.5). Open: (1, 1, 1) 1.32, (2.5, 2.5, 2.5) 1.37, (0.5, 1, 1.2) 1.45
    { steps: [...BR_BEAT, ...BR_WON('beat')], band: { drag: BR_BEAT.length - 2, r: 6, axis: 'y' } },
    // 3 rule: 0.184 (4.01 m) and 0.186 (3.90 m), 2 of 31 places. Open: 0.182 and 0.188 beside them
    { steps: [...BR_RULE, ['set', 'am-br-c', 0.184]], band: { slider: 'am-br-c', values: [0.184, 0.186] } }] },
  // ── chapter A, lesson 3 · a film between two rings (from here to the last })(), into the common file) ──
  ...(() => {
  const EL = 'am-variational.am-euler-lagrange';
  // the sliders are hidden before the answer; the answer parts the rings for 5 s, and the film falls: its end is the two flat films at 6.7
  const OPEN_EL = [FRESH(EL), ['until', `${PR}.shut&&document.getElementById('inp-am-el-d').offsetParent===null`, 1], ANSWER(1),
    ['until', `${PR}.stage==='free'&&${PR}.film==='gone'&&${PR}.D===6.7&&${PR}.R===5`, 9], NOT_YET(EL, null, 'the reveal')];
  const SET_EL = (id, v, there) => [['set', 'am-el-' + id, v], ['until', there, 3]];
  const RING_EL = (r, film) => SET_EL('r', r, `${PR}.R===${r}&&${PR}.film==='${film}'&&(${PR}.w===null)===${film === 'gone'}`);
  const TAB_EL = t => [FRESH(EL), ['click', 'sk-am-el-t' + t], ['until', `${PR}.tab==='${t}'`, 1]];
  // the hoop pulled by its upper edge to a radius, and left there: the film runs to its end
  const HOOP_EL = w => ['drag', `(W,H,p)=>[[p.hoop[0],p.hoop[1]],[p.hoop[0],p.yc-${w}*p.k]]`];
  const LEFT_EL = (w, end) => ['until', `${PR}.hw===${w}&&!${PR}.going&&${PR}.held==='${end}'`, 3];
  // the same with the buttons, and ״שחררו״
  const STEP_EL = w => [['eval', `(()=>{const d=Math.round((${w}-${PR}.hw)*10),b=document.getElementById('btn-am-el-w-'+(d>0?'up':'dn'));for(let i=0;i<Math.abs(d);i++)b.click();})()`],
    ['until', `${PR}.hw===${w}&&${PR}.held==='held'`, 1], ['click', 'am-el-go']];
  const MARK_EL = m => [['set', 'am-el-m', m], ['until', `${PR}.m===${m}&&${PR}.chip===null`, 1], ['click', 'am-el-card'], ['until', `${PR}.chip!==null&&${PR}.lift===0&&!${PR}.off`, 2]];
  return [
    { sim: EL, missions: [
      // 1 ring: 8.0 cm apart, 6.1 to 6.4: 4 of 41 places of the ring's slider. Open: 5.0 and 6.0, which hold no film, 6.5 and 8.0, which hold one with room, and 6.2 at 7.9
      { steps: [...OPEN_EL, ...SET_EL('d', 8, `${PR}.D===8`), NOT_YET(EL, 'ring', '5.0'), ...RING_EL(6, 'gone'), NOT_YET(EL, 'ring', '6.0'), ...RING_EL(8, 'stand'), NOT_YET(EL, 'ring', '8.0'),
          ...RING_EL(6.5, 'stand'), NOT_YET(EL, 'ring', '6.5'), ...SET_EL('d', 7.9, `${PR}.D===7.9`), ...RING_EL(6.2, 'stand'), NOT_YET(EL, 'ring', '6.2 at 7.9'),
          ...RING_EL(8, 'stand'), ...SET_EL('d', 8, `${PR}.D===8`), NOT_YET(EL, 'ring', '8.0 again'), ['set', 'am-el-r', 6.4], NOW(EL, 'ring')],
        band: { slider: 'am-el-r', values: [6.1, 6.4] } },
      // 2 waist: left at 1.2 to 1.6, and back: 5 of 41 places. Open: 1.0 and 1.1, which close, 1.7, 1.8, 2.5 and the first 4.2, which come back
      { steps: [...TAB_EL('w'), ['click', 'am-el-go'], LEFT_EL(4.2, 'free'), NOT_YET(EL, 'waist', '4.2'), ...STEP_EL(1), LEFT_EL(1, 'broken'), NOT_YET(EL, 'waist', '1.0'), ...STEP_EL(1.1), LEFT_EL(1.1, 'broken'), NOT_YET(EL, 'waist', '1.1'),
          ...STEP_EL(1.7), LEFT_EL(1.7, 'free'), NOT_YET(EL, 'waist', '1.7'), HOOP_EL(2.5), LEFT_EL(2.5, 'free'), NOT_YET(EL, 'waist', '2.5'), HOOP_EL(1.4), ['until', DONE(EL, 'waist'), 3]],
        band: { drag: 24, r: 6, axis: 'y' } },
      // 3 hidden: the mark at 2.7, 2.8 or 2.9: 3 of 26 places. Open: where it starts (4.0), the lowest that is seen (3.4), the edge drawn on (2.2), 3.9, 2.6 and 3.0
      { steps: [...TAB_EL('h'), ...[3.4, 2.2, 3.9, 2.6, 3].flatMap(m => [...MARK_EL(m), NOT_YET(EL, 'hidden', String(m))]), ['set', 'am-el-m', 4], ['click', 'am-el-card'], ['until', `${PR}.chip!==null`, 1], NOT_YET(EL, 'hidden', '4.0'),
          ['set', 'am-el-m', 2.9], ['click', 'am-el-card'], ['until', DONE(EL, 'hidden'), 3]],
        band: { slider: 'am-el-m', values: [2.7, 2.9] } }] },
  ];
  })(),
  // ── chapter A, lesson 4 · a map of motions (from here to the last })(), into the course's file) ──
  ...(() => {
  const LA = 'am-variational.am-least-action';
  // the point is taken where it stands and carried to (across, up); the body then does that motion
  const LA_TO = (x, y) => ['drag', `(W,H,p)=>[[p.at[0],p.at[1]],[p.at[0]+(${x}-p.p[0])*p.at[2],p.at[1]-(${y}-p.p[1])*p.at[3]]]`];
  const LA_SEE = (S, sec) => ['until', `${PR}.S==='${S}'&&${PR}.run==='run'`, sec || 3];
  const LA_TRY = (x, y, S, id, what) => [LA_TO(x, y), LA_SEE(S), NOT_YET(LA, id, what)];
  const LA_T = v => ['set', 'am-la-t', v];
  const LA_BALL = [FRESH(LA), ['click', 'sk-am-la-a'], ['until', `${PR}.tab==='a'`, 2], NOT_YET(LA, null, 'the ball in the hand')];
  const LA_SPRING = [FRESH(LA), ANSWER(4), ['until', `${PR}.stage==='rev'`, 3], NOT_YET(LA, null, 'the reveal'), ['click', 'am-la-end'], ['until', `${PR}.stage==='free'`, 3], NOT_YET(LA, null, 'the end of the reveal')];
  return [
    { sim: LA, missions: [
      // 1 ball: S of −7.90 J·s or less, 51 of 8211 places (4.4 … 5.4 m, 0.2 m to each side). Open: 4.0 m (−7.73), 6.0 m (−7.60), 4.9 m with the top 1.0 late or early (−6.77)
      { steps: [...LA_BALL, ...LA_TRY(0, 4, '−7.73', null, '4.0 m'), ...LA_TRY(0, 6, '−7.60', null, '6.0 m'), ...LA_TRY(1, 4.9, '−6.77', null, 'a late top'), ...LA_TRY(-1, 4.9, '−6.77', null, 'an early top'),
          LA_TO(0, 4.9), NOW(LA, 'ball')],
        band: { drag: 16, r: 6 } },
      // 2 sum: with T + U, −7.90 or less, 51 places (−5.4 … −4.4 m). Open: the hand (0.00), the true throw (24.01), the place below with T − U (24.01)
      { steps: [...LA_BALL, ['click', 'am-la-sg'], ['until', `${PR}.sg===1&&${PR}.S==='0.00'`, 2], NOT_YET(LA, null, 'the hand, with the sum'), ...LA_TRY(0, 4.9, '24.01', null, 'the true throw, with the sum'),
          ['click', 'am-la-sg'], ['until', `${PR}.sg===-1&&${PR}.S==='−8.00'`, 2], NOW(LA, 'ball'), ...LA_TRY(0, -4, '18.40', 'sum', 'below, with the difference'),
          ['click', 'am-la-sg'], ['until', `${PR}.sg===1&&${PR}.S==='−7.73'`, 2], NOT_YET(LA, 'sum', '−4.0 m'), LA_TO(0, -4.9), NOW(LA, 'sum')],
        band: { drag: 19, r: 6 } },
      // 3 half: a negative S at 0.32 s, the shortest that has one. Open: 0.50 s (−12.10), 0.33 s (−1.24), 0.31 s (0.33), 0.32 s on the pin (0.00) and to the side (9.13)
      { steps: [...LA_SPRING, LA_T(0.32), ['until', `${PR}.S==='0.00'&&!!${PR}.chip`, 3], NOT_YET(LA, null, 'the mass at rest, 0.32 s'), ...LA_TRY(4, 0, '9.14', null, 'to the side, 0.32 s'),
          LA_T(0.5), ...LA_TRY(0, 8, '−12.10', null, '0.50 s'), LA_T(0.33), LA_SEE('−1.24'), NOT_YET(LA, null, '0.33 s'), LA_T(0.31), LA_SEE('0.33'), NOT_YET(LA, null, '0.31 s'),
          LA_T(0.32), NOW(LA, 'half')],
        band: { slider: 'am-la-t', values: [0.32, 0.32], exact: 'at 0.33 there is a shorter one, and the sentence says: as short as possible' } }] },
  ];
  })(),
  // ── chapter B, lesson 1 · screws in a frame of rods, and a cart on two wheels (from here to the last })(), into the common file) ──
  ...(() => {
  const GC = 'am-lagrange.am-generalized-coordinates';
  // the answer, the seven seconds of the frame, and nothing is finished by them
  const OPEN_GC = [FRESH(GC), ['until', `${PR}.shut`, 1], ANSWER(2), ['until', `${PR}.stage===2&&${PR}.n===0`, 12], NOT_YET(GC, null, 'the frame shows the answer')];
  const RODS_GC = n => [['click', 'am-gc-n' + n], ['until', `(q=>q.N===${n}&&!q.open&&q.n===0)(${PR})`, 1]];
  // a tap on each screw named; `tight`: what is then tight, 1 or 0 for each screw
  const TURN_GC = (list, tight) => [...list.map(i => ['tap', `(W,H,p,cv)=>p.p[${i - 1}]`]), ['until', `${PR}.tight.join('')==='${tight}'`, 1]];
  const SHAKE_GC = moves => [['click', 'am-gc-shake'], ['until', `(q=>!q.shaking&&!!q.said&&q.said.moves===${moves})(${PR})`, 5]];
  const CART_GC = [['click', 'sk-am-gc-tc'], ['until', `${PR}.tab==='c'`, 1]];
  // the handle once round a circle of r metres whose middle lies in the direction d (degrees) from the ring, or aside by r metres and back
  const ROUND_GC = (r, d) => ['drag', `(W,H,p,cv)=>{const o=[],k=p.px,d=${d}*Math.PI/180,x=p.ring[0]+${r}*k*Math.cos(d),y=p.ring[1]-${r}*k*Math.sin(d);for(let i=0;i<=48;i++){const u=d+Math.PI+2*Math.PI*i/48;o.push([x+${r}*k*Math.cos(u),y-${r}*k*Math.sin(u)]);}return o;}`];
  const ASIDE_GC = r => ['drag', `(W,H,p,cv)=>[p.ring,[p.ring[0]+${r}*p.px,p.ring[1]],p.ring]`];
  // the handle is back in its ring, and the cart has turned by lo to hi degrees; then the cart is set back
  const BACK_GC = (lo, hi, what) => [['until', `(q=>!q.due&&q.moved&&q.r<=0.1&&q.turn>=${lo}&&q.turn<=${hi})(${PR})`, 2], NOT_YET(GC, 'cart', what), ['click', 'am-gc-zero'], ['until', `${PR}.moved===false`, 1]];
  const cart = [FRESH(GC), ...CART_GC, ASIDE_GC(1), ...BACK_GC(0, 1, 'a metre aside and back'), ROUND_GC(0.3, 180), ...BACK_GC(29, 33, 'a round of 0.3 m'),
    ROUND_GC(0.8, 270), ...BACK_GC(0, 3, 'a round of 0.8 m right behind the ring'), ROUND_GC(0.6, 180)];
  return [
    { sim: GC, missions: [
      // 1 five: any of the 10 pairs, then any of the 3 that share no screw with it. Open: one screw, three, the same pair again, a pair with one screw of the first
      { steps: [...OPEN_GC, ...RODS_GC(5), ...SHAKE_GC(true), ...TURN_GC([3], '00100'), ...SHAKE_GC(true), NOT_YET(GC, null, 'one screw'), ...TURN_GC([1, 4], '10110'), ...SHAKE_GC(false), NOT_YET(GC, null, 'three screws'),
          ...TURN_GC([3], '10010'), ...SHAKE_GC(false), NOT_YET(GC, null, 'one pair'), ...SHAKE_GC(false), NOT_YET(GC, null, 'the same pair twice'), ...TURN_GC([4, 2], '11000'), ...SHAKE_GC(false), NOT_YET(GC, null, 'a pair with a screw of the first'),
          ...TURN_GC([1, 5], '01001'), ...SHAKE_GC(false), NOW(GC, 'five')],
        band: { open: 'any pair of the five screws, and then any of the three pairs that share no screw with it' } },
      // 2 arm: all three screws (1 of 8 settings), after the free arm has moved in a shake. Open: all three at once, one, two
      { steps: [...OPEN_GC, ['click', 'am-gc-end'], ['until', `${PR}.open`, 1], ...TURN_GC([1, 2, 3], '1110'), ...SHAKE_GC(false), NOT_YET(GC, null, 'three screws at once'), ...TURN_GC([1, 3], '0100'), ...SHAKE_GC(true), NOT_YET(GC, null, 'one screw'),
          ...TURN_GC([3], '0110'), ...SHAKE_GC(true), NOT_YET(GC, null, 'two screws'), ...TURN_GC([1], '1110'), ...SHAKE_GC(false), NOW(GC, 'arm')],
        band: { open: 'one screw after another, a shake after each: a procedure, and which screw comes first does not matter' } },
      // 3 cart: back within 0.10 m of the middle of the ring (11 px), 45° or more. A round of 0.6 m to the left: 138°. The last point of the finger may lie 6 px off
      { steps: [...cart, NOW(GC, 'cart')], band: { drag: cart.length - 1, r: 6 } }] },
  ];
  })(),
  { sim: LE_KEY, missions: [
    // 1 build: one pair of nine. Open: the right pair before a wrong one was seen, and the four wrong pairs above (they part at 0.18, 0, 0 and 0.27 s)
    { steps: [...LE_BUILD, LE_GO, ...LE_WON('build')], band: { open: 'cards: one pair of nine, nothing to aim at' } },
    // 2 still: 9 of the 101 places (18.0 to 22.0 cm at 0.30 kg). Open: 50 cm 38.6, 25 cm 6.4, 0 cm 25.7
    { steps: [...LE_STILL, LE_GO, ...LE_WON('still')], band: { drag: LE_STILL.length - 2, r: 6, axis: 'y' } },
    // 3 middle: 0.20 kg, one of the slider's 20 places. Open: 0.30 kg 6.4, 0.15 kg 4.6, 0.25 kg 3.6
    { steps: [...LE_MIDDLE, ['set', 'am-le-m', 0.2], LE_GO, ...LE_WON('middle')], band: { slider: 'am-le-m', values: [0.2], exact: 'a slider of 20 places; 0.20 kg equals the mass of the weight, and its neighbours leave 4.6 and 3.6 cm' } }] },
  // ── chapter B, lesson 3 · a bead on a hoop that a motor turns (from here to the last })(), into the common file) ──
  ...(() => {
  const BH = 'am-lagrange.am-bead-on-hoop';
  // the slider is hidden before the answer; after it the motor speeds up through six rates, 13 s: ״to the end״ is pressed in its first stop but one
  const OPEN_BH = [FRESH(BH), ['until', `${PR}.shut&&document.getElementById('inp-am-bh-o').offsetParent===null`, 1], ANSWER(2),
    ['until', `${PR}.stage==='rev'&&${PR}.rev===1`, 4], ['click', 'am-bh-go'], ['until', `${PR}.stage==='free'&&${PR}.dots.length===6&&${PR}.O===10`, 2], NOT_YET(BH, null, 'the reveal')];
  // the slider is let go, and the run goes to its end by itself (at most 8 s of its own)
  const RUN_BH = (v, there) => [['set', 'am-bh-o', v], ['until', `${PR}.O===${v}&&${PR}.going!=null`, 2], ['until', `${PR}.O===${v}&&${PR}.state==='done'&&${there}`, 18]];
  // the same, with ״to the end״
  const SKIP_BH = (v, there) => [['set', 'am-bh-o', v], ['until', `${PR}.O===${v}&&${PR}.going!=null`, 2], ['click', 'am-bh-go'], ['until', `${PR}.O===${v}&&${PR}.state==='done'&&${there}`, 2]];
  // the last run of a mission: its rate is what the band varies
  const LAST_BH = (v, id) => [['set', 'am-bh-o', v], ['until', DONE(BH, id), 18]];
  const REST_BH = t => `(${PR}.res||{}).t==='${t}'`, SWING_BH = t => `(${PR}.res||{}).T===${t}`, TOP_BH = t => `(${PR}.res||{}).top==='${t}'`;
  const TAB_BH = t => [['click', 'sk-am-bh-t' + t], ['until', `${PR}.tab==='${t}'`, 1]];
  return [
    { sim: BH, missions: [
      // 1 two: 7.1 to 7.7 (7 of 81 rates), and 10.8 to 12.0 (13). Open: 8.0 (40.0°), 10.0 (60.7°), 7.0 (it does not come to rest), 6.9 (at the bottom), 10.7 (64.7°), and each half alone
      { steps: [...OPEN_BH, ...RUN_BH(8, REST_BH('40.0')), NOT_YET(BH, 'two', '8.0'), ...SKIP_BH(6.9, REST_BH('0.0')), ...SKIP_BH(7, `(${PR}.res||{}).creep===true`), NOT_YET(BH, 'two', '7.0'),
          ...SKIP_BH(11.4, REST_BH('67.8')), NOT_YET(BH, 'two', '11.4 alone'), ...SKIP_BH(7.8, REST_BH('36.4')), NOT_YET(BH, 'two', '7.8 after it'), ...LAST_BH(7.4, 'two')],
        band: { slider: 'am-bh-o', values: [7.1, 7.7] } },
      // 2 slow: 6.6 to 7.2 (7 of 81), from beside the place of rest. Open: 8.0 (1.23 s), 5.0 (1.28 s), 6.5 (2.40 s), 7.3 (2.29 s)
      { steps: [...OPEN_BH, ...TAB_BH('s'), ['click', 'am-bh-go'], ['until', `${PR}.state==='done'&&${SWING_BH("'1.23'")}`, 6], NOT_YET(BH, 'slow', '8.0'), ...SKIP_BH(5, SWING_BH("'1.28'")), ...SKIP_BH(6.5, SWING_BH("'2.40'")), ...SKIP_BH(7.3, SWING_BH("'2.29'")),
          NOT_YET(BH, 'slow', '7.3'), ...LAST_BH(6.8, 'slow')],
        band: { slider: 'am-bh-o', values: [6.6, 7.2] } },
      // 3 level: 9.9 to 10.4 (6 of 81), from the bottom. Open: 9.0 (77.9°), 9.8 (88.8°), 10.5 (96.4°), 12.0 (108.6°), and 10.0 from beside the place of rest
      { steps: [...OPEN_BH, ...TAB_BH('s'), ...SKIP_BH(10, SWING_BH("'0.72'")), NOT_YET(BH, 'level', '10.0 from beside the place of rest'), ['click', 'am-bh-from'], ['until', `${PR}.from==='b'&&${PR}.state==='idle'`, 1],
          ...SKIP_BH(9, TOP_BH('77.9')), NOT_YET(BH, 'level', '9.0'), ...SKIP_BH(12, TOP_BH('108.6')), ...SKIP_BH(9.8, TOP_BH('88.8')), ...SKIP_BH(10.5, TOP_BH('96.4')), NOT_YET(BH, 'level', '10.5'),
          ...LAST_BH(10.1, 'level')],
        band: { slider: 'am-bh-o', values: [9.9, 10.4] } }] },
  ];
  })(),
  // ── chapter B, lesson 4 · twins (from here to the last })(), into the course's file) ──
  ...(() => {
  const DP = 'am-lagrange.am-double-pendulum';
  // the slider is hidden before the answer; the first run is skipped, and the graph opens with its dot at 0.001°
  const DP_OPEN = [FRESH(DP), ['until', `${PR}.shut&&document.getElementById('inp-am-dp-d').offsetParent===null`, 1], ANSWER(4), ['until', `${PR}.stage==='rev'&&${PR}.run==='run'`, 3],
    NOT_YET(DP, null, 'the first run'), ['click', 'am-dp-go'], ['until', `${PR}.stage==='free'&&${PR}.open===1`, 4], NOT_YET(DP, null, 'the end of the first run')];
  const DP_DOT = (k, t) => ['until', `${PR}.run==='done'&&${PR}.dots.some(d=>d[0]===${k}&&d[1]==='${t}')`, 3];
  const DP_RUN = (k, t) => [['set', 'am-dp-d', k], ['click', 'am-dp-go'], ['click', 'am-dp-go'], DP_DOT(k, t)];
  // the end of the ruler, taken where it stands and carried to v seconds; and the run at 10^-9
  const DP_LAY = v => ['drag', `(W,H,p)=>[[p.h[0],p.h[1]],[p.h[0],p.h[1]-(${v}-p.v)*p.px1]]`];
  const DP_FAR = [['click', 'am-dp-9'], ['click', 'am-dp-9']];
  const DP_MIN = (a, t) => [['set', 'am-dp-a', a], ['click', 'am-dp-go'], ['click', 'am-dp-go'], ['until', `${PR}.run==='done'&&${PR}.now===${a}&&${PR}.time===${t}`, 3]];
  return [
    { sim: DP, missions: [
      // 1 double: 10⁻⁷ alone, 1 of 9 places, once 0.01° was run too. Open: 10⁻⁷ without 0.01°; 10⁻⁸ (10.7 s, 2.5 times: not the largest), 10⁻⁶ (8.3 s, 1.9 times), 1° (1.9 s)
      { steps: [...DP_OPEN, ...DP_RUN(7, '9.8'), NOT_YET(DP, null, '10⁻⁷ without 0.01°'), ...DP_RUN(8, '10.7'), ...DP_RUN(2, '4.3'), NOT_YET(DP, null, '10⁻⁸'), ...DP_RUN(6, '8.3'), NOT_YET(DP, null, '10⁻⁶'), ...DP_RUN(0, '1.9'), NOT_YET(DP, null, '1°'),
          ['set', 'am-dp-d', 7], ['click', 'am-dp-go'], ['click', 'am-dp-go'], NOW(DP, 'double')],
        band: { slider: 'am-dp-d', values: [7, 7], exact: 'the largest difference that doubles the time: one step above it the time is 1.9 times, one step below there is a larger one' } },
      // 2 foretell: 10.9 to 12.9 s on the ruler, 21 of 141 places (9 px to each side). Open: the ruler as it lies (no run at all), 13.4, 10.8 (1.1 s short), 13.0 (1.1 s over)
      { steps: [...DP_OPEN, ...DP_RUN(2, '4.3'), ...DP_RUN(4, '6.4'), ...DP_RUN(5, '7.2'), ['click', 'am-dp-9'], ['until', `${PR}.run==='done'&&!${PR}.dots.some(d=>d[0]===9)`, 1], NOT_YET(DP, null, 'the ruler not laid'),
          DP_LAY(13.4), ...DP_FAR, DP_DOT(9, '11.9'), NOT_YET(DP, null, '13.4 s'), DP_LAY(10.8), ['until', `${PR}.v==='10.8'`, 1], ...DP_FAR, DP_DOT(9, '11.9'), NOT_YET(DP, null, '10.8 s'),
          DP_LAY(13), ['until', `${PR}.v==='13.0'`, 1], ...DP_FAR, DP_DOT(9, '11.9'), NOT_YET(DP, null, '13.0 s'), DP_LAY(11.9), ...DP_FAR, NOW(DP, 'foretell')],
        band: { drag: -1, r: 6 } },
      // 3 calm: 70° alone, 1 of 17 places. Open: 30° and 60° (together, not the largest), 80° (24.4 s), 90° (10.9 s), 150° (6.2 s)
      { steps: [...DP_OPEN, ['click', 'sk-am-dp-t-b'], ['until', `${PR}.tab==='b'`, 1], ...DP_MIN(30, null), NOT_YET(DP, null, '30°'), ...DP_MIN(90, "'10.878'"), NOT_YET(DP, null, '90°'), ...DP_MIN(60, null), NOT_YET(DP, null, '60°'),
          ...DP_MIN(80, "'24.351'"), NOT_YET(DP, null, '80°'), ...DP_MIN(150, "'6.244'"), NOT_YET(DP, null, '150°'), ['set', 'am-dp-a', 70], ['click', 'am-dp-go'], ['click', 'am-dp-go'], NOW(DP, 'calm')],
        band: { slider: 'am-dp-a', values: [70, 70], exact: 'the largest angle that stays: at 60 there is a larger one, at 80 the twins part after 24.4 s' } }] },
  ].map(q => { const f = q.missions[1]; f.band.drag = f.steps.length - 4; return q; });
  })(),
  // ── chapter B, lesson 5 · being the rod (from here to the last })(), into the course's file) ──
  ...(() => {
  const LM = 'am-lagrange.am-lagrange-multipliers';
  const LM_OPEN = [FRESH(LM), ANSWER(3), ['until', `${PR}.stage==='rev'`, 3], NOT_YET(LM, null, 'the reveal'), ['click', '#sim-canvas'], ['until', `${PR}.stage==='shown'`, 3], NOT_YET(LM, null, 'the end of the reveal')];
  const LM_RUN = (t, seen) => [['click', `am-lm-${t}-go`], ['click', `am-lm-${t}-go`], ['until', `${PR}.done&&${seen}`, 3]];
  const LM_PUSH = (v, a) => [['set', 'am-lm-v', v], ...LM_RUN('a', `${PR}.a===${a}`)];
  const LM_FORCE = (F, seen) => [['set', 'am-lm-f', F], ...LM_RUN('b', seen)];
  const LM_OUT = (F, cm) => [...LM_FORCE(F, `Math.round(100*${PR}.far)===${cm}`), NOT_YET(LM, 'hold', `${F} N`)];
  const LM_UP = (v, rod, thread, what) => [['set', 'am-lm-u', v], ...LM_RUN('c', `${PR}.rod.over===${rod}&&(${PR}.thread.slack===null)===${thread}`), NOT_YET(LM, 'thread', what)];
  // the head of the force's arrow, taken where it stands and pulled along the radius to F newtons
  const LM_PULL = F => ['drag', `(W,H,p)=>[p.tip,[p.tip[0]+(${F}-p.F)*p.pn*p.u[0],p.tip[1]+(${F}-p.F)*p.pn*p.u[1]]]`];
  return [
    { sim: LM, missions: [
      // 1 early: 3.5 to 4.0 m/s, 6 of 45 places. Open: 2.0 (42.7°), 3.4 (30.3), 4.1 (17.7), 4.4 (5.2); 1.4 on the Moon (29.7) and 2.6 on the dome of 1.0 m (26.3)
      { steps: [...LM_OPEN, ...LM_PUSH(2, 42.7), NOT_YET(LM, null, '2.0 m/s'), ...LM_PUSH(3.4, 30.3), NOT_YET(LM, null, '3.4 m/s'), ...LM_PUSH(4.1, 17.7), NOT_YET(LM, null, '4.1 m/s'), ...LM_PUSH(4.4, 5.2), NOT_YET(LM, null, '4.4 m/s'),
          ['click', 'am-lm-g'], ...LM_PUSH(1.4, 29.7), NOT_YET(LM, null, 'in the range, but on the Moon'), ['click', 'am-lm-g'],
          ['click', 'am-lm-r'], ['click', 'am-lm-r'], ...LM_PUSH(2.6, 26.3), NOT_YET(LM, null, 'in the range, but on the dome of 1.0 m'), ['click', 'am-lm-r'],
          ['set', 'am-lm-v', 3.7], ['click', 'am-lm-a-go'], ['click', 'am-lm-a-go'], NOW(LM, 'early')],
        band: { slider: 'am-lm-v', values: [3.5, 4] } },
      // 2 hold: 3 of 36 places at each station. Open: 0 N at the first (50 cm out), −17 (7), −21 (5 in); −5 N, right at the second, at the third (34 in), 0 there (15 in), 5 (12 out)
      { steps: [...LM_OPEN, ['click', 'sk-am-lm-b'], ...LM_OUT(0, 50), ...LM_OUT(-17, 7), ...LM_OUT(-21, -5), LM_PULL(-19), ...LM_RUN('b', `${PR}.st===1&&${PR}.F===0`), NOT_YET(LM, 'hold', 'one station'),
          LM_PULL(-5), ...LM_RUN('b', `${PR}.st===2&&${PR}.F===0`), NOT_YET(LM, 'hold', 'two stations'), ...LM_OUT(-5, -34), ...LM_OUT(0, -15), ...LM_OUT(5, 12), LM_PULL(3), ['click', 'am-lm-b-go'], ['click', 'am-lm-b-go'], NOW(LM, 'hold')],
        band: { drag: 0, r: 6 } },
      // 3 thread: 6.3 to 6.9 m/s, 7 of 41 places. Open: 6.0 and 6.2 (neither), 7.0 and 7.5 (both)
      { steps: [...LM_OPEN, ['click', 'sk-am-lm-c'], ...LM_UP(6, false, false, '6.0 m/s'), ...LM_UP(6.2, false, false, '6.2 m/s'), ...LM_UP(7, true, true, '7.0 m/s'), ...LM_UP(7.5, true, true, '7.5 m/s'),
          ['set', 'am-lm-u', 6.6], ['click', 'am-lm-c-go'], ['click', 'am-lm-c-go'], NOW(LM, 'thread')],
        band: { slider: 'am-lm-u', values: [6.3, 6.9] } }] },
  ].map(q => { const h = q.missions[1]; h.band.drag = h.steps.length - 4; return q; });
  })(),
];
