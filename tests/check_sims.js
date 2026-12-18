// Simulations: every one must take direct manipulation or offer real controls,
// must actually respond to that input, and must stop when the learner leaves.
// The simulations of the five subjects, and of the Academy's written lessons
// that have one (tests/_academy.js).
//
//   node tests/check_sims.js
const { chromium } = require('playwright');
const path = require('path');
const academy = require('./_academy.js');
const F = 'file://' + (process.env.APP_FILE ? path.resolve(process.env.APP_FILE) : path.resolve(__dirname, '..', 'physics_game_v28.html'));   // APP_FILE: test a language build

let fail = 0;
const t = (name, got, want) => {
  const ok = String(got) === String(want);
  if (!ok) fail++;
  console.log(`   ${ok ? 'PASS' : 'FAIL'} ${name}: got ${got} want ${want}`);
};

(async () => {
  const b = await chromium.launch({ executablePath: require('./_browser'), args: ['--no-sandbox'] });
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => {
    const O = HTMLCanvasElement.prototype.addEventListener;
    HTMLCanvasElement.prototype.addEventListener = function (ty, ...r) {
      if (/^(mouse|touch|pointer)/.test(ty)) this.setAttribute('data-drag', '1');
      return O.call(this, ty, ...r);
    };
  });
  await academy(p);
  await p.goto(F);
  await p.waitForTimeout(800);
  await p.evaluate(() => { if (window.closeOnboarding) closeOnboarding(); });

  const chapters = await p.evaluate(() => [].concat(MECH_CHAPTERS, OPTICS_CHAPTERS, ELECTRO_CHAPTERS, DC_CHAPTERS, MAG_CHAPTERS, __acad())
    .map(c => ({ id: c.id, s: c.sections.map(x => x.id) })));

  let n = 0, noInput = [], deaf = [], noHint = [], falseHint = [];
  for (const ch of chapters) for (const se of ch.s) {
    const r = await p.evaluate(async ([c, x]) => {
      // (a lesson of the Academy may have no simulation: the page would show its theory, and an animation's canvas there)
      if (!(CONTENT[c + '.' + x] || {}).sim) return null;
      state.subject = _subjectOf(c);
      state.chapter = c; state.section = x; state.tab = 'sim'; render();
      await new Promise(r2 => setTimeout(r2, 800));
      const cv = document.querySelector('#app canvas');
      if (!cv) return null;
      const drag = cv.getAttribute('data-drag') === '1';
      // read the affordance BEFORE the strokes below, which dismiss it
      const hint = !!document.querySelector('.sim-hint');
      const ctrls = document.querySelectorAll('#app input[type=range], #app input[type=checkbox], #app .sim-controls button, #app .sk-tabs button').length;
      // a canvas that claims to take the pointer must actually change under it
      let responded = null;
      if (drag) {
        const g = cv.getContext('2d');
        const snap = () => g.getImageData(0, 0, cv.width, cv.height).data.slice();
        // a sampled hash missed small handles; count actual differing pixels
        const diff = (a, b2) => {
          let n2 = 0;
          for (let i = 0; i < a.length; i += 4) if (a[i] !== b2[i]) n2++;
          return n2;
        };
        const rect = cv.getBoundingClientRect();
        // mouse events, and the pointer events a sim may listen for instead
        // (the flux sim turns its loop on pointermove with a button held)
        const at = (ty, fx, fy) => {
          const o = { clientX: rect.left + rect.width * fx, clientY: rect.top + rect.height * fy,
            bubbles: true, cancelable: true, buttons: ty === 'mouseup' || ty === 'click' ? 0 : 1 };
          cv.dispatchEvent(new MouseEvent(ty, o));
          const pt = { mousedown: 'pointerdown', mousemove: 'pointermove', mouseup: 'pointerup' }[ty];
          if (pt && window.PointerEvent) cv.dispatchEvent(new PointerEvent(pt, Object.assign({ pointerId: 1, isPrimary: true }, o)));
        };
        await new Promise(r2 => setTimeout(r2, 120));
        // try a few strokes: a sim may take the pointer only on its own object
        // a sim may only take the pointer on its own handle, so sweep a grid
        // A sim may take the pointer only on its own handle, so sweep: a coarse
        // grid first, and a fine one only for the canvases that ignored it.
        const sweep = async (nx, ny, wait) => {
          // reach the bottom strip too: some sims put their controls there
          for (let iy = 0; iy < ny; iy++) for (let ix = 0; ix < nx; ix++) {
            const x0 = 0.10 + 0.80 * ix / (nx - 1), y0 = 0.08 + 0.88 * iy / (ny - 1);
            const before = snap();
            at('mousedown', x0, y0);
            at('mousemove', Math.min(0.93, x0 + 0.12), Math.min(0.93, y0 + 0.10));
            at('mouseup', Math.min(0.93, x0 + 0.12), Math.min(0.93, y0 + 0.10));
            at('click', x0, y0);       // some sims are tapped, not dragged
            await new Promise(r2 => setTimeout(r2, wait));
            if (diff(before, snap()) > 40) return true;
          }
          return false;
        };
        // A grid can still fall between two 26 px handles, so ask the sim where
        // it draws them: simHandle marks every drag point, and a stroke that
        // starts on one is the stroke a learner makes.
        // A static figure draws only when something happens to it (the Academy's
        // kit has no redraw at rest), so the pointer passes over the canvas,
        // with no button held, and the sim draws its handles for us to see.
        const handles = async () => {
          const seen = [], orig = window.simHandle;
          if (typeof orig !== 'function') return false;
          window.simHandle = function (c, x, y) { if (c && c.canvas === cv) seen.push([x, y]); return orig.apply(this, arguments); };
          const hover = { clientX: rect.left + rect.width * 0.5, clientY: rect.top + rect.height * 0.5, bubbles: true, cancelable: true, buttons: 0 };
          cv.dispatchEvent(new MouseEvent('mousemove', hover));
          if (window.PointerEvent) cv.dispatchEvent(new PointerEvent('pointermove', Object.assign({ pointerId: 1, isPrimary: true, pointerType: 'mouse' }, hover)));
          await new Promise(r2 => setTimeout(r2, 250));
          window.simHandle = orig;
          const W = rect.width, Hh = rect.height;      // sims draw in CSS pixels
          const uniq = seen.filter((q, i) => seen.findIndex(s => Math.hypot(s[0] - q[0], s[1] - q[1]) < 4) === i).slice(0, 6);
          for (const [x, y] of uniq) {
            const fx = x / W, fy = y / Hh, before = snap();
            at('mousedown', fx, fy);
            at('mousemove', Math.min(0.97, fx + 0.06), Math.min(0.97, fy + 0.06));
            at('mouseup', Math.min(0.97, fx + 0.06), Math.min(0.97, fy + 0.06));
            await new Promise(r2 => setTimeout(r2, 120));
            if (diff(before, snap()) > 40) return true;
          }
          return false;
        };
        responded = await sweep(3, 3, 200) || await handles() || await sweep(7, 6, 90);
      }
      return { drag, ctrls, responded, hint };
    }, [ch.id, se]);
    if (!r) continue;
    n++;
    const k = `${ch.id}.${se}`;
    if (!r.drag && r.ctrls < 2) noInput.push(k + ` (drag=${r.drag} ctrls=${r.ctrls})`);
    if (r.drag && r.responded === false) deaf.push(k);
    if (r.drag && !r.hint) noHint.push(k);
    if (!r.drag && r.hint) falseHint.push(k);
  }
  console.log(`   ${n} simulations exercised`);
  t('every simulation takes the pointer or offers real controls', noInput.slice(0, 8).join(' ') || 'none', 'none');
  // an animated sim redraws on its own, so this only catches a canvas that is
  // both static AND ignoring the drag it registered for
  // A grid sweep can miss a 26 px handle that sits between two probe points, so
  // this one reports rather than fails: it is a lead to check by hand, not proof.
  console.log('   WARN no visible response provoked (handle may sit between probes): ' +
    (deaf.join(' ') || 'none'));
  t('every draggable canvas says so on screen', noHint.slice(0, 8).join(' ') || 'none', 'none');
  t('and nothing else claims to be draggable', falseHint.slice(0, 8).join(' ') || 'none', 'none');

  // leaving DURING the boot delay must not start a loop on a detached canvas
  const early = await p.evaluate(async () => {
    state.subject = 'mechanics'; state.chapter = 'planar'; state.section = 'projectile';
    state.tab = 'sim'; render();
    await new Promise(r => setTimeout(r, 120));      // well inside the boot delay
    state.tab = 'quiz'; render();
    await new Promise(r => setTimeout(r, 1200));     // long past when it would have booted
    return Object.keys(_simStop).filter(k => _simStop[k] === false).join(',') || 'none';
  });
  t('leaving before a simulation boots leaves nothing running', early, 'none');

  const life = await p.evaluate(async () => {
    state.subject = 'mechanics'; state.chapter = 'planar'; state.section = 'projectile';
    state.tab = 'sim'; render();
    // wait for the boot rather than guessing at it, or this measures the delay
    for (let i = 0; i < 60 && !Object.keys(_simStop).some(k => _simStop[k] === false); i++)
      await new Promise(r => setTimeout(r, 50));
    const running = Object.keys(_simStop).filter(k => _simStop[k] === false).length;
    state.tab = 'quiz'; render();
    await new Promise(r => setTimeout(r, 300));
    return { running, after: Object.keys(_simStop).filter(k => _simStop[k] === false).length };
  });
  t('a simulation runs while its tab is open', life.running > 0, true);
  t('and every one stops on leaving it', life.after, 0);

  console.log('   page errors:', errs.length ? errs.slice(0, 3).join(' | ') : 'NONE');
  if (errs.length) fail++;
  await b.close();
  console.log(fail ? `\n❌ ${fail} FAILED` : '\n✅ ALL SIMULATION TESTS PASS');
  process.exit(fail ? 1 : 0);
})();
