// A translated build shows no Hebrew anywhere: page text, tooltips and
// screen-reader labels, and every string drawn on every canvas -- in every
// section, every tab, every quiz question, and the panels around them.
// Also: no translation placeholder (⟦n⟧) leaked, no page error.
// The sections of the five subjects and the Academy's written lessons
// (tests/_academy.js; a lesson there has the stages it was given), and for
// each course with one, its formula sheet and its list in the drawer.
//
//   node tests/check_i18n.js [lang]          (default en; reads i18n/<lang>/config.json)
//   APP_FILE=path/to/build.html node tests/check_i18n.js en
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const academy = require('./_academy.js');
const lang = process.argv[2] || 'en';
const conf = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', 'i18n', lang, 'config.json'), 'utf8'));
const FILE = process.env.APP_FILE ? path.resolve(process.env.APP_FILE) : path.resolve(__dirname, '..', conf.file);
const F = 'file://' + FILE;

const HOOK = `(() => {
  window.__cv = [];
  for (const P of [CanvasRenderingContext2D.prototype]) for (const m of ['fillText', 'strokeText']) {
    const o = P[m]; P[m] = function (t, ...a) { try { window.__cv.push(String(t)); } catch (e) {} return o.call(this, t, ...a); };
  }
})();`;

(async () => {
  const b = await chromium.launch({ executablePath: require('./_browser'), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(HOOK);
  await academy(p);
  await p.route(/^https?:/, r => r.abort());
  await p.goto(F); await p.waitForTimeout(1200);

  const SCAN = () => {
    const HEB = /[֐-׿]/, out = [];
    const ok = (el) => el && el.closest && el.closest('[lang="he"]');     // the language menu names Hebrew in Hebrew
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) {
      const t = n.textContent; if (!t || !t.trim()) continue;
      const el = n.parentElement; if (!el || el.closest('script,style') || ok(el)) continue;
      if (HEB.test(t)) out.push('text: ' + t.trim().slice(0, 70));
      if (/⟦\d+⟧/.test(t)) out.push('placeholder: ' + t.trim().slice(0, 70));
    }
    document.querySelectorAll('[title],[aria-label],[placeholder],[alt]').forEach(el => {
      if (ok(el)) return;
      for (const a of ['title', 'aria-label', 'placeholder', 'alt']) { const v = el.getAttribute(a); if (v && HEB.test(v)) out.push(a + ': ' + v.slice(0, 70)); }
    });
    (window.__cv || []).forEach(t => { if (HEB.test(t)) out.push('canvas: ' + t.slice(0, 70)); if (/⟦\d+⟧/.test(t)) out.push('canvas placeholder: ' + t.slice(0, 70)); });
    window.__cv = [];
    if (document.title && HEB.test(document.title)) out.push('document.title: ' + document.title);
    return out;
  };

  const meta = await p.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, app: typeof APP_LANG === 'string' ? APP_LANG : null }));
  const found = {}; const note = (where, list) => list.forEach(x => { (found[x] = found[x] || []).push(where); });
  // text the stylesheet generates (content:'…') is on screen too
  const html = fs.readFileSync(FILE, 'utf8');
  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g))
    for (const c of m[1].replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/content:\s*(['"])([^'"]*)\1/g))
      if (/[\u0590-\u05FF]/.test(c[2])) note('stylesheet', ['css content: ' + c[2]]);
  await p.evaluate(() => { if (window.closeOnboarding) closeOnboarding(); });

  const subjects = await p.evaluate(() => [['mechanics', MECH_CHAPTERS], ['optics', OPTICS_CHAPTERS], ['electro', ELECTRO_CHAPTERS], ['circuits', DC_CHAPTERS], ['magnetism', MAG_CHAPTERS]]
    .concat(__acadCourses().map(a => [a[0], a[1], true]))
    .map(q => ({ s: q[0], acad: !!q[2], ch: q[1].map(c => ({ id: c.id, se: c.sections.map(x => x.id) })) })));
  let views = 0;
  for (const S of subjects) for (const ch of S.ch) for (const se of ch.se) {
    const r = await p.evaluate(async ([s, c, x, SCANsrc]) => {
      const SCAN = eval('(' + SCANsrc + ')'), out = []; let v = 0;
      const wait = (ms) => new Promise(r2 => setTimeout(r2, ms));
      state.subject = s; state.chapter = c; state.section = x;
      for (const tab of ['theory', 'sim']) {
        if (_stages(CONTENT[c + '.' + x]).indexOf(tab) < 0) continue;   // (a lesson of the Academy may have no simulation)
        state.tab = tab; render(); await wait(tab === 'sim' ? 900 : 700); v++;
        document.querySelectorAll('#app details').forEach(d => { d.open = true; });
        await wait(60);
        SCAN().forEach(t => out.push([tab, t]));
      }
      const C = CONTENT[c + '.' + x];
      if (C && C.quiz) for (let qi = 0; qi < C.quiz.length; qi++) {
        state.quizState[c + '.' + x] = { cur: qi, ans: [], done: false, v: 2 };
        state.tab = 'quiz'; render(); await wait(40); v++;
        SCAN().forEach(t => out.push(['quiz #' + qi, t]));
        // the answered state: explanation and feedback
        if (window.answerQuiz) { answerQuiz(0); await wait(40); SCAN().forEach(t => out.push(['quiz #' + qi + ' answered', t])); }
      }
      if (C && C.problem) {
        state.problemState[c + '.' + x] = undefined; state.tab = 'problem'; render(); await wait(80); v++;
        SCAN().forEach(t => out.push(['problem', t]));
        // every hint level and the feedback of a wrong answer
        const steps = (C.problem.steps || []).length;
        for (let si = 0; si < steps; si++) {
          if (window.showHint) { showHint(si); showHint(si); }
          if (window.upInp && window.chkStep) { upInp(si, '123456'); chkStep(si); chkStep(si); chkStep(si); }
        }
        await wait(60); SCAN().forEach(t => out.push(['problem (hints, feedback)', t]));
      }
      return { out, v };
    }, [S.s, ch.id, se, SCAN.toString()]);
    views += r.v;
    r.out.forEach(([tab, t]) => note(`${ch.id}.${se}/${tab}`, [t]));
  }
  // the panels and dialogs around the content: in the Bagrut course's last
  // subject, where its walk ends; then the sheet and the drawer of each Academy
  // course that was walked
  const place = (s, c, x) => p.evaluate(([s, c, x]) => { state.subject = s; state.chapter = c; state.section = x; state.tab = 'theory'; render(); }, [s, c, x]);
  const acad = subjects.filter(q => q.acad);
  if (acad.length) { const M = subjects.filter(q => !q.acad).pop(), c = M.ch[M.ch.length - 1]; await place(M.s, c.id, c.se[c.se.length - 1]); }
  const PANELS = ['openFormulaPanel()', 'openChangelog()', 'openDrawer()', 'showOnboarding()', "openLangMenu(document.getElementById('lang-btn'))"];
  for (const [act, S] of PANELS.map(a => [a, null]).concat(...acad.map(S => PANELS.filter((a, i) => i === 0 || i === 2).map(a => [a, S])))) {
    if (S) { await place(S.s, S.ch[0].id, S.ch[0].se[0]); views++; }
    const r = await p.evaluate(async ([a, SCANsrc]) => {
      const SCAN = eval('(' + SCANsrc + ')');
      try { closeDrawer(); closeFormulaPanel(); closeChangelog(); closeLangMenu && closeLangMenu(); } catch (e) {}
      try { eval(a); } catch (e) { return ['(could not run ' + a + ': ' + e.message + ')']; }
      await new Promise(r2 => setTimeout(r2, 300));
      const o = SCAN();
      try { closeDrawer(); closeFormulaPanel(); closeChangelog(); closeLangMenu && closeLangMenu(); if (window.closeOnboarding) closeOnboarding(); } catch (e) {}
      return o;
    }, [act, SCAN.toString()]);
    note('panel ' + act + (S ? ' (' + S.s + ')' : ''), r);
  }
  // the enrichment labs: the list, then every lab -- the text and labels of
  // its own shadow root (which the scan above does not enter) and every
  // string it draws
  const labIds = await p.evaluate(() => (typeof _xlabList === 'function' ? _xlabList().map(L => L.id) : []));
  const SHADOW = () => {
    const HEB = /[֐-׿]/, out = [], host = document.getElementById('xlab-host'), root = host && host.shadowRoot;
    if (!root) return out;
    root.querySelectorAll('details').forEach(d => { d.open = true; });
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) {
      const t = n.textContent; if (!t || !t.trim()) continue;
      const el = n.parentElement; if (!el || el.closest('script,style')) continue;
      if (HEB.test(t)) out.push('text: ' + t.trim().slice(0, 70));
      if (/⟦\d+⟧/.test(t)) out.push('placeholder: ' + t.trim().slice(0, 70));
    }
    root.querySelectorAll('[title],[aria-label],[placeholder],[alt]').forEach(el => {
      for (const a of ['title', 'aria-label', 'placeholder', 'alt']) { const v = el.getAttribute(a); if (v && HEB.test(v)) out.push(a + ': ' + v.slice(0, 70)); }
    });
    return out;
  };
  for (const id of [null].concat(labIds)) {
    await p.evaluate(i => { window.__cv = []; if (i) openLab(i); else openLabs(); }, id);
    await p.waitForTimeout(id ? 1500 : 300);
    await p.evaluate(() => { document.querySelectorAll('#xlab-overlay details').forEach(d => { d.open = true; }); });
    note('labs ' + (id || '(the list)'), (await p.evaluate(SHADOW)).concat(await p.evaluate(SCAN)));
    views++;
    await p.evaluate(() => closeLabs()); await p.waitForTimeout(400);
  }
  await b.close();

  const keys = Object.keys(found);
  console.log(`   ${path.basename(FILE)}: <html lang="${meta.lang}" dir="${meta.dir}">, APP_LANG=${meta.app}; ${views} views scanned`);
  keys.slice(0, 60).forEach(k => console.log('   HEBREW ' + JSON.stringify(k) + '  @' + found[k][0] + (found[k].length > 1 ? ` (+${found[k].length - 1})` : '')));
  console.log(`   page errors: ${errs.length ? [...new Set(errs)].slice(0, 5).join(' | ') : 'NONE'}`);
  const ok = !keys.length && !errs.length && meta.lang === conf.lang && meta.dir === conf.dir && meta.app === conf.lang;
  console.log(ok ? `\n✅ ${conf.name.toUpperCase()}: NO HEBREW LEFT ANYWHERE, NO PLACEHOLDER LEAKED` : `\n❌ ${keys.length} UNTRANSLATED TEXTS` + (meta.app !== conf.lang ? ' (and APP_LANG is wrong)' : ''));
  process.exit(ok ? 0 : 1);
})();
