// Mission recipes (tests/check_missions.js): circuits -- real components (the
// meters, a real battery, the capacitor) and Kirchhoff's laws. Canvas points
// are in the sim's own drawing, W × H, as a phone lays it out.

// the circuit engine's board (dcBoard) tells where its parts are: cv._dc
const SLOT = i => `(W,H,q,cv)=>{const t=cv._dc.items.filter(i=>i.t==='tap')[${i}].tp;return [t.x,t.y];}`;
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas
// the real voltmeter's graph: the error against log₁₀(R_V / 1 kΩ) from −1 to 4,
// across W − 74 px from x = 52 (H = 460); its handle dragged from 10 kΩ to `e`
const RV = e => `(W,H)=>{const X=e=>52+(W-74)*(e+1)/5,y=H*0.56+H*0.13;return [[X(1),y],[X(${e}),y]];}`;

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
];
