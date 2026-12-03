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
];
