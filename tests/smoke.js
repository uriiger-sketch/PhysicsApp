// Whole-app smoke test: walk every section of every subject through every tab,
// paint every simulation, and assert nothing throws and nothing renders blank.
// The Academy's written lessons too (tests/_academy.js), each through the
// stages it has: there a lesson may have no simulation, quiz or problem.
//
//   node tests/smoke.js
const { chromium } = require('playwright');
const path = require('path');
const K = require('./_katex');   // KATEX=local: with KaTeX loaded
const academy = require('./_academy.js');
const F = 'file://' + (process.env.APP_FILE ? path.resolve(process.env.APP_FILE) : path.resolve(__dirname, '..', 'physics_game_v28.html'));   // APP_FILE: test a language build

let fail = 0, checks = 0;
const t = (name, got, want) => {
  checks++;
  const ok = String(got) === String(want);
  if (!ok) { fail++; console.log(`   FAIL ${name}: got ${got} want ${want}`); }
};

(async () => {
  const b = await chromium.launch({ executablePath: require('./_browser'), args: ['--no-sandbox'] });
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await K.route(p);
  await academy(p);
  await p.goto(F);
  await p.waitForTimeout(900);
  await K.ready(p);
  await p.evaluate(() => { if (window.closeOnboarding) closeOnboarding(); });

  const subjects = await p.evaluate(() => ['mechanics', 'optics', 'electro', 'circuits', 'magnetism'].map(s => {
    state.subject = s;
    return { s, chapters: getChapters().map(c => ({ id: c.id, sections: c.sections.map(x => x.id) })) };
  }).concat(__acadCourses().map(a => ({ s: a[0], acad: true, chapters: a[1].map(c => ({ id: c.id, sections: c.sections.map(x => x.id) })) }))));

  const blank = [];   // canvases that painted nothing at all
  const empty = [];   // tabs that rendered no content
  const stageless = [];   // a stage an Academy lesson has, and did not show
  let sections = 0, sims = 0, quizzes = 0, problems = 0, lessons = 0;

  for (const { s, chapters, acad } of subjects) {
    for (const c of chapters) {
      for (const se of c.sections) {
        const r = await p.evaluate(async ([s, ch, se]) => {
          const out = { theory: 0, sim: 0, quiz: 0, prob: 0, blank: [], canvases: 0 };
          state.subject = s; state.chapter = ch; state.section = se;
          // (asked for a stage the lesson lacks, the page shows its first one)
          out.has = _stages(CONTENT[ch + '.' + se]);

          state.tab = 'theory'; render();
          await new Promise(r => setTimeout(r, 700));   // KaTeX retry loop, then a 60 ms boot
          out.theory = (document.getElementById('app') || {}).textContent?.trim().length || 0;
          // theory animations paint into their own canvases
          document.querySelectorAll('#app canvas').forEach(cv => {
            out.canvases++;
            const g = cv.getContext('2d');
            const d = g.getImageData(0, 0, cv.width, cv.height).data;
            let ink = 0;
            for (let i = 3; i < d.length; i += 400) if (d[i] > 8) ink++;
            if (!ink) out.blank.push(cv.id || 'anon');
          });

          state.tab = 'sim'; render();
          await new Promise(r => setTimeout(r, 800));   // same, plus initSim's two frames
          const cv = out.has.indexOf('sim') >= 0 && document.querySelector('#app canvas');
          if (cv) {
            out.sim = 1; out.canvases++;
            const g = cv.getContext('2d');
            const d = g.getImageData(0, 0, cv.width, cv.height).data;
            let ink = 0;
            for (let i = 3; i < d.length; i += 400) if (d[i] > 8) ink++;
            if (!ink) out.blank.push('sim:' + (cv.id || 'anon'));
          }

          state.tab = 'quiz'; render();
          await new Promise(r => setTimeout(r, 60));
          out.quiz = document.querySelectorAll('#app .quiz-opt').length;

          state.tab = 'problem'; render();
          await new Promise(r => setTimeout(r, 60));
          out.prob = (document.getElementById('app') || {}).textContent?.trim().length || 0;
          out.probTab = state.tab === 'problem';
          return out;
        }, [s, c.id, se]);

        const key = `${s}/${c.id}.${se}`;
        if (acad) {
          lessons++;
          if (!r.theory) empty.push(key + ' theory');
          if (r.has.includes('sim') && !r.sim) stageless.push(key + ' sim');
          if (r.has.includes('quiz') && !r.quiz) stageless.push(key + ' quiz');
          if (r.has.includes('problem') && !(r.prob && r.probTab)) stageless.push(key + ' problem');
          r.blank.forEach(x => blank.push(key + ' → ' + x));
          continue;
        }
        sections++;
        if (!r.theory) empty.push(key + ' theory');
        if (!r.prob) empty.push(key + ' problem');
        if (r.sim) sims++;
        if (r.quiz) quizzes++;
        if (r.prob) problems++;
        r.blank.forEach(x => blank.push(key + ' → ' + x));
      }
    }
  }

  console.log(`   ${sections} sections walked, ${sims} simulations painted, ${quizzes} quizzes rendered` + (lessons ? `; ${lessons} lessons of the Academy, each on its stages` : ''));
  t('every section renders theory and a problem tab', empty.join(' | '), '');
  t('no canvas renders blank', blank.join(' | '), '');
  t('every section has a simulation', sims, sections);
  t('every section has a quiz', quizzes, sections);
  if (lessons) t('every written lesson of the Academy shows each stage it has', stageless.join(' | '), '');

  // the three-state progress dots
  const dots = await p.evaluate(() => {
    // render() marks the CURRENT section visited, so the dot under test has to
    // belong to a section we are not standing on
    state.subject = 'mechanics'; state.chapter = 'shm'; state.section = 'pendulum';
    state.visited = {}; state.completed = {}; render();
    const cls = () => Array.from(document.querySelectorAll('#sidebar-nav .sec-dot'))
      .map(e => e.className.replace('sec-dot', '').replace('active', '').trim());
    const before = cls();
    state.visited['kinematics.distance-time'] = true; render();
    const mid = cls();
    state.completed['kinematics.distance-time.problem'] = true; render();
    return { n: before.length, red: before[0], yellow: mid[0], green: cls()[0] };
  });
  t('a never-opened subsection is fresh (red)', dots.red, 'fresh');
  t('an opened one turns seen (yellow)', dots.yellow, 'seen');
  t('and a solved one turns done (green)', dots.green, 'done');

  // theory animation loops must not survive leaving the tab
  const leak = await p.evaluate(async () => {
    state.subject = 'mechanics'; state.chapter = 'forces'; state.section = 'force-types';
    state.tab = 'theory'; render();
    await new Promise(r => setTimeout(r, 300));
    const live = Object.keys(_thAnim || {}).length;
    state.tab = 'quiz'; render();
    await new Promise(r => setTimeout(r, 300));
    return { live, after: Object.keys(_thAnim || {}).length };
  }).catch(() => null);
  if (leak) {
    t('theory animations run while the theory tab is open', leak.live > 0, true);
    t('and every one of them stops on leaving it', leak.after, 0);
  }

  // the sensor-lab flag in the sidebar
  const flags = await p.evaluate(() => {
    state.subject = 'mechanics'; render();
    const marked = document.querySelectorAll('#sidebar-nav .sec-lab').length;
    let want = 0;
    for (const k of Object.keys(SENSOR_LABS)) if (!k.startsWith('opt-') && !k.startsWith('elc-')) want++;
    return { marked, want };
  });
  t('every sensor section is flagged in the sidebar', flags.marked, flags.want);

  // Π (U+03A0): no face of the page has one, and the system's sans-serif Π
  // has the shape of ח. One more 'Heebo' face, KaTeX_Main's, for that letter
  // alone, draws it in the serif of the formulas -- in the text and on the
  // canvases (which draw in Heebo). Its file is KaTeX's, so with KaTeX
  // (KATEX=local) the face is loaded and Π measured; without it, the face
  // must be there and claim nothing but Π.
  const pi = await p.evaluate(async (on) => {
    const faces = [...document.fonts].filter(f => f.family.replace(/["']/g, '') === 'Heebo' && /^U\+0*3A0$/i.test(f.unicodeRange.trim()));
    const o = { faces: faces.length };
    if (!on) return o;
    await Promise.all([document.fonts.load('40px Heebo', 'Π'), document.fonts.load('40px KaTeX_Main', 'Π')]).catch(() => {});
    o.status = faces.length ? faces[0].status : 'none';
    const g = document.createElement('canvas').getContext('2d');
    const cw = f => { g.font = f; return +g.measureText('Π').width.toFixed(2); };
    // the canvas as simText sets it, KaTeX_Main itself, and the fallback the page had
    o.canvas = cw('40px Heebo'); o.katex = cw('40px KaTeX_Main'); o.sans = cw('40px sans-serif');
    // a line of the page's own text
    const sp = document.createElement('span'); sp.style.cssText = 'position:absolute;top:0;font-size:40px;white-space:pre'; sp.textContent = 'Π';
    document.getElementById('app').appendChild(sp); o.text = +sp.getBoundingClientRect().width.toFixed(2); sp.remove();
    return o;
  }, K.ON);
  t('Π: one more Heebo face, for Π alone', pi.faces, 1);
  if (K.ON) {
    t('Π: that face is loaded (KaTeX_Main, from KaTeX\'s own path)', pi.status, 'loaded');
    t(`Π on a canvas in Heebo has KaTeX_Main's width (${pi.canvas} vs ${pi.katex}; the sans-serif Π: ${pi.sans})`, Math.abs(pi.canvas - pi.katex) < 0.05 && Math.abs(pi.katex - pi.sans) > 0.5, true);
    t(`Π in the page's text has it too (${pi.text})`, Math.abs(pi.text - pi.katex) < 0.6, true);
  }

  // With KaTeX, no formula of a lesson or a formula sheet is one KaTeX could
  // not read: tex() asks for no throw, so a bad formula is drawn as its red
  // source ("\argṼ", a command run into a letter with a mark, in five places
  // of chapter B's first draft) and every other check passes it.
  if (K.ON) {
    const bad = await p.evaluate(() => {
      const out = [], seen = new Set();
      const walk = (o, where, d) => {
        if (o == null || d > 9) return;
        if (typeof o === 'string') {
          const re = /class="katex-error"[^>]*>([^<]*)</g; let m;
          while ((m = re.exec(o))) out.push(where + ': ' + m[1].slice(0, 60));
          return;
        }
        if (typeof o !== 'object' || seen.has(o)) return;
        seen.add(o); for (const k of Object.keys(o)) walk(o[k], where + '.' + k, d + 1);
      };
      walk(CONTENT, 'CONTENT', 0);
      if (typeof FORMULA_DATA !== 'undefined') walk(FORMULA_DATA, 'FORMULA_DATA', 0);
      if (typeof ACAD_FORMULAS !== 'undefined') walk(ACAD_FORMULAS, 'ACAD_FORMULAS', 0);
      return out;
    });
    bad.slice(0, 10).forEach(x => console.log('   KaTeX could not read ' + x));
    t('every formula of the lessons and the sheets is one KaTeX reads', bad.length, 0);

    // a formula in a simulation's tip is as wide as the same formula anywhere else (the tip's text-wrap
    // reached into KaTeX and stacked z = a + iθ into three rows on L3's first visit)
    await p.evaluate(() => { try { localStorage.removeItem('simtip_mm-complex-numbers.mm-euler-formula'); } catch (e) {}
      openLesson('mm-complex-numbers', 'mm-euler-formula'); setTab('sim'); });
    await p.waitForSelector('.sim-tip>span', { timeout: 5000 }).catch(() => {});
    const tipBad = await p.evaluate(() => {
      const tip = document.querySelector('.sim-tip>span'); if (!tip) return ['no tip'];
      const x = document.createElement('span'); x.innerHTML = ' ' + M('z=a+i\\theta') + ' ' + M('e^{z}') + ' ' + M('1+z/N'); tip.appendChild(x);
      const bad = [];
      tip.querySelectorAll('.katex').forEach(k => { const c = document.createElement('span');
        c.style.cssText = 'position:absolute;left:0;top:0;white-space:nowrap;font-size:' + getComputedStyle(k.parentElement).fontSize;
        c.appendChild(k.cloneNode(true)); document.body.appendChild(c);
        const a = k.getBoundingClientRect().width, z = c.firstChild.getBoundingClientRect().width; c.remove();
        if (a < z - 1) bad.push(k.textContent + ' ' + Math.round(a) + ' px (alone ' + Math.round(z) + ')'); });
      x.remove(); return bad; });
    tipBad.slice(0, 3).forEach(x => console.log('   in the tip: ' + x));
    t('a formula in a simulation\'s tip is laid out as it is anywhere else', tipBad.length, 0);

    // A complex number a + bi is ONE number. In a right-to-left box of every width from 80 to 360 px, none is
    // split over two lines: in a formula (tex() braces a complex number: KaTeX breaks an inline formula after
    // every binary operator at its outer level) and in plain text (inside a run longer than 14 characters,
    // fixInlineMath gives each one a no-break span).
    const cx = await p.evaluate(() => {
      const host = document.createElement('div'); host.dir = 'rtl'; host.lang = 'he'; host.style.cssText = 'position:absolute;top:0;left:0;font:16px Heebo,sans-serif;line-height:1.7';
      document.body.appendChild(host);
      const html = 'בדיקה: ' + M('(-1+2i)^2+2(-1+2i)+5=(-3-4i)+(-2+4i)+5=0') + ' וגם (1 − 0.95 cos ε) + 0.95i sin ε = 0.0519 + 0.0597i, שאורכו 0.0791.';
      const out = [];
      for (let w = 80; w <= 360; w += 4) {
        host.style.width = w + 'px'; host.innerHTML = html; fixInlineMath(host);
        const tw = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('.katex-mathml') ? 2 : 1 }); const map = []; let flat = '', n;
        while ((n = tw.nextNode())) for (let i = 0; i < n.length; i++) { map.push([n, i]); flat += n.nodeValue[i]; }
        const re = /[−\-]?\d+(?:\.\d+)?\s*[+−\-]\s*\d*(?:\.\d+)?i(?![A-Za-z])/g, rg = document.createRange(); let m;
        while ((m = re.exec(flat))) { const ys = []; for (let k = m.index; k < m.index + m[0].length; k++) { if (/\s/.test(flat[k])) continue; rg.setStart(map[k][0], map[k][1]); rg.setEnd(map[k][0], map[k][1] + 1); const r = rg.getBoundingClientRect(); if (r.height) ys.push(r.bottom); }
          if (Math.max(...ys) - Math.min(...ys) > 12) out.push(w + ' px: ' + m[0]); }
      }
      host.remove(); return out;
    });
    if (cx.length) console.log('   split over two lines: ' + [...new Set(cx.map(x => x.split(': ')[1]))].join(', ') + ' (' + cx.length + ' times)');
    t('a complex number is never split over two lines', cx.length, 0);
  }

  console.log('   page errors:', errs.length ? errs.join(' | ') : 'NONE');
  if (errs.length) fail++;
  await b.close();
  console.log(fail ? `\n❌ ${fail} FAILED (of ${checks})` : `\n✅ ALL ${checks} SMOKE CHECKS PASS`);
  process.exit(fail ? 1 : 0);
})();
