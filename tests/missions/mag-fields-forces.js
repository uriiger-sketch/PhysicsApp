// Mission recipes (tests/check_missions.js): magnetism -- fields and forces.
// Canvas points are in the sim's own drawing, W × H, as a phone lays it out.

const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas

// the bar magnet: s = W/0.6 px per metre about (W/2, 206.8); the compass opens at (0, 7.5 cm)
const MG = (x, y) => `W*0.5+(${x})*W/0.6,206.8-(${y})*W/0.6`;
const COMPASS = MG(0, 0.075);
// the wire(s): s = W/0.30 px per metre about (W/2, 144); the probe opens at (11 cm, 0)
const WR = (x, y) => `W*0.5+(${x})*W/0.3,144-(${y})*W/0.3`;
const PROBE = WR(0.11, 0);
// a right-hand-rule challenge (the sim tells what it dealt): the chip of the right
// answer; then a tap on the diagram deals the next
const RIGHT = `(W,H,q)=>q.chips[q.CHD.findIndex(c=>c+''===q.ch.B+'')]`;
const NEXT = ['tap', 'W=>[W*0.5,60]'];
// the loop's axis: x metres at (W/2 + x·s, 155), s = min(0.94 W/0.30, 139/0.105); the probe opens at 2 cm
const P = "document.getElementById('sim-canvas')._probe()";   // what the sim tells of itself
// the Lorentz sim: the right chip of its challenge (F = qv×B, as the sim dealt it)
const RIGHT_F = `(W,H,q)=>q.chips[q.CH.findIndex(c=>c+''===q.ch.F+'')]`;
const AX = x => `W*0.5+(${x})*Math.min(W*0.94/0.3,139/0.105),155`;

module.exports = [
  { sim: 'mag-field.mag-magnets', missions: [
    { steps: [['click', 'mgm-cut'], ANSWER(2)], band: { open: 'a button, once its question is answered' } },
    // on the axis 6 cm left of the S pole (x = −10 cm): the needle points into S within 15°
    // anywhere 8.5 px around it (the target is 46 px long and 24 px tall)
    { steps: [['drag', `W=>[[${COMPASS}],[${MG(-0.1, 0)}]]`]], band: { drag: 0, r: 6 } },
    // m = 1 A·m² and Earth's 30 μT north: a neutral point at (−10.09, 13.35) cm; let go
    // within 12 px of it, the compass settles there (|B| < 2 μT is only 2 px around it)
    { steps: [['click', 'mgm-earth'], ['drag', `W=>[[${COMPASS}],[${MG(-0.10087, 0.13352)}]]`]], band: { drag: 1, r: 6 } }] },

  { sim: 'mag-field.mag-wire', missions: [
    { steps: [['click', 'mgw-rhr'], ['tap', RIGHT], NEXT, ['tap', RIGHT], NEXT, ['tap', RIGHT]],
      band: { open: 'a procedure: three challenges answered right in a row (one tap of four each)' } },
    // 20 A: 100 μT at r = 4 cm; let go within 12 px (1 cm on a phone) of that circle, the
    // probe settles on it (100 ± 2 μT is a ring 1.6 mm wide)
    { steps: [['drag', `W=>[[${PROBE}],[${WR(0.04, 0)}]]`]], band: { drag: 0, r: 6 } },
    // I₁ = I₂ = 20 A the same way, at −4 and +7 cm: B = 0 half-way, at 1.5 cm; let go
    // within 12 px of it, the probe settles there (under 2 μT is 0.8 mm around it)
    { steps: [['click', 'mgw-two'], ['set', 'mgw-I2', 20], ['drag', `W=>[[${PROBE}],[${WR(0.015, 0)}]]`]], band: { drag: 2, r: 6 } }] },

  { sim: 'mag-field.mag-loop', missions: [
    // B = μ₀NI/2R = 2 ± 0.08 mT at 2 A and 5 cm: N from 77 to 82 (1.94 … 2.06 mT)
    { steps: [['set', 'mgl-N', 80]], band: { slider: 'mgl-N', values: [77, 82] } },
    // half the centre's field at x = 0.766 R = 3.83 cm; let go within 12 px of it, the
    // probe settles there (50 ± 2 % is 1.6 px either side)
    { steps: [['drag', `W=>[[${AX(0.02)}],[${AX(0.05 * Math.sqrt(Math.pow(2, 2 / 3) - 1))}]]`]], band: { drag: 0, r: 6 } }] },

  { sim: 'mag-field.mag-solenoid', missions: [
    // the exact sum of N loops (a = 3 cm) over 16 cm at 4 A: 0.971, 1.000 and 1.030 mT for N = 33, 34, 35
    { steps: [['set', 'mgs-N', 34]], band: { slider: 'mgs-N', values: [33, 35] } },
    // a threshold: L ≥ 29 cm with N ≥ 12 (L ≥ 24 cm with N ≥ 11)
    { steps: [['set', 'mgs-L', 30], ['set', 'mgs-N', 40]], band: { open: 'a threshold: at least 97 % of μ₀nI and under 1 % ripple, from L = 24 cm and N = 11 up' } }] },

  { sim: 'mag-force.mag-lorentz', missions: [
    // launched (the question answered first): a full turn takes T = 2πm/qB = 3.9 s on the screen
    { steps: [['click', 'mgz-go'], ANSWER(3), ['until', P + '.turned>6.4', 15]], band: { open: 'an event: one full turn' } },
    // B along +x, v at 60°: its tip turned onto the field's line; let go within 12 px of it
    // (12° at the opening speed), the arrow settles on it: θ = 0, F = 0
    { steps: [['click', 'mgz-mode'], ['drag', '(W,H,q)=>[[q.CX1+q.Lv*0.5,q.CY1-q.Lv*Math.sqrt(3)/2],[q.CX1+q.Lv,q.CY1]]']], band: { drag: 1, r: 6 } },
    // three right taps (the next challenge from the button, then from a tap on the diagram)
    { steps: [['click', 'mgz-rhr'], ['tap', RIGHT_F], ['click', 'mgz-rhr'], ['tap', RIGHT_F], ['tap', 'W=>[W*0.5,120]'], ['tap', RIGHT_F]],
      band: { open: 'a procedure: three challenges answered right in a row (one tap of seven each)' } },
    // an antiproton in the same field turns the other way
    { steps: [['click', 'mgz-q'], ['click', 'mgz-go'], ANSWER(3), ['until', P + '.turned>3.2', 15]], band: { open: 'a button, then half a turn' } }] },

  { sim: 'mag-force.mag-circle', missions: [
    // 2r = 2mv/qB on the 5 cm detector at 24 cm (21.5 … 26.5 cm): B from 0.240 to 0.290 T at 3×10⁶ m/s
    { steps: [['set', 'mgr-B', 0.26], ['click', 'mgr-fire'], ['until', P + '.landed>0', 15]], band: { slider: 'mgr-B', values: [0.24, 0.29] } },
    { steps: [['click', 'mgr-pair'], ANSWER(3), ['until', P + '.pair', 15]], band: { open: 'a button (its question answered), then the flight' } },
    // the proton on it, then the α (m/q twice the proton's) at the same speed: B from 0.475 to 0.575 T
    { steps: [['set', 'mgr-B', 0.26], ['click', 'mgr-fire'], ['until', P + '.landed>0', 15], ['click', 'mgr-p'], ['click', 'mgr-p'],
      ['set', 'mgr-B', 0.52], ['click', 'mgr-fire'], ['wait', 0.3], ['until', P + '.landed>0', 15]],
      band: { slider: 'mgr-B', values: [0.475, 0.575] } }] },

  { sim: 'mag-force.mag-spectro', missions: [
    // v = E/B = 5.0 ± 0.2 ×10⁵ m/s at B = 0.1 T: E from 4.8 to 5.2 ×10⁴ V/m
    { steps: [['set', 'mgp-E', 5]], band: { slider: 'mgp-E', values: [4.8, 5.2] } },
    // Δ(2r) = 4u·v/eB′ ≥ 10 cm from v = 4.82×10⁵ m/s at B′ = 0.2 T, the beam on
    { steps: [['click', 'mgp-run'], ANSWER(2), ['set', 'mgp-E', 5.2]], band: { open: 'a threshold: E from 4.9 to 5.6 ×10⁴ V/m at B = 0.1 T, B′ = 0.2 T (8 positions), the beam on' } }] },

  { sim: 'mag-force.mag-wireforce', missions: [
    // the magnet turned over, the circuit closed: F to the left, and the wire swings there
    { steps: [['click', 'mgf-flip'], ['click', 'mgf-on'], ['until', P + '.phi<-0.1', 10]], band: { open: 'a choice between buttons (or the current reversed)' } },
    // θ = 0: sinθ = 0 only there, on a slider of 19 positions (5° is sin = 0.087)
    { steps: [['click', 'mgf-on'], ANSWER(3), ['set', 'mgf-th', 0]], band: { slider: 'mgf-th', values: [0, 0] } },
    // tanφ = BIL/mg: 29.3° at 0.55 T, 31.5° at 0.60 T (I = 2 A, L = 0.1 m, m = 20 g)
    { steps: [['click', 'mgf-on'], ANSWER(3), ['set', 'mgf-B', 0.55]], band: { slider: 'mgf-B', values: [0.55, 0.6] } }] },

  { sim: 'mag-force.mag-parallel', missions: [
    { steps: [['set', 'mgq-I2', -10]], band: { open: 'a threshold: the currents of opposite signs' } },
    // F/L = 2×10⁻⁷·I₁I₂/d = 1.2×10⁻³ ± 5 %: 20 A and 20 A (as it opens) at d = 6.5 or 7 cm (1.23 and 1.14 ×10⁻³ N/m)
    { steps: [['set', 'mgq-I1', 20], ['set', 'mgq-I2', 20], ['set', 'mgq-d', 6.5]], band: { slider: 'mgq-d', values: [6.5, 7] } },
    // 10 A and 27 … 30 A: 2.7 to 3 times, kept 0.4 s (it opens at 20 A and 20 A: a stop of ±30 A is 1.5 times)
    { steps: [['set', 'mgq-I1', 10], ['set', 'mgq-I2', 30], ['wait', 0.5]], band: { slider: 'mgq-I2', values: [27, 30] } }] },

  { sim: 'mag-force.mag-motor', missions: [
    // the spinning coil caught 20 px beyond its end at 30° and turned to 0° (θ = 90°), held there 0.6 s;
    // within 12° of it the coil settles there while it is held
    { steps: [['drag', '(W,H,q)=>{const r=q.RP+20;return [[q.CX+r*Math.cos(Math.PI/6),q.CY-r*Math.sin(Math.PI/6)],[q.CX+r,q.CY]];}', { hold: 0.6 }]],
      band: { drag: 0, r: 6 } },
    // the commutator off: the coil's swing about n̂ along B dies down to 20° either side, 1.0–1.3 s of the sim's
    // time (4–5 s on the screen at ¼; to a standstill it was 3.7 s, 15 s on the screen)
    { steps: [['click', 'mgo-comm'], ['until', P + '.amp<20', 4]], band: { open: 'a button, then a wait' } },
    { steps: [['set', 'mgo-I', 2], ['until', P + '.rpm>=300', 10]], band: { open: 'a threshold: τmax = NBIA large enough (I from 1.2 A at the other defaults, 9 of its 21 positions)' } }] },
];
