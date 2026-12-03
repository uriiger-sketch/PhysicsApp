// Mission recipes (tests/check_missions.js): circuits -- basics (current,
// Ohm's law, power) and networks (series, parallel, mixed, switches). Canvas
// points are in the sim's own drawing, W × H, as a phone lays it out.

// a mission of the open section, finished (the waits below are for it)
const DONE = (key, i) => `!!((state.missions||{})['${key}']||{})['${i}']`;
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas
// The circuit boards (cv._dc): a probe of the voltmeter (0 red, 1 black)
// dragged from where it is to a point `f` of the way from the board's point
// a to its point b -- the middle of a wire, where a finger 6 px off on any
// side is still on that wire: a probe let go within 28 px of a wire takes it
const PROBE = (i, a, b, f) => `(W,H,q,cv)=>{const B=cv._dc,P=B.probes[${i}],A=B.pts[B.idx['${a}']],C=B.pts[B.idx['${b}']],f=${f === undefined ? 0.5 : f};` +
  `return [[P.x,P.y],[A[0]+(C[0]-A[0])*f,A[1]+(C[1]-A[1])*f]];}`;
// a tap at a point `f` of the way from the board's point a to its point b
const AT = (a, b, f) => `(W,H,q,cv)=>{const B=cv._dc,A=B.pts[B.idx['${a}']],C=B.pts[B.idx['${b}']],f=${f === undefined ? 0.5 : f};` +
  `return [A[0]+(C[0]-A[0])*f,A[1]+(C[1]-A[1])*f];}`;

module.exports = [
  { sim: 'dc-basics.dc-current', missions: [
    // A = 2.0 mm² (four times the thin 0.5 mm²) within 0.1: 3 of the slider's 36 positions
    { steps: [['set', 'dcc-A', 2]], band: { slider: 'dcc-A', values: [1.9, 2.1] } },
    // counted from the learner's reset: 10 C at 2 A is 5 s of the sim's clock
    { steps: [['click', 'dcc-reset'], ['until', DONE('dc-basics.dc-current', 1), 15]],
      band: { open: 'a procedure: the counters zeroed, then 10 C counted (5 s at the default 2 A, 2 s at 5 A)' } },
    // twice the opening 2 A within 0.2 A: 5 of the slider's 46 positions
    { steps: [['set', 'dcc-I', 4]], band: { slider: 'dcc-I', values: [3.8, 4.2] } }] },

  { sim: 'dc-basics.dc-resistance', missions: [
    // 0.25 A within 0.025 A through the opening 12 Ω: 2.7 … 3.3 V, 7 of the slider's 121 positions
    { steps: [['set', 'ohm-V', 3]], band: { slider: 'ohm-V', values: [2.7, 3.3] } },
    { steps: [['set', 'ohm-V', 12]], band: { open: 'a threshold: any 6 V of the scale on one resistor (from the opening 6 V to an end stop)' } },
    // the lamp's R/R₀ = 1 + 0.9 I² reaches 1.25 at I = 0.53 A: from 7.9 V up on 12 Ω (1.30 at 9 V)
    { steps: [['click', 'ohm-mode'], ['set', 'ohm-V', 9]], band: { open: 'a threshold: R ≥ 1.25 R₀, from 8.0 V to 12 V on the opening 12 Ω' } }] },

  { sim: 'dc-basics.dc-power', missions: [
    // twice the opening 12 V on the same 6 Ω is the slider's end stop, 24 V
    { steps: [['set', 'pw-V', 24]], band: { open: 'an end stop: twice the opening 12 V is the top of the slider, 24 V, on the opening 6 Ω' } },
    // 36 W within 2.5 W on the hint's 9 Ω: 17.5 … 18.5 V (34.0 … 38.0 W), 3 of the slider's 47 positions
    { steps: [['set', 'pw-R', 9], ['set', 'pw-V', 18]], band: { slider: 'pw-V', values: [17.5, 18.5] } },
    // from the learner's reset: 3600 J at the opening 24 W is 150 s of the meter, 2.5 s of the sim's clock
    { steps: [['click', 'pw-reset'], ['until', DONE('dc-basics.dc-power', 2), 15]],
      band: { open: 'a procedure: the meter zeroed, then one watt-hour (2.5 s at the opening 24 W, its clock 60 times as fast, as the canvas says)' } }] },

  { sim: 'dc-network.dc-series', missions: [
    // a tap on the dashed place between the resistors (its circle takes a tap within 22 px)
    { steps: [['tap', AT('b1', 'b2')]], band: { drag: 0, r: 6 } },
    // red on the wire from R₁ to R₂, black on the bottom wire (R₃ and the third place are wire too)
    { steps: [['drag', PROBE(0, 'r1b', 'r2a')], ['drag', PROBE(1, 'br', 'c2')]], band: { drag: 1, r: 6 } },
    // V₁/V₂ = R₁/R₂ exactly, in whole ohms: R₁ = 2 × the opening 8 Ω, one position of a slider of 20
    { steps: [['set', 'ser-R1', 16]], band: { slider: 'ser-R1', values: [16, 16] } },
    // the question answered ("it falls") adds R₃; then the probes across R₁
    { steps: [ANSWER(2), ['drag', PROBE(0, 'a2', 'r1a')], ['drag', PROBE(1, 'r1b', 'r2a')]], band: { drag: 2, r: 6 } }] },

  { sim: 'dc-network.dc-parallel', missions: [
    // the question answered first, S₃ is the learner's to close: a tap within 26 px of the switch
    { steps: [ANSWER(1), ['tap', AT('sa3', 'sb3')]], band: { drag: 1, r: 6 } },
    // bulb 1, then bulb 2: red on the wire from the switch to the bulb, black on the right rail
    { steps: [['drag', PROBE(0, 'sb1', 'la1')], ['drag', PROBE(1, 'jb1', 'jb2')], ['drag', PROBE(0, 'sb2', 'la2')]],
      band: { drag: 2, r: 6 } },
    // any internal resistance (0.1 … 2 Ω, 20 of the slider's 21 positions), then S₁ opened and closed again
    { steps: [['set', 'par-r', 0.5], ['tap', AT('sa1', 'sb1')], ['wait', 0.2], ['tap', AT('sa1', 'sb1')]],
      band: { slider: 'par-r', values: [0.1, 2] } },
    // all three closed, R₂ below the other two by 5% in power: 1 … 3 Ω against R₁ = 4 Ω
    { steps: [ANSWER(1), ['tap', AT('sa3', 'sb3')], ['set', 'par-R2', 3]], band: { slider: 'par-R2', values: [1, 3] } }] },

  { sim: 'dc-network.dc-mixed', missions: [
    // red on the junction's wire before the pair, black on the bottom wire (the − terminal's, after the pair)
    { steps: [['drag', PROBE(0, 'r1b', 'j1')], ['drag', PROBE(1, 'br', 'bl')]], band: { drag: 1, r: 6 } },
    // I₂ = I₃ within 1%: in whole ohms R₃ = R₂ = 6 Ω, one position of a slider of 20
    { steps: [['set', 'mix-R3', 6]], band: { slider: 'mix-R3', values: [6, 6] } },
    // V₁ = V₂₃ exactly when R₁ = R₂∥R₃ = 6·3/9 = 2 Ω, one position of a slider of 20
    { steps: [['set', 'mix-R1', 2]], band: { slider: 'mix-R1', values: [2, 2] } },
    // the question answered closes S; then the probes across R₁
    { steps: [ANSWER(1), ['drag', PROBE(0, 'tl', 'r1a')], ['drag', PROBE(1, 'r1b', 'j1')]], band: { drag: 2, r: 6 } }] },

  { sim: 'dc-network.dc-switch', missions: [
    // S₁ opened; red on the + terminal's wire, black on the wire from S₁ to A
    { steps: [['tap', AT('s1a', 's1b')], ['drag', PROBE(0, 'tl', 's1a')], ['drag', PROBE(1, 's1b', 'a1')]], band: { drag: 2, r: 6 } },
    // S₁ opened; the probes on either side of A
    { steps: [['tap', AT('s1a', 's1b')], ['drag', PROBE(0, 's1b', 'a1')], ['drag', PROBE(1, 'a2', 'tr')]], band: { drag: 2, r: 6 } },
    // S₂ tapped (it waits for the question), the question answered: B shorted, A at 36 W against 4 W.
    // (B's resistance down to 6 Ω or less does it too: 6 of its slider's 20 positions)
    { steps: [['tap', AT('s2a', 's2b')], ANSWER(1)], band: { drag: 0, r: 6 } },
    // B shorted as in #3, then the probes on either side of B: 0 V, and 3 A in the loop
    { steps: [['tap', AT('s2a', 's2b')], ANSWER(1), ['drag', PROBE(0, 'a2', 'tr')], ['drag', PROBE(1, 'br', 'bl')]], band: { drag: 3, r: 6 } }] },
];
