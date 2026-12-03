// Mission recipes (tests/check_missions.js): electrostatics -- potential
// energy, capacitors. Canvas points are in the sim's own drawing, W × H, as a
// phone lays it out.
const UP = "document.getElementById('sim-canvas').__up()";    // the pair: x1, x2, cy, PXC (px per cm), r (m), released
// the pair: charge i (1 or 2) dragged along the ruler to `to`, a function of the pair (u)
const PAIR = (i, to) => `(W,H,q,cv)=>{const u=cv.__up(),x=u.x${i},X=(${to})(u,W);return [[x,u.cy],[(x+X)/2,u.cy],[X,u.cy]];}`;

module.exports = [
  { sim: 'elc-energy.elc-upair', missions: [
    // U < 0: either charge's sign turned (q₂ from −0.5 to −5 μC, 10 of the 21 positions)
    { steps: [['set', 'up-q2', -3]], band: { slider: 'up-q2', values: [-5, -0.5] } },
    // from 30 cm to 15 cm: let go within 12 px of r/2 and the charge settles on it
    { steps: [['drag', PAIR(2, 'u=>u.x1+(u.x2-u.x1)/2')]], band: { drag: 0, r: 6 } },
    // mission 2's hint first (far apart, one charge at the end of the ruler, then half
    // the distance), then the release: the pair is centred and flies apart from 17.5 cm
    { steps: [['drag', PAIR(1, '()=>0')], ['drag', PAIR(2, 'u=>u.x1+(u.x2-u.x1)/2')], ['click', 'up-release'],
        ['until', '!' + UP + '.released', 10]],
      band: { open: 'a procedure: a like pair released, anywhere on the ruler' } },
    { steps: [['set', 'up-q2', -3], ['click', 'up-release'], ['until', '!' + UP + '.released', 10]],
      band: { open: 'a procedure: an unlike pair released' } }] },
];
