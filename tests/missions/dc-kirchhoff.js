// Mission recipes (tests/check_missions.js): circuits -- real components (the
// meters, a real battery, the capacitor) and Kirchhoff's laws. Canvas points
// are in the sim's own drawing, W × H, as a phone lays it out.

// the circuit engine's board (dcBoard) tells where its parts are: cv._dc
const SLOT = i => `(W,H,q,cv)=>{const t=cv._dc.items.filter(i=>i.t==='tap')[${i}].tp;return [t.x,t.y];}`;
const P = "document.getElementById('sim-canvas')._probe()";   // what the sim tells of itself
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas
// the real voltmeter's graph: the error against log₁₀(R_V / 1 kΩ) from −1 to 4,
// across W − 74 px from x = 52 (H = 460); its handle dragged from 10 kΩ to `e`
const RV = e => `(W,H)=>{const X=e=>52+(W-74)*(e+1)/5,y=H*0.56+H*0.13;return [[X(1),y],[X(${e}),y]];}`;
// a switch (or any part) of the board, by its id
const PART = id => `(W,H,q,cv)=>{const e=cv._dc.el('${id}');return [e.mx,e.my];}`;
// the real battery's V–I line: the current from 0 to ε/r across W − 68 px from
// x = 42, at y = 268 … 378; dragged from the opening load (I = ε/4r) to I = f·ε/r
const LINE = f => `(W,H)=>{const X=f=>42+(W-68)*f,y=323;return [[X(0.25),y],[X(${f}),y]];}`;
// the bridge's R₃ dial (cv._dcDial = [x, y, width], 5 … 300 Ω) turned from its opening 40 Ω to r Ω
const DIAL = r => `(W,H,q,cv)=>{const d=cv._dcDial,x=R=>d[0]+d[2]*(R-5)/295;return [[x(40),d[1]],[x(${r}),d[1]]];}`;
// a probe of the board's voltmeter carried from where it is to a point of the circuit
const PROBE = (i, pt) => `(W,H,q,cv)=>{const B=cv._dc,p=B.probes[${i}],a=B.pts[B.idx['${pt}']];return [[p.x,p.y],[a[0],a[1]]];}`;

module.exports = [
  { sim: 'dc-real.dc-meters', missions: [
    // the meter opens out of the circuit: a tap on the empty place in the path wires an ammeter there
    { steps: [['tap', SLOT(0)]], band: { open: 'a choice between four wirings: the meter in the path, an ammeter' } },
    // across R₂ (an ammeter, a short), then a tap on it makes it a voltmeter
    { steps: [['tap', SLOT(1)], ['tap', SLOT(1)]], band: { open: 'a choice between four wirings: across R₂, a voltmeter' } },
    { steps: [['tap', SLOT(1)]], band: { open: 'a choice between four wirings: across R₂, an ammeter' } },
    // predicted first (an answer alone wires nothing); then the ammeter in the path, tapped into a voltmeter
    { steps: [ANSWER(3), ['tap', SLOT(0)], ['tap', SLOT(0)]], band: { open: 'a choice between four wirings, predicted first: in the path, a voltmeter' } }] },

  { sim: 'dc-real.dc-realmeters', missions: [
    // δ = 1/(1 + 2R_V/R) < 1% from R_V = 49.5 R: 495 kΩ (10^2.70) and up, at R = 10 kΩ
    { steps: [['set', 'rm-RV', 3]], band: { slider: 'rm-RV', values: [2.7, 4] } },
    // δ = 50% at R_V = R/2 = 5 kΩ (10^0.70); let go within 11 px of it on the graph and the
    // handle settles on the slider's nearest step (49.9%); 46 … 54% is 10^0.65 … 10^0.75
    { steps: [['drag', RV(Math.log10(5))]], band: { drag: 0, r: 6, axis: 'x' } },
    // the meter kept at 10 kΩ (8.9 … 11.2 kΩ, the slider one step either way): δ < 10% at R ≤ 2 kΩ
    { steps: [['set', 'rm-R', 1]], band: { open: 'a threshold, δ < 10%: the resistors down to 1 kΩ (at 10 kΩ, also 2 kΩ)' } }] },

  { sim: 'dc-real.dc-emf', missions: [
    { steps: [['tap', PART('S')]], band: { open: 'a switch: the load off, V = ε exactly' } },
    // P ≥ 98% of ε²/4r from R = 0.75r to 1.33r: on the line, I from 0.43 to 0.57 of ε/r --
    // ±21 px about its middle on a phone; let go there (a drag that only passes it does not count)
    { steps: [['drag', LINE(0.5)]], band: { drag: 0, r: 6, axis: 'x' } },
    // the short asked for, then predicted: the answer closes it
    { steps: [['tap', PART('K')], ANSWER(2)], band: { open: 'a switch, predicted first' } },
    // V within 1% of 0.9ε: R from 8.2 to 9.9 Ω at r = 1 Ω, 18 of the slider's 239 positions
    { steps: [['set', 'emf-R', 9]], band: { slider: 'emf-R', values: [8.2, 9.9] } }] },

  { sim: 'dc-real.dc-capacitor', missions: [
    // τ = (4 ∥ 8 kΩ)·470 μF = 1.25 s: the steady state (99% and the branch current under 1%) in about 6 s
    { steps: [['click', 'cap-sw'], ['until', P + '.fill>=0.995', 25]], band: { open: 'a procedure: the switch closed, and a wait' } },
    // τ = 2 s within 10%: (4 ∥ 8 kΩ)·C with C from 680 to 820 μF, 15 of the slider's 196 positions
    // (R₁ from 8 to 11 kΩ does it too, on a slider of 20)
    { steps: [['set', 'cap-C', 750]], band: { slider: 'cap-C', values: [680, 820] } },
    // charged past 90%, then opened: V_C falls below 90% of where it was, through R₂ (τ = 3.8 s)
    { steps: [['click', 'cap-sw'], ['until', P + '.fill>=0.95', 25], ['click', 'cap-sw'], ['wait', 1]],
      band: { open: 'a procedure: charged past 90% (any moment after 2.3τ), then the switch opened' } }] },

  // ── Kirchhoff ──────────────────────────────────────────────────────────
  { sim: 'dc-kirchhoff.dc-junction', missions: [
    // I₁ = 3, I₂ = 2 A (the sliders move in steps of 0.1 A): I₄ < 0 from I₃ = 5.1 A
    { steps: [['set', 'jn-I3', 5.5]], band: { slider: 'jn-I3', values: [5.1, 6] } },
    // |I₄| ≤ 0.2 A: I₃ from 4.8 to 5.2 A
    { steps: [['set', 'jn-I3', 5]], band: { slider: 'jn-I3', values: [4.8, 5.2] } },
    // I₁ = I₂ = 3 A, I₄ = 4 A (each within 0.2 A): I₃ from 1.8 to 2.2 A
    { steps: [['set', 'jn-I2', 3], ['set', 'jn-I3', 2]], band: { slider: 'jn-I3', values: [1.8, 2.2] } }] },

  { sim: 'dc-kirchhoff.dc-loop', missions: [
    // turned to oppose, ε₂ raised to ε₁'s 12 V: I = 0 exactly, the top of ε₂'s slider of 25 positions
    // (half a volt off is 0.04 A, still flowing: the statement is I = 0)
    { steps: [['click', 'lp-aid'], ['set', 'lp-E2', 12]], band: { slider: 'lp-E2', values: [12, 12] } },
    // I = (ε₁ − ε₂)/12 Ω < −0.05 A: ε₁ ≤ 11 V against ε₂ = 12 V
    { steps: [['click', 'lp-aid'], ['set', 'lp-E2', 12], ['set', 'lp-E1', 6]], band: { slider: 'lp-E1', values: [2, 11] } },
    { steps: [['click', 'lp-dir']], band: { open: 'a button: the walk the other way round' } }] },

  { sim: 'dc-kirchhoff.dc-twoloop', missions: [
    // ε₁ = 12 V, R₁ = R₂ = 2 Ω, R₃ = 4 Ω: ε₂ charges while under 8 V and charges ε₁ above 18 V;
    // in between both supply (turning ε₂ round, the button, does it too)
    { steps: [['set', 'tl-E2', 12]], band: { slider: 'tl-E2', values: [8.5, 17.5] } },
    // turned round: I₃ = (24 − 2ε₂)/20 A, within 0.05 A from 11.5 to 12.5 V
    { steps: [['click', 'tl-flip'], ['set', 'tl-E2', 12]], band: { slider: 'tl-E2', values: [11.5, 12.5] } },
    // I₁ = (72 − 4ε₂)/20 A < 0 above 18 V
    { steps: [['set', 'tl-E2', 21]], band: { slider: 'tl-E2', values: [18.5, 24] } }] },

  { sim: 'dc-kirchhoff.dc-bridge', missions: [
    // R₃* = Rₓ·R₁/R₂ = 240·150/450 = 80 Ω, the dial's ohm a pixel on a phone: let go within
    // 11 px of it and the dial settles on 80 Ω
    { steps: [['drag', DIAL(80)]], band: { drag: 0, r: 6, axis: 'x' } },
    // balanced, the probes on the two ends of the galvanometer: a probe let go within 28 px of a
    // wire takes the wire's point, and the nets of A and B reach 15 px or more from them
    { steps: [['drag', DIAL(80)], ['drag', PROBE(0, 'A')], ['drag', PROBE(1, 'Bn')]], band: { drag: 2, r: 6 } },
    { steps: [['drag', DIAL(80)], ['set', 'br-V', 12]], band: { open: 'a procedure: balanced, then the source changed by 2 V or more' } },
    // Rₓ = 600 Ω, the end of its slider: R₃* = 200 Ω
    { steps: [['set', 'br-Rx', 600], ['drag', DIAL(200)]], band: { drag: 1, r: 6, axis: 'x' } }] },
];
