// Missions: every one of them can be finished, and by a small spectrum of
// values -- never by one exact position of a slider that a finger cannot
// land on, one pixel of the canvas, or one instant.
//
//   node tests/check_missions.js                 every simulation
//   node tests/check_missions.js mechanics       one subject (mechanics, optics,
//                                                electro, circuits, magnetism;
//                                                academy, or one of its courses
//                                                by its id: math-methods)
//   node tests/check_missions.js kinematics.freefall …   the named simulations
//   APP_FILE=<edition.html> node tests/check_missions.js
//
// The page is a phone's (390 × 844, touch): the narrowest sliders and the
// smallest canvas, where a value is hardest to reach. For every mission of a
// simulation described in tests/missions/<subject>.js there is a recipe (a
// Bagrut simulation with no recipes yet is counted, not failed). The
// simulations of the Academy's written lessons are walked too
// (tests/_academy.js), with a file a course, tests/missions/acad-<course id>.js;
// there a written lesson whose simulation has no recipes fails: a lesson is
// written with its recipes, and a mission changed with its recipe. A recipe: the steps a
// learner takes to finish it (sliders, buttons, drags on the canvas, waiting)
// and its band -- what may be off, and by how much, with the mission still
// finished:
//
//   band: {slider:'id', values:[lo,hi]}   the slider tuned last may stand
//                                          anywhere from lo to hi
//   band: {drag:i, r:6}                    the drag of step i may end r screen
//         (axis:'x'|'y' for one direction) pixels off, on any side
//   band: {time:i, window:[a,b]}           the wait of step i may be anything
//                                          from a to b seconds (of the sim's
//                                          own clock)
//   band: {open:'why'}                     no value to hit: a procedure, a
//                                          comparison, a threshold ("at
//                                          least", "more than"), a choice
//                                          between buttons
//
// The rules a band is held to (RULES, below):
//  • a slider band covers at least 5% of the slider's travel -- five or six
//    pixels of a phone's track. A slider of 31 positions or fewer gives each
//    position a finger's width by itself; one of up to 41 positions
//    may be asked for an exact position only where a band would make the
//    mission's own statement false (a horizontal line is v = 0), and says so:
//    exact:'why';
//  • a drag band is at least 6 screen pixels on every side;
//  • a time window is at least half a second of real time at the pace the
//    simulation opens at.
// Every recipe is run at its centre and at the ends of its band, each time on
// a simulation opened afresh, and the mission must be finished every time.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const F = 'file://' + (process.env.APP_FILE ? path.resolve(process.env.APP_FILE) : path.join(ROOT, 'physics_game_v28.html'));

const RULES = { travel: 0.05, coarse: 31, exactMax: 41, dragPx: 6, realSec: 0.5 };
const academy = require('./_academy.js');

// the recipes: every file of tests/missions/
const RECIPES = {};
const dir = path.join(__dirname, 'missions');
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.js')).sort())
  for (const r of require(path.join(dir, f))) {
    if (RECIPES[r.sim]) throw new Error('two recipes for ' + r.sim + ' (' + f + ')');
    RECIPES[r.sim] = Object.assign({ file: f }, r);
  }

let fail = 0, n = 0;
const t = (name, ok, info) => { n++; if (!ok) fail++; if (!ok || process.env.VERBOSE) console.log(`   ${ok ? 'PASS' : 'FAIL'} ${name}${info !== undefined && info !== '' ? ': ' + info : ''}`); };

(async () => {
  const b = await chromium.launch({ executablePath: require('./_browser'), args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('dialog', d => d.dismiss().catch(() => {}));
  await academy(p);
  await p.goto(F);
  await p.waitForFunction(() => typeof render === 'function' && typeof simKit === 'function', null, { timeout: 30000 });
  await p.waitForTimeout(500);
  // what each simulation hands the kit: its missions, in order
  await p.evaluate(() => { if (window.closeOnboarding) closeOnboarding();
    const kit = window.simKit;
    window.simKit = function (cv, spec) { window.__ms = ((spec && spec.missions) || []).map((m, i) => m.id != null ? String(m.id) : String(i)); return kit.apply(this, arguments); }; });
  const cdp = await ctx.newCDPSession(p);
  // CPU_THROTTLE=4: the page on a machine four times slower (a CI runner's bad day)
  if (+process.env.CPU_THROTTLE > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPU_THROTTLE });

  // (with the subject a simulation is in, and its track: a subject argument is either)
  const sims = await p.evaluate(() => [].concat(MECH_CHAPTERS, OPTICS_CHAPTERS, ELECTRO_CHAPTERS, DC_CHAPTERS, MAG_CHAPTERS, __acad())
    .map(c => c.sections.map(s => ({ key: c.id + '.' + s.id, subj: _subjectOf(c.id), track: _subj(_subjectOf(c.id)).track }))).flat().filter(x => CONTENT[x.key] && CONTENT[x.key].sim));
  const args = process.argv.slice(2);
  const want = sims.filter(x => !args.length || args.includes(x.key) || args.includes(x.subj) || args.includes(x.track)).map(x => x.key);
  const ACAD = new Map(sims.filter(x => x.track === 'academy').map(x => [x.key, x.subj]));   // (its subject: its course)

  // ── the page, as a learner has it ─────────────────────────────────────
  const open = async key => {
    const [c, s] = key.split('.');
    await p.evaluate(([c, s]) => {
      try { localStorage.setItem('simtip_' + c + '.' + s, '1'); } catch (e) {}
      window.__ms = null;
      if (state.missions) delete state.missions[c + '.' + s];
      state.subject = _subjectOf(c); state.chapter = c; state.section = s; state.tab = 'sim'; render(); window.scrollTo(0, 0);
    }, [c, s]);
    await p.waitForFunction(() => !!document.querySelector('#app .sk-panel') && Object.keys(_simStop).some(k => _simStop[k] === false), null, { timeout: 15000 });
    await p.waitForTimeout(300);
    // The sim of the attempt before this one ran on for a moment after the
    // page was rebuilt (the new one boots some 60 ms later), with its mission
    // finished in it -- a latched flag, a kept state -- and wrote the record
    // back: every later attempt was then "finished" whatever it did. The
    // record is cleared again here, once the new sim is the only one running.
    await p.evaluate(([c, s]) => { if (state.missions) delete state.missions[c + '.' + s]; }, [c, s]);
    // waits are counted on the sim's own clock: at 1× a second is a second
    return p.evaluate(() => { const k = _clk.on ? _clk.k : 1; simSpeed(1); document.querySelectorAll('.sim-hint').forEach(e => e.remove());
      const cv = document.getElementById('sim-canvas'); return { pace: k, ms: window.__ms || [], W: cv._fitWH ? cv._fitWH[0] : cv.offsetWidth, H: cv._fitWH ? cv._fitWH[1] : cv.offsetHeight }; });
  };
  const solved = (key, id) => p.evaluate(([key, id]) => !!(state.missions && state.missions[key] && state.missions[key][id]), [key, id]);
  // a point of the sim's own W × H drawing, on the screen
  const onScreen = async pt => {
    await p.evaluate(() => { const cv = document.getElementById('sim-canvas'), r = cv.getBoundingClientRect();
      if (r.top < 60 || r.bottom > innerHeight) cv.scrollIntoView({ block: 'start' }); });
    return p.evaluate(([x, y]) => { const cv = document.getElementById('sim-canvas'), r = cv.getBoundingClientRect(), W = cv._fitWH ? cv._fitWH[0] : r.width;
      return { x: r.left + x * r.width / W, y: r.top + y * r.width / W }; }, pt);
  };
  const points = (spec, geo) => typeof spec === 'string' ? p.evaluate(([f, W, H]) => { const cv = document.getElementById('sim-canvas'); return (0, eval)('(' + f + ')')(W, H, cv._probe ? cv._probe() : null, cv); }, [spec, geo.W, geo.H]) : spec;
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(q => ({ x: Math.round(q.x * 10) / 10, y: Math.round(q.y * 10) / 10 })) });

  // one step of a recipe; `alt` replaces what a band varies
  const run = async (step, geo, alt) => {
    const [op, a, b2, c2] = step;
    if (op === 'set') {
      const v = alt && alt.slider === a ? alt.value : b2;
      const ok = await p.evaluate(([id, v]) => { const e = document.getElementById('inp-' + id); if (!e) return false;
        e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); return true; }, [a, v]);
      if (!ok) throw new Error('no slider inp-' + a);
      await p.waitForTimeout(60);
    } else if (op === 'click') {
      const ok = await p.evaluate(sel => { const e = /^[#.\[]/.test(sel) ? document.querySelector(sel) : document.getElementById('btn-' + sel); if (!e) return false; e.click(); return true; }, a);
      if (!ok) throw new Error('nothing to click: ' + a);
      await p.waitForTimeout(60);
    } else if (op === 'wait') {
      await p.waitForTimeout(1000 * (alt && alt.wait !== undefined ? alt.wait : a) / clockK);
    } else if (op === 'until') {
      // (polled from here: the page's CSP has no 'unsafe-eval', and waitForFunction of a string needs it)
      for (const t0 = Date.now(); !(await p.evaluate(e => !!(0, eval)(e), a)); await p.waitForTimeout(40))
        if (Date.now() - t0 > 1000 * (b2 || 20) / clockK) throw new Error('until: never true: ' + a);
    } else if (op === 'eval') {
      await p.evaluate(a);
      await p.waitForTimeout(60);
    } else if (op === 'key') {
      for (let i = 0; i < (b2 || 1); i++) { await p.evaluate(k => { const cv = document.getElementById('sim-canvas'); cv.focus();
        cv.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true })); }, a); await p.waitForTimeout(30); }
    } else if (op === 'tap' || op === 'drag') {
      // a finger: down on the first point, through the others, up -- held
      // {hold} seconds before it lifts, or left down ({keep:true}) until 'lift'
      // the options: the item after the points ({ms}, {hold}, {keep}, {moving})
      const o = (b2 && typeof b2 === 'object' && !Array.isArray(b2) ? b2 : c2) || {};
      const read = async () => { const out = [];
        for (const q of op === 'tap' ? [await points(a, geo)].map(q => Array.isArray(q[0]) ? q[0] : q) : await points(a, geo)) out.push(await onScreen(q));
        return out; };
      let pts;
      for (let tries = 1; ; tries++) {
        pts = await read();
        if (alt && alt.off) { const L = pts[pts.length - 1]; L.x += alt.off[0]; L.y += alt.off[1]; }
        await touch('touchStart', [pts[0]]);
        // {moving:true}: what is taken moves by itself (a block on its spring), and on a busy machine it has
        // left the place where it was seen (measured on shm-spring: a touch 120 ms late misses it more often
        // than not). What is in hand stays under the finger; if it does not, the finger lifts and reaches again.
        if (!o.moving || tries === 12) break;
        const held = async () => { const q = (await read())[0]; return Math.hypot(q.x - pts[0].x, q.y - pts[0].y); };
        const d1 = await held(); await p.waitForTimeout(60); const d2 = await held();
        if (d1 < 12 && Math.abs(d1 - d2) < 0.5) break;
        await touch('touchEnd', []); await p.waitForTimeout(40);
      }
      for (let i = 1; i < pts.length; i++) {
        // a finger does not jump: the stretch is covered in steps of 12 px at most
        const A = pts[i - 1], B = pts[i], k = Math.max(1, Math.ceil(Math.hypot(B.x - A.x, B.y - A.y) / 12));
        for (let j = 1; j <= k; j++) { await p.waitForTimeout(o.ms || 16); await touch('touchMove', [{ x: A.x + (B.x - A.x) * j / k, y: A.y + (B.y - A.y) * j / k }]); }
      }
      if (o.hold) await p.waitForTimeout(1000 * o.hold);
      if (!o.keep) { await p.waitForTimeout(40); await touch('touchEnd', []); }
      await p.waitForTimeout(80);
    } else if (op === 'lift') {
      await touch('touchEnd', []); await p.waitForTimeout(80);
    } else throw new Error('unknown step ' + op);
  };
  // the whole recipe on a simulation opened afresh; true when the mission is finished.
  // `k`: the sim's clock for this attempt (a band's {k}: a moment replayed on a slower
  // clock, its waits stretched to match, so that a loaded machine's late press costs the
  // sim k times less of its own time -- the band is the sim's tolerance, not the machine's)
  let clockK = 1;
  const attempt = async (key, id, steps, alt, k) => {
    const geo = await open(key);
    clockK = k || 1;
    if (clockK !== 1) await p.evaluate(k => simSpeed(k), clockK);
    for (let i = 0; i < steps.length; i++) await run(steps[i], geo, alt && alt.step === i ? alt : null);
    try { for (let i = 0; i < 15; i++) { if (await solved(key, id)) return true; await p.waitForTimeout(80); }
      return false; } finally { clockK = 1; }
  };

  const bare = [];      // Bagrut simulations whose missions have no recipe yet: listed, not failed
  const lost = [];      // Academy simulations without recipes: failed
  for (const key of want) {
    const R = RECIPES[key];
    const geo = await open(key);
    // an Academy lesson opens with its recipes (tests/missions/acad-<course id>.js)
    if (!R && ACAD.has(key)) { lost.push(key); t(key + ': its missions have recipes', false, 'none in tests/missions/acad-' + ACAD.get(key) + '.js'); continue; }
    if (!R) { bare.push(key); continue; }
    const ids = geo.ms;
    t(key + ': a recipe for every mission', R.missions.length === ids.length, R.missions.length + ' recipes, ' + ids.length + ' missions');
    for (let mi = 0; mi < Math.min(ids.length, R.missions.length); mi++) {
      const M = R.missions[mi], id = ids[mi], name = `${key} #${mi + 1}`, band = M.band || {};
      let okC = false;
      try { okC = await attempt(key, id, M.steps); } catch (e) { t(name + ': the recipe runs', false, e.message.split('\n')[0]); continue; }
      t(name + ': finished by its recipe', okC);
      if (!okC) continue;
      try {
        if (band.slider) {
          const sl = await p.evaluate(id2 => { const e = document.getElementById('inp-' + id2); return e ? { min: +e.min, max: +e.max, step: +e.step || 1 } : null; }, band.slider);
          if (!sl) { t(name + ': its band\'s slider exists', false, band.slider); continue; }
          const lo = Math.min(...band.values), hi = Math.max(...band.values);
          const N = Math.round((sl.max - sl.min) / sl.step) + 1, cnt = Math.round((hi - lo) / sl.step) + 1, frac = cnt / N;
          const wide = frac >= RULES.travel - 1e-9 || N <= RULES.coarse || (!!band.exact && N <= RULES.exactMax);
          t(name + `: the band is wide enough (${cnt} of ${band.slider}'s ${N} positions, ${(100 * frac).toFixed(1)}% of its travel)`, wide,
            band.exact ? 'exact: ' + band.exact : '');
          // the band's slider as the recipe sets it last
          let at = -1; M.steps.forEach((st, i) => { if (st[0] === 'set' && st[1] === band.slider) at = i; });
          if (at < 0) { t(name + ': the recipe sets its band\'s slider', false, band.slider); continue; }
          for (const v of [...new Set([lo, hi])]) {
            const ok = await attempt(key, id, M.steps, { step: at, slider: band.slider, value: v });
            t(name + `: finished with ${band.slider} = ${v}`, ok);
          }
        } else if (band.drag !== undefined) {
          const r = band.r || 0;
          t(name + `: the drag may end ${r} px off (at least ${RULES.dragPx})`, r >= RULES.dragPx);
          const offs = band.axis === 'x' ? [[r, 0], [-r, 0]] : band.axis === 'y' ? [[0, r], [0, -r]] : [[r, 0], [-r, 0], [0, r], [0, -r]];
          for (const off of offs) {
            const ok = await attempt(key, id, M.steps, { step: band.drag, off });
            t(name + `: finished with the finger ${off[0] || off[1]} px off (${off[0] ? 'x' : 'y'})`, ok);
          }
        } else if (band.time !== undefined) {
          const [a, c] = band.window, real = (c - a) / geo.pace;
          t(name + `: the moment may be anywhere in ${(c - a).toFixed(2)} s of the sim's clock = ${real.toFixed(2)} s at its pace of ${geo.pace}× (at least ${RULES.realSec} s)`, real >= RULES.realSec - 1e-9);
          for (const w of [a, c]) {
            const ok = await attempt(key, id, M.steps, { step: band.time, wait: w }, band.k);
            t(name + `: finished after waiting ${w} s`, ok);
          }
        } else t(name + ': its band is described', typeof band.open === 'string' && band.open.length > 3, 'band: {open:"why there is no value to hit"}');
      } catch (e) { t(name + ': the band runs', false, e.message.split('\n')[0]); }
    }
  }
  console.log(`   ${want.length - bare.length - lost.length} simulations replayed, ${n} checks` + (bare.length ? `; ${bare.length} without recipes yet` + (process.env.VERBOSE ? ': ' + bare.join(' ') : '') : ''));
  console.log('   page errors:', errs.length ? errs.slice(0, 3).join(' | ') : 'NONE');
  if (errs.length) fail++;
  // (a name that fits no simulation replays nothing, and must not pass)
  if (!n) { fail++; console.log('   ❌ nothing was replayed: the subject or simulation named has no recipes'); }
  await b.close();
  console.log(fail ? `\n❌ ${fail} FAILED` : '\n✅ EVERY MISSION CAN BE FINISHED, BY A SPECTRUM OF VALUES');
  process.exit(fail ? 1 : 0);
})();
