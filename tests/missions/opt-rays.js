// Mission recipes (tests/check_missions.js): optics -- light, reflection,
// refraction, lenses (and the full spectrum of the modern-physics chapter,
// which is the same simulation). Canvas points are in the sim's own drawing,
// W × H, as a phone lays it out.
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas
// The spectrum's magnifier (one order of magnitude across the bar's width,
// W − 40): the slider is put at `pos` (log f = 3 + 0.19·pos), then the
// magnifier is dragged until log f = `to`. The slider itself spans 19 orders
// of magnitude, 0.3 px of a phone's bar a step: it is the coarse control.
const ZOOM = (pos, to) => [['set', 'ems-pos', pos], ['drag', `W=>[[W/2,149],[W/2+(${to}-(3+${pos}*0.19))*(W-40),149]]`]];
const LOG = Math.log10, EV = 1.602e-19 / 6.626e-34;   // Hz per eV
// Colour mixing on a phone: the stage is the canvas less 8 px all round and the
// panel's 236 px. Lamps (radius cr) and filters (fr) stand in a triangle; the
// probe is put by a tap. RG: where the red and the green lamp overlap and the
// blue one does not; CM: under the cyan and the magenta filter, clear of the yellow.
const CM_RG = '(W,H)=>{const sw=W-16,sh=H-248,cr=Math.min(sw*0.24,sh*0.27);return [W/2,8+sh*0.53+0.67*cr];}';
const CM_CM = '(W,H)=>{const bw=W-40,bh=H-290,fr=Math.min(bw*0.25,bh*0.28),t=0.765*fr;return [W/2-0.866*t,38+bh*0.52-0.5*t];}';
// The convex lens's screen, put up at the far end (W − 30), dragged to the
// image the lens equation gives, dᵢ = f·dₒ/(dₒ − f), on the bench's scale
// (a phone: the lens at 0.44 W, 300 mm in the room left of it).
const SCREEN = "(W,H)=>{const v=id=>+document.getElementById('inp-'+id).value,X0=Math.round(W*(W<520?0.44:0.45)),k=(X0-24)/(W<520?300:400),f=v('cl-f'),d=v('cl-do');return [[W-30,H-110],[X0+f*d/(d-f)*k,H-110]];}";
// The interface (Snell, total internal reflection): the incident ray's handle,
// at θ, L from the point of incidence, and the normal above it.
const RAY = th => `(W,H)=>{const MY=Math.round(H*0.46),cx=Math.round(W/2),L=Math.min(190,W/2-16,MY-24),t=${th}*Math.PI/180;return [[cx-L*Math.sin(t),MY-L*Math.cos(t)],[cx,MY-0.9*L]];}`;
module.exports = [
  { sim: 'opt-light.light-nature', missions: [
    { steps: [['set', 'emw-wl', 550]], band: { slider: 'emw-wl', values: [540, 560] } },
    // f = c/λ within 0.2×10¹⁴ Hz of 7.5×10¹⁴ Hz: 7.69 at 390 nm, 7.32 at 410 nm
    { steps: [['set', 'emw-wl', 400]], band: { slider: 'emw-wl', values: [390, 410] } },
    // red first (680 nm or more), then violet (405 nm or less)
    { steps: [['set', 'emw-wl', 700], ['wait', 0.3], ['set', 'emw-wl', 400]], band: { slider: 'emw-wl', values: [380, 405] } }] },

  { sim: 'opt-light.light-speed', missions: [
    { steps: [ANSWER(2), ['set', 'ri-n', 1.33]], band: { open: 'a question answered, then any touch of the sim' } },
    // v = c/n within 3% of (2/3)c: c/1.46 = 0.685c, c/1.54 = 0.649c
    { steps: [['set', 'ri-n', 1.5]], band: { slider: 'ri-n', values: [1.46, 1.54] } },
    // λ = λ₀/n within 3% of 400 nm: 600/1.46 = 411 nm, 600/1.54 = 390 nm
    { steps: [['set', 'ri-wl', 600], ['set', 'ri-n', 1.5]], band: { slider: 'ri-n', values: [1.46, 1.54] } },
    { steps: [['set', 'ri-n', 2.42]], band: { slider: 'ri-n', values: [2.4, 2.5] } }] },

  { sim: 'opt-light.color-mixing', missions: [
    // the region is some 60 px across (43 of the screen)
    { steps: [['tap', CM_RG]], band: { drag: 0, r: 6 } },
    // ΔE₀₀ < 5 against the 580 nm lamp: with red at 46%, green from 24% to 30%
    { steps: [['click', 'cm-yel'], ['tap', CM_RG], ['set', 'cm-red', 46], ['set', 'cm-green', 27]], band: { slider: 'cm-green', values: [24, 30] } },
    { steps: [['click', '#btn-sk-cm-sub'], ['tap', CM_CM]], band: { drag: 1, r: 6 } },
    // the lamp turns red in 0.9 s
    { steps: [['click', '#btn-sk-cm-obj'], ['click', 'cm-lr'], ['wait', 1.2]], band: { open: 'a choice between buttons: red light, or blue' } }] },

  { sim: 'opt-light.em-spectrum', missions: [
    // 2.45 GHz within 5%: 6 px of the magnifier are 4.4% in f on a phone
    { steps: ZOOM(33, LOG(2.45e9)), band: { drag: 1, r: 6, axis: 'x' } },
    { steps: ZOOM(26, 8), band: { drag: 1, r: 6, axis: 'x' } },
    // anywhere in the visible band, 380–700 nm: 86 px of the magnifier (4.5 px of the bar)
    { steps: ZOOM(61, (14.632 + 14.897) / 2), band: { drag: 1, r: 6, axis: 'x' } }] },

  { sim: 'opt-modern.em-spectrum-full', missions: [
    // just past the 10 eV line: 10 eV ≤ E < 11.5 eV, 20 px of the magnifier
    { steps: ZOOM(64.5, (LOG(10 * EV) + LOG(11.5 * EV)) / 2), band: { drag: 1, r: 6, axis: 'x' } },
    // 3 eV ≤ E < 10 eV, from 2.5 eV
    { steps: ZOOM(62, (LOG(3 * EV) + LOG(10 * EV)) / 2), band: { drag: 1, r: 6, axis: 'x' } },
    // 650 nm within 5%
    { steps: ZOOM(61, LOG(3e8 / 650e-9)), band: { drag: 1, r: 6, axis: 'x' } }] },

  { sim: 'opt-reflection.refl-laws', missions: [
    // θᵢ = 52° within 2°: the reflected beam passes 5 px from the centre of the 14 px target
    { steps: [['set', 'ref-angle', 52]], band: { slider: 'ref-angle', values: [50, 54] } },
    // 30° to the mirror is θᵢ = 60°, within 2°
    { steps: [['set', 'ref-angle', 60]], band: { slider: 'ref-angle', values: [58, 62] } },
    // θᵢ = 0: the slider's end, and on the canvas the beam, dragged to the normal, locks onto it within 3.5°
    { steps: [['drag', '(W,H)=>{const MY=H-90,t=40*Math.PI/180;return [[W/2-188*Math.sin(t),MY-188*Math.cos(t)],[W/2,MY-170]];}']], band: { drag: 0, r: 6 } }] },

  { sim: 'opt-reflection.plane-mirror', missions: [
    // (the kit is armed by a touch of the sim, not by the question: the next touch finishes it)
    { steps: [ANSWER(2), ['set', 'pm-dist', 2.2]], band: { open: 'a question answered, then any touch of the sim' } },
    // the whole body, 1.80 m, in a mirror from 0.84 to 1.74 m -- and up to 8 cm longer: the bottom edge from 0.76 m
    { steps: [['set', 'pm-top', 1.74], ['set', 'pm-bot', 0.84]], band: { slider: 'pm-bot', values: [0.76, 0.84] } },
    // the person walked 1.5 m or more with the mirror untouched (from 2 m to 0.5 m)
    { steps: [['set', 'pm-dist', 0.5]], band: { open: 'a threshold: a walk of at least 1.5 m' } }] },

  { sim: 'opt-reflection.concave-mirror', missions: [
    // m = −f/(dₒ − f) = −1 within 0.1 at dₒ = 170 mm: f from 81 to 89 mm (dₒ alone: 17 of its 386 positions)
    { steps: [['set', 'cm-do', 170], ['set', 'cm-f', 85]], band: { slider: 'cm-f', values: [81, 89] } },
    // upright and 3× or more: 57 ≤ dₒ < 85 mm
    { steps: [['set', 'cm-do', 70]], band: { open: 'a threshold: m ≥ 3, the object anywhere from 2f/3 to f' } },
    // |m| < ½ beyond 3f = 255 mm
    { steps: [['set', 'cm-do', 280]], band: { open: 'a threshold: |m| < ½, the object beyond 3f' } },
    // |dᵢ| ≥ 10f at dₒ = 85 mm: f from 77 to 93 mm
    { steps: [['set', 'cm-do', 85], ['set', 'cm-f', 85]], band: { slider: 'cm-f', values: [77, 93] } }] },

  { sim: 'opt-reflection.convex-mirror', missions: [
    { steps: [['set', 'cvm-do', 20]], band: { open: 'a threshold: the object within 0.35|f| of the mirror' } },
    // m = |f|/(|f| + dₒ) = 0.5 within 0.03: dₒ from 76 to 95 mm
    { steps: [['set', 'cvm-do', 85]], band: { slider: 'cvm-do', values: [76, 95] } },
    // dₒ ≥ 4|f|: |f| shortened, as the hint says (a phone's bench ends at 300 mm)
    { steps: [['set', 'cvm-f', 50], ['set', 'cvm-do', 250]], band: { open: 'a threshold: dₒ ≥ 4|f|' } }] },

  { sim: 'opt-lenses.convex-lens', missions: [
    // m = −f/(dₒ − f) = −1 within 0.1 at dₒ = 190 mm: f from 90 to 99 mm (dₒ alone: 19 of its 386 positions)
    { steps: [['set', 'cl-do', 190], ['set', 'cl-f', 95]], band: { slider: 'cl-f', values: [90, 99] } },
    // upright and 2× or more: 48 ≤ dₒ < 95 mm
    { steps: [['set', 'cl-do', 60]], band: { open: 'a threshold: m ≥ 2, the object anywhere from f/2 to f' } },
    // |m| = 2 within 0.2 at dₒ = 143 mm (f from 92 to 98 mm); the screen is caught within 10 px of dᵢ
    { steps: [['set', 'cl-do', 143], ['click', 'cl-screen'], ['drag', SCREEN]], band: { drag: 2, r: 6, axis: 'x' } },
    { steps: [['click', 'cl-cover'], ANSWER(3)], band: { open: 'a prediction answered, and the card put over half the lens' } }] },

  { sim: 'opt-lenses.concave-lens', missions: [
    { steps: [['set', 'dcl-do', 20]], band: { open: 'a threshold: m > 0.8, the object within |f|/4' } },
    // m = |f|/(|f| + dₒ) = 0.5 within 0.03: dₒ from 85 to 107 mm
    { steps: [['set', 'dcl-do', 95]], band: { slider: 'dcl-do', values: [85, 107] } },
    { steps: [['set', 'dcl-f', 60], ['set', 'dcl-do', 250]], band: { open: 'a threshold: dₒ ≥ 4|f|' } }] },

  { sim: 'opt-refraction.snell-law', missions: [
    // θ₁ = 0: the slider's end, and the ray dragged to the normal locks onto it within 3.5°
    { steps: [['drag', RAY(35)]], band: { drag: 0, r: 6 } },
    { steps: [['set', 'snell-n1', 1.5], ['set', 'snell-n2', 1]], band: { open: 'a comparison: n₁ > n₂, at any angle short of θc' } },
    // θ₁ + θ₂ = 90° within 3.5° (Brewster, 56.3°): θ₁ from 54° to 58°
    { steps: [['set', 'snell-th', 56]], band: { slider: 'snell-th', values: [54, 58] } }] },

  { sim: 'opt-refraction.tir', missions: [
    // glass to air, θc = 41.81°: from 41.6° (0.2° before it) to 46.3° (4.5° past it)
    { steps: [['set', 'tir-th', 42]], band: { slider: 'tir-th', values: [41.6, 46.3] } },
    // a tenth of the light reflected before θc: from 36.2° up to θc
    { steps: [['set', 'tir-th', 39]], band: { slider: 'tir-th', values: [36.2, 41.8] } },
    { steps: [['set', 'tir-n1', 1.2], ['set', 'tir-n2', 1.5], ['set', 'tir-th', 89]], band: { open: 'a threshold: n₁ < n₂ and θ₁ from 84° to the slider\'s end' } },
    // diamond, θc = 24.42°: from 24.2° to 28.9°
    { steps: [['set', 'tir-n1', 2.42], ['set', 'tir-th', 25]], band: { slider: 'tir-th', values: [24.2, 28.9] } }] },

  { sim: 'opt-refraction.prism', missions: [
    { steps: [ANSWER(3), ['set', 'prism-ang', 56]], band: { open: 'a question answered, then any touch of the sim' } },
    // red's minimum deviation at θ = 53.6° (θ₂ = 30°), within 2°, once δ was seen on both sides (θ ≤ 47°, θ ≥ 60°)
    { steps: [['set', 'prism-ang', 45], ['set', 'prism-ang', 62], ['set', 'prism-ang', 54]], band: { slider: 'prism-ang', values: [52, 55] } },
    // violet trapped (θ < 39.2°), red out (θ > 36.3°): the dispersion of flint gives three degrees, of a slider from 30° to 85°
    { steps: [['set', 'prism-ang', 38]], band: { slider: 'prism-ang', values: [37, 39] } }] },

  { sim: 'opt-refraction.fiber-optics', missions: [
    // θmax = arcsin √(1.50² − 1.46²) = 20.1°: 19° and 20° (2 of 39 positions)
    { steps: [['set', 'fib-ang', 20]], band: { slider: 'fib-ang', values: [19, 20] } },
    { steps: [['set', 'fib-n1', 1.4]], band: { open: 'a comparison: n₁ ≤ n₂' } },
    // the problem's fibre (each index within 0.01: 3 of 51 positions), θmax = 34.1°: 33° and 34°
    { steps: [['set', 'fib-n1', 1.62], ['set', 'fib-n2', 1.52], ['set', 'fib-ang', 34]], band: { slider: 'fib-ang', values: [33, 34] } }] },

  { sim: 'opt-lenses.lens-eye', missions: [
    // (the distance slider is log₁₀ d) the myopic eye's far point, 0.51 m sharp: from 0.40 m (log −0.400)
    { steps: [['click', 'eye-myopia'], ['set', 'eye-dist', -0.31]], band: { slider: 'eye-dist', values: [-0.4, -0.295] } },
    // a star sharp from P = −1.97 D: −2.00 to −2.60 D
    { steps: [['click', 'eye-myopia'], ['set', 'eye-dist', 1.1], ['set', 'eye-P', -2.3]], band: { slider: 'eye-P', values: [-2.6, -2] } },
    // the near point 1/(4 − 10/3 + P) within 2 cm of 25 cm: P from +3.05 to +3.65 D
    { steps: [['click', 'eye-hyper'], ['set', 'eye-P', 3.35]], band: { slider: 'eye-P', values: [3.05, 3.65] } },
    // the normal eye's near point, 0.248 m sharp: up to 0.32 m (log −0.495)
    { steps: [['set', 'eye-dist', -0.55]], band: { slider: 'eye-dist', values: [-0.605, -0.495] } }] },

  { sim: 'opt-lenses.telescope', missions: [
    // M = fₒ/fₑ = 10 within 0.25 with fₑ = 25 mm: fₒ from 245 to 255 mm (3 of 55 positions)
    { steps: [['set', 'tel-fo', 250]], band: { slider: 'tel-fo', values: [245, 255] } },
    // M = 20 within 0.5 and fₒ + fₑ ≤ 300 mm: fₑ = 10 mm, fₒ from 195 to 205 mm
    { steps: [['set', 'tel-fe', 10], ['set', 'tel-fo', 200]], band: { slider: 'tel-fo', values: [195, 205] } },
    { steps: [['set', 'tel-fe', 60], ['set', 'tel-fo', 30]], band: { open: 'a comparison: fₒ < fₑ' } }] },
];
