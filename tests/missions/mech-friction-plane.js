// Mission recipes (tests/check_missions.js): mechanics -- gravity, friction, the
// spring force, statics, motion in a plane.
// Canvas points are in the sim's own drawing, W × H, as a phone lays it out.
const Q = 'document.getElementById("sim-canvas")._probe()';   // what a sim says of itself
// spring-force: the mass, pulled from its rest at x = 0 to z metres (a phone's layout)
const SF = z => `W=>{const E=W*0.52,P=(W-34-E)/0.22;return [[E,150],[E+${z / 2}*P,150],[E+${z}*P,150]];}`;
module.exports = [
  { sim: 'forces2.gravity-force', missions: [
    // one tap on the banner drops all six balls; the Moon's lands last, after 1.57 s
    { steps: [['tap', 'W=>[W/2,25]'], ['until', Q + '.race', 20]],
      band: { open: 'a procedure: one tap on the banner, and the six balls land' } },
    // W = 1.62 m within 8 N of 98 N: 56 … 65 kg
    { steps: [['set', 'gf-m', 60]], band: { slider: 'gf-m', values: [56, 65] } }] },

  { sim: 'forces2.static-friction', missions: [
    // μₛN = 0.55 × 3 × 9.8 = 16.17 N: a push that holds from 14 N up, or one that breaks it loose up to 18.5 N
    { steps: [['set', 'sft-F', 16]], band: { slider: 'sft-F', values: [14, 18.5] } },
    // sliding; μₖN = 12.13 N: a slider let go of from 10 to 14 N settles on 12.0 N, and the speed holds for 1 s
    { steps: [['set', 'sft-F', 22], ['wait', 0.4], ['set', 'sft-F', 12], ['until', Q + '.steady>1.05', 20]],
      band: { slider: 'sft-F', values: [10, 14] } },
    // μₛg = 5.39 m/s²: riding along from 5.0, or just slipping up to 5.7
    { steps: [['click', 'sft-scene'], ['set', 'sft-a', 5.2], ['wait', 0.3]], band: { slider: 'sft-a', values: [5, 5.7] } },
    { steps: [['click', 'sft-scene'], ['set', 'sft-a', 3], ['wait', 1.5], ['set', 'sft-a', -6], ['until', Q + '.slipFwd>0.45', 20]],
      band: { open: 'a threshold: any braking harder than μₛg (5.4 … 6 m/s²) while the truck moves' } }] },

  { sim: 'forces2.kinetic-friction', missions: [
    // 6 m/s, then 12 m/s on the same floor: 4.8 m and 19.3 m
    { steps: [['set', 'kf-v0', 6], ['click', 'kf-launch'], ['until', Q + '.runs===1', 20],
        ['set', 'kf-v0', 12], ['click', 'kf-launch'], ['until', Q + '.runs===2', 20]],
      band: { open: 'a comparison: any speed and its double, in either order (a slider of 19 positions, nine such pairs)' } },
    // 5 kg, then 10 kg or more, at the same 4 m/s
    { steps: [['set', 'kf-v0', 4], ['click', 'kf-launch'], ['until', Q + '.runs===1', 20],
        ['set', 'kf-mass', 10], ['click', 'kf-launch'], ['until', Q + '.runs===2', 20]],
      band: { slider: 'kf-mass', values: [10, 15] } }] },

  { sim: 'forces2.friction-combined', missions: [
    // 20°, 5 kg, μ = 0.45: W∥ + μₛN = 16.76 + 20.72 = 37.48 N; 36 N holds, 38 and 40 N have just broken it loose
    { steps: [['set', 'fc-F', 36]], band: { slider: 'fc-F', values: [36, 40] } },
    // fₛ = W∥ − F = 0.76 N at 16 N
    { steps: [['set', 'fc-F', 16]],
      band: { slider: 'fc-F', values: [16, 16], exact: 'the friction vanishes: at the next positions, 14 and 18 N, it is 2.8 and 1.2 N' } },
    // down the slope against a push of 2 N: from 27° on
    { steps: [['set', 'fc-F', 2], ['set', 'fc-theta', 40], ['until', Q + '.mDown', 20]],
      band: { slider: 'fc-theta', values: [27, 70] } }] },

  { sim: 'forces2.spring-force', missions: [
    // the mass to +10 cm, back to rest (↺), then to −10 cm: the marks catch it within 9 px of the canvas
    { steps: [['drag', SF(0.1), { hold: 0.2 }], ['click', 'sf-reset'], ['drag', SF(-0.1), { hold: 0.2 }]],
      band: { drag: 2, r: 6, axis: 'x' } },
    // F = k × 0.10 m: 14.5, 15 and 15.5 N
    { steps: [['set', 'sf-k', 150], ['click', 'sf-reset'], ['drag', SF(0.1), { hold: 0.2 }]],
      band: { slider: 'sf-k', values: [145, 155] } }] },

  { sim: 'statics.torque', missions: [
    // the arrow's head, dragged round onto the bar's line: within 10 px of it (and anywhere under it) the force lies along the bar
    { steps: [['drag', '(W,H,q)=>{const ax=q.PX+q.r*q.PPM,L=28+q.F*2.1,t=q.th*Math.PI/180;return [[ax+Math.cos(t)*L,q.PY-Math.sin(t)*L],[ax+L,q.PY-40],[ax+L,q.PY]];}']],
      band: { drag: 0, r: 6 } },
    // τ = r·F·sinθ: 0.30 × 30 × sin 90° = 9.0, then 20 N at 0.43 … 0.47 m (8.6 … 9.4 N·m)
    { steps: [['set', 'tq-th', 90], ['set', 'tq-F', 20], ['set', 'tq-r', 0.45]], band: { slider: 'tq-r', values: [0.43, 0.47] } }] },

  { sim: 'statics.equilibrium', missions: [
    // the load, dragged from 3 m to the middle: N(A) − N(B) = 300 − 150·x(P), within 15 N from 1.9 to 2.1 m
    { steps: [['drag', '(W,H,q)=>[[q.X0+q.xp*q.PPM,q.BY-30],[q.X0+2.5*q.PPM,q.BY-30],[q.X0+2*q.PPM,q.BY-30]]']],
      band: { drag: 0, r: 6, axis: 'x' } },
    // support B to 2.5 m, the load to the far end: N(A) = −140 N; it lifts with B anywhere up to 3.1 m
    { steps: [['set', 'bm-xp', 4], ['set', 'bm-xb', 2.5]], band: { slider: 'bm-xb', values: [1.5, 3.1] } }] },

  { sim: 'statics.center-mass', missions: [
    // μₛ = 0.8 > w/h = 0.6: it falls over from arctan 0.6 = 31° on, shown over 2.1 s
    { steps: [['set', 'cm-mu', 0.8], ['set', 'cm-th', 35], ['until', Q + '.didTop', 20]], band: { slider: 'cm-th', values: [31, 55] } },
    // μₛ = 0.4 < w/h: it slides from arctan 0.4 = 21.8° on, shown over 2.8 s
    { steps: [['set', 'cm-th', 30], ['until', Q + '.didSl', 20]], band: { slider: 'cm-th', values: [22, 55] } }] },
];
