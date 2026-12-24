// Mission recipes of mm-fourier.mm-dirac-delta (chapter H, lesson 5), in the form of
// tests/missions/acad-math-methods.js: the integrator moves the constants …_DD and the entry
// into that file, whose helpers are repeated here so that this file runs by itself.
// A run is judged half a period of the slow mass (0.31 s) after the push is over, or after the last kick.
const DONE = (key, id) => `!!((state.missions||{})['${key}']||{})['${id}']`;
const CHECK = (key, id, what) => ['eval', `new Promise((ok, no) => {
  document.getElementById('sim-canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift', bubbles: true, cancelable: true }));
  setTimeout(() => { const g = Object.keys((state.missions || {})['${key}'] || {})${id ? `.filter(k => k === '${id}')` : ''};
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250); })`];
const FRESH = key => CHECK(key, null, 'at the opening state');
const NOT_YET = (key, id, what) => CHECK(key, id, what);
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];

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
