// Mission recipes (tests/check_missions.js): the Academy -- special relativity
// (the course `special-relativity`; a file a course, acad-<course id>.js). The
// form, and what FRESH and NOT_YET are for: the head of acad-math-methods.js. A
// lesson's own constants stand inside its block and end with its two letters.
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
const MT_KEY = 'sr-postulates.sr-michelson-morley';
const MT_P = "document.getElementById('sim-canvas')._probe()";
const MT_CHECK = what => ['eval', `new Promise((ok, no) => setTimeout(() => { const g = Object.keys((state.missions || {})['${MT_KEY}'] || {});
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250))`];
const MT_WON = id => ['until', `!!((state.missions||{})['${MT_KEY}']||{})['${id}']`, 10];
const MT_OPEN = (seen, what) => [['until', `(p=>!p.due&&!p.drag&&p.state==='end'&&${seen})(${MT_P})`, 8], MT_CHECK(what)];
const MT_ANSWER = [MT_CHECK('at the opening state'), ['until', `(p=>p.shut&&p.stage==='ask'&&p.tab==='a')(${MT_P})`, 2], ['click', '.sk-predict .sk-opt:nth-of-type(1)'], ['until', `${MT_P}.stage==='rev'||${MT_P}.stage==='free'`, 3],
  ['eval', `(()=>{if(${MT_P}.stage==='rev')document.getElementById('btn-sr-mm-go').click();})()`], ['until', `(p=>p.stage==='free'&&p.held&&p.tab==='a')(${MT_P})`, 9], MT_CHECK('the reveal')];
const MT_RUN = id => [['click', id], ['until', `(p=>p.run||p.state==='end')(${MT_P})`, 3], ['eval', `(()=>{if(${MT_P}.run)document.getElementById('btn-${id}').click();})()`], ['until', `(p=>p.state==='end')(${MT_P})`, 9]];
const MT_AT = (d, late, what) => [['set', 'sr-mm-d', d], ...MT_OPEN(`p.hid&&p.d===${d}&&p.late===${late}`, what)];
const MT_PULL = d => ['drag', `(W,H,p)=>{const x=p.grip[0]-p.hub[0],y=p.hub[1]-p.grip[1],r=Math.hypot(x,y),a=Math.atan2(y,x),e=${d}*Math.PI/180-a,s=Math.atan2(Math.sin(e),Math.cos(e));return [0,1,2,3,4,5].map(i=>[p.hub[0]+r*Math.cos(a+s*i/5),p.hub[1]-r*Math.sin(a+s*i/5)]);}`];
const MT_TABLE = [...MT_ANSWER, ['click', 'sk-sr-mm-tb'], ['until', `${MT_P}.tab==='b'`, 3]];
const MT_ARM = (L, f, what) => [['set', 'sr-mm-l', L], ...MT_OPEN(`p.L===${L}&&p.fr===${f}`, what)];
const MT_WIND = (v, f, what) => [['set', 'sr-mm-v', v], ...MT_OPEN(`p.v===${v}&&p.fr===${f}`, what)];
const MT_FLOW = [...MT_ANSWER, ['set', 'sr-mm-d', 5], ['set', 'sr-mm-d', 0], ...MT_RUN('sr-mm-go'), ...MT_OPEN('!p.hid&&p.d===0&&p.late===25&&p.la===125&&p.lb===100', 'along a stream that is seen'), ['set', 'sr-mm-d', 180], ...MT_OPEN('!p.hid&&p.d===180&&p.late===25', 'against a stream that is seen'), ['click', 'sr-mm-hid'], ['until', `(p=>p.hid&&p.state==='none'&&p.d===0)(${MT_P})`, 5], MT_CHECK('the stream has just been hidden'),
  ['set', 'sr-mm-d', 65], ['until', `(p=>!p.due&&p.state==='none'&&p.d===65)(${MT_P})`, 5], MT_CHECK('no race yet'), ['set', 'sr-mm-d', 0], ...MT_RUN('sr-mm-go'), ...MT_OPEN('p.hid&&p.d===0&&p.late===-16', 'as the stream ran before'),
  ...MT_AT(90, 16, 'at 90'), ...MT_AT(155, -25, 'he is back first'), ...MT_AT(335, -25, 'he is back first, the other end'), ...MT_AT(20, 0, 'together'), ...MT_AT(110, 0, 'together, the other way'), ...MT_AT(50, 21, '21 s'), ...MT_AT(55, 23, '23 s'), ...MT_AT(75, 23, '23 s, from the other side'), ...MT_AT(255, 23, '23 s, half a round on')];
const MT_WHOLE = [...MT_TABLE, ['set', 'sr-mm-l', 27], ['until', `(p=>!p.due&&p.state==='none'&&p.L===27)(${MT_P})`, 5], MT_CHECK('the table was not turned yet'), ['set', 'sr-mm-l', 11], ...MT_RUN('sr-mm-turn'), ...MT_OPEN('p.L===11&&p.v===30&&p.fr===0.4', 'as in 1887'),
  ...MT_ARM(1, 0.04, 'the shortest'), ...MT_ARM(17, 0.62, 'as the square of the arm'), ...MT_ARM(22, 0.8, 'twice as long'), ...MT_ARM(25, 0.91, '25 m'), ...MT_ARM(30, 1.09, '30 m'), ...MT_WIND(25, 0.76, 'less wind'), ...MT_ARM(40, 1.01, 'a whole fringe, but by another wind'), ...MT_WIND(30, 1.45, 'the longest')];
const MT_LIMIT = [...MT_TABLE, ...MT_RUN('sr-mm-turn'), ...MT_OPEN('p.L===11&&p.v===30&&p.fr===0.4', 'as in 1887'), ...MT_WIND(15, 0.1, 'half'), ...MT_WIND(8, 0.03, '8 km/s'), ...MT_WIND(2, 0, 'a twentieth'), ...MT_WIND(1, 0, 'a twentieth, below'), ...MT_WIND(0, 0, 'no wind'), ...MT_WIND(5, 0.01, '5 km/s'), ...MT_ARM(20, 0.02, '0.02, but with another arm'), ...MT_WIND(12, 0.12, '12 km/s'), ...MT_ARM(11, 0.06, '11 m again')];
const MT_FLOW_ALL = [...MT_FLOW, MT_PULL(65), ['until', `(p=>!p.due&&!p.drag&&p.state==='end')(${MT_P})`, 8], MT_WON('flow')];
const LC_KEY = 'sr-time-length.sr-length-contraction';
const LC_P = "document.getElementById('sim-canvas')._probe()";
const LC_CHECK = (what, but = []) => ['eval', `new Promise((ok, no) => setTimeout(() => { const g = Object.keys((state.missions || {})['${LC_KEY}'] || {}).filter(id => !${JSON.stringify(but)}.includes(id));
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250))`];
const LC_WON = id => ['until', `!!((state.missions||{})['${LC_KEY}']||{})['${id}']`, 10];
const LC_ANSWER = [LC_CHECK('at the opening state'), ['until', `(p=>p.shut&&p.stage==='ask')(${LC_P})`, 2], ['click', '.sk-predict .sk-opt:nth-of-type(1)'], ['until', `${LC_P}.stage==='rev'||${LC_P}.stage==='free'`, 3],
  ['eval', `(()=>{if(${LC_P}.stage==='rev')document.getElementById('btn-sr-lc-go').click();})()`], ['until', `(p=>p.stage==='free'&&!p.run&&!p.busy&&p.side==='p'&&p.state==='none'&&p.D===18)(${LC_P})`, 9], LC_CHECK('the reveal')];
const LC_PULL = D => ['drag', `(W,H,p)=>[0,1,2,3,4,5].map(i=>[p.grip[0]+(${D}-p.D)*p.m*i/5,p.grip[1]])`];
const LC_PUT = (D, what, but) => [LC_PULL(D), ['until', `(p=>!p.due&&!p.drag&&!p.run&&p.state==='none'&&p.D===${D})(${LC_P})`, 5], LC_CHECK(what + ', no pass yet', but)];
const LC_END = [['eval', `(()=>{if(${LC_P}.run)document.getElementById('btn-sr-lc-go').click();})()`], ['until', `(p=>!p.run&&!p.busy&&!p.due&&p.state==='end')(${LC_P})`, 12]];
const LC_PASS = [['click', 'sr-lc-go'], ['until', `(p=>p.run||p.state==='end')(${LC_P})`, 3], ...LC_END];
const LC_SIDE = s => [['click', 'sr-lc-t'], ['until', `(p=>p.side==='${s}'&&!p.busy)(${LC_P})`, 5]];
const LC_OPEN = (D, P, T, what, but) => [['until', `(p=>p.state==='end'&&p.D===${D}&&p.P===${P}&&p.T===${T})(${LC_P})`, 5], LC_CHECK(what, but)];
const LC_TRY = (D, P, T, what, but) => [...LC_PUT(D, what, but), ...LC_PASS, ...LC_OPEN(D, P, T, what, but)];
const LC_LENGTH = [...LC_ANSWER, ...LC_PASS, ...LC_OPEN(18, 120, 80, 'the rod\'s own length'), ...LC_TRY(22.5, 145, 100, 'the rod\'s numbers agree, by the platform'), ...LC_TRY(11.7, 85, 52, 'shorter twice'), ...LC_TRY(12.6, 90, 56, '10 ns too early'), ...LC_TRY(16.2, 110, 72, '10 ns too late'),
  ...LC_SIDE('t'), ...LC_END, ...LC_OPEN(16.2, 110, 72, '10 ns too late, the same by the rod'), ...LC_TRY(14.4, 100, 64, 'the right place, by the rod'), ...LC_PUT(17.1, 'back'), ...LC_PUT(14.4, 'the right place, empty cards'), ...LC_SIDE('p'), LC_CHECK('the right place by the platform, empty cards'), ...LC_PUT(17.1, 'away again')];
const LC_ONE = [...LC_ANSWER, ...LC_PASS, ...LC_OPEN(18, 120, 80, 'two clocks'), ...LC_TRY(32.4, 200, 144, 'out of the way, to the right'), ...LC_TRY(1.8, 30, 8, 'two posts, 1.8 m apart'), ...LC_TRY(14.4, 100, 64, 'the length, by two clocks', ['length']),
  ...LC_SIDE('t'), ...LC_END, ...LC_TRY(0, 20, 0, 'one clock, by the rod', ['length']), ...LC_PUT(9, 'back', ['length']), ...LC_SIDE('p'), LC_CHECK('empty cards, by the platform', ['length'])];
const LC_TRAIN = [...LC_ANSWER, ...LC_SIDE('t'), LC_CHECK('by the rod, no pass yet'), ...LC_PASS, ...LC_OPEN(18, 120, 80, 'its own length, on the platform\'s tape'), ...LC_TRY(14.4, 100, 64, 'the platform\'s numbers agree'), ...LC_TRY(11.7, 85, 52, 'shorter twice'), ...LC_TRY(20.7, 135, 92, '8 ns too early'), ...LC_TRY(24.3, 155, 108, '8 ns too late'), ...LC_TRY(0, 20, 0, 'one place'),
  ...LC_PUT(18, 'back'), ...LC_SIDE('p'), LC_CHECK('empty cards, by the platform')];
const LC_LAST = but => [['until', `(p=>!p.due&&!p.drag&&!p.run&&p.state==='none')(${LC_P})`, 5], LC_CHECK('the right place, no pass yet', but), ...LC_PASS];

module.exports = [
  // ── chapter A, lesson 1 · a boat beside a wave, and two balls (from here to the last })(), into the common file) ──
  ...(() => {
  const CL = 'sr-postulates.sr-chasing-light';
  // what must be printed: Galileo's subtraction, reckoned here once more and not taken from the simulation. H: the heavy ball by the platform, m/s
  const H = 7.5, sub = (...u) => v => u.map(x => +(x - v).toFixed(1) + 0), WAVE = v => [...sub(4, 0)(v), Math.round(6 * Math.abs(4 - v))], BALLS = sub(H, H / 3, 0, 4 * H / 3);
  // the answer: the boat gets as quick as the wave; nothing is finished by it
  const CL_OPEN = [FRESH(CL), ['until', `${PR}.shut`, 1], ANSWER(3), ['until', `${PR}.stage==='rev'`, 1], ['until', `${PR}.stage==='shown'`, 16], NOT_YET(CL, null, 'the boat of the answer')];
  const CL_TAB = (id, tab) => [['click', 'sk-' + id], ['until', `${PR}.tab==='${tab}'&&${PR}.state==='none'`, 1]];
  const printed = (v, n) => `(p=>p.state==='end'&&p.v===${v}&&JSON.stringify(p.n)==='${JSON.stringify(n)}')(${PR})`;
  // the right speed before anything has run: no verdict; then the boat at rest is run to its end
  const CL_FIRST = (right, m, n) => [['set', 'sr-cl-v', right], ['until', `(p=>p.state==='none'&&p.v===${right})(${PR})`, 1], NOT_YET(CL, m, 'the right speed, and nothing has run'),
    ['set', 'sr-cl-v', 0], ['click', 'sr-cl-go'], ['until', `${PR}.state==='run'`, 1], ['until', printed(0, n(0)), 10], NOT_YET(CL, m, 'the boat at rest')];
  // a speed that is judged as it is let go, with these prints, and does not pass
  const CL_FAIL = (v, n, m, what) => [['set', 'sr-cl-v', v], ['until', printed(v, n(v)), 2], NOT_YET(CL, m, what)];
  const often = [...CL_OPEN, ...CL_FIRST(12, 'often', WAVE), ...CL_FAIL(8, WAVE, 'often', 'twice the speed of the wave'), ...CL_FAIL(4, WAVE, 'often', 'beside the wave'), ...CL_FAIL(-4, WAVE, 'often', 'twice the crests, but against the waves'),
    ...CL_FAIL(6, WAVE, 'often', 'half again as quick as the wave'), ...CL_FAIL(11, WAVE, 'often', 'a little too slow'), ...CL_FAIL(13, WAVE, 'often', 'a little too quick')];
  const between = [...CL_OPEN, ...CL_FIRST(2, 'between', WAVE), ...CL_FAIL(4, WAVE, 'between', 'beside the wave'), ...CL_FAIL(6, WAVE, 'between', 'both go back'), ...CL_FAIL(-2, WAVE, 'between', 'against the waves'),
    ...CL_FAIL(1, WAVE, 'between', 'a little too slow'), ...CL_FAIL(3, WAVE, 'between', 'a little too quick')];
  const turn = [...CL_OPEN, ...CL_TAB('sr-cl-b', 'balls'), ...CL_FIRST(2 * H / 3, 'turn', BALLS),
    // the slider is one for both tabs: a right speed that was set in the other tab is shown when this one opens, and finishes nothing until it is set or run here
    ...CL_TAB('sr-cl-w', 'wave'), ['set', 'sr-cl-v', 2 * H / 3], ['click', 'sk-sr-cl-b'], ['until', printed(2 * H / 3, BALLS(2 * H / 3)), 2], NOT_YET(CL, 'turn', 'the tab opened with the right speed standing there'),
    ...CL_FAIL(Math.round(H) / 2, BALLS, 'turn', 'half the speed of the heavy one'), ...CL_FAIL(H, BALLS, 'turn', 'beside the heavy one'),
    ...CL_FAIL(2, BALLS, 'turn', 'half way between water and wave'), ...CL_FAIL(12, BALLS, 'turn', 'quicker than both'), ...CL_FAIL(2 * H / 3 - 1, BALLS, 'turn', 'a little too slow'), ...CL_FAIL(2 * H / 3 + 1, BALLS, 'turn', 'a little too quick')];
  return [
    { sim: CL, missions: [
      // 1 often: 45 to 51 crests a minute and the boat quicker than the waves: 11.5, 12.0, 12.5, three of 41 places (5 % of the slider)
      { steps: [...often, ['set', 'sr-cl-v', 12], NOW(CL, 'often')], band: { slider: 'sr-cl-v', values: [11.5, 12.5] } },
      // 2 between: the wave ahead and the cork back, alike to 1.0 m/s: 1.5, 2.0, 2.5
      { steps: [...between, ['set', 'sr-cl-v', 2], NOW(CL, 'between')], band: { slider: 'sr-cl-v', values: [1.5, 2.5] } },
      // 3 turn: each ball turns back, as quick as it came to 1.0 m/s: 4.5, 5.0, 5.5
      { steps: [...turn, ['set', 'sr-cl-v', 2 * H / 3], NOW(CL, 'turn')], band: { slider: 'sr-cl-v', values: [2 * H / 3 - 0.5, 2 * H / 3 + 0.5] } }] },
  ];
  })(),
  { sim: MT_KEY, missions: [
    // 1 flow: 60 to 70 and 240 to 250: 6 of 72 places (25 s). By the slider that is 2.8 % of its travel, too narrow for a band of its own; by the buoy the finger may end 6 px off. Open: 0 (-16), 20 and 110 (0), 50 (21), 55, 75, 255 (23), 90 (16), 155, 335 (-25), and 0 and 180 with the stream seen (25)
    { steps: MT_FLOW_ALL, band: { drag: MT_FLOW.length, r: 6 } },
    // 2 whole: 26 to 29 m at 30 km/s: 4 of 40 places (0.95, 0.98, 1.02, 1.05). Open: 1 (0.04), 11 (0.40), 17 (0.62), 22 (0.80), 25 (0.91), 30 (1.09), 40 (1.45), and 40 m at 25 km/s (1.01)
    { steps: [...MT_WHOLE, ['set', 'sr-mm-l', 27], MT_WON('whole')], band: { slider: 'sr-mm-l', values: [26, 29] } },
    // 3 limit: 6 and 7 km/s at 11 m: 2 of 31 places (0.02). Open: 0, 1, 2 (0.00), 5 (0.01), 8 (0.03), 15 (0.10), 30 (0.40), and 20 m at 5 km/s (0.02)
    { steps: [...MT_LIMIT, ['set', 'sr-mm-v', 6], MT_WON('limit')], band: { slider: 'sr-mm-v', values: [6, 7] } }] },
  // ── chapter A, lesson 3 · setting clocks (from here to the last })(), into the common file) ──
  ...(() => {
  const EP = 'sr-postulates.sr-einstein-postulates';
  // no control before the answer; after it the light goes to Dana and back, and ״to the end״ is pressed in it. Then the lamp stands 60 m from A, and nobody has sent a flash yet
  const OPEN_EP = [FRESH(EP), ['until', `${PR}.shut&&document.getElementById('inp-sr-ep-b').offsetParent===null`, 1], ANSWER(4),
    ['until', `${PR}.stage==='rev'&&${PR}.going>0`, 4], ['click', 'sr-ep-go'], ['until', `${PR}.stage==='shown'&&${PR}.yours===9&&${PR}.yousee===5`, 2], NOT_YET(EP, null, 'the reveal')];
  // the first flash, by its button, and ״to the end״: A shows 5.00 and B 3.40
  const FLASH_EP = [['click', 'sr-ep-go'], ['until', `${PR}.state==='run'&&${PR}.going>0`, 2], ['click', 'sr-ep-go'], ['until', `${PR}.state==='end'&&${PR}.A===5&&${PR}.B===3.4&&${PR}.gap===-1.6`, 3]];
  // the lamp by a finger to a place of the map, metres; the end picture follows it: how much B shows more
  const TO_EP = (x, y) => ['drag', `(W,H,p)=>[p.at,[p.map.x0+${x}*p.map.s,p.map.y0-${y}*p.map.s]]`];
  const LAMP_EP = (x, y, gap) => [TO_EP(x, y), ['until', `${PR}.lamp.join()==='${x},${y}'&&${PR}.state==='end'&&${PR}.gap===${gap}`, 4]];
  const START_EP = (b, field, v) => [['set', 'sr-ep-b', b], ['until', `${PR}.b===${b}&&${PR}.state==='end'&&${PR}.${field}===${v}`, 4]];
  // a clock by its button (1 to 5, from left to right) and its correction: what the eye sees in it
  const FIX_EP = (v, sees) => [['set', 'sr-ep-f', v], ['until', `${PR}.fix===${v}&&${PR}.sees===${sees}`, 4], ['wait', 0.8]];
  const CLOCK_EP = (i, sees) => [['click', `sr-ep-c${i}`], ['until', `${PR}.sel===${i}&&${PR}.fix===0&&${PR}.sees===${sees}`, 2]];
  const SET = [...OPEN_EP, ...FLASH_EP, NOT_YET(EP, null, 'the first flash'), ...LAMP_EP(150, 450, -1.56), NOT_YET(EP, null, 'above A'), ...LAMP_EP(360, 300, -0.6), NOT_YET(EP, null, 'beside the fountain'), ...LAMP_EP(480, 360, 0.2), NOT_YET(EP, null, 'as near the middle as one can'),
    ...LAMP_EP(420, 30, -0.15), NOT_YET(EP, null, 'one column beside the line'), ...LAMP_EP(390, 30, -0.3), ...START_EP(0.25, 'gap', -0.05), NOT_YET(EP, 'set', 'set, but B did not start at 0'), ...START_EP(0, 'gap', -0.3), TO_EP(450, 450)];
  return [
    { sim: EP, missions: [
      // 1 set: both start at 0, the lamp equally far from both: x = 450 m, 14 of 538 free places. Open: the opening (B 1.60 behind), above A (1.56), beside the fountain (0.60), the free place nearest to the middle (0.20 ahead), one column beside the line at its far end (0.15 behind), and B from 0.25 with the lamp at 390, 30 (0.05 behind, but not both from 0)
      { steps: [...SET, ['until', DONE(EP, 'set'), 5]],
        band: { drag: SET.length - 1, r: 6 } },
      // 2 double: by the two clocks light needs 1.00 µs (0.85 to 1.15) from A to B: with the lamp on the middle line B starts at −1.00, 1 of 17 places. Open: 0 (2.00), 1.00 (3.00), −2.00 (0.00), −0.75 (1.25), −1.25 (0.75), and B 1.00 behind before any light has gone from A to B
      { steps: [...OPEN_EP, ...FLASH_EP, ...LAMP_EP(450, 450, 0), ...START_EP(-1, 'gap', -1), NOT_YET(EP, 'double', 'no light has gone from A to B yet'), ...START_EP(0, 'gap', 0), ['click', 'sr-ep-two'], ['until', `${PR}.going>0`, 2], ['click', 'sr-ep-two'], ['until', `${PR}.state==='end'&&${PR}.there===2`, 3], NOT_YET(EP, 'double', 'clocks that are set'),
          ...START_EP(1, 'there', 3), NOT_YET(EP, 'double', 'B ahead by 1.00'), ...START_EP(-2, 'there', 0), NOT_YET(EP, 'double', 'all of the 2.00 taken away'), ...START_EP(-0.75, 'there', 1.25), NOT_YET(EP, 'double', '-0.75'), ...START_EP(-1.25, 'there', 0.75), NOT_YET(EP, 'double', '-1.25'), ['set', 'sr-ep-b', -1], ['until', DONE(EP, 'double'), 5]],
        band: { slider: 'sr-ep-b', values: [-1, -1] } },
      // 3 wrong: the third clock from the left, 450 m from the eye, by −1.00: 1 of 5 × 17. Open: the fifth, which lags most (3.50, made to show 5.50), the second, which looks the same (by −1.00), the third by +0.50 (it then looks like mine), by +1.00 and by −0.75
      { steps: [...OPEN_EP, ['click', 'sk-sr-ep-t-wrong'], ['until', `${PR}.tab==='wrong'&&${PR}.seen.join()==='5,5.5,5.5,4,3.5'&&!${PR}.sel`, 5], NOT_YET(EP, null, 'the tab as it opens'), ...CLOCK_EP(5, 3.5), ...FIX_EP(2, 5.5), NOT_YET(EP, null, 'the one that lags most'), ...CLOCK_EP(2, 5.5), ...FIX_EP(-1, 4.5), NOT_YET(EP, null, 'the other one of the two that look alike'),
          ...CLOCK_EP(3, 5.5), ...FIX_EP(0.5, 6), NOT_YET(EP, null, 'the third, so that it looks like mine'), ...FIX_EP(1, 6.5), NOT_YET(EP, null, 'the wrong way'), ...FIX_EP(-0.75, 4.75), NOT_YET(EP, null, 'a step short'), ['set', 'sr-ep-f', -1], ['until', DONE(EP, 'wrong'), 5]],
        band: { slider: 'sr-ep-f', values: [-1, -1] } }] },
  ];
  })(),
  // ── chapter A, lesson 4 · two lightnings and a wagon, a lamp and two doors, by the platform or by the train (from here to the last })(), into the common file) ──
  ...(() => {
  const SM = 'sr-postulates.sr-simultaneity';
  const SM_NOW = id => ['until', DONE(SM, id), 2];
  // no control before the answer; the two films that answer (by the platform, then by the train) are taken to their end by a tap and leave the train's picture
  const SM_OPEN = [FRESH(SM), ['until', `${PR}.shut&&${PR}.say.t===undefined&&document.getElementById('inp-sr-sm-d').offsetParent===null`, 1], ANSWER(1),
    ['until', `${PR}.going>0`, 2], NOT_YET(SM, null, 'the films that answer'), ['click', '#sim-canvas'], ['until', `${PR}.stage==='shown'&&${PR}.side==='t'&&${PR}.say.p==='once'&&${PR}.say.t==='front'`, 2], NOT_YET(SM, null, 'both at once by the platform, which the learner has not chosen')];
  // to the other side: its run begins by itself, a tap takes it to its end.   SM_P: a run by the platform, from whichever side
  const SM_END = [['until', `${PR}.going>0`, 3], ['click', '#sim-canvas'], ['until', `${PR}.state==='end'`, 2]];
  const SM_SIDE = s => [['click', 'sr-sm-t'], ['until', `${PR}.side==='${s}'`, 1], ...SM_END];
  const SM_P = [['eval', `document.getElementById(${PR}.side==='t'?'btn-sr-sm-t':'btn-sr-sm-go').click()`], ['until', `${PR}.side==='p'`, 1], ...SM_END];
  // the delay of the front one by the platform, ns: when each light meets her; and by the train, who was first
  const SM_D = (d, front) => [['set', 'sr-sm-d', d], ['until', `${PR}.d===${d}&&${PR}.state==='end'&&${PR}.her.rear==='70'&&${PR}.her.front==='${front}'`, 3]];
  const SM_T = (d, say) => [['set', 'sr-sm-d', d], ['until', `${PR}.side==='t'&&${PR}.d===${d}&&${PR}.state==='end'&&${PR}.say.t==='${say}'`, 3]];
  // the man (he comes once `together` is done) is pulled along the platform to x metres: when he sees each. A finger ends on whole pixels, 0.25 m apart, so he may stand one of his places of 0.3 m beside x: the two times are asked for the place where he stands
  const SM_MAN = x => ['drag', `(W,H,p)=>[p.px,[p.px[0]+(${x}-p.man)*p.k,p.px[1]]]`];
  const SM_SEEN = d => `Math.abs((${PR}.man*10)%3-1.5)>1.49&&${PR}.his.rear===(${PR}.man/0.3).toFixed(0)&&${PR}.his.front===(${d}+Math.abs(25.2+0.12*${d}-${PR}.man)/0.3).toFixed(0)`;
  const SM_SEES = (x, d, what) => [SM_MAN(x), ['until', `Math.abs(${PR}.man-${x})<0.31&&${PR}.state==='end'&&${PR}.d===${d}&&${SM_SEEN(d)}`, 3], NOT_YET(SM, 'eye', what)];
  // the lamp, per cent of the wagon from the rear door: when each door opens
  const SM_L = (s, rear, front, what) => [['set', 'sr-sm-l', s], ['until', `${PR}.s===${s}&&${PR}.state==='end'&&${PR}.doors.rear==='${rear}'&&${PR}.doors.front==='${front}'`, 3], NOT_YET(SM, null, what)];
  const SM_EYE = [...SM_OPEN, ['until', `${PR}.man===undefined`, 1], ['set', 'sr-sm-d', 40], SM_NOW('together'), ['until', `${PR}.man===5.1`, 1], ...SM_SIDE('p'), ['until', `${PR}.his.rear==='17'&&${PR}.his.front==='123'`, 1], NOT_YET(SM, 'eye', 'the place where he stands at first'),
    ...SM_SEES(15, 40, 'half way between the two marks'), ...SM_SEES(30, 40, 'beside the front mark'), ...SM_SEES(18, 40, 'a little too near'), ...SM_SEES(24, 40, 'a little too far'),
    ['set', 'sr-sm-d', 0], ['until', `${PR}.d===0&&${PR}.state==='end'`, 3], ...SM_SEES(12.6, 0, 'he sees both together, but by the train the front one was first'), ['set', 'sr-sm-d', 50], ['until', `${PR}.d===50&&${PR}.state==='end'`, 3], ...SM_SEES(21, 50, 'the place, at another delay'), ...SM_SEES(15, 50, 'half way, at another delay'),
    ['set', 'sr-sm-d', 40], ['until', `${PR}.d===40&&${PR}.state==='end'&&${SM_SEEN(40)}`, 3], NOT_YET(SM, 'eye', 'the delay again, half way'),
    ...SM_SIDE('t'), SM_MAN(21), ['until', `Math.abs(${PR}.man-21)<0.31&&${PR}.side==='t'&&${PR}.state==='end'`, 3], NOT_YET(SM, 'eye', 'the place, by the train: the mission asks what he sees by the platform'), SM_MAN(15), ['until', `Math.abs(${PR}.man-15)<0.31&&${PR}.state==='end'`, 3], ...SM_SIDE('p'), NOT_YET(SM, 'eye', 'half way again')];
  return [
    { sim: SM, missions: [
      // 1 together: the front one 40 ns after the rear one by the platform, 1 of 17 places. Open: 0, 40 the wrong way round (70 and -10), 30 (the rough L v/c²: 33.6), 70 (when the rear light meets her; next to the 75 of the text), the neighbours. The last step is taken by the train
      { steps: [...SM_OPEN, ...SM_P, ['until', `${PR}.her.rear==='70'&&${PR}.her.front==='30'`, 1], NOT_YET(SM, null, 'both at once by the platform, as it opens'), ...SM_D(40, '70'), NOT_YET(SM, null, 'the right delay, by the platform: the mission asks for the train'), ...SM_D(-40, '-10'), NOT_YET(SM, null, 'the front one earlier by 40'), ...SM_D(30, '60'), NOT_YET(SM, null, 'the rough formula'),
          ...SM_D(70, '100'), NOT_YET(SM, null, '70 ns'), ...SM_D(50, '80'), NOT_YET(SM, null, 'one step too late'), ...SM_SIDE('t'), ['until', `${PR}.say.t==='rear'`, 1], NOT_YET(SM, null, 'one step too late, by the train'), ...SM_T(30, 'front'), NOT_YET(SM, null, 'one step too early, by the train'),
          ['set', 'sr-sm-d', 40], SM_NOW('together')],
        band: { slider: 'sr-sm-d', values: [40] } },
      // 2 eye: at that delay, the man at 18.9 to 23.1 m, 15 of 151 places (he sees the two at most 15 ns apart, as printed), 18 px. Open: where he starts, half way between the marks, beside the front mark, 18 and 24 m; at no delay 12.6 m, where he does see both together; the right place at 50 ns, and by the train
      { steps: [...SM_EYE, SM_MAN(21), SM_NOW('eye')], band: { drag: SM_EYE.length, r: 8 } },
      // 3 lamp: 67.5, 70 and 72.5 %, 3 of 41 places (the doors at most 5.0 ns apart by the platform). Open: the middle (30 and 70), also by the train, where it is at once; 25 %; beside the front door; the neighbours, 10 apart; the 80 % that the text's wagon would need
      { steps: [...SM_OPEN, ['click', 'sk-sr-sm-b'], ['until', `${PR}.tab==='lamp'&&${PR}.s===50`, 1], NOT_YET(SM, null, 'the lamp in the middle, as it opens'), ...SM_P, ['until', `${PR}.doors.rear==='30'&&${PR}.doors.front==='70'`, 1], NOT_YET(SM, null, 'the lamp in the middle'),
          ...SM_SIDE('t'), ['until', `${PR}.say.t==='once'`, 1], NOT_YET(SM, null, 'at once by the train'), ['set', 'sr-sm-l', 70], ['until', `${PR}.s===70&&${PR}.state==='end'&&${PR}.say.t==='front'`, 3], NOT_YET(SM, null, 'the right place, by the train: the mission asks for the platform'), ['set', 'sr-sm-l', 50], ...SM_SIDE('p'), ...SM_L(25, '15', '105', 'nearer to the rear door'), ...SM_L(100, '60', '0', 'beside the front door'), ...SM_L(80, '48', '28', 'as in the wagon of the text'),
          ...SM_L(65, '39', '49', 'one step too little'), ...SM_L(75, '45', '35', 'one step too much'), ['set', 'sr-sm-l', 70], SM_NOW('lamp')],
        band: { slider: 'sr-sm-l', values: [67.5, 72.5] } }] },
  ];
  })(),
  // ── chapter B, lesson 1 · a light clock that flies past (from here to the last })(), into the common file) ──
  ...(() => {
  const TD = 'sr-time-length.sr-time-dilation';
  // what must be printed, reckoned here once more and not taken from the simulation: Pythagoras
  const NUM = (m, n) => { const t = +Math.hypot(m, n).toFixed(1); return [m, t, +(n / Math.hypot(m, n)).toFixed(2), Math.round(100 * t / m + 1e-9) / 100]; };
  // the mirror pulled to a height and a way to the side; between two places the simulation takes the nearer
  const TO = (m, n, o) => ['drag', `(W,H,p)=>[p.grip,[p.grip[0]+(${n}-p.at[1])*p.px[0],p.grip[1]-(${m}-p.at[0])*p.px[1]]]`, ...(o ? [o] : [])];
  const printed = (tab, m, n) => ['until', `(p=>p.tab==='${tab}'&&JSON.stringify(p.at)==='${JSON.stringify([m, n])}'&&JSON.stringify(p.n)==='${JSON.stringify(NUM(m, n).slice(0, tab === 'train' ? 4 : 3))}')(${PR})`, 2];
  const FAIL = tab => (m, n, id, what) => [TO(m, n), printed(tab, m, n), NOT_YET(TD, id, what)], T = FAIL('train'), P = FAIL('platform');
  const TAB = (k, tab) => [['click', 'sk-sr-td-' + k], ['until', `${PR}.tab==='${tab}'`, 1]], first = v => ['until', `${PR}.first===${v}`, 1], NONE = ['until', `!('first' in ${PR})`, 1];
  // the answer: "about 0.5 ns"; nothing is finished by it
  const OPEN = [FRESH(TD), ['until', `${PR}.shut`, 1], ANSWER(2), ['until', `${PR}.stage==='rev'`, 1], ['until', `${PR}.stage==='shown'`, 16], NOT_YET(TD, null, 'the answer')];
  // 1 double: wrong slants; the right one in the other tab; then the first clock, 1.05 m, and what is no second one
  const double = [...OPEN, ...T(10, 10, 'double', '45 degrees'), ...T(10, 15, 'double', 'half again as far to the side as it is high'), ...T(10, 20, 'double', 'twice as far to the side as it is high'), ...T(10, 15.5, 'double', 'a little too steep'), ...T(10, 19.5, 'double', 'a little too flat'), NONE,
    ...TAB('p', 'platform'), ...P(9, 15.5, 'double', 'by the train, with a clock of the platform'), NONE, ...TAB('t', 'train'), NOT_YET(TD, 'double', 'the tab opened'),
    ...T(7, 12, 'double', 'one clock only'), first(1.05), ...T(10, 12, 'double', 'straight up from the first'), ...T(9, 15.5, 'double', 'a second clock 0.30 m higher'), first(1.05), ...T(7, 12.5, 'double', 'the first clock once more'),
    TO(11, 19, { keep: true }), NOT_YET(TD, 'double', 'the finger still on the mirror'), ['lift'], NOW(TD, 'double')];
  const at = double.findIndex(s => s[0] === 'drag' && s[2] && s[2].keep);
  // 2 pair: 12 by the train and 20 by the platform
  const pair = [...OPEN, ...T(16, 12, 'pair', 'the two numbers changed over'), ...T(12, 12, 'pair', '12 to the side'), ...T(12, 20, 'pair', '20 to the side'), ...T(12, 9, 'pair', '0.6c'), ...T(12, 14.5, 'pair', 'a little too steep'), ...T(12, 17.5, 'pair', 'a little too flat'), ...T(10, 17.5, 'pair', 'too low'), ...T(14, 14, 'pair', 'too high'),
    ...TAB('p', 'platform'), ...P(12, 16, 'pair', 'by the train 20, by the platform 12'), ...TAB('t', 'train'), NOT_YET(TD, 'pair', 'the tab opened')];
  // 3 mirror: 13 by the train and 5 by the platform, in the second tab; the same triangle in the first is another clock
  const mirror = [...OPEN, ...T(5, 12, 'mirror', 'by the train 5, by the platform 13'), ...TAB('p', 'platform'), NOT_YET(TD, 'mirror', 'the tab opened'), ...P(13, 0, 'mirror', '13 is the height'), ...P(13, 5, 'mirror', '13 is the height, and 5 to the side'), ...P(5, 8, 'mirror', '8 to the side'), ...P(5, 10.5, 'mirror', 'a little too steep'), ...P(5, 13.5, 'mirror', 'a little too flat'),
    ...P(7, 11, 'mirror', 'too high')];
  return [
    { sim: TD, missions: [
      // 1 double: a factor of 1.85 to 2.15 as printed, at two heights 0.45 m or more apart: 50 of 559 places. The second one, at 1.65 m, may end at 1.50 m, which is 0.45 m from the first
      { steps: double, band: { drag: at, r: 6 } },
      // 2 pair: 11 to 13 ns and 19.0 to 21.0 ns: 16 places
      { steps: [...pair, TO(12, 16), NOW(TD, 'pair')], band: { drag: pair.length, r: 6 } },
      // 3 mirror: 4 to 6 ns and 12.0 to 14.0 ns: 14 places
      { steps: [...mirror, TO(5, 12), NOW(TD, 'mirror')], band: { drag: mirror.length, r: 6 } },
    ] },
  ];
  })(),
  { sim: LC_KEY, missions: [
    // 1 length: 13.5, 14.4, 15.3 m by the platform: 3 of 37 places, 27 px (95, 100, 105). Open: 11.7 (85), 12.6 (90), 16.2 (110), 18.0 (120), 22.5 (145), and 14.4 by the rod. Once won, post 2 stands at 14.4 and the cards say 100 | 64
    { steps: [...LC_LENGTH, LC_PULL(14.4), ...LC_LAST(), LC_WON('length'), ['until', `(p=>p.D===14.4&&p.P===100&&p.T===64)(${LC_P})`, 5]], band: { drag: LC_LENGTH.length, r: 6 } },
    // 2 one: 0.0 and 0.9 m by the platform: 2 of 37 places, and all that lies beyond the end. Open: 1.8, 14.4, 18.0, 32.4 m, and 0.0 by the rod. Once won, 0.0 m and 20 | 0
    { steps: [...LC_ONE, LC_PULL(0), ...LC_LAST(['length']), LC_WON('one'), ['until', `(p=>p.D===0&&p.P===20&&p.T===0)(${LC_P})`, 5]], band: { drag: LC_ONE.length, r: 6 } },
    // 3 train: 21.6, 22.5, 23.4 m by the rod: 3 of 37 places, 27 px by the platform (96, 100, 104). Open: 0.0 (0), 11.7 (52), 14.4 (64), 18.0 (80), 20.7 (92), 24.3 (108), and 22.5 by the platform. Once won, 22.5 m and 145 | 100
    { steps: [...LC_TRAIN, LC_PULL(22.5), ...LC_LAST(), LC_CHECK('the right place, by the platform'), ...LC_SIDE('t'), ...LC_END, LC_WON('train'), ['until', `(p=>p.D===22.5&&p.P===145&&p.T===100)(${LC_P})`, 5]], band: { drag: LC_TRAIN.length, r: 6 } }] },
  // ── chapter B, lesson 3 · two photographs (from here to the last })(), into the common file) ──
  ...(() => {
  const RC = 'sr-time-length.sr-rear-clock-ahead';
  // a meeting is 'ij': the platform's clock i from the left, the train's clock j from the rear. What the two show there, and the order of the nine by each side
  const P = q => 60 + 50 * q[0] - 30 * q[1], T = q => 110 + 30 * q[0] - 50 * q[1];
  const ALL = ['00', '01', '02', '10', '11', '12', '20', '21', '22'], BY = { p: ALL.slice().sort((a, b) => P(a) - P(b)), t: ALL.slice().sort((a, b) => T(a) - T(b)) };
  // where the picture stands after the prediction's film: where the film ends, by the train, at the first clock of the platform and the rear one of the train
  const START = ['t', '00'];
  const AT = (s, q) => ['until', `${PR}.side==='${s}'&&!${PR}.going&&${PR}.met==='${q}'&&${PR}.P===${P(q)}&&${PR}.T===${T(q)}`, 3];
  // from meeting to meeting with the two buttons, by the side whose picture it is
  const WALK = (s, a, b) => { const L = BY[s], out = [], d = Math.sign(L.indexOf(b) - L.indexOf(a)); for (let k = L.indexOf(a); L[k] !== b;) { k += d; out.push(['click', d > 0 ? 'sr-rc-next' : 'sr-rc-prev'], AT(s, L[k])); } return out; };
  const SIDE = (s, q) => [['click', 'sr-rc-t'], AT(s, q)];
  // no control before the answer; the film goes over to the train's side, and ״to the end״ is pressed in it: the platform's three clocks show 60, 92 and 124
  const OPEN_RC = [FRESH(RC), ['until', `${PR}.shut&&document.getElementById('btn-sr-rc-shot').offsetParent===null`, 1], ANSWER(3),
    ['until', `${PR}.stage==='rev'&&${PR}.going>0`, 4], ['click', 'sr-rc-shot'], ['until', `${PR}.stage==='shown'&&${PR}.nums.P.join()==='60,92,124'`, 2], AT(...START), NOT_YET(RC, null, 'the reveal'),
    ...(START[0] === 't' ? [...SIDE('p', '00'), ...WALK('p', '00', '02')] : [])];
  // one more photograph; then the line under the two says by how much each of the two clocks went on from the one that is earlier by the platform's clocks
  const SHOT = (a, b) => { const [x, y] = b && P(b) < P(a) ? [b, a] : [a, b]; return [['click', 'sr-rc-shot'], ['until', b ? `${PR}.dP===${P(y) - P(x)}&&${PR}.dT===${T(y) - T(x)}` : `${PR}.shots.filter(q=>q).join()==='${a}'&&${PR}.dP==null`, 2]]; };
  const NONE = what => NOT_YET(RC, null, what);
  return [
    { sim: RC, missions: [
      // 1 train, by the platform: one clock of the train in both, 9 of 36 pairs. Open: one photograph; the same meeting again; one clock of the platform twice (30 and 50); two clocks of each (110 and 130; 20 and −20; and 70 and 10, though the train's went on less); and the right pair by the train's side (50 and 30). Then only the side is changed
      { steps: [...OPEN_RC, ...WALK('p', '02', '01'), ...SHOT('01'), NONE('one photograph'), ['click', 'sr-rc-shot'], NONE('one meeting twice'),
          ...WALK('p', '01', '02'), ...SHOT('01', '02'), NONE('one clock of the platform, by the platform'), ...WALK('p', '02', '01'), ['click', 'sr-rc-shot'], NONE('a meeting that stands in a photograph'),
          ...WALK('p', '01', '10'), ...SHOT('02', '10'), NONE('110 and 130'), ...WALK('p', '10', '21'), ...SHOT('10', '21'), NONE('20 and -20'), ...WALK('p', '21', '00'), ...SHOT('21', '00'), NONE('two clocks of each side: 70 and 10'),
          ...SIDE('t', '00'), NONE('70 and 10, by the train'), ...WALK('t', '00', '10'), ...SHOT('00', '10'), NONE('one clock of the train, by the train'), ['click', 'sr-rc-t'], ['until', DONE(RC, 'train'), 4]],
        band: { open: 'a choice among nine meetings: 9 of the 36 pairs pass, by the platform' } },
      // 2 platform, by the train: one clock of the platform in both, 9 of 36 pairs. Open: one clock of the train twice (50 and 30); two clocks of each, though the platform's went on less (10 and 70); the right pair by the platform's side (30 and 50); 70 and 10
      { steps: [...OPEN_RC, ...SHOT('02'), ...SIDE('t', '02'), ...WALK('t', '02', '12'), ...SHOT('02', '12'), NONE('one clock of the train, by the train'), ...WALK('t', '12', '00'), ...SHOT('12', '00'), NONE('two clocks of each side: 10 and 70'),
          ...SIDE('p', '00'), ...WALK('p', '00', '01'), ...SHOT('00', '01'), NONE('one clock of the platform, by the platform'), ...WALK('p', '01', '22'), ...SHOT('01', '22'), NONE('70 and 10, by the platform'), ...SIDE('t', '22'), NONE('70 and 10, by the train'),
          ...WALK('t', '22', '21'), ['click', 'sr-rc-shot'], ['until', DONE(RC, 'platform'), 3]],
        band: { open: 'a choice among nine meetings: 9 of the 36 pairs pass, by the train' } },
      // 3 even, by either side: 5 of 36 pairs, 80 and 80 or 160 and 160. Open: one meeting twice (0 and 0); 110 and 130; one step to the right in both rows, where the train's clock goes back (20 and −20); one clock of the platform twice, by the platform
      { steps: [...OPEN_RC, ...SHOT('02'), ['click', 'sr-rc-shot'], NONE('one meeting twice'), ...WALK('p', '02', '10'), ...SHOT('02', '10'), NONE('110 and 130'), ...WALK('p', '10', '21'), ...SHOT('10', '21'), NONE('20 and -20: the same size, the other way'),
          ...WALK('p', '21', '20'), ...SHOT('21', '20'), NONE('one clock of the platform twice'), ...WALK('p', '20', '11'), ['click', 'sr-rc-shot'], ['until', DONE(RC, 'even'), 3]],
        band: { open: 'a choice among nine meetings: 5 of the 36 pairs pass, by either side' } }] },
  ];
  })(),
  // ── chapter B, lesson 4 · a thousand muons and a counter in a column without air, by the Earth or by the muon (from here to the last })(), into the common file) ──
  ...(() => {
  const MU = 'sr-time-length.sr-muons';
  const MU_NOW = id => ['until', DONE(MU, id), 2];
  const MU_AT = { 0.98: 0, 0.99: 2, 0.995: 5, 0.999: 10, 0.9994: 12, 0.9995: 13, 0.9996: 14, 0.9997: 15, 0.9998: 16 };
  // a film to its end (the shortest is over by itself before the tap)
  const MU_END = [['until', `${PR}.going>0||${PR}.state==='end'`, 3], ['click', '#sim-canvas'], ['until', `${PR}.state==='end'`, 2]];
  // no control before the answer; the two showers that answer are taken to their end by a tap, and a second tap brings the counter, at 7.5 km, 0.995c, by the Earth, nothing counted
  const MU_OPEN = [FRESH(MU), ['until', `${PR}.shut&&document.getElementById('inp-sr-mu-v').offsetParent===null`, 1], ANSWER(1), ['until', `${PR}.going>0`, 2], NOT_YET(MU, null, 'the showers that answer'), ['click', '#sim-canvas'],
    ['until', `${PR}.stage==='shown'&&${PR}.side==='p'&&${PR}.z===7.5&&${PR}.b===0.995&&${PR}.n===undefined`, 2], NOT_YET(MU, null, 'the two showers of the prediction'),
    ['click', '#sim-canvas'], ['until', `${PR}.stage==='free'&&!!${PR}.px`, 1]];
  // the counter is pulled to z km below the top; the two cards are empty again
  const MU_Z = z => [['until', `!${PR}.busy&&!!${PR}.px`, 2], ['drag', `(W,H,p)=>[p.px,[p.px[0],p.px[1]+(${z}-p.z)*p.k]]`]];
  const MU_V = b => ['set', 'sr-mu-v', MU_AT[b]];
  const MU_GO = [['until', `${PR}.n===undefined`, 1], ['click', 'sr-mu-go'], ...MU_END];
  // one shower at z km and at b: how many are left, and the way by the muon
  const MU_RUN = (z, b, n, way) => [['until', `${PR}.z===${z}&&${PR}.b===${b}`, 1], ...MU_GO, ['until', `${PR}.n==='${n}'&&${PR}.way==='${way}'`, 1]];
  const MU_TRY = (z, b, n, way, what) => [...MU_Z(z), ...MU_RUN(z, b, n, way), NOT_YET(MU, null, what)];
  // to the other side: the same film by it, and the cards stay
  const MU_SIDE = s => [['click', 'sr-mu-t'], ['until', `${PR}.side==='${s}'`, 1], ...MU_END];
  const MU_KM = [...MU_OPEN, ...MU_RUN(7.5, 0.995, '320', '0.75 km'), ['until', `${PR}.own==='2.51'`, 1], NOT_YET(MU, null, 'half the way down, as it opens'), ...MU_SIDE('t'), ['until', `${PR}.n==='320'&&${PR}.own==='2.51'`, 1], NOT_YET(MU, null, '0.75 km by the muon'),
    ...MU_TRY(14, 0.995, '119', '1.40 km', 'a kilometre above the sea'), ...MU_TRY(11, 0.995, '188', '1.10 km', 'too long'), ...MU_TRY(9, 0.995, '254', '0.90 km', 'too short'), ...MU_TRY(1, 0.995, '859', '100 m', '1 km by the Earth'),
    MU_V(0.99), ...MU_TRY(7, 0.99, '221', '0.99 km', 'the right way by the muon, at another speed'), MU_V(0.995), ['until', `${PR}.b===0.995&&${PR}.n===undefined`, 1], ['click', 'sr-mu-t'], ['until', `${PR}.side==='p'&&!${PR}.busy&&${PR}.going===undefined&&${PR}.n===undefined`, 2], NOT_YET(MU, null, 'the other side with empty cards: no film, nothing counted')];
  const MU_HALF = [...MU_OPEN, ...MU_RUN(7.5, 0.995, '320', '0.75 km'), ...MU_TRY(0.5, 0.995, '927', '50 m', 'the way of 1.5 μs without anything else'), ...MU_TRY(6.5, 0.995, '372', '0.65 km', 'a mean life is not a half'), ...MU_TRY(3.75, 0.995, '565', '375 m', 'as if the same number went out in each kilometre'),
    ...MU_TRY(4, 0.995, '544', '399 m', 'one place too high'), ...MU_TRY(5.25, 0.995, '450', '0.52 km', 'one place too low'), MU_V(0.98), ...MU_TRY(2.25, 0.98, '500', '448 m', 'half are left, at another speed'), MU_V(0.995), ['until', `${PR}.b===0.995`, 1]];
  return [
    { sim: MU, missions: [
      // 1 km: 9.5 to 10.5 km, 5 of 61 places, 20 px; by the muon alone. Open: 7.5 km, where it opens, 1, 9, 11 and 14 km; 7 km at 0.99c, where the way by the muon is right; the right place by the Earth, until the side is changed and its film is over
      { steps: [...MU_KM, ...MU_Z(10), ...MU_GO, ['until', `${PR}.side==='p'&&/^(0\\.9[5-9]|1\\.0[0-5]) km$/.test(${PR}.way)`, 1], NOT_YET(MU, null, 'the right place, by the Earth: the mission asks for the muon'), ...MU_SIDE('t'), MU_NOW('km')], band: { drag: MU_KM.length + 1, r: 8 } },
      // 2 half: 4.25 to 5.00 km, 4 of 61 places, 16 px; by either side. Open: 7.5, 0.5, 6.5 and 3.75 km, the neighbours 4 and 5.25 km, 500 left at 0.98c
      { steps: [...MU_HALF, ...MU_Z(4.625), ...MU_GO, MU_NOW('half')], band: { drag: MU_HALF.length + 1, r: 7 } },
      // 3 sea: 0.9995c and 0.9996c, 2 of 17 stops, the counter at the sea; by either side (here by the muon). Open: 0.9995c with the counter at 7.5 km, 499 left at 10.25 km at 0.999c, the prediction's 0.999c, the last stop, the neighbours
      { steps: [...MU_OPEN, MU_V(0.9995), ...MU_RUN(7.5, 0.9995, '698', '237 m'), NOT_YET(MU, null, 'the right speed, the counter half way down'), MU_V(0.999), ...MU_TRY(10.25, 0.999, '499', '458 m', 'half are left, but not at the sea'), ...MU_TRY(15, 0.999, '362', '0.67 km', 'the speed of the prediction'),
          MU_V(0.9998), ...MU_RUN(15, 0.9998, '635', '300 m'), NOT_YET(MU, null, 'the last stop'), MU_V(0.9994), ...MU_RUN(15, 0.9994, '455', '0.52 km'), NOT_YET(MU, null, 'one stop too slow'), MU_V(0.9997), ...MU_RUN(15, 0.9997, '573', '367 m'), NOT_YET(MU, null, 'one stop too fast'),
          ...MU_SIDE('t'), NOT_YET(MU, null, 'one stop too fast, by the muon'), MU_V(0.9995), ...MU_GO, MU_NOW('sea')],
        band: { slider: 'sr-mu-v', values: [13, 14] } }] },
  ];
  })(),
];
