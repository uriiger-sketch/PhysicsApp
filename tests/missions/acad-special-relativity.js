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
];
