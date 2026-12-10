// Mission recipes (tests/check_missions.js): optics -- waves, modern physics,
// quanta. Canvas points are in the sim's own drawing, W × H, as a phone lays
// it out.

// two sources: the point 40 px from the right edge where |r₂ − r₁| = want·λ
// (λ = 500 nm is 30 px, the sources 2 μm = 120 px apart: 60 px per μm)
const FIELD = want => `(W,H)=>{const sx=W*0.22,x=W-40,D=y=>Math.abs(Math.hypot(x-sx,y-H/2-60)-Math.hypot(x-sx,y-H/2+60))/30;` +
  `let lo=14,hi=H/2;for(let i=0;i<40;i++){const m=(lo+hi)/2;if(D(m)>${want})lo=m;else hi=m;}return [x,(lo+hi)/2];}`;
// Young's slits: a marker (on the screen at L metres) dragged from one height
// to another, in mm on the screen (16 mm are 0.44 H); yOf is the exact height
// of the order m. The markers open at −0.5 and +4.5 spacings (2.5 mm at the
// defaults: −1.25 mm and 11.25 mm).
const MARK = (L, from, to) => `(W,H)=>{const nw=W<520,a=(nw?50:84)+(nw?70:140),x=a+(${L}-0.5)/2.5*(W-(nw?54:80)-a)+20,` +
  `y=mm=>Math.round(H*0.47)-mm*H*0.44/16;return [[x,y(${from})],[x,y(${to})]];}`;
// the single slit's detector (at W − 52), dragged from where it opens (0.15 H
// below the centre) to the m-th minimum of a slit a mm wide at 500 nm: a
// screen 1 m away, 5 mm are 0.28 H
const DET = (a, m) => `(W,H)=>{const Le=1000*H*0.28/5;return [[W-52,H/2+0.15*H],[W-52,H/2+Math.tan(Math.asin(${m}*500e-6/${a}))*Le]];}`;
// the thin film's marker, dragged along the strip from t = 300 nm (where it
// opens) to t nm: the strip is a √t scale from 34 px to H − 30
const FILM = t => `(W,H)=>{const x=Math.max(10,W*0.04)+Math.min(110,W*0.24)/2,y=t=>34+(H-64)*Math.sqrt(t/1000);return [[x,y(300)],[x,y(${t})]];}`;
// the grating's detector on the arc (radius RA about the grating), dragged from
// 20°, where it opens, to `deg` degrees
const ARC = deg => `(W,H)=>{const nw=W<520;let gX=Math.round(W*(nw?0.10:0.16));const RA=Math.min(W-gX-(nw?34:70),H*0.43);` +
  `if(!nw)gX=Math.round(Math.max(gX,W/2-RA*0.45));const cy=Math.round(H*0.47),P=a=>[gX+RA*Math.cos(a*Math.PI/180),cy+RA*Math.sin(a*Math.PI/180)];return [P(20),P(26),P(${deg})];}`;
const P = "document.getElementById('sim-canvas')._probe()";   // what the sim tells of itself
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas
const yOf = (m, lam, d, L) => { const s = m * lam / d; return L * s / Math.sqrt(1 - s * s) * 1e3; };

module.exports = [
  { sim: 'opt-waves.interference', missions: [
    // far from the sources the lines are wide apart: Δ within 0.12λ of 1.5λ is 9 px up or down there
    { steps: [['tap', FIELD(1.5)]], band: { drag: 0, r: 6 } },
    { steps: [['tap', FIELD(2)]], band: { drag: 0, r: 6 } },
    // |m| ≤ d/λ: with λ = 500 nm, only m = 0, ±1 from d = 0.5 to 0.9 μm
    { steps: [['set', 'int-d', 0.7]], band: { slider: 'int-d', values: [0.5, 0.9] } }] },

  { sim: 'opt-waves.youngs-slits', missions: [
    // a threshold: d ≤ 0.15 mm, 2 of the slider's 19 positions
    { steps: [['set', 'ys-d', 0.15]], band: { slider: 'ys-d', values: [0.1, 0.15] } },
    // the screen at 3 m: Δy = 5 mm, 63 px of the canvas; 0.15 of an order is 9.5 px.
    // A on m = −2, B on m = 3: five spacings across the centre
    { steps: [['set', 'ys-L', 3], ['drag', MARK(3, -1.25, yOf(-2, 500e-9, 0.3e-3, 3))], ['drag', MARK(3, 11.25, yOf(3, 500e-9, 0.3e-3, 3))]],
      band: { drag: 2, r: 6, axis: 'y' } },
    // d = 3a: the third order falls on the first zero of each slit's diffraction
    { steps: [['set', 'ys-a', 0.1], ['set', 'ys-L', 3], ['drag', MARK(3, 11.25, yOf(3, 500e-9, 0.3e-3, 3))]], band: { drag: 2, r: 6, axis: 'y' } }] },

  { sim: 'opt-waves.diffraction', missions: [
    // a threshold, 2y₁ ≥ 20 mm: a ≤ 0.05 mm at 500 nm, the slider's end stop and the two above it
    { steps: [['set', 'diff-a', 0.05]], band: { open: 'a threshold, 2y₁ ≥ 20 mm: a ≤ 0.05 mm, down to the end stop (a ≤ 0.07 mm in red)' } },
    // let go within 10 px of a minimum and the detector settles on it
    { steps: [['drag', DET(0.1, 1)]], band: { drag: 0, r: 6, axis: 'y' } },
    { steps: [['set', 'diff-a', 0.2], ['drag', DET(0.2, 2)]], band: { drag: 1, r: 6, axis: 'y' } }] },

  { sim: 'opt-waves.thin-film', missions: [
    // t ≤ 10 nm is the top 40 px of the strip, which ends there
    { steps: [['drag', FILM(4)]], band: { drag: 0, r: 6, axis: 'y' } },
    // λ₀ = 4nt within 30 nm of 530: t from 94 to 105 nm, 7 px of the strip --
    // let go within 10 px of the 100 nm mark and the marker settles on it (λ₀ = 532 nm)
    { steps: [['drag', FILM(100)]], band: { drag: 0, r: 6, axis: 'y' } },
    // R₅₅₀ within 0.5% of the quarter-wave minimum (1.41%): t from 72 to 128 nm
    { steps: [['click', 'tf-ar'], ['set', 'tf-thick', 100]], band: { slider: 'tf-thick', values: [72, 128] } }] },

  { sim: 'opt-waves.grating', missions: [
    { steps: [['click', 'gr-white']], band: { open: 'a button' } },
    // 700 nm, d shrunk from 1.5 μm past 2λ = 1.40 μm: anything below it
    { steps: [['set', 'gr-lambda', 700], ['set', 'gr-d', 1.39]], band: { slider: 'gr-d', values: [0.5, 1.39] } },
    { steps: [['set', 'gr-N', 30]], band: { slider: 'gr-N', values: [30, 50] } },
    // d = 1.25 μm (within 55 nm) and λ = 656 nm (within 8.5 nm); the detector let go
    // within 10 px of the line (θ₁ = 31.7°) settles on it
    { steps: [['set', 'gr-d', 1.25], ['set', 'gr-lambda', 656], ['drag', ARC(Math.asin(656 / 1250) * 180 / Math.PI)]], band: { drag: 2, r: 6 } }] },

  { sim: 'opt-modern.polarization', missions: [
    // the analyzer turns in steps of 5° (37 positions)
    { steps: [['set', 'pol-angle', 90]],
      band: { slider: 'pol-angle', values: [90, 90], exact: 'the light vanishes only crossed: at 85° and 95°, 0.38% of I₀ is left' } },
    { steps: [['set', 'pol-angle', 60]],
      band: { slider: 'pol-angle', values: [60, 60], exact: 'a quarter is cos²60°: at 55° a third passes, at 65° under a fifth' } },
    // the middle polarizer goes in at 45° once the question is answered: turned away, then back within 5°
    { steps: [['click', 'pol-mid'], ANSWER(2), ['set', 'pol-mid', 20], ['wait', 0.2], ['set', 'pol-mid', 45]], band: { slider: 'pol-mid', values: [40, 50] } }] },

  { sim: 'opt-modern.doppler', missions: [
    // λ = 550·√((1 − β)/(1 + β)) ≤ 420 nm from β = 0.263: 27% of c and up
    { steps: [['set', 'dop-v', 30]], band: { slider: 'dop-v', values: [27, 80] } },
    // z ≈ β within 5% at the left observer, the star receding from it: 1% to 9% of c
    // (it opens at 15%, off by 7.7%)
    { steps: [['set', 'dop-v', 5]], band: { slider: 'dop-v', values: [1, 9] } },
    // the classical z = β misses the relativistic one by more than 10% from β = 0.19
    { steps: [['set', 'dop-v', 30]], band: { slider: 'dop-v', values: [19, 80] } }] },

  { sim: 'opt-modern.lasers', missions: [
    // the threshold is 45%; the pump moves in steps of 5% (21 positions): 50% is the lowest with a beam
    { steps: [['set', 'laser-pump', 50]], band: { slider: 'laser-pump', values: [50, 50] } },
    { steps: [['set', 'laser-type', 514]], band: { open: 'a choice between three lasers' } },
    // the pump opens at 60%, above the threshold
    { steps: [['set', 'laser-type', 1064]], band: { open: 'a choice between three lasers, above the threshold' } }] },

  { sim: 'opt-quantum.photoelectric', missions: [
    // sodium, λ₀ = hc/W = 544 nm: from 514 nm (within 30 nm) to 542, on a slider of 2 nm steps
    { steps: [['set', 'pe-lam', 530]], band: { slider: 'pe-lam', values: [514, 542] } },
    // 300 nm (within 14 nm): V_s = 1.85 V; from there to 0.25 V above it, 6 of the 101 positions
    { steps: [['set', 'pe-lam', 300], ['set', 'pe-V', 2]], band: { slider: 'pe-V', values: [1.85, 2.1] } },
    // zinc, visible light, the intensity from 50% to 100%
    { steps: [['click', 'sk-pe-zn'], ['set', 'pe-lam', 450], ['set', 'pe-I', 100]], band: { open: 'a procedure: the intensity at least doubled, at one wavelength' } }] },

  { sim: 'opt-quantum.bohr', missions: [
    // it opens on 4 → 2: the red line is 3 → 2 (levels on sliders of 7 positions)
    { steps: [['set', 'bh-ni', 3], ['set', 'bh-nf', 2], ['click', 'bh-go']], band: { slider: 'bh-ni', values: [3, 3] } },
    { steps: [3, 4, 5, 6].flatMap(n => [['set', 'bh-ni', n], ['set', 'bh-nf', 2], ['click', 'bh-go']]),
      band: { open: 'a procedure: four jumps, each a choice of two levels on sliders of 7 positions' } },
    { steps: [['set', 'bh-ni', 1], ['set', 'bh-nf', 7], ['click', 'bh-go']], band: { slider: 'bh-nf', values: [7, 7] } }] },

  { sim: 'opt-quantum.radioactivity', missions: [
    // stop with 200 ± 12 left: by the law the sample (T½ = 3 s) takes 0.52 s from N = 212
    // to 188 (1 s of real time at its pace of ½). The decay is random, so the replay keeps
    // to the first 0.25 s of it (0.5 s at ½), counted from the top of the band: the
    // survivors of 212 are then 200 ± 3.4, and fewer than 188 are left once in 2500 samples
    // (from N = 210 and after 0.3 s it was once in 70, and the far end failed by chance).
    // It runs on a clock of ¼ (k), so that a loaded machine's late press costs a quarter
    // as much of the sim's time
    { steps: [['click', 'rd-go'], ['until', P + '.N<=212', 15], ['wait', 0.125], ['click', 'rd-pause']], band: { time: 2, window: [0, 0.25], k: 0.25 } },
    { steps: [['set', 'rd-T', 2], ['click', 'rd-go'], ['until', P + '.t>=6.1', 15]], band: { open: 'an event: the run passes t = 6 s, with T½ = 2 s' } },
    // two samples, each stopped at the half
    { steps: [['click', 'rd-go'], ['until', P + '.N<=212', 15], ['wait', 0.125], ['click', 'rd-pause'], ['click', 'rd-reset'],
      ['click', 'rd-go'], ['until', P + '.N<=212', 15], ['wait', 0.125], ['click', 'rd-pause']], band: { time: 7, window: [0, 0.25], k: 0.25 } }] },
];
