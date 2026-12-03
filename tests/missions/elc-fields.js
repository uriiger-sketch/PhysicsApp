// Mission recipes (tests/check_missions.js): electrostatics -- charges and
// fields, motion in a field. Canvas points are in the sim's own drawing, W × H,
// as a phone lays it out.

// the electroscope (a phone's layout): the rod opens at (0.22 W, 170), the knob
// is at (0.74 W, 96); the rod is "near" within 150 px of it
const ROD0 = 'W*0.22,170', NEAR = 'W*0.74-100,140', FAR = '40,400';

module.exports = [
  { sim: 'elc-charge.elc-basics', missions: [
    { steps: [['drag', `W=>[[${ROD0}],[${NEAR}]]`], ['click', 'scope-touch']],
      band: { open: 'a procedure: the rod brought to the knob, and a button' } },
    // near → earth on → (the charge flows for a moment) → earth off → far
    { steps: [['drag', `W=>[[${ROD0}],[${NEAR}]]`], ['click', 'scope-ground'], ['wait', 0.6], ['click', 'scope-ground'],
        ['drag', `W=>[[${NEAR}],[${FAR}]]`]],
      band: { open: 'a procedure: four steps in their order' } },
    // charged by contact (−2.5 nC), the rod taken away, flipped (+5 nC) and brought back slowly
    { steps: [['drag', `W=>[[${ROD0}],[${NEAR}]]`], ['click', 'scope-touch'], ['drag', `W=>[[${NEAR}],[${FAR}]]`], ['wait', 0.3],
        ['click', 'scope-flip'], ['drag', `W=>[[${FAR}],[W*0.74-60,130]]`, { ms: 30 }]],
      band: { open: 'a procedure: the leaves close as any rod of the other sign comes near (66 … 157 px from the knob)' } }] },
];
