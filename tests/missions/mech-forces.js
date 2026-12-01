// Mission recipes (tests/check_missions.js): mechanics, chapters ב–ד -- vectors,
// forces, Newton's laws. Canvas points are in the sim's own drawing, W × H, as
// a phone lays it out.
// vectors-basic: the origin, 40 px to a unit; A = (3, 1) and B = (1, −2) at the start (y up)
const VB = 'const CX=Math.round(W/2-40),CY=176,U=40;';
module.exports = [
  { sim: 'vectors.vec-intro', missions: [
    // A's tip taken round its own circle, 40° of it
    { steps: [['drag', 'W=>{' + VB + 'const R=Math.hypot(120,40),a0=Math.atan2(-40,120),p=[];for(let i=0;i<=8;i++){const a=a0-i*5*Math.PI/180;p.push([CX+R*Math.cos(a),CY+R*Math.sin(a)]);}return p;}']],
      band: { drag: 0, r: 6 } },
    // B = (−2.5, −1): A + B = (0.5, 0), shorter than either
    { steps: [['drag', 'W=>{' + VB + 'return [[CX+U,CY+2*U],[CX-2.5*U,CY+U]];}']],
      band: { open: 'a threshold: any B that leaves the sum shorter than both' } },
    // B's tip to −A = (−3, −1): within 9 px it is put exactly there
    { steps: [['drag', 'W=>{' + VB + 'return [[CX+U,CY+2*U],[CX-3*U,CY+U]];}']],
      band: { drag: 0, r: 6 } }] },
];
