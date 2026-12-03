// Mission recipes (tests/check_missions.js): circuits -- real components (the
// meters, a real battery, the capacitor) and Kirchhoff's laws. Canvas points
// are in the sim's own drawing, W × H, as a phone lays it out.

// the circuit engine's board (dcBoard) tells where its parts are: cv._dc
const SLOT = i => `(W,H,q,cv)=>{const t=cv._dc.items.filter(i=>i.t==='tap')[${i}].tp;return [t.x,t.y];}`;
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas

module.exports = [
  { sim: 'dc-real.dc-meters', missions: [
    // the meter opens out of the circuit: a tap on the empty place in the path wires an ammeter there
    { steps: [['tap', SLOT(0)]], band: { open: 'a choice between four wirings: the meter in the path, an ammeter' } },
    // across R₂ (an ammeter, a short), then a tap on it makes it a voltmeter
    { steps: [['tap', SLOT(1)], ['tap', SLOT(1)]], band: { open: 'a choice between four wirings: across R₂, a voltmeter' } },
    { steps: [['tap', SLOT(1)]], band: { open: 'a choice between four wirings: across R₂, an ammeter' } },
    // predicted first (an answer alone wires nothing); then the ammeter in the path, tapped into a voltmeter
    { steps: [ANSWER(3), ['tap', SLOT(0)], ['tap', SLOT(0)]], band: { open: 'a choice between four wirings, predicted first: in the path, a voltmeter' } }] },
];
