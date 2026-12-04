// Mission recipes (tests/check_missions.js): mechanics, chapter א -- kinematics.
// Canvas points are in the sim's own drawing, W × H, as a phone lays it out.
const X20 = (gl, pad) => `W=>{const X=x=>${gl}+(x+10)*(W-${pad})/20;`;   // an axis of −10…+10 m from gl, W−pad wide
module.exports = [
  { sim: 'kinematics.distance-time', missions: [
    // the ball taken to +3 m and held there for 2.4 s by a finger that wobbles a pixel and a half
    { steps: [['drag', X20(66, 102) + 'const a=[[X(0),120],[X(3),120]];for(let i=0;i<24;i++)a.push([X(3)+(i%2?2:0),120]);return a;}', { ms: 100 }]],
      band: { open: 'the ball stands anywhere, for 2 s' } },
    { steps: [['drag', X20(66, 102) + 'return [[X(0),120],[X(4),120],[X(1),120]];}', { ms: 60 }]],
      band: { open: 'a threshold: s at least twice |Δx|' } },
    { steps: [['drag', X20(66, 102) + 'return [[X(-8),120],[X(-3),120]];}', { ms: 170, hold: 0.1 }]],
      band: { open: 'any move to the right, left of −1 m' } }] },

  { sim: 'kinematics.const-velocity', missions: [
    { steps: [['set', 'cv-v', -2], ['wait', 1.3]], band: { slider: 'cv-v', values: [-10, -0.5] } },
    // crosses x = 0 at −x₀/v: −8/2 = 4 s, −7/2 = 3.5 s
    { steps: [['set', 'cv-v', 2], ['set', 'cv-x0', -8], ['wait', 4.4]], band: { slider: 'cv-x0', values: [-8, -7] } },
    { steps: [['set', 'cv-v', 0], ['wait', 1.3]],
      band: { slider: 'cv-v', values: [0, 0], exact: 'a horizontal line is v = 0: at ±0.5 m/s the line climbs' } }] },

  { sim: 'kinematics.avg-instant-vel', missions: [
    // once Δt has shrunk by itself (3.1 s after ▶), P₁ sits on P₀: it is taken from P₀'s right and left at P₀
    { steps: [['click', 'ai-reset'], ['wait', 3.6], ['drag', 'W=>{const X=t=>62+t*(W-84)/5;return [[X(1.2)+7,200],[X(1.2)+1,200]];}']],
      band: { open: 'a threshold: P₁ anywhere up to P₀' } },
    // v = 2k·t₀ = 6 m/s at t₀ = 2 s
    { steps: [['drag', 'W=>{const X=t=>62+t*(W-84)/5;return [[X(1.2)-3,200],[X(2),200]];}']], band: { drag: 0, r: 6, axis: 'x' } },
    // k = 1; P₀ to 1 s, then P₁ (beside it) to 2 s
    { steps: [['set', 'ai-k', 1], ['click', 'ai-reset'], ['wait', 3.6],
        ['drag', 'W=>{const X=t=>62+t*(W-84)/5;return [[X(1.2)-4,200],[X(1),200]];}'],
        ['drag', 'W=>{const X=t=>62+t*(W-84)/5;return [[X(1)+7,200],[X(2),200]];}']],
      band: { drag: 4, r: 6, axis: 'x' } }] },

  { sim: 'kinematics.acceleration', missions: [
    { steps: [['set', 'acc-v0', -2], ['set', 'acc-a', -2], ['wait', 1.4]], band: { slider: 'acc-a', values: [-10, -0.5] } },
    { steps: [['set', 'acc-v0', 4], ['set', 'acc-a', -3], ['wait', 1.9]], band: { open: 'any v₀ and a of opposite signs' } },
    // from rest x = ½at²: 10 m after 2.11, 2.00 and 1.91 s
    { steps: [['set', 'acc-v0', 0], ['set', 'acc-a', 5], ['wait', 2.5]], band: { slider: 'acc-a', values: [4.5, 5.5] } }] },

  { sim: 'kinematics.freefall', missions: [
    // h = v₀²/2g = 14²/19.6 = 10.0 m
    { steps: [['set', 'v0', 14], ['click', 'throw'], ['wait', 1.8]], band: { slider: 'v0', values: [14, 14] } },
    // the scrubber on the graphs, put down beside the top (v = 0 at half the flight)
    { steps: [['click', 'throw'], ['wait', 0.6], ['drag', 'W=>{const SW=Math.round(W*0.42),GX=SW+28,GW=W-GX-12;return [[GX+GW*0.25,120],[GX+GW*0.5,120]];}', { hold: 0.3 }]],
      band: { drag: 2, r: 6, axis: 'x' } },
    { steps: [['set', 'ff-m', 0.5], ['click', 'throw'], ['wait', 4.1], ['set', 'ff-m', 5], ['click', 'throw'], ['wait', 4.1]],
      band: { slider: 'ff-m', values: [5, 10] } }] },
];
