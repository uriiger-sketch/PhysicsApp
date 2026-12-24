// Mission recipes of mm-fourier.mm-bandwidth-theorem (chapter H, lesson 4), in the form of tests/missions/acad-math-methods.js: the integrator
// moves the block marked below into that file (as another `...(() => { … })(),`), whose helpers are repeated here so that this file runs
// by itself. Every constant of the block begins with BW. A flash is judged when it stands behind the glass, 2.5 s after the button; a window
// as the slider is let go. Everything waited for is a printed number, as _probe() gives it.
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
];
