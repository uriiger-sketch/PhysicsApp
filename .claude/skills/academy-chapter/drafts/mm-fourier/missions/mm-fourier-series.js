// Mission recipes of mm-fourier.mm-fourier-series (chapter H, lesson 1), in the form of
// tests/missions/acad-math-methods.js: the integrator moves the block marked below into that file, whose helpers are
// repeated here so that this file runs by itself. A bar is judged when it is let go, a slider with its change, a pluck
// when the finger has done its work. Every wait is on a number of the probe, in no language.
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
];
