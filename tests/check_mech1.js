// Mechanics chapters א-ה (kinematics, vectors, forces, Newton's laws,
// friction and springs): every guided problem recomputed from first
// principles and put through the app's own answer check, the numbers the
// simulations print held to the formulas beside them, and the draggable
// canvases driven by real touch events.
//
//   node tests/check_mech1.js
//
// 1) Each step's stated answer must agree with an independent computation
//    (to its own tolerance, or 1.5 %, whichever is looser). Then, through
//    chkStep() itself: the exact value and its two-significant-figure
//    rounding are accepted, and the classic wrong answers are rejected.
// 2) Simulation readouts, read from what is drawn: x = x0 + vt, v = at,
//    h = v0²/2g, v̄ - v(t0) = kΔt, vector sums and components, ΣF = ma,
//    the incline (sliding and holding), Atwood, W = mg, μN, the stopping
//    distance actually travelled, F = mg cosθ, T = 2π√(m/k), and every
//    slider's default on its own step grid.
// 3) Touch drags that must move the quantity they claim to.
// 4) The learning-experience standards of tests/mech_learning.js.
const { chromium } = require('playwright');
const path = require('path');
const { L, LR } = require('./_lang.js');   // the words of the page's language
const F = 'file://' + (process.env.APP_FILE ? path.resolve(process.env.APP_FILE) : path.resolve(__dirname, '..', 'physics_game_v28.html'));   // APP_FILE: test a language build

let fail = 0, n = 0;
const t = (name, ok, info) => { n++; if (!ok) { fail++; console.log(`   FAIL ${name}${info !== undefined ? ': ' + info : ''}`); } else if (process.env.VERBOSE) console.log(`   PASS ${name}${info !== undefined ? ': ' + info : ''}`); };

const D = Math.PI / 180;
// two significant figures, as a student who rounds would type it
const sf2 = x => { if (!x) return x; const p = Math.floor(Math.log10(Math.abs(x))) - 1; return Math.round(x / 10 ** p) * 10 ** p; };
// key -> [value of every step]; a string is a word answer. W: classic wrong answers per step
const EXPECT = {
  'kinematics.distance-time': { v: [4 - 0, 4 + 1 + 5, 0 - 0], W: [[-4], [5, 0], [10]] },
  'kinematics.const-velocity': (() => { const b = 290 + 100 * 0.5; return { v: [70, b, b / (70 + 100)], W: [[100], [290, 240], [290 / 170, 1.5]] }; })(),
  'kinematics.avg-instant-vel': { v: [(2 * 2 - 1) / 1, (1.5 ** 2 - 1) / 0.5, 2 * 1], W: [[4, 2], [3], [1, 2.5]] },
  'kinematics.acceleration': (() => { const v0 = 90 / 3.6, a = (0 - v0) / 4; return { v: [v0, a, -v0 * v0 / (2 * a)], W: [[90, 324], [-a, -22.5], [100, 25]] }; })(),
  'kinematics.freefall': { v: [80 + 20 ** 2 / 20, 20 / 10, Math.sqrt(20 ** 2 + 2 * 10 * 80)], W: [[20, 80], [4], [40, 20]] },
  'vectors.vec-intro': { v: ['V', 'V', 'S'], W: [['S'], ['S'], ['V']] },
  'vectors.vec-ops': { v: [Math.hypot(5, 12), Math.atan2(12, 5) / D], W: [[17, 7], [22.6]] },
  'vectors.vec-components': { v: [50 * 0.8, 50 * 0.6, 50 * 0.8 + 50], W: [[30], [40], [100]] },
  'forces.force-intro': { v: [5 * 10, 5 * 10, 20], W: [[5], [70], [0]] },
  'forces.inertia': { v: [0.5 * 9.8, 0.5 * 9.8 + 6], W: [[0.5], [4.9, 1.1]] },
  'forces.n3-law': { v: [120, 120 / 60, 120 / 40 * 0.5], W: [[0], [1.2, 3], [1, 0.6]] },
  'forces.force-types': { v: [4 * 10, 0.25 * 40, (20 - 0.25 * 40) / 4], W: [[20], [5], [5]] },
  'forces.tension': { v: [4 * 10, 4 * (10 + 5), 4 * (10 - 4)], W: [[4], [20, 40], [56, 16]] },
  'forces.normal-force': { v: [60 * Math.cos(30 * D), 60 * Math.sin(30 * D)], W: [[60, 30], [52]] },
  'newton2.n2-law': { v: [60 - 24, (60 - 24) / 15, (60 - 24) / 15 * 5], W: [[84], [4, 5.6], [20]] },
  'newton2.n2-apps': { v: [2 * 10 * 0.8, 10 * (0.6 + 0.2 * 0.8), 7.6 ** 2 / (2 * 10 * (0.6 + 0.2 * 0.8))], W: [[20, 12], [4.4, 6], [7.6 ** 2 / 8.8]] },
  'newton2.n2-atwood': { v: [(6 - 4) * 10 / 10, 2 * 4 * 6 * 10 / 10, Math.sqrt(2 * 2 * 2)], W: [[10, 3.33], [60, 40], [8, 4]] },
  'forces2.gravity-force': { v: [55 * 9.8, 55 * 3.72, L('לא')], W: [[55], [89.1, 539], [L('כן')]] },
  'forces2.static-friction': { v: [8 * 10, 0.45 * 80, 0.45 * (8 + 4) * 10], W: [[8], [80, 3.6], [36, 18]] },
  'forces2.kinetic-friction': { v: [0.4 * 5 * 10, -0.4 * 10, 12 ** 2 / (2 * 0.4 * 10)], W: [[2], [4, -20], [36]] },
  'forces2.friction-combined': { v: [0.5 * 60, 28, (40 - 0.3 * 60) / 6], W: [[18], [30], [(40 - 30) / 6, 40 / 6]] },
  'forces2.spring-force': { v: [2 * 10 / 500, 0.5 * 500 * (2 * 10 / 500) ** 2], W: [[4], [0.8, 0]] },
};

(async () => {
  const b = await chromium.launch({ executablePath: require('./_browser'), args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 1300 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => {
    window.__T = [];
    const o = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (s) {
      if (typeof s === 'string') window.__T.push(s.replace(/[⁦-⁩‎‏]/g, ''));
      if (window.__T.length > 8000) window.__T.splice(0, 4000);
      return o.apply(this, arguments);
    };
  });
  await p.goto(F);
  await p.waitForTimeout(700);
  // the physics is checked on the sims' own clock, at 1×: the pace each sim opens at has its own test (check_pace.js)
  await p.evaluate(() => { for (const k in SIM_PACE) SIM_PACE[k] = 1; });
  await p.evaluate(() => { if (window.closeOnboarding) closeOnboarding(); });

  // ── 1. problems ─────────────────────────────────────────────────────
  console.log('\n1) every problem in chapters א-ה, recomputed and put through the answer check');
  const secs = await p.evaluate(() => MECH_CHAPTERS.slice(0, 5).map(c => c.sections.map(s => c.id + '.' + s.id)).flat());
  t('every section of chapters א-ה has an independent computation', secs.every(k => EXPECT[k]) && secs.length === 22, secs.filter(k => !EXPECT[k]).join(' ') || secs.length);
  const tryAns = (k, si, inp) => p.evaluate(([k, si, inp]) => {
    const [c, s] = k.split('.');
    state.subject = 'mechanics'; state.chapter = c; state.section = s; state.tab = 'problem';
    state.problemState[k] = { idx: 0, inputs: [], solved: [], hints: [], feedback: [], done: false, attempts: [] };
    state.problemState[k].inputs[si] = String(inp);
    chkStep(si);
    return !!state.problemState[k].solved[si];
  }, [k, si, inp]);
  for (const k of secs) {
    const E = EXPECT[k]; if (!E) continue;
    const steps = await p.evaluate(k => CONTENT[k].problem.steps.map(s => ({ a: s.answer, tol: s.tolerance || 0 })), k);
    t(k + ': step count', steps.length === E.v.length, steps.length + ' vs ' + E.v.length);
    for (let i = 0; i < steps.length && i < E.v.length; i++) {
      const want = E.v[i], s = steps[i];
      if (typeof want === 'string') {
        t(k + '#' + i + ' word answer', s.a === want && s.tol === -1, s.a);
        t(k + '#' + i + ' accepts "' + want + '"', await tryAns(k, i, want));
        for (const w of E.W[i] || []) t(k + '#' + i + ' rejects "' + w + '"', !(await tryAns(k, i, w)));
        continue;
      }
      const a = parseFloat(s.a), lim = Math.max(s.tol, Math.abs(want) * 0.015);
      t(k + '#' + i + ' stated answer', Math.abs(a - want) <= lim + 1e-9, 'answer ' + s.a + ', computed ' + want.toPrecision(5));
      t(k + '#' + i + ' accepts the exact value', await tryAns(k, i, +want.toPrecision(6)));
      t(k + '#' + i + ' accepts the 2-s.f. rounding ' + sf2(want), await tryAns(k, i, +sf2(want).toPrecision(2)));
      for (const w of E.W[i] || []) t(k + '#' + i + ' rejects the classic wrong ' + (+w.toPrecision(4)), !(await tryAns(k, i, +w.toPrecision(4))));
    }
    const q = await p.evaluate(k => (CONTENT[k].quiz || []).map(x => x.correct >= 0 && x.correct < x.opts.length && new Set(x.opts).size === x.opts.length), k);
    t(k + ': quiz keys in range, no repeated option', q.length >= 5 && q.every(Boolean), q.join(','));
  }

  // ── 2. simulation readouts ──────────────────────────────────────────
  console.log('\n2) the numbers the simulations print agree with the formulas they show');
  const cdp = await ctx.newCDPSession(p);
  const open = async cs => {
    const [c, s] = cs.split('.');
    await p.evaluate(([c, s]) => {
      try { localStorage.setItem('simtip_' + c + '.' + s, '1'); } catch (e) {}
      state.subject = 'mechanics'; state.chapter = c; state.section = s; state.tab = 'sim'; render(); window.scrollTo(0, 0);
    }, [c, s]);
    await p.waitForTimeout(1300);
    await p.evaluate(() => { document.querySelectorAll('.sim-hint').forEach(e => e.remove()); document.querySelector('#app canvas').scrollIntoView({ block: 'start' }); });
    await p.waitForTimeout(200);
    await p.evaluate(() => { window.__T = []; });
  };
  const all = re => p.evaluate(r => { const R = new RegExp(r); return window.__T.filter(s => R.test(s)); }, re);
  const last = async re => { const a = await all(re); return a.length ? a[a.length - 1] : null; };
  const nums = s => (String(s).replace(/−/g, '-').match(/[-+]?\d+(?:\.\d+)?/g) || []).map(Number);
  const set = (id, v) => p.evaluate(([id, v]) => { const e = document.getElementById('inp-' + id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]);
  const click = id => p.evaluate(id => document.getElementById(id).click(), id);
  const fresh = () => p.evaluate(() => { window.__T = []; });
  const close = (a, b2, tol) => Math.abs(a - b2) <= tol;
  // waits on what the sim shows, not on the clock: a slow frame rate stretches sim time
  const until = async (f, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await f()) return true; await p.waitForTimeout(80); } return false; };
  // the sim kit: a mission solved, the live model line, a prediction's options
  const mission = (k, i) => p.evaluate(([k, i]) => !!((state.missions || {})[k] || {})[i], [k, i]);
  const modelTxt = () => p.evaluate(() => { const m = document.querySelector('#app .sk-model'); return m && !m.hidden ? m.textContent.replace(/[⁦-⁩‎‏]/g, '') : ''; });
  const predOpts = () => p.evaluate(() => [...document.querySelectorAll('#app .sk-opt')].map(b => b.textContent));

  // every slider's default must sit on its own step grid, or the browser
  // silently moves it (g = 9.8 on a 1.6 + 0.5k grid became 9.6)
  const grid = [];
  for (const k of await p.evaluate(() => MECH_CHAPTERS.map(c => c.sections.map(s => c.id + '.' + s.id)).flat())) {
    const [c, s] = k.split('.');
    const bad = await p.evaluate(([c, s]) => {
      state.subject = 'mechanics'; state.chapter = c; state.section = s; state.tab = 'sim'; render();
      return [...document.querySelectorAll('#app input[type=range]')]
        .filter(e => Math.abs(parseFloat(e.getAttribute('value')) - parseFloat(e.value)) > 1e-9)
        .map(e => e.id + ' ' + e.getAttribute('value') + '→' + e.value);
    }, [c, s]);
    bad.forEach(x => grid.push(k + ': ' + x));
  }
  t('every mechanics slider starts at the value its label promises', grid.length === 0, grid.join(' | ') || 'all on grid');

  await open('kinematics.const-velocity');
  // waits for the frames themselves (a loaded machine draws fewer per second)
  await until(async () => (await all('^x = .* · {3}t = ')).length > 30, 8000);
  let rows = (await all('^x = .* · {3}t = ')).map(nums);
  t('constant velocity: the printed x is x0 + v·t (v = 2.5 m/s)', rows.length > 30 && rows.every(r => close(r[0], 2.5 * r[1], 2.5 * 0.05 + 0.011)), rows.length + ' frames');

  await open('kinematics.acceleration');
  await until(async () => (await all('^t = .* · {3}x = ')).length > 20, 8000);
  rows = (await all('^t = .* · {3}x = ')).map(nums);   // t, x, v, a
  t('constant acceleration: v = a·t and x = ½at² from rest', rows.length > 20 && rows.every(r => close(r[2], r[3] * r[0], r[3] * 0.05 + 0.06) && close(r[1], 0.5 * r[3] * r[0] ** 2, r[3] * r[0] * 0.05 + 0.06)), rows.length + ' frames');

  await open('kinematics.freefall');
  t('free fall: g starts at 9.8', await p.evaluate(() => document.getElementById('inp-ff-g').value) === '9.8');
  for (const [v0, g] of [[18, 9.8], [12, 1.6]]) {
    await set('v0', v0); await set('ff-g', g); await fresh(); await p.waitForTimeout(250);
    const hm = nums(await last('^hₘₐₓ = '))[0], tu = nums(await last('^' + LR('זמן עלייה = זמן ירידה = ')))[0];
    t(`free fall v0 = ${v0}, g = ${g}: hmax = v0²/2g and t_up = v0/g`, close(hm, v0 * v0 / 2 / g, 0.06) && close(tu, v0 / g, 0.006), hm + ' m, ' + tu + ' s');
  }

  await open('kinematics.avg-instant-vel');
  await p.waitForTimeout(1500);
  const dts = (await all('^Δt = ')).map(s => nums(s)[0]);
  const gaps = (await all('^\\|v̄ − v\\(t₀\\)\\| = ')).map(s => nums(s)[1] !== undefined ? nums(s).pop() : nums(s)[0]);
  const vi = nums(await last('^' + LR('משיק:  v(t₀) = '))).pop();
  const pairs = Math.min(dts.length, gaps.length);
  t('average velocity on x = 1.5t²: v(t0) = 2k·t0 = 3.6 m/s', close(vi, 3.6, 0.0005), vi);
  t('... and the chord exceeds the tangent by exactly kΔt', pairs > 10 && [...Array(pairs).keys()].every(i => close(gaps[i], 1.5 * dts[i], 0.0025)), pairs + ' frames');

  await open('vectors.vec-ops');
  await click('btn-vo-add'); await p.waitForTimeout(300);   // it draws on change only
  let r = nums(await last('^A = \\('));          // Ax Ay Bx By (A+B)x (A+B)y
  let m2 = nums(await last('^\\|A\\+B\\| = '));    // ... |A+B| θ
  const ab = Math.hypot(r[4], r[5]), Am = Math.hypot(r[0], r[1]), Bm = Math.hypot(r[2], r[3]);
  const th = Math.acos((r[0] * r[2] + r[1] * r[3]) / Am / Bm) / D;
  t('vector sum: components add, and |A+B| = √(A²+B²+2AB cosθ)', close(r[4], r[0] + r[2], 0.011) && close(r[5], r[1] + r[3], 0.011) && close(m2[m2.length - 2], ab, 0.011) && close(m2[m2.length - 1], th, 1), JSON.stringify(r) + ' ' + m2.slice(-2));

  await open('vectors.vec-components');
  await set('vc-mag', 3.5); await set('vc-ang', 135); await fresh(); await p.waitForTimeout(300);
  const ax = nums(await last('^Ax = A·cosθ = '))[0], ay = nums(await last('^Ay = A·sinθ = '))[0];
  t('components at |A| = 3.5, θ = 135°: Ax < 0, Ay > 0, the right sizes', close(ax, 3.5 * Math.cos(135 * D), 0.011) && close(ay, 3.5 * Math.sin(135 * D), 0.011), ax + ', ' + ay);

  await open('newton2.n2-law');
  await set('n2-mu', 0.2); await click('btn-n2-reset'); await fresh(); await p.waitForTimeout(400);
  const sf = nums(await last('^ΣF = ')), aa = nums(await last('^a {2}= ')), NN = nums(await last('^N {2}= '));
  t('second law, m = 5 kg, F = 20 N, μ = 0.2: N = mg, ΣF = F − μN, a = ΣF/m', close(NN[0], 49, 0.06) && close(sf[0], 20 - 0.2 * 49, 0.006) && close(aa[0], (20 - 9.8) / 5, 0.0006), NN[0] + ' N, ' + sf[0] + ' N, ' + aa[0]);
  // v(t) and a(t) are plotted against time, not against the frame number
  t('second law: v(t) and a(t) each have a time axis in seconds', (await all('^t \\(s\\)$')).length >= 2, (await all('^t \\(s\\)$')).length);

  await open('newton2.n2-apps');
  await set('inc-mu', 0.2); await click('btn-inc-drop'); await fresh(); await p.waitForTimeout(300);
  const ia = nums(await last('^a = [−+]?[\\d.]+ m/s²$'))[0], iN = nums(await last('^N = mg·cosθ = '))[0];
  t('incline 30°, μ = 0.2, 3 kg, let go at the top: N = mg cosθ and a = −g(sinθ − μ cosθ)', close(iN, 3 * 9.8 * Math.cos(30 * D), 0.06) && close(ia, -9.8 * (0.5 - 0.2 * Math.cos(30 * D)), 0.0006), iN + ' N, ' + ia);
  await set('inc-v0', 5); await click('btn-inc-push'); await fresh(); await p.waitForTimeout(250); await until(async () => /\+ 0\.20×/.test(await modelTxt()), 1500);
  const iu = nums(await last('^a = [−+]?[\\d.]+ m/s²$'))[0], ifk = nums(await last('^fₖ = μN = '))[0];
  t('... pushed up it slides up with a = −g(sinθ + μ cosθ): friction μN now points down the slope', close(iu, -9.8 * (0.5 + 0.2 * Math.cos(30 * D)), 0.0006) && close(ifk, 0.2 * 3 * 9.8 * Math.cos(30 * D), 0.06) && /\+ 0\.20×0\.866\)/.test(await modelTxt()), iu + ', ' + ifk + ' N | ' + await modelTxt());
  await set('inc-theta', 10); await set('inc-mu', 0.3); await click('btn-inc-drop'); await fresh(); await p.waitForTimeout(400);
  const hold = await last('^fₛ = mg·sinθ = ');
  t('... at 10° with μ = 0.3 it holds, and friction is mg sinθ, not μN', !!hold && close(nums(hold)[0], 3 * 9.8 * Math.sin(10 * D), 0.06) && !!(await last('^a = 0\\.000 m/s²$')), hold);

  await open('forces.tension');
  await set('ten-ea', 2); await fresh(); await p.waitForTimeout(300);
  const at = await last('^' + LR('אטווד:  a = ')), el = await last('^' + LR('במעלית:  T = m(g + a) = '));
  const g = 9.8, A1 = (5 - 3) * g / 8, T1 = 2 * 3 * 5 * g / 8;
  t('tension: Atwood a and T, the lift T = m(g + a)', close(nums(at)[0], A1, 0.006) && close(nums(at).pop(), T1, 0.06) && close(nums(el).pop(), 3 * (g + 2), 0.06), at + ' | ' + el);

  await open('newton2.n2-atwood');
  await set('atw-m1', 2); await set('atw-m2', 7); await fresh(); await p.waitForTimeout(300);
  const h1 = nums(await last('^T₁ = [\\d.]+ N$'))[0], h2 = nums(await last('^T₂ = [\\d.]+ N$'))[0];
  t('Atwood 2 kg and 7 kg, braked: each side of the string reads its own weight, T₁ = m₁g, T₂ = m₂g', close(h1, 19.6, 0.051) && close(h2, 68.6, 0.051), h1 + ' N, ' + h2 + ' N');
  await click('btn-atw-launch'); await fresh(); await p.waitForTimeout(300); await until(async () => /\(7\.0−2\.0\)/.test(await modelTxt()), 2000);
  const aw = nums(await last('^a = [\\d.]+ m/s²$'))[0], tw = nums(await last('^T = [\\d.]+ N'))[0];
  const s1 = nums(await last('^T₁ = [\\d.]+ N$'))[0], s2 = nums(await last('^T₂ = [\\d.]+ N$'))[0];
  t('... released: a = (m2−m1)g/(m1+m2), T = 2m1m2g/(m1+m2) on both scales, between m₁g and m₂g', close(aw, 5 * 9.8 / 9, 0.0006) && close(tw, 2 * 2 * 7 * 9.8 / 9, 0.006) && s1 === s2 && close(s1, tw, 0.051) && 19.6 < tw && tw < 68.6, aw + ', ' + tw + ' (' + s1 + ', ' + s2 + ')');
  t('... and the model line substitutes the numbers', /\(7\.0−2\.0\)×9\.8\/9\.0 = 5\.444 m\/s²/.test(await modelTxt()), await modelTxt());

  await open('forces2.gravity-force');
  await set('gf-m', 55); await fresh(); await p.waitForTimeout(300);
  const gs = [...new Set((await all('^g = [\\d.]+')).map(s => nums(s)[0]))], ws = new Set((await all('^W = [\\d.]+ N$')).map(s => nums(s)[0]));
  // printed to 0.1 N below 100 N, to 1 N above
  t('weight on six bodies: W = mg for m = 55 kg', gs.length === 6 && gs.every(gg => ws.has(55 * gg < 100 ? Math.round(550 * gg) / 10 : Math.round(55 * gg))), gs.join(',') + ' → ' + [...ws].join(','));

  await open('forces2.static-friction');
  await set('sft-mass', 5); await set('sft-mu', 0.7); await fresh(); await p.waitForTimeout(300);
  const mu = await last('^μₛN = [\\d.]+ N$');
  t('static friction ceiling μₛN = μₛ·mg', !!mu && close(nums(mu).pop(), 0.7 * 5 * 9.8, 0.06), mu);

  await open('forces2.kinetic-friction');
  await set('kf-v0', 8); await set('kf-mu', 0.4); await fresh(); await p.waitForTimeout(200);
  const pr = await last('^a = −μₖg = ');
  const dWant = 64 / (2 * 0.4 * 9.8);
  t('kinetic friction: a = −μg and d = v0²/(2μg) printed', !!pr && close(nums(pr)[0], -0.4 * 9.8, 0.006) && close(nums(pr).pop(), dWant, 0.006), pr);
  await click('btn-kf-launch');
  await p.waitForTimeout(3500);
  const xs = (await all('^v = [\\d.]+ m/s {5}x = ')).map(s => nums(s));
  const xEnd = xs.length ? xs[xs.length - 1][1] : NaN;
  t('... and the block actually stops at that distance', close(xEnd, dWant, 0.02 * dWant), xEnd + ' m of ' + dWant.toFixed(2));

  await open('forces2.friction-combined');
  await fresh(); await p.waitForTimeout(300);
  const fN = nums(await last('^N = mg·cosθ = '))[0], fW = nums(await last('^W∥ = mg·sinθ = '))[0], fs = await last('^fₛ = [\\d.]+ N \\(');
  t('rough incline 20°, 5 kg, held: N = mg cosθ, and fₛ = mg sinθ', close(fN, 5 * 9.8 * Math.cos(20 * D), 0.06) && close(fW, 5 * 9.8 * Math.sin(20 * D), 0.06) && !!fs && close(nums(fs)[0], fW, 0.051), fN + ', ' + fW + ', ' + fs);

  await open('forces2.spring-force');
  await set('sf-k', 100); await set('sf-m', 1); await fresh(); await p.waitForTimeout(300);
  const Tsp = await last('T = 2π√\\(m/k\\) = ');
  t('spring: T = 2π√(m/k) for 1 kg on 100 N/m', !!Tsp && close(nums(Tsp).pop(), 2 * Math.PI * 0.1, 0.006), Tsp);

  await open('forces.normal-force');
  await set('nf-theta', 30); await fresh(); await p.waitForTimeout(300);
  const nf = nums(await last('^N = mg·cosθ = '))[0];
  t('normal force on a 30° slope: N = mg cosθ (4 kg)', close(nf, 4 * 9.8 * Math.cos(30 * D), 0.06), nf);

  await open('forces.n3-law');
  const n3 = async () => {   // one push: the two gauges (each from its own skater's Δp), and the speeds after it
    await click('btn-n3-push'); await p.waitForTimeout(300);
    const fa = (await all('^' + LR('על A: ') + '\\d')).map(s => nums(s)[0]), fb = (await all('^' + LR('על B: ') + '\\d')).map(s => nums(s)[0]);
    const pa = await last('^' + LR('F על A = ') + '\\d'), pb = await last('^' + LR('F על B = ') + '\\d');
    const slow = await last('^' + LR('מגע! · הילוך איטי ×') + '\\d');
    await fresh(); await until(async () => (await all('^v = [−+][\\d.]+ m/s$')).length >= 4 && (await all('^Σp = ')).length >= 6, 4000);
    const vs = (await all('^v = [−+][\\d.]+ m/s$')).map(s => nums(s)[0]);
    const sp = (await all('^Σp = ')).slice(-20).map(s => nums(s).pop());
    return { fa, fb, pa: pa && nums(pa)[0], pb: pb && nums(pb)[0], vA: Math.min(...vs), vB: Math.max(...vs), sp, slow, dt: nums((await modelTxt()).match(/Δt = [\d.]+ s/) || '')[0] };
  };
  // The push lasts as long as the hands touch: while the pusher's arms straighten,
  // the skaters move apart by d = 0.625 m, so Δt = √(2d/(F/mA + F/mB)) — and a push
  // shorter than 0.8 s is shown in slow motion, ×⌈0.8/Δt⌉, said on the canvas.
  const n3dt = (F, a, b) => Math.sqrt(2 * 0.625 / (F / a + F / b));
  let r3 = await n3(), dt3 = n3dt(300, 60, 30), slow = r3.slow;
  t('third law: the two measured forces are equal during the push (A pushes, 60 kg on 30 kg)', r3.fa.length > 0 && r3.fa.some(x => x > 0) && r3.fa.every((x, i) => r3.fb[i] === undefined || x === r3.fb[i]) && r3.pa === 300 && r3.pb === 300, r3.fa.slice(0, 4) + ' / ' + r3.fb.slice(0, 4) + ' | ' + r3.pa + ', ' + r3.pb);
  t('... and the skaters\' Σp stays 0', r3.sp.length > 5 && r3.sp.every(x => Math.abs(x) < 0.051), r3.sp.slice(-3).join(','));
  t('... the push lasts while the arms straighten, Δt = √(2d/(F/mA + F/mB)) = ' + dt3.toFixed(3) + ' s, shown ×3 slower', close(r3.dt, dt3, 0.0051) && !!slow && nums(slow).pop() === 3, r3.dt + ' s, ' + slow);
  t('... equal impulses F·Δt: vA = −FΔt/60, vB = +FΔt/30', close(r3.vA, -300 * dt3 / 60, 0.006) && close(r3.vB, 300 * dt3 / 30, 0.006), r3.vA + ', ' + r3.vB);
  await click('btn-n3-reset'); await click('btn-n3-who');
  r3 = await n3();
  t('... when B pushes instead, nothing changes: the same 300 N on each, the same speeds', r3.fa.some(x => x === 300) && r3.fa.every((x, i) => r3.fb[i] === undefined || x === r3.fb[i]) && close(r3.vA, -300 * dt3 / 60, 0.006) && close(r3.vB, 300 * dt3 / 30, 0.006), r3.vA + ', ' + r3.vB);
  // the hardest push on the lightest pair: short, and bounded by the arms (it used
  // to last 0.5 s, and the arms stretched 7.5 m)
  await click('btn-n3-reset'); await click('btn-n3-who'); await set('n3-mA', 20); await set('n3-mB', 20); await set('n3-F', 600);
  r3 = await n3(); dt3 = n3dt(600, 20, 20); slow = r3.slow;
  t('third law: 600 N between two 20 kg skaters — Δt = ' + dt3.toFixed(3) + ' s, ×6 slower on screen, v = ±FΔt/m', close(r3.dt, dt3, 0.0051) && !!slow && nums(slow).pop() === 6 && close(r3.vA, -600 * dt3 / 20, 0.006) && close(r3.vB, 600 * dt3 / 20, 0.006) && r3.pa === 600 && r3.pb === 600, r3.dt + ' s, ' + slow + ', ' + r3.vA + ', ' + r3.vB);
  // the section's problem: 120 N between 60 kg and 40 kg lasts its 0.5 s
  await click('btn-n3-reset'); await set('n3-mA', 60); await set('n3-mB', 40); await set('n3-F', 120);
  r3 = await n3();
  t('... the section\'s problem rebuilt: 120 N, 60 kg and 40 kg — Δt = 0.50 s, vA = −1.00 m/s, vB = +1.50 m/s', r3.dt === 0.5 && close(r3.vA, -1, 0.006) && close(r3.vB, 1.5, 0.006), r3.dt + ' s, ' + r3.vA + ', ' + r3.vB);
  await click('btn-n3-reset'); await set('n3-mB', 30); await set('n3-F', 300);

  // ── 3. touch ────────────────────────────────────────────────────────
  console.log('\n3) draggable canvases, by touch');
  const rect = () => p.evaluate(() => { const q = document.querySelector('#app canvas').getBoundingClientRect(); return { x: q.left, y: q.top, w: q.width }; });
  const drag = async (rr, pts) => {
    const P = q => ({ x: rr.x + q[0], y: rr.y + q[1] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [P(pts[0])] });
    for (let i = 1; i < pts.length; i++) { await p.waitForTimeout(40); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [P(pts[i])] }); }
    await p.waitForTimeout(40);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await p.waitForTimeout(150);
  };
  const val = id => p.evaluate(id => parseFloat(document.getElementById('inp-' + id).value), id);
  let rr, W;

  await open('newton2.n2-law'); rr = await rect(); W = rr.w;
  await drag(rr, [[W / 2, 30], [W / 2 + 20, 30], [W / 2 + 56, 30]]);
  t('second law: dragging the top bar sets F = 40 N', close(await val('n2-F'), 40, 1.01), await val('n2-F'));

  await open('vectors.vec-components'); rr = await rect(); W = rr.w;
  const CX = W / 2, CY = 60 + 4 * 36 + 10;
  await drag(rr, [[CX + 2.75 * 36, CY - 1.75 * 36], [CX + 1 * 36, CY - 2 * 36], [CX - 2 * 36, CY - 2 * 36]]);
  t('components: dragging the tip to (−2, 2) gives θ = 135°, |A| = 2.8', close(await val('vc-ang'), 135, 1.01) && close(await val('vc-mag'), Math.hypot(2, 2), 0.06), (await val('vc-ang')) + '°, ' + (await val('vc-mag')));

  await open('newton2.n2-apps'); rr = await rect(); W = rr.w;
  const RX = W < 600 ? 56 : 76, RY = (W < 600 ? 500 : 460) - 48;
  await drag(rr, [[RX + 100 * Math.cos(30 * D), RY - 100 * Math.sin(30 * D)], [RX + 100 * Math.cos(38 * D), RY - 100 * Math.sin(38 * D)], [RX + 100 * Math.cos(45 * D), RY - 100 * Math.sin(45 * D)]]);
  t('incline: dragging the ramp tilts it to 45°', close(await val('inc-theta'), 45, 1.01), await val('inc-theta'));
  await set('inc-theta', 30); await fresh();
  const bx0 = RX - 17 - 3, by0 = RY - 17;   // the block, resting on the floor at the foot
  await drag(rr, [[bx0, by0], [bx0 + 40 * Math.cos(30 * D), by0 - 40 * Math.sin(30 * D)], [bx0 + 75 * Math.cos(30 * D), by0 - 75 * Math.sin(30 * D)]]);
  await p.waitForTimeout(120);
  const pv = (await all('^v = \\+[\\d.]+ m/s$')).map(x => nums(x)[0]);
  t('incline: pulling the block 5 m/s worth up the slope pushes it off at v0 = 5 m/s', close(await val('inc-v0'), 5, 0.051) && pv.length > 0 && Math.max(...pv) <= 5 + 1e-9 && Math.max(...pv) > 4, (await val('inc-v0')) + ' m/s, first v ' + Math.max(...pv));

  await open('kinematics.const-velocity');
  await click('btn-cv-reset'); rr = await rect(); W = rr.w;
  const GL = 58, GR = W - 34, VPX = Math.min(18, (GR - GL) / 32), x0px = GL + 10 / 20 * (GR - GL);
  await drag(rr, [[x0px, 112], [x0px + 2 * VPX, 112], [x0px + 4 * VPX, 112]]);
  t('constant velocity: dragging from the ball sets v = +4 m/s', close(await val('cv-v'), 4, 0.51), await val('cv-v'));

  // ── 3b. the rebuilt simulations: missions, predictions, model line ───
  console.log('\n3b) rebuilt simulations: their physics, their missions and predictions');
  const tap = async (rr, x, y) => drag(rr, [[x, y], [x, y]]);

  // free fall: the flight is v = v0 − gt, y = v0t − ½gt², and a = −g at EVERY instant
  await open('kinematics.freefall');
  t('free fall: a prediction is asked first — four options, "a at the top"', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  await set('v0', 18); await set('ff-g', 9.8); await fresh();
  // read in short stretches: the label log keeps only the last few thousand texts
  await click('btn-throw');
  let ff = [];
  const ffLanded = r => r && r[0] > 0.5 && r[3] === 0;
  for (let k = 0; k < 14 && !ffLanded(ff[ff.length - 1]); k++) { await p.waitForTimeout(650); ff = ff.concat((await all('^t = [\\d.]+ s +· ')).map(nums)); await fresh(); }   // t y v a
  const inAir = ff.filter(r => r[0] > 0.02 && r[0] < 2 * 18 / 9.8 - 0.02);
  // (t is printed to 0.01 s, y and v to 0.1: each frame is held to its own rounding)
  t('free fall: every frame in the air obeys v = v0 − gt and y = v0t − ½gt²', inAir.length > 40 && inAir.every(r => close(r[2], 18 - 9.8 * r[0], 0.05 + 9.8 * 0.005 + 1e-9) && close(r[1], 18 * r[0] - 4.9 * r[0] ** 2, 0.05 + Math.abs(18 - 9.8 * r[0]) * 0.005 + 1e-9)), inAir.length + ' frames');
  const nearTop = inAir.filter(r => Math.abs(r[2]) < 1.5);
  t('... and a = −9.8 m/s² in every one of them, the frames around the top included', inAir.every(r => r[3] === -9.8) && nearTop.length > 0, nearTop.length + ' frames with |v| < 1.5 m/s');
  const landed = ff[ff.length - 1];
  t('... on the ground after landing it rests: v = 0, a = 0, t = 2v0/g', close(landed[0], 2 * 18 / 9.8, 0.006) && landed[2] === 0 && landed[3] === 0, landed.join(', '));
  await until(async () => /= −18\.0 m\/s/.test(await modelTxt()), 2000);
  t('... the model line substitutes the numbers: v = v0 − g·t', /v = v₀ − g·t = 18 − 9\.8×3\.67 = −18\.0 m\/s/.test(await modelTxt()), await modelTxt());
  // ... as the velocity it struck the ground with: at rest, the line agrees with the readout
  const ffm = await modelTxt();
  t('... and says it has landed: −18.0 m/s is the impact velocity, and now v = 0 · a = 0, as the readout shows', ffm.includes(L('נחת: פגע בקרקע במהירות ')) && ffm.includes(L(', ועכשיו הוא במנוחה: ')) && /v = 0\s·\sa = 0$/.test(ffm.trim()), ffm);
  // mission 2: drag the time cursor to the top
  rr = await rect(); W = rr.w;
  const ffSW = W < 600 ? Math.round(W * 0.42) : Math.min(320, Math.round(W * 0.38)), ffGX = ffSW + (W < 600 ? 28 : 40), ffGW = W - ffGX - 12;
  await fresh(); await drag(rr, [[ffGX + ffGW * 0.3, 120], [ffGX + ffGW * 0.45, 120], [ffGX + ffGW * 0.5 + 3, 120]]);
  await p.waitForTimeout(250);
  const top = nums(await last('^t = [\\d.]+ s +· '));
  t('free fall: dragging along the graph moves the ball in time — at the top v = 0 and still a = −g', close(top[0], 18 / 9.8, 0.006) && top[2] === 0 && top[3] === -9.8 && close(top[1], 18 * 18 / 19.6, 0.06), top.join(', '));
  t('... which solves the mission "the acceleration at the top"', await mission('kinematics.freefall', 1));
  // mission 1: pull v0 = 14 m/s straight off the ball, and the ball goes to 10 m
  await click('btn-throw'); await fresh();
  await until(async () => ffLanded(nums(await last('^t = [\\d.]+ s +· ') || '')), 9000);
  rr = await rect(); W = rr.w;
  const ffAX = 36, ffBX = Math.round(ffAX + (ffSW - ffAX) / 2 + 6), ffG = 460 - 40, ffAIM = (ffG - 34 - 44) / 30, ffR = 9 + 5 * Math.cbrt(0.5);
  await fresh(); await drag(rr, [[ffBX, ffG - ffR], [ffBX, ffG - ffR - 7 * ffAIM], [ffBX, ffG - ffR - 14 * ffAIM]]);
  t('free fall: pulling 14 m/s worth up from the ball sets v0 = 14 m/s', close(await val('v0'), 14, 0.01), await val('v0'));
  await until(() => mission('kinematics.freefall', 0), 6000);
  const hm14 = nums(await last('^hₘₐₓ = '))[0];
  t('... and throws it: h_max = v0²/2g = 10.0 m, mission "reach 10 m" solved', close(hm14, 10, 0.051) && await mission('kinematics.freefall', 0), hm14);
  // mission 3: the mass does not enter
  const T6 = [];
  for (const mm of [0.5, 5]) {
    await until(async () => ffLanded(nums(await last('^t = [\\d.]+ s +· ') || '')), 9000);
    await set('v0', 6); await set('ff-m', mm); await click('btn-throw'); await fresh(); await p.waitForTimeout(300);
    await until(async () => ffLanded(nums(await last('^t = [\\d.]+ s +· ') || '')), 6000);
    T6.push(nums(await last('^t = [\\d.]+ s +· '))[0]);
  }
  t('free fall: a 0.5 kg and a 5 kg ball thrown at 6 m/s land at the same t = 2v0/g', T6.every(x => close(x, 12 / 9.8, 0.006)) && await mission('kinematics.freefall', 2), T6.join(' s, ') + ' s');
  // one scale for a(t) whatever g is, so the Moon and Jupiter look different: the
  // grid runs from −30 to +10 m/s² for both (it was rescaled to each g)
  const ffAGrid = async g => { await set('ff-g', g); await fresh(); await p.waitForTimeout(300);
    return [...new Set((await all('^[−+]?\\d+$')).map(s => nums(s)[0]))]; };
  const gMoon = await ffAGrid(1.6), gJup = await ffAGrid(25);
  t('free fall: the a(t) graph has one scale for the Moon and for Jupiter, −30 to +10 m/s²', [gMoon, gJup].every(G => G.includes(-30) && G.includes(10) && !G.includes(-40)), gMoon.join(',') + ' | ' + gJup.join(','));
  await set('ff-g', 9.8);

  // position–time: a flat graph, path vs displacement, moving + on the − side
  await open('kinematics.distance-time');
  rr = await rect(); W = rr.w;
  const pX = xm => 66 + (xm + 10) * (W - 36 - 66) / 20, pY = 120;
  await tap(rr, pX(0), pY); await until(() => mission('kinematics.distance-time', 0), 4000);
  t('position–time: the ball held still for 2 s draws a flat x(t) — mission solved', await mission('kinematics.distance-time', 0));
  await drag(rr, [0, 1, 2, 3, 4, 3, 2, 1, 0].map(x => [pX(x), pY]));
  await until(() => mission('kinematics.distance-time', 1), 2000);
  const ptm = await modelTxt();
  t('... 4 m out and back: s ≥ 2|Δx| — mission solved; the model line gives s and Δx', await mission('kinematics.distance-time', 1) && /s = [\d.]+ m/.test(ptm) && /Δx = x − x₀ = /.test(ptm), ptm);
  await drag(rr, [-8, -7.6, -7.2, -6.8, -6.4, -6, -5.6, -5.2, -4.8, -4.4, -4, -3.6, -3.2, -2.8, -2.4].map(x => [pX(x), pY]));
  await until(() => mission('kinematics.distance-time', 2), 2000);
  t('... moving right while x < −1 — mission "the direction is the sign of Δx" solved', await mission('kinematics.distance-time', 2));

  // constant velocity: a falling line, a crossing at 4 s, a flat line
  await open('kinematics.const-velocity');
  t('constant velocity: a prediction is asked first — a steep rising x(t)', (await predOpts()).length === 4);
  await set('cv-v', -2); await until(() => mission('kinematics.const-velocity', 0), 3000);
  t('constant velocity: v = −2 m/s makes x(t) fall — mission solved', await mission('kinematics.const-velocity', 0));
  await set('cv-x0', -8); await set('cv-v', 2); await until(() => mission('kinematics.const-velocity', 1), 7000);
  t('... x₀ = −8 m, v = +2 m/s crosses x = 0 at t = 4 s — mission solved', await mission('kinematics.const-velocity', 1) && /x = x₀ \+ v·t = −8 \+ 2\.0×/.test(await modelTxt()), await modelTxt());
  await set('cv-v', 0); await until(() => mission('kinematics.const-velocity', 2), 3000);
  t('... v = 0: a horizontal line — mission solved', await mission('kinematics.const-velocity', 2));

  // average vs instantaneous velocity
  await open('kinematics.avg-instant-vel');
  rr = await rect(); W = rr.w;
  const aX = tv => 62 + tv / 5 * (W - 22 - 62), aY = 200;
  await drag(rr, [[aX(1.2), aY], [aX(1.6), aY], [aX(2.0), aY]]);
  await until(() => mission('kinematics.avg-instant-vel', 1), 2000);
  t('average/instantaneous: P₀ dragged to t₀ = 2 s on x = 1.5t² gives v(t₀) = 6 m/s — mission solved', await mission('kinematics.avg-instant-vel', 1));
  await fresh(); await p.waitForTimeout(150);
  const dtNow = nums(await last('^Δt = '))[0];
  await drag(rr, [[aX(2 + dtNow) + 3, aY], [aX(2 + dtNow / 2), aY], [aX(2.03), aY]]);
  await until(() => mission('kinematics.avg-instant-vel', 0), 2000);
  t('... P₁ dragged in to Δt = 0.03 s: the chord meets the tangent — mission solved', await mission('kinematics.avg-instant-vel', 0));
  await set('ai-k', 1);
  await drag(rr, [[aX(2), aY], [aX(1.5), aY], [aX(1), aY]]);
  await fresh(); await p.waitForTimeout(150);
  const dt2 = nums(await last('^Δt = '))[0];
  await drag(rr, [[aX(1 + dt2) + 3, aY], [aX(1.5), aY], [aX(2), aY]]);
  await until(() => mission('kinematics.avg-instant-vel', 2), 2000);
  const sec = await last('^' + LR('מיתר:  v̄ = Δx/Δt = '));
  t('... the section\'s problem, k = 1 between 1 s and 2 s: v̄ = 3 m/s while v(1) = 2 m/s — mission solved', await mission('kinematics.avg-instant-vel', 2) && close(nums(sec).pop(), 3, 0.05), sec);

  // acceleration: negative a that speeds up, a turn-around, 10 m in 2 s
  await open('kinematics.acceleration');
  t('acceleration: a prediction is asked first — negative velocity and negative acceleration', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  await set('acc-v0', -4); await set('acc-a', -3);
  await until(() => mission('kinematics.acceleration', 0), 4000);
  t('acceleration: v₀ = −4 m/s, a = −3 m/s² — speeding up with a < 0, mission solved', await mission('kinematics.acceleration', 0));
  await set('acc-v0', 6); await set('acc-a', -4);
  await until(() => mission('kinematics.acceleration', 1), 5000);
  t('... v₀ = +6 m/s, a = −4 m/s² turns round — mission solved', await mission('kinematics.acceleration', 1));
  await set('acc-a', 5); await set('acc-v0', 0); await fresh(); await p.waitForTimeout(500);
  // the area label and the status line of ONE frame (the area is drawn first)
  const am = await modelTxt(), [ar, axl] = await p.evaluate(re => { const T = window.__T, R = new RegExp(re);
    let i = T.length - 1; while (i >= 0 && !/^t = .* · {3}x = /.test(T[i])) i--;
    let j = i; while (j >= 0 && !R.test(T[j])) j--; return [T[j], T[i]]; }, '^' + LR('שטח = Δx = '));
  const axs = nums(axl);
  t('... the model line is v = v₀ + at, and the area under v(t) is the x travelled', /v = v₀ \+ at = 0 \+ 5\.0×/.test(am) && !!ar && Math.abs(nums(ar)[0] - axs[1]) <= 0.1, am + ' | ' + ar + ' | x ' + axs[1]);
  await until(() => mission('kinematics.acceleration', 2), 4000);
  t('... from rest with a = 5 m/s² it reaches x = 10 m at t = 2.00 s — mission solved', await mission('kinematics.acceleration', 2));
  // a changed mid-run: a new run from x = 0, so v = v₀ + at and x = v₀t + ½at² hold
  // for the numbers on the screen (they used to multiply the new a by the whole t)
  await set('acc-v0', 0); await set('acc-a', 3); await p.waitForTimeout(900); await set('acc-a', -2); await p.waitForTimeout(700);
  const amc = await modelTxt(), mv = /v = v₀ \+ at = 0 − 2\.0×([\d.]+) = ([−+]?[\d.]+) m\/s/.exec(amc), mx = /x = v₀t \+ ½at² = 0×([\d.]+) − ½×2\.0×([\d.]+)² = ([−+]?[\d.]+) m/.exec(amc);
  const mvT = mv && +mv[1], mvV = mv && +mv[2].replace('−', '-'), mxX = mx && +mx[3].replace('−', '-');
  t('... changing a mid-run starts a new run: the model line v = v₀ + at and x = v₀t + ½at² add up for a = −2 m/s²', !!mv && !!mx && mvT < 1 && close(mvV, -2 * mvT, 0.016) && close(mxX, -mvT * mvT, 0.011 + 2 * mvT * 0.005), amc);

  // the normal force: a constraint, not mg
  await open('forces.normal-force');
  t('normal force: a prediction is asked first — N on a 30° slope', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  await set('nf-F', 20); await fresh(); await p.waitForTimeout(300);
  const nf20 = nums(await last('^N = \\(mg \\+ F\\)·cosθ = '))[0];
  t('normal force: pressing 20 N on a flat surface gives N = mg + F = 59.2 N — mission solved', close(nf20, 4 * 9.8 + 20, 0.051) && await mission('forces.normal-force', 0), nf20);
  await set('nf-F', -15); await fresh(); await p.waitForTimeout(300);
  const nfm = nums(await last('^N = \\(mg \\+ F\\)·cosθ = '))[0];
  t('... pulling up 15 N: N = mg − F = 24.2 N < mg — mission solved', close(nfm, 4 * 9.8 - 15, 0.051) && await mission('forces.normal-force', 1), nfm);
  await set('nf-mass', 1); await fresh(); await p.waitForTimeout(300);
  // a pull beyond the weight would lift the block off; the slider stops at the weight
  // (it used to stay at −15 N while the sim silently used −9.8 N and drew "F = 10 N")
  const nf1 = nums(await last('^N = \\(mg \\+ F\\)·cosθ = '))[0], nfF1 = await last('^F = \\d+ N$');
  t('... a 1 kg block: the hand can pull at most its weight — the slider stops at −9 N, the drawing says F = 9 N, N = 9.8 − 9 = 0.8 N', (await val('nf-F')) === -9 && nfF1 === 'F = 9 N' && close(nf1, 0.8, 0.051), (await val('nf-F')) + ' | ' + nfF1 + ' | N = ' + nf1);
  await set('nf-mass', 4);
  t('... and back at 4 kg the pull may again reach 20 N', await p.evaluate(() => document.getElementById('inp-nf-F').min) === '-20');
  await set('nf-F', 0); await set('nf-theta', 60); await fresh(); await p.waitForTimeout(300);
  t('... no hand, 60°: N = mg cos60° = ½mg — mission solved', close(nums(await last('^N = mg·cosθ = '))[0], 19.6, 0.051) && await mission('forces.normal-force', 2));

  // the second law: the net force sets the change, not the motion
  await open('newton2.n2-law');
  t('second law: a prediction is asked first — the net force on a crate that slides and slows', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  await set('mass', 10); await set('n2-mu', 0); await set('n2-F', 20); await click('btn-n2-reset');
  await until(() => mission('newton2.n2-law', 1), 3000);
  t('second law: 20 N on 10 kg, smooth floor: a = 2.00 m/s² — mission solved', await mission('newton2.n2-law', 1) && nums(await last('^a {2}= '))[0] === 2);
  await set('mass', 5); await set('n2-mu', 0.2); await set('n2-F', 25); await click('btn-n2-reset');
  await until(() => mission('newton2.n2-law', 2), 3000);
  t('... 25 N on 5 kg with μ = 0.2: a = (25 − 9.8)/5 = 3.04 m/s² — mission solved', await mission('newton2.n2-law', 2) && nums(await last('^a {2}= '))[0] === 3.04);
  await p.waitForTimeout(600); await set('n2-F', 0); await fresh();
  await until(() => mission('newton2.n2-law', 0), 3000); await until(async () => /ΣF = F \+ f = 0\.0/.test(await modelTxt()), 2000);
  await until(async () => !!(await last('^ΣF = ')), 3000);   // a frame drawn since fresh()
  const sf0 = nums(await last('^ΣF = '))[0];
  t('... let go while it moves: ΣF = −μmg = −9.8 N with the block still moving right — mission solved', await mission('newton2.n2-law', 0) && sf0 === -9.8 && /ΣF = F \+ f = 0\.0 − 9\.8 = −9\.8 N/.test(await modelTxt()), sf0 + ' | ' + await modelTxt());

  // tension: the elevator and the Atwood machine
  await open('forces.tension');
  t('tension: a prediction is asked first — an elevator going down and slowing', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  await set('ten-ea', 3); await p.waitForTimeout(700); await set('ten-ea', -2);
  await until(() => mission('forces.tension', 0), 3000);
  t('tension: an elevator moving up while braking (a < 0) gives T < mg — mission solved', await mission('forces.tension', 0));
  await set('ten-ea', -9.8); await fresh(); await p.waitForTimeout(300);
  const tFree = await last('^' + LR('במעלית:  T = m(g + a) = '));
  t('... a = −g: the string goes slack, T = 0 — mission solved', nums(tFree).pop() === 0 && await mission('forces.tension', 1), tFree);
  await set('ten-ea', 0); await fresh();
  // (waits for the frames that draw it: a loaded machine may draw none in 200 ms)
  await until(async () => !!(await last('^' + LR('בלומה') + '$')) && !!(await last('^T₂ = W₂$')), 3000);
  t('... before the release the Atwood pulley is braked: the drawing says so, and T₁ = W₁, T₂ = W₂ beside the ropes', !!(await last('^' + LR('בלומה') + '$')) && !!(await last('^T₁ = W₁$')) && !!(await last('^T₂ = W₂$')));
  await click('btn-ten-launch'); await until(() => mission('forces.tension', 2), 3000);
  t('... released, the Atwood T = 36.8 N lies between W₁ = 29.4 N and W₂ = 49 N — mission solved', await mission('forces.tension', 2) && !!(await last('^T = 36\\.8 N$')));

  // force and its measurement: the spring scale reads the tension, not "the weight"
  await open('forces.force-intro');
  t('spring scale: a prediction is asked first — a book pushed up gently while it hangs', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  rr = await rect(); W = rr.w;
  const fbPH = W < 480, fbOx = Math.max(32, W * 0.09), fbOy = fbPH ? 400 : 500 * 0.83, fbSX = fbPH ? W * 0.56 : W * 0.5;
  await drag(rr, [[fbOx, fbOy], [fbSX - 40, 330], [fbSX, 300]]);
  await until(() => mission('forces.force-intro', 0), 4000); await until(async () => close(nums(await last('^' + LR('המד מודד את המתיחות:  T = ') + '[\\d.]+'))[0], 9.8, 0.011), 4000);
  const rd = async () => nums(await last('^' + LR('המד מודד את המתיחות:  T = ') + '[\\d.]+'))[0];
  t('spring scale: the 1 kg book at rest reads T = W = 9.80 N — mission solved', close(await rd(), 9.8, 0.011) && await mission('forces.force-intro', 0), await rd());
  await set('fbd-F', 9.8); await until(() => mission('forces.force-intro', 1), 4000);
  t('... pushing up with F = W = 9.8 N the scale reads 0 and the book still hangs at rest — mission solved', await mission('forces.force-intro', 1));
  await set('fbd-F', -4.9); await until(() => mission('forces.force-intro', 2), 4000); await until(async () => close(await rd(), 14.7, 0.011), 5000);
  t('... pushing down 4.9 N: T = W − F = 14.70 N, 1.5 times the weight — mission solved', close(await rd(), 14.7, 0.011) && await mission('forces.force-intro', 2), await rd());
  await set('fbd-F', 15); await fresh(); await p.waitForTimeout(300);
  const lift = await last('^' + LR('החוט רפוי: a = ΣF/m = ') + '[\\d.]+');
  t('... F = 15 N > W: the string goes slack and the book accelerates up at (F − W)/m = 5.20 m/s²', !!lift && nums(lift)[0] === 5.2, lift);

  // force types: friction set by the other forces, N not always mg, static → kinetic
  await open('forces.force-types');
  t('force types: a prediction is asked first — friction under a spring that pulls left', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  await set('ft-x', 0.05); await until(() => mission('forces.force-types', 0), 3000);
  t('force types: the spring pulls 10 N left, static friction points right (+10 N) — mission solved', await mission('forces.force-types', 0) && /fₛ = 10\.0 N/.test((await all('^fₛ = ')).pop() || ''), (await all('^fₛ = ')).pop());
  await set('ft-F', 40); await until(() => mission('forces.force-types', 2), 3000); await until(async () => /fₖ/.test(await modelTxt()), 2000);
  t('... a 40 N push beats μₛN = 19.6 N: the block slides and friction is μₖN = 15.7 N — mission solved', await mission('forces.force-types', 2) && /fₖ = μₖN = 15\.7 N/.test(await modelTxt()), await modelTxt());
  rr = await rect(); W = rr.w;
  const ftPer = W < 480 ? 2 : 3, ftBW = Math.min((W - 20) / ftPer - 6, 150), ftTot = ftPer * (ftBW + 6) - 6, ftY0 = 490 - Math.ceil(5 / ftPer) * 33 - 6;
  const ftR = i => ({ x: (W - ftTot) / 2 + (i % ftPer) * (ftBW + 6) + ftBW / 2, y: ftY0 + Math.floor(i / ftPer) * 33 + 14 });
  await tap(rr, ftR(3).x, ftR(3).y);    // the rope at 30°
  await until(() => mission('forces.force-types', 1), 3000); await until(async () => /T·sin30°/.test(await modelTxt()), 2000);
  t('... the rope at 30° carries T·sin30° = 10 N of the weight: N = 29.2 N < mg — mission solved', await mission('forces.force-types', 1) && /N = mg − T·sin30° = 29\.2 N/.test(await modelTxt()), await modelTxt());

  // vectors: a turned arrow is another vector, a short sum, A + B = 0
  await open('vectors.vec-intro');
  t('vectors: a prediction is asked first — the resultant of 3 N and 4 N', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  rr = await rect(); W = rr.w;
  const vU = 40, vCX = Math.round(W / 2 - vU), vCY = Math.round(320 / 2 + 16), vL = Math.hypot(3, 1) * vU, va0 = Math.atan2(-1, 3);
  await drag(rr, [0, 10, 20, 30, 40].map(dg => [vCX + vL * Math.cos(va0 - dg * D), vCY + vL * Math.sin(va0 - dg * D)]));
  await until(() => mission('vectors.vec-intro', 0), 2000);
  t('vectors: turning A by 40° at the same length — mission "another vector" solved', await mission('vectors.vec-intro', 0));
  await drag(rr, [[vCX + vU, vCY + 2 * vU], [vCX, vCY + 2.2 * vU], [vCX - 1.2 * vU, vCY + 2.2 * vU]]);
  await until(() => mission('vectors.vec-intro', 1), 2000);
  const vm = await modelTxt();
  t('... B dragged to a wide angle: |A+B| shorter than both — mission solved; the model line is the law of cosines', await mission('vectors.vec-intro', 1) && /\|A\+B\| = √\(A² \+ B² \+ 2AB·cosθ\)/.test(vm), vm);

  await open('vectors.vec-ops');
  rr = await rect(); W = rr.w;
  const oCX = W * 0.45, oCY = 490 * 0.54;
  await click('btn-vo-sub');
  await drag(rr, [[oCX + 50, oCY + 60], [oCX + 70, oCY + 10], [oCX + 90, oCY - 40]]);
  await until(() => mission('vectors.vec-ops', 0), 2000);
  t('vector operations: B laid on A gives A − B = 0 — mission solved', await mission('vectors.vec-ops', 0));
  await click('btn-vo-reset'); await click('btn-vo-dot');
  await drag(rr, [[oCX + 60, oCY + 50], [oCX + 50, oCY + 70], [oCX + 40, oCY + 90]]);
  await until(() => mission('vectors.vec-ops', 1), 2000);
  t('... B turned to 90° from A: A·B = 0 — mission solved, and the panel says perpendicular', await mission('vectors.vec-ops', 1) && !!(await last('^' + LR('A·B = 0 (ניצבים!)'))));
  await click('btn-vo-scalar'); await set('vo-scalar', -0.5);
  // the model line is refreshed five times a second: wait for the one with c = −0.5
  await until(() => mission('vectors.vec-ops', 2), 4000); await until(async () => /c·A = [−-]0\.5×/.test(await modelTxt()), 4000);
  t('... c = −0.5 flips A and halves it — mission solved', await mission('vectors.vec-ops', 2) && /c·A = −0\.5×\(2\.25, 1\.00\) = \(−1\.13, −0\.50\)|c·A = -0\.5×/.test(await modelTxt()), await modelTxt());

  await open('vectors.vec-components');
  await set('vc-mag', 3.6); await set('vc-ang', 146);
  await until(() => mission('vectors.vec-components', 0), 2000);
  t('components: |A| = 3.6 at 146° is (−2.98, 2.01) ≈ (−3, 2) — mission solved', await mission('vectors.vec-components', 0));
  await click('btn-vc-ref'); await set('vc-ang', 30); await fresh(); await p.waitForTimeout(300);
  const ax2 = nums(await last('^Ax = A·sinφ = '))[0], ay2 = nums(await last('^Ay = A·cosφ = '))[0];
  t('... measured from the y-axis the components swap: at θ = 30° (φ = 60°) Ax = A sinφ, Ay = A cosφ — mission solved', close(ax2, 3.6 * Math.sin(60 * D), 0.011) && close(ay2, 3.6 * Math.cos(60 * D), 0.011) && await mission('vectors.vec-components', 1), ax2 + ', ' + ay2);
  await set('vc-mag', 3); await set('vc-ang', 45);
  await until(() => mission('vectors.vec-components', 2), 2000);
  t('... at 45° Ax = Ay — mission solved', await mission('vectors.vec-components', 2));

  // the incline: friction flips with the sliding, the section's problem, the angle of repose
  await open('newton2.n2-apps');
  t('incline: a prediction is asked first — which way friction points while the block slides up', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  await set('inc-theta', 30); await set('inc-mu', 0.3); await set('inc-v0', 5); await click('btn-inc-push'); await fresh();
  await until(async () => !!(await last('^' + LR('חזר לתחתית במהירות ') + '[\\d.]+')), 9000);
  t('incline 30°, μ = 0.3: pushed up, the block stops and slides back — mission "watch the friction both ways"', await mission('newton2.n2-apps', 0));
  const back = await last('^' + LR('חזר לתחתית במהירות ') + '[\\d.]+');
  // back at the foot: v² = 2|a_down|·d, with d = v0²/2|a_up|
  const aUp = 9.8 * (0.5 + 0.3 * Math.cos(30 * D)), aDn = 9.8 * (0.5 - 0.3 * Math.cos(30 * D));
  t('... and returns to the foot slower than it left: v = v0·√(a_down/a_up)', !!back && close(nums(back)[0], 5 * Math.sqrt(aDn / aUp), 0.03), back);
  await set('inc-theta', 37); await set('inc-mu', 0.2); await set('inc-v0', 7.6); await click('btn-inc-push'); await fresh();
  await until(async () => !!(await last('^d = [\\d.]+ m$')), 6000);
  const dUp = nums(await last('^d = [\\d.]+ m$'))[0], dWant37 = 7.6 ** 2 / (2 * 9.8 * (Math.sin(37 * D) + 0.2 * Math.cos(37 * D)));
  t('incline: the section\'s problem (37°, μ 0.2, 7.6 m/s) climbs d = v0²/2g(sinθ + μcosθ) = 3.87 m — mission solved', close(dUp, dWant37, 0.011) && await mission('newton2.n2-apps', 1), dUp + ' m of ' + dWant37.toFixed(3));
  await set('inc-mu', 0.5); await set('inc-theta', 28); await set('inc-v0', 3); await click('btn-inc-push'); await fresh(); await p.waitForTimeout(300); await fresh();
  await until(async () => !!(await last('^N = mg = ')), 7000);
  t('incline μ = 0.5: at 28° (tan 28° > 0.5) the block slides back to the floor', !!(await last('^N = mg = ')) && !(await mission('newton2.n2-apps', 2)));
  await set('inc-theta', 26); await click('btn-inc-push'); await fresh();
  await until(() => mission('newton2.n2-apps', 2), 6000);
  t('... at 26° (tan 26° < 0.5, within 2° of arctan μ) it stays put — mission "the angle of repose" solved', !!(await last('^fₛ = mg·sinθ = ')) && await mission('newton2.n2-apps', 2));
  // pushed again from where it rests (drag 2 m/s up the slope): d is the new climb, not the distance from the foot
  rr = await rect(); W = rr.w;
  { const th = 26 * D, iH = W < 600 ? 500 : 460, iCX = W < 600 ? 56 : 76, iCY = iH - 48, iTOP = W < 600 ? 184 : 136;
    const Lp = Math.min((W - iCX - 34) / Math.cos(th), (iCY - iTOP - 14) / Math.sin(th), 640), Pp = Lp / 5, sm = 17 / Pp + 0.02;
    const d1 = 9 / (2 * 9.8 * (Math.sin(th) + 0.5 * Math.cos(th))), sb = (sm + d1) * Pp;
    const bx = iCX + sb * Math.cos(th) - Math.sin(th) * 17, by = iCY - sb * Math.sin(th) - Math.cos(th) * 17;
    await fresh();
    await drag(rr, [0, 10, 20, 30].map(k => [bx + k * Math.cos(th), by - k * Math.sin(th)]));
    await until(async () => !!(await last('^d = [\\d.]+ m$')), 4000); await p.waitForTimeout(200);
    const d2 = nums(await last('^d = [\\d.]+ m$'))[0], want = 4 / (2 * 9.8 * (Math.sin(th) + 0.5 * Math.cos(th)));
    t('... pushed again at 2 m/s from where it rests, d is its new climb, v0²/2g(sinθ + μcosθ) = ' + want.toFixed(2) + ' m', close(await val('inc-v0'), 2, 0.051) && close(d2, want, 0.011), (await val('inc-v0')) + ' m/s, d = ' + d2); }

  // the third law: missions
  await open('forces.n3-law');
  t('third law: a prediction is asked first — which force is larger, 90 kg on 30 kg', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  await click('btn-n3-who'); await click('btn-n3-push'); await until(() => mission('forces.n3-law', 0), 4000);
  t('third law: the light skater (B, 30 kg) pushes the heavy one — mission solved', await mission('forces.n3-law', 0));
  await click('btn-n3-reset'); await set('n3-mB', 20); await click('btn-n3-push'); await until(() => mission('forces.n3-law', 1), 4000);
  t('... 60 kg and 20 kg glide apart at a speed ratio of 3 — mission solved', await mission('forces.n3-law', 1));
  await click('btn-n3-reset'); await set('n3-F', 240); await click('btn-n3-push'); await p.waitForTimeout(300);
  const aa3 = (await all('^a = [\\d.]+ m/s²$')).map(s => nums(s)[0]);
  t('... F = 240 N on 60 kg: a_A = 4.0 m/s² and a_B = 240/20 = 12.0 m/s² — mission solved', aa3.includes(4) && aa3.includes(12) && await mission('forces.n3-law', 2), [...new Set(aa3)].join(', '));
  // the push by hand: tap B, pull it away from A, let go
  await click('btn-n3-reset'); await set('n3-mB', 30); rr = await rect(); W = rr.w;
  const n3xB = W / 2 + 30 * (W < 600 ? 1 : 1.3) * Math.cbrt(30 / 60) + 2, n3y = (W < 600 ? 284 : 262) - 40;
  await drag(rr, [[n3xB, n3y], [n3xB + 20, n3y], [n3xB + 50, n3y]]);
  t('third law: pulling skater B 50 px away from A sets F = 350 N and B is the pusher', close(await val('n3-F'), 350, 0.01) && /B/.test(await p.evaluate(() => document.getElementById('btn-n3-who').textContent)), await val('n3-F'));

  // the first law: hold to push; a force changes the motion, nothing keeps it
  await open('forces.inertia');
  t('first law: a prediction is asked first — what keeps a puck moving on frictionless ice', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  rr = await rect(); W = rr.w;
  const press = async (ms, side) => {   // hold a finger down beside the block (left of it pushes right)
    const P = { x: rr.x + W / 2 + (side || -1) * 90, y: rr.y + (W < 600 ? 260 : 240) };
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [P] });
    await p.waitForTimeout(ms);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  const card = async re => { const s = await last(re); return s ? nums(s)[0] : NaN; };
  await set('friction', 0); await set('in-F', 15); await set('mass-in', 5);
  await press(500); await p.waitForTimeout(300); await fresh(); await p.waitForTimeout(1200);
  const vc = (await all('^v = [−+][\\d.]+ m/s$')).map(s => nums(s)[0]);
  t('first law, μ = 0: after one push the velocity stays constant — no force, no change', vc.length > 20 && vc[0] > 0.3 && vc.every(x => x === vc[0]) && (await card('^ΣF = ')) === 0, vc.length + ' frames at ' + vc[0] + ' m/s');
  await until(() => mission('forces.inertia', 0), 4000);
  t('... which is the mission "one push on a smooth floor"', await mission('forces.inertia', 0));
  await click('btn-in-reset'); await set('friction', 0.2); await set('in-F', 5); await fresh();
  await press(400);
  const fsAll = await all('^fₛ = '), vAll = (await all('^v = ')).map(s => nums(s)[0]);
  t('first law, μ = 0.2, 5 kg, F = 5 N < μmg: the block stays, static friction fₛ = −F', fsAll.some(s => /fₛ = −5\.0 N/.test(s)) && vAll.length > 5 && vAll.every(x => x === 0), [...new Set(fsAll)].join(' | '));
  // get it going with 15 N, then balance friction with 10 N on the slider while the push stays on
  await set('in-F', 15); await click('btn-in-hold'); await p.waitForTimeout(700); await set('in-F', 10); await fresh();
  await until(() => mission('forces.inertia', 1), 5000);
  const ifk1 = await card('^fₖ = '), isf1 = await card('^ΣF = ');
  t('... F = 10 N: kinetic friction −μmg = −9.8 N, ΣF = +0.2 N — nearly constant speed, mission solved', ifk1 === -9.8 && isf1 === 0.2 && await mission('forces.inertia', 1), ifk1 + ', ' + isf1);
  // every frame since the release, not the last one: the block (≈0.75 m/s) stops
  // within ≈0.4 s, and on a loaded machine the last frame read is often at rest
  await click('btn-in-hold'); await fresh(); await p.waitForTimeout(250);
  const ads = (await all('^a = ΣF/m = ')).map(s => nums(s)[0]), adm = ads.filter(x => x !== 0);
  t('... let go: ΣF = −μmg, so a = −μg = −1.96 m/s² — moving right, pushed left: mission solved', adm.length > 0 && adm.every(x => x === -1.96) && await mission('forces.inertia', 2), [...new Set(ads)].join(', '));

  // Atwood: the tension between the weights, g/2, and the section's problem
  await open('newton2.n2-atwood');
  t('Atwood: a prediction is asked first — where the tension lies', (await predOpts()).length === 4, (await predOpts()).join(' | '));
  rr = await rect(); W = rr.w;
  const atPX = W < 600 ? W * 0.42 : W * 0.36, atPY = 28 + (W < 600 ? 36 : 44) + 8;
  await tap(rr, atPX, atPY);    // tap the pulley: the brake lets go
  await until(() => mission('newton2.n2-atwood', 0), 3000);
  t('Atwood: tapping the pulley releases it — mission "compare T with both weights" solved', await mission('newton2.n2-atwood', 0));
  await click('btn-atw-reset'); await set('atw-m1', 1); await set('atw-m2', 3); await click('btn-atw-launch');
  await until(() => mission('newton2.n2-atwood', 1), 3000);
  t('Atwood: m₂ = 3m₁ gives a = g/2 — mission solved', await mission('newton2.n2-atwood', 1) && nums(await last('^a = [\\d.]+ m/s²$'))[0] === 4.9);
  await click('btn-atw-reset'); await set('atw-m1', 4); await set('atw-m2', 6); await click('btn-atw-launch'); await fresh();
  await until(() => mission('newton2.n2-atwood', 2), 5000);
  const v2m = await last('^' + LR('בירידה של 2 m:  v = ') + '[\\d.]+');
  t('Atwood 4 kg and 6 kg: after a 2 m drop v = √(2ad) = 2.80 m/s — the section\'s problem, mission solved', !!v2m && close(nums(v2m)[1], Math.sqrt(2 * (2 * 9.8 / 10) * 2), 0.006) && await mission('newton2.n2-atwood', 2), v2m);
  await click('btn-atw-reset'); await click('btn-atw-launch'); await p.waitForTimeout(600); await click('btn-atw-launch'); await p.waitForTimeout(200);
  await fresh(); await click('btn-atw-launch');
  await until(async () => !!(await last('^' + LR('מסה הגיעה לקצה, והבלם עצר את הגלגלת') + '$')), 5000);
  t('... braked part-way and released again, the drop is no longer one run from rest: no "after a 2 m drop" speed is given', !!(await last('^' + LR('מסה הגיעה לקצה, והבלם עצר את הגלגלת') + '$')) && !(await last('^' + LR('בירידה של 2 m:  v = '))));
  // ── 3b. static friction, rebuilt: a push you drag, and a crate on a truck
  console.log('\n3b) static friction: f follows the push up to μₛN; on a truck it drives the crate forward');
  const probe = () => p.evaluate(() => document.querySelector('#app canvas')._probe());
  const model = () => p.evaluate(() => { const e = document.querySelector('#app .sk-model'); return e ? e.textContent : ''; });
  const done = () => p.evaluate(() => [...document.querySelectorAll('#app .sk-m')].map(li => li.classList.contains('done')));
  await open('forces2.static-friction'); rr = await rect();
  // the prediction is about the crate on screen: with μₛN = 0.98 N a 6 N push would slide it, so the question
  // (asked again while unanswered) pushes with 0.5 N, under the ceiling, and its answer leaves the crate at rest
  await set('sft-mass', 1); await set('sft-mu', 0.1); await p.waitForTimeout(200);
  const sfQ = await p.evaluate(() => document.querySelector('#app .sk-pq').textContent);
  await p.evaluate(() => document.querySelectorAll('#app .sk-opt')[1].click()); await p.waitForTimeout(300);
  let q0 = await probe();
  t('static friction: the prediction follows the sliders (μₛN = 1.0 N → a 0.5 N push), and its answer leaves the crate at rest with fₛ = F', /μₛN = 1\.0 N/.test(sfQ) && /F = 0\.5 N/.test(sfQ) && q0.F === 0.5 && !q0.sliding && q0.f === 0.5, sfQ.replace(/\s+/g, ' ').slice(0, 90));
  await set('sft-F', 0);
  await set('sft-mass', 5); await set('sft-mu', 0.7); await p.waitForTimeout(200);
  await drag(rr, [[90, 140], [115, 140], [140, 140]]);
  t('static friction: dragging the hand 50 px to the right pushes with F = 20 N', close(await val('sft-F'), 20, 1.01), await val('sft-F'));
  const N5 = 5 * 9.8, CS = 0.7 * N5, CK = 0.75 * CS, rows2 = [];
  for (const F of [0, 6, 20, 34]) { await set('sft-F', F); await p.waitForTimeout(300); const q = await probe(); rows2.push([F, q.f, q.sliding, q.x, await model()]); }
  t('below μₛN = 34.3 N the crate stays put and fₛ = F exactly (0, 6, 20, 34 N)', rows2.every(([F, f, sl, x, ml]) => !sl && Math.abs(f - F) < 1e-9 && x === 0 && ml.includes('fₛ = F = ' + F.toFixed(1) + ' N ≤ μₛN = 0.70 × 49.0 = 34.3 N')), rows2.map(r => r[0] + '→' + r[1]).join(', '));
  await set('sft-F', 40); await p.waitForTimeout(500);
  let q2 = await probe();
  t('past μₛN it slides: friction drops to μₖN = 0.75 μₛN, a = (F − fₖ)/m', q2.sliding && Math.abs(q2.f - CK) < 1e-9 && Math.abs(q2.a - (40 - CK) / 5) < 1e-9 && q2.v > 0, `f ${q2.f.toFixed(2)} N, a ${q2.a.toFixed(3)} m/s²`);
  const mlS = await model(), aM = mlS.match(/= ([\d.]+) m\/s²/);
  t('... and the model line prints that a', !!aM && close(+aM[1], (40 - CK) / 5, 0.006), aM && aM[1]);
  await set('sft-F', 30); await p.waitForTimeout(300); q2 = await probe();
  t('a sliding crate does not re-check μₛN: at fₖ < F = 30 N < μₛN it still speeds up', q2.sliding && q2.a > 0.8, q2.a.toFixed(3));
  // waits counted on the sim's own clock (a slow machine caps its frames, it does not skip them)
  const simWait = (sec, until) => p.evaluate(async ([sec, until]) => { const cv = document.querySelector('#app canvas'), c0 = cv._probe().clock, f = until ? new Function('q', 'return ' + until) : null;
    while (cv._probe().clock - c0 < sec && !(f && f(cv._probe()))) await new Promise(r => setTimeout(r, 30)); return cv._probe(); }, [sec, until || '']);
  await set('sft-F', 25.5); await simWait(1.4);
  const md1 = await done();
  t('missions: the ceiling found, then constant velocity at F ≈ μₖN', md1[0] && md1[1], JSON.stringify(md1));
  await set('sft-F', 10); q2 = await simWait(12, '!q.sliding');
  t('below fₖ it slows and stops, and then static friction is the push again (10 N)', !q2.sliding && q2.v === 0 && Math.abs(q2.f - 10) < 1e-9, `v ${q2.v}, f ${q2.f}`);
  // the truck: friction along the motion
  await set('sft-mu', 0.4); await p.evaluate(() => document.getElementById('btn-sft-scene').click()); await p.waitForTimeout(250);
  t('the truck asks first which way friction points', await p.evaluate(() => /🚚|truck|משאית/.test(document.querySelector('#app .sk-pq').textContent)));
  await set('sft-a', 2); q2 = await simWait(0.7);
  const ml2 = await model();
  t('truck speeding up at 2 m/s²: the crate rides along, fₛ = ma = +10 N — forward', q2.stick && Math.abs(q2.f - 10) < 1e-9 && q2.vc === q2.vt && ml2.includes('fₛ = ma = 5.0 × 2.0 = 10.0 N ≤ μₛmg = 19.6 N'), q2.f + ' N');
  await set('sft-a', 3.8); await simWait(0.5);
  await set('sft-a', 5); q2 = await simWait(0.9);
  t('at 5 m/s² > μₛg it slips back: kinetic friction μₖmg still points forward, a_crate = μₖg', !q2.stick && q2.vc < q2.vt && Math.abs(q2.f - 0.3 * N5) < 1e-9 && Math.abs(q2.ac - 0.3 * 9.8) < 1e-9, `f ${q2.f.toFixed(2)} N, a ${q2.ac.toFixed(2)}`);
  await set('sft-a', -6); q2 = await simWait(1.2);
  t('braking hard it slides forward and friction turns backward', !q2.stick && q2.vc > q2.vt && q2.f < 0, `f ${q2.f.toFixed(2)} N`);
  const md2 = await done();
  t('missions: largest acceleration without slipping (μₛg), and the forward slide when braking', md2[2] && md2[3], JSON.stringify(md2));

  // ── 3c. springs, sliding, inclines and planets: what the missions ask, the sims do
  console.log('\n3c) spring force, kinetic friction, a block on an incline, six planets: missions and model lines');
  const f2_fpoll = (cond, ms) => p.evaluate(async ([c, ms]) => { const f = new Function('q', 'return ' + c), cv = document.querySelector('#app canvas');
    for (let i = 0; i < ms / 25; i++) { const q = cv._probe(); if (f(q)) return q; await new Promise(r => setTimeout(r, 25)); } return cv._probe(); }, [cond, ms]);
  const f2_touchHold = async (rr2, pts) => {   // a drag that stays down, then a lift
    const P = q => ({ x: rr2.x + q[0], y: rr2.y + q[1] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [P(pts[0])] });
    for (let i = 1; i < pts.length; i++) { await p.waitForTimeout(40); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [P(pts[i])] }); }
    await p.waitForTimeout(120);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await p.waitForTimeout(80);
  };
  await open('forces2.spring-force'); rr = await rect();
  // the mass is caught at rest at x = 0 (the reset), then pulled: a moving mass slips the finger
  const f2_sfPull = async (xm, whileHeld) => { await click('btn-sf-reset'); await p.waitForTimeout(60); const q = await probe();
    const P = z => ({ x: rr.x + q.EQ_X + z * q.PX, y: rr.y + q.SPRING_Y });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [P(0)] });
    for (const z of [xm / 2, xm]) { await p.waitForTimeout(40); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [P(z)] }); }
    await p.waitForTimeout(300); const got = whileHeld ? await whileHeld() : null;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(80); return got; };
  let f2_fml = await f2_sfPull(0.1, model);   // read while the finger holds it there
  t('spring force: the mass dragged by touch to +10 cm: F = −kx = −40 × 0.100 = −4.00 N, pulling back', /F = −kx = −40 × 0\.100 = −4\.00\s*N/.test(f2_fml), f2_fml.slice(0, 50));
  await f2_sfPull(-0.1);
  let f2_fq = await probe();
  t('... and to −10 cm: the same size, the other way (mission 1)', f2_fq.heldPos && f2_fq.heldNeg, `${f2_fq.heldPos} ${f2_fq.heldNeg}`);
  await set('sf-k', 150); await f2_sfPull(0.1);
  f2_fq = await probe();
  t('... k = 150 N/m: 15 N for a 10 cm stretch (mission 2)', f2_fq.k150, String(f2_fq.k150));
  let f2_fdm = await done();
  t('spring force missions done', f2_fdm.length === 2 && f2_fdm.every(Boolean), JSON.stringify(f2_fdm));
  await set('sf-k', 200); await set('sf-m', 0.1); await set('sf-damp', 0); await f2_sfPull(0.1);
  const f2_sfAmp = await p.evaluate(async () => { const cv = document.querySelector('#app canvas'); let mx = 0; const t0 = cv._probe().t;
    while (cv._probe().t - t0 < 3) { mx = Math.max(mx, Math.abs(cv._probe().x)); await new Promise(r => setTimeout(r, 7)); } return mx; });
  t('a stiff spring and a light mass (k = 200 N/m, m = 0.1 kg, b = 0): 3 s of oscillation, the amplitude holds at 10 cm', f2_sfAmp <= 0.1 * 1.015 && f2_sfAmp > 0.095, (f2_sfAmp * 100).toFixed(2) + ' cm');

  await open('forces2.kinetic-friction');
  const f2_kfRun = async (v0, m) => { await set('kf-v0', v0); await set('kf-mass', m); await click('btn-kf-launch'); return f2_fpoll('!q.running && q.launched', 30000); };
  let f2_kq = await f2_kfRun(6, 5);
  const f2_muK = await val('kf-mu');
  t('kinetic friction: a 6 m/s slide stops at exactly v₀²/(2μₖg)', Math.abs(f2_kq.last.d - 36 / (2 * f2_muK * 9.8)) < 1e-9, f2_kq.last.d.toFixed(4) + ' m');
  f2_kq = await f2_kfRun(12, 5);
  t('... at 12 m/s: 4 times as far (mission 1)', Math.abs(f2_kq.last.d / (36 / (2 * f2_muK * 9.8)) - 4) < 1e-9 && f2_kq.v4, (f2_kq.last.d / (36 / (2 * f2_muK * 9.8))).toFixed(4) + '×');
  f2_kq = await f2_kfRun(12, 10);
  t('... twice the mass, the same speed: the same distance (mission 2)', f2_kq.mSame && Math.abs(f2_kq.last.d - 144 / (2 * f2_muK * 9.8)) < 1e-9, f2_kq.last.d.toFixed(3) + ' m');
  f2_fml = await model();
  t('... the model line: d = v₀²/(2μₖg) with the numbers', f2_fml.includes('d = v₀²/(2μₖg) = 12² / (2 × ' + f2_muK.toFixed(2) + ' × 9.8) = ' + (144 / (2 * f2_muK * 9.8)).toFixed(2)), f2_fml.slice(-50));
  f2_fdm = await done();
  t('kinetic friction missions done', f2_fdm.length === 2 && f2_fdm.every(Boolean), JSON.stringify(f2_fdm));
  // the mass slider moves in half kilograms: the model line must multiply the mass it is given (4.5, not "5")
  await set('kf-mass', 4.5); await p.waitForTimeout(400);
  f2_fml = await model();
  t('... at m = 4.5 kg the model line prints fₖ = μₖ × 4.5 × 9.8 and its true product', f2_fml.includes('fₖ = μₖmg = ' + f2_muK.toFixed(2) + ' × 4.5 × 9.8 = ' + (f2_muK * 4.5 * 9.8).toFixed(1)), f2_fml.slice(0, 44));

  await open('forces2.friction-combined');
  await set('fc-theta', 20); await set('fc-m', 5); await set('fc-mu', 0.45); await set('fc-F', 16); await p.waitForTimeout(150);
  let f2_cq = await probe();
  const f2_Wpar = 5 * 9.8 * Math.sin(20 * D);
  t('incline 20°, 5 kg, F = 16 N: at rest with fₛ = mg·sinθ − F, up the slope (mission 2: |fₛ| < 1 N)', f2_cq.state === 'static' && Math.abs(f2_cq.f - (f2_Wpar - 16)) < 1e-9 && f2_cq.mZero, f2_cq.f.toFixed(3) + ' N');
  await set('fc-F', 36); await p.waitForTimeout(150); f2_cq = await probe();
  t('... F = 36 N: still at rest, friction now down the slope, the next 2 N would break it (mission 1)', f2_cq.state === 'static' && f2_cq.f < 0 && f2_cq.mMax && f2_cq.F0 + 2 > f2_cq.fsMax, `f ${f2_cq.f.toFixed(2)}, μₛN ${f2_cq.fsMax.toFixed(2)}`);
  f2_fml = await model();
  t('... the model line prints fₛ = mg·sinθ − F and the ceiling μₛN', f2_fml.includes('fₛ = mg·sinθ − F = ' + f2_Wpar.toFixed(1) + ' − 36 = −' + (36 - f2_Wpar).toFixed(1)), f2_fml.slice(0, 60));
  await set('fc-F', 2); await set('fc-theta', 40); f2_cq = await f2_fpoll('q.mDown', 4000);
  t('... at 40° with F = 2 N up the slope it slides down; kinetic friction points up, with F (mission 3)', f2_cq.mDown && f2_cq.state === 'down' && f2_cq.f > 0 && Math.abs(f2_cq.a - (2 - 5 * 9.8 * Math.sin(40 * D) + 0.75 * 0.45 * 5 * 9.8 * Math.cos(40 * D)) / 5) < 1e-9, `a ${f2_cq.a.toFixed(3)} m/s²`);
  f2_fdm = await done();
  t('incline missions done', f2_fdm.length === 3 && f2_fdm.every(Boolean), JSON.stringify(f2_fdm));

  await open('forces2.gravity-force'); rr = await rect();
  await f2_touchHold(rr, [[rr.w / 2, 24]]);
  let f2_gq = await f2_fpoll('q.race', 6000);
  const f2_gs = [3.7, 8.87, 9.8, 3.72, 24.8, 1.62];   // Earth's 9.8, as in the section's theory (70 kg → 686 N)
  t('six planets: one tap drops every ball; each lands at t = √(2h/g) (mission 1)', f2_gq.race && f2_gs.every((g2, i) => f2_gq.drops[i] && Math.abs(f2_gq.drops[i].land - Math.sqrt(4 / g2)) < 1e-12), f2_gq.drops[5] && f2_gq.drops[5].land.toFixed(3) + ' s on the Moon');
  await set('gf-m', 60); await p.waitForTimeout(150); f2_gq = await probe();
  t('... 60 kg on the Moon weighs what 10 kg does on Earth (mission 2)', f2_gq.moonBag && Math.abs(60 * 1.62 - 10 * 9.8) < 1, (60 * 1.62).toFixed(1) + ' N');
  f2_fdm = await done();
  t('gravity missions done', f2_fdm.length === 2 && f2_fdm.every(Boolean), JSON.stringify(f2_fdm));

  // ── 4. the learning experience ──────────────────────────────────────
  console.log('\n4) misconception boxes, quiz keys, hints, units');
  await require('./mech_learning')(p, ['kinematics', 'vectors', 'forces', 'newton2', 'forces2'], t);

  t('no page errors, touchend included', errs.length === 0, errs.join(' | ') || 'none');
  await b.close();
  console.log(`check_mech1: ${n - fail}/${n} passed`);
  console.log(fail ? `\n❌ ${fail} FAILED` : '\n✅ MECHANICS א-ה: ANSWERS, READOUTS AND DRAGS AGREE WITH THE PHYSICS');
  process.exit(fail ? 1 : 0);
})();
