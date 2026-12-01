// Mission recipes (tests/check_missions.js): mechanics -- momentum, energy,
// oscillations, gravitation.
// Canvas points are in the sim's own drawing, W × H, as a phone lays it out.
const P = "document.getElementById('sim-canvas')._probe()";   // what the sim tells of itself
module.exports = [
  { sim: 'momentum.momentum-def', missions: [
    // p = mv = 12 kg·m/s twice: 2 kg × 6 m/s, then 4 kg × 3 m/s
    { steps: [['set', 'mom-mass', 2], ['set', 'mom-vel', 6], ['wait', 0.2], ['set', 'mom-mass', 4], ['set', 'mom-vel', 3], ['wait', 0.2]],
      band: { slider: 'mom-vel', values: [3, 3] } },
    // the wall's impulse is 2mv = 40 kg·m/s for 4 kg × 5 m/s; the ball reaches a wall within 2 s
    { steps: [['set', 'mom-mass', 4], ['set', 'mom-vel', 5], ['until', P + '.kick40', 12]],
      band: { slider: 'mom-vel', values: [5, 5] } }] },
];
