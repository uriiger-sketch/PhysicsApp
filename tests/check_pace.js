// Pace: what moves by itself moves at a pace that can be followed, and at the
// same pace on every screen.
//
//   node tests/check_pace.js                      everything
//   node tests/check_pace.js anims | sims         one part
//   node tests/check_pace.js mechanics            one subject (mechanics, optics,
//                                                 electro, circuits, magnetism;
//                                                 academy, or one of its courses
//                                                 by its id: math-methods)
//   node tests/check_pace.js planar.projectile …  the named sections
//   REPORT=1 node tests/check_pace.js …           print every measurement
//   APP_FILE=<edition.html> node tests/check_pace.js
//
// A subject or a section named that selects no written lesson fails: nothing
// was measured.
//
// The five subjects, and the Academy's written lessons (tests/_academy.js):
// the animations of their theory, and the simulations of those that have one.
//
// 1. Theory animations. Each is a function of its own time, so it is stepped
//    here through 24 s of that time, a sixtieth of a second at a step, and
//    everything it draws -- circles, boxes, the ends of lines, labels -- is
//    followed from step to step. An animation whose motion, as written, is
//    faster than a quarter of the canvas's width a second (nine tenths of
//    what moves, over the moments something does) opens in slow motion
//    (ANIM_PACE), and at the pace it opens at nothing exceeds three tenths.
//    Its 🐢 button shows that pace and steps through 1×, ½×, ¼×. An
//    animation whose pace its design decided (ANIM_DECIDED below: its motion
//    is at the edge of the measure, and the design chose) opens at that pace
//    once its lesson is written: an ANIM_PACE entry lost fails here.
// 2. Simulations, on a clock driven from here: frame after frame, each with
//    the timestamp of a 60 Hz or of a 120 Hz screen.
//    • One pace on every screen: what a sim draws moves as fast (in pixels a
//      second) on a 120 Hz screen as on a 60 Hz one. A loop that adds a fixed
//      amount each frame runs twice as fast there.
//    • A sim that moves by itself is listed in SIM_PACE (so its 🐢 buttons
//      are there from the start, lit at its own pace) or in SIM_OWN_TIME.
//    • The pace a sim is listed with is the pace it opens at, on a phone and
//      on a desktop, and the buttons change it.
const { chromium } = require('playwright');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const F = 'file://' + (process.env.APP_FILE ? path.resolve(process.env.APP_FILE) : path.join(ROOT, 'physics_game_v28.html'));
const REPORT = !!process.env.REPORT;
const academy = require('./_academy.js');
const SUBJECTS = ['mechanics', 'optics', 'electro', 'circuits', 'magnetism'];   // and, from the page: academy, and its courses

// what an animation is slowed for (a quarter of the canvas a second, with a
// tenth of room for the measurement), and what none may exceed at its pace
const ANIM_SLOW = 0.25 * 1.1, ANIM_MAX = 0.3;
// animations slowed by their design's decision, not by the measure above: on a
// phone's canvas their fastest moment is near a quarter of it a second, under
// the line this test draws, and the design chose the slower pace. Each opens
// at its pace once its lesson is written (ANIM_PACE, set by the lesson's
// content); a lesson written whose animation is not found fails too.
const ANIM_DECIDED = {
  // the Earth bob at ~0.23 of a 310-px canvas a second at 1× (design D-12; B-07)
  'anim-mm-twin-pendulums': { lesson: 'mm-calculus.mm-dimensional-analysis', pace: 0.5 },
};

let fail = 0, n = 0;
const t = (name, ok, info) => { n++; if (!ok) fail++; if (!ok || REPORT) console.log(`   ${ok ? 'PASS' : 'FAIL'} ${name}${info !== undefined && info !== '' ? ': ' + info : ''}`); };

// in the page, before its own scripts: everything a canvas draws, and a clock
// of our own under requestAnimationFrame
const INIT = () => {
  const P = CanvasRenderingContext2D.prototype;
  // what one frame drew, kind by kind (a graph that grows a point a frame
  // must not hide the ball beside it): [x, y, size] in CSS pixels
  const fresh = () => ({ a: [], e: [], r: [], f: [], s: [], l: [], t: [] });
  window.__fr = fresh(); window.__rec = null; window.__fresh = fresh;
  const rec = (ctx, kind, x, y, s) => {
    if (!window.__rec || ctx.canvas !== window.__rec) return;
    const m = ctx.getTransform(), d = ctx.canvas.width / (ctx.canvas._cssW || ctx.canvas.offsetWidth || ctx.canvas.width);
    window.__fr[kind].push([(m.a * x + m.c * y + m.e) / d, (m.b * x + m.d * y + m.f) / d, s]);
  };
  // the speeds (px/s) of everything drawn in both frames, in the same order, that moved
  window.__cmp = (prev, cur, dt, sp) => {
    let mv = 0, any = 0;
    for (const k in cur) { const A = prev[k], B = cur[k]; if (!B.length || A.length !== B.length) continue;
      any = 1;
      for (let j = 0; j < B.length; j++) { const u = A[j], v = B[j], d = Math.hypot(v[0] - u[0], v[1] - u[1]) + (k === 'a' ? Math.abs(v[2] - u[2]) : 0);
        if (d > 0.02 && d < 120) { sp.push(d / dt); mv++; } } }
    return any ? (mv ? 2 : 1) : 0;
  };
  const wrap = (name, f) => { const o = P[name]; if (o) P[name] = function () { f(this, arguments); return o.apply(this, arguments); }; };
  wrap('arc', (c, a) => rec(c, 'a', a[0], a[1], a[2]));
  wrap('ellipse', (c, a) => rec(c, 'e', a[0], a[1], a[2]));
  wrap('roundRect', (c, a) => rec(c, 'r', a[0] + a[2] / 2, a[1] + a[3] / 2, a[2]));
  wrap('fillRect', (c, a) => { if (a[2] < 300) rec(c, 'f', a[0] + a[2] / 2, a[1] + a[3] / 2, a[2]); });
  wrap('strokeRect', (c, a) => { if (a[2] < 300) rec(c, 's', a[0] + a[2] / 2, a[1] + a[3] / 2, a[2]); });
  wrap('lineTo', (c, a) => rec(c, 'l', a[0], a[1], 0));
  wrap('fillText', (c, a) => rec(c, 't', a[1], a[2], 0));
  // the screen's own frames, or ours: __vraf.on, then __vstep(n) runs n frames
  const q = new Map(); let id = 0;
  const nraf = window.requestAnimationFrame.bind(window), ncaf = window.cancelAnimationFrame.bind(window);
  const V = window.__vraf = { on: false, t: 0, step: 1000 / 60 };
  window.requestAnimationFrame = cb => { if (!V.on) return nraf(cb); const k = 1e7 + (++id); q.set(k, cb); return k; };
  // a sim that reads the clock itself (simNow) is on our clock too while we drive the frames
  const pnow = performance.now.bind(performance);
  performance.now = () => V.on ? V.t : pnow();
  window.cancelAnimationFrame = k => { if (q.has(k)) q.delete(k); else ncaf(k); };
  window.__von = hz => { V.step = 1000 / hz; V.t = pnow(); V.on = true; };
  // back to the screen's frames: what was waiting for ours is dropped (it would
  // be handed a time before the one it last saw)
  window.__voff = () => { V.on = false; q.clear(); };
  // n frames; returns the speeds (px/s) of everything that moved, frame to frame
  window.__vstep = (frames, cv) => {
    const sp = []; let prev = null, moved = 0, seen = 0;
    window.__rec = cv || null;
    for (let i = 0; i < frames; i++) {
      V.t += V.step; window.__fr = window.__fresh();
      const cbs = [...q.values()]; q.clear();
      for (const cb of cbs) { try { cb(V.t); } catch (e) { (window.__verr = window.__verr || []).push(String(e)); } }
      const cur = window.__fr;
      if (prev) { const r = window.__cmp(prev, cur, V.step / 1000, sp); if (r) seen++; if (r === 2) moved++; }
      prev = cur;
    }
    window.__rec = null;
    return { sp, moved, seen };
  };
};
// a sim that deals itself something new at random on every opening moves at a
// different speed each time: two runs of it cannot be compared (its loop steps
// by the frame's time like the others: simTick)
const DEALT = { 'elc-millikan': 'each opening deals a drop of its own size and charge' };
const stats = sp => { const a = sp.slice().sort((x, y) => x - y), q = f => a.length ? a[Math.min(a.length - 1, Math.floor(f * a.length))] : 0; return { n: a.length, p50: q(0.5), p90: q(0.9) }; };

(async () => {
  const args = process.argv.slice(2);
  const part = a => !args.length || args.includes(a) || args.some(x => SUBJECTS.includes(x) || x.includes('.'));
  const b = await chromium.launch({ executablePath: require('./_browser'), args: ['--no-sandbox'] });
  const errs = [];
  const page = async (vp, mobile) => {
    const ctx = await b.newContext(mobile ? { viewport: vp, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: vp });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message));
    p.on('dialog', d => d.dismiss().catch(() => {}));
    await p.addInitScript(INIT);
    await academy(p);
    await p.goto(F);
    await p.waitForFunction(() => typeof render === 'function' && typeof simKit === 'function', null, { timeout: 30000 });
    await p.waitForTimeout(500);
    await p.evaluate(() => { if (window.closeOnboarding) closeOnboarding(); });
    return p;
  };
  const p = await page({ width: 1280, height: 900 });
  const all = await p.evaluate(() => [].concat(MECH_CHAPTERS, OPTICS_CHAPTERS, ELECTRO_CHAPTERS, DC_CHAPTERS, MAG_CHAPTERS, __acad())
    .map(c => c.sections.map(s => ({ key: c.id + '.' + s.id, subj: _subjectOf(c.id), track: _subj(_subjectOf(c.id)).track,
      type: CONTENT[c.id + '.' + s.id] && CONTENT[c.id + '.' + s.id].sim && CONTENT[c.id + '.' + s.id].sim.type }))).flat());
  SUBJECTS.push('academy', ...await p.evaluate(() => ACADEMY.map(a => a.id)));
  const OF = {}; all.forEach(x => { OF[x.key] = x; });
  const picked = k => !args.some(x => SUBJECTS.includes(x) || x.includes('.')) || args.includes(k) || args.includes(OF[k].subj) || args.includes(OF[k].track);
  let walked = 0;   // animations and simulations measured
  const go = (key, tab) => p.evaluate(([c, s, tab]) => {
    try { localStorage.setItem('simtip_' + c + '.' + s, '1'); } catch (e) {}
    state.subject = _subjectOf(c); state.chapter = c; state.section = s; state.tab = tab; render(); window.scrollTo(0, 0);
  }, [...key.split('.'), tab]);

  // ── 1. theory animations ────────────────────────────────────────────────
  if (part('anims') && !args.includes('sims')) {
    console.log('\n1) theory animations: what is faster than a quarter of the canvas a second opens in slow motion');
    let count = 0; const seenIds = {}, paceOf = {};
    for (const { key } of all.filter(x => picked(x.key))) {
      await go(key, 'theory');
      await p.waitForTimeout(450);
      const rs = await p.evaluate(() => {
        const out = [];
        for (const id of Object.keys(_anim)) {
          const s = _anim[id]; if (!s || !s.cv) continue;
          const was = s.paused; s.paused = true;
          const DT = 1 / 60, sp = []; let prev = null, moved = 0, seen = 0;
          s.cv._cssW = s.W; window.__rec = s.cv;
          for (let i = 0; i <= 24 * 60; i++) {
            window.__fr = window.__fresh();
            try { s.fn(s.cv, s.ctx, s.W, s.H, i * DT); } catch (e) { out.push({ id, err: String(e) }); break; }
            const cur = window.__fr;
            if (prev) { const r = window.__cmp(prev, cur, DT, sp); if (r) seen++; if (r === 2) moved++; }
            prev = cur;
          }
          window.__rec = null;
          sp.sort((a, b) => a - b);
          const btn = document.getElementById('aspd_' + id);
          out.push({ id, W: s.W, p90: sp.length ? sp[Math.floor(0.9 * (sp.length - 1))] : 0, active: seen ? moved / seen : 0, k: s.k, pace: animPace(id),
            btn: btn ? btn.textContent.replace(/\s+/g, ' ').trim() : null });
          s.paused = was; s.prev = null;
        }
        return out;
      });
      for (const a of rs) {
        if (seenIds[a.id]) continue; seenIds[a.id] = 1; count++; paceOf[a.id] = a.pace;
        if (a.err) { t(`${a.id}: draws at every moment`, false, a.err); continue; }
        // what moves in fewer than a twentieth of the moments is a jump (a new run begins), not a motion
        const rel = a.active >= 0.05 ? a.p90 / a.W : 0, at = rel * a.pace;
        t(`${a.id} (${key}): ${at.toFixed(2)} of the canvas a second at its pace of ${a.pace}×`, at <= ANIM_MAX + 1e-9, `${rel.toFixed(2)} at 1×`);
        t(`${a.id}: opens in slow motion if it is faster than a quarter of the canvas a second`, rel <= ANIM_SLOW || a.pace < 1, `${rel.toFixed(2)} at 1×, pace ${a.pace}`);
        t(`${a.id}: opens at its pace, and says so`, a.k === a.pace && !!a.btn && a.btn.indexOf(a.pace === 1 ? '1×' : a.pace === 0.5 ? '½×' : '¼×') >= 0, `k ${a.k}, button "${a.btn}"`);
      }
    }
    // the paces a design decided, where the lesson is written and walked
    for (const [id, d] of Object.entries(ANIM_DECIDED)) {
      if (!OF[d.lesson] || !picked(d.lesson)) continue;
      t(`${id} (${d.lesson}): opens at the pace its design decided, ${d.pace}×`, paceOf[id] === d.pace,
        id in paceOf ? `ANIM_PACE gives ${paceOf[id]}×` : 'not found in the lesson\'s theory');
    }
    console.log(`   ${count} animations`); walked += count;
    // the button steps through the three paces, and the animation's time runs at each. Measured
    // against the frames the page was given, a long one counted as a twentieth of a second: that
    // is how an animation counts it, so as not to leap after the browser hesitates. Against the
    // wall clock, one hesitation of a quarter of a second on a loaded machine read as 0.77.
    await go('kinematics.const-velocity', 'theory');
    await p.waitForTimeout(600);
    const st = await p.evaluate(async () => {
      const id = Object.keys(_anim).find(k => _anim[k].cv && document.getElementById('aspd_' + k)), s = _anim[id], out = [];
      for (let i = 0; i < 3; i++) {
        animReset(id); await new Promise(r => setTimeout(r, 60));
        const t0 = s.t; let shown = 0, prev = null, on = true;
        requestAnimationFrame(function f(ts) { if (!on) return; if (prev !== null) shown += Math.min((ts - prev) / 1000, 0.05); prev = ts; requestAnimationFrame(f); });
        for (let i = 0; i < 40 && (i < 10 || shown < 0.5); i++) await new Promise(r => setTimeout(r, 100));
        on = false;
        out.push({ k: s.k, shown, rate: (s.t - t0) / shown, btn: document.getElementById('aspd_' + id).textContent.trim(), name: document.getElementById('aspd_' + id).getAttribute('aria-label') });
        animSpeed(id);
      }
      out.push({ k: s.k });
      return out;
    });
    t('the 🐢 button steps 1× → ½× → ¼× → 1×', st.slice(0, 3).map(x => x.k).sort().join() === '0.25,0.5,1' && st[3].k === st[0].k, st.map(x => x.k).join(' → '));
    t('and the animation\'s own time runs at that pace', st.slice(0, 3).every(x => x.shown >= 0.5 && Math.abs(x.rate / x.k - 1) < 0.2), st.slice(0, 3).map(x => `${x.k}×: ${x.rate.toFixed(2)} s a second, over ${x.shown.toFixed(2)} s of frames`).join(', '));
    t('the button shows the pace and names it', st.slice(0, 3).every(x => /[1½¼]×/.test(x.btn) && x.name && x.name.length > 2), st.slice(0, 3).map(x => x.btn + ' / ' + x.name).join(', '));
  }

  // ── 2. simulations ──────────────────────────────────────────────────────
  if (part('sims') && !args.includes('anims')) {
    console.log('\n2) simulations: one pace on every screen; what moves is listed; it opens at its pace');
    const sims = all.filter(x => x.type && picked(x.key));
    const table = await p.evaluate(() => ({ pace: Object.assign({}, SIM_PACE), own: Object.assign({}, SIM_OWN_TIME) }));
    // a run of the sim on our clock: idle, then each of its own buttons in turn
    const runAt = async (key, hz) => {
      await go(key, 'sim');
      await p.waitForFunction(() => !!document.querySelector('#app .sk-panel') && Object.keys(_simStop).some(k => _simStop[k] === false), null, { timeout: 15000 });
      await p.waitForTimeout(250);
      return p.evaluate(async hz => {
        const cv = document.getElementById('sim-canvas'), out = { parts: [], shown0: !document.querySelector('#app .sim-speed').hidden, k0: _clk.on ? _clk.k : 1,
          lit: (document.querySelector('#app .sim-sp[aria-pressed=true]') || { dataset: {} }).dataset.k };
        simSpeed(1);
        cv._cssW = cv._fitWH ? cv._fitWH[0] : cv.offsetWidth; out.W = cv._cssW;
        __von(hz);
        // the frames the sim had already asked the screen for run once more, and ask us for the next
        await new Promise(r => setTimeout(r, 90));
        const fr = s => Math.round(s * hz);
        out.parts.push(Object.assign({ on: 'idle' }, __vstep(fr(2.5), cv)));
        const btns = [...document.querySelectorAll('#app .sim-controls:not(.sim-foot) button[id^="btn-"]')].map(x => x.id);
        for (const id of btns) { const e = document.getElementById(id); if (!e) continue; e.click(); await new Promise(r => setTimeout(r, 30));
          out.parts.push(Object.assign({ on: id.slice(4) }, __vstep(fr(2.5), cv))); }
        __voff();
        return out;
      }, hz);
    };
    const unlisted = [];
    for (const { key, type } of sims) {
      let A, B;
      try { A = await runAt(key, 60); B = await runAt(key, 120); } catch (e) { t(key + ': runs on a driven clock', false, e.message.split('\n')[0]); continue; }
      const listed = table.pace.hasOwnProperty(type), own = !!table.own[type];
      const sa = stats([].concat(...A.parts.map(x => x.sp))), sb = stats([].concat(...B.parts.map(x => x.sp)));
      const movedFrames = A.parts.reduce((s, x) => s + x.moved, 0), seen = A.parts.reduce((s, x) => s + x.seen, 0);
      const moves = sa.n > 40 && movedFrames / Math.max(1, seen) > 0.08;
      if (REPORT) console.log(`   ${key.padEnd(30)} ${String(type).padEnd(18)} pace ${listed ? table.pace[type] : own ? 'own' : '-'}  W ${A.W}  ` +
        A.parts.filter(x => x.sp.length > 20).map(x => { const s = stats(x.sp); return `${x.on}: p50 ${(s.p50 / A.W).toFixed(2)} p90 ${(s.p90 / A.W).toFixed(2)} W/s`; }).join(' | '));
      // the same pixels a second at 60 and at 120 frames a second
      // (what creeps by under 8 px a second -- a glow, a needle settling -- is not compared)
      if (DEALT[type]) { if (REPORT) console.log(`   (${key}: not compared at 60 and 120 Hz -- ${DEALT[type]})`); }
      else if (moves && sb.n > 40 && sa.p90 >= 8) {
        const r50 = sa.p50 >= 3 ? sb.p50 / sa.p50 : 1, r90 = sb.p90 / sa.p90;
        // (a sim that deals itself a new drop or target each time differs in its middle from run to run: there the fast end decides)
        t(`${key}: one pace at 60 Hz and at 120 Hz`, r90 > 0.7 && r90 < 1.4 && ((r50 > 0.7 && r50 < 1.4) || Math.abs(r90 - 1) < 0.15), `120 Hz / 60 Hz: median ×${r50.toFixed(2)}, fast end ×${r90.toFixed(2)}`);
      }
      if (moves && !listed && !own) unlisted.push(`${key} (${type})`);
      if (listed && !own) {
        const want = [0.5, 0.25].includes(table.pace[type]) ? table.pace[type] : 1;
        t(`${key}: opens at its pace of ${want}×, its buttons there and lit`, A.shown0 && A.k0 === want && +A.lit === want, `shown ${A.shown0}, clock ${A.k0}, lit ${A.lit}`);
      }
      if (own) t(`${key}: its time is the learner's hand, never slowed`, !A.shown0 && A.k0 === 1, `shown ${A.shown0}, clock ${A.k0}`);
    }
    t('every simulation that moves by itself is listed in SIM_PACE', unlisted.length === 0, unlisted.join(', '));
    console.log(`   ${sims.length} simulations`); walked += sims.length;

    // on a phone as on a desktop; the buttons change the pace; a restart keeps the learner's choice
    if (!args.some(x => SUBJECTS.includes(x) || x.includes('.'))) {
      const paced = await p.evaluate(() => { const k = Object.keys(SIM_PACE).filter(x => SIM_PACE[x] < 1)[0]; if (!k) return null;
        const key = Object.keys(CONTENT).filter(q => CONTENT[q].sim && CONTENT[q].sim.type === k)[0]; return { key, k: SIM_PACE[k] }; });
      if (paced) {
        for (const [name, vp, mob] of [['desktop', { width: 1280, height: 900 }, false], ['phone', { width: 390, height: 844 }, true]]) {
          const q = await page(vp, mob);
          const r = await q.evaluate(async key => {
            const [c, s] = key.split('.'); state.subject = _subjectOf(c); state.chapter = c; state.section = s; state.tab = 'sim'; render();
            for (let i = 0; i < 80 && !Object.keys(_simStop).some(k => _simStop[k] === false); i++) await new Promise(r => setTimeout(r, 50));
            await new Promise(r => setTimeout(r, 400));
            const sp = document.querySelector('#app .sim-speed'), lit = () => document.querySelector('#app .sim-sp[aria-pressed=true]').dataset.k;
            const out = { vis: !sp.hidden && sp.getBoundingClientRect().height > 20, k: _clk.on ? _clk.k : 1, lit: lit() };
            document.querySelector('#app .sim-sp[data-k="1"]').click(); out.k1 = _clk.k; out.lit1 = lit();
            restartSim(); await new Promise(r => setTimeout(r, 700)); out.kRestart = _clk.k; out.litRestart = lit();
            return out;
          }, paced.key);
          t(`${name}: ${paced.key} opens at ${paced.k}×, its buttons on the screen`, r.vis && r.k === paced.k && +r.lit === paced.k, JSON.stringify(r));
          t(`${name}: 1× is a tap away, and a restart keeps it`, r.k1 === 1 && r.lit1 === '1' && r.kRestart === 1 && r.litRestart === '1', JSON.stringify(r));
          await q.context().close();
        }
      }
    }
  }

  console.log(`   ${n} checks`);
  console.log('   page errors:', errs.length ? errs.slice(0, 3).join(' | ') : 'NONE');
  // a subject or section that selects no written lesson measured nothing: no pass
  if (args.some(x => SUBJECTS.includes(x) || x.includes('.')) && !walked) { console.log('\n❌ the subject or section named selects no written lesson'); fail++; }
  if (errs.length) fail++;
  await b.close();
  console.log(fail ? `\n❌ ${fail} FAILED` : '\n✅ EVERYTHING THAT MOVES CAN BE FOLLOWED');
  process.exit(fail ? 1 : 0);
})();
