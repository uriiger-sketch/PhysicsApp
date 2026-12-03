// Mission recipes (tests/check_missions.js): magnetism -- fields and forces.
// Canvas points are in the sim's own drawing, W × H, as a phone lays it out.

const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas

// the bar magnet: s = W/0.6 px per metre about (W/2, 206.8); the compass opens at (0, 7.5 cm)
const MG = (x, y) => `W*0.5+(${x})*W/0.6,206.8-(${y})*W/0.6`;
const COMPASS = MG(0, 0.075);

module.exports = [
  { sim: 'mag-field.mag-magnets', missions: [
    { steps: [['click', 'mgm-cut'], ANSWER(2)], band: { open: 'a button, once its question is answered' } },
    // on the axis 6 cm left of the S pole (x = −10 cm): the needle points into S within 15°
    // anywhere 8.5 px around it (the target is 46 px long and 24 px tall)
    { steps: [['drag', `W=>[[${COMPASS}],[${MG(-0.1, 0)}]]`]], band: { drag: 0, r: 6 } },
    // m = 1 A·m² and Earth's 30 μT north: a neutral point at (−10.09, 13.35) cm; let go
    // within 12 px of it, the compass settles there (|B| < 2 μT is only 2 px around it)
    { steps: [['click', 'mgm-earth'], ['drag', `W=>[[${COMPASS}],[${MG(-0.10087, 0.13352)}]]`]], band: { drag: 1, r: 6 } }] },
];
