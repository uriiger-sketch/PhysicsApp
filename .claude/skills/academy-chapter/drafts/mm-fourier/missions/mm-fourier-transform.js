// Mission recipes of mm-fourier.mm-fourier-transform (chapter H, lesson 3), in the form of tests/missions/acad-math-methods.js:
// the integrator moves the block marked below into that file, whose helpers are repeated here so that this file runs by itself.
// A mark is judged when its button is pressed, the taps when they are over. Every wait is on a number of the probe, in no language.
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

module.exports = [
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
      // 3 taps: every 4.00 s or more, and 1.20 or more as printed: 4.32 to 4.48 and 4.96 to 5.00. Open: 4.00, 4.50, 4.72 and 3.76, strong and too often
      { steps: [FRESH(FT), ['click', 'sk-mm-ft-k'], ['until', `${PR}.tab==='k'&&${PR}.v===null`, 1],
          ...TAPS_FT(4, '0.79'), NOT_YET(FT, 'taps', '4.00'), ...TAPS_FT(4.5, '1.15'), NOT_YET(FT, 'taps', '4.50'), ...TAPS_FT(4.72, '0.77'), NOT_YET(FT, 'taps', '4.72'),
          ...TAPS_FT(3.76, '1.63'), NOT_YET(FT, 'taps', '3.76'), ['set', 'mm-ft-t', 4.4], ['until', `${PR}.ran===null`, 1], NOT_YET(FT, 'taps', '4.40 before the taps'), ['click', 'mm-ft-go'], ['until', DONE(FT, 'taps'), 7]],
        band: { slider: 'mm-ft-t', values: [4.32, 4.48] } }] },
  ];
  })(),
];
