// Mission recipes (tests/check_missions.js): electrostatics -- charges and
// fields, motion in a field. Canvas points are in the sim's own drawing, W × H,
// as a phone lays it out.

// the electroscope (a phone's layout): the rod opens at (0.22 W, 170), the knob
// is at (0.74 W, 96); the rod is "near" within 150 px of it
const ROD0 = 'W*0.22,170', NEAR = 'W*0.74-100,140', FAR = '40,400';
// Coulomb: charge i (1, 2, 3) dragged along the rail to `cm` centimetres right of q₁
// (or, with a negative `cm`, left of q₂); the sim reports where everything is (__clb)
const RAIL = (i, cm) => `(W,H,q,cv)=>{const c=cv.__clb(),x=[0,c.x1,c.x2,c.x3][${i}],to=${cm}>0?c.x1+${cm}*c.PXC:c.x2+${cm}*c.PXC;return [[x,c.cy],[to,c.cy]];}`;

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

  { sim: 'elc-charge.elc-coulomb', missions: [
    { steps: [['set', 'elc-q1', 5], ['set', 'elc-q2', 1]], band: { open: 'a threshold: one charge at least 4 times the other (sliders of 21 positions)' } },
    // q₂ let go at 10, 20 and 30 cm from q₁: three measurements, the farthest three times the nearest
    { steps: [['drag', RAIL(2, 10)], ['drag', RAIL(2, 20)], ['drag', RAIL(2, 30)]],
      band: { open: 'a procedure: three distances, one at least twice another' } },
    // the rail of a phone ends 10 cm right of q₂, and the balance point is r₁·√(q₃/q₁) = r₁ from it:
    // q₁ brought to 8 cm from q₂, then q₃ let go within 9 px of 8 cm right of q₂ settles there (ΣF = 0)
    { steps: [['click', 'clb-three'], ['drag', RAIL(1, -8)], ['drag', `(W,H,q,cv)=>{const c=cv.__clb();return [[c.x3,c.cy],[c.x2+8*c.PXC,c.cy]];}`]],
      band: { drag: 2, r: 6, axis: 'x' } }] },
];
