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
];
