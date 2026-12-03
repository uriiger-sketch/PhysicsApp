// Mission recipes (tests/check_missions.js): circuits -- basics (current,
// Ohm's law, power) and networks (series, parallel, mixed, switches). Canvas
// points are in the sim's own drawing, W × H, as a phone lays it out.

// a mission of the open section, finished (the waits below are for it)
const DONE = (key, i) => `!!((state.missions||{})['${key}']||{})['${i}']`;

module.exports = [
  { sim: 'dc-basics.dc-current', missions: [
    // A = 2.0 mm² (four times the thin 0.5 mm²) within 0.1: 3 of the slider's 36 positions
    { steps: [['set', 'dcc-A', 2]], band: { slider: 'dcc-A', values: [1.9, 2.1] } },
    // counted from the learner's reset: 10 C at 2 A is 5 s of the sim's clock
    { steps: [['click', 'dcc-reset'], ['until', DONE('dc-basics.dc-current', 1), 15]],
      band: { open: 'a procedure: the counters zeroed, then 10 C counted (5 s at the default 2 A, 2 s at 5 A)' } },
    // twice the opening 2 A within 0.2 A: 5 of the slider's 46 positions
    { steps: [['set', 'dcc-I', 4]], band: { slider: 'dcc-I', values: [3.8, 4.2] } }] },
];
