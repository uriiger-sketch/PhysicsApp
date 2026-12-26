// The Academy: the second track beside the Bagrut course -- its catalogue,
// its pages and addresses, what it saves, and a lesson's way through whatever
// stages it has -- on whichever edition this is run.
//
//   node tests/check_academy.js                                   (the Hebrew master)
//   APP_FILE=physics_game_en.html node tests/check_academy.js     (an edition)
//
// The catalogue: every id can be an address and a save key, begins with its
// course's key and is used once in the whole app; what a course leans on
// exists; a lesson that is written belongs to the catalogue, has a theory
// page, and its simulation has code. In the lessons' source every symbol chip
// and formula-box parameter carries its unit (or null) -- none is guessed.
// The pages: the track switch, the home with a card a course, a course's
// outline with every lesson, their addresses (#/academy, #/academy/<course>),
// the browser's back button, a reload, a link; a lesson still to come is not
// a button anywhere. The Bagrut course's progress count is its own.
// A lesson: three are planted for the run (theory + quiz; theory + simulation
// + problem; theory alone) and walked to the end -- tabs, number keys, "on to
// the next stage", the arrows, the dots, the two tracks' counts, the search,
// the mixed review, the printed summary, the place kept for the next visit.
// The formula sheet: a course that has none says so; a course that has one
// shows its own rows, then what all the subjects share -- and no course or
// subject ever shows another's.
// The save and the address bar as an attacker writes them: no script runs, no
// blank page, nothing but a registry course is a course.
// ACADEMY_SHOW: 'off' hides it all, 'ready' shows it once a lesson is open --
// in a running page, and as the page boots with it.
// A phone: the drawer carries the same switch and list, nothing is wider than
// the screen. An edition: no Hebrew is left on any Academy page.
//
// None of this depends on which lessons or formula sheets happen to be
// written: the walk runs on a copy of the page in which no Academy lesson is
// open and no course has a sheet (the fixture), and what IS written is checked
// on the page itself -- it is in the catalogue, it opens on each of its
// stages and meets the learning standards of tests/mech_learning.js, every
// numeric step of its guided problem has a tolerance of its own, under 10 %
// of its answer (the rule check_dc.js holds for the circuits lessons; no
// other test looks at it, and the checker accepts whatever it is told), and a
// sheet is its course's, rows of a formula and its words.
// A simulation's model line on a phone (390 and 360 px): its rows break between
// its formulas, never inside a short one (NOTATION §9.8; acadModel in the kit).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const os = require('os');
const acorn = require('../tools/vendor/acorn.js');
const ROOT = path.resolve(__dirname, '..');
// (a name is looked for where the test is run from, then in the repository)
const FILE = !process.env.APP_FILE ? path.join(ROOT, 'physics_game_v28.html')
  : fs.existsSync(path.resolve(process.env.APP_FILE)) ? path.resolve(process.env.APP_FILE) : path.join(ROOT, process.env.APP_FILE);
const URL = 'file://' + FILE;
const SAVE_KEY = 'phys_game_state_v2';

// ── the page, with other lessons written and another switch ────────────────
// A copy of the page that differs from it in the one line of ACADEMY_SHOW and
// in the lessons and formula sheets its source holds: none (unless `keep`),
// then the lessons of `plant`. The page boots from it as it would from the
// real file.
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'acad-'));
process.on('exit', () => { try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {} });
// (the sheets are written after the lessons, down to the line that ends them)
const SWITCH = /^let ACADEMY_SHOW='(preview|ready|off)';/mg, MERGE = 'Object.assign(CONTENT,ACAD_CONTENT);', SHEETS = '// ==== ACADEMY:CONTENT END';
function variant(src, name, o) {
  if ((src.match(SWITCH) || []).length !== 1 || src.split(MERGE).length !== 2 || src.split(SHEETS).length !== 2 || src.indexOf(SHEETS) < src.indexOf(MERGE)) return null;
  const none = (what) => o.keep ? '' : 'Object.keys(' + what + ').forEach(function(k){delete ' + what + '[k];});';
  const plant = (o.plant || []).map(k => 'ACAD_CONTENT[' + JSON.stringify(k) + ']={theory:{html:"<p>fixture, written in the source</p>"}};').join('');
  const out = src.replace(SWITCH, "let ACADEMY_SHOW='" + o.show + "';")
    .replace(MERGE, none('ACAD_CONTENT') + plant + MERGE).replace(SHEETS, none('ACAD_FORMULAS') + '\n' + SHEETS);
  const dir = path.join(TMP, name); fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, path.basename(FILE)), out);
  return 'file://' + path.join(dir, path.basename(FILE));
}

let fail = 0, checks = 0;
const t = (name, ok, info) => {
  checks++;
  if (!ok) { fail++; console.log(`   FAIL ${name}${info !== undefined && info !== '' ? ': ' + String(info).slice(0, 400) : ''}`); }
  else if (process.env.VERBOSE) console.log(`   PASS ${name}`);
};

// ── the lessons' source: units are written, never guessed ──────────────────
// P(sym,name,desc,unit) and a formula box's [sym,name,desc,unit] between the
// ACADEMY:CONTENT lines must have their fourth part (a string, or null).
function unitGaps(code) {
  const a = code.indexOf('// ==== ACADEMY:CONTENT BEGIN'), b = code.indexOf('// ==== ACADEMY:CONTENT END');
  if (a < 0 || b < a) return null;
  const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'script' });
  const out = [], line = (n) => code.slice(0, n.start).split('\n').length;
  (function walk(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.end < a || n.start > b) return;
    if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.start >= a) {
      if (n.callee.name === 'P' && n.arguments.length < 4) out.push('P(…) at app line ' + line(n));
      if (n.callee.name === 'fBox' && n.arguments[2] && n.arguments[2].type === 'ArrayExpression')
        for (const el of n.arguments[2].elements) if (!el || el.type !== 'ArrayExpression' || el.elements.length < 4) out.push('fBox parameter at app line ' + line(el || n));
    }
    for (const k in n) {
      if (k === 'type' || k === 'start' || k === 'end') continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v);
    }
  })(ast);
  return out;
}

// ── what a simulation says: no caret ───────────────────────────────────────
// Every string written in an acadSay(kit, …) call between the ACADEMY:SIMS
// lines: a screen reader reads a caret out as a sign, where Hebrew reads a
// power "בחזקת" (NOTATION §9.8).
function sayCarets(code) {
  const a = code.indexOf('// ==== ACADEMY:SIMS BEGIN'), b = code.indexOf('// ==== ACADEMY:SIMS END');
  if (a < 0 || b < a) return null;
  const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'script' });
  const out = [], line = (n) => code.slice(0, n.start).split('\n').length;
  const strings = (n, f) => {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Literal' && typeof n.value === 'string') f(n.value, n);
    if (n.type === 'TemplateElement') f(n.value.cooked || '', n);
    for (const k in n) { if (k === 'type' || k === 'start' || k === 'end') continue; const v = n[k];
      if (Array.isArray(v)) v.forEach(x => strings(x, f)); else if (v && typeof v.type === 'string') strings(v, f); }
  };
  (function walk(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.end < a || n.start > b) return;
    if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === 'acadSay' && n.start >= a)
      n.arguments.slice(1).forEach(x => strings(x, (s, at) => { if (s.indexOf('^') >= 0) out.push('acadSay at app line ' + line(at) + ': ' + JSON.stringify(s.slice(0, 60))); }));
    for (const k in n) {
      if (k === 'type' || k === 'start' || k === 'end') continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v);
    }
  })(ast);
  return out;
}

// ── in the page ────────────────────────────────────────────────────────────
// three lessons for the run, in the first course: A theory + quiz, B theory +
// simulation + problem (the next lesson of the chapter), C theory alone (the
// first lesson of the second chapter). Nothing of this is in the app.
const PLANT = () => {
  const c = ACADEMY[0], ch = c.chapters[0], ch2 = c.chapters[1];
  const A = ch.id + '.' + ch.sections[0].id, B = ch.id + '.' + ch.sections[1].id, C = ch2.id + '.' + ch2.sections[0].id;
  CONTENT[A] = { theory: { html: '<p>fixture A: <span class="fx">zeta</span></p><div class="def-block"><div class="def-title">Fixturon</div><p>a planted term</p></div>' },
    quiz: [{ q: '1 + 1 = ?', opts: ['2', '3', '4', '5'], correct: 0, explain: 'two' }, { q: '2 + 2 = ?', opts: ['3', '4', '5', '6'], correct: 1, explain: 'four' }] };
  CONTENT[B] = { theory: { html: '<p>fixture B</p>' }, sim: { type: 'acad-fixture', title: 'fixture sim', desc: 'fixture sim' },
    problem: { title: 'fixture problem', text: 'add', steps: [{ q: '1 + 1', answer: '2', tolerance: 0, hint: 'count', explain: 'two' }] } };
  CONTENT[C] = { theory: { html: '<p>fixture C</p>' } };
  ACAD_SIMS['acad-fixture'] = function (canvas) { const x = canvas.getContext('2d'); x.fillStyle = '#a78bfa'; x.fillRect(4, 4, 40, 40); window.__fxSim = (window.__fxSim || 0) + 1; };
  ACAD_CTRL['acad-fixture'] = function () { return rng('fx-a', 0, 10, 5, 1, 'a'); };
  _searchIxT = {};
  return { course: c.id, A, B, C, ch: ch.id, ch2: ch2.id, a: ch.sections[0].id, b: ch.sections[1].id, c: ch2.sections[0].id };
};
const HEB = /[֐-׿]/;

// ── a simulation's model line, row by row ──────────────────────────────────
// The line under the canvas is formulas with words and dots between them:
// "z = 1.00 + 1.00i · |z| = 1.41 · arg z = 45°". Each formula is one kit.m(),
// a "piece" (.sk-f), whatever the engine puts inside it (a <sub>, a number
// with its unit in a span of its own). On a phone the line takes two rows or
// three, and the rule is where they may break (acadModel, in the Academy's
// kit; NOTATION §9.8):
//  • a piece of 28 characters or fewer is never cut -- "|z³ − T| =" / "9.85"
//    reads as two things, and "−2.00 +" / "2.00i" is no number at all;
//  • a longer piece is cut only after its "=", "≈" or "×";
//  • the dot between two pieces ends a row, it does not open the next.
// This reads the rows off the page: every character's own box, so a piece
// counts as cut wherever it is cut and whatever holds it together (a piece the
// kit's pattern passed by had no .sk-nb, and a check of .sk-nb alone passed it
// by too: "|Ã₁ + Ã₂| =" / "0.99 A₁" on a 360 px phone).
// In the page: MODEL_ROWS(el) -> { rows: [text of each row], bad: [what is wrong] },
// el being the line (.sk-model-tx); null where there is no line to read.
const MODEL_ROWS = (M) => {
  M = M || document.querySelector('#main-content .sk-model-tx');
  if (!M || !M.textContent.trim() || !M.getClientRects().length) return null;
  const rg = document.createRange(), lh = parseFloat(getComputedStyle(M).lineHeight) || 20;
  const rowsOf = (root) => { const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), rows = []; let n, cur = null;
    while ((n = tw.nextNode())) for (let i = 0; i < n.length; i++) { rg.setStart(n, i); rg.setEnd(n, i + 1); const r = rg.getClientRects()[0]; if (!r || !r.width) continue;
      const y = r.top + r.height / 2; if (!cur || Math.abs(y - cur.y) > lh * 0.45) { cur = { y, t: '' }; rows.push(cur); } cur.t += n.nodeValue[i]; }
    return rows.map(r => r.t); };
  const show = (r) => r.map(x => x.trim()).join(' ⏎ ');
  const rows = rowsOf(M), bad = [];
  rows.forEach(x => { if (/^[\s\u00a0]*·/.test(x)) bad.push('a row starts with "·": ' + x.trim()); });
  M.querySelectorAll('.sk-nb').forEach(e => { const k = e.getClientRects().length; if (k > 1) bad.push('an .sk-nb in ' + k + ' boxes: ' + e.textContent); });
  [...M.querySelectorAll('.sk-f')].filter(e => !e.parentElement.closest('.sk-f')).forEach(e => { const r = rowsOf(e); if (r.length < 2) return;
    if (e.textContent.length <= 28) bad.push('a piece of ' + e.textContent.length + ' characters on ' + r.length + ' rows: ' + show(r));
    else if (r.slice(0, -1).some(x => !/[=≈×][\s\u00a0]*$/.test(x))) bad.push('a long piece cut elsewhere than after its = ≈ ×: ' + show(r)); });
  return { rows, bad };
};
// Three lessons of the first chapter were written before the rule: their
// simulations hand the line to kit.model as they made it, and on a phone it
// does break inside a piece ("Δy ≈ ẏ·Δt =" / "−0.245 m"). They are not held to
// it until they are moved to acadModel (mm-taylor-series must first build its
// line from pieces); the list is then emptied. Every other lesson is held.
const MODEL_BEFORE_RULE = ['mm-calculus.mm-derivative', 'mm-calculus.mm-taylor-series', 'mm-calculus.mm-small-approximations'];

(async () => {
  const src = fs.readFileSync(FILE, 'utf8');
  const code = (/<script type="text\/x-physics-app" id="app-js">([\s\S]*?)<\/script>/.exec(src) || [])[1] || '';
  const gaps = unitGaps(code);
  t('the lessons\' source is found between its ACADEMY:CONTENT lines', gaps !== null);
  t('every symbol chip and formula-box parameter of an Academy lesson carries its unit', gaps && !gaps.length, (gaps || []).slice(0, 6).join('; '));
  // (the check itself, on a lesson written wrongly and one written rightly)
  const probe = (body) => unitGaps("// ==== ACADEMY:CONTENT BEGIN ====\nconst X={};\n" + body + "\n// ==== ACADEMY:CONTENT END ====\n");
  t('...and the check sees a missing unit', probe("X.a=P('H','n','d')+fBox('x','n',[['H','n','d']]);").length === 2 &&
    probe("X.a=P('H','n','d','J')+P('i','n','d',null)+fBox('x','n',[['H','n','d','J'],['q','n','d',null]]);").length === 0);

  const b = await chromium.launch({ executablePath: require('./_browser'), args: ['--no-sandbox'] });
  const errs = [];
  const open = async (opts) => {
    opts = opts || {};
    const ctx = await b.newContext({ viewport: opts.viewport || { width: 1280, height: 860 }, hasTouch: !!opts.phone, isMobile: !!opts.phone });
    await ctx.route(/^https?:/, r => r.abort());
    await ctx.addInitScript((a) => {
      try { localStorage.setItem('phys_onboarded', '1'); if (a.save !== undefined && !sessionStorage.getItem('__once')) { sessionStorage.setItem('__once', '1'); localStorage.setItem(a.key, a.save); } } catch (e) {}
      window.__xss = 0;
    }, { key: SAVE_KEY, save: opts.save });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(String(e)));
    p.on('dialog', d => d.dismiss().catch(() => {}));
    await p.goto((opts.url || URL) + (opts.hash || ''));
    await p.waitForFunction(() => typeof state !== 'undefined' && !!document.querySelector('#app .header'), null, { timeout: 30000 });
    await settle(p, 250);
    return p;
  };
  // A pause on the PAGE's clock, then a frame: whatever the page had set to
  // happen within that time has happened, however far behind a loaded machine
  // runs it (a pause on the test's clock does not promise that).
  const settle = (p, ms) => p.evaluate((ms) => new Promise(r => setTimeout(() => {
    let done = false; const fin = () => { if (!done) { done = true; setTimeout(r, 0); } };
    requestAnimationFrame(fin); setTimeout(fin, 120);
  }, ms)), ms || 160);
  const until = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 8000 }).then(() => true, () => false);
  // the fixture: the page with no Academy lesson open, shown as 'preview'
  const EMPTY = variant(src, 'empty', { show: 'preview' });
  t('the page has the one line of ACADEMY_SHOW, the one that opens the lessons and the one that ends them', !!EMPTY);
  if (!EMPTY) { await b.close(); console.log('check_academy: the fixture could not be made'); process.exit(1); }

  // ── the catalogue ────────────────────────────────────────────────────────
  let p = await open();
  const cat = await p.evaluate(() => {
    const out = { bad: [], n: ACADEMY.length, lessons: 0, chapters: 0, bagrut: 0, lang: document.documentElement.lang, dir: document.documentElement.dir };
    const ID = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/, seenCh = {}, seenAny = {};
    SUBJECTS.forEach(sj => {
      if (!ID.test(sj.id) || sj.id.length > 40) out.bad.push('subject id ' + sj.id);
      if (seenAny['s:' + sj.id]) out.bad.push('subject twice ' + sj.id); seenAny['s:' + sj.id] = 1;
      if (sj.track !== 'bagrut' && sj.track !== 'academy') out.bad.push('track of ' + sj.id);
      if (!sj.chapters.length) out.bad.push('no chapters in ' + sj.id);
      sj.chapters.forEach(ch => {
        // a chapter's id is its address and half its save key, in every subject
        if (!/^[a-z0-9-]{1,40}$/.test(ch.id) || ch.id === 'academy' || ch.id === 'labs') out.bad.push('chapter id ' + ch.id);
        if (seenCh[ch.id]) out.bad.push('chapter id used twice: ' + ch.id); seenCh[ch.id] = sj.id;
        if (!ch.sections.length) out.bad.push('empty chapter ' + ch.id);
        const inCh = {};
        ch.sections.forEach(se => {
          if (!/^[a-z0-9-]{1,40}$/.test(se.id)) out.bad.push('section id ' + se.id);
          if (inCh[se.id]) out.bad.push('section twice in ' + ch.id + ': ' + se.id); inCh[se.id] = 1;
          if (sj.track === 'bagrut') out.bagrut++;
        });
      });
    });
    const allIds = {};
    ACADEMY.forEach(c => {
      if (c.track !== 'academy') out.bad.push('not on the academy track: ' + c.id);
      if (!/^[a-z]{2,3}$/.test(c.key || '')) out.bad.push('key of ' + c.id);
      ['name', 'tag', 'lede', 'icon'].forEach(f => { if (typeof c[f] !== 'string' || !c[f].trim()) out.bad.push(c.id + ' has no ' + f); });
      (c.needs || []).forEach(n => { if (!_subj(n) || n === c.id) out.bad.push(c.id + ' needs ' + n); });
      // a course leans only on what comes before it in the path
      (c.needs || []).forEach(n => { const k = ACADEMY.findIndex(x => x.id === n); if (k >= ACADEMY.indexOf(c)) out.bad.push(c.id + ' needs a later course: ' + n); });
      c.chapters.forEach(ch => {
        out.chapters++;
        if (!ID.test(ch.id) || ch.id.indexOf(c.key + '-') !== 0) out.bad.push('chapter ' + ch.id + ' of ' + c.id);
        if (allIds[ch.id]) out.bad.push('id used twice: ' + ch.id); allIds[ch.id] = 1;
        if (!ch.icon || !ch.title) out.bad.push('chapter ' + ch.id + ' has no icon or title');
        ch.sections.forEach(se => {
          out.lessons++;
          if (!ID.test(se.id) || se.id.indexOf(c.key + '-') !== 0) out.bad.push('lesson ' + se.id + ' of ' + c.id);
          if (allIds[se.id]) out.bad.push('id used twice: ' + se.id); allIds[se.id] = 1;
          if (!se.title || !se.sub) out.bad.push('lesson ' + se.id + ' has no title or line');
          if (/[<>"'`\\]/.test(se.title + se.sub + ch.title)) out.bad.push('markup or a quote in the text of ' + se.id);
        });
      });
    });
    // what is written: in the catalogue, with a theory page, its simulation drawn by code
    const inCat = {}; ACADEMY.forEach(c => c.chapters.forEach(ch => ch.sections.forEach(se => { inCat[ch.id + '.' + se.id] = 1; })));
    out.open = 0; out.written = []; out.tol = []; out.steps = 0;
    Object.keys(ACAD_CONTENT).forEach(k => {
      out.open++; if (out.written.indexOf(k.split('.')[0]) < 0) out.written.push(k.split('.')[0]);
      const c = ACAD_CONTENT[k];
      if (!inCat[k]) out.bad.push('a lesson outside the catalogue: ' + k);
      if (!c.theory || !c.theory.html) out.bad.push('no theory page: ' + k);
      if (c.sim && !_own(ACAD_SIMS, c.sim.type)) out.bad.push('no code for the simulation of ' + k + ': ' + c.sim.type);
      // (a worked example is shown above the quiz, and nowhere else)
      if (c.example && !c.quiz) out.bad.push('a worked example without a quiz is never shown: ' + k);
      if (CONTENT[k] !== c) out.bad.push('not in CONTENT: ' + k);
      // a numeric step: a tolerance of its own, 0 to 10 % of its answer (a word answer is -1)
      ((c.problem && c.problem.steps) || []).forEach((st, i) => { const a = parseFloat(st.answer), tol = st.tolerance;
        if (tol === -1 || !isFinite(a)) return; out.steps++;
        if (typeof tol !== 'number' || !(tol >= 0) || tol > Math.abs(a) * 0.1 + 1e-12) out.tol.push(k + ' #' + (i + 1) + ': ' + tol + ' for ' + st.answer); });
    });
    const str = (x) => typeof x === 'string' && !!x.trim();
    out.sheets = Object.keys(ACAD_FORMULAS);
    out.sheets.forEach(k => { const s = _subj(k);
      if (!s || s.track !== 'academy') out.bad.push('a formula sheet for no course: ' + k);
      // (a sheet is what FORMULA_DATA is: chapters, each with rows of a formula and its words)
      const sh = ACAD_FORMULAS[k];
      if (!Array.isArray(sh) || !sh.length || !sh.every(c => c && str(c.ch) && Array.isArray(c.rows) && c.rows.length && c.rows.every(r => r && str(r.f) && str(r.d)))) out.bad.push('a formula sheet that is not chapters of rows {f,d}: ' + k); });
    out.show = ACADEMY_SHOW; out.on = _acadOn();
    out.ids = ACADEMY.map(c => c.id);
    const c0 = ACADEMY[0].chapters[0];
    out.first = { ch: c0.id, se: c0.sections[0].id }; out.second = { ch: c0.id, se: c0.sections[1].id };
    return out;
  });
  t('the catalogue has courses, each with chapters and lessons', cat.n >= 5 && cat.chapters >= cat.n * 4 && cat.lessons >= cat.chapters * 2, `${cat.n} courses, ${cat.chapters} chapters, ${cat.lessons} lessons`);
  t('every id is an address and a save key, begins with its course\'s key and is used once', !cat.bad.length, cat.bad.slice(0, 8).join(' | '));
  t(`every numeric step of a written lesson has a tolerance of its own, under 10 % of its answer (${cat.steps} steps)`, !cat.tol.length, cat.tol.slice(0, 6).join(' | '));
  const EDITION = cat.lang !== 'he';
  if (cat.show !== 'preview') console.log(`   (ACADEMY_SHOW is '${cat.show}': the pages are checked as 'preview' shows them)`);
  await p.evaluate(() => { ACADEMY_SHOW = 'preview'; _validPos(); render(); });
  // what is written opens, as a lesson of its course, on each stage it has
  let v = await p.evaluate(() => { const bad = []; let n = 0;
    ACADEMY.forEach(c => c.chapters.forEach(ch => ch.sections.forEach(se => { const k = ch.id + '.' + se.id; if (!_own(ACAD_CONTENT, k)) return; n++;
      openLesson(ch.id, se.id);
      if (state.page !== '' || state.subject !== c.id || state.chapter + '.' + state.section !== k) { bad.push(k + ' does not open'); return; }
      const st = _stages(CONTENT[k]), tabs = [...document.querySelectorAll('#main-content .tab')].map(x => (x.getAttribute('onclick') || '').replace(/.*'(\w+)'.*/, '$1')).join();
      if (tabs !== st.join()) bad.push(k + ' shows ' + tabs + ' for ' + st.join());
      st.forEach(s => { setTab(s); const body = document.querySelector('#main-content .fade-in'); if (state.tab !== s || !body || !body.children.length) bad.push(k + ': nothing on ' + s); });
    })));
    return { n, bad }; });
  t('every lesson that is written opens on each of its stages', !v.bad.length && v.n === cat.open, v.n + ' of ' + cat.open + ' open; ' + v.bad.slice(0, 5).join(' | '));
  // ...and is held to the learning standards of the Bagrut lessons (tests/mech_learning.js)
  // ...and what a screen reader is handed there holds no caret: a canvas's
  // aria-label (animCanvas turns a caption's caret into "בחזקת" in it, and a
  // simulation writes its own) and the words a simulation says (acadSay)
  v = await p.evaluate(async () => { const out = [];
    for (const c of ACADEMY) for (const ch of c.chapters) for (const se of ch.sections) { const k = ch.id + '.' + se.id; if (!_own(ACAD_CONTENT, k)) continue;
      openLesson(ch.id, se.id);
      for (const s of _stages(CONTENT[k])) { if (s !== 'theory' && s !== 'sim') continue;
        setTab(s); await new Promise(r => setTimeout(r, s === 'sim' ? 500 : 60));
        document.querySelectorAll('#main-content canvas[aria-label]').forEach(cv => { const l = cv.getAttribute('aria-label'); if (l.indexOf('^') >= 0) out.push(k + ' (' + s + '): ' + l.slice(0, 70)); }); } }
    return out; });
  t('no canvas of an Academy lesson has a caret in its aria-label', !v.length, v.slice(0, 4).join(' | '));
  const said = sayCarets(code);
  t('no text an Academy simulation says (acadSay) has a caret', said && !said.length, said ? said.slice(0, 4).join(' | ') : 'the ACADEMY:SIMS lines are not found');
  // ...and neither does anything else that is spoken. _say is the one voice of the page: a verdict, a hint, a
  // step's feedback, a model line, a finished mission. It says a power with a word, the same word for a
  // caret and for a raised exponent ("e^(iπ)" was read with its caret, and e<sup>z</sup> flat, "ez"); a
  // raised mark that is no exponent -- a degree, a conjugate's star, an ion's charge -- stays as it is. The
  // word is the edition's own, so it is read from what the page says and not written here.
  v = await p.evaluate(async () => {
    const say = (h) => new Promise(r => { _say(h); setTimeout(() => { const e = document.getElementById('sr-live'); r(e ? e.textContent : null); }, 150); });
    return { caret: await say('Q: e^(i\u03C0) = \u22121, e^z = \u22122'), sup: await say('Q: e<sup>z</sup> = \u22122, r<sup>3/2</sup>, 10<sup>8</sup>'),
      mark: await say('90<sup>\u00B0</sup>, z<sup>*</sup>, Ca<sup>2+</sup>') }; });
  const pw = /^Q: e (\S.*?) i\u03C0 = \u22121, e \1 z = \u22122$/.exec(v.caret || ''), POW = pw ? pw[1] : null;
  t('what the page says aloud (_say) holds no caret: a power is said with a word', !!POW && POW.indexOf('^') < 0, JSON.stringify(v.caret));
  t('...the same word for a raised exponent, and none for a raised mark that is no exponent', !!POW && v.sup === `Q: e ${POW} z = \u22122, r ${POW} 3/2, 10 ${POW} 8` && v.mark === '90\u00B0, z*, Ca2+', JSON.stringify([v.sup, v.mark]));
  // ...and a hat is no power. KaTeX draws \hat with the caret itself, so the text of a formula with a hat holds
  // one after its letter ("H^ψ=Eψ"), and the caret rule said a power of ψ.
  v = await p.evaluate(() => [_sayText(tex('\\hat{H}\\psi=E\\psi')),
    _sayText('<span class="mord accent"><span class="mord">z</span><span class="accent-body"><span class="mord">^</span></span></span>\u00D7y')]);
  t('a hat over a letter is not said as a power (KaTeX draws it with a caret)', !!POW && v.every(s => s.indexOf('^') < 0 && s.indexOf(POW) < 0) && /^[H\u0124]/.test(v[0]), JSON.stringify(v));
  // ...and on the page, where simKit announces a finished mission through that voice: "e^z = −2" of
  // mm-euler-formula, whose text and reason are written with carets, finished on its own sliders (a = 0.69,
  // θ = 3.14; tests/missions/acad-math-methods.js holds its band)
  const EU = 'mm-complex-numbers.mm-euler-formula';
  if (await p.evaluate((k) => _own(ACAD_CONTENT, k) && !!CONTENT[k].sim, EU)) {
    v = await p.evaluate(async (k) => {
      const wait = (ms) => new Promise(r => setTimeout(r, ms)), got = () => Object.keys((state.missions || {})[k] || {});
      const heard = [], say0 = _say; _say = function (h) { heard.push(String(h)); return say0.apply(this, arguments); };
      try {
        if (state.missions) delete state.missions[k];
        openLesson(k.split('.')[0], k.split('.')[1]); setTab('sim'); await wait(500);
        for (const [id, val] of [['mm-eu-a', 0.69], ['mm-eu-th', 3.14]]) { const e = document.getElementById('inp-' + id); if (!e) return { bad: 'no slider inp-' + id };
          e.value = val; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); await wait(120); }
        for (let i = 0; i < 30 && got().indexOf('minus-two') < 0; i++) await wait(100);
        await wait(200);
        const e = document.getElementById('sr-live');
        for (let i = 0; i < 30 && e && !e.textContent; i++) await wait(100);   // (_say empties it first, and fills it from a timer)
        return { done: got(), live: e ? e.textContent : null, carets: heard.filter(h => h.indexOf('^') >= 0).length };
      } finally { _say = say0; if (state.missions) delete state.missions[k]; }
    }, EU);
    t('a mission really finished is announced with no caret (mm-euler-formula, e^z = −2)', !v.bad && v.done.indexOf('minus-two') >= 0 && !!v.live && v.live.length > 20 && v.live.indexOf('^') < 0,
      v.bad || `finished: ${v.done.join(', ') || 'none'}; of what was handed to _say ${v.carets} held a caret; said: ${JSON.stringify((v.live || '').slice(0, 160))}`);
  }
  if (cat.open) await require('./mech_learning')(p, cat.written, t);
  await p.close();

  // ── a simulation's model line on a phone ─────────────────────────────────
  // Every lesson that is written and whose simulation shows a model line, on
  // a 390 px phone and a 360 px one: on each of the simulation's own tabs, as
  // it opens and with its sliders at four places of their ranges (both ends
  // among them: the longest numbers). MODEL_ROWS, above, is the rule.
  // Then once more with the prediction answered (afterPick): a figure may hold
  // its line back until then, or make it longer. Here with motion reduced, so
  // that what the answer plays is at its end at once.
  {
    const SLIDE = [null, 0, 0.5, 0.87, 1], seen = {}, bad = [], skipped = {}, picked = {};
    let lines = 0;
    for (const W of [390, 360]) {
      p = await open({ viewport: { width: W, height: 780 }, phone: true });
      const frames = () => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30)))));
      const sims = await p.evaluate(() => { ACADEMY_SHOW = 'preview'; _validPos(); const out = [];
        ACADEMY.forEach(c => c.chapters.forEach(ch => ch.sections.forEach(se => { const k = ch.id + '.' + se.id; if (_own(ACAD_CONTENT, k) && CONTENT[k].sim) out.push([ch.id, se.id]); })));
        return out; });
      let last = null;
      for (const afterPick of [false, true]) { if (afterPick) await p.emulateMedia({ reducedMotion: 'reduce' });
      for (const [ch, se] of sims) { const k = ch + '.' + se;
        await p.evaluate(([ch, se]) => { try { localStorage.setItem('simtip_' + ch + '.' + se, '1'); } catch (e) {} openLesson(ch, se); setTab('sim'); window.scrollTo(0, 0); }, [ch, se]);
        // (a simulation writes its line with its first frame; one that has none is not waited for long)
        await p.waitForFunction(() => { const m = document.querySelector('#main-content .sk-model-tx'); return !!m && !!m.textContent.trim(); }, null, { timeout: 2500 }).catch(() => {});
        await frames();
        if (afterPick) {
          if (!await p.evaluate(() => { const e = document.querySelector('#main-content .sk-predict .sk-opt:not([disabled])'); if (!e) return false; e.click(); return true; })) continue;
          picked[k] = (picked[k] || 0) + 1; await frames(); await p.waitForTimeout(250);
        }
        const tabs = await p.evaluate(() => [...document.querySelectorAll('#main-content .sk-tab')].map(e => e.id).filter(Boolean));
        for (const tab of (tabs.length ? tabs : [null])) {
          if (tab) { await p.evaluate(id => { const e = document.getElementById(id); if (e) e.click(); }, tab); await frames(); }
          for (const f of (afterPick ? [null, 0, 1] : SLIDE)) {
            if (f !== null) { await p.evaluate(f => { document.querySelectorAll('#main-content .sim-controls input[type=range]').forEach(e => { if (!e.offsetParent) return;
              const mn = +e.min, mx = +e.max, st = +e.step || 1; e.value = String(mn + Math.round(f * (mx - mn) / st) * st);
              e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }); }, f); await frames(); }
            const r = await p.evaluate(MODEL_ROWS);
            if (!r) continue;
            (seen[k] = seen[k] || {})[W] = (seen[k][W] || 0) + 1; lines++; last = [ch, se];
            if (MODEL_BEFORE_RULE.indexOf(k) >= 0) { if (r.bad.length) skipped[k] = (skipped[k] || 0) + 1; continue; }
            r.bad.forEach(x => bad.push(W + ' px, ' + se + (tab ? ' (' + tab.replace(/^btn-sk-/, '') + ')' : '') + (f === null ? ', as it opens' : ', sliders at ' + f) + (afterPick ? ', after the prediction' : '') + ': ' + x));
          }
        }
      } }
      if (last) { await p.evaluate(([ch, se]) => { openLesson(ch, se); setTab('sim'); }, last); await frames(); await p.waitForTimeout(250);
        await p.evaluate(() => { const e = document.querySelector('#main-content .sk-predict .sk-opt:not([disabled])'); if (e) e.click(); });
        await p.waitForFunction(() => { const m = document.querySelector('#main-content .sk-model-tx'); return !!m && !!m.textContent.trim(); }, null, { timeout: 4000 }).catch(() => {}); }
      // the check itself, on a line written wrongly and one written rightly (planted in the last line read)
      v = await p.evaluate((src) => { const M = document.querySelector('#main-content .sk-model-tx'); if (!M) return null;
        const rows = (0, eval)('(' + src + ')'), keep = M.innerHTML, F = (nb, x) => '<span class="math-ltr sk-f' + (nb ? ' sk-nb' : '') + '" dir="ltr">' + x + '</span>';
        const read = (h) => { M.innerHTML = h; return rows(M).bad; };
        const out = { dot: read(F(1, 'a = 1') + '<br>· ' + F(1, 'b = 2')), cut: read(F(0, '|Ã₁ + Ã₂| =<br><span class="sk-u">0.99 A</span>₁')), nb: read(F(1, 'a =<br>1')),
          long: read(F(0, 'w = 1.00 + 1.00i = 1.41 × (cos 45° +<br>i sin 45°)')), ok: read(F(1, 'a = 1') + '\u00a0·<br>' + F(1, '|Ã₁ + Ã₂| = <span class="sk-u">0.99 A</span>₁') + ' · עוצמה<br>' + F(0, 'w = 1.00 + 1.00i =<br>1.41 ×<br>(cos 45° + i sin 45°)')) };
        M.innerHTML = keep; return out; }, MODEL_ROWS.toString());
      t(`...and the check sees a dot that opens a row, a short piece cut after its "=" and a long one cut elsewhere (${W} px)`,
        !!v && v.dot.length === 1 && /starts with/.test(v.dot[0]) && v.cut.length === 1 && /characters on 2 rows/.test(v.cut[0]) && v.nb.length === 2 && /in 2 boxes/.test(v.nb[0])
        && v.long.length === 1 && /long piece/.test(v.long[0]) && v.ok.length === 0, JSON.stringify(v));
      await p.close();
    }
    const held = Object.keys(seen).filter(k => MODEL_BEFORE_RULE.indexOf(k) < 0), thin = Object.keys(seen).filter(k => !(seen[k][390] >= 3 && seen[k][360] >= 3));
    t('the model lines of the Academy\'s simulations are read on a phone: three states of each at least, at 390 and at 360 px', (held.length > 0 || !cat.open) && !thin.length,
      Object.keys(seen).length + ' simulations with a line, ' + Object.keys(picked).length + ' of them read after the prediction too; too few states: ' + thin.join(', '));
    const of = (re) => bad.filter(x => re.test(x));
    t('no row of a model line starts with the dot between two pieces', !of(/a row starts with/).length, of(/a row starts with/).length + ': ' + of(/a row starts with/).slice(0, 3).join(' | '));
    t('no formula that is held whole (.sk-nb) lies in two boxes', !of(/an \.sk-nb in/).length, of(/an \.sk-nb in/).length + ': ' + of(/an \.sk-nb in/).slice(0, 3).join(' | '));
    t('no piece of 28 characters or fewer is cut by the end of a row, wherever and whatever it holds', !of(/a piece of/).length, of(/a piece of/).length + ': ' + of(/a piece of/).slice(0, 3).join(' | '));
    t('a longer piece is cut only after its "=", "≈" or "×"', !of(/a long piece/).length, of(/a long piece/).length + ': ' + of(/a long piece/).slice(0, 3).join(' | '));
    const sk = Object.keys(skipped);
    if (Object.keys(seen).length) console.log(`   (${lines} model lines read, ${held.length} simulations held to the rule${sk.length ? '; written before it and not held: ' + sk.map(k => k.split('.')[1] + ' (' + skipped[k] + ' lines break it)').join(', ') : ''})`);
  }

  // ── the kit's soft keep-out and acadPlane's avoid ─────────────────────────
  // A tag is never set on a tick's number of a plane, and a tick's number is
  // left out under a ring that marks a target. Read on mm-complex-plane at
  // 390 px, in the states of its missions and beside them, on both tabs. What
  // the kit drew is read by wrapping its own functions on this page only; the
  // last check plants the fault (acadClear without the labels) and must see it.
  {
    p = await open({ viewport: { width: 390, height: 844 }, phone: true });
    const there = await p.evaluate(() => { ACADEMY_SHOW = 'preview'; _validPos();
      return _own(ACAD_CONTENT, 'mm-complex-numbers.mm-complex-plane') && typeof acadClear === 'function' && typeof mmCpTagOut === 'function'; });
    if (there) {
      await p.evaluate(() => {
        window.__cur = null;
        const wrap = (name, fn) => { const o = window[name]; if (typeof o !== 'function') return; window[name] = function () { return fn(o, this, arguments); }; };
        wrap('acadFrame', (o, t, a) => { window.__cur = { tags: [], labels: [], tx: [] }; return o.apply(t, a); });
        const tagw = (ti) => (o, t, a) => { const K = a[0], r = o.apply(t, a); if (window.__cur) window.__cur.tags.push({ text: a[ti], box: r ? K.tags[K.tags.length - 1].slice() : null }); return r; };
        wrap('acadTag', tagw(4)); wrap('mmCpTagOut', tagw(7));
        wrap('acadPlane', (o, t, a) => { const P = o.apply(t, a); if (window.__cur && !(a[2] && a[2].draw === false)) (P.labelBoxes || []).forEach(b => window.__cur.labels.push(b.slice())); return P; });
        wrap('acadText', (o, t, a) => { if (window.__cur) window.__cur.tx.push({ t: String(a[1]), x: a[2], y: a[3] }); return o.apply(t, a); });
        // one frame: every tag that was drawn with the labels it lies on, and the labels' own texts
        window.__read = () => { const c = window.__cur; if (!c) return null;
          const name = (b) => { const m = c.tx.find(o => Math.abs(o.x - (b[0] + b[2] / 2)) < 1 && o.y >= b[1] - 1 && o.y <= b[1] + b[3] + 3); return m ? m.t : '?'; };
          const hit = (r, q) => r[0] < q[0] + q[2] && r[0] + r[2] > q[0] && r[1] < q[1] + q[3] && r[1] + r[3] > q[1];
          const labels = c.labels.map(b => ({ t: name(b), b }));
          return { tags: c.tags.map(g => ({ text: g.text, on: g.box ? labels.filter(l => hit(g.box, l.b)).map(l => l.t) : [] })), labels: labels.map(l => l.t) }; };
      });
      const frames = (ms) => p.evaluate((ms) => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, ms)))), ms);
      const read = async (x, y) => { await p.evaluate(([x, y]) => { [['mm-cp-x', x], ['mm-cp-y', y]].forEach(([id, v]) => { const e = document.getElementById('inp-' + id); e.value = v;
        e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }); }, [x, y]); await frames(80); return p.evaluate(() => window.__read()); };
      const run = async () => { const on = [], lab = { 1: [], 2: [] };
        await p.evaluate(() => { try { localStorage.setItem('simtip_mm-complex-numbers.mm-complex-plane', '1'); } catch (e) {} openLesson('mm-complex-numbers', 'mm-complex-plane'); setTab('sim'); window.scrollTo(0, 0); });
        await p.waitForFunction(() => { const m = document.querySelector('#main-content .sk-model-tx'); return !!m && !!m.textContent.trim(); }, null, { timeout: 4000 }).catch(() => {});
        await frames(300);
        const note = (tab, x, y, r) => { if (!r) return; lab[tab] = r.labels; r.tags.filter(g => g.on.length).forEach(g => on.push(`tab ${tab}, z = ${x} + ${y}i: «${g.text}» on «${g.on.join(' ')}»`)); };
        for (const [x, y] of [[2, 1], [-1.87, 1.23], [-0.13, -2.23], [1, 1], [2, -1]]) note(1, x, y, await read(x, y));
        await p.evaluate(() => { const tabs = [...document.querySelectorAll('#main-content .sk-tab')]; if (tabs[1]) tabs[1].click(); }); await frames(200);
        for (const [x, y] of [[1, 1.73], [1, -1.73], [1, 1], [-1, 0.5]]) note(2, x, y, await read(x, y));
        return { on, lab }; };
      const a = await run();
      t('the complex plane at 390 px: no tag lies on a tick\'s number, in nine states of the missions on both tabs', a.lab[1].length > 0 && a.lab[2].length > 0 && !a.on.length, a.on.slice(0, 4).join(' | ') || 'no labels read');
      t('...a tick\'s number is left out under the target\'s ring: no "10i" on the first tab, no "−10" on the second', a.lab[1].indexOf('10i') < 0 && a.lab[2].indexOf('−10') < 0, 'tab 1: ' + a.lab[1].join(' ') + ' · tab 2: ' + a.lab[2].join(' '));
      t('...and under the given root −2 on the second tab, while 2, 2i and −2i are written', a.lab[2].indexOf('−2') < 0 && ['2', '2i', '−2i'].every(x => a.lab[2].indexOf(x) >= 0), a.lab[2].join(' '));
      await p.evaluate(() => { const o = window.acadClear; window.__clear = o; window.acadClear = function (K, r) { return o(K, r, 0); }; });
      const z = await run(); await p.evaluate(() => { window.acadClear = window.__clear; });
      t('...and the check sees a tag on a number when the keep-out forgets the labels', z.on.length > 0, 'none found');
    }
    await p.close();
  }

  // ── a number's name on a narrow phone ────────────────────────────────────
  // acadText leaves out a text that does not fit the width it was given, even
  // at the smallest size: nothing is drawn and nothing fails, and a reading
  // stands without its name (22 rows of the English edition at 320 px, v28.65).
  // A row's name asks to be kept (keep: squeezed, then cut with "…"; what is
  // left of it is returned as a share, and under half of it is no name). Here
  // every written lesson's figure is walked at 320 px -- as it opens, with its
  // question answered, on every tab, with every slider at both ends -- and no
  // text with a width of its own may be left out; one that may is drawn with
  // opt:true. The last check plants the fault and must see it.
  {
    p = await open({ viewport: { width: 320, height: 780 }, phone: true }); await p.emulateMedia({ reducedMotion: 'reduce' });
    const sims = await p.evaluate(() => { ACADEMY_SHOW = 'preview'; _validPos(); if (typeof acadText !== 'function' || typeof acadRow !== 'function') return [];
      window.__lost = {}; window.__at = ''; window.__n = 0; const o = window.acadText;
      window.acadText = function (K, t, x, y, a) { const r = o.apply(this, arguments); if (a && a.maxW) { window.__n++; window.__K = K; if ((r === false || typeof r === 'number' && r < 0.5) && !a.opt && String(t == null ? '' : t).trim()) window.__lost[window.__at + ': «' + t + '»'] = 1; } return r; };
      const out = []; ACADEMY.forEach(c => c.chapters.forEach(h => h.sections.forEach(l => { const k = h.id + '.' + l.id; if (_own(ACAD_CONTENT, k) && ACAD_CONTENT[k].sim) out.push([h.id, l.id]); }))); return out; });
    const beat = (ms) => p.evaluate((ms) => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, ms)))), ms);
    const still = [];
    for (const [ch, id] of sims) {
      const n0 = await p.evaluate(([c, i]) => { window.__at = i; openLesson(c, i); setTab('sim'); return window.__n; }, [ch, id]); await beat(250);
      await p.evaluate(() => { const b = document.querySelector('#main-content .sk-opt:not([disabled])'); if (b) b.click(); }); await beat(250);
      const tabs = await p.evaluate(() => document.querySelectorAll('#main-content .sk-tab').length);
      for (let i = 0; i < Math.max(1, tabs); i++) {
        await p.evaluate(([i, id]) => { const b = document.querySelectorAll('#main-content .sk-tab')[i]; if (b) { window.__at = id + ' [' + b.textContent.trim() + ']'; b.click(); } }, [i, id]); await beat(80);
        const rg = await p.evaluate(() => [...document.querySelectorAll('#main-content input[type=range]')].filter(r => r.offsetParent && !r.disabled).map(r => r.id));
        for (const r of rg) for (const e of ['min', 'max']) { await p.evaluate(([r, e]) => { const x = document.getElementById(r); if (!x || x.disabled) return; x.value = x[e];
          x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); }, [r, e]); await beat(20); }
      }
      if (await p.evaluate((n) => window.__n === n, n0)) still.push(id);
    }
    const lost = await p.evaluate(() => Object.keys(window.__lost));
    t(`no reading of an Academy figure stands without its name on a phone of 320 px (${sims.length} simulations)`, (sims.length > 0 || !cat.open) && !lost.length, lost.length + ' left out in ' + sims.length + ' simulations: ' + lost.slice(0, 5).join(' | '));
    if (sims.length) {
      t('...and texts with a width of their own were read there', sims.length - still.length >= sims.length / 2, 'none in ' + still.join(', '));
      v = await p.evaluate(() => { const K = window.__K, was = window.__lost, row = (key, w) => { window.__lost = {}; window.__at = 'planted'; acadRow(K, { x: 0, w }, 20, { key, val: '1000.00' }); return Object.keys(window.__lost).length; };
        const kept = row('the long name of a reading', 160), stub = row('the long name of a reading', 85); const o = window.acadText; window.acadText = function (K, t, x, y, a) { return o.call(this, K, t, x, y, a && Object.assign({}, a, { keep: false })); };
        const dropped = row('the long name of a reading', 85); window.acadText = o;
        const said = []; window.acadText = function (K, t, x, y, a) { if (a && !a.maxW) said.push(String(t)); return o.apply(this, arguments); }; acadText(K, 'near 2048 rad/s', 0, 20, { maxW: 34, keep: true }); window.acadText = o;
        window.__lost = was; return { kept, stub, dropped, said: said.join('|') }; });
      t('...and the check sees a name that is dropped, or cut to less than half; a cut never falls inside a number', v.kept === 0 && v.stub === 1 && v.dropped === 1 && v.said === 'near…', JSON.stringify(v));
    }
    await p.close();
  }

  // ── a complex number inside an exponent, on the offline renderer ─────────
  // The page braces a written-out complex number, so that KaTeX keeps it on
  // one line: at the outer level of a formula only. Braced again inside an
  // exponent, the offline renderer (which reads one level of braces) drew
  // e^{2+3i} and e^{2+iπ} with an empty exponent.
  {
    p = await open();
    const r = await p.evaluate(() => typeof _texCx !== 'function' || typeof _texFallback !== 'function' ? null : {
      cx: ['z=0.866-0.500i', 'e^{2+3i}', '\\dfrac{-3-4i}{25}', 'e^{i\\pi}+2-3i'].map(f => _texCx(f)),
      fb: ['e^{2+3i}', 'e^{2+i\\pi}', 'e^{i\\pi+2+3i}'].map(f => _texFallback(_texCx(f))) });
    t('a written-out complex number is braced at the outer level of a formula, and not inside braces',
      !!r && r.cx.join(' | ') === ['z={0.866-0.500i}', 'e^{2+3i}', '\\dfrac{-3-4i}{25}', 'e^{i\\pi}+{2-3i}'].join(' | '), r ? r.cx.join(' | ') : 'no _texCx on the page');
    // braces that are written, a dot over a letter with a command (and not over the s of \\dots), the two letters of mechanics
    const got = await p.evaluate((L) => L.map(f => _texFallback(f)), ['\\{q,p\\}=1', '\\left\\{f,H\\right\\}', '\\dot\\theta^2', '\\ddot\\varphi+\\ddot x', '\\dot{q}_i', '\\vec\\ell=I\\vec\\omega', 'S/\\hbar', '\\frac{\\partial L}{\\partial\\dot q}', '\\frac{d}{dt}\\frac{\\partial L}{\\partial\\dot\\theta}-\\frac{\\partial L}{\\partial\\theta}=0', '\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial\\dot y}\\right)=0', 'S=1+w+w^2+\\dots']);
    const want = ['{q,p}=1', '{f,H}', 'θ̇²', 'φ̈+ẍ', 'q̇ᵢ', '<span class="tf-vec">ℓ</span>=I<span class="tf-vec">ω</span>', 'S/ℏ', '∂L/∂q̇', 'd/dt\u2009(∂L/∂θ̇)-∂L/∂θ=0', 'd/dt\u2009(∂L/∂ẏ)=0', 'S=1+w+w²+…'];
    t('...and prints braces that are written, a dot over a Greek letter, ℓ and ℏ', got.map(x => x.normalize('NFD').replace(/\s/g, '')).join('|') === want.map(x => x.normalize('NFD').replace(/\s/g, '')).join('|'), JSON.stringify(got));
    t('...so the offline renderer raises an exponent that holds one: no empty exponent', !!r && r.fb.every(h => !/<sup[^>]*><\/sup>/.test(h)), r ? r.fb.join(' | ').slice(0, 300) : '');
    await p.close();
  }

  // ── the two tracks (from here: the fixture, no lesson open) ──────────────
  p = await open({ url: EMPTY });
  v = await p.evaluate(() => ({ lessons: Object.keys(ACAD_CONTENT).length, open: _progress('academy').all, sheets: Object.keys(ACAD_FORMULAS).length }));
  t('the fixture: no Academy lesson is open in it, and no course has a formula sheet', !v.lessons && !v.open && !v.sheets, JSON.stringify(v));
  v = await p.evaluate(() => ({ sw: document.querySelectorAll('#sidebar-nav .track-btn').length, on: [...document.querySelectorAll('#sidebar-nav .track-btn')].map(x => x.getAttribute('aria-pressed')).join(),
    tabs: document.querySelectorAll('#sidebar-nav .subject-tab').length, badge: (document.querySelector('.done-badge') || {}).textContent || '', track: _track(), hash: location.hash }));
  t('the Bagrut course opens as before, with the track switch above its subjects', v.sw === 2 && v.on === 'true,false' && v.tabs === 5 && v.track === 'bagrut', JSON.stringify(v));
  t('its progress counts its own lessons only', v.badge.replace(/\s/g, '').indexOf('0/' + cat.bagrut) === 0, v.badge + ' vs ' + cat.bagrut);
  const bagrutHash = v.hash;
  await p.click('#sidebar-nav .track-btn.t-acad'); await settle(p);
  v = await p.evaluate(() => ({ hash: location.hash, page: state.page, cards: document.querySelectorAll('#main-content .acad-card').length, nav: document.querySelectorAll('#sidebar-nav .acad-nav').length,
    on: [...document.querySelectorAll('#sidebar-nav .track-btn')].map(x => x.getAttribute('aria-pressed')).join(), tabs: document.querySelectorAll('#sidebar-nav .subject-tab').length,
    h1: !!document.getElementById('acad-title'), focus: document.activeElement && document.activeElement.id, bar: !!document.querySelector('.header .progress-bar-wrap'), badge: !!document.querySelector('.header .done-badge'),
    soon: document.querySelectorAll('#main-content .acad-card .acad-chip:not(.is-open)').length, lessonTabs: document.querySelectorAll('#main-content .tab').length, subj: state.subject,
    saved: JSON.parse(localStorage.getItem('phys_game_state_v2') || '{}').page }));
  t('the Academy opens on its home, at its own address', v.hash === '#/academy' && v.page === 'academy' && v.on === 'false,true' && v.h1 && v.focus === 'acad-title', JSON.stringify(v));
  t('a card and a list entry for every course, and no subject tabs', v.cards === cat.n && v.nav === cat.n && v.tabs === 0 && v.lessonTabs === 0, JSON.stringify(v));
  t('the lesson behind the page stays a Bagrut lesson', v.subj === 'mechanics' && v.saved === 'academy');
  t('with no lesson open: every course says so, and the header shows no count', v.soon === cat.n && !v.bar && !v.badge, JSON.stringify(v));

  await p.click('#main-content .acad-card'); await settle(p);
  v = await p.evaluate(() => { const c = ACADEMY[0]; let n = 0; c.chapters.forEach(ch => { n += ch.sections.length; });
    return { hash: location.hash, page: state.page, course: state.course, want: c.id, chapters: document.querySelectorAll('#main-content .acad-ch').length, wantCh: c.chapters.length,
      rows: document.querySelectorAll('#main-content .acad-l').length, n, btns: document.querySelectorAll('#main-content button.acad-l').length,
      side: document.querySelectorAll('#sidebar-nav .sec-soon').length, sideBtns: document.querySelectorAll('#sidebar-nav .acad-sec').length,
      cur: !!document.querySelector('#sidebar-nav .acad-nav[aria-current="page"]'), title: document.querySelector('.header-title').textContent.indexOf(c.name) >= 0 }; });
  t('a card opens the course\'s outline, at the course\'s address', v.hash === '#/academy/' + v.want && v.page === 'course' && v.course === v.want && v.title && v.cur, JSON.stringify(v));
  t('the outline lists every chapter and lesson, in the page and in the list', v.chapters === v.wantCh && v.rows === v.n && v.side + v.sideBtns === v.n, JSON.stringify(v));
  t('a lesson still to come is not a button anywhere', v.btns === 0 && v.sideBtns === 0, JSON.stringify(v));
  await p.goBack(); await settle(p);
  t('the back button: from the outline to the home', await p.evaluate(() => location.hash === '#/academy' && state.page === 'academy' && !!document.querySelector('.acad-grid')));
  await p.goBack(); await settle(p);
  v = await p.evaluate(() => ({ hash: location.hash, page: state.page, tabs: document.querySelectorAll('#main-content .tab').length, track: _track() }));
  t('...and from the home back to the Bagrut lesson', v.hash === bagrutHash && v.page === '' && v.tabs === 4 && v.track === 'bagrut', JSON.stringify(v));
  await p.goForward(); await p.goForward(); await settle(p);
  t('forward again: the outline', await p.evaluate(() => state.page === 'course' && state.course === ACADEMY[0].id));
  // "all courses" and the track switch back
  await p.click('#main-content .acad-back'); await settle(p);
  t('"all courses" leads home', await p.evaluate(() => state.page === 'academy' && location.hash === '#/academy'));
  await p.click('#sidebar-nav .track-btn:not(.t-acad)'); await settle(p);
  t('the switch leads back to the Bagrut lesson', await p.evaluate((h) => location.hash === h && state.page === '' && _track() === 'bagrut', bagrutHash));
  // the end of the Bagrut course leads on to the Academy (else it was found only behind ☰)
  const bagrutEnd = () => { const S = _trackSubjects('bagrut'), sj = S[S.length - 1], ls = _lessons(sj), l = ls[ls.length - 1];
    state.page = ''; state.subject = sj.id; state.chapter = l.c; state.section = l.s; state.tab = 'quiz'; getQS(l.c, l.s).done = true; render();
    const bt = [...document.querySelectorAll('#main-content .done-banner [onclick^="openCourse"]')];
    return { n: bt.length, on: bt.length ? bt[0].getAttribute('onclick') : '', want: `openCourse('${ACADEMY[0].id}')`, name: !!bt.length && bt[0].textContent.indexOf(ACADEMY[0].name) >= 0 }; };
  v = await p.evaluate(bagrutEnd);
  t('the end of the Bagrut course leads on to the Academy\'s first course', v.n === 1 && v.on === v.want && v.name, JSON.stringify(v));
  if (v.n) { await p.click('#main-content .done-banner [onclick^="openCourse"]'); await settle(p); }
  t('...and opens its outline', v.n && await p.evaluate(() => state.page === 'course' && state.course === ACADEMY[0].id && location.hash === '#/academy/' + ACADEMY[0].id));
  // what a course leans on is a way to it
  // a course with every lesson open is finished, by its name and its number of lessons; with one closed, only what is open is
  v = await p.evaluate(() => {
    const sj = _subj(ACADEMY[0].id), keys = [].concat(...sj.chapters.map(c => c.sections.map(s => c.id + '.' + s.id))), put = keys.filter(k => !_own(CONTENT, k));
    const said = () => { const d = document.createElement('div'); d.innerHTML = _acadCourseEnd(sj); return d.querySelector('.done-note').textContent; };
    put.forEach(k => { CONTENT[k] = {}; }); const had = state.completed, few = said();
    state.completed = {}; keys.forEach(k => { state.completed[k + '.' + _doneStage(CONTENT[k])] = true; });   // learnt, every one
    const all = said(), k = keys[3], was = CONTENT[k];
    delete CONTENT[k]; const some = said(); state.completed = {}; const left = said(); CONTENT[k] = was; state.completed = had; put.forEach(x => { delete CONTENT[x]; });
    return { all, some, few, left, n: String(keys.length), open: String(keys.length - 1), name: sj.name };
  });
  t('...and while one is closed, "all the open lessons" is said only to whoever learnt them', v.left !== v.some && v.left.includes(' 0 ') && v.left.includes(v.open) && !v.some.includes(' 0 '), JSON.stringify([v.left, v.some]));
  // "go on" leads to the lesson the learner was at until it is finished, then to one not learnt yet; "back to" only when all are learnt
  const goOn = await p.evaluate(() => {
    const sj = _subj(ACADEMY[0].id), keys = [].concat(...sj.chapters.map(c => c.sections.map(s => [c.id, s.id]))), id = (k) => k.join('.'), put = keys.filter(k => !_own(CONTENT, id(k)));
    put.forEach(k => { CONTENT[id(k)] = { theory: { title: 'x', html: '' }, quiz: [{ q: '', opts: ['', '', '', ''], correct: 0, explain: '' }], problem: { title: '', text: '', steps: [] } }; });
    const had = [state.completed, state.lastPos, state.last], at = (i) => { state.lastPos = { [sj.id]: { c: keys[i][0], s: keys[i][1], t: 'quiz' } }; state.last = { academy: sj.id }; };
    const learn = (from, to, whole) => { state.completed = {}; keys.slice(from, to).forEach(k => { ['quiz'].concat(whole ? ['problem'] : []).forEach(q => { state.completed[id(k) + '.' + q] = true; }); }); };
    const see = () => { const read = (h, q) => { const d = document.createElement('div'); d.innerHTML = h; const b = d.querySelector(q); return b ? [b.getAttribute('onclick'), b.textContent] : null; }; return [read(_acadCourse(sj), '.acad-cta button'), read(_acadHome(), '.next-section-btn')]; };
    const stay = `switchSubject('${sj.id}')`, to = (i) => `openLesson('${keys[i][0]}','${keys[i][1]}')`, last = keys.length - 1, names = [].concat(...sj.chapters.map(c => c.sections.map(s => s.title))), title = (i) => names[i], out = [];
    const want = (name, on, i) => { const s = see(); out.push([name, s.every(b => b && b[0] === on && b[1].includes(title(i))), s]); return s; };
    state.completed = {}; at(2); const go = want('not begun', stay, 2);
    learn(0, 3, false); at(2); want('its problem is left', stay, 2);
    learn(0, 3, true); at(2); want('finished: the next', to(3), 3);
    learn(0, keys.length, true); delete state.completed[id(keys[1]) + '.quiz']; at(last); want('the last, with one left behind', to(1), 1);
    learn(0, keys.length, true); at(last); const back = want('all learnt', stay, last);
    [state.completed, state.lastPos, state.last] = had; put.forEach(k => { delete CONTENT[id(k)]; });
    return { bad: out.filter(o => !o[1]), n: out.length, words: go[0][1].replace(title(2), '') !== back[0][1].replace(title(last), '') };
  });
  t('"go on" leads to a lesson that is not learnt, on the course\'s page and on the Academy\'s', goOn.n === 5 && !goOn.bad.length, JSON.stringify(goOn.bad));
  t('...and says "back to" when all of them are', goOn.words);
  t('a course with lessons still to learn is not called finished', v.few !== v.all && v.few !== v.some && v.few.includes(' 0 ') && v.few.includes(v.n), v.few);
  t('a course is finished by its name and its number of lessons only when none is closed', v.all.includes(v.name) && v.all.includes(v.n) && !v.some.includes(v.n) && v.some !== v.all, JSON.stringify(v));
  const needy = await p.evaluate(() => { const c = ACADEMY.find(x => (x.needs || []).length); if (!c) return null; openCourse(c.id); return { id: c.id, needs: c.needs }; });
  if (needy) {
    await settle(p);
    v = await p.evaluate(() => document.querySelectorAll('#main-content .acad-need').length);
    t('a course names what it leans on', v === needy.needs.length, v + ' of ' + needy.needs.length);
    await p.click('#main-content .acad-need'); await settle(p);
    v = await p.evaluate((n) => { const s = _subj(n); return s.track === 'academy' ? (state.page === 'course' && state.course === n) : (state.page === '' && state.subject === n); }, needy.needs[0]);
    t('...and each is a way there', v);
  }
  await p.close();

  // ── the lesson behind an Academy page is left as it was ──────────────────
  p = await open({ url: EMPTY });
  const cur0 = await p.evaluate(() => { setTab('quiz'); const c = CONTENT[state.chapter + '.' + state.section], st = getQS(state.chapter, state.section);
    answerQuiz(quizView(c.quiz[st.cur]).correct); openAcademy(); return getQS(state.chapter, state.section).cur; });
  await settle(p);
  await p.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
  await p.keyboard.press('Enter'); await settle(p);
  v = await p.evaluate(() => ({ page: state.page, cur: getQS(state.chapter, state.section).cur, done: getQS(state.chapter, state.section).done }));
  t('Enter on an Academy page does not press "next" in the quiz behind it', v.page === 'academy' && v.cur === cur0 && !v.done, JSON.stringify(v) + ' from ' + cur0);
  await p.evaluate(() => { switchTrack('bagrut'); setTab('sim'); }); await settle(p, 300);
  await p.evaluate(() => openAcademy()); await settle(p);
  await p.setViewportSize({ width: 700, height: 860 }); await settle(p, 600);
  v = await p.evaluate(() => ({ page: state.page, cls: document.documentElement.className, pad: document.documentElement.style.scrollPaddingTop || '' }));
  t('...and a window made narrower does not dock the simulation behind it', v.page === 'academy' && !/sim-dock/.test(v.cls) && !v.pad, JSON.stringify(v));
  await p.close();

  // ── the formula under a lesson's name ────────────────────────────────────
  // A lesson's "sub" is mostly formula, written as plain text. Each formula
  // must read left to right as a whole, whatever stands around it: in the
  // right-to-left page that is the app's doing (_acadFx), and it is measured
  // here, character by character, as the browser laid the line out -- in a
  // course's outline, and in the header of the lesson itself.
  const MEASURE = () => { window.__line = function (el, label, o) {
    const SYM = /[A-Za-z0-9Ͱ-Ͽħ∂∇∫∮√∑]/, MARK = /[̀-ͯ⃐-⃿]/;
    o.lines++;
    if (/[_^]/.test(el.textContent)) o.bad.push(label + ' keeps a _ or a ^');
    if (el.querySelector(':not(span):not(sub):not(sup)')) o.bad.push(label + ' made markup of its own');
    if (document.documentElement.getAttribute('dir') !== 'rtl') return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let node;
    while ((node = w.nextNode())) if (SYM.test(node.nodeValue) && !node.parentElement.closest('.ltr-run'))
      o.bad.push(label + ' leaves "' + node.nodeValue.trim() + '" outside an island');
    el.querySelectorAll('.ltr-run').forEach((is) => {
      o.islands++;
      if (is.getClientRects().length !== 1) return;        // broken over two lines: not measured
      o.measured++;
      let last = -1e9, ok = true, nd; const ww = document.createTreeWalker(is, NodeFilter.SHOW_TEXT);
      while ((nd = ww.nextNode())) for (let i = 0; i < nd.nodeValue.length; i++) {
        const chr = nd.nodeValue[i]; if (!chr.trim() || MARK.test(chr)) continue;
        const r = document.createRange(); r.setStart(nd, i); r.setEnd(nd, i + 1);
        const x = r.getBoundingClientRect().left;
        if (x < last - 0.5) ok = false;
        last = x;
      }
      if (!ok) o.bad.push(label + ': "' + is.textContent + '" is not set left to right');
    });
  }; };
  const lineChecks = (v, where) => {
    const fmt = v.bad.filter(x => /keeps|markup/.test(x)), ord = v.bad.filter(x => /island|left to right/.test(x));
    t('every lesson of the plan shows its formula line ' + where, v.lines === cat.lessons, v.lines + ' of ' + cat.lessons);
    t('...with indices and powers set, and nothing in it turned into markup', !fmt.length, fmt.slice(0, 4).join(' | '));
    if (v.rtl) t('...and in the right-to-left page every formula is an island of its own, read left to right', v.islands > cat.lessons / 2 && v.measured > v.islands * 0.9 && !ord.length,
      `${v.islands} islands, ${v.measured} measured; ` + ord.slice(0, 4).join(' | '));
  };
  p = await open({ url: EMPTY });
  await p.evaluate(MEASURE);
  v = await p.evaluate(() => {
    const o = { lines: 0, islands: 0, measured: 0, bad: [], rtl: document.documentElement.getAttribute('dir') === 'rtl' };
    ACADEMY.forEach((c) => {
      openCourse(c.id);
      const subs = [];
      c.chapters.forEach(ch => ch.sections.forEach(se => subs.push(se.sub)));
      document.querySelectorAll('#main-content .acad-l .al-s').forEach((el, k) => window.__line(el, c.id + ': "' + subs[k] + '"', o));
    });
    return o;
  });
  lineChecks(v, 'in its course\'s outline');
  // (every lesson of the plan given a page for this, so that each has a header)
  v = await p.evaluate(() => {
    const o = { lines: 0, islands: 0, measured: 0, bad: [], rtl: document.documentElement.getAttribute('dir') === 'rtl' };
    ACADEMY.forEach(c => c.chapters.forEach(ch => ch.sections.forEach(se => {
      CONTENT[ch.id + '.' + se.id] = { theory: { html: '<p>fixture</p>' } };
      openLesson(ch.id, se.id);
      const el = document.querySelector('#main-content .sec-desc');
      if (el && state.chapter === ch.id && state.section === se.id) window.__line(el, se.id + ': "' + se.sub + '"', o);
    })));
    return o;
  });
  lineChecks(v, 'in the lesson\'s own header');
  // the formatter on its own: what it must and must not do
  v = await p.evaluate(() => {
    const d = document.documentElement, was = d.getAttribute('dir'), out = {};
    d.setAttribute('dir', 'rtl');
    out.list = _acadFx('H = pq\u0307 \u2212 L, q\u0307 = \u2202H/\u2202p');
    out.brackets = _acadFx('[A, B] = AB \u2212 BA, {q, p} = 1');
    out.index = _acadFx('(\u2202V/\u2202T)_P, C_V');
    out.power = _acadFx('e^(\u2212(E\u2212\u03BC)/kT), 2^N');
    out.markup = _acadFx('a < b <img src=x onerror=alert(1)> & "c"');
    d.setAttribute('dir', 'ltr');
    out.ltr = _acadFx('T_c, e^(i\u03B8), a < b');
    d.setAttribute('dir', was);
    return out;
  });
  const isl = (h) => (h.match(/<span class="ltr-run[^"]*">/g) || []).length;
  t('a comma parts two formulas, and not the inside of a bracket', isl(v.list) === 2 && isl(v.brackets) === 2, v.list + ' || ' + v.brackets);
  t('x_i is an index, also after a bracket; x^(...) a power, its brackets matched', v.index.includes(')<sub>P</sub>') && v.index.includes('C<sub>V</sub>') && v.power.includes('e<sup>\u2212(E\u2212\u03BC)/kT</sup>') && v.power.includes('2<sup>N</sup>'), v.index + ' || ' + v.power);
  t('what a formula line holds is text: < > & and quotes are escaped', !/<img|onerror=alert\(1\)>/.test(v.markup) && v.markup.includes('&lt;img') && v.markup.includes('&amp;') && v.markup.includes('&quot;'), v.markup);
  t('in a left-to-right page: indices and powers, and no islands', v.ltr === 'T<sub>c</sub>, e<sup>i\u03B8</sup>, a &lt; b', v.ltr);
  await p.close();

  // ── a link, the next visit ───────────────────────────────────────────────
  const lastId = cat.ids[cat.ids.length - 1];
  p = await open({ hash: '#/academy/' + lastId });
  t('a link to a course opens its outline', await p.evaluate((id) => state.page === 'course' && state.course === id && !!document.querySelector('.acad-ch'), lastId));
  const kept = await p.evaluate((k) => localStorage.getItem(k), SAVE_KEY);
  v = JSON.parse(kept || '{}');
  t('...and the open page is what the app saved', v.page === 'course' && v.course === lastId, String(kept).slice(0, 200));
  await p.close();
  // The next visit is handed that save by the test. (It is not left to the
  // browser to carry it over a reload: on a loaded machine headless Chromium
  // now and then gives the next file:// document an empty storage -- every
  // key gone, the ones no page ever deletes too -- whatever the page did.)
  p = await open({ save: kept });
  v = await p.evaluate(() => ({ page: state.page, course: state.course, hash: location.hash }));
  t('a visit without an address comes back to the page that was open', v.page === 'course' && v.course === lastId && v.hash === '#/academy/' + lastId, JSON.stringify(v));
  await p.close();

  // ── a lesson, through the stages it has ──────────────────────────────────
  p = await open({ url: EMPTY });
  const fx = await p.evaluate(PLANT);
  await p.evaluate(() => openAcademy()); await settle(p);
  v = await p.evaluate((id) => ({ chip: !!document.querySelector('#main-content .acad-card .acad-chip.is-open'), bar: !!document.querySelector('.header .progress-bar-wrap'),
    badge: (document.querySelector('.header .done-badge') || {}).textContent || '', pr: _progress('academy'), prB: _progress('bagrut') }), fx.course);
  t('three lessons planted: the home and the header count them', v.chip && v.bar && v.pr.all === 3 && v.badge.replace(/\s/g, '').indexOf('0/3') === 0, JSON.stringify(v));
  t('...and the Bagrut count does not move', v.prB.all === cat.bagrut && v.prB.done === 0, JSON.stringify(v.prB));
  await p.evaluate((id) => openCourse(id), fx.course); await settle(p);
  v = await p.evaluate(() => ({ btns: document.querySelectorAll('#main-content button.acad-l').length, side: document.querySelectorAll('#sidebar-nav .acad-sec').length, cta: !!document.querySelector('#main-content .acad-cta .btn') }));
  t('on the outline the open lessons are buttons, and the course can be started', v.btns === 3 && v.side === 3 && v.cta, JSON.stringify(v));
  await p.click('#main-content .acad-cta .btn'); await settle(p);
  v = await p.evaluate(() => ({ hash: location.hash, page: state.page, subj: state.subject, k: state.chapter + '.' + state.section, tabs: [...document.querySelectorAll('#main-content .tab')].map(x => (x.getAttribute('onclick') || '').replace(/.*'(\w+)'.*/, '$1')).join(),
    kbd: [...document.querySelectorAll('#main-content .tab .kbd-hint')].map(x => x.textContent).join(''), active: !!document.querySelector('#sidebar-nav .acad-sec.active'), track: _track(),
    body: document.querySelector('#main-content .theory-card') ? document.querySelector('#main-content .theory-card').textContent : '', title: document.querySelector('.header-title').textContent.indexOf(ACADEMY[0].name) >= 0 }));
  t('"start" opens the first open lesson, as a lesson of the course', v.page === '' && v.subj === fx.course && v.k === fx.A && v.hash === '#/' + fx.A.replace('.', '/') + '/theory' && v.track === 'academy' && v.active && v.title && /fixture A/.test(v.body), JSON.stringify(v));
  t('lesson A (theory + quiz) shows two tabs, numbered 1 and 2', v.tabs === 'theory,quiz' && v.kbd === '12', v.tabs + ' ' + v.kbd);
  // keys: 2 is the quiz here, 3 and 4 are nothing
  await p.keyboard.press('3'); await settle(p);
  t('a number key past the lesson\'s stages does nothing', await p.evaluate(() => state.tab === 'theory'));
  await p.keyboard.press('2'); await settle(p);
  t('"2" opens the lesson\'s second stage, its quiz', await p.evaluate(() => state.tab === 'quiz' && !!document.querySelector('.quiz-card')));
  await p.keyboard.press('1'); await settle(p);
  await p.evaluate(() => setTab('sim')); await settle(p);
  t('a stage the lesson does not have cannot be opened', await p.evaluate(() => state.tab === 'theory'));
  await p.click('#main-content .theory-card ~ .btn-primary, #main-content button[onclick="finishTheory()"]'); await settle(p);
  t('"got it" leads to the quiz, the stage that comes next here', await p.evaluate((k) => state.tab === 'quiz' && state.completed[k + '.theory'] === true, fx.A));
  for (let i = 0; i < 2; i++) {
    await p.evaluate(() => { const c = CONTENT[state.chapter + '.' + state.section], st = getQS(state.chapter, state.section); answerQuiz(quizView(c.quiz[st.cur]).correct); }); await settle(p);
    await p.evaluate(() => nextQ()); await settle(p);
  }
  v = await p.evaluate((k) => ({ done: state.completed[k + '.quiz'] === true, banner: !!document.querySelector('.done-banner'), prob: !!document.querySelector('.done-banner [onclick*="problem"]'),
    next: (document.querySelector('.done-banner .next-section-btn') || { getAttribute() { return ''; } }).getAttribute('onclick'), pr: _progress('academy'), dot: !!document.querySelector('#sidebar-nav .acad-sec.active .sec-dot.done'),
    badge: (document.querySelector('.header .done-badge') || {}).textContent || '' }), fx.A);
  t('the quiz done: the lesson counts as learnt and its dot is green (the quiz is its last stage)', v.done && v.banner && v.pr.done === 1 && v.dot && v.badge.replace(/\s/g, '').indexOf('1/') === 0, JSON.stringify(v));
  t('no "problem" button in a lesson without one, and "next" names lesson B', !v.prob && v.next === `navigate('${fx.ch}','${fx.b}')`, JSON.stringify(v));
  await p.click('.done-banner .next-section-btn'); await settle(p);
  v = await p.evaluate(() => ({ k: state.chapter + '.' + state.section, tabs: [...document.querySelectorAll('#main-content .tab')].map(x => (x.getAttribute('onclick') || '').replace(/.*'(\w+)'.*/, '$1')).join(),
    locked: !!document.querySelector('#main-content .tab.locked') }));
  t('lesson B (theory + simulation + problem): three tabs, the problem not locked (no quiz to wait for)', v.k === fx.B && v.tabs === 'theory,sim,problem' && !v.locked, JSON.stringify(v));
  await p.click('#main-content button[onclick="finishTheory()"]'); await until(p, () => (window.__fxSim || 0) >= 1 && !!document.getElementById('inp-fx-a')); await settle(p);
  v = await p.evaluate(() => ({ tab: state.tab, drawn: window.__fxSim || 0, ctl: !!document.getElementById('inp-fx-a'), fin: !!document.querySelector('button[onclick="finishSim()"]') }));
  t('...its simulation is the Academy\'s own code and controls', v.tab === 'sim' && v.drawn >= 1 && v.ctl && v.fin, JSON.stringify(v));
  // the keyboard there: a restart (a turn of the phone too) makes the canvas and the controls anew. What had the focus has it again, and an
  // arrow left over on the picture opens no other lesson. (Every simulation is walked for this in check_simkit.js.)
  await p.focus('#inp-fx-a'); await p.evaluate(() => { window.__fxSim = 0; restartSim(); }); await until(p, () => (window.__fxSim || 0) >= 1); await settle(p);
  v = await p.evaluate(() => { const f = document.activeElement.id || document.activeElement.tagName, k = state.chapter + '.' + state.section, c = document.querySelector('#app .sim-container canvas');
    for (const key of ['ArrowLeft', 'ArrowRight']) c.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    const now = state.chapter + '.' + state.section; if (now !== k) { [state.chapter, state.section] = k.split('.'); state.tab = 'sim'; render(); }
    return { f, now, stays: now === k }; });
  t('...a restart gives the focus back to the control that had it', v.f === 'inp-fx-a', v.f);
  t('...and an arrow pressed on the picture leaves the lesson open', v.stays, v.now);
  await settle(p);
  await p.click('button[onclick="finishSim()"]'); await settle(p);
  t('"done" leads from the simulation to the problem', await p.evaluate(() => state.tab === 'problem' && !!document.querySelector('.problem-card')));
  await p.fill('#si0', '2'); await p.evaluate(() => chkStep(0)); await settle(p);
  v = await p.evaluate((f) => ({ done: state.completed[f.B + '.problem'] === true, pr: _progress('academy'), next: (document.querySelector('.done-banner .next-section-btn') || { getAttribute() { return ''; } }).getAttribute('onclick') }), fx);
  t('the problem solved: lesson B is learnt, and "next" skips the lessons still to come', v.done && v.pr.done === 2 && v.next === `navigate('${fx.ch2}','${fx.c}')`, JSON.stringify(v));
  // the arrows walk the open lessons only
  const back = await p.evaluate(() => document.dir === 'ltr' ? 'ArrowLeft' : 'ArrowRight'), fwd = back === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft';
  await p.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
  await p.keyboard.press(back); await settle(p);
  t('the "previous" arrow: lesson A', await p.evaluate((k) => state.chapter + '.' + state.section === k, fx.A));
  await p.keyboard.press(back); await settle(p);
  t('...and no further', await p.evaluate((k) => state.chapter + '.' + state.section === k, fx.A));
  await p.keyboard.press(fwd); await p.keyboard.press(fwd); await settle(p);
  t('the "next" arrow twice: lesson C, past what is still to come', await p.evaluate((k) => state.chapter + '.' + state.section === k, fx.C));
  v = await p.evaluate(() => ({ tabs: document.querySelectorAll('#main-content .tab').length, got: !!document.querySelector('button[onclick="finishTheory()"]') }));
  t('lesson C (theory alone): one tab and "got it"', v.tabs === 1 && v.got, JSON.stringify(v));
  await p.focus('button[onclick="finishTheory()"]'); await p.keyboard.press('Enter'); await settle(p);
  v = await p.evaluate((f) => ({ tab: state.tab, done: state.completed[f.C + '.theory'] === true, pr: _progress('academy'), end: (document.querySelector('#main-content .next-section-btn') || { getAttribute() { return ''; } }).getAttribute('onclick'),
    prB: _progress('bagrut'), xp: state.xp, focus: document.activeElement ? document.activeElement.className || document.activeElement.tagName : '' }), fx);
  t('...which finishes the lesson and the course\'s open lessons: the way on is the outline', v.tab === 'theory' && v.done && v.pr.done === 3 && v.end === `openCourse('${fx.course}')`, JSON.stringify(v));
  t('...and the keyboard that pressed it is on that way on, not on the page body', /next-section-btn/.test(v.focus), v.focus);
  t('the Bagrut count has not moved, and the XP is one purse', v.prB.done === 0 && v.xp === 20 + 100 + 20 + 30 + 150 + 20, JSON.stringify(v));
  await p.click('#main-content .next-section-btn'); await settle(p);
  v = await p.evaluate(() => ({ page: state.page, done: document.querySelectorAll('#main-content .acad-l.is-done').length, resume: !!document.querySelector('#main-content .acad-cta .btn') }));
  t('the outline marks the three as done', v.page === 'course' && v.done === 3 && v.resume, JSON.stringify(v));
  // the printed summary: the three, the one that has neither a quiz nor a problem too
  v = await p.evaluate(() => { let h = ''; const was = window.open; window.open = () => ({ document: { write(x) { h += x; }, close() {} }, print() {}, focus() {} });
    try { printSummary(); } finally { window.open = was; }
    return { rows: (h.match(/<tr><td>/g) || []).length, dash: (h.match(/<td>—<\/td>/g) || []).length, tick: (h.match(/<td>✓<\/td>/g) || []).length, len: h.length }; });
  t('the printed summary lists the three lessons, with a dash where a lesson has no quiz and no problem', v.rows === 3 && v.dash === 2 && v.tick === 2, JSON.stringify(v));

  // the search, in the Academy: the planted lesson, its term, a lesson to come, a course
  const words = await p.evaluate((f) => { const c = ACADEMY[0]; let soon = null; c.chapters.forEach(ch => ch.sections.forEach(se => { if (!soon && !_isOpen(ch.id, se.id)) soon = { title: se.title, ch: ch.id }; }));
    const a = c.chapters[0].sections[0]; return { open: a.title, soon, course: ACADEMY[1].name }; }, fx);
  const find = (q) => p.evaluate((q) => { const r = _searchFind(q); return r ? { sec: r.sec.map(x => x.e.at.c + '.' + x.e.at.s), def: r.def.length, plan: r.plan.map(x => x.e.course + '/' + x.e.ch), lab: r.lab.length } : null; }, q);
  v = await find(words.open);
  t('the search finds an open lesson by its name', v && v.sec.indexOf(fx.A) >= 0, JSON.stringify(v));
  v = await find('Fixturon');
  t('...a term of its theory', v && v.def === 1, JSON.stringify(v));
  v = await find(words.soon.title);
  t('...a lesson still to come, in the plan', v && v.plan.indexOf(fx.course + '/' + words.soon.ch) >= 0 && v.lab === 0, JSON.stringify(v));
  v = await find(words.course);
  t('...and a course by its name', v && v.plan.indexOf(cat.ids[1] + '/') >= 0, JSON.stringify(v));
  await p.fill('#sidebar-nav .ts-inp', words.soon.title); await settle(p);
  v = await p.evaluate(() => ({ hits: document.querySelectorAll('#sidebar-nav .search-results .sr-hit').length, chip: !!document.querySelector('#sidebar-nav .search-results .acad-chip') }));
  t('typed in the field: the result carries the "to come" mark', v.hits >= 1 && v.chip, JSON.stringify(v));
  await p.click('#sidebar-nav .search-results .sr-hit:has(.acad-chip)'); await until(p, (ch) => !!document.querySelector('#acad-ch-' + ch + '.sr-flash'), words.soon.ch);
  v = await p.evaluate((ch) => ({ page: state.page, course: state.course, flash: !!document.querySelector('#acad-ch-' + ch + '.sr-flash') }), words.soon.ch);
  t('...and opens the course\'s outline at that chapter', v.page === 'course' && v.course === fx.course && v.flash, JSON.stringify(v));
  await p.evaluate(() => { const c = document.querySelector('#sidebar-nav .ts-clear'); if (c) c.click(); });
  // each track is searched on its own
  await p.evaluate(() => switchTrack('bagrut')); await settle(p);
  v = await find(words.open);
  t('the Bagrut course\'s search does not reach into the Academy', !v || v.sec.indexOf(fx.A) < 0 && !v.plan.length, JSON.stringify(v));
  v = await p.evaluate(() => ({ pool: _rvPool().length, track: _track() }));
  t('...nor does its mixed review', v.track === 'bagrut' && v.pool === 0, JSON.stringify(v));
  await p.evaluate((f) => openLesson(f.ch, f.a), fx); await settle(p);
  v = await p.evaluate(() => ({ pool: _rvPool().length, rv: !!document.querySelector('#sidebar-nav .rv-btn') }));
  t('the Academy\'s review draws on the Academy\'s quiz', v.pool === 2 && v.rv, JSON.stringify(v));
  // the formula sheet of a course without one says so, and shows no other subject's formulas
  const sheet = async () => { await p.evaluate(() => openFormulaPanel()); await settle(p);
    const r = await p.evaluate(() => { const fp = document.getElementById('formula-panel'), ref = fp.querySelector('#fp-ref'), own = (e) => !!(ref && e.compareDocumentPosition(ref) & 4);
      const heads = [...fp.querySelectorAll('.formula-chapter')], rows = [...fp.querySelectorAll('.formula-row')];
      return { note: !!fp.querySelector('.fp-note'), ref: !!ref, rows: rows.length, refRows: FORMULA_REF.reduce((a, c) => a + c.rows.length, 0),
        own: rows.filter(own).map(e => e.querySelector('.formula-math').textContent + ' | ' + e.querySelector('.formula-desc').textContent), ownHeads: heads.filter(own).map(e => e.textContent),
        shared: heads.filter(e => !own(e)).map(e => e.textContent).join('|') === FORMULA_REF.map(c => { const d = document.createElement('div'); d.innerHTML = c.ch; return d.textContent; }).join('|') }; });
    await p.evaluate(() => closeFormulaPanel()); return r; };
  v = await sheet();
  t('a course with no formula sheet yet: a note, and the shared constants only', v.note && v.ref && v.rows === v.refRows && !v.own.length && !v.ownHeads.length && v.shared, JSON.stringify(v));
  // ...and one is planted for the course of lesson A: two rows of its own
  const ROWS = ['zeta = 1 | the first planted row', 'eta = 2 | the second planted row'];
  await p.evaluate((id) => { ACAD_FORMULAS[id] = [{ ch: 'Fixture sheet', rows: [{ f: 'zeta = 1', d: 'the first planted row' }, { f: 'eta = 2', d: 'the second planted row' }] }]; }, fx.course);
  v = await sheet();
  t('a course with a formula sheet: its own rows and no note, then the shared constants', !v.note && v.ref && v.ownHeads.join() === 'Fixture sheet' && v.own.join() === ROWS.join() && v.rows === 2 + v.refRows && v.shared, JSON.stringify(v));
  await p.evaluate((id) => openCourse(id), fx.course); await settle(p);
  v = await sheet();
  t('...on the course\'s outline too', !v.note && v.own.join() === ROWS.join() && v.rows === 2 + v.refRows, JSON.stringify(v));
  await p.evaluate((id) => openCourse(id), cat.ids[1]); await settle(p);
  v = await sheet();
  t('...and another course shows none of them: its own note, and the shared constants only', v.note && !v.own.length && v.rows === v.refRows && v.shared, JSON.stringify(v));
  await p.evaluate(() => openAcademy()); await settle(p);
  v = await sheet();
  t('...nor does the Academy\'s home, which is no course', !v.own.length && v.rows === v.refRows, JSON.stringify(v));
  await p.evaluate(() => switchTrack('bagrut')); await settle(p);
  v = await sheet();
  const bagrutRows = await p.evaluate(() => _formulaSheet().reduce((a, c) => a + c.rows.length, 0));
  t('...nor a Bagrut subject, whose sheet is its own as before', !v.note && bagrutRows > 0 && v.own.length === bagrutRows && v.own.indexOf(ROWS[0]) < 0 && v.ownHeads.indexOf('Fixture sheet') < 0 && v.rows === bagrutRows + v.refRows, JSON.stringify({ note: v.note, own: v.own.length, bagrutRows, rows: v.rows, refRows: v.refRows }));
  await p.evaluate((f) => openLesson(f.ch, f.a), fx); await settle(p);

  // the place is kept: the lesson is in the save, and the two tracks remember their subjects
  await p.evaluate(() => { switchSubject('optics'); }); await settle(p);
  await p.evaluate(() => switchTrack('academy')); await settle(p);
  v = await p.evaluate(() => ({ page: state.page, resume: (document.querySelector('#main-content > .acad > .next-section-btn') || { getAttribute() { return ''; } }).getAttribute('onclick'), last: JSON.stringify(state.last) }));
  t('back in the Academy: its home offers the lesson it was left at', v.page === 'academy' && v.resume === `switchSubject('${fx.course}')` && v.last === JSON.stringify({ bagrut: 'optics', academy: fx.course }), JSON.stringify(v));
  await p.click('#main-content > .acad > .next-section-btn'); await settle(p);
  t('...and leads to it', await p.evaluate((k) => state.page === '' && state.chapter + '.' + state.section === k, fx.A));
  await p.evaluate(() => switchTrack('bagrut')); await settle(p);
  t('the switch returns to the Bagrut subject that was open (optics), not to the first', await p.evaluate(() => state.subject === 'optics' && state.page === ''));
  const saved = await p.evaluate((k) => localStorage.getItem(k), SAVE_KEY);
  const round = await p.evaluate((raw) => { const a = JSON.parse(raw), c = _cleanSave(JSON.parse(raw)); const canon = (v) => JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, n) => (o[n] = x[n], o), {}) : x); return Object.keys(a).filter(k => canon(a[k]) !== canon(c[k])).concat(['page', 'course', 'last'].filter(k => !(k in a))).map(k => k + ': ' + JSON.stringify(a[k]).slice(0, 120) + ' → ' + String(JSON.stringify(c[k])).slice(0, 120)); }, saved);
  t('the honest save, the Academy\'s fields in it, passes the cleaning unchanged', !round.length, round.join(' | '));
  // "reset all progress": where the other track was left is progress too
  v = await p.evaluate((k) => { window.confirm = () => true; resetAllProgress(); const sv = JSON.parse(localStorage.getItem(k) || '{}');
    return { last: sv.last, xp: sv.xp, done: Object.keys(sv.completed || {}).length, places: Object.keys(sv.lastPos || {}).join(), subj: state.subject, page: state.page }; }, SAVE_KEY);
  t('"reset all progress" forgets the Academy course that was open, and keeps the page', !!v.last && v.last.academy === '' && v.last.bagrut === v.subj && v.places === v.subj && !v.xp && !v.done && v.page === '', JSON.stringify(v));
  await p.close();

  // the lessons were planted for that page only: a save that points into one
  // of them is, on the next visit, a save that points at a lesson not open
  const sv = JSON.parse(saved); sv.subject = fx.course; sv.chapter = fx.ch; sv.section = fx.a; sv.tab = 'quiz'; sv.page = ''; sv.course = '';
  p = await open({ url: EMPTY, save: JSON.stringify(sv) });
  v = await p.evaluate(() => ({ page: state.page, course: state.course, subj: _subj(state.subject).track, k: _isOpen(state.chapter, state.section), main: !!document.querySelector('#main-content .acad-ch'), blank: !document.querySelector('#app .header') }));
  t('a saved place in a lesson that is no longer open: the course\'s outline, and a Bagrut lesson behind it', v.page === 'course' && v.course === fx.course && v.subj === 'bagrut' && v.k && v.main && !v.blank, JSON.stringify(v));
  await p.close();

  // ── the save and the address bar, as an attacker writes them ─────────────
  const XSS = '"><img src=x onerror="window.__xss=1"><script>window.__xss=1</script>';
  const poison = { subject: 'constructor', chapter: XSS, section: '__proto__', tab: XSS, page: XSS, course: XSS, last: { bagrut: cat.ids[0], academy: 'mechanics' },
    xp: 5, completed: {}, visited: {}, quizState: {}, problemState: {}, missions: {}, lastPos: { constructor: { c: 'x', s: 'y' }, [cat.ids[0]]: { c: XSS, s: XSS, t: XSS } }, theme: 'dark', difficulty: 'normal' };
  const variants = [
    ['a save of markup and prototype names', poison],
    ['a course that is a Bagrut subject', Object.assign({}, poison, { subject: 'mechanics', page: 'course', course: 'mechanics' })],
    ['a course named "__proto__"', Object.assign({}, poison, { subject: 'mechanics', page: 'course', course: '__proto__' })],
    ['a page that is an object', Object.assign({}, poison, { page: { toString: 'x' }, course: ['a'], last: 'x' })],
    ['a subject that is a course with no lesson', Object.assign({}, poison, { subject: cat.ids[0], chapter: 'x', section: 'y', page: '' })],
  ];
  // "__proto__" as a real key of the save, at its top and in the two maps the
  // Academy reads (an object literal would set a prototype, and JSON drop it)
  const withProto = (o) => JSON.stringify(o).replace(/^\{/, '{"__proto__":{"page":"course","polluted":1},')
    .replace('"last":{', '"last":{"__proto__":{"academy":"x","polluted":1},').replace('"lastPos":{', '"lastPos":{"__proto__":{"c":"x","s":"y","polluted":1},');
  t('(the poisoned saves carry "__proto__" as a key)', (withProto(poison).match(/"__proto__":/g) || []).length === 3);
  for (const [name, sv2] of variants) {
    p = await open({ save: withProto(sv2) });
    v = await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('phys_game_state_v2') || '{}'), own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
      return { xss: window.__xss, polluted: ({}).polluted !== undefined || own(Object.prototype, 'polluted') || own(Object.prototype, 'page'),
        protoKey: own(s, '__proto__') || own(s.last || {}, '__proto__') || own(s.lastPos || {}, '__proto__') || Object.keys(state.last).sort().join() !== 'academy,bagrut', hdr: !!document.querySelector('#app .header'), main: (document.getElementById('main-content') || {}).children ? document.getElementById('main-content').children.length : 0,
        page: state.page, course: state.course, subjOk: !!_subj(state.subject), lessonOk: _isOpen(state.chapter, state.section), last: state.last,
        savedPage: s.page, savedCourse: s.course, img: document.querySelectorAll('img[src="x"]').length,
        courseOk: state.page !== 'course' || (!!_subj(state.course) && _subj(state.course).track === 'academy'),
        lastOk: (state.last.bagrut === '' || _subj(state.last.bagrut).track === 'bagrut') && (state.last.academy === '' || _subj(state.last.academy).track === 'academy') }; });
    t(name + ': the app opens, on a real place, and runs nothing', !v.xss && !v.polluted && !v.protoKey && !v.img && v.hdr && v.main > 0 && v.subjOk && v.lessonOk && v.courseOk && v.lastOk && /^(|academy|course)$/.test(v.page) && /^(|academy|course)$/.test(v.savedPage), JSON.stringify(v));
    try { await p.evaluate(() => { switchTrack('academy'); switchTrack('bagrut'); switchSubject('optics'); openAcademy(); }); await settle(p); } catch (e) { errs.push('after a poisoned save: ' + e); }
    await p.close();
  }
  const hashes = ['#/academy/constructor', '#/academy/__proto__', '#/academy/mechanics', '#/academy/' + cat.ids[0] + '/x', '#/academy/%3Cimg%20src=x%20onerror=window.__xss=1%3E', '#/academy/' + 'a'.repeat(300),
    '#/academy//', '#/academy/' + cat.ids[0].toUpperCase(), '#/academy?x=1'];
  p = await open();
  await p.evaluate(() => { ACADEMY_SHOW = 'preview'; });
  for (const h of hashes) {
    await p.evaluate((h) => { location.hash = h; }, h); await settle(p);
    v = await p.evaluate(() => ({ xss: window.__xss, page: state.page, hash: location.hash, hdr: !!document.querySelector('#app .header') }));
    t('an address that is no place changes nothing: ' + h.slice(0, 40), !v.xss && v.page === '' && v.hdr && v.hash.indexOf('#/academy') !== 0, JSON.stringify(v));
  }
  // the functions themselves, handed names that are not courses
  v = await p.evaluate(() => { const before = _placeKey(); ['constructor', '__proto__', 'mechanics', '', null, undefined, {}, 42].forEach(x => { try { openCourse(x); } catch (e) { window.__xss = 'threw ' + e; } });
    try { openCourse(ACADEMY[0].id, '"><img src=x onerror=window.__xss=1>'); } catch (e) { window.__xss = 'threw ' + e; }
    return { same: state.page === 'course' && state.course === ACADEMY[0].id, before, xss: window.__xss }; });
  t('openCourse takes a registry course and nothing else', v.same && !v.xss, JSON.stringify(v));

  // ── ACADEMY_SHOW ─────────────────────────────────────────────────────────
  v = await p.evaluate(() => { ACADEMY_SHOW = 'off'; _validPos(); render(); const o = { on: _acadOn(), page: state.page, sw: document.querySelectorAll('.track-btn').length, track: _track(), tabs: document.querySelectorAll('#sidebar-nav .subject-tab').length };
    openAcademy(); openCourse(ACADEMY[0].id); switchTrack('academy'); o.after = state.page; return o; });
  t('\'off\': no switch, no page, the Bagrut course as it always was', !v.on && v.page === '' && v.sw === 0 && v.track === 'bagrut' && v.tabs === 5 && v.after === '', JSON.stringify(v));
  await p.evaluate(() => { location.hash = '#/academy'; }); await settle(p);
  t('...and its address is no place', await p.evaluate(() => state.page === '' && location.hash.indexOf('#/academy') !== 0));
  v = await p.evaluate(bagrutEnd);
  t('...and the end of the Bagrut course leads to no Academy', v.n === 0, JSON.stringify(v));
  await p.close();
  // ...and as the page BOOTS with it, a save and a link pointing into the Academy
  const k1 = cat.first.ch + '.' + cat.first.se;
  const inAcad = Object.assign(JSON.parse(saved), { page: 'course', course: cat.ids[0], last: { bagrut: 'mechanics', academy: cat.ids[0] }, subject: 'mechanics', chapter: 'kinematics', section: 'distance-time', tab: 'theory' });
  const boot = async (name, o, visit) => {
    const q = await open(Object.assign({ url: variant(src, name, o) }, visit));
    const r = await q.evaluate(() => ({ on: _acadOn(), page: state.page, course: state.course, subj: state.subject, track: _track(), k: state.chapter + '.' + state.section, open: _isOpen(state.chapter, state.section),
      sw: document.querySelectorAll('#sidebar-nav .track-btn').length, tabs: document.querySelectorAll('#sidebar-nav .subject-tab').length, hash: location.hash, hdr: !!document.querySelector('#app .header'),
      btns: document.querySelectorAll('#main-content button.acad-l').length, body: (document.querySelector('#main-content .theory-card') || { textContent: '' }).textContent,
      savedPage: JSON.parse(localStorage.getItem('phys_game_state_v2') || '{}').page }));
    await q.close();
    return r;
  };
  v = await boot('off', { show: 'off', plant: [k1] }, { save: JSON.stringify(inAcad), hash: '#/academy/' + cat.ids[0] });
  t('booted \'off\', a lesson written, a save and a link in the Academy: the Bagrut course, and no switch', !v.on && v.page === '' && v.track === 'bagrut' && v.open && v.sw === 0 && v.tabs === 5 && v.hdr && v.hash.indexOf('#/academy') !== 0 && v.savedPage === '', JSON.stringify(v));
  v = await boot('off-lesson', { show: 'off', plant: [k1] }, { hash: '#/' + k1.replace('.', '/') + '/theory' });
  t('...and a link to the lesson itself opens no Academy lesson', !v.on && v.track === 'bagrut' && v.k !== k1 && v.open && v.hdr, JSON.stringify(v));
  v = await boot('ready-none', { show: 'ready' }, { save: JSON.stringify(inAcad) });
  t('booted \'ready\' with no lesson written: not shown, the save\'s Academy page is the Bagrut lesson', !v.on && v.page === '' && v.track === 'bagrut' && v.sw === 0 && v.open && v.hdr, JSON.stringify(v));
  v = await boot('ready-one', { show: 'ready', plant: [k1] }, { save: JSON.stringify(inAcad) });
  t('booted \'ready\' with a lesson written: shown, on the page the save names, the lesson a button', v.on && v.page === 'course' && v.course === cat.ids[0] && v.sw === 2 && v.btns === 1 && v.hash === '#/academy/' + cat.ids[0], JSON.stringify(v));
  v = await boot('ready-link', { show: 'ready', plant: [k1] }, { hash: '#/' + k1.replace('.', '/') + '/theory' });
  t('...and a link to that lesson opens it, a lesson of its course', v.on && v.page === '' && v.subj === cat.ids[0] && v.track === 'academy' && v.k === k1 && /written in the source/.test(v.body), JSON.stringify(v));
  v = await boot('preview-link', { show: 'preview', plant: [k1] }, { hash: '#/' + cat.second.ch + '/' + cat.second.se + '/theory' });
  t('a link to a lesson still to come opens no blank page: a real place', v.hdr && v.open && v.k !== cat.second.ch + '.' + cat.second.se && v.hash.indexOf(cat.second.se) < 0, JSON.stringify(v));

  // ── a phone ──────────────────────────────────────────────────────────────
  p = await open({ viewport: { width: 360, height: 740 }, phone: true });
  await p.evaluate(() => { ACADEMY_SHOW = 'preview'; _validPos(); render(); openDrawer(); }); await settle(p, 450);
  v = await p.evaluate(() => ({ sw: document.querySelectorAll('#drawer-nav .track-btn').length, h: Math.round((document.querySelector('#drawer-nav .track-btn') || { getBoundingClientRect() { return { height: 0 }; } }).getBoundingClientRect().height) }));
  t('the drawer carries the track switch, a finger wide', v.sw === 2 && v.h >= 40, JSON.stringify(v));
  await p.click('#drawer-nav .track-btn.t-acad'); await settle(p, 450);
  v = await p.evaluate(() => ({ open: document.getElementById('mobile-drawer').classList.contains('open'), nav: document.querySelectorAll('#drawer-nav .acad-nav').length, page: state.page }));
  t('the Academy chosen in the drawer: the drawer stays, on the courses', v.open && v.nav === cat.n && v.page === 'academy', JSON.stringify(v));
  await p.click('#drawer-nav .acad-nav'); await settle(p, 450);
  v = await p.evaluate(() => ({ open: document.getElementById('mobile-drawer').classList.contains('open'), page: state.page }));
  t('a course chosen there closes it, onto the outline', !v.open && v.page === 'course', JSON.stringify(v));
  const wide = async () => p.evaluate(() => { const w = document.documentElement.clientWidth, out = [];
    document.querySelectorAll('#main-content *').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.right > w + 1 || r.left < -1)) out.push(e.className || e.tagName); });
    return { doc: document.documentElement.scrollWidth - w, out: out.slice(0, 5) }; });
  for (const id of cat.ids) {
    await p.evaluate((id) => openCourse(id), id); await settle(p);
    v = await wide();
    t('on a 360 px phone nothing of the outline is wider than the screen: ' + id, v.doc <= 1 && !v.out.length, JSON.stringify(v));
  }
  await p.evaluate(() => openAcademy()); await settle(p);
  v = await wide();
  t('...nor of the home', v.doc <= 1 && !v.out.length, JSON.stringify(v));
  // both themes: the Academy's accent is readable on its surfaces
  for (const th of ['dark', 'light']) {
    v = await p.evaluate((th) => { applyTheme(th); render();
      const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number); const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }; return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]); };
      const chip = document.querySelector('#main-content .acad-chip'), card = document.querySelector('#main-content .acad-card');
      const fg = getComputedStyle(chip).color, probe = document.createElement('div'); probe.style.background = 'var(--panel)'; document.body.appendChild(probe);
      const bg = getComputedStyle(probe).backgroundColor; probe.remove();
      const a = lum(fg), b2 = lum(bg); return { th, ratio: (Math.max(a, b2) + 0.05) / (Math.min(a, b2) + 0.05), tag: getComputedStyle(card.querySelector('.ac-tag')).color }; }, th);
    t('the ' + th + ' theme: the Academy\'s accent reads on a panel (4.5:1)', v.ratio >= 4.5, JSON.stringify(v));
  }
  await p.close();

  // ── an edition: no Hebrew is left on any Academy page ────────────────────
  if (EDITION) {
    p = await open();
    await p.evaluate(() => { ACADEMY_SHOW = 'preview'; });
    await p.evaluate(PLANT);
    const heb = [];
    const scan = async (where) => { const tx = await p.evaluate(() => { const g = (s) => [...document.querySelectorAll(s)].map(e => e.innerText + ' ' + [...e.querySelectorAll('[title],[aria-label]')].map(x => (x.getAttribute('title') || '') + ' ' + (x.getAttribute('aria-label') || '')).join(' ')).join(' ');
      return g('#app') + ' ' + g('#formula-panel'); }); const m = HEB.exec(tx); if (m) heb.push(where + ': …' + tx.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, ' ')); };
    await p.evaluate(() => openAcademy()); await settle(p); await scan('home');
    for (const id of cat.ids) { await p.evaluate((id) => openCourse(id), id); await settle(p); await scan(id);
      // (a sheet that is written is read under its course; the note of the others, below)
      if (cat.sheets.indexOf(id) >= 0) { await p.evaluate(() => openFormulaPanel()); await settle(p); await scan(id + ', formula sheet'); await p.evaluate(() => closeFormulaPanel()); } }
    await p.evaluate((f) => openLesson(f.ch, f.a), fx); await settle(p); await scan('lesson A');
    await p.evaluate((f) => { markCompleted(f.ch, f.a, 'theory', 0); openLesson(f.ch, f.b); }, fx); await settle(p); await scan('lesson B');
    await p.evaluate(() => { finishTheory(); }); await settle(p, 300); await scan('lesson B, simulation');
    await p.evaluate(() => { finishSim(); }); await settle(p);
    await p.evaluate((f) => openLesson(f.ch2, f.c), fx); await settle(p); await p.evaluate(() => finishTheory()); await settle(p); await scan('lesson C, finished');
    await p.evaluate(() => openFormulaPanel()); await settle(p); await scan('formula sheet'); await p.evaluate(() => closeFormulaPanel());
    const dirOk = await p.evaluate(() => document.documentElement.dir === 'ltr');
    t('no Hebrew on any Academy page of the edition', !heb.length, heb.slice(0, 4).join(' | '));
    t('...and the page reads left to right', dirOk);
    await p.close();
  }

  { // the ground of a figure is kept on its canvas: the same picture as the drawn one, drawn once, and again after a change of size
    const p = await open({ phone: true, viewport: { width: 390, height: 844 } });
    const v = await p.evaluate(() => {
      const real = _simBgDraw; let n = 0; window._simBgDraw = function (x, W, H) { n++; return real(x, W, H); };
      const px = (c) => c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      const make = (W, H, k) => { const c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k); c.getContext('2d').setTransform(k, 0, 0, k, 0, 0); return c; };
      // whole pixels only: at 2.625 px to the unit the last column and row are half covered, and drawing them fills them frame by frame
      const off = (a, b) => { const u = px(a), w = px(b), W = a.width; let m = 0; for (let i = 0; i < u.length; i++) { const q = i >> 2; if (q % W < W - 1 && q < W * (a.height - 1)) m = Math.max(m, Math.abs(u[i] - w[i])); } return m; };
      const out = [];
      for (const [W, H, k] of [[364, 300, 2.625], [364, 300, 1], [320, 410, 3]]) {
        const a = make(W, H, k), b = make(W, H, k), x = a.getContext('2d'); n = 0;
        simBg(x, W, H); x.fillStyle = '#fff'; x.fillRect(10, 10, 50, 50); simBg(x, W, H); simBg(x, W, H); const kept = n; real(b.getContext('2d'), W, H);
        a.height = Math.round((H + 40) * k); x.setTransform(k, 0, 0, k, 0, 0); simBg(x, W, H + 40); out.push([kept, n, off(a, (() => { const c = make(W, H + 40, k); real(c.getContext('2d'), W, H + 40); return c; })())]);
        const c = make(W, H, k); simBg(c.getContext('2d'), W, H); out[out.length - 1].push(off(c, b));
      }
      const t = make(200, 100, 1), y = t.getContext('2d'); y.translate(5, 0); n = 0; simBg(y, 200, 100); simBg(y, 200, 100); const shifted = n;
      window._simBgDraw = real; return { out, shifted };
    });
    t('a figure\'s ground is drawn once and kept, and is the drawn one to the last value, in three sizes', v.out.every(o => o[0] === 1 && o[3] === 0), JSON.stringify(v));
    t('...a new size draws it anew, and a shifted context is never given the kept one', v.out.every(o => o[1] === 2 && o[2] === 0) && v.shifted === 2, JSON.stringify(v));
    await p.close();
  }

  { // the formula sheet of a real course, on a phone: every written chapter of it
    const p = await open({ phone: true, viewport: { width: 390, height: 844 } });
    const v = await p.evaluate(async () => {
      const wait = (ms) => new Promise(r => setTimeout(r, ms)), out = { bad: [], n: 0 }, el = () => document.getElementById('formula-panel');
      const top = () => { const y = el().querySelector('.formula-panel-hdr').getBoundingClientRect().bottom, h = [...el().querySelectorAll('.formula-chapter')].find(e => e.getBoundingClientRect().top >= y - 2); return h ? h.textContent : ''; };
      const at = async () => { openFormulaPanel(); await wait(60); const r = [top(), Math.round(el().scrollTop)]; return r; };
      for (const id of Object.keys(ACAD_FORMULAS)) for (const c of _subj(id).chapters) {
        const s = c.sections.filter(s => _isOpen(c.id, s.id)); if (!s.length) continue;
        openLesson(c.id, s[0].id); const a = await at(); out.n++; if (a[0] !== c.title) out.bad.push(c.title + ' / ' + a[0]);
        if (out.n !== 2) { closeFormulaPanel(); continue; }
        el().scrollTop = a[1] + 333; closeFormulaPanel(); openLesson(c.id, s[1].id); out.kept = (await at())[1] - a[1]; closeFormulaPanel();   // the next lesson of the same chapter
      }
      switchTrack('bagrut'); out.bagrut = (await at())[1]; closeFormulaPanel();
      return out;
    });
    t('the formula sheet opens at the chapter of the lesson, in every written chapter', v.n > 0 && !v.bad.length, v.n + ' chapters; ' + v.bad.slice(0, 3).join(' · '));
    t('...a place scrolled to is found again in the same chapter, and another subject opens at its top', Math.abs(v.kept - 333) < 3 && v.bagrut === 0, JSON.stringify(v));
    await p.close();
  }
  await b.close();
  t('no page error anywhere', !errs.length, [...new Set(errs)].slice(0, 5).join(' | '));
  console.log(`check_academy (${path.basename(FILE)}, ${cat.lang}, ${cat.n} courses, ${cat.lessons} lessons, ${cat.open} open): ${checks - fail}/${checks} passed`);
  process.exit(fail ? 1 : 0);
})();
