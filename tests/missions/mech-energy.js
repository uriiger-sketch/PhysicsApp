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

  { sim: 'energy.power', missions: [
    // t = mgh/P = 4900/P for the 50 kg crate: 5.21 s at 940 W, 4.80 s at 1020 W
    { steps: [['set', 'pw-P', 980], ['click', 'pw-go'], ['until', P + '.fin', 12]], band: { slider: 'pw-P', values: [940, 1020] } },
    // 50 kg at 500 W takes 9.8 s; 100 kg takes 10.2 s at 960 W and 9.42 s at 1040 W
    { steps: [['click', 'pw-go'], ['until', P + '.fin', 16], ['set', 'pw-m', 100], ['set', 'pw-P', 1000], ['click', 'pw-go'], ['until', P + '.fin', 16]],
      band: { slider: 'pw-P', values: [960, 1040] } },
    // v = P/mg = P/1470 for the 150 kg crate: 0.95 m/s at 1400 W, 1.05 m/s at 1540 W
    { steps: [['set', 'pw-m', 150], ['set', 'pw-P', 1480], ['click', 'pw-go'], ['until', P + '.fin', 16]], band: { slider: 'pw-P', values: [1400, 1540] } }] },

  { sim: 'gravitation.grav-law', missions: [
    { steps: [['set', 'gf-r', 2], ['wait', 0.8]],
      band: { slider: 'gf-r', values: [2, 2], exact: 'a quarter of the weight is r = 2R: at 1.75R it is a third, at 2.25R a fifth' } },
    // g = 9.8/r²: 1.09 m/s² at 3R, 0.93 m/s² at 3.25R
    { steps: [['set', 'gf-r', 3], ['wait', 0.8]], band: { slider: 'gf-r', values: [3, 3.25] } },
    // ten times the mass, at one distance: from 5 kg to anything from 50 kg up
    { steps: [['set', 'gf-m', 5], ['set', 'gf-m', 50], ['wait', 0.2]], band: { slider: 'gf-m', values: [50, 100] } }] },
];
