// Mission recipes (tests/check_missions.js): optics -- light, reflection,
// refraction, lenses (and the full spectrum of the modern-physics chapter,
// which is the same simulation). Canvas points are in the sim's own drawing,
// W × H, as a phone lays it out.
const ANSWER = n => ['click', `.sk-predict .sk-opt:nth-of-type(${n})`];   // an option of the question under the canvas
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
];
