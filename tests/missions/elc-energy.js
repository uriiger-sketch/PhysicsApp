// Mission recipes (tests/check_missions.js): electrostatics -- potential
// energy, capacitors. Canvas points are in the sim's own drawing, W × H, as a
// phone lays it out.
const UP = "document.getElementById('sim-canvas').__up()";    // the pair: x1, x2, cy, PXC (px per cm), r (m), released
// the pair: charge i (1 or 2) dragged along the ruler to `to`, a function of the pair (u)
const SOLVED = (key, i) => `((state.missions||{})['${key}']||{})['${i}']`;
// the dielectric slab, taken by its middle at insertion f0 and dragged to f1 (beyond 0 … 1 it stops at the end)
const SLAB = (f0, f1) => `W=>{const PR=W*0.59,S=W*0.38,x=f=>PR-S*f+S/2,y=500*0.285;return [[x(${f0}),y],[x((${f0}+${f1})/2),y],[x(${f1}),y]];}`;
// the comparison's yellow line, dragged from r0 to r1 (metres) on the axis from 52 px to W − 16, 60 cm long
const LINE = (r0, r1) => `W=>{const X=r=>52+(W-68)*r/0.6;return [[X(${r0}),200],[X((${r0}+${r1})/2),200],[X(${r1}),200]];}`;
const PAIR = (i, to) => `(W,H,q,cv)=>{const u=cv.__up(),x=u.x${i},X=(${to})(u,W);return [[x,u.cy],[(x+X)/2,u.cy],[X,u.cy]];}`;

module.exports = [
  { sim: 'elc-energy.elc-upair', missions: [
    // U < 0: either charge's sign turned (q₂ from −0.5 to −5 μC, 10 of the 21 positions)
    { steps: [['set', 'up-q2', -3]], band: { slider: 'up-q2', values: [-5, -0.5] } },
    // from 30 cm to 15 cm: let go within 12 px of r/2 and the charge settles on it
    { steps: [['drag', PAIR(2, 'u=>u.x1+(u.x2-u.x1)/2')]], band: { drag: 0, r: 6 } },
    // mission 2's hint first (far apart, one charge at the end of the ruler, then half
    // the distance), then the release: the pair is centred and flies apart from 17.5 cm
    { steps: [['drag', PAIR(1, '()=>0')], ['drag', PAIR(2, 'u=>u.x1+(u.x2-u.x1)/2')], ['click', 'up-release'],
        ['until', '!' + UP + '.released', 10]],
      band: { open: 'a procedure: a like pair released, anywhere on the ruler' } },
    { steps: [['set', 'up-q2', -3], ['click', 'up-release'], ['until', '!' + UP + '.released', 10]],
      band: { open: 'a procedure: an unlike pair released' } }] },

  { sim: 'elc-energy.elc-sphere', missions: [
    // the probe (at 40 cm) dragged into the metal (R = 20 cm, 81 px of a phone's axis): to 10 cm
    { steps: [['drag', `W=>{const X=r=>46+(W-60)*r/0.75;return [[X(0.40),150],[X(0.25),150],[X(0.10),150]];}`]], band: { drag: 0, r: 6 } },
    // a threshold, R ≥ 2·(the smallest R at this Q), on a slider of 29 positions: 10 cm, then 20 cm or more
    { steps: [['set', 'sph-R', 10], ['wait', 0.2], ['set', 'sph-R', 20]], band: { slider: 'sph-R', values: [20, 30] } },
    // a threshold: kQ/R² > 3 MV/m with Q = 3 μC below R = 9.5 cm
    { steps: [['set', 'sph-R', 9]], band: { slider: 'sph-R', values: [2, 9] } }] },

  { sim: 'elc-energy.elc-plates', missions: [
    // a threshold, d ≤ half its largest value at this V: from 8 cm to 4 cm or less (5 of 13 positions)
    { steps: [['set', 'elc-d', 8], ['wait', 0.2], ['set', 'elc-d', 4]], band: { slider: 'elc-d', values: [2, 4] } },
    // a hit, ½(eV/md)(L/v₀)² > d/2: at d = 4 cm and 20×10⁶ m/s, from V = 253 V
    { steps: [['set', 'elc-V', 300], ['click', 'pl-launch'], ['until', "document.getElementById('sim-canvas').__pl.hit", 10]],
      band: { slider: 'elc-V', values: [260, 400] } },
    // two buttons; the proton crosses the plates in 3.5 s
    { steps: [['click', 'pl-part'], ['click', 'pl-launch'], ['until', SOLVED('elc-energy.elc-plates', 2), 10]],
      band: { open: 'a procedure: two buttons' } }] },

  { sim: 'elc-energy.elc-capacitor', missions: [
    // a threshold, V_max/V_min ≥ 3 on one capacitor: from 6 V to 18 V or more (7 of 24 positions)
    { steps: [['set', 'elc-cV', 6], ['wait', 0.2], ['set', 'elc-cV', 24]], band: { slider: 'elc-cV', values: [18, 24] } },
    // a threshold, d ≥ 1.95 × the gap at disconnection: the blue plate (18 px per mm) dragged
    // from 4 mm to 9 mm, in the middle of 8 … 10 mm (36 px of the canvas)
    { steps: [['click', 'cap-disc'], ['drag', `W=>{const x=d=>W*0.30+d*18;return [[x(4),193],[x(6.5),193],[x(9),193]];}`]],
      band: { drag: 1, r: 6, axis: 'x' } },
    // a threshold, d ≤ 0.51 × the widest gap while connected: from 4 mm to 2 mm or less
    { steps: [['set', 'elc-cd', 2]], band: { slider: 'elc-cd', values: [1, 2] } }] },

  { sim: 'elc-energy.elc-network', missions: [
    // V₁/V₂ = C₂/C₁ = 3 in series: on the 0.5 μF grid only the exact pairs (2 and 6 μF …) come within 1%;
    // 23 positions, 9.7 px each on a phone's 213 px track
    { steps: [['click', 'net-mode'], ['set', 'net-c2', 6]],
      band: { slider: 'net-c2', values: [6, 6], exact: 'three times: the next positions, 5.5 and 6.5 μF, give 2.75 and 3.25' } },
    // 1/C₁ + 1/C₂ = 1/2: the pairs (2.5, 10), (3, 6), (4, 4), (6, 3), (10, 2.5) -- and nothing else within 0.02 μF
    { steps: [['click', 'net-mode'], ['set', 'net-c1', 3], ['set', 'net-c2', 6]],
      band: { slider: 'net-c2', values: [6, 6], exact: '2 μF: the next positions give 1.94 and 2.05 μF' } },
    // there and back between the modes, at one set of capacitors and battery
    { steps: [['click', 'net-mode'], ['wait', 0.3], ['click', 'net-mode']], band: { open: 'a procedure: two presses of one button' } }] },

  { sim: 'elc-energy.elc-dielectric', missions: [
    // the slab (0.38 W wide) taken by its middle and pushed past the end of the gap, where it stops (f = 1)
    { steps: [['drag', SLAB(0, 1.1)]], band: { drag: 0, r: 6 } },
    // disconnected with the slab out, κ = 4 (one position of 15), the slab pushed all the way in: V = 3 V
    { steps: [['set', 'di-k', 6], ['click', 'di-mode'], ['set', 'di-k', 4], ['drag', SLAB(0, 1.1)]], band: { drag: 3, r: 6 } },
    // in, disconnected, out: both ends are end stops
    { steps: [['drag', SLAB(0, 1.1)], ['click', 'di-mode'], ['drag', SLAB(1, -0.1)]], band: { drag: 2, r: 6 } }] },

  { sim: 'elc-energy.elc-compare', missions: [
    // the line (at 10 cm, 82%) taken back to 5.58 cm, where E = 90% of σ/2ε₀: let go within 12 px and it settles there
    { steps: [['drag', LINE(0.10, 0.0558)]], band: { drag: 0, r: 6 } },
    // a threshold: past 47.5 cm the sheet gives more than half of kQ/r² (the axis ends at 60 cm): to 54 cm
    { steps: [['drag', LINE(0.10, 0.54)]], band: { drag: 0, r: 6 } },
    // the potential view, the line into the sphere (R = 5 cm): to 2.5 cm
    { steps: [['click', 'cmp-v'], ['drag', LINE(0.10, 0.025)]], band: { drag: 1, r: 6 } }] },
];
