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

  { sim: 'forces2.static-friction', missions: [
    // μₛN = 0.55 × 3 × 9.8 = 16.17 N: a push that holds from 14 N up, or one that breaks it loose up to 18.5 N
    { steps: [['set', 'sft-F', 16]], band: { slider: 'sft-F', values: [14, 18.5] } },
    // sliding; μₖN = 12.13 N: a slider let go of from 10 to 14 N settles on 12.0 N, and the speed holds for 1 s
    { steps: [['set', 'sft-F', 22], ['wait', 0.4], ['set', 'sft-F', 12], ['until', () => document.getElementById('sim-canvas')._probe().steady > 1.05, 20]],
      band: { slider: 'sft-F', values: [10, 14] } },
    // μₛg = 5.39 m/s²: riding along from 5.0, or just slipping up to 5.7
    { steps: [['click', 'sft-scene'], ['set', 'sft-a', 5.2], ['wait', 0.3]], band: { slider: 'sft-a', values: [5, 5.7] } },
    { steps: [['click', 'sft-scene'], ['set', 'sft-a', 3], ['wait', 1.5], ['set', 'sft-a', -6], ['until', () => document.getElementById('sim-canvas')._probe().slipFwd > 0.45, 20]],
      band: { open: 'a threshold: any braking harder than μₛg (5.4 … 6 m/s²) while the truck moves' } }] },

  { sim: 'forces2.kinetic-friction', missions: [
    // 6 m/s, then 12 m/s on the same floor: 4.8 m and 19.3 m
    { steps: [['set', 'kf-v0', 6], ['click', 'kf-launch'], ['until', () => document.getElementById('sim-canvas')._probe().runs === 1, 20],
        ['set', 'kf-v0', 12], ['click', 'kf-launch'], ['until', () => document.getElementById('sim-canvas')._probe().runs === 2, 20]],
      band: { open: 'a comparison: any speed and its double, in either order (a slider of 19 positions, nine such pairs)' } },
    // 5 kg, then 10 kg or more, at the same 4 m/s
    { steps: [['set', 'kf-v0', 4], ['click', 'kf-launch'], ['until', () => document.getElementById('sim-canvas')._probe().runs === 1, 20],
        ['set', 'kf-mass', 10], ['click', 'kf-launch'], ['until', () => document.getElementById('sim-canvas')._probe().runs === 2, 20]],
      band: { slider: 'kf-mass', values: [10, 15] } }] },

  { sim: 'forces2.friction-combined', missions: [
    // 20°, 5 kg, μ = 0.45: W∥ + μₛN = 16.76 + 20.72 = 37.48 N; 36 N holds, 38 and 40 N have just broken it loose
    { steps: [['set', 'fc-F', 36]], band: { slider: 'fc-F', values: [36, 40] } },
    // fₛ = W∥ − F = 0.76 N at 16 N
    { steps: [['set', 'fc-F', 16]],
      band: { slider: 'fc-F', values: [16, 16], exact: 'the friction vanishes: at the next positions, 14 and 18 N, it is 2.8 and 1.2 N' } },
    // down the slope against a push of 2 N: from 27° on
    { steps: [['set', 'fc-F', 2], ['set', 'fc-theta', 40], ['until', () => document.getElementById('sim-canvas')._probe().mDown, 20]],
      band: { slider: 'fc-theta', values: [27, 70] } }] },
];
