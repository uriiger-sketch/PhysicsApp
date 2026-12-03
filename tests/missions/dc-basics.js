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

  { sim: 'dc-basics.dc-resistance', missions: [
    // 0.25 A within 0.025 A through the opening 12 Ω: 2.7 … 3.3 V, 7 of the slider's 121 positions
    { steps: [['set', 'ohm-V', 3]], band: { slider: 'ohm-V', values: [2.7, 3.3] } },
    { steps: [['set', 'ohm-V', 12]], band: { open: 'a threshold: any 6 V of the scale on one resistor (from the opening 6 V to an end stop)' } },
    // the lamp's R/R₀ = 1 + 0.9 I² reaches 1.25 at I = 0.53 A: from 7.9 V up on 12 Ω (1.30 at 9 V)
    { steps: [['click', 'ohm-mode'], ['set', 'ohm-V', 9]], band: { open: 'a threshold: R ≥ 1.25 R₀, from 8.0 V to 12 V on the opening 12 Ω' } }] },
];
