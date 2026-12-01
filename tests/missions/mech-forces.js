// Mission recipes (tests/check_missions.js): mechanics, chapters ב–ד -- vectors,
// forces, Newton's laws. Canvas points are in the sim's own drawing, W × H, as
// a phone lays it out.
// vectors-basic: the origin, 40 px to a unit; A = (3, 1) and B = (1, −2) at the start (y up)
const VB = 'const CX=Math.round(W/2-40),CY=176,U=40;';
// vec-ops: the origin; A = (90, −40) px and B = (50, 60) px from it at the start (y down)
const VO = 'const CX=W*0.45,CY=490*0.54;';
// vec-components on a phone: the origin, 36 px to a unit; the tip starts at (2.75, 1.75)
const VC = 'const U=36,CX=W/2,CY=60+4*U+10;';
// fbd on a phone: the book (1 kg) taken from its shelf to the hook under the scale
const HANG = ['drag', 'W=>[[Math.max(32,W*0.09),400],[W*0.56-40,330],[W*0.56,300]]'];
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

  { sim: 'vectors.vec-ops', missions: [
    // B's tip (50, 60 px from the origin) put on A's (90, −40): within 9 px it is put exactly there
    { steps: [['click', 'vo-sub'], ['drag', 'W=>{' + VO + 'return [[CX+50,CY+60],[CX+90,CY-40]];}']],
      band: { drag: 1, r: 6 } },
    // B turned to (32, 72), perpendicular to A: within 9 px of that line it is put on it
    { steps: [['click', 'vo-dot'], ['drag', 'W=>{' + VO + 'return [[CX+50,CY+60],[CX+32,CY+72]];}']],
      band: { drag: 1, r: 6 } },
    { steps: [['click', 'vo-scalar'], ['set', 'vo-scalar', -0.5]], band: { slider: 'vo-scalar', values: [-0.5, -0.5] } }] },

  { sim: 'vectors.vec-components', missions: [
    // the tip let go beside (−3, 2): within 10 px it settles on it
    { steps: [['drag', 'W=>{' + VC + 'return [[CX+2.75*U,CY-1.75*U],[CX-3*U,CY-2*U]];}']], band: { drag: 0, r: 6 } },
    { steps: [['click', 'vc-ref']], band: { open: 'a choice: the button that measures the angle from the y axis' } },
    // let go beside (2.5, 2.5), between whole points: within 9 px of the line Ax = Ay it settles on the line
    { steps: [['drag', 'W=>{' + VC + 'return [[CX+2.75*U,CY-1.75*U],[CX+2.5*U,CY-2.5*U]];}']], band: { drag: 0, r: 6 } }] },

  { sim: 'forces.force-intro', missions: [
    { steps: [HANG, ['wait', 1.6]], band: { open: 'a procedure: any body on the hook, the extra force at its 0' } },
    // the book weighs 9.8 N: the scale reads zero from F = W up
    { steps: [HANG, ['set', 'fbd-F', 12]], band: { slider: 'fbd-F', values: [9.8, 25] } },
    // T = W − F within 1 N of 1.5 W = 14.7 N
    { steps: [HANG, ['set', 'fbd-F', -4.9]], band: { slider: 'fbd-F', values: [-5.9, -3.9] } }] },
];
