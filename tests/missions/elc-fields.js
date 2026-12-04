// Mission recipes (tests/check_missions.js): electrostatics -- charges and
// fields, motion in a field. Canvas points are in the sim's own drawing, W × H,
// as a phone lays it out.

// the electroscope (a phone's layout): the rod opens at (0.22 W, 170), the knob
// is at (0.74 W, 96); the rod is "near" within 150 px of it
const ROD0 = 'W*0.22,170', NEAR = 'W*0.74-100,140', FAR = '40,400';
// Coulomb: charge i (1, 2, 3) dragged along the rail to `cm` centimetres right of q₁
// (or, with a negative `cm`, left of q₂); the sim reports where everything is (__clb)
const RAIL = (i, cm) => `(W,H,q,cv)=>{const c=cv.__clb(),x=[0,c.x1,c.x2,c.x3][${i}],to=${cm}>0?c.x1+${cm}*c.PXC:c.x2+${cm}*c.PXC;return [[x,c.cy],[to,c.cy]];}`;
// the field and potential explorer: the probe dragged from where it is to a point the sim
// reports (__elc: the charges A, the probe, the null point nul) -- let go within 12 px of
// the null point, of V = 0 or of A's equipotential, it settles there
const EL = "document.getElementById('sim-canvas').__elc()";
const PROBE = to => `(W,H,q,cv)=>{const e=cv.__elc();return [[e.probe.x,e.probe.y],${to}];}`;
const TO_NULL = PROBE('[e.nul.x,e.nul.y]');
// Millikan (a phone's layout: the chamber from y = 36 to 236 between 0.12 W and 0.80 W, the
// number line at y = 458). A drop: weighed at V = 0 (its fall gives m, exactly), the slider
// taken to 10 V above its balance mg·d/(ne), then the voltage fine-tuned by a drag on the
// chamber (0.2 V a pixel, down to lower it) onto the balance: ±1.5 % of it is ±3 V or more
const MK = "document.getElementById('sim-canvas').__mk()";
const VB = 'm.mMeas*0.05/(m.n*1.6e-19)';
const COARSE = ['eval', `(()=>{const m=${MK},e=document.getElementById('inp-mk-V');e.value=Math.round(${VB})+10;` +
  `e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));})()`];
const FINE = `(W,H,q,cv)=>{const m=cv.__mk(),v=+document.getElementById('inp-mk-V').value,x=W*0.46,y=136;return [[x,y],[x,y+(v-${VB})/0.2]];}`;
const DROP = [['set', 'mk-V', 0], ['wait', 0.3], COARSE, ['drag', FINE]];
const DROPS = n => [...DROP, ...Array.from({ length: n - 1 }, () => [['click', 'mk-new'], ...DROP]).flat()];

module.exports = [
  { sim: 'elc-charge.elc-basics', missions: [
    { steps: [['drag', `W=>[[${ROD0}],[${NEAR}]]`], ['click', 'scope-touch']],
      band: { open: 'a procedure: the rod brought to the knob, and a button' } },
    // near → earth on → (the charge flows for a moment) → earth off → far
    { steps: [['drag', `W=>[[${ROD0}],[${NEAR}]]`], ['click', 'scope-ground'], ['wait', 0.6], ['click', 'scope-ground'],
        ['drag', `W=>[[${NEAR}],[${FAR}]]`]],
      band: { open: 'a procedure: four steps in their order' } },
    // charged by contact (−2.5 nC), the rod taken away, flipped (+5 nC) and brought back slowly
    { steps: [['drag', `W=>[[${ROD0}],[${NEAR}]]`], ['click', 'scope-touch'], ['drag', `W=>[[${NEAR}],[${FAR}]]`], ['wait', 0.3],
        ['click', 'scope-flip'], ['drag', `W=>[[${FAR}],[W*0.74-60,130]]`, { ms: 30 }]],
      band: { open: 'a procedure: the leaves close as any rod of the other sign comes near (66 … 157 px from the knob)' } }] },

  { sim: 'elc-charge.elc-coulomb', missions: [
    { steps: [['set', 'elc-q1', 5], ['set', 'elc-q2', 1]], band: { open: 'a threshold: one charge at least 4 times the other (sliders of 21 positions)' } },
    // q₂ let go at 10, 20 and 30 cm from q₁: three measurements, the farthest three times the nearest
    { steps: [['drag', RAIL(2, 10)], ['drag', RAIL(2, 20)], ['drag', RAIL(2, 30)]],
      band: { open: 'a procedure: three distances, one at least twice another' } },
    // the rail of a phone ends 10 cm right of q₂, and the balance point is r₁·√(q₃/q₁) = r₁ from it:
    // q₁ brought to 8 cm from q₂, then q₃ let go within 9 px of 8 cm right of q₂ settles there (ΣF = 0)
    { steps: [['click', 'clb-three'], ['drag', RAIL(1, -8)], ['drag', `(W,H,q,cv)=>{const c=cv.__clb();return [[c.x3,c.cy],[c.x2+8*c.PXC,c.cy]];}`]],
      band: { drag: 2, r: 6, axis: 'x' } }] },

  { sim: 'elc-charge.elc-field', missions: [
    // +4 and +2 μC: E = 0 between them, 0.59 of the way from the larger
    { steps: [['click', 'field-dipole'], ['drag', TO_NULL]], band: { drag: 1, r: 6 } },
    // +4 and −0.5 μC (the slider brings the second charge in): E = 0 0.55 L beyond the smaller, on the canvas
    { steps: [['set', 'elc-Q2', -0.5], ['drag', TO_NULL]], band: { drag: 1, r: 6 } },
    // ±4 μC, the test charge let go above the axis, where the lines bend: it leaves its line
    { steps: [['set', 'elc-Q2', -4], ['drag', PROBE('[W*0.42,H*0.5-0.145*W]')], ['click', 'field-release'], ['until', EL + '.fly.done', 20]],
      band: { open: 'a procedure: the charge let go anywhere the lines bend (it leaves them by 12 px or more)' } },
    { steps: [['click', 'field-q0']], band: { open: 'a button: the flip itself, wherever E > 1 kN/C' } }] },

  { sim: 'elc-energy.elc-potential', missions: [
    // +2 and −3 μC: V = 0 crosses their axis where r₂ = 1.5 r₁, 0.4 L from Q₁
    { steps: [['click', 'pot-two'], ['drag', PROBE('[(W*0.30)+0.4*0.4*W,H*0.44]')]], band: { drag: 1, r: 6 } },
    // +2 and +3 μC: E = 0 between them
    { steps: [['set', 'elc-Vq2', 3], ['drag', TO_NULL]], band: { drag: 1, r: 6 } },
    // A marked where the probe opens, then the probe taken round Q₁'s circle by 30°, 90 px away
    { steps: [['click', 'pot-mark'], ['drag', PROBE('(()=>{const c=e.A[0],r=Math.hypot(e.probe.x-c.x,e.probe.y-c.y),a=Math.atan2(e.probe.y-c.y,e.probe.x-c.x)-Math.PI/6;return [c.x+r*Math.cos(a),c.y+r*Math.sin(a)];})()')]],
      band: { drag: 1, r: 6 } }] },

  { sim: 'elc-charge.elc-plane', missions: [
    // one plate (at 0.3 W); the charge, 0.2 W from it, brought to 12 px of it: 4 × 12 px is well inside 0.2 W
    { steps: [['click', 'pln-two'], ['drag', '(W,H)=>[[W/2,H*0.30],[W*0.30+12,H*0.30]]']],
      band: { open: 'a procedure: near the plate and four times as far, anywhere on one side or the other' } },
    // σ₁ = +4 opens; σ₂ (opens at −2) on −4: one position of a slider of 25, the statement itself (E = 0 only for equal densities)
    { steps: [['set', 'pln-s2', -4]], band: { slider: 'pln-s2', values: [-4, -4] } },
    { steps: [['set', 'pln-s2', 4]], band: { slider: 'pln-s2', values: [4, 4] } }] },

  { sim: 'elc-charge.elc-conductor', missions: [
    // the sphere (R = 50 px at the defaults) about (0.27 W, 0.42 H); the probe opens 95 px right of it, 40 up
    { steps: [['drag', '(W,H)=>[[W*0.27+95,H*0.42-40],[W*0.27,H*0.42]]']], band: { drag: 0, r: 6 } },
    { steps: [['click', 'cnd-ext'], ['set', 'cnd-Q', 0], ['drag', '(W,H)=>[[W*0.27+95,H*0.42-40],[W*0.27,H*0.42]]']],
      band: { slider: 'cnd-Q', values: [0, 0], exact: 'a neutral conductor is Q = 0: ±0.5 μC is a charged one (33 positions)' } },
    // E at the tip = k|Q|/(0.16 R²): at R = 25 cm the discharge starts at 3.33 μC -- below it calm (3 μC), then above it
    { steps: [['click', 'cnd-mode'], ['set', 'cnd-Q', 3], ['wait', 0.2], ['set', 'cnd-Q', 3.5]], band: { slider: 'cnd-Q', values: [3.5, 8] } }] },

  { sim: 'elc-motion.elc-deflection', missions: [
    // on the screen Ys = (qVL/mdv₀²)(D + L/2) = 0.188 mm per volt at v₀ = 2×10⁷ m/s, L = 10 cm:
    // 35 ± 3 mm from 170.5 to 202.5 V (the defaults land at 18.8 mm, one notch of any slider at most 24.5)
    { steps: [['set', 'df-V', 190]], band: { slider: 'df-V', values: [180, 200] } },
    // 300 V and 12 cm hit the plate (y = 23.7 mm > d/2); then only v₀, up
    { steps: [['set', 'df-V', 300], ['set', 'df-L', 12], ['wait', 0.2], ['set', 'df-v0', 2.5]],
      band: { open: 'a procedure: a hit, then any faster v₀ that clears the plate (2.25 … 5)' } },
    // tan α = qVL/(mdv₀²) = 0.110 per 100 V: 10 ± 0.75° from 148 to 173 V
    { steps: [['set', 'df-V', 160]], band: { slider: 'df-V', values: [150, 170] } }] },

  { sim: 'elc-motion.elc-millikan', missions: [
    { steps: DROP, band: { drag: 3, r: 6, axis: 'y' } },
    { steps: DROPS(4), band: { open: 'a procedure: four drops, each weighed and balanced as in #1' } },
    // three drops (the third one shares no factor with the first two), then the comb's first tooth
    // let go within 10 px of e on the number line (53 px from 0) settles on the spacing that fits them all
    { steps: [...DROPS(3), ['drag', `(W,H,q,cv)=>{const m=cv.__mk(),X=q=>m.qX0+(m.qX1-m.qX0)*q/m.QMAX;return [[X(m.comb),m.NLy-16],[X(1.6e-19),m.NLy-16]];}`]],
      band: { drag: 14, r: 6, axis: 'x' } }] },
];
