// Mission recipes (tests/check_missions.js): magnetism -- electromagnetic
// induction. Canvas points are in the sim's own drawing, W × H, as a phone
// lays it out.

// Faraday (a phone's layout: 0.42 m across the canvas, the coil at 0.58 W, the
// magnet on y = 110, opening 19 cm left of the coil): the magnet dragged from
// where it opens to `cm` centimetres right of the coil's centre, and held there
// an answer to the question under the canvas (a move that asks one first runs once it is answered)
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];
// a mission of the simulation on the screen is finished (to wait for a slow approach)
const DONE = (key, i) => `state.missions&&state.missions['${key}']&&state.missions['${key}']['${i}']`;
const FD = cm => `(W,H)=>{const s=W/0.42,X0=W*0.58,x0=X0+Math.max(Math.max(-0.33,(10-X0)/s+0.04),-0.19)*s;return [[x0,110],[X0+${cm}*s/100,110]];}`;

module.exports = [
  { sim: 'mag-induction.mag-flux', missions: [
    // Φ = 0 at θ = 90° only; let go within 9° of it (or of 270°) and the loop catches parallel to B
    { steps: [['set', 'mgx-th', 90]], band: { slider: 'mgx-th', values: [81, 99] } },
    { steps: [['set', 'mgx-th', 150]], band: { open: 'a threshold: any tilt that shows a negative flux, 100° … 260° (81–99° and 261–279° catch at Φ = 0)' } },
    // BA = 10 mWb at the defaults: B halved at θ = 0° (a slider of 19 positions); θ = 60° is the other way
    { steps: [['set', 'mgx-B', 0.25]], band: { slider: 'mgx-B', values: [0.25, 0.25] } }] },

  { sim: 'mag-induction.mag-faraday', missions: [
    // its centre let go anywhere inside the 3 cm coil (±13 px of the canvas, ±9 of the screen), and left there
    // (or "leave the magnet inside the coil", a button that asks first what the needle will do)
    { steps: [['drag', FD(0), { hold: 0.3 }], ['wait', 1]], band: { drag: 0, r: 6, axis: 'x' } },
    // the pole crossing the coil at 0.4 m/s with 500 turns: about 0.5 V (200 turns: 0.21 V)
    { steps: [['set', 'mgy-N', 500], ['click', 'mgy-auto'], ['wait', 1.5]],
      band: { open: 'a threshold: |ε| > 300 mV -- more turns (from about 300 at 0.4 m/s), a faster automatic motion, or a faster hand' } },
    { steps: [['click', 'mgy-flip'], ['click', 'mgy-auto'], ['wait', 1.5]],
      band: { open: 'a procedure: the magnet flipped, then brought in (by hand or by the automatic motion)' } }] },

  { sim: 'mag-induction.mag-lenz', missions: [
    // "bring the magnet in" (0.5 m/s, after its question): the ring is pushed off some 2 cm
    { steps: [['click', 'mgn-push'], ANSWER(2), ['wait', 1.5]], band: { open: 'a procedure: the magnet brought in, by the button or by hand, fast enough to push the ring 4 mm' } },
    { steps: [['click', 'mgn-push'], ANSWER(2), ['wait', 1.5], ['click', 'mgn-pull'], ANSWER(2), ['wait', 1]],
      band: { open: 'a procedure: the magnet taken away from the ring, while the induced current is 0.3 A or more' } },
    { steps: [['click', 'mgn-flip'], ['click', 'mgn-push'], ANSWER(2), ['wait', 1.5]], band: { open: 'a procedure: flipped, then brought in' } },
    { steps: [['click', 'mgn-cut'], ['click', 'mgn-push'], ANSWER(2), ['wait', 1.5]],
      band: { open: 'a procedure: the ring cut, the magnet moved (0.1 m/s or faster) within 8 cm of it' } }] },

  { sim: 'mag-induction.mag-motional', missions: [
    // v_t = FR/B²L² = 2.00 m/s: B = 1 T and F = 0.2 N, then R = 2.5 Ω (sliders of 19, 21 and 20 positions);
    // there the time constant MR/B²L² is 1 s, and v is within 0.1 m/s of v_t after 3 s
    // (at the defaults R = 2.5 Ω alone gives it too, with 4 s: 12 s)
    { steps: [['set', 'mgv-B', 1], ['set', 'mgv-F', 0.2], ['set', 'mgv-R', 2.5], ['click', 'mgv-go'], ['until', DONE('mag-induction.mag-motional', 0), 15]],
      band: { slider: 'mgv-R', values: [2.5, 2.5] } },
    // at 1 T, v_t = 0.4 m/s and the time constant 0.8 s: within 2% of v_t after about 3 s
    { steps: [['set', 'mgv-B', 1], ['click', 'mgv-go'], ['until', DONE('mag-induction.mag-motional', 1), 15]],
      band: { open: 'a procedure: the force on, and a wait until v is within 2% of v_t (Fv and I²R then agree to 2%)' } }] },
];
