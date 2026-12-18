// Mission recipes (tests/check_missions.js): the Academy -- mathematical
// methods (the course `math-methods`; a file a course, acad-<course id>.js).
// Canvas points are in the sim's own drawing, W × H, as a phone lays it out.
//
// A simulation is named by its lesson, '<chapter id>.<section id>', with a
// recipe for each of its missions, in the missions' order:
//
//   { sim: 'mm-calculus.mm-derivative', missions: [
//     { steps: [['set', '<slider id>', 0.1]], band: { slider: '<slider id>', values: [0.05, 0.1] } }] },
//
// (the steps and the bands: the head of tests/check_missions.js). A written
// lesson whose simulation has no recipes here fails check_missions.
//
// Here every recipe begins with FRESH (step 0; a drag's band counts it): the
// kit is armed by a key the sims ignore and, one drawing later, no mission of
// the sim may be finished -- the opening state finishes none of them. A band
// is set, where the format allows, at the last value that still finishes the
// mission, so that a threshold moved inwards fails it; where a mission is
// reached by exact presses, NOT_YET holds the press before the last to the
// mission still open, and so brackets the threshold within the recipe itself.
// A change of a mission changes its recipe in the same commit.

// a mission of this sim, finished
const DONE = (key, id) => `!!((state.missions||{})['${key}']||{})['${id}']`;
// one drawing after the kit is armed (a Shift on the canvas: no sim uses it), the
// missions finished: none of the sim's (id null), or not this one
const CHECK = (key, id, what) => ['eval', `new Promise((ok, no) => {
  document.getElementById('sim-canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift', bubbles: true, cancelable: true }));
  setTimeout(() => { const g = Object.keys((state.missions || {})['${key}'] || {})${id ? `.filter(k => k === '${id}')` : ''};
    if (g.length) no(new Error(${JSON.stringify(what)} + ': ' + g.join(', ') + ' finished')); else ok(); }, 250); })`];
const FRESH = key => CHECK(key, null, 'at the opening state');
const NOT_YET = (key, id, what) => CHECK(key, id, what);
// and finished now (within a second)
const NOW = (key, id) => ['until', DONE(key, id), 1];
// the sim's probe, in an expression of 'until'
const PR = 'document.getElementById(\'sim-canvas\')._probe()';
// a run of a pendulum timed and recorded: the n-th run is on the plot
const RUNS = (n, s) => ['until', `${PR}.runs.length>=${n}`, s || 15];
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas
const times = (n, step) => Array(n).fill(step);

const DA = 'mm-calculus.mm-dimensional-analysis', DV = 'mm-calculus.mm-derivative', IN = 'mm-calculus.mm-integral',
  TY = 'mm-calculus.mm-taylor-series', SA = 'mm-calculus.mm-small-approximations';
// a point of a plot's data on the canvas, from the probe's frame and range
const XOF = 'const X=v=>p.plot.x0+(v-p.plot.xmin)/(p.plot.xmax-p.plot.xmin)*(p.plot.x1-p.plot.x0);';

module.exports = [
  // ── one pendulum, four worlds: a run is timed from the first passage through
  // θ = 0 to the next one in the same direction (some 1¼ periods of the sim's clock)
  { sim: DA, missions: [
    // 1 collapse: four runs at the same amplitude in three worlds, at three lengths 0.10 m
    // apart (the least that counts), and the Π view: still open with one mass (B-23); a fifth
    // run at 2.0 kg finishes it. Short pendulums: 4 s of runs.
    // Every θ₀ up to 10° counts (11° does not): 6 of the slider's 116 positions
    { steps: [FRESH(DA), ['set', 'mm-da-amp', 8],
        ['click', 'sk-mm-da-jupiter'], ['set', 'mm-da-L', 0.3], ['click', 'mm-da-go'], RUNS(1),
        ['click', 'sk-mm-da-earth'], ['set', 'mm-da-L', 0.2], ['click', 'mm-da-go'], RUNS(2),
        ['click', 'sk-mm-da-mars'], ['set', 'mm-da-L', 0.1], ['click', 'mm-da-go'], RUNS(3),
        ['click', 'sk-mm-da-jupiter'], ['click', 'mm-da-go'], RUNS(4),
        ['click', 'mm-da-view'], NOT_YET(DA, 'collapse', 'one mass'),
        ['set', 'mm-da-m', 2], ['click', 'mm-da-go'], RUNS(5)],
      band: { slider: 'mm-da-amp', values: [5, 10] } },
    // 2 moon-clock: on the Moon L = 0.16 m (0.20 m, then four presses of L −): T = 1.977 s at 8°,
    // 1.976 … 1.978 s from 5° to 10°. (0.17 m gives 2.038 s; 0.15 and 0.18 m, 1.914 and 2.097 s,
    // miss 2.00 ± 0.04 s.) Every θ₀ up to 10° counts, 11° does not
    { steps: [FRESH(DA), ['click', 'sk-mm-da-moon'], ['set', 'mm-da-L', 0.2], ...times(4, ['click', 'mm-da-L-dn']),
        ['set', 'mm-da-amp', 8], ['click', 'mm-da-go'], RUNS(1)],
      band: { slider: 'mm-da-amp', values: [5, 10] } },
    // 3 amplitude: the question answered first -- it sets Earth, 1.00 m and 90° by itself, and
    // that must finish nothing (B-22). Then one amplitude of 60° or more, two worlds, two
    // lengths 0.10 m apart (0.09 m does not count): Earth 0.30 m and Jupiter 0.20 m.
    // Π = 7.42 at 90°, 6.74 at 60°, 8.63 at 120°; 59° does not count: 61 of the slider's 116 positions
    { steps: [FRESH(DA), ANSWER(2), NOT_YET(DA, null, 'the question answered (Earth, 1.00 m, 90°)'),
        ['set', 'mm-da-amp', 90],
        ['set', 'mm-da-L', 0.3], ['click', 'mm-da-go'], RUNS(1),
        ['click', 'sk-mm-da-jupiter'], ['set', 'mm-da-L', 0.2], ['click', 'mm-da-go'], RUNS(2)],
      band: { slider: 'mm-da-amp', values: [60, 120] } }] },

  // ── the derivative
  { sim: DV, missions: [
    // 1 straight: the point stays on 1.00 m; zoom from ×14.1 (1.15) up gives less than 1 %
    // (1.10 gives 1.034 %)
    { steps: [FRESH(DV), ['set', 'mm-dv-zoom', 2]], band: { slider: 'mm-dv-zoom', values: [1.15, 3] } },
    // 2 half-step (B-38(4)): the step let go at exactly +0.20 m, then at exactly +0.10 m, at
    // one point within 0.02 m of 1.00 m. First what must not finish it: +0.10 m alone (+0.11 m and
    // back); +0.20 m at 1.00 m, the
    // step back to +0.15 m, the point moved to 1.02 m (that starts it again), +0.10 m there.
    // Then at 1.02 m, the window's edge (1.03 m does not count): +0.20 m (gap 8.89 ms), +0.10 m
    // (2.32 ms). Every press lets the value go
    { steps: [FRESH(DV), ['click', 'mm-dv-dx-up'], ['click', 'mm-dv-dx-dn'], NOT_YET(DV, 'half-step', '+0.10 m alone'),
        ...times(10, ['click', 'mm-dv-dx-up']), ...times(5, ['click', 'mm-dv-dx-dn']),
        ...times(2, ['click', 'mm-dv-x0-up']), ...times(5, ['click', 'mm-dv-dx-dn']),
        NOT_YET(DV, 'half-step', '+0.10 m after the point moved'),
        ...times(10, ['click', 'mm-dv-dx-up']), ...times(9, ['click', 'mm-dv-dx-dn']),
        NOT_YET(DV, 'half-step', '+0.20 m, then +0.11 m'), ['click', 'mm-dv-dx-dn']],
      band: { open: 'exact nudge positions: the step at +0.20 m, then at +0.10 m, at one point of the five from 0.98 to 1.02 m (1.02 m, the edge, here)' } },
    // 3 corner: the ball; the point dragged on the map to the first bounce; ×10; the lens
    // panned so that the corner comes to the centre; ×100 (solved when the drag is let go)
    { steps: [FRESH(DV), ['click', 'sk-mm-dv-ball'],
      ['drag', '(W,H,p)=>{const M=p.map,X=v=>M.x0+(v-M.xmin)/(M.xmax-M.xmin)*(M.x1-M.x0);return [[p.pt.x,p.pt.y],[p.pt.x+10,p.pt.y],[X(p.bounces[0]),p.pt.y+20]];}'],
      ['set', 'mm-dv-zoom', 1],
      ['drag', '(W,H,p)=>{const L=p.lens,cx=L.x0+(p.bounces[0]-(p.x0-p.w))/(2*p.w)*(L.x1-L.x0),y=Math.round((L.y0+L.y1)/2);return [[cx,y],[cx+(cx<(L.x0+L.x1)/2?12:-12),y],[(L.x0+L.x1)/2,y]];}'],
      ['set', 'mm-dv-zoom', 2]],
      band: { drag: 4, r: 6 } }] },

  // ── the integral: the height slider is log10(h / km), 2.00 … 5.00 in 301 steps
  { sim: IN, missions: [
    // 1 one-slice (B-49): one slice, the force at its bottom, is mgh, off by h/R: between 4.5 %
    // and 5.5 % from 288 to 347 km. From the opening 400 km (+6.28 %), h − five times reaches
    // 354.8 km (+5.57 %, open), the sixth 346.7 km (+5.44 %)
    { steps: [FRESH(IN), ...times(5, ['click', 'mm-in-h-dn']), NOT_YET(IN, 'one-slice', '354.8 km, +5.57 %'),
        ['click', 'mm-in-h-dn']],
      band: { open: 'the nudge button: 2.46 … 2.54 (288.4 … 346.7 km), 9 of the slider\'s 301 positions; 2.54, the first from the opening, here, and 2.55 held open' } },
    // 2 geo: geostationary (the preset button, 35,790 km), the bottom rule: N = 67 slices give
    // +4.96 % (66: +5.04 %), and more do better (200: +1.63 %)
    { steps: [FRESH(IN), ['click', 'mm-in-geo'], ['set', 'mm-in-N', 120]], band: { slider: 'mm-in-N', values: [67, 200] } },
    // 3 midpoint: geostationary, the force at the middle of each slice: N = 8 gives −4.20 %
    // (7: −5.29 %; 11 is −2.36 % but more than ten)
    { steps: [FRESH(IN), ['click', 'mm-in-geo'], ['click', 'sk-mm-in-mid'], ...times(6, ['click', 'mm-in-N-up']),
        NOT_YET(IN, 'midpoint', 'N = 7, −5.29 %'), ['click', 'mm-in-N-up']],
      band: { open: 'the nudge button: N = 8, 9 and 10 finish it (3 of the slider\'s 200 positions); 8, the fewest, here, and 7 held open' } }] },

  // ── Taylor: the probe θ (0.5° steps) and the expansion point a (1° steps) are handles on the plot
  { sim: TY, missions: [
    // 1 fifteen (B-61): until it is solved the zone's ends are not tagged and the probe does not
    // snap to them, so the phone's way is θ −: 13.5° … 14.5° (0.931 … 1.075 %) are inside
    // 0.9–1.1 %. From 30°, the 30th press (15.0°, 1.152 %) leaves it open, the 31st (14.5°)
    // finishes it, and the 32nd stops on the zone's end, 14.0° (1.002 %)
    { steps: [FRESH(TY),
        // P3-R2-01: a sweep of the probe from 30° across the 1% zone, let go at 2.5°, finishes nothing
        ['drag', '(W,H,p)=>{' + XOF + 'const o=[];for(let t=30;t>=2.5;t-=0.25)o.push([X(t),p.probe.y]);return o;}'],
        NOT_YET(TY, 'fifteen', 'swept from 30° across the zone, let go at 2.5°'), ['set', 'mm-ty-th', 30],
        ...times(30, ['click', 'mm-ty-th-dn']), NOT_YET(TY, 'fifteen', '15.0°, 1.152 %'),
        ['click', 'mm-ty-th-dn'], NOW(TY, 'fifteen'), ['click', 'mm-ty-th-dn']],
      band: { open: 'the nudge button: 13.5°, 14.0° and 14.5° finish it (3 of the slider\'s 521 positions); 14.5°, the first from 30°, here, and 15.0° held open' } },
    // 2 ninety: order 5 reaches 100.7° (and 6, its even neighbour, adds nothing); 4 reaches 57.7°, 7 is too many
    { steps: [FRESH(TY), ['set', 'mm-ty-N', 5]], band: { slider: 'mm-ty-N', values: [5, 6] } },
    // 3 top: the ▲ of a (at 0°) dragged past the axis' 180°, to 195°: a stops at 180° (178–180°
    // finish it at order 1, 177° does not; nor does 180° at order 2)
    { steps: [FRESH(TY), ['drag', '(W,H,p)=>{' + XOF + 'return [[p.aPt.x,p.aPt.y],[X(195),p.aPt.y]];}']],
      band: { drag: 1, r: 6 } }] },

  // ── the true pendulum and the approximation: both timed over one period, as in DA
  { sim: SA, missions: [
    // 1 one-percent: 23° (from 20°, three presses of θ₀ +) gives a gap of 1.017 %; 22° 0.929 %;
    // 21° (0.846 %) and 24° (1.108 %) miss 0.9–1.1 %
    { steps: [FRESH(SA), ...times(3, ['click', 'mm-sa-amp-up']), ['click', 'mm-sa-go'], RUNS(1)],
      band: { open: 'the nudge button: 22° and 23° finish it (2 of the slider\'s 89 positions); 23° is set here' } },
    // 2 second-order: the question answered (it asks for 20° and 10°; on a fresh sim mission 1 is
    // the next one, and the ×2 and ×½ notches -- and their snap -- are there only for mission 2 or
    // for the question); a run at 20°, then the swinging bob taken and dragged to the ×½ notch,
    // where it snaps within 8 px, and let go: a run at 10°, the gap ×4.02
    { steps: [FRESH(SA), ANSWER(2), ['click', 'mm-sa-go'], RUNS(1),
        ['drag', '(W,H,p)=>{const r=10*Math.PI/180,x=p.pivot.x+p.side*p.Lpx*Math.sin(r),y=p.pivot.y+p.Lpx*Math.cos(r);return [[p.bob.x,p.bob.y],[x,y]];}'],
        RUNS(2)],
      // (along x the finger misses the notch by 6 px across the swing -- 4.7° unsnapped, and 12 px
      // does not snap; along y, at 10°, it would only slide along the string)
      band: { drag: 4, r: 6, axis: 'x' } },
    // 3 coefficient: three runs of 30° or less (20°, 10°, and the band's; 31° does not count) on a
    // quarter-metre pendulum (a run is 1.3 s, not 2.5 s: T/T₀ − 1 does not depend on L), then c₂
    // down by its nudge pair (B-71), exact steps of 0.0025, from 0.1000: the 13th press (0.0675)
    // leaves it open, the 14th (0.0650, the window's top; 0.0600 … 0.0650 finish it) finishes it
    { steps: [FRESH(SA), ['set', 'mm-sa-L', 0.25], ['click', 'mm-sa-go'], RUNS(1), ['set', 'mm-sa-amp', 10], ['click', 'mm-sa-go'], RUNS(2),
        ['set', 'mm-sa-amp', 25], ['click', 'mm-sa-go'], RUNS(3),
        // P3-R2-01: the model handle swept from c₂ = 0.100 across the window to the plot's floor finishes nothing
        ['drag', '(W,H,p)=>{const h=p.handle,o=[];for(let i=0;i<=80;i++)o.push([h.x,h.y+(p.plot.y1-h.y)*i/80]);return o;}'],
        NOT_YET(SA, 'coefficient', 'c₂ swept from 0.100 across the window, let go below it'), ['set', 'mm-sa-c2', 0.1],
        ...times(13, ['click', 'mm-sa-c2-dn']), NOT_YET(SA, 'coefficient', 'c₂ = 0.0675'), ['click', 'mm-sa-c2-dn']],
      band: { slider: 'mm-sa-amp', values: [2, 30] } }] },
];
