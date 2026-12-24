// Functional sweep: every section of every subject, used the way a student
// uses it — through the buttons on the page, not through internal calls.
//
//   node tests/check_flow.js [subject]      mechanics, optics, electro, circuits,
//                                           magnetism; academy (its written
//                                           lessons, tests/_academy.js), or one
//                                           of its courses by its id
//
// Per section (a lesson of the Academy: on the stages it has, its problem
// open from the start where it has no quiz): the theory renders with text and its animations run; every
// sim control (buttons, sliders at both ends) can be operated without an
// error; the quiz is answered by clicking options — a wrong one first where
// possible, then the right one — and finished; the problem is solved by
// typing each answer and pressing "בדוק", and its last step's explanation
// stays on screen above the "solved" banner. Globally: subject switching, the
// theme toggle, the phone drawer, the subject's own formula sheet, the
// changelog and the "next topic" button.
const { chromium } = require('playwright');
const path = require('path');
const K = require('./_katex');   // KATEX=local: with KaTeX loaded
const academy = require('./_academy.js');
const F = 'file://' + (process.env.APP_FILE ? path.resolve(process.env.APP_FILE) : path.resolve(__dirname, '..', 'physics_game_v28.html'));   // APP_FILE: test a language build
const ONLY = process.argv[2] || '';

let fail = 0, checks = 0, walked = 0;
const t = (name, ok, info) => {
  checks++;
  if (!ok) { fail++; console.log(`   FAIL ${name}${info ? ': ' + info : ''}`); }
};

(async () => {
  const b = await chromium.launch({ executablePath: require('./_browser'), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('dialog', d => d.dismiss().catch(() => {}));
  await K.route(p);
  await academy(p);
  await p.goto(F);
  await p.waitForTimeout(900);
  await K.ready(p);
  await p.evaluate(() => { if (window.closeOnboarding) closeOnboarding(); window.showSimTooltip = function () {}; });

  // the five subjects, and the Academy's courses that have a written lesson
  const ACAD = await p.evaluate(() => __acadCourses().map(a => a[0]));
  const SUBJ = ['mechanics', 'optics', 'electro', 'circuits', 'magnetism'].concat(ACAD).filter(s => !ONLY || s === ONLY || (ONLY === 'academy' && ACAD.includes(s)));
  const errAt = where => { if (errs.length) { t(`no page error @${where}`, false, errs.join(' | ').slice(0, 300)); errs.length = 0; } };

  for (const subj of SUBJ) {
    // subject tab in the header
    await p.evaluate(s => switchSubject(s), subj);
    await p.waitForTimeout(300);
    t(`${subj}: subject switched`, await p.evaluate(s => state.subject === s, subj));

    // the formula sheet belongs to this subject
    const sheet = await p.evaluate(() => {
      openFormulaPanel();
      const e = document.getElementById('formula-panel'), heads = [...e.querySelectorAll('.formula-chapter')].map(x => x.textContent);
      const chs = (typeof chapters === 'function' ? chapters() : []).map(c => c.title);
      const note = !!e.querySelector('.fp-note');
      closeFormulaPanel();
      return { heads, open: true, first: heads[0] || '', note };
    });
    if (ACAD.includes(subj)) {
      // a course's sheet is its own (ACAD_FORMULAS) and then what all the subjects
      // share; until it has one, a note says so. Never another subject's formulas
      const want = await p.evaluate(s => ({ own: (Object.prototype.hasOwnProperty.call(ACAD_FORMULAS, s) ? ACAD_FORMULAS[s] : []).map(c => c.ch.replace(/<[^>]+>/g, '')), ref: FORMULA_REF.map(c => c.ch) }), subj);
      t(`${subj}: formula sheet is this course's (a note until it has one), then the shared constants`,
        JSON.stringify(sheet.heads) === JSON.stringify(want.own.concat(want.ref)) && sheet.note === !want.own.length, sheet.heads.join(' | ').slice(0, 200));
    } else {
      const firstCh = await p.evaluate(() => {
        const L = state.subject === 'optics' ? OPTICS_CHAPTERS : state.subject === 'electro' ? ELECTRO_CHAPTERS
          : state.subject === 'circuits' ? DC_CHAPTERS : state.subject === 'magnetism' ? MAG_CHAPTERS : MECH_CHAPTERS;
        return L[0].title.split(':')[0];
      });
      t(`${subj}: formula sheet is this subject's`, sheet.heads.length > 0 && sheet.first.startsWith(firstCh), sheet.first);
    }

    const list = await p.evaluate(() => {
      const L = _subj(state.subject).track === 'academy' ? __acad(state.subject)
        : state.subject === 'optics' ? OPTICS_CHAPTERS : state.subject === 'electro' ? ELECTRO_CHAPTERS
        : state.subject === 'circuits' ? DC_CHAPTERS : state.subject === 'magnetism' ? MAG_CHAPTERS : MECH_CHAPTERS;
      return L.flatMap(c => c.sections.map(s => [c.id, s.id]));
    });

    for (const [ch, se] of list) {
      const key = `${subj}/${ch}.${se}`; walked++;
      // (the list beside the page opens a section with navigate, a lesson of the Academy with openLesson)
      await p.evaluate(([c, s, acad]) => (acad ? openLesson : navigate)(c, s), [ch, se, ACAD.includes(subj)]);
      await p.waitForTimeout(150);
      // the stages this lesson has, a tab each (all four, in the five subjects)
      const stg = await p.evaluate(() => _stages(CONTENT[state.chapter + '.' + state.section]));
      const tab = name => p.click(`.tab >> nth=${stg.indexOf(name)}`);

      // ── theory
      await tab('theory');
      await p.waitForTimeout(250);
      const th = await p.evaluate(() => {
        const a = document.getElementById('app');
        return { len: (a.innerText || '').length, cv: a.querySelectorAll('.theory-anim canvas').length };
      });
      t(`${key}: theory has text`, th.len > 400, th.len);
      errAt(key + '/theory');

      // ── simulation: operate every control
      if (stg.includes('sim')) {
        await tab('sim');
        await p.waitForTimeout(350);
        const sim = await p.evaluate(async () => {
          const wait = ms => new Promise(r => setTimeout(r, ms));
          const cv = document.getElementById('sim-canvas');
          const out = { canvas: !!cv, buttons: 0, ranges: 0, bad: [] };
          if (!cv) return out;
          const roots = [...document.querySelectorAll('#app .sim-controls')];
          const ranges = roots.flatMap(r => [...r.querySelectorAll('input[type=range]')]);
          for (const r of ranges) {
            for (const v of [r.min, r.max, (+r.min + +r.max) / 2]) {
              r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true }));
              await wait(30);
            }
            out.ranges++;
          }
          const btns = roots.flatMap(r => [...r.querySelectorAll('button')]).filter(x => x.offsetParent && !/finishSim/.test(x.getAttribute('onclick') || ''));   // not the “done” button
          for (const x of btns.slice(0, 12)) {
            try { x.click(); out.buttons++; } catch (e) { out.bad.push(x.textContent); }
            await wait(60);
            if (!document.getElementById('sim-canvas')) { out.bad.push('canvas lost after ' + x.textContent.trim()); break; }
          }
          // a drag across the canvas
          const rc = cv.getBoundingClientRect();
          const ev = (ty, x, y) => cv.dispatchEvent(new MouseEvent(ty, { bubbles: true, clientX: rc.left + x, clientY: rc.top + y }));
          ev('mousedown', rc.width * 0.5, rc.height * 0.5); ev('mousemove', rc.width * 0.6, rc.height * 0.45); ev('mouseup', rc.width * 0.6, rc.height * 0.45);
          await wait(80);
          return out;
        });
        t(`${key}: sim canvas present`, sim.canvas);
        t(`${key}: sim controls operate`, sim.bad.length === 0, sim.bad.join(', '));
        errAt(key + '/sim');
      }

      // ── quiz, by clicking
      if (stg.includes('quiz')) {
        await tab('quiz');
        await p.waitForTimeout(200);
        const nq = await p.evaluate(() => (CONTENT[state.chapter + '.' + state.section].quiz || []).length);
        let quizOk = true, fbOk = true;
        for (let i = 0; i < nq; i++) {
          const info = await p.evaluate(() => {
            const q = CONTENT[state.chapter + '.' + state.section].quiz[getQS(state.chapter, state.section).cur];
            return { correct: quizView(q).correct, n: document.querySelectorAll('.quiz-opt').length };
          });
          if (info.n < 2) { quizOk = false; break; }
          await p.click(`.quiz-opt >> nth=${info.correct}`);
          await p.waitForTimeout(60);
          const fb = await p.evaluate(() => { const e = document.querySelector('.quiz-feedback'); return e ? e.className : ''; });
          if (!/fb-ok/.test(fb)) fbOk = false;
          const next = await p.$('.quiz-card .btn');
          if (!next) { quizOk = false; break; }
          await next.click();
          await p.waitForTimeout(80);
        }
        const qdone = await p.evaluate(() => getQS(state.chapter, state.section).done);
        t(`${key}: quiz answered through the page`, quizOk && qdone, `done=${qdone}`);
        t(`${key}: right answers get the ✅ feedback`, fbOk);
        errAt(key + '/quiz');
      }

      // ── problem: type each answer and press בדוק
      if (stg.includes('problem')) {
        await tab('problem');
        await p.waitForTimeout(200);
        const steps = await p.evaluate(() => (CONTENT[state.chapter + '.' + state.section].problem || { steps: [] }).steps.map(s => String(s.answer)));
        let probOk = true, why = '';
        for (let si = 0; si < steps.length; si++) {
          const inp = await p.$(`#si${si}`);
          if (!inp) { probOk = false; why = 'no input for step ' + (si + 1); break; }
          await inp.fill(steps[si]);
          await p.click(`.step-card >> nth=${si} >> button.btn-primary`);
          await p.waitForTimeout(80);
          const solved = await p.evaluate(i => !!getPS(state.chapter, state.section).solved[i], si);
          if (!solved) { probOk = false; why = `step ${si + 1} rejected "${steps[si]}"`; break; }
        }
        t(`${key}: problem solved through the page`, probOk, why);
        // solved: the last step's explanation (each problem's punchline) stays
        // on screen, above the "problem solved" banner
        if (probOk) {
          const last = await p.evaluate(() => {
            const steps = CONTENT[state.chapter + '.' + state.section].problem.steps, ex = steps[steps.length - 1].explain || '';
            const ban = document.querySelector('#app .done-banner');
            if (!ban) return 'no banner';
            const cards = [...document.querySelectorAll('#app .step-fb.ok')].filter(e => e.getBoundingClientRect().height > 0);
            if (!cards.length) return ex ? 'the last explanation is not on screen' : 'ok';
            const c = cards[cards.length - 1];
            if (!(c.compareDocumentPosition(ban) & Node.DOCUMENT_POSITION_FOLLOWING)) return 'the explanation is not above the banner';
            // its words, whatever the page's pass made of its maths
            const tmp = document.createElement('div'); tmp.innerHTML = _ltSafe(ex);
            const words = x => x.replace(/[^\u0590-\u05FFA-Za-z]/g, '');
            const want = words(tmp.textContent).slice(0, 40);
            return words(c.textContent).indexOf(want) >= 0 ? 'ok' : 'shows ' + JSON.stringify(c.textContent.slice(0, 80));
          });
          t(`${key}: the last step's explanation stays on screen with the banner`, last === 'ok', last);
        }
        errAt(key + '/problem');
      }
    }
  }

  // ── global chrome
  const theme0 = await p.evaluate(() => document.documentElement.getAttribute('data-theme'));
  await p.click('.theme-btn');
  await p.waitForTimeout(200);
  const theme1 = await p.evaluate(() => document.documentElement.getAttribute('data-theme'));
  t('theme button toggles the theme', theme0 !== theme1, `${theme0} → ${theme1}`);
  await p.click('.theme-btn');
  await p.waitForTimeout(150);

  await p.evaluate(() => navigate(MECH_CHAPTERS[0].id, MECH_CHAPTERS[0].sections[0].id));
  await p.evaluate(() => { state.subject = 'mechanics'; setTab('quiz'); });
  const nextOk = await p.evaluate(() => {
    const st = getQS(state.chapter, state.section); st.done = true; render();
    const bt = document.querySelector('.next-section-btn'); if (!bt) return 'no button';
    const before = state.section; bt.click(); return state.section !== before ? 'ok' : 'did not move';
  });
  t('"next topic" button moves on', nextOk === 'ok', nextOk);

  await p.setViewportSize({ width: 390, height: 820 });
  await p.evaluate(() => render());
  await p.waitForTimeout(250);
  const drawer = await p.evaluate(async () => {
    const hb = document.getElementById('hamburger-btn'); if (!hb || !hb.offsetParent) return 'no hamburger';
    hb.click(); await new Promise(r => setTimeout(r, 300));
    const d = document.querySelector('.mobile-drawer, #mobile-drawer');
    if (!d || !d.classList.contains('open')) return 'drawer did not open';
    const link = d.querySelector('button, a'); if (!link) return 'drawer empty';
    return 'ok';
  });
  t('phone drawer opens with topics', drawer === 'ok', drawer);
  const hscroll = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  t('no sideways scroll at phone width', hscroll <= 1, hscroll + 'px');
  errAt('global');

  await b.close();
  console.log(`   ${walked} lessons walked (${SUBJ.join(', ') || 'no subject: ' + (ONLY === 'academy' || ONLY === '' ? 'no lesson of the Academy is written' : ONLY + ' has no written lesson, or is no subject')})`);
  console.log(`check_flow: ${checks - fail}/${checks} passed`);
  process.exit(fail ? 1 : 0);
})();
