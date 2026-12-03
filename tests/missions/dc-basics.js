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

  { sim: 'dc-basics.dc-power', missions: [
    // twice the opening 12 V on the same 6 Ω is the slider's end stop, 24 V
    { steps: [['set', 'pw-V', 24]], band: { open: 'an end stop: twice the opening 12 V is the top of the slider, 24 V, on the opening 6 Ω' } },
    // 36 W within 2.5 W on the hint's 9 Ω: 17.5 … 18.5 V (34.0 … 38.0 W), 3 of the slider's 47 positions
    { steps: [['set', 'pw-R', 9], ['set', 'pw-V', 18]], band: { slider: 'pw-V', values: [17.5, 18.5] } },
    // from the learner's reset: 3600 J at the opening 24 W is 150 s of the meter, 2.5 s of the sim's clock
    { steps: [['click', 'pw-reset'], ['until', DONE('dc-basics.dc-power', 2), 15]],
      band: { open: 'a procedure: the meter zeroed, then one watt-hour (2.5 s at the opening 24 W, its clock 60 times as fast, as the canvas says)' } }] },
];
