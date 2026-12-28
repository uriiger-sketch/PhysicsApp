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
const MS_KEY = 'am-symmetries.am-momentum-from-symmetry';
const MS_P = "document.getElementById('sim-canvas')._probe()";
const MS_CHECK = what => ['eval', `new Promise((ok, no) => setTimeout(() => { const g = Object.keys((state.missions || {})['${MS_KEY}'] || {});
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250))`];
const MS_WON = id => ['until', `!!((state.missions||{})['${MS_KEY}']||{})['${id}']`, 10];
const MS_OPEN = (seen, what) => [['until', `(p=>!p.due&&!p.drag&&${seen})(${MS_P})`, 8], MS_CHECK(what)];
const MS_ANSWER = [MS_CHECK('at the opening state'), ['until', `(p=>p.shut&&p.stage==='ask')(${MS_P})`, 2], ['click', '.sk-predict .sk-opt:nth-of-type(1)'], ['until', `${MS_P}.stage==='end'`, 10],
  MS_CHECK('the reveal'), ['click', 'am-ms-go'], ['until', `(p=>p.stage==='free'&&p.g==='')(${MS_P})`, 2]];
const MS_WHO = g => ['eval', `(() => { for (const n of 'abcdt') { const b = document.getElementById('btn-am-ms-' + n), on = b.getAttribute('aria-pressed') === 'true', want = '${g}'.toLowerCase().includes(n); if (on !== want) b.click(); } })()`];
const MS_STEP = (b, n) => Array.from({ length: n }, () => ['click', `am-ms-mv-${b}`]);
const MS_TRY = (g, seen, what) => [MS_WHO(g), ...MS_OPEN(`p.g==='${g}'&&${seen}`, what)];
const MS_PULL = (x, y) => ['drag', `(W,H,p)=>{const a=p.at.way,b=[a[0]+(${x}-p.w[0])*p.px,a[1]-(${y}-p.w[1])*p.px];return [a,[(a[0]+b[0])/2,(a[1]+b[1])/2],b];}`];
const MS_LAID = (x, y, lo, hi, what) => [MS_PULL(x, y), ...MS_OPEN(`Math.hypot(p.w[0]-(${x}),p.w[1]-(${y}))<0.5&&p.d>=${lo}&&p.d<=${hi}`, what)];
const MS_PAIR = [...MS_ANSWER, MS_WHO('AC'), ...MS_STEP('rt', 2), ...MS_OPEN("p.g==='AC'&&p.s===2&&p.d===0", 'A and C, 2 cm'), MS_WHO('B'), ...MS_STEP('rt', 1), ...MS_OPEN("p.g==='B'&&p.s===3&&p.d===0", 'B alone'),
  ...MS_TRY('ABC', 'p.d===0', 'A, B and C'), ...MS_TRY('AB', 'p.d>=1.2', 'A and B'), ...MS_TRY('AD', 'p.d>=2', 'A and D'), ...MS_TRY('BC', 'p.d>=1.2', 'B and C'), ...MS_TRY('BD', 'p.d>=1.3', 'B and D'), ...MS_TRY('CD', 'p.d>=1.9', 'C and D')];
const MS_WITH = [...MS_ANSWER, MS_WHO('D'), ...MS_STEP('up', 3), ...MS_OPEN("p.g==='D'&&p.s===3&&p.d>=1.3", 'D alone'), ...MS_TRY('ABCD', 'p.d>=1.3', 'all four pucks'), ...MS_TRY('t', 'p.d>=1.3', 'the table alone'),
  ...MS_TRY('ABCt', 'p.d>=1.3', 'everything but D'), ...MS_STEP('dn', 1), MS_WHO('Dt'), ...MS_OPEN("p.g==='Dt'&&p.s===2&&p.d===0", 'D and the table, 2 cm')];
const MS_WAY = [...MS_ANSWER, ['click', 'sk-am-ms-tb'], ['until', `${MS_P}.tab==='b'`, 2], ...MS_LAID(10, 0, 4.3, 5.5, 'along the picture’s side'), ...MS_LAID(10, -0.2, 4.4, 5.7, 'along the way of the puck'),
  ...MS_LAID(-5.3, 8.5, 11, 13, 'square to the ditch'), ...MS_LAID(5.1, 3.2, 0, 0.6, 'the right way, 6 cm')];
const EP_KEY = 'am-central-force.am-effective-potential';
const EP_P = "document.getElementById('sim-canvas')._probe()";
const EP_CHECK = (what, had = []) => ['eval', `new Promise((ok, no) => setTimeout(() => { const g = Object.keys((state.missions || {})['${EP_KEY}'] || {}).filter(x => !${JSON.stringify(had)}.includes(x));
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250))`];
const EP_WON = id => ['until', `!!((state.missions||{})['${EP_KEY}']||{})['${id}']`, 10];
const EP_OPEN = (seen, what, had) => [['until', `(p=>!p.due&&!p.drag&&${seen})(${EP_P})`, 8], EP_CHECK(what, had)];
const EP_ANSWER = [EP_CHECK('at the opening state'), ['until', `(p=>p.shut&&p.stage==='ask')(${EP_P})`, 2], ['click', '.sk-predict .sk-opt:nth-of-type(1)'], ['until', `${EP_P}.stage==='rev'||${EP_P}.stage==='free'`, 3],
  ['eval', `(()=>{if(${EP_P}.stage==='rev')document.getElementById('btn-am-ep-go').click();})()`], ['until', `(p=>p.stage==='free'&&p.v===-400&&p.near===0.76&&p.far===1.46)(${EP_P})`, 9], EP_CHECK('the reveal')];
const EP_PULL = v => ['drag', `(W,H,p)=>{const P=p.P,y=P[3]-(${v}-P[4])/(P[5]-P[4])*(P[3]-P[1]),g=p.grip;return [g,[g[0],(g[1]+y)/2],[g[0],y]];}`];
const EP_LAID = (v, seen, what, had) => [EP_PULL(v), ...EP_OPEN(`p.v===${v}&&${seen}`, what, had)];
const EP_SEND = [['click', 'am-ep-go'], ['until', `(p=>p.run||p.sent)(${EP_P})`, 3], ['until', `(p=>p.sent&&!p.run)(${EP_P})`, 9]];
const EP_HOLE = [['click', 'sk-am-ep-tb'], ['until', `(p=>p.tab==='b'&&p.v===5&&p.m===4.6)(${EP_P})`, 3]];
const EP_NEAR = [...EP_ANSWER, ...EP_LAID(-270, 'p.near===0.62', '-270'), ...EP_LAID(60, 'p.far===null&&p.near<0.5', 'above zero'), EP_PULL(-900), ...EP_OPEN('p.rest&&p.near===1&&p.far===1', 'on the ground'),
  ...EP_LAID(-440, 'p.near===0.92', '-440'), ['set', 'am-ep-l', 0.9], ...EP_OPEN('p.l===0.9&&p.near===0.56&&p.far===1.45', 'near, with ℓ 0.90'), ['set', 'am-ep-l', 1], ...EP_OPEN('p.l===1&&p.near===0.92', 'back')];
const EP_TIGHT = [...EP_ANSWER, EP_PULL(-250), EP_WON('near'), ...EP_OPEN('p.near===0.6&&p.far===2.95', 'where the first ended', ['near']), ...EP_LAID(-440, 'p.near===0.92', '-440', ['near']),
  ['set', 'am-ep-l', 0.9], ...EP_LAID(-540, 'p.l===0.9&&p.near===0.72', 'ℓ 0.90 near its ground', ['near']), ['set', 'am-ep-l', 0.8], ...EP_LAID(-440, 'p.near===0.4&&p.far===1.62', 'ℓ 0.80, the line at -440', ['near'])];
const EP_OVER = [...EP_ANSWER, ...EP_HOLE, ...EP_SEND, ...EP_OPEN('p.sent&&!p.hole.fall', 'as it opens'), EP_PULL(50), ...EP_SEND, ...EP_OPEN('p.v===50&&!p.hole.fall', 'the line at 50'),
  ['set', 'am-ep-m', 4.3], EP_PULL(40), ...EP_SEND, ...EP_OPEN('p.v===40&&p.m===4.3&&!p.hole.fall', 'ℓ 4.3, the line at 40'), EP_PULL(5), ...EP_OPEN('p.v===5&&!p.sent', 'not sent')];
const PH_KEY = 'am-oscillations.am-phase-portrait';
const PH_P = "document.getElementById('sim-canvas')._probe()";
const PH_CHECK = (what, had = []) => ['eval', `new Promise((ok, no) => setTimeout(() => { const g = Object.keys((state.missions || {})['${PH_KEY}'] || {}).filter(x => !${JSON.stringify(had)}.includes(x));
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250))`];
const PH_WON = id => ['until', `!!((state.missions||{})['${PH_KEY}']||{})['${id}']`, 10];
const PH_OPEN = (seen, what, had) => [['until', `(p=>!p.due&&!p.drag&&p.state==='end'&&${seen})(${PH_P})`, 8], PH_CHECK(what, had)];
const PH_ANSWER = [PH_CHECK('at the opening state'), ['until', `(p=>p.shut&&p.stage==='ask')(${PH_P})`, 2], ['click', '.sk-predict .sk-opt:nth-of-type(1)'], ['until', `${PH_P}.stage==='rev'||${PH_P}.stage==='free'`, 3],
  ['eval', `(()=>{if(${PH_P}.stage==='rev')document.getElementById('btn-am-ph-go').click();})()`], ['until', `(p=>p.stage==='free'&&p.held&&p.th===-90&&p.p===2)(${PH_P})`, 9], PH_CHECK('the reveal')];
const PH_RUN = [['click', 'am-ph-go'], ['until', `(p=>p.run||p.state==='end')(${PH_P})`, 3], ['eval', `(()=>{if(${PH_P}.run)document.getElementById('btn-am-ph-go').click();})()`], ['until', `(p=>p.state==='end')(${PH_P})`, 9]];
const PH_PUSH = [['click', 'sk-am-ph-tb'], ['until', `(p=>p.tab==='b'&&p.w===20&&p.q===2)(${PH_P})`, 3], ...PH_RUN];
const PH_SET = (w, q, e, what, had) => [['set', 'am-ph-q', q], ['set', 'am-ph-w', w], ...PH_OPEN(`p.w===${w}&&p.q===${q}&&p.E===${e}`, what, had)];
const PH_BOTH = [...PH_ANSWER, ['set', 'am-ph-p', 4.5], ['until', `(p=>!p.due&&p.state==='none'&&p.E===19.9)(${PH_P})`, 5], PH_CHECK('nothing was run yet'), ...PH_RUN, ...PH_OPEN('p.found.length===1', 'one of the two'),
  ['set', 'am-ph-p', 4], ...PH_OPEN('p.E===17.8', '4.0'), ['set', 'am-ph-p', 5], ...PH_OPEN('p.E===22.3', '5.0'), ['set', 'am-ph-p', 6.5], ...PH_OPEN('p.E===30.9', '6.5'), ['set', 'am-ph-p', 4.5], ...PH_OPEN('p.E===19.9&&p.found.length===1', 'the first one again'),
  ['set', 'am-ph-t', 90], ['set', 'am-ph-p', -4.5], ...PH_OPEN('p.th===90&&p.E===19.9&&p.found.length===1', 'on the other side'), ['set', 'am-ph-p', -4], ['set', 'am-ph-t', -90], ...PH_OPEN('p.th===-90&&p.E===17.8', '-4.0')];
const PH_OVER = [...PH_ANSWER, ...PH_PUSH, ...PH_OPEN('p.E===6.9', 'as it opens'), ...PH_SET(20, 3.2, 10, '3.2 at the right end'), ...PH_SET(0, 3.2, 10, '3.2 at the left end'), ...PH_SET(8, 3.2, 19.5, '3.2 at 19 degrees before the bottom'),
  ...PH_SET(10, 3.1, 19.4, '3.1 at the bottom'), ...PH_SET(10, 3.3, 20.7, '3.3 at the bottom'), ...PH_SET(20, 3.5, 11, '3.5 at the right end')];
const PH_STOP = [...PH_ANSWER, ...PH_PUSH, ...PH_SET(20, 0.5, 5, '0.5 at the right end'), ...PH_SET(20, 3.5, 11, '3.5 at the right end'), ...PH_SET(10, 3, 18.8, '3.0 with the motion'), ...PH_SET(30, 2, 0.6, '2.0 at the bottom, against the motion'),
  ['set', 'am-ph-w', 28], ...PH_SET(28, 3.2, 0.6, '3.2 two places early')];
const PA_KEY = 'am-rigid-body.am-principal-axes';
const PA_P = "document.getElementById('sim-canvas')._probe()";
const PA_CHECK = (what, had = []) => ['eval', `new Promise((ok, no) => setTimeout(() => { const g = Object.keys((state.missions || {})['${PA_KEY}'] || {}).filter(x => !${JSON.stringify(had)}.includes(x));
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250))`];
const PA_WON = id => ['until', `!!((state.missions||{})['${PA_KEY}']||{})['${id}']`, 10];
const PA_OPEN = (seen, what, had) => [['until', `(p=>!p.due&&!p.drag&&p.state==='end'&&${seen})(${PA_P})`, 8], PA_CHECK(what, had)];
const PA_ANSWER = [PA_CHECK('at the opening state'), ['until', `(p=>p.shut&&p.stage==='ask')(${PA_P})`, 2], ['click', '.sk-predict .sk-opt:nth-of-type(1)'], ['until', `${PA_P}.stage==='rev'||${PA_P}.stage==='free'`, 3],
  ['eval', `(()=>{if(${PA_P}.stage==='rev')document.getElementById('btn-am-pa-go').click();})()`], ['until', `(p=>p.stage==='free'&&p.held&&p.tab==='b'&&p.F===undefined)(${PA_P})`, 9], PA_CHECK('the reveal')];
const PA_RUN = [['click', 'am-pa-go'], ['until', `(p=>p.run||p.state==='end')(${PA_P})`, 3], ['eval', `(()=>{if(${PA_P}.run)document.getElementById('btn-am-pa-go').click();})()`], ['until', `(p=>p.state==='end')(${PA_P})`, 9]];
const PA_PLATE = [['click', 'sk-am-pa-ta'], ['until', `(p=>p.tab==='a'&&p.q===90)(${PA_P})`, 3]];
const PA_AT = (q, F, what, had) => [['set', 'am-pa-q', q], ...PA_OPEN(`p.q===${q}&&p.F===${F}`, what, had)];
const PA_HIGH = (h, F, what, had) => [['set', 'am-pa-h', h], ...PA_OPEN(`p.h===${h}&&p.F===${F}`, what, had)];
const PA_QUIET = [...PA_ANSWER, ...PA_PLATE, ['set', 'am-pa-q', 24], ['until', `(p=>!p.due&&p.state==='none'&&p.q===24)(${PA_P})`, 5], PA_CHECK('nothing was run yet'), ['set', 'am-pa-q', 90], ...PA_RUN, ...PA_OPEN('p.F===3.5', 'along the leg'),
  ...PA_AT(0, 3.5, 'along the roof'), ...PA_AT(48, 3.5, 'near a diagonal'), ...PA_AT(126, 1.9, 'near the other diagonal'), ...PA_AT(18, 1, '18 degrees'), ...PA_AT(108, 1, '108 degrees'),
  ...PA_AT(24, 0, 'one of the two'), ['until', `${PA_P}.found.length===1`, 2], ...PA_AT(30, 1, '30 degrees'), ...PA_AT(24, 0, 'the first one again')];
const PA_Q = ['quiet'];
const PA_STEEP = [...PA_ANSWER, ...PA_PLATE, ...PA_RUN, ...PA_OPEN('p.F===3.5', 'along the leg'), ...PA_AT(156, 4.7, 'the steepest place before the quiet axles'), ...PA_AT(24, 0, 'one quiet axle'), ...PA_AT(162, 4.7, 'the steepest place after one of the two'),
  ['set', 'am-pa-q', 114], PA_WON('quiet'), ...PA_AT(0, 3.5, 'along the roof', PA_Q), ...PA_AT(42, 2.8, '42 degrees', PA_Q), ...PA_AT(48, 3.5, '48 degrees', PA_Q), ...PA_AT(60, 4.5, '60 degrees', PA_Q), ...PA_AT(78, 4.5, '78 degrees', PA_Q)];
const PA_BALL = [...PA_ANSWER, ['set', 'am-pa-h', 8.5], ['until', `(p=>!p.due&&!p.held&&p.state==='none'&&p.h===8.5)(${PA_P})`, 5], PA_CHECK('nothing was run yet'), ['set', 'am-pa-h', 10], ...PA_RUN, ...PA_OPEN('p.F===1.1', 'as high as wide'),
  ...PA_HIGH(7.5, 0.6, '7.5 cm'), ...PA_HIGH(12.5, 4.4, 'the highest'), ...PA_HIGH(5, 1.1, 'the lowest'), ...PA_HIGH(8.25, 0.2, '8.25 cm'), ...PA_HIGH(9, 0.2, '9 cm')];
const PS_KEY = 'am-hamilton.am-phase-space';
const PS_P = "document.getElementById('sim-canvas')._probe()";
const PS_CHECK = (what, had = []) => ['eval', `new Promise((ok, no) => setTimeout(() => { const g = Object.keys((state.missions || {})['${PS_KEY}'] || {}).filter(x => !${JSON.stringify(had)}.includes(x));
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250))`];
const PS_WON = id => ['until', `!!((state.missions||{})['${PS_KEY}']||{})['${id}']`, 10];
const PS_OPEN = (seen, what) => [['until', `(p=>!p.due&&!p.drag&&p.state==='end'&&${seen})(${PS_P})`, 8], PS_CHECK(what)];
const PS_ANSWER = [PS_CHECK('at the opening state'), ['until', `(p=>p.shut&&p.stage==='ask'&&p.tab==='b')(${PS_P})`, 2], ['click', '.sk-predict .sk-opt:nth-of-type(1)'], ['until', `${PS_P}.stage==='rev'||${PS_P}.stage==='free'`, 3],
  ['eval', `(()=>{if(${PS_P}.stage==='rev')document.getElementById('btn-am-ps-go').click();})()`], ['until', `(p=>p.stage==='free'&&p.held&&p.tab==='b')(${PS_P})`, 9], PS_CHECK('the reveal')];
const PS_RUN = [['click', 'am-ps-go'], ['until', `(p=>p.run||p.state==='end')(${PS_P})`, 3], ['eval', `(()=>{if(${PS_P}.run)document.getElementById('btn-am-ps-go').click();})()`], ['until', `(p=>p.state==='end')(${PS_P})`, 9]];
const PS_TAB = t => [['click', 'sk-am-ps-t' + t], ['until', `${PS_P}.tab==='${t}'`, 3]];
const PS_PUT = (q, p, len, what) => [['set', 'am-ps-p', p], ['set', 'am-ps-q', q], ...PS_OPEN(`p.q===${q}&&p.p===${p}&&p.len===${len}&&p.area===0.61`, what)];
const PS_RUB = (g, pct, what) => [['set', 'am-ps-g', g], ...PS_OPEN(`p.g===${g}&&p.pct[0]===${pct}&&p.pct[1]===${pct}`, what)];
const PS_LENS = (x, k, mm, what) => [['set', 'am-ps-x', x], ['set', 'am-ps-k', k], ...PS_OPEN(`p.x===${x}&&p.k===${k}&&p.mm===${mm}`, what)];
const PS_THREAD = [...PS_ANSWER, ...PS_TAB('a'), ['set', 'am-ps-p', 4], ['set', 'am-ps-q', 90], ['until', `(p=>!p.due&&p.state==='none'&&p.q===90&&p.p===4)(${PS_P})`, 5], PS_CHECK('nothing was run yet'), ['set', 'am-ps-p', 0], ['set', 'am-ps-q', 45], ...PS_RUN, ...PS_OPEN('p.len===1.2', 'from rest at 45'),
  ...PS_PUT(180, 0, 63, 'a thread from the top, at rest'), ...PS_PUT(0, 7, 58, 'a thread from the bottom'), ...PS_PUT(90, 0, 3, 'from rest at 90'), ...PS_PUT(90, 3, 9, 'a little under the limit'), ...PS_PUT(90, 6, 17, 'over the top, too much'), ...PS_PUT(90, 7, 14, 'the most'), ...PS_PUT(-90, -3, 9, 'the other side, a little under the limit')];
const PS_QUARTER = [...PS_ANSWER, ['set', 'am-ps-g', 0.2], ['until', `(p=>!p.due&&!p.held&&p.state==='none'&&p.g===0.2)(${PS_P})`, 5], PS_CHECK('nothing was run yet'), ['set', 'am-ps-g', 0.05], ...PS_RUN, ...PS_OPEN('p.pct[0]===55&&p.pct[1]===55', '0.05'),
  ...PS_RUB(0.1, 30, '0.10'), ...PS_RUB(0.12, 24, 'a quarter of the area'), ...PS_RUB(0.15, 17, '0.15'), ...PS_RUB(0.18, 12, '0.18'), ...PS_RUB(0.21, 8, '0.21'), ...PS_RUB(0, 100, 'no friction'), ...PS_RUB(0.3, 3, 'the most')];
const PS_SPOT = [...PS_ANSWER, ...PS_TAB('c'), ...PS_OPEN('p.x===2&&p.k===0&&p.mm===2.83', 'as it opens'), ...PS_LENS(10, 0, 10.01, 'the widest, no lens'), ...PS_LENS(10, 0.2, 2.04, 'too weak'), ['set', 'am-ps-x', 2], ['set', 'am-ps-k', 0.5], ...PS_LENS(10, 0.5, 10.01, 'the widest, the strongest lens'),
  ...PS_LENS(10, 0.3, 2.04, 'too strong'), ...PS_LENS(1, 0.25, 4, 'the narrowest beam'), ...PS_LENS(5, 0.25, 0.8, '5.0 mm'), ...PS_LENS(7.5, 0.25, 0.53, '7.5 mm')];
const CT_NOW = (key, id) => ['until', DONE(key, id), 2];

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
  // ── chapter C, lesson 1 · a pin from which one measures (from here to the last })(), into the common file) ──
  ...(() => {
  const CY = 'am-symmetries.am-cyclic-coordinates';
  // the answer, the seven seconds of the pin, and nothing is finished by them
  const OPEN_CY = [FRESH(CY), ['until', `${PR}.shut`, 1], ANSWER(3), ['until', `${PR}.stage==='shown'`, 14], NOT_YET(CY, null, 'the pin shows the answer')];
  const TAB_CY = t => [['click', 'sk-am-cy-' + t], ['until', `${PR}.tab==='${t}'&&${PR}.seen.${t}===0`, 1]];
  // the pin pulled to (x, y), in cm (AU for the comet) from the middle of the picture
  const PIN_CY = (x, y) => ['drag', `(W,H,p,cv)=>[p.h,[p.o[0]+(${x})*p.px,p.o[1]-(${y})*p.px]]`];
  // a try that fails: judged, with these printed numbers, and the mission is open
  const FAIL_CY = (x, y, is, id, what) => [PIN_CY(x, y), ['until', `(p=>p.seen[p.tab]===1&&!p.due&&(q=>${is})(p.q))(${PR})`, 2], NOT_YET(CY, id, what)];
  const other = [...OPEN_CY, ...FAIL_CY(12, 15.3, 'q.lo>=28&&q.lo<=36', null, 'the same side, farther along'), ...FAIL_CY(4, -7.5, 'q.lo<=-16&&q.lo>=-22', null, 'the other side, nearer')];
  const hole = [...OPEN_CY, ...TAB_CY('b'), ...FAIL_CY(13.55, 4.93, 'q.r>8&&q.r<11', 'hole', 'the focus of the ellipse'), ...FAIL_CY(2.82, 1.03, 'q.r>=1.4&&q.r<=1.6', 'hole', '3 cm aside, on the long axis')];
  const sun = [...OPEN_CY, ...TAB_CY('c'), ...FAIL_CY(0, 0, 'q.r>3&&q.r<4', 'sun', 'the middle of the ellipse'), ...FAIL_CY(1.11, 0, 'q.r>1.7&&q.r<2.2', 'sun', 'half way to the Sun')];
  return [
    { sim: CY, missions: [
      // 1 other: any place on the other side whose bars print −28 to −36, 10.7 px to each side; the last point of the finger may lie 6 px off
      { steps: [...other, PIN_CY(4, -13), NOW(CY, 'other')], band: { drag: other.length, r: 6 } },
      // 2 hole: printed ratio 1.3 or less, 8.3 px in the worst direction
      { steps: [...hole, PIN_CY(0, 0), NOW(CY, 'hole')], band: { drag: hole.length, r: 6 } },
      // 3 sun: the same rule, 9.4 px; the Sun stands at 2.218 AU
      { steps: [...sun, PIN_CY(2.218, 0), NOW(CY, 'sun')], band: { drag: sun.length, r: 6 } }] },
  ];
  })(),
  { sim: MS_KEY, missions: [
    // 1 pair: one pair of six, exactly two pucks, at 3 cm or more. Open: the five other pairs (1.2 to 3.2 mJ), B alone, A with B and C, and A with C at 2 cm
    { steps: [...MS_PAIR, MS_WHO('AC'), MS_WON('pair')], band: { open: 'switches: one pair of six; the shift is 3 cm or more, any way' } },
    // 2 with: D with the table, and any rest that keeps A and C together: 4 of the 16 groups with D. Open: D alone, all four pucks, the table alone, the table without D, and 2 cm
    { steps: [...MS_WITH, ...MS_STEP('up', 1), MS_WON('with')], band: { open: 'switches: 4 groups of the 16 with D; the shift is 3 cm or more, any way' } },
    // 3 way: 10 cm or more along the ditch or back, up to 1.5 cm aside. Open: the side of the picture 4.9 mJ, the way of the puck 5.0, square to the ditch 12.0, and 6 cm the right way
    { steps: [...MS_WAY, MS_PULL(11.9, 7.4), MS_WON('way')], band: { drag: MS_WAY.length, r: 6 } }] },
  // ── chapter C, lesson 3 · a child who stands up and sits down on a swing, and a swing with a motor (from here to the last })(), into the common file) ──
  ...(() => {
  const EC = 'am-symmetries.am-energy-conservation';
  // no sliders before the answer; after it three passes play, and ״to the end״ is pressed in the first
  const OPEN_EC = [FRESH(EC), ['until', `${PR}.shut&&document.getElementById('inp-am-ec-u').offsetParent===null`, 1], ANSWER(4),
    ['until', `${PR}.stage==='rev'&&${PR}.going>0`, 4], ['click', 'am-ec-go'], ['until', `${PR}.stage==='free'&&${PR}.state==='done'&&${PR}.deg===33`, 2], NOT_YET(EC, null, 'the reveal')];
  // a run and ״to the end״: places u (stands up) and d (sits down), −9 … 9; there: what the probe says when it is over
  const RUN_EC = (u, d, there) => [['set', 'am-ec-u', u], ['set', 'am-ec-d', d], ['click', 'am-ec-go'], ['until', `${PR}.u===${u}&&${PR}.d===${d}&&${PR}.going!=null`, 2], ['click', 'am-ec-go'],
    ['until', `${PR}.state==='done'&&${PR}.u===${u}&&${PR}.d===${d}&&${there}`, 3]];
  const DEG = n => `${PR}.deg===${n}`, SIX = n => `${PR}.six===${n}`;
  // a run in the tab of the motor
  const WAIT_EC = (w, there) => [['set', 'am-ec-w', w], ['click', 'am-ec-go'], ['until', `${PR}.w===${w}&&${PR}.going!=null`, 2], ['click', 'am-ec-go'], ['until', `${PR}.state==='done'&&${PR}.w===${w}&&${there}`, 3]];
  // the last run of a mission: the band varies its slider, so it waits for the mission alone. It goes to its end by itself (6.4 and 3.8 s on the screen)
  const LAST_EC = (id, steps) => [...steps, ['click', 'am-ec-go'], ['until', DONE(EC, id), 20]];
  return [
    { sim: EC, missions: [
      // 1 high: ״קמים״ 5 to 1 tenths before the bottom, ״יושבים״ at either end: 10 of 361. Open: the opening places (20°), both up at the bottom and down at the end (54°), 6 tenths before (52°), 1 after (50°), both half way up (33°), and 72° from 40°
      { steps: [...OPEN_EC, ...RUN_EC(-7, 1, DEG(20)), NOT_YET(EC, null, 'the opening places'), ...RUN_EC(0, 9, DEG(54)), NOT_YET(EC, 'high', 'up at the bottom, down at the end'), ...RUN_EC(-6, 9, DEG(52)), NOT_YET(EC, 'high', '6 tenths before'),
          ...RUN_EC(5, 5, DEG(33)), ...RUN_EC(1, 1, `${DEG(38)}&&${PR}.late==='down'`), NOT_YET(EC, 'high', 'both at the same place'),
          ['click', 'am-ec-40'], ...RUN_EC(-3, 9, `${PR}.far===true&&${DEG(72)}`), NOT_YET(EC, 'high', 'from 40°'), ['click', 'am-ec-20'], ...LAST_EC('high', [['set', 'am-ec-d', 9], ['set', 'am-ec-u', -2]])],
        band: { slider: 'am-ec-u', values: [-5, -1] } },
      // 2 calm: 33 of 361; with ״קמים״ at the end it goes to, ״יושבים״ from 6 tenths before the bottom to the bottom (7 of 19). Open: 39° (the opening places), 26° (the end, half way up), 21° (half way up, half way down), and 9° from 20°
      { steps: [...OPEN_EC, ...RUN_EC(9, -3, DEG(9)), NOT_YET(EC, 'calm', 'from 20°'), ['click', 'am-ec-40'], ...RUN_EC(-7, 1, DEG(39)), NOT_YET(EC, 'calm', 'the opening places'), ...RUN_EC(9, 5, DEG(26)), NOT_YET(EC, 'calm', 'the end, half way up'),
          ...RUN_EC(5, -5, DEG(21)), ...RUN_EC(9, 1, DEG(16)), NOT_YET(EC, 'calm', '16°'), ...LAST_EC('calm', [['set', 'am-ec-u', 9], ['set', 'am-ec-d', -3]])],
        band: { slider: 'am-ec-d', values: [-6, 0] } },
      // 3 hour: two waits 0.20 s apart with the motor off, then 0.15 to 0.60 s (10 of 31) and 1.10 to 1.25 s (4 of 31). Open: waits 0.15 s apart; one wait of the two; 0 (36°), 0.75 (37°), 1.50 (32°), 0.65 (42°), 1.05 (15°)
      { steps: [...OPEN_EC, ['click', 'sk-am-ec-tm'], ['until', `${PR}.tab==='m'&&${PR}.on===false`, 1], ...WAIT_EC(0, SIX(20)), ...WAIT_EC(0.15, `${SIX(20)}&&${PR}.got.off===false`), ...WAIT_EC(0.8, `${SIX(20)}&&${PR}.got.off===true`), NOT_YET(EC, 'hour', 'the motor off'),
          ['click', 'am-ec-on'], ['until', `${PR}.on===true`, 1], ...WAIT_EC(0, SIX(36)), ...WAIT_EC(0.75, SIX(37)), ...WAIT_EC(1.5, SIX(32)), ...WAIT_EC(0.65, SIX(42)), ...WAIT_EC(1.05, SIX(15)), NOT_YET(EC, 'hour', 'five waits beside the two'),
          ...WAIT_EC(1.2, SIX(8)), NOT_YET(EC, 'hour', '1.20 s alone'), ...LAST_EC('hour', [['set', 'am-ec-w', 0.3]])],
        band: { slider: 'am-ec-w', values: [0.15, 0.6] } }] },
  ];
  })(),
  // ── chapter C, lesson 4 · mixing (from here to the last })(), into the course's file) ──
  ...(() => {
  const NT = 'am-symmetries.am-noether';
  // the knob is hidden before the answer; the run that answers is skipped, and the knob opens at 0
  const NT_OPEN = [FRESH(NT), ['until', `${PR}.shut&&document.getElementById('inp-am-nt-a').offsetParent===null`, 1], ANSWER(1), ['until', `${PR}.stage==='rev'`, 3], NOT_YET(NT, null, 'the run that answers'),
    ['click', 'am-nt-go'], ['until', `${PR}.stage==='free'&&${PR}.state==='done'&&${PR}.bare`, 3], NOT_YET(NT, null, 'the end of that run')];
  // the knob at a, and the line goes up and down by v (mJ·s, as printed)
  const NT_SEE = v => ['until', `${PR}.state==='done'&&${PR}.v==='${v}'`, 3];
  const NT_AT = (a, v) => [['set', 'am-nt-a', a], NT_SEE(v), NOT_YET(NT, null, `a = ${a} cm`)];
  const NT_RUN = (b, a, v, what) => [['set', 'am-nt-b', b], ['set', 'am-nt-a', a], ['click', 'am-nt-go'], ['click', 'am-nt-go'], ['until', `${PR}.b===${b}&&${PR}.state==='done'&&${PR}.v==='${v}'`, 3], NOT_YET(NT, null, what)];
  const NT_CARD = (i, what) => [['click', 'am-nt-c' + i], ['until', `${PR}.card===${i}`, 1], NOT_YET(NT, null, what)];
  return [
    { sim: NT, missions: [
      // 1 flat: 1.40 to 1.75 cm, 8 of 121 places. Open: 0 (0.114), 1.00 (0.042), 1.35 and 1.80 (one step outside), 2.50 (0.065)
      { steps: [...NT_OPEN, ...NT_AT(1, '0.042'), ...NT_AT(0, '0.114'), ...NT_AT(2.5, '0.065'), ...NT_AT(1.8, '0.015'), ...NT_AT(1.35, '0.017'), ['set', 'am-nt-a', 1.6], NOW(NT, 'flat')],
        band: { slider: 'am-nt-a', values: [1.4, 1.75] } },
      // 2 before: a strip of 14 cm, 2.05 to 2.45 cm, 9 of 121 places (7 to 9 on each of the seven strips: work/am3/sim4/bands.js). Open: 16 cm with the 1.60 of the
      // first strip (0.058), the same strip once more with the right a, the strip of 10 cm, 4 cm with half its advance (0.119), with 0.45 and 0.85 (one step outside)
      { steps: [...NT_OPEN, ['click', 'sk-am-nt-t-o'], ['until', `${PR}.tab==='o'&&${PR}.b===4&&${PR}.state==='idle'`, 1], ...NT_RUN(16, 1.6, '0.058', '16 cm with 1.60'), ['until', `${PR}.tried===16`, 1],
          ...NT_RUN(16, 2.55, '0.000', '16 cm a second time'), ...NT_RUN(10, 1.6, '0.001', 'the strip of the first tab'), ...NT_RUN(4, 2, '0.119', '4 cm with 2.00'), ...NT_RUN(6, 0.75, '0.017', '6 cm with 0.75'), ...NT_RUN(4, 0.85, '0.019', '4 cm with 0.85'),
          ['set', 'am-nt-b', 14], ['set', 'am-nt-a', 2.25], ['click', 'am-nt-go'], ['click', 'am-nt-go'], NOW(NT, 'before')],
        band: { slider: 'am-nt-a', values: [2.05, 2.45] } },
      // 3 hidden: −1.25 to −0.65 cm, 13 of 121 places, then one card of four. Open: 0 (0.041), 0.95 (0.081), −0.60 and −1.30 (one step outside; no cards yet),
      // the flat line alone, the cards 12 cm falling, 6 cm falling (the right size, the wrong side), 12 cm rising
      { steps: [...NT_OPEN, ['click', 'sk-am-nt-t-c'], ['until', `${PR}.tab==='c'&&${PR}.v==='0.041'`, 1], ...NT_AT(0.95, '0.081'), ...NT_AT(-0.6, '0.015'), ...NT_AT(-1.3, '0.015'),
          ['until', `!${PR}.found&&document.getElementById('btn-am-nt-c2').offsetParent===null`, 1], ['set', 'am-nt-a', -0.95], ['until', `${PR}.found`, 2], NOT_YET(NT, null, 'the flat line alone'),
          ...NT_CARD(1, '12 cm, falling'), ...NT_CARD(0, '6 cm, falling'), ...NT_CARD(3, '12 cm, rising'), ['click', 'am-nt-c2'], NOW(NT, 'hidden')],
        band: { slider: 'am-nt-a', values: [-1.25, -0.65] } }] },
  ];
  })(),
  // ── chapter D, lesson 1 · where one stands (from here to the last })(), into the common file) ──
  ...(() => {
  const TB = 'am-central-force.am-two-body';
  // the answer, a round from each of the two stars, and nothing is finished by them
  const OPEN_TB = [FRESH(TB), ['until', `${PR}.shut`, 1], ANSWER(3), ['until', `${PR}.stage==='shown'`, 14], NOT_YET(TB, null, 'the two rounds show the answer')];
  // a setting that fails: judged, with this printed number, and the mission is open
  const FAIL_TB = (id, v, printed, m, what) => [['set', id, v], ['until', `(p=>p.judged[p.tab]&&p.v===${printed})(${PR})`, 2], NOT_YET(TB, m, what)];
  const stone = [...OPEN_TB, ...FAIL_TB('am-tb-s', 0.5, 0.51, 'stone', 'the middle'), ...FAIL_TB('am-tb-s', 0.3, 0.1, 'stone', 'one place beside it')];
  const giant = [...OPEN_TB, ...FAIL_TB('am-tb-s', 0.3, 0.1, 'stone', 'one place beside the other mission’s'), ['click', 'am-tb-pb'],
    ['until', `(p=>p.pair==='b'&&p.judged.a&&p.v===1.02)(${PR})`, 1], NOT_YET(TB, 'giant', 'the place kept from pair א'),
    ...FAIL_TB('am-tb-s', 0.25, 1.13, 'giant', 'the place of pair א'), ...FAIL_TB('am-tb-s', 0, 1.65, 'giant', 'on the giant')];
  const dark = [...OPEN_TB, ['click', 'sk-am-tb-b'], ['until', `${PR}.tab==='b'&&${PR}.v===1017`, 1],
    ...FAIL_TB('am-tb-m', 5, 279, 'dark', 'five Suns'), ...FAIL_TB('am-tb-m', 8.5, 200, 'dark', 'half a Sun too light'), ...FAIL_TB('am-tb-m', 10.5, 177, 'dark', 'half a Sun too heavy')];
  return [
    { sim: TB, missions: [
      // 1 stone: printed 0.00 AU, one place of 21 (each a finger's width by itself)
      { steps: [...stone, ['set', 'am-tb-s', 0.25], NOW(TB, 'stone')], band: { slider: 'am-tb-s', values: [0.25, 0.25] } },
      // 2 giant: the same rule in pair ב
      { steps: [...giant, ['set', 'am-tb-s', 0.8], NOW(TB, 'giant')], band: { slider: 'am-tb-s', values: [0.8, 0.8] } },
      // 3 dark: printed days within 8 of 186: 9.0, 9.5, 10.0
      { steps: [...dark, ['set', 'am-tb-m', 9.5], NOW(TB, 'dark')], band: { slider: 'am-tb-m', values: [9, 10] } }] },
  ];
  })(),
  { sim: EP_KEY, missions: [
    // 1 near: ℓ of the Earth, the line from -250 to -10, 25 of 56 places. Open: -270 (0.62), above zero, the ground, and 0.56 AU with ℓ 0.90
    { steps: [...EP_NEAR, EP_PULL(-130), EP_WON('near')], band: { drag: EP_NEAR.length, r: 6 } },
    // 2 tight: 79 of 716 settings, ℓ 0.70 to 0.85. Open: 0.60 and 2.95, ℓ 0.90 at -540, ℓ 0.80 at -440
    { steps: [...EP_TIGHT, EP_PULL(-620), EP_WON('tight')], band: { drag: EP_TIGHT.length, r: 6 } },
    // 3 over: by ℓ with the line at 5: 5 of 15 places; by the line at ℓ 4.6: 90, 95, 100 of 20 places. Open: as it opens, 50, and a miss by 0.14
    { steps: [...EP_OVER, ['set', 'am-ep-m', 3.8], ...EP_SEND, EP_WON('over')], band: { slider: 'am-ep-m', values: [3.6, 4] } }] },
  // ── chapter D, lesson 3 · two on one circle, and the station is ahead (from here to the last })(), into the common file) ──
  ...(() => {
  const KO = 'am-central-force.am-kepler-orbits';
  // no slider before the answer; after it one round with 24 m/s more plays, and ״to the end״ is pressed in it
  const OPEN_KO = [FRESH(KO), ['until', `${PR}.shut&&document.getElementById('inp-am-ko-v').offsetParent===null`, 1], ANSWER(1),
    ['until', `${PR}.stage==='rev'&&${PR}.going>0`, 4], ['click', 'am-ko-go'], ['until', `${PR}.stage==='free'&&${PR}.state==='done'&&${PR}.dist===803&&${PR}.n===0`, 2], NOT_YET(KO, null, 'the reveal')];
  // the n-th round, at the speed w (−48 … 48, against the station's), and ״to the end״; dist: how far ahead the station is after it (km, minus: behind)
  const ROUND_KO = (w, n, dist) => [['set', 'am-ko-v', w], ['click', 'am-ko-go'], ['until', `${PR}.w===${w}&&${PR}.going!=null`, 2], ['click', 'am-ko-go'], ['until', `${PR}.state==='done'&&${PR}.n===${n}&&${PR}.dist===${dist}`, 3]];
  // the last round of a mission: the band varies its slider, so it waits for the mission alone. It goes to its end by itself (2.4 s on the screen)
  const LAST_KO = (id, w) => [['set', 'am-ko-v', w], ['click', 'am-ko-go'], ['until', DONE(KO, id), 12]];
  const AGAIN_KO = d => [['click', `am-ko-${d}`], ['until', `${PR}.state==='idle'&&${PR}.n===0&&${PR}.dist===${d === '0' ? `${PR}.from` : d}`, 1]];
  return [
    { sim: KO, missions: [
      // 1 catch: in one round only 24 m/s slower (1 of 25: 4 km). Open: faster by 24 (803 km ahead), slower by 48 (384 km behind) and by 20 (70 km ahead), and a round at the station's own speed (400)
      { steps: [...OPEN_KO, ...ROUND_KO(24, 1, 803), NOT_YET(KO, 'catch', '24 m/s faster'), ...AGAIN_KO('0'), ...ROUND_KO(-48, 1, -384), NOT_YET(KO, 'catch', '48 m/s slower'), ...AGAIN_KO('400'), ...ROUND_KO(-20, 1, 70), NOT_YET(KO, 'catch', '20 m/s slower'),
          ...AGAIN_KO('0'), ...ROUND_KO(0, 1, 400), NOT_YET(KO, null, 'the speed of the station'), ...AGAIN_KO('0'), ...LAST_KO('catch', -24)],
        band: { slider: 'am-ko-v', values: [-24, -24] } },
      // 2 stay: beside the station, and the next round at its speed (1 of 25). Open: the meeting alone; left at 24 slower (391 km behind); and faster by 24 (408 km ahead)
      { steps: [...OPEN_KO, ...ROUND_KO(-24, 1, 4), NOT_YET(KO, 'stay', 'the meeting alone'), ...ROUND_KO(-24, 2, -391), NOT_YET(KO, 'stay', 'the slider left where it was'), ...AGAIN_KO('0'),
          ...ROUND_KO(-24, 1, 4), ...ROUND_KO(24, 2, 408), NOT_YET(KO, 'stay', '24 m/s faster than the station'), ...AGAIN_KO('0'), ...ROUND_KO(-24, 1, 4), ...LAST_KO('stay', 0)],
        band: { slider: 'am-ko-v', values: [0, 0] } },
      // 3 cheap: from 800 km with 32 m/s in all: 16 slower three times, 12 four, 8 six, 4 twelve, each followed by the station's speed. Open: 24 slower twice (48 m/s), 48 once (96), and 12 slower twice from 400 km
      { steps: [...OPEN_KO, ...AGAIN_KO('800'), ...ROUND_KO(-24, 1, 404), ...ROUND_KO(-24, 2, 9), ...ROUND_KO(0, 3, 9), ['until', `${PR}.sum===48`, 1], NOT_YET(KO, 'cheap', '48 m/s in all'),
          ...AGAIN_KO('0'), ...ROUND_KO(-48, 1, 16), ...ROUND_KO(0, 2, 16), ['until', `${PR}.sum===96`, 1], NOT_YET(KO, 'cheap', '96 m/s in all'),
          ...AGAIN_KO('400'), ...ROUND_KO(-12, 1, 201), ...ROUND_KO(-12, 2, 2), ...ROUND_KO(0, 3, 2), ['until', `${PR}.sum===24`, 1], NOT_YET(KO, 'cheap', 'from 400 km'),
          ...AGAIN_KO('800'), ...ROUND_KO(-16, 1, 535), ...ROUND_KO(-16, 2, 271), ...ROUND_KO(-16, 3, 6), NOT_YET(KO, 'cheap', 'the meeting alone'), ...LAST_KO('cheap', 0)],
        band: { slider: 'am-ko-v', values: [0, 0] } }] },
  ];
  })(),
  // ── chapter D, lesson 4 · closed orbits (from here to the last })(), into the course's file) ──
  ...(() => {
  const CO = 'am-central-force.am-closed-orbits';
  // no control before the answer; the run that answers is skipped by a tap on the picture, and the sliders stand at what it drew
  const CO_OPEN = [FRESH(CO), ['until', `${PR}.shut&&${PR}.T==='120.1'&&${PR}.closed===3&&document.getElementById('inp-am-co-n').offsetParent===null`, 1], ANSWER(1), ['until', `${PR}.stage==='rev'`, 1], NOT_YET(CO, null, 'the run that answers'),
    ['click', '#sim-canvas'], ['until', `${PR}.stage==='free'&&${PR}.T==='125.1'&&${PR}.off==='15.3'`, 2], NOT_YET(CO, null, 'the end of that run')];
  // a power and a push, run to the end: what is printed then (nearest to nearest, the farthest distance)
  const CO_SET = (n, u) => [['set', 'am-co-n', n], ['set', 'am-co-u', u], ['click', 'am-co-go']];
  const CO_RUN = (n, u, T, b, what) => [...CO_SET(n, u), ['until', `${PR}.state==='done'&&${PR}.n===${n}&&${PR}.u===${u}&&${T === null ? `${PR}.free` : `${PR}.T==='${T}'&&${PR}.b==='${b}'`}`, 3], NOT_YET(CO, null, what || `n = ${n}, push ${u}`)];
  const CO_TWO = (m, T, what) => [['set', 'am-co-m', m], ['click', 'am-co-go'], ['until', `${PR}.tab==='b'&&${PR}.state==='done'&&${PR}.n===${m}&&${PR}.T==='${T}'`, 3], NOT_YET(CO, null, what || `n = ${m}`)];
  return [
    { sim: CO, missions: [
      // 1 two: −2 and 1, each at two pushes of 0.30 or more, 0.20 apart: 2 of 18 powers, and 6 of the 21 pairs of pushes. Open: 6 at 0.05 (closes, but the push is too small) and 0.30 (5.8° over after three),
      // 3.5 at 0.30 and 0.50 (closes at the second alone), −2.5 at 0.60 (escapes), −2 at 0.05 and 0.30, at 0.30 and 0.45 (0.15 apart), −2 twice as it should be, and 1 once
      { steps: [...CO_OPEN, ...CO_RUN(6, 0.05, '120.1', '1.02'), ...CO_RUN(6, 0.3, '121.9', '1.10'), ...CO_RUN(3.5, 0.3, '142.3', '1.12'), ...CO_RUN(3.5, 0.5, '144.1', '1.20'), ...CO_RUN(-2.5, 0.6, null),
          ...CO_RUN(-2, 0.05, '360.0', '1.05'), ...CO_RUN(-2, 0.3, '360.0', '1.43'), ...CO_RUN(-2, 0.45, '360.0', '1.82', '0.15 apart'), ...CO_RUN(-2, 0.5, '360.0', '2.00', 'one pull, twice'), ...CO_RUN(1, 0.3, '180.0', '1.16', 'the second pull, once'),
          ...CO_SET(1, 0.55), NOW(CO, 'two')],
        band: { slider: 'am-co-u', values: [0.5, 0.6] } },
      // 2 match: −1 (1 of 18 powers) at 0.35 to 0.45 (3 of 12 pushes). Open: −1 at 0.30 and 0.50 (one step outside: 1.26 and 1.49 for 1.37), and at 0.40 the powers −1.5, −0.5, −2, 1
      { steps: [...CO_OPEN, ...CO_RUN(-1, 0.3, '253.6', '1.26'), ...CO_RUN(-1, 0.5, '251.9', '1.49'), ...CO_RUN(-1.5, 0.4, '292.3', '1.46'), ...CO_RUN(-0.5, 0.4, '226.3', '1.31'), ...CO_RUN(-2, 0.4, '360.0', '1.67'), ...CO_RUN(1, 0.4, '180.0', '1.22'),
          ...CO_SET(-1, 0.4), NOW(CO, 'match')],
        band: { slider: 'am-co-u', values: [0.35, 0.45] } },
      // 3 hair: −2.05 (9.8° forward), 1 of 21 places. Open: −2.00 (the tab opens on it), −1.95 (9.0° backward), −2.10 (20.4°), and its neighbours −2.04 (7.8°) and −2.06 (11.8°)
      { steps: [...CO_OPEN, ['click', 'sk-am-co-b'], ['until', `${PR}.tab==='b'`, 1], ['click', '#sim-canvas'], ['until', `${PR}.state==='done'&&${PR}.T==='360.0'&&${PR}.closed===1`, 2], NOT_YET(CO, null, 'the tab as it opens'),
          ...CO_TWO(-1.95, '351.0'), ...CO_TWO(-2.1, '380.4'), ...CO_TWO(-2.04, '367.8'), ...CO_TWO(-2.06, '371.8'), ['set', 'am-co-m', -2.05], ['click', 'am-co-go'], NOW(CO, 'hair')],
        band: { slider: 'am-co-m', values: [-2.05, -2.05], exact: 'one hundredth of the power is two degrees a round: the neighbours give 7.8° and 11.8°, and the task allows 9 to 11' } }] },
  ];
  })(),
  // ── chapter D, lesson 5 · what is in the box (from here to the last })(), into the course's file) ──
  ...(() => {
  const RS = 'am-central-force.am-rutherford-scattering';
  const RS_OPEN = [FRESH(RS), ['until', `${PR}.shut`, 1], ANSWER(3), ['until', `${PR}.stage==='rev'`, 3], ['until', `${PR}.stage==='shown'`, 8], NOT_YET(RS, null, 'the end of the reveal'),
    ['click', 'sk-am-rs-a'], ['until', `(p=>!p.stage&&p.box==='a'&&p.counts&&p.counts.join()==='1000,1000')(${PR})`, 1]];
  const RS_BOX = x => [['click', `sk-am-rs-${x}`], ['until', `${PR}.box==='${x}'`, 1]];
  const RS_AT = (t, E) => [['set', 'am-rs-t', t], ['click', `am-rs-e${E}`], ['until', `(p=>p.t===${t}&&p.E===${E})(${PR})`, 1]];
  const RS_SHOT = (up, down) => [['click', 'am-rs-go'], ['until', `(p=>!p.run&&p.known&&p.counts.join()==='${up},${down}')(${PR})`, 4]];
  const RS_COVER = on => [['click', 'am-rs-half'], ['until', `${PR}.half===${on}`, 1]];
  const RS_HERE = [['until', `${PR}.ready`, 2], ['click', 'am-rs-here']];
  // a press that fails: the place keeps its hand, and nothing is finished
  const RS_WRONG = (seat, id, what) => [...RS_HERE, ['until', `(p=>p.seat===${seat}&&p.chip&&p.chip.state==='todo')(${PR})`, 1], NOT_YET(RS, id, what)];
  const RS_BALL = [...RS_BOX('b'), ...RS_AT(60, 10), ...RS_SHOT(1000, 1000), ...RS_HERE, ['until', `${PR}.seat===1`, 1]];
  const RS_PULL = [...RS_COVER(true), ...RS_BOX('c'), ...RS_AT(90, 10), ...RS_SHOT(1000, 0), ...RS_WRONG(1, 'pull', 'the button in the box that pushes'), ...RS_BOX('a'), ...RS_HERE, ['until', `${PR}.seat===2`, 1]];
  // a strength that fails: at rest, with this number of the line beside a count of 1000
  const RS_LINE = (al, n, what) => [['set', 'am-rs-a', al], ['until', `(p=>!p.due&&p.line&&p.line.line===${n}&&p.line.n===1000)(${PR})`, 3], NOT_YET(RS, 'strength', what)];
  return [
    { sim: RS, missions: [
      // 1 ball: open are a guess in each box, the one other setting at which a point gives 1000 too (60°, 20 MeV), and a point after its count has changed
      { steps: [...RS_OPEN, ...RS_WRONG(0, null, 'a guess in the first box'), ...RS_BOX('b'), ...RS_WRONG(0, null, 'a right guess, nothing measured'), ...RS_AT(60, 20), ...RS_SHOT(1000, 1000), ...RS_WRONG(0, null, '60° at 20 MeV tells nothing'),
          ...RS_BOX('a'), ...RS_AT(60, 10), ...RS_SHOT(4000, 4000), ...RS_WRONG(0, null, 'a point'), ...RS_BOX('b'), ...RS_SHOT(1000, 1000), ...RS_HERE, NOW(RS, 'ball')],
        band: { open: 'a choice between three boxes, after one of 22 measurements that tell; there is no value to hit' } },
      // 2 pull: open are the button before a shot with half the beam, after one at the ball alone, and in the box that pushes
      { steps: [...RS_OPEN, ...RS_BALL, ...RS_BOX('a'), ...RS_WRONG(1, 'pull', 'no shot with half the beam'), ...RS_COVER(true), ...RS_BOX('b'), ...RS_SHOT(1000, 0), ...RS_BOX('a'), ...RS_WRONG(1, 'pull', 'half the beam at the ball alone'),
          ...RS_SHOT(0, 4000), ...RS_BOX('c'), ...RS_WRONG(1, 'pull', 'the button in the box that pushes'), ...RS_BOX('a'), ...RS_HERE, NOW(RS, 'pull')],
        band: { open: 'a choice between boxes, after one shot with half the beam; there is no value to hit' } },
      // 3 strength: 1 of 19 places. Open: 180 (810 for 1000), 220 (1210), and 200 with one energy alone, or with two at one angle
      { steps: [...RS_OPEN, ...RS_BALL, ...RS_PULL, ...RS_COVER(false), ...RS_BOX('c'), ...RS_LINE(180, 810, '180 MeV·fm'), ...RS_LINE(220, 1210, '220 MeV·fm'), ...RS_LINE(200, 1000, 'one energy alone'),
          ...RS_AT(90, 20), ...RS_SHOT(250, 250), NOT_YET(RS, 'strength', 'two energies, one angle'), ['set', 'am-rs-a', 160],
          ...RS_AT(60, 20), ...RS_SHOT(1000, 1000), NOT_YET(RS, 'strength', '160 MeV·fm, two energies'), ['set', 'am-rs-a', 200], NOW(RS, 'strength')],
        band: { slider: 'am-rs-a', values: [200, 200] } }] },
  ];
  })(),
  // ── chapter E, lesson 1 · a parabola in a well (from here to the last })(), into the common file) ──
  ...(() => {
  const HA = 'am-oscillations.am-harmonic-approximation';
  // the answer, two swings of one molecule, and nothing is finished by them
  const HA_OPEN = [FRESH(HA), ['until', `${PR}.shut`, 1], ANSWER(4), ['until', `${PR}.stage==='shown'`, 8], NOT_YET(HA, null, 'the two swings show the answer')];
  // a run to its end; a setting that is judged as it is let go, with this printed number, and does not pass
  const HA_RUN = [['click', 'am-ha-go'], ['until', `${PR}.state==='run'`, 1], ['until', `${PR}.state==='end'`, 9]];
  const HA_FAIL = (id, v, printed, m, what) => [['set', id, v], ['until', `(p=>p.state==='end'&&JSON.stringify(p.v)==='${JSON.stringify(printed)}')(${PR})`, 2], NOT_YET(HA, m, what)];
  // 520 is on its place before the first run: no number, no verdict; then the run is of a parabola that is too open
  const hug = [...HA_OPEN, ['set', 'am-ha-k', 520], ['until', `${PR}.state==='none'&&${PR}.k===520`, 1], NOT_YET(HA, 'hug', 'the right spring, and nothing has run'),
    ['set', 'am-ha-k', 250], ...HA_RUN, ['until', `${PR}.v===-1.49`, 1], NOT_YET(HA, 'hug', 'a parabola that is too open'),
    ...HA_FAIL('am-ha-k', 170, -2.1, 'hug', 'the parabola that goes along the outer wall'), ...HA_FAIL('am-ha-k', 900, 1.67, 'hug', 'the narrowest one'),
    ...HA_FAIL('am-ha-k', 470, -0.18, 'hug', 'a step too open'), ...HA_FAIL('am-ha-k', 540, 0.17, 'hug', 'a step too narrow')];
  const twice = [...HA_OPEN, ['set', 'am-ha-k', 500], ...HA_RUN, NOW(HA, 'hug'), NOT_YET(HA, 'twice', 'the small swing'),
    ...HA_FAIL('am-ha-h', 2.3, 1.41, 'twice', 'half the depth'), ...HA_FAIL('am-ha-h', 4, 2.73, 'twice', 'the highest start'),
    ...HA_FAIL('am-ha-h', 3.3, 1.87, 'twice', 'a step too low'), ...HA_FAIL('am-ha-h', 3.6, 2.13, 'twice', 'a step too high')];
  const even = [...HA_OPEN, ['click', 'sk-am-ha-b'], ['until', `${PR}.tab==='b'`, 1], ...HA_RUN, ['until', `JSON.stringify(${PR}.v)==='[0,0]'`, 1], NOT_YET(HA, 'even', 'both walls in place: they keep time, but nothing is bent'),
    ...HA_FAIL('am-ha-r', 1, [9.5, 4.8], 'even', 'the right wall one step out'), ...HA_FAIL('am-ha-l', 1, [0, 0], 'even', 'one step and one step: not far enough'),
    ...HA_FAIL('am-ha-r', 3, [19.1, 9.5], 'even', 'the left wall one step in'), ...HA_FAIL('am-ha-l', -3, [57.3, 28.6], 'even', 'both walls out'), ...HA_FAIL('am-ha-l', 2.5, [4.8, 2.4], 'even', 'half a step beside it')];
  return [
    { sim: HA, missions: [
      // 1 hug: at most 0.15 of a swing after five: 480 to 530 N/m, 6 of 81 places
      { steps: [...hug, ['set', 'am-ha-k', 510], NOW(HA, 'hug')], band: { slider: 'am-ha-k', values: [480, 530] } },
      // 2 twice: 1.90 to 2.10: 3.35 to 3.55 eV, 5 of 79 places
      { steps: [...twice, ['set', 'am-ha-h', 3.45], NOW(HA, 'twice')], band: { slider: 'am-ha-h', values: [3.35, 3.55] } },
      // 3 even: with the right wall 3 out the left one 3 in (its slider runs from left to right: +3), one of 13 places
      { steps: [...even, ['set', 'am-ha-l', 3], NOW(HA, 'even')], band: { slider: 'am-ha-l', values: [3, 3] } }] },
  ];
  })(),
  { sim: PH_KEY, missions: [
    // 1 both: at -90 degrees +4.5 and -4.5, 2 of 29 places (19.9 J). Open: one of them, 4.0 (17.8), 5.0 (22.3), and the same two at +90
    { steps: [...PH_BOTH, ['set', 'am-ph-p', -4.5], PH_WON('both')], band: { slider: 'am-ph-p', values: [-4.5, -4.5] } },
    // 2 over: 3.2 at places 9, 10, 11: 3 of 1,240 settings. Open: 19.5 J at place 8, 19.4 J with 3.1, and 3.3, which is more than the mission allows
    { steps: [...PH_OVER, ['set', 'am-ph-q', 3.2], ['set', 'am-ph-w', 10], PH_WON('over')], band: { slider: 'am-ph-w', values: [9, 11] } },
    // 3 stop: places 29 to 31, 29 of 1,240 settings. Open: every push at the end, 2.0 at the bottom (0.6 J), 3.2 two places early (0.6 J)
    { steps: [...PH_STOP, ['set', 'am-ph-q', 3], ['set', 'am-ph-w', 30], PH_WON('stop')], band: { slider: 'am-ph-w', values: [29, 31] } }] },
  // ── chapter E, lesson 3 · two and a spring (from here to the last })(), into the common file) ──
  ...(() => {
  const CP = 'am-oscillations.am-coupled-pendulums';
  // no slider before the answer; after it the run from 10° and 5° plays, and ״to the end״ is pressed in it
  const OPEN_CP = [FRESH(CP), ['until', `${PR}.shut&&document.getElementById('inp-am-cp-a').offsetParent===null`, 1], ANSWER(2),
    ['until', `${PR}.stage==='rev'&&${PR}.going>0`, 4], ['click', 'am-cp-go'], ['until', `${PR}.stage==='free'&&${PR}.state==='end'&&${PR}.w1[0]===5&&${PR}.w1[1]===10`, 2], NOT_YET(CP, null, 'the reveal')];
  // a run was seen in ״התחלה״: both places, and the end picture by itself. w: the widths at the hand-over
  const START_CP = (a, b, w) => [['set', 'am-cp-a', a], ['set', 'am-cp-b', b], ['until', `${PR}.a===${a}&&${PR}.b===${b}&&${PR}.state==='end'&&${PR}.w1[0]===${w[0]}&&${PR}.w1[1]===${w[1]}`, 4]];
  // the first run of another tab, by its button, and ״to the end״
  const RUN_CP = (tab, there) => [['click', `sk-am-cp-t-${tab}`], ['until', `${PR}.tab==='${tab}'&&${PR}.state==='none'`, 1], ['click', 'am-cp-go'], ['until', `${PR}.going>0`, 2], ['click', 'am-cp-go'], ['until', `${PR}.state==='end'&&${there}`, 3]];
  const SPRING_CP = (k, t) => [['set', 'am-cp-k', k], ['until', `${PR}.kp===${k}&&${PR}.state==='end'&&${PR}.T===${t}`, 4]];
  const ROD_CP = (l, m) => [['set', 'am-cp-l', l], ['until', `${PR}.len===${l}&&${PR}.state==='end'&&${PR}.pct===${m}`, 4]];
  // the last step of a mission: the band varies its slider, so it waits for the mission alone
  const LAST_CP = (id, slider, v) => [['set', slider, v], ['until', DONE(CP, id), 5]];
  return [
    { sim: CP, missions: [
      // 1 calm: one start of each kind, from 5° or more (24 of 441 starts; for each place of the first 2 of 21 of the second). Open: 10 and 5, 10 and 0, 10 and 9 (still 1° to and fro), 0 and 0, 3 and 3 (too small), 8 and 8 alone, the same kind again (−6 and −6)
      { steps: [...OPEN_CP, ...START_CP(10, 0, [0, 10]), NOT_YET(CP, 'calm', '10 and 0'), ...START_CP(10, 9, [9, 10]), NOT_YET(CP, 'calm', '10 and 9'), ...START_CP(0, 0, [0, 0]), NOT_YET(CP, 'calm', 'both at rest'), ...START_CP(3, 3, [3, 3]), ...START_CP(3, -3, [3, 3]), NOT_YET(CP, 'calm', 'both kinds, from 3°'),
          ...START_CP(8, 8, [8, 8]), NOT_YET(CP, 'calm', 'one kind'), ...START_CP(-6, -6, [6, 6]), NOT_YET(CP, 'calm', 'the same kind again'), ...START_CP(-6, 2, [2, 6]), ...LAST_CP('calm', 'am-cp-b', 6)],
        band: { slider: 'am-cp-b', values: [6, 6] } },
      // 2 clock: 2.1 to 2.3 N/m (5.1, 4.9, 4.7 s), 3 of 36. Open: 1.0 (10.3 s), 2.0 (5.4), 2.4 (4.5), 4.0 (2.9)
      { steps: [...OPEN_CP, ...RUN_CP('spring', `${PR}.T===10.3`), NOT_YET(CP, null, 'a spring of 1.0'), ...SPRING_CP(4, 2.9), NOT_YET(CP, 'clock', '4.0 N/m'), ...SPRING_CP(2, 5.4), NOT_YET(CP, 'clock', '2.0 N/m'), ...SPRING_CP(2.4, 4.5), NOT_YET(CP, 'clock', '2.4 N/m'), ...LAST_CP('clock', 'am-cp-k', 2.2)],
        band: { slider: 'am-cp-k', values: [2.1, 2.3] } },
      // 3 tune: a rod of 1.08 or 1.10 m (100, 98 %), 2 of 31. Open: 1.00 (64), 0.80 (9), 1.40 (19), 1.06 (96), 1.12 (92)
      { steps: [...OPEN_CP, ...RUN_CP('unlike', `${PR}.pct===64`), NOT_YET(CP, null, 'equal rods'), ...ROD_CP(0.8, 9), ...ROD_CP(1.4, 19), NOT_YET(CP, 'tune', '1.40 m'), ...ROD_CP(1.06, 96), NOT_YET(CP, 'tune', '1.06 m'), ...ROD_CP(1.12, 92), NOT_YET(CP, 'tune', '1.12 m'), ...LAST_CP('tune', 'am-cp-l', 1.08)],
        band: { slider: 'am-cp-l', values: [1.08, 1.1] } }] },
  ];
  })(),
  // ── chapter E, lesson 4 · normal modes (from here to the last })(), into the course's file) ──
  ...(() => {
  const NMO = 'am-oscillations.am-normal-modes';
  // no control before the answer; the light that answers is skipped by a tap on the picture, and leaves both its numbers in the chip
  const NMO_OPEN = [FRESH(NMO), ['until', `${PR}.shut&&${PR}.tab==='b'&&document.getElementById('btn-am-nm-go').offsetParent===null&&document.getElementById('inp-am-nm-x').offsetParent===null`, 1], ANSWER(2),
    ['until', `${PR}.going<2`, 1], NOT_YET(NMO, null, 'the light that answers'), ['click', '#sim-canvas'], ['until', `${PR}.stage==='free'&&${PR}.chip.text.includes('24.1')`, 1], NOT_YET(NMO, null, 'the end of that light')];
  // ״צורה״ as it opens (−6, 6, −6), let go and skipped to its end
  const NMO_SHAPE = [...NMO_OPEN, ['click', 'sk-am-nm-a'], ['click', 'am-nm-let'], ['until', `${PR}.going<1`, 1], ['click', '#sim-canvas'], ['until', `${PR}.state==='end'&&${PR}.gap==='2.7'&&${PR}.side===-1`, 1], NOT_YET(NMO, null, '-6, 6, -6')];
  // three pulls, each by its chip and the slider: the end follows, and prints what is left
  const NMO_PULL = q => ['am-nm-l', 'am-nm-c', 'am-nm-r'].flatMap((z, i) => [['click', z], ['set', 'am-nm-x', q[i]]]);
  const NMO_LEFT = (q, gap, what) => [...NMO_PULL(q), ['until', `${PR}.state==='end'&&''+${PR}.q==='${q}'&&${PR}.gap==='${gap}'`, 2], NOT_YET(NMO, null, what || q.join(', '))];
  const NMO_MID = (c, gap, id) => [['click', 'am-nm-c'], ['set', 'am-nm-x', c], ['until', `${PR}.state==='end'&&${PR}.q[1]===${c}&&${PR}.gap==='${gap}'`, 2], NOT_YET(NMO, id, `the middle at ${c}`)];
  // a push: the button of the atom (nothing → right → left → nothing), and what the shaking grows to
  const NMO_PUSH = (z, f, w, big, what) => [['click', z], ['until', `${PR}.state==='end'&&''+${PR}.f==='${f}'&&${PR}.w===${w}&&${PR}.big==='${big}'`, 3], NOT_YET(NMO, 'deaf', what || `pushes ${f} at rhythm ${w}`)];
  return [
    { sim: NMO, missions: [
      // 1 shape: |middle| ≥ 7 and 0.5 pm left at the most: 94 of 18,081 pulls; with −6 at both ends 14 to 18, 5 of 41. Open: the ends against each other (the slow own motion: 0.0, but the middle stands),
      // a small pull (0.1), all three alike (they glide away: 6.0), twice as much for the middle (12: 1.1), one step outside on either side (13: 0.8; 19: 0.8), and the right pull to the wrong side (8.7)
      { steps: [...NMO_SHAPE, ...NMO_LEFT([-6, 0, 6], '0.0', 'the slow own motion'), ...NMO_LEFT([2, -5, 2], '0.1', 'a small pull'), ...NMO_LEFT([-6, -6, -6], '6.0', 'all alike'), ...NMO_LEFT([-6, -16, -6], '8.7'), ...NMO_LEFT([-3, 6, -3], '0.5', 'half each, which only rounding brings home: 7 and more'), ...NMO_LEFT([-6, 12, -6], '1.1'),
          ...NMO_MID(13, '0.8', null), ...NMO_MID(19, '0.8', null), ['click', 'am-nm-c'], ['set', 'am-nm-x', 16], NOW(NMO, 'shape')],
        band: { slider: 'am-nm-x', values: [14, 18] } },
      // 2 heavy: 102 of 18,081; with −6 at both ends 7 to 9, 3 of 41. Its switch comes with mission 1. Open: 16, which was right before (3.4), 12 (1.7), one step outside on either side (6: 0.9; 10: 0.9)
      { steps: [...NMO_SHAPE, ['until', `document.getElementById('btn-am-nm-heavy').offsetParent===null`, 1], ...NMO_PULL([-6, 16, -6]), NOW(NMO, 'shape'), ['click', 'am-nm-heavy'], ['until', `${PR}.state==='end'&&${PR}.m===24&&${PR}.gap==='3.4'`, 2], NOT_YET(NMO, 'heavy', 'the shape of the light atom'),
          ...NMO_MID(12, '1.7', 'heavy'), ...NMO_MID(6, '0.9', 'heavy'), ...NMO_MID(10, '0.9', 'heavy'), ['set', 'am-nm-x', 8], NOW(NMO, 'heavy')],
        band: { slider: 'am-nm-x', values: [7, 9] } },
      // 3 deaf: at the fast rhythm, one atom pushed at least, 1.5 pm at the most: 2 of 26 pushes (the ends against each other). Open: the left end at both rhythms (8.6, 3.3), one end against the middle (12.0), light itself (−1, +1, −1: 15.3),
      // the ends together (6.6), all three (2.2), no push at all, and the right push at the slow rhythm (17.2)
      { steps: [...NMO_OPEN, ['click', 'am-nm-go'], ['until', `${PR}.going<1`, 1], ['click', '#sim-canvas'], ['until', `${PR}.state==='end'&&${PR}.big==='8.6'`, 1], NOT_YET(NMO, null, 'one end, slow'),
          ...NMO_PUSH('am-nm-fast', '1,0,0', 2, '3.3'), ...NMO_PUSH('am-nm-pr', '1,0,1', 2, '6.6'), ...NMO_PUSH('am-nm-pc', '1,1,1', 2, '2.2', 'all three alike'), ...NMO_PUSH('am-nm-pc', '1,-1,1', 2, '15.3', 'as light does'),
          ['click', 'am-nm-slow'], ['click', 'am-nm-pc'], ...NMO_PUSH('am-nm-pr', '1,0,-1', 1, '17.2', 'the right push at the slow rhythm'), ['click', 'am-nm-pr'], ['click', 'am-nm-fast'], ['click', 'am-nm-pl'], ['click', 'am-nm-pl'],
          ['until', `${PR}.state!=='end'&&''+${PR}.f==='0,0,0'&&${PR}.w===2&&!!${PR}.chip`, 2], NOT_YET(NMO, null, 'no push at all'), ['click', 'am-nm-pr'], ['click', 'am-nm-pr'], ['click', 'am-nm-pl'], NOW(NMO, 'deaf')],
        band: { open: 'three buttons and a rhythm, no slider: 2 of 26 pushes pass, the ends to the right and to the left or the other way round' } }] },
  ];
  })(),
  // ── chapter E, lesson 5 · a hand at the end of a chain (from here to the last })(), into the course's file) ──
  ...(() => {
  const CW = 'am-oscillations.am-chain-to-waves';
  // the answer; what plays (the hand at 5, then at 25) finishes nothing, and neither does its end
  const CW_OPEN = [FRESH(CW), ['until', `${PR}.shut`, 1], ANSWER(3), ['until', `${PR}.stage==='rev'`, 3], ['until', `${PR}.stage==='shown'`, 14], NOT_YET(CW, null, 'the end of the reveal')];
  // a rate that fails: at rest, with this number, and the mission is open
  const CW_RATE = (w, field, v, id) => [['set', 'am-cw-w', w], ['until', `(p=>!p.due&&p.w===${w}&&p.${field}===${v})(${PR})`, 2], NOT_YET(CW, id, `${w} rad/s`)];
  const CW_TWIN = (n, off) => [['set', 'am-cw-n', n], ['until', `(p=>!p.due&&p.n===${n}&&p.misses===${off})(${PR})`, 2], NOT_YET(CW, 'twin', `${n} waves`)];
  return [
    { sim: CW, missions: [
      // 1 half: 1 of 29 places (0.53). Open: 25 (0.25), 22 (0.41), 20 (each as much as the one before)
      { steps: [...CW_OPEN, ...CW_RATE(30, 'ratio', 0.15, null), ...CW_RATE(22, 'ratio', 0.41, null), ...CW_RATE(20, 'ratio', 1, null), ['set', 'am-cw-w', 21], NOW(CW, 'half')],
        band: { slider: 'am-cw-w', values: [21, 21] } },
      // 2 lag: 1 of 29 places (8.0 masses a second). Open: 5 (9.9), 10 (9.5), 17 (8.4), 19 (7.6)
      { steps: [...CW_OPEN, ...CW_RATE(5, 'crest', 9.9, null), ...CW_RATE(10, 'crest', 9.5, null), ...CW_RATE(17, 'crest', 8.4, null), ...CW_RATE(19, 'crest', 7.6, null), ['set', 'am-cw-w', 18], NOW(CW, 'lag')],
        band: { slider: 'am-cw-w', values: [18, 18] } },
      // 3 twin: 10 or 14, 2 of 14 places. Open: 4 (6 masses off), 6 (8 off), 12 (10 off), and 2, the blue wave itself
      { steps: [...CW_OPEN, ['click', 'sk-am-cw-b'], ['until', `${PR}.tab==='b'`, 1], NOT_YET(CW, 'twin', 'the other tab'), ...CW_TWIN(6, 8), ...CW_TWIN(2, 0), ...CW_TWIN(4, 6), ...CW_TWIN(12, 10), ...CW_TWIN(9, 11), ['set', 'am-cw-n', 10], NOW(CW, 'twin')],
        band: { slider: 'am-cw-n', values: [10, 10] } }] },
  ];
  })(),
  // ── chapter F, lesson 1 · to quieten an axle (from here to the last })(), into the common file) ──
  ...(() => {
  const IT = 'am-rigid-body.am-inertia-tensor';
  // the answer: the rod alone, its mirror image, both; nothing is finished by them, though the axle is quiet at their end
  const IT_OPEN = [FRESH(IT), ['until', `${PR}.shut`, 1], ANSWER(4), ['until', `${PR}.stage==='rev'`, 1], ['until', `${PR}.stage==='shown'`, 16], NOT_YET(IT, null, 'the two rods show the answer')];
  const IT_TAB = [['click', 'sk-am-it-a'], ['until', `${PR}.tab==='a'&&${PR}.state==='none'`, 1]];
  // a run to its end; a setting that is judged as it is let go, with these printed numbers, and does not pass
  const IT_RUN = [['click', 'am-it-go'], ['until', `${PR}.state==='run'`, 1], ['until', `${PR}.state==='end'`, 9]];
  const IT_FAIL = (id, v, printed, m, what) => [['set', id, v], ['until', `(p=>p.state==='end'&&JSON.stringify(p.v)==='${JSON.stringify(printed)}')(${PR})`, 2], NOT_YET(IT, m, what)];
  // both numbers in place, and nothing has run: no verdict. Then the opening places are run, and near ones follow
  const run = [...IT_OPEN, ...IT_TAB, ['set', 'am-it-ar', 7.5], ['set', 'am-it-az', 8], ['until', `(p=>p.state==='none'&&p.far===7.5&&p.along===8&&p.rest===0)(${PR})`, 1], NOT_YET(IT, 'run', 'the right place, and nothing has run'),
    ['set', 'am-it-ar', 12], ['set', 'am-it-az', -8], ...IT_RUN, ['until', `JSON.stringify(${PR}.v)==='[4.3,-0.7]'`, 1], NOT_YET(IT, 'run', 'the opening places'),
    ...IT_FAIL('am-it-az', 8, [1.2, 2.4], 'run', 'opposite the fixed one, and not balanced at rest'), ...IT_FAIL('am-it-az', 5, [1.8, 1.8], 'run', 'ℓ on the axle, and not balanced at rest'),
    ['set', 'am-it-az', 0], ...IT_FAIL('am-it-ar', 7.5, [1, -1], 'run', 'balanced at rest, in the middle of the axle'), ...IT_FAIL('am-it-az', 6, [0.2, -0.2], 'run', 'balanced at rest, two steps beside the place'),
    ['set', 'am-it-ar', 7], ...IT_FAIL('am-it-az', 8, [-0.1, -0.3], 'run', 'opposite, a step too near'),
    ['set', 'am-it-az', 10], ...IT_FAIL('am-it-ar', 7.5, [-0.2, 0.2], 'run', 'balanced at rest, two steps beyond the place')];
  const pair = [...IT_OPEN, ...IT_RUN, ['until', `JSON.stringify(${PR}.v)==='[-2.3,2.3]'`, 1], NOT_YET(IT, 'pair', 'the place of the mirror image'),
    ...IT_FAIL('am-it-bz', 0, [3.8, -3.8], 'pair', 'in the middle, where the second rod does nothing'), ...IT_FAIL('am-it-bz', 9, [0.4, -0.4], 'pair', 'a step too near the middle'), ...IT_FAIL('am-it-bz', 11, [-0.4, 0.4], 'pair', 'a step too far from it'),
    ['set', 'am-it-br', 15], ['set', 'am-it-bz', 8], ['until', `(p=>p.state==='end'&&p.ok&&p.chip.state==='info')(${PR})`, 2], NOT_YET(IT, null, 'quiet, at another distance')];
  const far = [...IT_OPEN, ...IT_RUN, ['set', 'am-it-bz', 10], NOW(IT, 'pair'), ...IT_FAIL('am-it-br', 20, [-2.6, 2.6], 'far', 'the place that was right at 12 cm'),
    ...IT_FAIL('am-it-bz', 17, [-7, 7], 'far', 'farther from the middle'), ...IT_FAIL('am-it-bz', 5, [0.6, -0.6], 'far', 'a step too near'), ...IT_FAIL('am-it-bz', 7, [-0.6, 0.6], 'far', 'a step too far')];
  return [
    { sim: IT, missions: [
      // 1 run: at most 0.1 N in each bearing: 7.5 cm and 7 to 9 cm, 3 of 775 places; at 7.5 cm 3 of 31
      { steps: [...run, ['set', 'am-it-az', 8], NOW(IT, 'run')], band: { slider: 'am-it-az', values: [7, 9] } },
      // 2 pair: at 12 cm only 10 cm, one of 31 places
      { steps: [...pair, ['set', 'am-it-br', 12], ['set', 'am-it-bz', 10], NOW(IT, 'pair')], band: { slider: 'am-it-bz', values: [10, 10] } },
      // 3 far: at 20 cm only 6 cm, one of 31 places
      { steps: [...far, ['set', 'am-it-bz', 6], NOW(IT, 'far')], band: { slider: 'am-it-bz', values: [6, 6] } }] },
  ];
  })(),
  { sim: PA_KEY, missions: [
    // 1 quiet: 24 and 114 degrees, both: 2 of 30 places (0.0 N). Open: 0 and 90 (3.5 N), 48 (3.5), 126 (1.9), and one step beside each (1.0)
    { steps: [...PA_QUIET, ['set', 'am-pa-q', 114], PA_WON('quiet')], band: { slider: 'am-pa-q', values: [114, 114] } },
    // 2 steep: after both quiet axles, 66, 72, 156, 162 degrees: 4 of 30 places (4.7 N). Open: 0 and 90 (3.5 N), 42 (2.8), 48 (3.5), 60 and 78 (4.5)
    { steps: [...PA_STEEP, ['set', 'am-pa-q', 66], PA_WON('steep')], band: { slider: 'am-pa-q', values: [66, 72] } },
    // 3 ball: 8.5 and 8.75 cm: 2 of 31 places (0.1 N). Open: 10 (1.1 N), 7.5 (0.6), 12.5 (4.4), 5 (1.1), 8.25 and 9 (0.2)
    { steps: [...PA_BALL, ['set', 'am-pa-h', 8.5], PA_WON('ball')], band: { slider: 'am-pa-h', values: [8.5, 8.75] } }] },
  // ── chapter F, lesson 3 · the book in the space station (from here to the last })(), into the common file) ──
  ...(() => {
  const TR = 'am-rigid-body.am-tennis-racket';
  // no slider before the answer; after it the throw from 4.0° plays, and ״to the end״ is pressed in it
  const OPEN_TR = [FRESH(TR), ['until', `${PR}.shut&&document.getElementById('inp-am-tr-d').offsetParent===null`, 1], ANSWER(3),
    ['until', `${PR}.stage==='rev'&&${PR}.going>0`, 4], ['click', 'am-tr-go'], ['until', `${PR}.stage==='shown'&&${PR}.state==='end'&&${PR}.T===1.7`, 2], NOT_YET(TR, null, 'the reveal')];
  // a throw was seen in ״זריקה״: a place (0 the nearest to the middle axis, 16 the farthest), and the end picture by itself. s: which axis it leans to, T: from turning over to turning over
  const THROW_TR = (v, s, T) => [['set', 'am-tr-d', v], ['until', `${PR}.v===${v}&&${PR}.s==='${s}'&&${PR}.state==='end'&&${PR}.T===${T}`, 4]];
  const SIDE_TR = (s, T) => [['click', `am-tr-${s}`], ['until', `${PR}.s==='${s}'&&${PR}.state==='end'&&${PR}.T===${T}`, 4]];
  // the first run of the satellite, by its button, and ״to the end״
  const RUN_TR = [['click', 'sk-am-tr-t-lose'], ['until', `${PR}.tab==='lose'&&${PR}.state==='none'`, 1], ['click', 'am-tr-on'], ['until', `${PR}.going>0`, 2], ['click', 'am-tr-on'], ['until', `${PR}.state==='end'&&${PR}.eye==='none'`, 3]];
  const LOSE_TR = (p, eye) => [['set', 'am-tr-p', p], ['until', `${PR}.p===${p}&&${PR}.state==='end'&&${PR}.eye==='${eye}'`, 4]];
  // the last step of a mission: the band varies its slider, so it waits for the mission alone
  const LAST_TR = (id, slider, v) => [['set', slider, v], ['until', DONE(TR, id), 5]];
  return [
    { sim: TR, missions: [
      // 1 both: 1.4 s (1.3 to 1.5) to each axis: 8 or 11° to the short one, 4 or 5.7° to the long one, 2 of 17 places each. Open: 23° (1.0 s), 4.0° (1.7), 8° alone, 11° too (the same axis again), 11° to the long one (1.0); the first find is kept over another tab
      { steps: [...OPEN_TR, ...THROW_TR(14, 'c', 1.1), ...THROW_TR(15, 'c', 1), NOT_YET(TR, 'both', '23 degrees'), ...THROW_TR(10, 'c', 1.7), NOT_YET(TR, 'both', '4 degrees'), ...THROW_TR(12, 'c', 1.4), NOT_YET(TR, 'both', 'the short axis alone'), ...THROW_TR(13, 'c', 1.3), NOT_YET(TR, 'both', 'the short axis again'),
          ['click', 'sk-am-tr-t-lose'], ['until', `${PR}.tab==='lose'`, 1], ['click', 'sk-am-tr-t-throw'], ['until', `${PR}.tab==='throw'&&${PR}.state==='end'`, 3], ...SIDE_TR('e', 1), NOT_YET(TR, 'both', '11 degrees to the long axis'), ...LAST_TR('both', 'am-tr-d', 10)],
        band: { slider: 'am-tr-d', values: [10, 11] } },
      // 2 later: 3.0 s (2.9 to 3.1): 0.18 or 0.25° to the short axis, 2 of 17 places. Open: 23° (1.0), 4.0° (1.7), 2.0° (2.1), 0.35° (2.8), 0.13° (3.3)
      { steps: [...OPEN_TR, ...THROW_TR(10, 'c', 1.7), NOT_YET(TR, null, '4 degrees'), ...THROW_TR(8, 'c', 2.1), NOT_YET(TR, 'later', '2 degrees'), ...THROW_TR(3, 'c', 2.8), NOT_YET(TR, 'later', '0.35 degrees'), ...THROW_TR(0, 'c', 3.3), NOT_YET(TR, 'later', '0.13 degrees'), ...LAST_TR('later', 'am-tr-d', 2)],
        band: { slider: 'am-tr-d', values: [1, 2] } },
      // 3 over: 50 per cent, 1 of 27. Open: 0, 25 and 47.5 (still round the long axis), 65 and 52.5 (over, but less is enough)
      { steps: [...OPEN_TR, ...RUN_TR, NOT_YET(TR, null, 'nothing lost'), ...LOSE_TR(25, 'long'), ...LOSE_TR(65, 'short'), NOT_YET(TR, 'over', '65 per cent'), ...LOSE_TR(47.5, 'long'), NOT_YET(TR, 'over', '47.5 per cent'), ...LOSE_TR(52.5, 'short'), NOT_YET(TR, 'over', '52.5 per cent'), ...LAST_TR('over', 'am-tr-p', 50)],
        band: { slider: 'am-tr-p', values: [50, 50] } }] },
  ];
  })(),
  // ── chapter F, lesson 4 · a wheel held by one end of its axle (from here to the last })(), into the course's file) ──
  ...(() => {
  const STP = 'am-rigid-body.am-spinning-top';
  // no control before the answer; the run that answers is skipped by a tap on the picture and leaves its number: 3.5 degrees down
  const STP_OPEN = [FRESH(STP), ['until', `${PR}.shut&&${PR}.stage==='ask'&&${PR}.nod===undefined&&document.getElementById('btn-am-st-go').offsetParent===null&&document.getElementById('inp-am-st-w').offsetParent===null`, 1], ANSWER(1),
    ['until', `${PR}.going<1`, 1], NOT_YET(STP, null, 'the run that answers'), ['click', '#sim-canvas'], ['until', `${PR}.stage==='free'&&${PR}.state==='end'&&${PR}.nod==='3.5'&&${PR}.side===-1`, 1], NOT_YET(STP, null, '20 rad/s from rest')];
  // one slider let go: the end follows, and prints how far the free end swings (side: −1 below the level, 1 above it)
  const STP_AT = (z, v, w, p, nod, side) => [['set', z, v], ['until', `${PR}.state==='end'&&${PR}.w===${w}&&${PR}.p===${p}&&${PR}.nod==='${nod}'&&${PR}.side===${side}`, 2], NOT_YET(STP, null, `spin ${w}, round ${p}`)];
  // a push, and by a tap on the picture to its end; the row of pushes so far, and how high the end is
  const STP_PUSH = (z, row, high) => [['click', `am-st-${z}`], ['until', `${PR}.going<1`, 1], ['click', '#sim-canvas'], ['until', `${PR}.state==='end'&&${PR}.L.join(' ')==='${row}'&&${PR}.high==='${high}'`, 1], NOT_YET(STP, null, row)];
  const STP_NONE = [['click', 'am-st-none'], ['until', `${PR}.L.length===0&&${PR}.state!=='end'`, 1]];
  return [
    { sim: STP, missions: [
      // 1 smooth: at 16 rad/s 1.0 alone of 31 (0.1 degrees). Open: from rest (5.4), one step short (0.9: 0.6 below), one step over (1.1: 0.4 above), the two ends of the slider (10.7 and 5.3), and a level way at another spin (20 with 0.8: 0.1)
      { steps: [...STP_OPEN, ...STP_AT('am-st-p', 0.8, 20, 0.8, '0.1', -1), ...STP_AT('am-st-w', 16, 16, 0.8, '1.2', -1), ...STP_AT('am-st-p', 0, 16, 0, '5.4', -1), ...STP_AT('am-st-p', -1, 16, -1, '10.7', -1), ...STP_AT('am-st-p', 2, 16, 2, '5.3', 1),
          ...STP_AT('am-st-p', 0.9, 16, 0.9, '0.6', -1), ...STP_AT('am-st-p', 1.1, 16, 1.1, '0.4', 1), ['set', 'am-st-p', 1], NOW(STP, 'smooth')],
        band: { slider: 'am-st-p', values: [1] } },
      // 2 rise: three pushes onward, 1 of 84 rows of one to three (15.9 degrees). Open: no push at all, one (5.3), two (10.6), two and one upward (10.5), as high but with a fourth (15.9), and three back (−15.6)
      { steps: [...STP_OPEN, ['click', 'sk-am-st-b'], ['until', `${PR}.tab==='b'&&${PR}.high==='0.0'`, 1], NOT_YET(STP, null, 'no push'), ...STP_PUSH('on', 'on', '5.3'), ...STP_PUSH('on', 'on on', '10.6'), ...STP_PUSH('up', 'on on up', '10.5'),
          ...STP_PUSH('on', 'on on up on', '15.9'), ...STP_NONE, ...STP_PUSH('back', 'back', '−5.2'), ...STP_PUSH('back', 'back back', '−10.4'), ...STP_PUSH('back', 'back back back', '−15.6'), ...STP_NONE,
          ['click', 'am-st-on'], ['wait', 1], ['click', 'am-st-on'], ['wait', 1], ['click', 'am-st-on'], ['until', `${PR}.going<1&&${PR}.L.length===3`, 1], ['click', '#sim-canvas'], NOW(STP, 'rise')],
        band: { open: 'four buttons and no slider: one row of up to three pushes passes out of 84, three pushes onward' } },
      // 3 slow: from rest, 12 rad/s alone of 31 (9.5 degrees; 11 gives 11.2). Open: as it opens (20: 3.5), one step faster (13: 8.2), one step slower (11: 11.2), the slowest (9: 16.2), the fastest (39: 0.9), and 12 when the hand gives 0.1
      { steps: [...STP_OPEN, ...STP_AT('am-st-w', 39, 39, 0, '0.9', -1), ...STP_AT('am-st-w', 9, 9, 0, '16.2', -1), ...STP_AT('am-st-w', 11, 11, 0, '11.2', -1), ...STP_AT('am-st-p', 0.1, 11, 0.1, '10.5', -1), ...STP_AT('am-st-w', 12, 12, 0.1, '8.8', -1),
          ...STP_AT('am-st-w', 13, 13, 0.1, '7.5', -1), ...STP_AT('am-st-p', 0, 13, 0, '8.2', -1), ['set', 'am-st-w', 12], NOW(STP, 'slow')],
        band: { slider: 'am-st-w', values: [12] } }] },
  ];
  })(),
  // ── chapter G, lesson 1 · a landscape, and a crane (from here to the last })(), into the common file) ──
  ...(() => {
  const HE = 'am-hamilton.am-hamilton-equations';
  // the answer: the hollow, one round, and the hill, half a round; nothing is finished by them
  const HE_OPEN = [FRESH(HE), ['until', `${PR}.shut`, 1], ANSWER(2), ['until', `${PR}.stage==='rev'`, 1], ['until', `${PR}.stage==='shown'`, 16], NOT_YET(HE, null, 'the hill of the answer')];
  const HE_TAB = (id, tab) => [['click', 'sk-' + id], ['until', `${PR}.tab==='${tab}'&&${PR}.state==='none'`, 1]];
  // a run to its end; a setting that is judged as it is let go, with this print, and does not pass
  const HE_RUN = [['click', 'am-he-go'], ['until', `${PR}.state==='run'`, 1], ['until', `${PR}.state==='end'`, 10]];
  const HE_FAIL = (id, v, printed, m, what) => [['set', id, v], ['until', `(p=>p.state==='end'&&JSON.stringify(p.v)==='${JSON.stringify(printed)}')(${PR})`, 2], NOT_YET(HE, m, what)];
  // the right pair before anything has run: no verdict; then the hollow of the start is run, and near thoughts follow
  const fast = [...HE_OPEN, ['set', 'am-he-a', -2], ['set', 'am-he-b', -0.5], ['until', `(p=>p.state==='none'&&p.a===-2&&p.b===-0.5)(${PR})`, 1], NOT_YET(HE, 'fast', 'the right pair, and nothing has run'),
    ['set', 'am-he-a', 1], ['set', 'am-he-b', 1], ...HE_RUN, ['until', `JSON.stringify(${PR}.v)==='[-1,6.3]'`, 1], NOT_YET(HE, 'fast', 'the hollow'),
    ['set', 'am-he-a', 2], ...HE_FAIL('am-he-b', 0.5, [-1, 6.3], 'fast', 'the right numbers, and a hollow'), ['set', 'am-he-a', -1], ...HE_FAIL('am-he-b', -1, [1, 6.3], 'fast', 'the right time, and no -2.00'),
    ['set', 'am-he-a', -2], ...HE_FAIL('am-he-b', 0, ['stands'], 'fast', 'what the one gains the other loses'), ...HE_FAIL('am-he-b', -1, [1, 4.4], 'fast', 'only one of them doubled'),
    ...HE_FAIL('am-he-b', -0.25, [1, 8.9], 'fast', 'a quarter: a step too gentle'), ...HE_FAIL('am-he-b', -0.75, [1, 5.1], 'fast', 'a step too steep')];
  const stop = [...HE_OPEN, ...HE_TAB('am-he-r', 'bring'), ['set', 'am-he-d', 1], ['set', 'am-he-w', 3], ['until', `(p=>p.state==='none'&&p.d===1&&p.w===3)(${PR})`, 1], NOT_YET(HE, 'stop', 'the right place, and nothing has run'),
    ['set', 'am-he-d', 1.5], ['set', 'am-he-w', 1], ...HE_RUN, ['until', `${PR}.v===1.79`, 1], NOT_YET(HE, 'stop', 'the opening places'),
    ...HE_FAIL('am-he-w', 3, 0.99, 'stop', 'half a swing, and not half the way'), ...HE_FAIL('am-he-d', 2, 1.99, 'stop', 'all at once'), ...HE_FAIL('am-he-d', 0.9, 0.2, 'stop', 'a step too short'),
    ['set', 'am-he-w', 6], ...HE_FAIL('am-he-d', 1, 1.99, 'stop', 'half the way, a whole swing'), ...HE_FAIL('am-he-w', 1.6, 1.33, 'stop', 'half the way, a quarter of a swing'), ...HE_FAIL('am-he-w', 2.8, 0.22, 'stop', 'a step too soon'), ...HE_FAIL('am-he-w', 3.2, 0.2, 'stop', 'a step too late')];
  const calm = [...HE_OPEN, ...HE_TAB('am-he-c', 'calm'), ['set', 'am-he-s', 1], ['set', 'am-he-m', 1.4], ['until', `(p=>p.state==='none'&&p.s===1&&p.m===1.4)(${PR})`, 1], NOT_YET(HE, 'catch', 'the right place, and nothing has run'),
    ['set', 'am-he-s', 0.4], ['set', 'am-he-m', 0.4], ...HE_RUN, ['until', `${PR}.v===0.91`, 1], NOT_YET(HE, 'catch', 'the opening places'),
    ['set', 'am-he-s', 0.6], ...HE_FAIL('am-he-m', 0.6, 0.81, 'catch', 'the trolley over the load, which runs'), ['set', 'am-he-s', 0.8], ...HE_FAIL('am-he-m', 1.4, 0.23, 'catch', 'the moment, and a step too short'), ...HE_FAIL('am-he-s', 1.2, 0.23, 'catch', 'the moment, and a step too long'), ...HE_FAIL('am-he-s', 2, 1, 'catch', 'the whole width'),
    ...HE_FAIL('am-he-s', -1, 1.99, 'catch', 'against the load'), ['set', 'am-he-m', 3], ...HE_FAIL('am-he-s', 1, 1.4, 'catch', 'half a swing, as in the mission before'), ...HE_FAIL('am-he-m', 1.2, 0.32, 'catch', 'the step ends at the end of the swing'), ...HE_FAIL('am-he-m', 1.8, 0.31, 'catch', 'the step begins at the end of the swing')];
  return [
    { sim: HE, missions: [
      // 1 fast: a hill, one curvature -2.00, one round in 6.3 s: 2 of 289 places; with the one at -2.00 one of 17
      { steps: [...fast, ['set', 'am-he-b', -0.5], NOW(HE, 'fast')], band: { slider: 'am-he-b', values: [-0.5, -0.5] } },
      // 2 stop: at most 0.10 m left: 1.0 m and 3.0 s, one of 651 places; one of 31 waits
      { steps: [...stop, ['set', 'am-he-w', 3], NOW(HE, 'stop')], band: { slider: 'am-he-w', values: [3, 3] } },
      // 3 catch: at most 0.15 m left: 1.0 m at 1.4 and 1.6 s, -1.0 m at 4.4 and 4.6 s, four of 609 places; two of 29 moments
      { steps: [...calm, ['set', 'am-he-m', 1.4], NOW(HE, 'catch')], band: { slider: 'am-he-m', values: [1.4, 1.6] } }] },
  ];
  })(),
  { sim: PS_KEY, missions: [
    // 1 thread: from 90 degrees, 40 times at least: 4 of the 15 momenta (4, 5: 60, 63 times; -4, -5: 52, 55). Open: 45 at rest (1.2), 180 at rest and 0 with 7 (63, 58: threads, but not from 90), 90 with 0, 3, 6, 7 (3, 9, 17, 14), -90 with -3 (9)
    { steps: [...PS_THREAD, ['set', 'am-ps-q', 90], ['set', 'am-ps-p', 4], PS_WON('thread')], band: { slider: 'am-ps-p', values: [4, 5] } },
    // 2 quarter (a tenth is left): 0.19 and 0.20: 2 of 31 places (10, 9 %). Open: 0.05 (55), 0.10 (30), 0.12 (24), 0.15 (17), 0.18 (12), 0.21 (8), 0 (100), 0.30 (3)
    { steps: [...PS_QUARTER, ['set', 'am-ps-g', 0.2], PS_WON('quarter')], band: { slider: 'am-ps-g', values: [0.19, 0.2] } },
    // 3 spot: 0.25 1/m with 8.0 to 10.0 mm: 5 of 209 places. Open: 2.0 without a lens (2.83), 1.0 with 0.25 (4.00), 10.0 with 0, 0.20, 0.30, 0.50 (10.01, 2.04, 2.04, 10.01), 5.0 and 7.5 with 0.25 (0.80, 0.53)
    { steps: [...PS_SPOT, ['set', 'am-ps-x', 9], PS_WON('spot')], band: { slider: 'am-ps-x', values: [8, 10] } }] },
  // ── chapter G, lesson 3 · there and back (from here to the last })(), into the common file) ──
  ...(() => {
  const PB = 'am-hamilton.am-poisson-brackets';
  // no slider before the answer; after it the four turns of 20° and 20° play, and ״to the end״ is pressed in them
  const OPEN_PB = [FRESH(PB), ['until', `${PR}.shut&&document.getElementById('inp-am-pb-x').offsetParent===null`, 1], ANSWER(4),
    ['until', `${PR}.stage==='rev'&&${PR}.going>0`, 4], ['click', 'am-pb-go'], ['until', `${PR}.stage==='shown'&&${PR}.state==='end'&&${PR}.deg===6.9`, 2], NOT_YET(PB, null, 'the reveal')];
  // two angles in ״ball״ and the end picture by itself: what is left, in degrees as printed, and to which side
  const TURN_PB = (x, y, deg, side) => [['set', 'am-pb-x', x], ['set', 'am-pb-y', y], ['until', `${PR}.x===${x}&&${PR}.y===${y}&&${PR}.state==='end'&&${PR}.deg===${deg}&&${PR}.side==='${side}'`, 4]];
  // ״map״ opens with an end picture, the spring and a shift, 0.15 s: it is nobody's run and counts for nothing. Then the first run, by its button, and ״to the end״
  const RUN_PB = [['click', 'sk-am-pb-t-map'], ['until', `${PR}.tab==='map'&&${PR}.state==='open'&&${PR}.cm===4.6&&${PR}.p===0.125`, 2], NOT_YET(PB, null, 'the picture that the map opens with'), ['click', 'am-pb-on'], ['until', `${PR}.going>0`, 2], ['click', 'am-pb-on'], ['until', `${PR}.state==='end'&&${PR}.cm===4.6&&${PR}.p===0.125`, 3]];
  // a landscape or a thing to do, by its button; the gap in cm and in kg·m/s as printed
  const PICK_PB = (id, cm, p) => [['click', `am-pb-${id}`], ['until', `(${PR}.L==='${id}'||${PR}.A==='${id}')&&${PR}.state==='end'&&${PR}.cm===${cm}&&${PR}.p===${p}`, 4]];
  const WAIT_PB = (t, cm, p) => [['set', 'am-pb-t', t], ['until', `${PR}.t===${t}&&${PR}.state==='end'&&${PR}.cm===${cm}&&${PR}.p===${p}`, 4]];
  // the last step of a mission: the band varies its slider, so it waits for the mission alone
  const LAST_PB = (id, slider, v) => [['set', slider, v], ['until', DONE(PB, id), 5]];
  return [
    { sim: PB, missions: [
      // 1 ten: 10° (9.5 to 10.5) against the clock, equal sizes: 24 and −24 or −24 and 24, 2 of 961 places. Open: 12 and −12 (2.5), 48 and −48 (38.1), 20 and −20 (6.9), 28 and −28 (13.4), 48 and −12 (9.7, not equal), 24 and 24 (9.9, with the clock)
      { steps: [...OPEN_PB, ...TURN_PB(12, -12, 2.5, 'against'), NOT_YET(PB, null, '12 and -12'), ...TURN_PB(48, -12, 9.7, 'against'), NOT_YET(PB, null, 'two different sizes'), ...TURN_PB(48, -48, 38.1, 'against'), NOT_YET(PB, null, 'four times as much'), ...TURN_PB(28, -28, 13.4, 'against'), NOT_YET(PB, null, '28 and -28'), ...TURN_PB(20, -20, 6.9, 'against'), NOT_YET(PB, null, '20 and -20'),
          ...TURN_PB(24, 24, 9.9, 'with'), NOT_YET(PB, null, 'with the clock'), ...LAST_PB('ten', 'am-pb-y', -24)],
        band: { slider: 'am-pb-y', values: [-24, -24] } },
      // 2 less: 12° about x, 10° (9.5 to 10.5) left, to either side: 48, 52, −48 or −52 about y, 4 of 31 places. Open: 24 (5.0), 36 (7.4), 44 (9.0), 56 (11.3), 48 about x and 12 about y (9.7, but not the 12 that was asked)
      { steps: [...OPEN_PB, ...TURN_PB(12, 24, 5, 'with'), NOT_YET(PB, null, '24, as before'), ...TURN_PB(12, 36, 7.4, 'with'), NOT_YET(PB, null, 'the same sum'), ...TURN_PB(12, 44, 9, 'with'), NOT_YET(PB, null, '44'), ...TURN_PB(12, 56, 11.3, 'with'), NOT_YET(PB, null, '56'), ...TURN_PB(48, 12, 9.7, 'with'), NOT_YET(PB, null, 'the two exchanged'), ...TURN_PB(12, 12, 2.5, 'with'), ...LAST_PB('less', 'am-pb-y', 48)],
        band: { slider: 'am-pb-y', values: [48, 52] } },
      // 3 same: a free body and a fall, each with a shift: 2 of 6 pairs, at every wait but 0. Open: the spring with a shift (4.6 cm, 0.125) and with a push (5.0 cm, 0.116), a push of a free body and in the fall (7.5 cm), one pair alone, the second pair with no wait at all
      { steps: [...OPEN_PB, ...RUN_PB, NOT_YET(PB, null, 'the spring with a shift'), ...PICK_PB('push', 5, 0.116), ...PICK_PB('free', 7.5, 0), ...PICK_PB('fall', 7.5, 0), NOT_YET(PB, null, 'three pushes'), ...PICK_PB('free', 7.5, 0), ...PICK_PB('shift', 0, 0), NOT_YET(PB, null, 'one pair alone'),
          ...WAIT_PB(0, 0, 0), ...PICK_PB('fall', 0, 0), ['wait', 0.8], NOT_YET(PB, null, 'the second pair with no wait'), ...LAST_PB('same', 'am-pb-t', 0.15)],
        band: { slider: 'am-pb-t', values: [0.01, 0.2] } }] },
  ];
  })(),
  // ── chapter G, lesson 4 · a page that is stretched, a string that is drawn through a ring (from here to the last })(), into the common file) ──
  ...(() => {
  const CT = 'am-hamilton.am-canonical-transformations';
  // no control before the answer; the pull that answers (0.5 m in 15 s) is taken to its end by a tap on the picture and leaves 16.8 degrees
  const CT_OPEN = [FRESH(CT), ['until', `${PR}.shut&&${PR}.deg===undefined&&${PR}.worst===undefined&&document.getElementById('inp-am-ct-r').offsetParent===null`, 1], ANSWER(1),
    ['until', `${PR}.going>0`, 2], NOT_YET(CT, null, 'the pull that answers'), ['click', '#sim-canvas'], ['until', `${PR}.stage==='shown'&&${PR}.state==='end'&&${PR}.deg==='16.8'`, 2], NOT_YET(CT, null, '0.5 m in 15 s, which the learner has not chosen')];
  // the first pull of the learner's own, by its button, and by a tap on the picture to its end
  const CT_RUN = (deg, worst) => [['click', 'am-ct-go'], ['until', `${PR}.going>0.25`, 3], ['click', '#sim-canvas'], ['until', `${PR}.state==='end'&&${PR}.deg==='${deg}'&&${PR}.worst==='${worst}'`, 2]];
  // a slider of ״החוט״ comes to rest: the degrees of the shown pendulum, and by how much E/ω of the 24 has changed at most
  const CT_AT = (z, v, deg, worst, what) => [['set', `am-ct-${z}`, v], ['until', `${PR}.${z}===${v}&&${PR}.state==='end'&&${PR}.deg==='${deg}'&&${PR}.worst==='${worst}'`, 3], NOT_YET(CT, null, what)];
  // ״הדף״: a stretch is a step of a sixth of a doubling, −6 to 6; half width, half height and the bracket as printed
  const CT_PAGE = (z, v, w, h, B, what) => [['set', `am-ct-${z}`, v], ['until', `${PR}.${z}===${v}&&${PR}.state==='end'&&${PR}.w==='${w}'&&${PR}.h==='${h}'&&${PR}.B==='${B}'`, 3], NOT_YET(CT, null, what)];
  return [
    { sim: CT, missions: [
      // 1 round: ×1.59 across and ×0.63 up, 1 of 169 places. Open: the four other circles (brackets 1.59, 1.26, 0.79, 0.63), the text's own example (×2.00, ×0.50: 1.00, no circle), and the neighbours on both sliders
      { steps: [...CT_OPEN, ['click', 'sk-am-ct-p'], ['until', `${PR}.tab==='page'&&${PR}.B==='1.00'`, 1], NOT_YET(CT, null, 'the page as it opens'), ...CT_PAGE('a', 6, '0.20', '0.25', '2.00', 'across alone, to the end'), ...CT_PAGE('b', -2, '0.20', '0.20', '1.59', 'a circle, by the ratio alone'),
          ...CT_PAGE('b', -6, '0.20', '0.13', '1.00', 'allowed, and no circle'), ...CT_PAGE('a', 3, '0.14', '0.13', '0.71', 'neither'), ...CT_PAGE('b', -5, '0.14', '0.14', '0.79', 'a circle: what the one gains the other loses'), ...CT_PAGE('b', -3, '0.14', '0.18', '1.00', 'allowed, one step too little'),
          ...CT_PAGE('a', 5, '0.18', '0.18', '1.26', 'a circle, of the mean of the two'), ...CT_PAGE('b', -5, '0.18', '0.14', '1.00', 'allowed, one step too much'), ...CT_PAGE('a', 4, '0.16', '0.14', '0.89', 'the right width, too low'), ...CT_PAGE('b', -3, '0.16', '0.18', '1.12', 'the right width, too high'), ['set', 'am-ct-b', -4], CT_NOW(CT, 'round')],
        band: { slider: 'am-ct-b', values: [-4] } },
      // 2 slow: 2.0 s, the shortest that keeps the 24 to 4 % at 0.5 m (2.3 %), 1 of 31 places. Open: the opening (1.0 s: 19.8), at once (182.8, though the area inside stays), 1.5 s (8.5), every longer time (2.5 s: 3.7; 3.0 s: 0.5; 15 s: 0.2), and 2.0 s at another length
      { steps: [...CT_OPEN, ['until', `${PR}.r===0.5&&${PR}.t===1`, 1], ...CT_RUN('18.3', '19.8'), NOT_YET(CT, null, '1.0 s, as it opens'), ...CT_AT('t', 0, '10.0', '182.8', 'at once'), ...CT_AT('t', 15, '16.8', '0.2', 'the longest'), ...CT_AT('t', 3, '16.8', '0.5', '3.0 s: kept, but not the shortest'),
          ...CT_AT('t', 2.5, '17.1', '3.7', '2.5 s: kept, but not the shortest'), ...CT_AT('t', 1.5, '17.3', '8.5', 'one step too quick'), ['set', 'am-ct-r', 0.6], ...CT_AT('t', 2, '14.8', '2.9', 'the time, at another length'), ['set', 'am-ct-t', 1.5], ['set', 'am-ct-r', 0.5], ['until', `${PR}.r===0.5&&${PR}.state==='end'&&${PR}.worst==='8.5'`, 3], ['set', 'am-ct-t', 2], CT_NOW(CT, 'slow')],
        band: { slider: 'am-ct-t', values: [2] } },
      // 3 half: 2.5 m in 10 s (5.0 degrees), 1 of 25 lengths. Open: 0.5 m (16.9), twice as long (5.9), 1.6 m (the momentum kept: 7.0), the neighbours (5.2, 4.9), the end (4.7), and two places where the shown pendulum has 5.0 in another time: twice as long in 1.0 s, 2.5 m in 2.0 s
      { steps: [...CT_OPEN, ...CT_RUN('18.3', '19.8'), ...CT_AT('r', 2, '5.0', '66.0', 'twice as long, in 1.0 s: 5.0 for this one alone'), ...CT_AT('t', 10, '5.9', '0.3', 'twice as long'), ...CT_AT('r', 0.5, '16.9', '0.3', 'shorter'), ...CT_AT('r', 1.6, '7.0', '0.3', '1.6 m'),
          ...CT_AT('r', 2.4, '5.2', '0.7', 'a step too short'), ...CT_AT('r', 2.7, '4.7', '0.4', 'the longest'), ...CT_AT('r', 2.6, '4.9', '0.6', 'a step too long'), ['set', 'am-ct-t', 2], ...CT_AT('r', 2.5, '5.0', '5.6', '2.5 m, in 2.0 s'), ['set', 'am-ct-r', 2.6], ['set', 'am-ct-t', 10], ['until', `${PR}.state==='end'&&${PR}.deg==='4.9'`, 3], ['set', 'am-ct-r', 2.5], CT_NOW(CT, 'half')],
        band: { slider: 'am-ct-r', values: [2.5] } }] },
  ];
  })(),
  // ── chapter G, lesson 5 · particles that fall through an opening (from here to the last })(), into the course's file) ──
  ...(() => {
  const HJ = 'am-hamilton.am-hamilton-jacobi';
  // the answer; what plays (the stream closing in as the particles grow heavier) finishes nothing, and neither does its end
  const HJ_OPEN = [FRESH(HJ), ['until', `${PR}.shut`, 1], ANSWER(2), ['until', `${PR}.stage==='rev'`, 3], ['until', `${PR}.stage==='shown'`, 12], NOT_YET(HJ, null, 'the end of the reveal')];
  // an opening that fails: at rest, with this stain, and nothing (or only not `id`) is finished
  const HJ_AT = (mass, a, stain, id) => [['set', 'am-hj-a', a], ['until', `(p=>!p.due&&p.mass===${mass}&&p.open===${a}&&p.stain===${stain})(${PR})`, 2], NOT_YET(HJ, id || null, `${a} mm, mass x${mass}`)];
  const HJ_MASS = m => [['click', 'sk-am-hj-m' + m], ['until', `${PR}.mass===${m}`, 1]];
  const HJ_GLASS = (d, k) => [['set', 'am-hj-d', d], ['until', `(p=>!p.due&&p.down===${d}&&p.closer===${k})(${PR})`, 2], NOT_YET(HJ, null, `${d} mm under the opening`)];
  return [
    { sim: HJ, missions: [
      // 1 slit: electrons, 1 of 19 places (8.2 mm). Open: 2 (27.3), 5 (11.2), 7 (8.6), 9 (8.4), 12, whose hill is the slimmest to the eye (10.5), 20 (14.9); and 8 with the wrong particles (5.9)
      { steps: [...HJ_OPEN, ...HJ_MASS(8), ...HJ_AT(8, 8, 5.9), ...HJ_AT(8, 5, 3.8), ...HJ_MASS(1), ...HJ_AT(1, 5, 11.2), ...HJ_AT(1, 2, 27.3), ...HJ_AT(1, 20, 14.9), ...HJ_AT(1, 12, 10.5), ...HJ_AT(1, 9, 8.4), ...HJ_AT(1, 7, 8.6), ['set', 'am-hj-a', 8], NOW(HJ, 'slit')],
        band: { slider: 'am-hj-a', values: [8, 8] } },
      // 2 heavy: whose best opening is half that of the electrons? Four times as heavy at 4 mm (4.1 mm), 1 of 76 places. First the electrons' own, 8 mm. Open: half of it with electrons (13.8),
      //   with twice the mass (7.1) and its own best, 6 (5.8), with eight times (3.7) and its own best, 3 (2.9, the narrowest of all); four times at 8 (6.2), 2 (6.9), 6, the slimmest hill (5.3), 5 and 3 (4.8 each)
      { steps: [...HJ_OPEN, ...HJ_MASS(1), ...HJ_AT(1, 4, 13.8), ['set', 'am-hj-a', 8], NOW(HJ, 'slit'),
        ...HJ_MASS(2), ...HJ_AT(2, 4, 7.1, 'heavy'), ...HJ_AT(2, 6, 5.8, 'heavy'), ...HJ_MASS(8), ...HJ_AT(8, 4, 3.7, 'heavy'), ...HJ_AT(8, 3, 2.9, 'heavy'),
        ...HJ_MASS(4), ...HJ_AT(4, 8, 6.2, 'heavy'), ...HJ_AT(4, 2, 6.9, 'heavy'), ...HJ_AT(4, 6, 5.3, 'heavy'), ...HJ_AT(4, 5, 4.8, 'heavy'), ...HJ_AT(4, 3, 4.8, 'heavy'), ['set', 'am-hj-a', 4], NOW(HJ, 'heavy')],
        band: { slider: 'am-hj-a', values: [4, 4] } },
      // 3 dense: 36, 38 and 40 mm, 3 of 30 places. Open: 12, twice the energy (1.4), 24, half of the time (1.7), 30, half way (1.8), 34, half of the crests (1.9), 44, three quarters of the way (2.1)
      { steps: [...HJ_OPEN, ['click', 'sk-am-hj-t-wave'], ['until', `${PR}.tab==='wave'`, 1], NOT_YET(HJ, 'dense', 'the other tab'), ...HJ_GLASS(12, 1.4), ...HJ_GLASS(24, 1.7), ...HJ_GLASS(30, 1.8), ...HJ_GLASS(34, 1.9), ...HJ_GLASS(44, 2.1), ...HJ_GLASS(58, 2.4), ['set', 'am-hj-d', 38], NOW(HJ, 'dense')],
        band: { slider: 'am-hj-d', values: [36, 40] } }] },
  ];
  })(),
];
