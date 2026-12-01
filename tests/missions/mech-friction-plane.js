// Mission recipes (tests/check_missions.js): mechanics -- gravity, friction, the
// spring force, statics, motion in a plane.
// Canvas points are in the sim's own drawing, W × H, as a phone lays it out.
// An 'until' step is given a function, not a string: the page's own security
// policy lets no string be evaluated there.
const probe = () => document.getElementById('sim-canvas')._probe();
module.exports = [
  { sim: 'forces2.gravity-force', missions: [
    // one tap on the banner drops all six balls; the Moon's lands last, after 1.57 s
    { steps: [['tap', 'W=>[W/2,25]'], ['until', () => document.getElementById('sim-canvas')._probe().race, 20]],
      band: { open: 'a procedure: one tap on the banner, and the six balls land' } },
    // W = 1.62 m within 8 N of 98 N: 56 … 65 kg
    { steps: [['set', 'gf-m', 60]], band: { slider: 'gf-m', values: [56, 65] } }] },
];
