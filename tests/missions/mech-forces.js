// Mission recipes (tests/check_missions.js): mechanics, chapters ב–ד -- vectors,
// forces, Newton's laws. Canvas points are in the sim's own drawing, W × H, as
// a phone lays it out.
// wait until mission i of a sim is finished (a hold, a coast, a run that takes its own time)
const DONE = (key, i, sec) => ['until', "!!(state.missions['" + key + "']||{})['" + i + "']", sec || 8];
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

  { sim: 'forces.inertia', missions: [
    // a finger held for a second left of the block pushes it right; then it coasts for 2.5 s
    { steps: [['set', 'friction', 0], ['drag', 'W=>[[W/2-80,280],[W/2-80,281]]', { hold: 1 }], DONE('forces.inertia', 0, 8)],
      band: { open: 'a procedure: one push on the smooth floor (μ = 0 is the slider\'s end), then 2.5 s of coasting' } },
    // μmg = 0.2 × 5 × 9.8 = 9.8 N: from 9 to 11 N the velocity changes by less than 0.5 m/s in 2 s
    { steps: [['click', 'in-hold'], ['wait', 1.5], ['set', 'in-F', 10], DONE('forces.inertia', 1, 8)],
      band: { slider: 'in-F', values: [9, 11] } },
    { steps: [['drag', 'W=>[[W/2-80,280],[W/2-80,281]]', { hold: 1 }]],
      band: { open: 'a procedure: pushed on the rough floor and let go, the block slows down' } }] },

  { sim: 'forces.n3-law', missions: [
    // B (30 kg) made the pusher of A (60 kg); the push lasts 0.29 s, shown 3× slower
    { steps: [['click', 'n3-who'], ['click', 'n3-push'], DONE('forces.n3-law', 0, 6)],
      band: { open: 'a choice: the lighter skater as the pusher (B, 30 kg, pushes A, 60 kg)' } },
    // equal impulses: |vB/vA| = mA/mB = 60/20 = 3 (the masses go by 5 kg: 55/20 is 2.75, 65/20 is 3.25)
    { steps: [['set', 'n3-mB', 20], ['click', 'n3-push'], DONE('forces.n3-law', 1, 6)],
      band: { slider: 'n3-mB', values: [20, 20] } },
    // aA = F/mA within 0.2 m/s² of 4 on the 60 kg skater: 230 … 250 N
    { steps: [['set', 'n3-F', 240], ['click', 'n3-push'], DONE('forces.n3-law', 2, 6)],
      band: { slider: 'n3-F', values: [230, 250] } }] },

  { sim: 'forces.force-types', missions: [
    // touching the spring's slider switches the spring on: 200 × 0.05 = 10 N to the left, held by fₛ to the right
    { steps: [['set', 'ft-x', 0.05]], band: { open: 'a choice: the spring on (any stretch), the push off or weaker than it' } },
    // the rope's button on the canvas (a phone's two buttons a row: the second row, its right one)
    { steps: [['tap', 'W=>{const bw=Math.min((W-20)/2-6,150),tw=2*(bw+6)-6,y0=490-3*33-6;return [(W-tw)/2+bw+6+bw/2,y0+33+14];}'], ['wait', 0.2]],
      band: { open: 'a choice: the rope switched on, its T·sin30° = 10 N carries part of the weight' } },
    // μₛN = 0.5 × 39.2 = 19.6 N: any push from 20 N up
    { steps: [['set', 'ft-F', 25], ['wait', 0.2]], band: { slider: 'ft-F', values: [20, 40] } }] },

  { sim: 'forces.tension', missions: [
    // up at 2 m/s² for 0.8 s (1.6 m/s, 0.64 m of the 2.7 m to the top), then braking on the way up
    { steps: [['set', 'ten-ea', 2], ['wait', 0.8], ['set', 'ten-ea', -2], ['wait', 0.2]],
      band: { open: 'a procedure: any acceleration up, then any braking while the car still rises' } },
    { steps: [['set', 'ten-ea', -9.8], ['wait', 0.2]],
      band: { open: 'the slider\'s end: a = −g is its end stop, and only there is T = 0 (at −9.6 m/s² the string still holds 0.6 N)' } },
    // 3 kg and 5 kg released: the run lasts 1.0 s, the mission asks for 0.3 s of it
    { steps: [['click', 'ten-launch'], DONE('forces.tension', 2, 6)],
      band: { open: 'a procedure: any two different masses, released' } }] },

  { sim: 'forces.normal-force', missions: [
    // the hand's slider in whole newtons: 18 … 22 N on the flat surface
    { steps: [['set', 'nf-F', 20], ['wait', 0.2]], band: { slider: 'nf-F', values: [18, 22] } },
    // any pull up, from 1 N to the whole weight (the slider stops at −20 N for the 4 kg block)
    { steps: [['set', 'nf-F', -8], ['wait', 0.2]], band: { slider: 'nf-F', values: [-20, -1] } },
    // N = mg·cosθ within 3% of mg of mg/2: cosθ from 0.47 to 0.53, θ = 58° … 61°
    { steps: [['set', 'nf-theta', 60], ['wait', 0.2]], band: { slider: 'nf-theta', values: [58, 61] } }] },

  { sim: 'newton2.n2-law', missions: [
    // μ = 0.2 (friction 9.8 N), 20 N from the middle for 0.8 s (1.6 m/s), then 5 N: ΣF = −4.8 N while it still moves right
    { steps: [['set', 'n2-mu', 0.2], ['click', 'n2-reset'], ['wait', 0.8], ['set', 'n2-F', 5], ['wait', 0.2]],
      band: { open: 'a procedure: any F below the friction (5 N, 0 N or a pull) while the block still moves right' } },
    // at the default 20 N, from the middle (the opening run ends at the wall, a = 0 there): 10 or 10.5 kg
    { steps: [['set', 'mass', 10], ['click', 'n2-reset'], ['wait', 0.3]], band: { slider: 'mass', values: [10, 10.5] } },
    // μ = 0.2 and 5 kg, then F in its steps of 5 N: 25 N gives 3.04 m/s²
    { steps: [['set', 'n2-mu', 0.2], ['set', 'n2-F', 25], ['click', 'n2-reset'], ['wait', 0.3]], band: { slider: 'n2-F', values: [25, 25] } }] },

  { sim: 'newton2.n2-apps', missions: [
    // θ = 30°, μ = 0.3: up 1.68 m in 0.67 s, then back down (tan30° > 0.3)
    { steps: [['click', 'inc-push'], DONE('newton2.n2-apps', 0, 8)],
      band: { open: 'a procedure: one push up a rough slope (μ ≥ 0.1) steep enough to slide back' } },
    // θ = 37° (36 … 38), μ = 0.2, v₀ within 0.25 m/s of 7.6: up 3.9 m (4.2 m at 7.8 m/s and 36°, short of the stop)
    { steps: [['set', 'inc-theta', 37], ['set', 'inc-mu', 0.2], ['set', 'inc-v0', 7.6], ['click', 'inc-push'], DONE('newton2.n2-apps', 1, 8)],
      band: { slider: 'inc-v0', values: [7.4, 7.8] } },
    // μ = 0.3: arctan μ = 16.7°, held from 16° down; within 3° of it: 14°, 15°, 16°
    { steps: [['set', 'inc-theta', 15], ['click', 'inc-push'], DONE('newton2.n2-apps', 2, 8)],
      band: { slider: 'inc-theta', values: [14, 16] } }] },

  { sim: 'newton2.n2-atwood', missions: [
    // 3 kg and 5 kg released: the run lasts 1.4 s, the mission asks for 0.3 s of it
    { steps: [['click', 'atw-launch'], DONE('newton2.n2-atwood', 0, 6)],
      band: { open: 'a procedure: any two different masses, released' } },
    // m₂ = 3m₁: 3 kg and 9 kg (the masses go by 0.5 kg, twenty positions: 8.5 kg gives 4.69 m/s²)
    { steps: [['set', 'atw-m2', 9], ['click', 'atw-launch'], DONE('newton2.n2-atwood', 1, 6)],
      band: { slider: 'atw-m2', values: [9, 9] } },
    // the section's 4 kg and 6 kg, released from rest: m₂ passes 2 m after 1.43 s
    { steps: [['set', 'atw-m1', 4], ['set', 'atw-m2', 6], ['click', 'atw-launch'], DONE('newton2.n2-atwood', 2, 8)],
      band: { slider: 'atw-m2', values: [6, 6] } }] },
];
