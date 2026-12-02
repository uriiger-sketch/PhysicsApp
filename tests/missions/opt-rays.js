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
];
