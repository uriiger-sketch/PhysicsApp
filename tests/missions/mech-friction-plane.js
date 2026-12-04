// Mission recipes (tests/check_missions.js): mechanics -- gravity, friction, the
// spring force, statics, motion in a plane.
// Canvas points are in the sim's own drawing, W × H, as a phone lays it out.
const Q = 'document.getElementById("sim-canvas")._probe()';   // what a sim says of itself
// A drag's options ({hold}, {keep}) are written twice: the runner's header gives them as the step's third
// item, and the runner reads them from its fourth.
const HELD = { hold: 0.2 }, KEPT = { keep: true };
// projectile: the target is drawn afresh (15 … 45 m) each time the sim opens, so the recipe aims as a
// learner does, by the landing point drawn before the shot. From the ground R = v₀²·sin2θ/g.
//   AIM(1): the speed and angle that land nearest the target;
//   AIM(2): the speed at which the target is hit at two angles, each by the widest run of positions --
//           the lower angle's middle is set, and its mirror 90° − θ kept for the second shot.
const AIM = n => `(()=>{const T=${Q}.target,R=(v,a)=>v*v*Math.sin(2*a*Math.PI/180)/9.8,
  set=(id,x)=>{const e=document.getElementById("inp-"+id);e.value=x;e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new Event("change",{bubbles:true}));};
  let b=null;
  for(let v=5;v<=35;v++){
    if(${n}===1){for(let a=30;a<=45;a++){const m=Math.abs(R(v,a)-T);if(!b||m<b.m)b={v,a,m};}}
    else{const run=[];for(let a=10;a<=41;a++)if(Math.abs(R(v,a)-T)<=1.9)run.push(a);
      if(run.length&&(!b||run.length>b.n))b={v,a:run[Math.floor(run.length/2)],n:run.length};}}
  set("proj-v0",b.v);set("proj-angle",b.a);window.__mirror=90-b.a;})()`;
const MIRROR = '(()=>{const e=document.getElementById("inp-proj-angle");e.value=window.__mirror;e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new Event("change",{bubbles:true}));})()';
// circular: the puck, taken round the circle and held L seconds of the lap before the place where a cut
// begins to hit the target (the tangent ahead comes within the hit radius of it). At v = 4 m/s on R = 2 m
// the lap turns 2 rad/s, and the hitting stretch lasts Tw = 0.32 … 0.39 s, by where the target was drawn.
// The finger lifts, 0.08 s go by in the runner, then the recipe's wait, then the cut: L is set so that a
// wait of 0.10 … 0.35 s lies in the middle of the stretch.
const HOLD = `(W,H,q)=>{const T=q.target,d=Math.hypot(T.x,T.y),al=Math.atan2(T.y,T.x),R=q.R,S=Math.hypot(q.px-q.cx,q.py-q.cy)/R,
  s=al-Math.acos((R-q.hitR)/d),e=al-Math.acos((R+q.hitR)/d),Tw=(e-s)/2,L=0.20-(Tw-0.25)/2,hold=s-2*L,
  th=q.th+0.06,D=((hold-th+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,n=Math.max(1,Math.ceil(Math.abs(D)/1)),pts=[];
  for(let i=0;i<=n;i++){const a=th+D*i/n;pts.push([q.cx+R*S*Math.cos(a),q.cy-R*S*Math.sin(a)]);}return pts;}`;
// (the finger comes down where the slowed puck will be a tenth of a second on, and goes round in few
// stretches: the runner places each point with a call of its own, and the puck does not wait)
// spring-force: the mass, pulled from its rest at x = 0 to z metres (a phone's layout)
const SF = z => `W=>{const E=W*0.52,P=(W-34-E)/0.22;return [[E,150],[E+${z / 2}*P,150],[E+${z}*P,150]];}`;
const RECIPES = [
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
    // at the roughest floor, μₛ = 0.9 (the truck's slider ended at 6 m/s², and from μₛ = 0.65 up the crate
    // never slipped): μₛg = 8.82 m/s² (within 0.5), riding along from 8.4, or just slipping up to 9.3 --
    // 10 of the slider's 191 (at the opening μₛ = 0.55, 4.9 … 5.8: 10 too)
    { steps: [['set', 'sft-mu', 0.9], ['click', 'sft-scene'], ['set', 'sft-a', 8.6], ['wait', 0.3]], band: { slider: 'sft-a', values: [8.4, 9.3] } },
    { steps: [['set', 'sft-mu', 0.9], ['click', 'sft-scene'], ['set', 'sft-a', 3], ['wait', 1.5], ['set', 'sft-a', -9.5], ['until', Q + '.slipFwd>0.45', 20]],
      band: { open: 'a threshold: any braking harder than μₛg (0.98 … 8.82 m/s², by μₛ) up to the slider\'s 9.5, while the truck moves' } }] },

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
    { steps: [['drag', SF(0.1), HELD, HELD], ['click', 'sf-reset'], ['drag', SF(-0.1), HELD, HELD]],
      band: { drag: 2, r: 6, axis: 'x' } },
    // F = k × 0.10 m: 14.5, 15 and 15.5 N
    { steps: [['set', 'sf-k', 150], ['click', 'sf-reset'], ['drag', SF(0.1), HELD, HELD]],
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

  { sim: 'planar.projectile', missions: [
    // a hit is a landing within 2 m of the target. For every target one of v₀'s 31 positions hits at 45°
    // (for 43 m: at 44° or 46°), and at the speed whose longest range just reaches it, 11 or more of the angle's 111
    { steps: [['eval', AIM(1)], ['click', 'proj-launch'], ['until', Q + '.hits>0', 20]],
      band: { open: 'an aim, by the landing point drawn before the shot: a coarse speed slider (31 positions, at least one hits), then 11 positions or more of the angle' } },
    // the same target at θ and at 90° − θ: at the best speed each angle has 6 positions or more (5.4% of its travel)
    { steps: [['eval', AIM(2)], ['click', 'proj-launch'], ['until', Q + '.hits===1&&!' + Q + '.fly', 20],
        ['eval', MIRROR], ['click', 'proj-launch'], ['until', Q + '.twoAng', 20]],
      band: { open: 'two hits 8° or more apart on a target drawn afresh each time: at the best speed, 6 positions or more of the angle for each' } },
    // beside the dropped twin, from 20 m: a shot within 3° of level is fired level, and the two land together
    { steps: [['set', 'proj-h', 20], ['click', 'proj-twin'], ['set', 'proj-angle', 0], ['click', 'proj-launch'], ['until', Q + '.sameT', 20]],
      band: { slider: 'proj-angle', values: [-3, 3] } }] },

  { sim: 'planar.circular', missions: [
    // the first cut of a visit answers the prediction (asked once); tied again, the puck is slowed, taken round to
    // its place before the target, set back to 4 m/s and let go -- and the string is cut 0.10 … 0.35 s later
    // (0.5 s at the ½ pace)
    { steps: [['eval', '(()=>{const o=document.querySelector("#app .sk-predict .sk-opt");if(o)o.click();})()'], ['until', '!' + Q + '.cut', 20], ['set', 'circ-v', 1],
        ['drag', HOLD, KEPT, KEPT], ['set', 'circ-v', 4], ['lift'], ['wait', 0.22], ['click', 'circ-cut'], ['until', Q + '.hits>0', 12]],
      band: { time: 6, window: [0.10, 0.35] } },
    // 4 m/s has been there since the sim opened; 8 m/s, held for half a second: F = mv²/R is four times as large
    { steps: [['wait', 0.8], ['set', 'circ-v', 8], ['wait', 0.8]], band: { slider: 'circ-v', values: [8, 8] } },
    // T = 2πR/v on R = 2 m: 2.09 s at 6 m/s, 1.93 s at 6.5 m/s
    { steps: [['set', 'circ-v', 6]], band: { slider: 'circ-v', values: [6, 6.5] } }] },
];
// Every replay starts from a mission that is not finished. The runner clears the record and renders the
// section again; for the 60 ms and more until the page starts the new sim, the old one is still running,
// with the mission finished in it, and writes the record back -- and the replays at the ends of a band
// would then pass whatever they did (a finger 30 px off the mark "finished" too). So each recipe begins by
// clearing the record once more, when only the fresh sim is left. A band's step index counts from the
// recipe as it is written above.
module.exports = RECIPES.map(r => ({ sim: r.sim, missions: r.missions.map(m => {
  const band = Object.assign({}, m.band);
  if (band.drag !== undefined) band.drag++;
  if (band.time !== undefined) band.time++;
  return { steps: [['eval', `(()=>{if(state.missions)delete state.missions[${JSON.stringify(r.sim)}];})()`]].concat(m.steps), band };
}) }));
