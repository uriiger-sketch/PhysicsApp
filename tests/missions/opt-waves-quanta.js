// Mission recipes (tests/check_missions.js): optics -- waves, modern physics,
// quanta. Canvas points are in the sim's own drawing, W × H, as a phone lays
// it out.

// two sources: the point 40 px from the right edge where |r₂ − r₁| = want·λ
// (λ = 500 nm is 30 px, the sources 2 μm = 120 px apart: 60 px per μm)
const FIELD = want => `(W,H)=>{const sx=W*0.22,x=W-40,D=y=>Math.abs(Math.hypot(x-sx,y-H/2-60)-Math.hypot(x-sx,y-H/2+60))/30;` +
  `let lo=14,hi=H/2;for(let i=0;i<40;i++){const m=(lo+hi)/2;if(D(m)>${want})lo=m;else hi=m;}return [x,(lo+hi)/2];}`;

module.exports = [
  { sim: 'opt-waves.interference', missions: [
    // far from the sources the lines are wide apart: Δ within 0.12λ of 1.5λ is 9 px up or down there
    { steps: [['tap', FIELD(1.5)]], band: { drag: 0, r: 6 } },
    { steps: [['tap', FIELD(2)]], band: { drag: 0, r: 6 } },
    // |m| ≤ d/λ: with λ = 500 nm, only m = 0, ±1 from d = 0.5 to 0.9 μm
    { steps: [['set', 'int-d', 0.7]], band: { slider: 'int-d', values: [0.5, 0.9] } }] },
];
