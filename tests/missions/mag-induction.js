// Mission recipes (tests/check_missions.js): magnetism -- electromagnetic
// induction. Canvas points are in the sim's own drawing, W × H, as a phone
// lays it out.

module.exports = [
  { sim: 'mag-induction.mag-flux', missions: [
    // Φ = 0 at θ = 90° only; let go within 9° of it (or of 270°) and the loop catches parallel to B
    { steps: [['set', 'mgx-th', 90]], band: { slider: 'mgx-th', values: [81, 99] } },
    { steps: [['set', 'mgx-th', 150]], band: { open: 'a threshold: any tilt that shows a negative flux, 100° … 260° (81–99° and 261–279° catch at Φ = 0)' } },
    // BA = 10 mWb at the defaults: B halved at θ = 0° (a slider of 19 positions); θ = 60° is the other way
    { steps: [['set', 'mgx-B', 0.25]], band: { slider: 'mgx-B', values: [0.25, 0.25] } }] },
];
