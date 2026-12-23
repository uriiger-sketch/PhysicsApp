// Mission recipes (tests/check_missions.js): mechanics -- momentum, energy,
// oscillations, gravitation.
// Canvas points are in the sim's own drawing, W × H, as a phone lays it out.
const P = "document.getElementById('sim-canvas')._probe()";   // what the sim tells of itself
const BOB = '(W,H,p)=>{const R=p.L*p.PX,a=';   // the pendulum: the string in pixels, and the angle the bob is taken to
const TRK = '(W,H,p)=>{const g=p.geo,X=f=>g.x0+f*g.xw,Y=h=>g.fy-h*g.ppm;';   // the energy track: a fraction of its length, a height in metres
module.exports = [
  { sim: 'momentum.momentum-def', missions: [
    // p = mv = 12 kg·m/s twice: 2 kg × 6 m/s, then 4 kg × 3 m/s
    { steps: [['set', 'mom-mass', 2], ['set', 'mom-vel', 6], ['wait', 0.2], ['set', 'mom-mass', 4], ['set', 'mom-vel', 3], ['wait', 0.2]],
      band: { slider: 'mom-vel', values: [3, 3] } },
    // the wall's impulse is 2mv = 40 kg·m/s for 4 kg × 5 m/s; the ball reaches a wall within 2 s
    { steps: [['set', 'mom-mass', 4], ['set', 'mom-vel', 5], ['until', P + '.kick40', 12]],
      band: { slider: 'mom-vel', values: [5, 5] } }] },

  { sim: 'energy.power', missions: [
    // t = mgh/P = 4900/P for the 50 kg crate: 5.21 s at 940 W, 4.80 s at 1020 W
    { steps: [['set', 'pw-P', 980], ['click', 'pw-go'], ['until', P + '.fin', 12]], band: { slider: 'pw-P', values: [940, 1020] } },
    // 50 kg at 500 W takes 9.8 s; 100 kg takes 10.2 s at 960 W and 9.42 s at 1040 W
    { steps: [['click', 'pw-go'], ['until', P + '.fin', 16], ['set', 'pw-m', 100], ['set', 'pw-P', 1000], ['click', 'pw-go'], ['until', P + '.fin', 16]],
      band: { slider: 'pw-P', values: [960, 1040] } },
    // v = P/mg = P/1470 for the 150 kg crate: 0.95 m/s at 1400 W, 1.05 m/s at 1540 W
    { steps: [['set', 'pw-m', 150], ['set', 'pw-P', 1480], ['click', 'pw-go'], ['until', P + '.fin', 16]], band: { slider: 'pw-P', values: [1400, 1540] } }] },

  { sim: 'gravitation.grav-law', missions: [
    { steps: [['set', 'gf-r', 2], ['wait', 0.8]],
      band: { slider: 'gf-r', values: [2, 2], exact: 'a quarter of the weight is r = 2R: at 1.75R it is a third, at 2.25R a fifth' } },
    // g = 9.8/r²: 1.09 m/s² at 3R, 0.93 m/s² at 3.25R
    { steps: [['set', 'gf-r', 3], ['wait', 0.8]], band: { slider: 'gf-r', values: [3, 3.25] } },
    // ten times the mass, at one distance: from 5 kg to anything from 50 kg up
    { steps: [['set', 'gf-m', 5], ['set', 'gf-m', 50], ['wait', 0.2]], band: { slider: 'gf-m', values: [50, 100] } }] },

  { sim: 'gravitation.orbits', missions: [
    // T = 2π√(r³/GM): 23.1 h at 41,200 km, 25.0 h at 43,400 km
    { steps: [['set', 'ob-r', 42.2], ['wait', 0.8]], band: { slider: 'ob-r', values: [41.2, 43.4] } },
    // v = √(GM/r), half of 7.77 km/s is 3.89: 3.98 km/s at 25,200 km, 3.79 km/s at 27,800 km
    { steps: [['set', 'ob-r', 26.4], ['wait', 0.8]], band: { slider: 'ob-r', values: [25.2, 27.8] } },
    // ten times the mass, in one orbit: from 100 kg to anything from 1000 kg up
    { steps: [['set', 'ob-m', 100], ['set', 'ob-m', 1000], ['wait', 0.2]], band: { slider: 'ob-m', values: [1000, 5000] } }] },

  { sim: 'gravitation.kepler', missions: [
    // T = a^1.5 years: 7.70 at 3.9 AU, 8.30 at 4.1 AU
    { steps: [['set', 'kp-a', 4], ['wait', 0.8]], band: { slider: 'kp-a', values: [3.9, 4.1] } },
    // (1 + e)/(1 − e) = 3 at e = 0.5; 2.64 at 0.45 and 3.44 at 0.55
    { steps: [['set', 'kp-e', 0.5], ['wait', 0.8]], band: { slider: 'kp-e', values: [0.5, 0.5] } },
    // e moved by 0.3 or more with a untouched: from 0.3 to anything from 0.6 up
    { steps: [['set', 'kp-e', 0.6], ['wait', 0.2]], band: { slider: 'kp-e', values: [0.6, 0.8] } }] },

  { sim: 'gravitation.grav-energy', missions: [
    // r_max = R/(1 − v₀²/v_esc²): 1.82R at 7.5 km/s, 2.16R at 8.2 km/s
    { steps: [['set', 'ge-v', 7.9], ['click', 'ge-go'], ['until', P + ".ph!=='fly'", 20]], band: { slider: 'ge-v', values: [7.5, 8.2] } },
    // v_esc = 11.19 km/s: everything from 11.2 km/s up escapes
    { steps: [['set', 'ge-v', 11.4], ['click', 'ge-go'], ['until', P + ".ph!=='fly'", 20]], band: { slider: 'ge-v', values: [11.2, 11.8] } },
    // the Moon: v_esc = 2.38 km/s, and its slider ends at 3 km/s
    { steps: [['click', 'sk-ge-moon'], ['set', 'ge-v', 2.4], ['click', 'ge-go'], ['until', P + ".ph!=='fly'", 20]], band: { slider: 'ge-v', values: [2.4, 2.5] } }] },

  { sim: 'momentum.momentum-cons', missions: [
    // the spring between 3 kg and 1 kg: |v₂/v₁| = m₁/m₂ = 3
    { steps: [['set', 'mc-m2', 1], ['click', 'mc-run'], ['until', P + ".st==='done'", 20]], band: { slider: 'mc-m2', values: [1, 1] } },
    // the section's problem: 3 kg at +6 m/s and 1 kg at −2 m/s, sticking (the other three sliders open there)
    { steps: [['click', 'mc-mode'], ['set', 'mc-m2', 1], ['click', 'mc-run'], ['until', P + '.stuck', 20], ['wait', 0.2]], band: { slider: 'mc-m2', values: [1, 1] } },
    { steps: [['click', 'mc-air'], ['click', 'mc-run'], ['until', P + ".st==='done'", 20]], band: { open: 'a procedure: the air off, carts of different masses released' } }] },

  { sim: 'momentum.collision', missions: [
    // Σp = 1×4 + 2×(−2) = 0, and the carts stick
    { steps: [['set', 'col-e', 0], ['set', 'col-m1', 1], ['click', 'col-run'], ['until', P + '.hit', 20], ['wait', 0.2]], band: { slider: 'col-m1', values: [1, 1] } },
    // 2 kg into 2 kg at rest: E_k after is (1 + e²)/2 of E_k before -- 50% at e = 0, 54.5% at e = 0.3
    { steps: [['set', 'col-m1', 2], ['set', 'col-v2', 0], ['set', 'col-e', 0], ['click', 'col-run'], ['until', P + '.hit', 20], ['wait', 0.2]],
      band: { slider: 'col-e', values: [0, 0.3] } },
    // equal masses, elastic: 4 and −2 m/s become −2 and 4 m/s
    { steps: [['set', 'col-m1', 2], ['click', 'col-run'], ['until', P + '.hit', 20], ['wait', 0.2]], band: { slider: 'col-m1', values: [2, 2] } }] },
  { sim: 'energy.kinetic', missions: [
    // the same F·d = 40 J for 2 kg and for any mass from twice that up
    { steps: [['click', 'ek-launch'], ['until', P + '.runs>=1', 20], ['set', 'ek-m', 4], ['click', 'ek-launch'], ['until', P + '.runs>=2', 20]],
      band: { slider: 'ek-m', values: [4, 10] } },
    // v ∝ √F over the same distance: 1.975 times at 39 N, 2.025 times at 41 N
    { steps: [['click', 'ek-launch'], ['until', P + '.runs>=1', 20], ['set', 'ek-F', 40], ['click', 'ek-launch'], ['until', P + '.runs>=2', 20]],
      band: { slider: 'ek-F', values: [39, 41] } },
    // the section's problem; the mass (2 kg) opens there
    { steps: [['set', 'ek-v0', 3], ['set', 'ek-d', 5], ['set', 'ek-F', 10], ['click', 'ek-launch'], ['until', P + '.runs>=1', 20]],
      band: { slider: 'ek-F', values: [9, 11] } }] },
  { sim: 'energy.potential', missions: [
    // the reference line (grabbed beside its handle) taken 2 m up: the ball is below it at every bounce
    { steps: [['drag', '(W,H,p)=>[[p.SX1-25,p.refY],[p.SX1-25,p.GROUND_Y-2*p.PX]]'], ['wait', 1.2]],
      band: { open: 'a threshold: the line anywhere above the ball' } },
    // the ball as it opens falls 3.15 m; the line goes up 1.5 m; the ball is lifted to that height again
    { steps: [['until', P + '.drops>=1', 10], ['drag', '(W,H,p)=>[[p.SX1-25,p.refY],[p.SX1-25,p.GROUND_Y-1.5*p.PX]]'],
        ['drag', '(W,H,p)=>[[p.ballX,p.FLOOR_POS-2*p.PX],[p.ballX,p.FLOOR_POS-3.15*p.PX]]'], ['until', P + '.drops>=2', 10]],
      band: { drag: 2, r: 6, axis: 'y' } },
    // v = √(2gΔh) = 7 m/s after a fall of 2.5 m
    { steps: [['until', P + '.drops>=1', 10], ['drag', '(W,H,p)=>[[p.ballX,p.FLOOR_POS-1.5*p.PX],[p.ballX,p.FLOOR_POS-2.5*p.PX]]'], ['until', P + '.drops>=2', 10]],
      band: { drag: 1, r: 6, axis: 'y' } }] },
  // the track: handle k stands at x = k/8 of its length; the cart is taken through the rail at a point far from every handle
  { sim: 'energy.energy-cons', missions: [
    // the middle hill raised to 3.6 m (it stops at 3.8 m), the cart let go beyond the 4 m end
    { steps: [['drag', TRK + 'return [[X(0.5),Y(p.KN[4])],[X(0.5),Y(3.6)]];}'], ['drag', TRK + 'return [[X(0.19),Y(1.2)],[X(0.1),Y(3.2)],[X(0)-8,Y(4)-6]];}'],
        ['until', P + '.crossed', 20]],
      band: { open: 'a threshold: the hill anywhere from 3.4 m up, the cart from the end of the track above it' } },
    // the run it opens with (from 2.88 m), watched past the bottom (a touch on a hill stops the cart and
    // ends the run: touched at 7 m/s, 93% of the way, a late machine recorded a top speed 2% short);
    // a hill moved by 0.6 m; the cart put back at that height, by eye
    { steps: [['until', '(q=>q.run.vmax>7&&Math.abs(q.v)<0.6*q.run.vmax)(' + P + ')', 12], ['drag', TRK + 'return [[X(0.625),Y(p.KN[5])],[X(0.625),Y(2.0)]];}'],
        ['drag', TRK + 'return [[X(0.19),Y(1.2)],[X(0.14),Y(2.0)],[X(p.prev.xf0),Y(p.prev.h0)]];}'], ['until', P + '.sameBottom', 20]],
      band: { drag: 2, r: 6 } },
    // at rest 2.5 s (of the sim) after the release with μ = 0.4 or 0.5 -- 5 s at the pace of ½ (μ ended at 0.1:
    // 8.8 s, 18 s on the screen); 3.1 s at 0.3, 4.3 s at 0.2
    { steps: [['set', 'energy-mu', 0.45], ['click', 'energy-reset'], ['until', P + '.restQ', 8]], band: { slider: 'energy-mu', values: [0.4, 0.5] } }] },
  // x = A·cos(2πt/T) from ↺, T = 2 s; the pause lands 0.065 s after the wait ends (the runner's own steps)
  { sim: 'shm.shm-def', missions: [
    // |v| ≥ 85% of Aω from 0.32 to 0.68 s
    { steps: [['click', 'shm-reset'], ['wait', 0.435], ['click', 'shm-pause']], band: { time: 1, window: [0.31, 0.56] } },
    // |a| ≥ 85% of Aω² from 0.82 to 1.18 s
    { steps: [['click', 'shm-reset'], ['wait', 0.935], ['click', 'shm-pause']], band: { time: 1, window: [0.81, 1.06] } },
    // v_max = 2πA/T: 0.47 m/s at 7.5 cm, 0.53 m/s at 8.5 cm, with T = 1 s
    { steps: [['set', 'shm-T', 1], ['set', 'shm-A', 8], ['wait', 0.8]], band: { slider: 'shm-A', values: [7.5, 8.5] } }] },
  // the block is taken where it is (it moves) and let go at x metres on the ruler
  { sim: 'shm.shm-spring', missions: [
    // timed at 0.15 m as it opens, then at 0.05 m: the mark catches the block
    { steps: [['until', P + '.meas>=1', 30], ['drag', '(W,H,p)=>[[p.bx,p.by],[p.EQ+0.05*p.PPM,p.by]]', { moving: true }], ['until', P + '.ampSame', 30]],
      band: { drag: 1, r: 6, axis: 'x' } },
    // T = 2π√(m/k) with 4 kg: 1.047 s at 144 N/m, 0.953 s at 174 N/m
    { steps: [['set', 'spring-m', 4], ['set', 'spring-k', 158], ['until', P + '.T1', 14]], band: { slider: 'spring-k', values: [144, 174] } },
    // the section's problem: k and m (each has its band: 190 to 210 N/m, 1.9 to 2.1 kg), then the block to the 0.10 m mark
    { steps: [['set', 'spring-m', 2], ['set', 'spring-k', 200], ['drag', '(W,H,p)=>[[p.bx,p.by],[p.EQ+0.10*p.PPM,p.by]]', { moving: true }], ['until', P + '.problem', 30]],
      band: { drag: 2, r: 6, axis: 'x' } }] },
  // the bob is taken where it is (it swings) and let go at an angle from the vertical
  { sim: 'shm.pendulum', missions: [
    // the stopwatch's reading at 1 kg, then at any mass from 2 kg up (the motion goes on: the same amplitude)
    { steps: [['until', P + '.Tmeas!==null', 14], ['set', 'pend-m', 2], ['wait', 0.2], ['until', P + '.Tmeas!==null', 14], ['wait', 0.2]],
      band: { slider: 'pend-m', values: [2, 5] } },
    // T/T₀ = 1.10 at θ₀ = 69°; 1.08 at 63°, 1.12 at 75°
    { steps: [['drag', BOB + '69*Math.PI/180;return [[p.px+R*Math.sin(p.theta),p.py+R*Math.cos(p.theta)],[p.px+R*Math.sin(a),p.py+R*Math.cos(a)]];}'], ['wait', 0.3]],
      band: { drag: 0, r: 6 } },
    // the learner's own L (it opens at 1 m, T₀ = 2.007 s: the mission waits for L to be set): tried at 1.5 m,
    // tuned back to 1 m (one position of 28: T₀ = 1.904 s at 0.9 m, 2.105 s at 1.1 m), let go at 5°, anywhere under 10°
    { steps: [['set', 'pend-L', 1.5], ['wait', 0.2], ['set', 'pend-L', 1], ['drag', BOB + '5*Math.PI/180;return [[p.px+R*Math.sin(p.theta),p.py+R*Math.cos(p.theta)],[p.px+R*Math.sin(a),p.py+R*Math.cos(a)]];}'], ['wait', 0.3]],
      band: { drag: 3, r: 6 } }] },
];
