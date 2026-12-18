// Every quiz item and every guided problem step, driven through the real UI:
// the stated answer must be accepted, and the marked option must score. In the
// five subjects and in every written lesson of the Academy (tests/_academy.js;
// a lesson there may have no quiz, or no problem).
//
// First, read from the content itself: every quiz item of every lesson (all of
// CONTENT, both tracks) has at least two options and its key, `correct`, is
// the index of one of them -- an integer from 0 to (number of options - 1).
// The app does not complain about any other key: it takes option 0 as the
// right one (quizView), so "correct:4" with four options marks the first.
//
//   node tests/check_answers.js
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
  await academy(p);
  await p.goto(F);
  await p.waitForTimeout(800);
  await p.evaluate(() => { if (window.closeOnboarding) closeOnboarding(); });

  // ── every quiz key names one of its options ──
  const keys = await p.evaluate(() => {
    const out = { items: 0, lessons: 0, acad: 0, bad: [] };
    const acad = new Set(__acad().map(c => c.id));
    for (const k of Object.keys(CONTENT)) {
      const qz = CONTENT[k] && CONTENT[k].quiz;
      if (!qz) continue;
      out.lessons++; if (acad.has(k.split('.')[0])) out.acad++;
      if (!Array.isArray(qz)) { out.bad.push(k + ' (quiz is not a list)'); continue; }
      qz.forEach((q, i) => {
        out.items++;
        const n = q && Array.isArray(q.opts) ? q.opts.length : 0;
        if (n < 2) out.bad.push(k + '#' + i + ' (' + n + ' options)');
        else if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= n) out.bad.push(k + '#' + i + ' (correct: ' + JSON.stringify(q.correct) + ' of ' + n + ' options)');
      });
    }
    return out;
  });
  console.log(`   ${keys.items} quiz items in ${keys.lessons} lessons read (${keys.acad} of them in the Academy)`);
  t('every quiz key is the index of one of its options', keys.bad.slice(0, 6).join(' ') || 'none', 'none');

  const r = await p.evaluate(async () => {
    const out = { quiz: 0, quizOk: 0, quizBad: [], steps: 0, stepsOk: 0, stepsBad: [], noOpts: [] };
    const chapters = [].concat(MECH_CHAPTERS, OPTICS_CHAPTERS, ELECTRO_CHAPTERS, DC_CHAPTERS, MAG_CHAPTERS, __acad());
    for (const ch of chapters) for (const se of ch.sections) {
      const key = ch.id + '.' + se.id, c = CONTENT[key];
      state.subject = _subjectOf(ch.id);
      state.chapter = ch.id; state.section = se.id;

      // ── quiz: click the option the content marks correct ──
      state.quizState = {};
      state.tab = 'quiz'; render();
      await new Promise(r2 => setTimeout(r2, 60));
      for (let qi = 0; qi < (c.quiz || []).length; qi++) {
        out.quiz++;
        const opts = document.querySelectorAll('#app .quiz-opt');
        if (!opts.length) { out.noOpts.push(key + '#' + qi); continue; }
        const qs = getQS(ch.id, se.id);
        // click the slot the correct option is displayed in; the app records
        // the authored index of the option chosen, so "accepted" is that it
        // equals correct
        opts[quizView(c.quiz[qi]).correct].click();
        await new Promise(r2 => setTimeout(r2, 30));
        if (qs.ans[qi] === c.quiz[qi].correct) out.quizOk++; else out.quizBad.push(key + '#' + qi);
        if (qi < c.quiz.length - 1) nextQ(); else finishQuiz();
        await new Promise(r2 => setTimeout(r2, 30));
      }

      // ── problem: type the stated answer into each step ──
      const steps = (c.problem && c.problem.steps) || [];
      if (!steps.length) continue;
      // the problem tab is gated behind the quiz (where there is one), so mark it done
      markCompleted(ch.id, se.id, 'quiz', 0);
      state.problemState = {};
      state.tab = 'problem'; render();
      await new Promise(r2 => setTimeout(r2, 60));
      for (let si = 0; si < steps.length; si++) {
        out.steps++;
        const inp = document.getElementById('si' + si);
        if (!inp) { out.stepsBad.push(key + '#' + si + ' (no input)'); continue; }
        upInp(si, String(steps[si].answer));
        chkStep(si);
        await new Promise(r2 => setTimeout(r2, 40));
        const ps = getPS(ch.id, se.id);
        if (ps.feedback[si] === 'correct') out.stepsOk++;
        else out.stepsBad.push(key + '#' + si + ' (answer "' + steps[si].answer + '" rejected)');
        render();
        await new Promise(r2 => setTimeout(r2, 30));
      }
    }
    return out;
  });

  console.log(`   ${r.quiz} quiz items, ${r.steps} problem steps driven through the UI`);
  t('every quiz item scores when the marked option is clicked', r.quizBad.slice(0, 6).join(' ') || 'none', 'none');
  t('every quiz renders its options', r.noOpts.slice(0, 6).join(' ') || 'none', 'none');
  t('every problem step accepts its own stated answer', r.stepsBad.slice(0, 6).join(' ') || 'none', 'none');
  // authoring slips that no physics check would catch: template syntax that
  // survived into the rendered string, an undefined spliced into a sentence
  const slips = await p.evaluate(() => {
    const bad = [];
    for (const k of Object.keys(CONTENT)) {
      const c = CONTENT[k];
      const all = [c.theory && c.theory.html,
        ...(c.quiz || []).flatMap(q => [q.q, q.explain, ...(q.opts || [])]),
        ...(((c.problem || {}).steps) || []).flatMap(s => [s.q, s.explain, s.hint, s.nudge]),
        (c.sim || {}).desc].filter(Boolean).join(' ');
      if (/\$\{|\bundefined\b|\[object/.test(all)) bad.push(k);
    }
    return bad;
  });
  t('no leftover template syntax in any section', slips.slice(0, 6).join(' ') || 'none', 'none');

  // a cursor past the end must not take the page down
  const overrun = await p.evaluate(async () => {
    state.subject = 'mechanics'; state.chapter = 'kinematics'; state.section = 'distance-time';
    state.tab = 'quiz'; render();
    const qs = getQS('kinematics', 'distance-time');
    qs.cur = 99;
    try { render(); } catch (e) { return 'threw: ' + e.message; }
    return document.querySelectorAll('#app').length ? 'rendered' : 'empty';
  });
  t('a quiz cursor past the last question still renders', overrun, 'rendered');

  console.log('   page errors:', errs.length ? errs.slice(0, 3).join(' | ') : 'NONE');
  if (errs.length) fail++;
  await b.close();
  console.log(fail ? `\n❌ ${fail} FAILED` : '\n✅ ALL ANSWER TESTS PASS');
  process.exit(fail ? 1 : 0);
})();
