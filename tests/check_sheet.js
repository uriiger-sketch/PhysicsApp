// The formula sheet: each subject's own formulas, and after them what all the
// subjects share -- the constants, the powers of ten, the units, the
// conversions.
//
//   node tests/check_sheet.js
//   APP_FILE=physics_game_en.html node tests/check_sheet.js
//
// In every subject the sheet opens on that subject's chapters and ends with
// the same four shared sections; the button at its head brings them into
// view; the constants are the values the lessons work with; every row fits a
// 360 px phone without scrolling sideways or cutting a formula; and the
// conditions that a formula needs are written beside it. A course of the
// Academy that has a sheet (ACAD_FORMULAS) is held to the same: its own
// chapters and rows and no other subject's, then the shared sections. The card of
// a finished chapter shows the first of the same formulas, and is measured here.
// The symbols that stand beside a formula in the lessons are held to be whole on a
// phone of 320 px (they were squeezed by their own explanation).
const { chromium } = require('playwright');
const path = require('path');
const { L, LANG } = require('./_lang.js');
const F = 'file://' + (process.env.APP_FILE ? path.resolve(process.env.APP_FILE) : path.resolve(__dirname, '..', 'physics_game_v28.html'));

let fail = 0, checks = 0;
const t = (name, ok, info) => { checks++; if (!ok) { fail++; console.log(`   FAIL ${name}${info ? ': ' + info : ''}`); } };

(async () => {
  const b = await chromium.launch({ executablePath: require('./_browser'), args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
  await ctx.route(/^(https?|wss?):/, r => r.abort());
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(F + '#/kinematics/distance-time/theory');
  await p.waitForFunction(() => typeof window.openFormulaPanel === 'function' && document.querySelector('#sidebar-nav'), null, { timeout: 20000 });
  await p.evaluate(() => { if (document.getElementById('onboard-overlay')) closeOnboarding(); });
  await p.waitForTimeout(300);

  const SHARED = [L('קבועים פיזיקליים'), L('קידומות — חזקות של 10'), L('יחידות'), L('המרות')];
  const sheets = (list) => p.evaluate((list) => {
    const out = {};
    for (const s of list) {
      state.subject = s; openFormulaPanel();
      const pn = document.getElementById('formula-panel'), rows = [...pn.querySelectorAll('.formula-row')];
      const ref = document.getElementById('fp-ref');
      out[s] = { chapters: [...pn.querySelectorAll('.formula-chapter')].map(x => x.textContent), rows: rows.length,
        own: rows.filter(r => r.compareDocumentPosition(ref) & Node.DOCUMENT_POSITION_FOLLOWING).length,
        sideways: pn.scrollWidth - pn.clientWidth, page: document.documentElement.scrollWidth - innerWidth,
        cut: rows.filter(r => { const m = r.querySelector('.formula-math'); return m.scrollWidth > m.clientWidth + 1; }).map(r => r.textContent.slice(0, 30)),
        out: rows.filter(r => { const q = r.getBoundingClientRect(), w = pn.getBoundingClientRect(); return q.left < w.left - 1 || q.right > w.right + 1; }).length,
        empty: rows.filter(r => !r.querySelector('.formula-math').textContent.trim() || !r.querySelector('.formula-desc').textContent.trim()).length,
        raw: rows.filter(r => /_[A-Za-z0-9]/.test(r.textContent)).map(r => r.textContent.slice(0, 30)),
        tex: rows.filter(r => /\\[A-Za-z]/.test(r.textContent)).map(r => r.textContent.slice(0, 30)) };
      closeFormulaPanel();
    }
    return out; }, list);
  const per = await sheets(['mechanics', 'optics', 'electro', 'circuits', 'magnetism']);
  const subj = Object.keys(per);
  t('every subject\'s sheet ends with the four shared sections', subj.every(s => per[s].chapters.slice(-4).join('|') === SHARED.join('|')), JSON.stringify(per.optics.chapters.slice(-4)));
  t('and opens on its own chapters', subj.every(s => per[s].chapters.length >= 7 && per[s].own >= 15) && new Set(subj.map(s => per[s].chapters[0])).size === 5, JSON.stringify(subj.map(s => [per[s].chapters.length, per[s].own])));
  t('the shared part is the same 36 rows everywhere', new Set(subj.map(s => per[s].rows - per[s].own)).size === 1 && per.mechanics.rows - per.mechanics.own === 36, JSON.stringify(subj.map(s => per[s].rows - per[s].own)));
  t('on a 360 px phone nothing scrolls sideways and no formula is cut', subj.every(s => per[s].sideways <= 0 && per[s].page <= 0 && per[s].cut.length === 0 && per[s].out === 0), JSON.stringify(subj.map(s => [per[s].sideways, per[s].cut])));
  t('no row is empty, and no subscript is left as an underscore', subj.every(s => per[s].empty === 0 && per[s].raw.length === 0), JSON.stringify(subj.map(s => per[s].raw)));

  // the Academy's courses that have a sheet: the course's own, and the same shared part
  const want = await p.evaluate(() => { const o = {}; ACADEMY.forEach(a => { if (Object.prototype.hasOwnProperty.call(ACAD_FORMULAS, a.id)) o[a.id] = { ch: ACAD_FORMULAS[a.id].map(c => c.ch.replace(/<[^>]+>/g, '')), rows: ACAD_FORMULAS[a.id].reduce((n, c) => n + c.rows.length, 0) }; }); return o; });
  const courses = Object.keys(want), acad = await sheets(courses);
  if (courses.length) {
    t(`an Academy course's sheet is its own chapters and rows, then the four shared sections (${courses.join(', ')})`,
      courses.every(s => want[s].rows > 0 && acad[s].own === want[s].rows && acad[s].rows - acad[s].own === per.mechanics.rows - per.mechanics.own && acad[s].chapters.join('|') === want[s].ch.concat(SHARED).join('|')), JSON.stringify(courses.map(s => [acad[s].chapters, acad[s].own, want[s].rows])));
    t('there too nothing scrolls sideways on a 360 px phone and no formula is cut', courses.every(s => acad[s].sideways <= 0 && acad[s].page <= 0 && acad[s].cut.length === 0 && acad[s].out === 0), JSON.stringify(courses.map(s => [acad[s].sideways, acad[s].cut])));
    // (the sheet sets plain text; a row written as LaTeX would be printed as its source)
    t('and no row is empty, no subscript left as an underscore, no LaTeX printed as its source', courses.every(s => acad[s].empty === 0 && acad[s].raw.length === 0 && acad[s].tex.length === 0), JSON.stringify(courses.map(s => acad[s].raw.concat(acad[s].tex))));
  }

  // A sign that opens a run of symbols or digits -- "−ω²Ã", "±1" -- stands on the left of its run. A
  // description is a line of Hebrew, right to left, and the sheet writes it as it is: a minus between a
  // Hebrew word and a symbol is a neutral there, and the line sets it on the far side of the symbol ("תאוצה
  // −ω²Ã" was drawn with the minus after the Ã) unless the expression is isolated (<bdi dir="ltr">). No
  // width shows that, so it is measured where it is drawn: each character's own box (a Range), as
  // tests/check_bidi.js measures. A sign opens a run when a letter (Latin, Greek) or a digit follows it
  // at once and nothing, a blank, an opening bracket, a mark of punctuation or a relation stands before
  // it: the minus of "r₂ − r₁" and the hyphen of a Hebrew prefix ("ב-45°") are not such signs.
  const signs = (list) => p.evaluate((list) => {
    const RUN = /[0-9A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u024F\u0370-\u03FF\u1E00-\u1EFF]/, SIGN = /[\u2212+\u00B1\u2213\-]/;
    const OPEN = /[\s\u00A0(\[{,;:=\u2248\u2260<>\u2264\u2265~\u221D\u2192\u05BE\u2013\u2014|\/\u00B7\u00D7]/;
    const scan = (root) => { const bad = [], rg = document.createRange(); let n = 0;
      root.querySelectorAll('.formula-desc').forEach(d => { const ch = [], tw = document.createTreeWalker(d, NodeFilter.SHOW_TEXT); let x;
        while ((x = tw.nextNode())) for (let i = 0; i < x.length; i++) ch.push([x, i, x.nodeValue[i]]);
        const box = (c) => { rg.setStart(c[0], c[1]); rg.setEnd(c[0], c[1] + 1); return rg.getBoundingClientRect(); };
        ch.forEach((c, k) => { if (!SIGN.test(c[2]) || !ch[k + 1] || !RUN.test(ch[k + 1][2]) || (k && !OPEN.test(ch[k - 1][2]))) return;
          const A = box(c), B = box(ch[k + 1]); if (!A.width || !B.width) return; n++;
          const where = Math.abs((A.top + A.bottom) - (B.top + B.bottom)) > A.height ? 'on another row than' : A.left < B.left ? '' : 'on the right of';
          if (where) bad.push(d.parentElement.querySelector('.formula-math').textContent.trim() + ': "' + c[2] + '" ' + where + ' "' + ch.slice(k + 1, k + 7).map(q => q[2]).join('') + '" in "' + d.textContent.trim().slice(0, 50) + '"'); }); });
      return { n, bad }; };
    const out = { n: 0, bad: [] };
    for (const s of list) { state.subject = s; openFormulaPanel(); const r = scan(document.getElementById('formula-panel'));
      out.n += r.n; r.bad.forEach(x => out.bad.push(s + ' · ' + x)); closeFormulaPanel(); }
    // the measurement itself, on a row made for it: a Hebrew word, then "−ω²A" as it is and isolated
    state.subject = list[0]; openFormulaPanel(); const pn = document.getElementById('formula-panel'), host = document.createElement('div');
    const row = (html) => { host.innerHTML = '<div class="formula-row"><div class="formula-math">x</div><div class="formula-desc" dir="rtl">' + html + '</div></div>'; return scan(host); };
    pn.appendChild(host); out.raw = row('\u05D0\u05D1\u05D2 \u2212\u03C9\u00B2A'); out.iso = row('\u05D0\u05D1\u05D2 <bdi dir="ltr">\u2212\u03C9\u00B2A</bdi>'); host.remove(); closeFormulaPanel();
    return out; }, list);
  const sg = await signs(subj.concat(courses));
  t(`in every description a sign that opens a run of symbols or digits stands on its left (−ω²Ã, ±1; ${sg.n} such signs measured)`, sg.bad.length === 0, sg.bad.slice(0, 6).join(' | '));
  t('...and the measurement sees a sign set on the far side of its run, and none where the run is isolated', sg.raw.n === 1 && sg.raw.bad.length === 1 && sg.iso.n === 1 && sg.iso.bad.length === 0, JSON.stringify([sg.raw, sg.iso]));

  // The card of a finished chapter prints the first four formulas of its chapter, in a line of Hebrew. Each
  // must read left to right there too ("R = R₁ + R₂" was drawn "R₂ + R₁R ="): the letters of a formula are
  // measured one by one, on every chapter that has a card and formulas, through the page's own function.
  const card = await p.evaluate((list) => {
    const was = [isCompleted, _isOpen, state.subject], main = document.getElementById('main-content'), out = { cards: 0, n: 0, bad: [], seen: 0 };
    isCompleted = () => true; _isOpen = () => true;
    const measure = (host) => [...host.querySelectorAll('.summary-formula-row b')].filter(b => {
      const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), rg = document.createRange(), at = []; let x;
      while ((x = w.nextNode())) for (let i = 0; i < x.length; i++) { if (/[\s\u2066-\u2069\u0590-\u05FF]/.test(x.data[i])) continue;
        rg.setStart(x, i); rg.setEnd(x, i + 1); const r = rg.getBoundingClientRect(); if (r.width) at.push([r.left, r.top]); }
      return at.some((q, i) => i && q[0] < at[i - 1][0] - 1 && Math.abs(q[1] - at[i - 1][1]) < 14); }).map(b => b.textContent);
    try { for (const s of list) { state.subject = s;
      for (const c of getChapters()) { const h = document.createElement('div'); h.innerHTML = buildChapterSummaryHTML(c.id); const k = h.querySelectorAll('.summary-formula-row').length;
        if (!k) continue; main.prepend(h); fixInlineMath(h); out.cards++; out.n += k; measure(h).forEach(f => out.bad.push(c.id + ': ' + f)); h.remove();
        // the measurement itself: the same card with its islands taken away
        h.innerHTML = buildChapterSummaryHTML(c.id); h.querySelectorAll('.summary-formula-row bdi').forEach(e => e.replaceWith(...e.childNodes)); main.prepend(h); fixInlineMath(h); out.seen += measure(h).length; h.remove(); } }
    } finally { isCompleted = was[0]; _isOpen = was[1]; state.subject = was[2]; }
    return out; }, subj.concat(courses));
  t(`the card of a finished chapter prints its formulas left to right (${card.cards} cards, ${card.n} formulas)`, card.cards >= 25 && card.bad.length === 0, card.bad.slice(0, 6).join(' | '));
  // the card takes the rows marked k:1; a fifth mark would vanish without a word
  const marks = await p.evaluate((list) => list.flatMap(s => { state.subject = s; return _formulaSheet().map(c => [c.ch.split(':')[0], c.rows.filter(r => r.k).length]).filter(x => x[1] && x[1] !== 4).map(x => s + ' · ' + x.join(': ')); }), subj.concat(courses));
  t('a chapter marks four formulas for that card, or none', marks.length === 0, marks.join(' | '));
  if (LANG === 'he') t('...and the measurement sees them scrambled without their islands', card.seen >= 20, String(card.seen));

  // the values the lessons work with
  await p.evaluate(() => { state.subject = 'electro'; openFormulaPanel(); });
  await p.waitForTimeout(300);
  const ref = await p.evaluate(() => { const pn = document.getElementById('formula-panel'), anchor = document.getElementById('fp-ref');
    const rows = [...pn.querySelectorAll('.formula-row')].filter(r => anchor.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING);
    return rows.map(r => r.querySelector('.formula-math').textContent.replace(/\s+/g, ' ').trim() + ' | ' + r.querySelector('.formula-desc').textContent.trim()); });
  const has = (f) => ref.some(r => r.startsWith(f + ' | '));
  t('the constants', ['g = 9.8 m/s²', 'G = 6.67×10⁻¹¹ N·m²/kg²', 'ME = 5.97×10²⁴ kg', 'RE = 6.37×10⁶ m', 'c = 3.00×10⁸ m/s', 'e = 1.6×10⁻¹⁹ C', 'k = 9×10⁹ N·m²/C²', 'ε0 = 8.85×10⁻¹² F/m', 'μ0 = 4π×10⁻⁷ T·m/A', 'h = 6.63×10⁻³⁴ J·s', 'hc = 1240 eV·nm', 'me = 9.11×10⁻³¹ kg', 'mp = 1.67×10⁻²⁷ kg'].every(has), ref.slice(0, 13).join(' ; '));
  t('the powers of ten, each on a unit the course uses', ['1 GHz = 10⁹ Hz', '1 MΩ = 10⁶ Ω', '1 km = 10³ m', '1 cm = 10⁻² m', '1 mA = 10⁻³ A', '1 μC = 10⁻⁶ C', '1 nm = 10⁻⁹ m', '1 pF = 10⁻¹² F'].every(has), ref.slice(13, 21).join(' ; '));
  t('the units and the conversions', ['1 N = 1 kg·m/s²', '1 J = 1 N·m', '1 W = 1 J/s', '1 V = 1 J/C', '1 Ω = 1 V/A', '1 F = 1 C/V', '1 T = 1 N/(A·m)', '1 Wb = 1 T·m²', '1 N/C = 1 V/m', '1 m/s = 3.6 km/h', '1 kWh = 3.6×10⁶ J', '1 eV = 1.6×10⁻¹⁹ J', '180° = π rad'].every(has), ref.slice(21).join(' ; '));
  // consistent with one another: k = 1/4πε0, kWh, eV
  const k = 1 / (4 * Math.PI * 8.85e-12);
  t('k, ε0, the kWh and the eV agree with one another', Math.abs(k - 9e9) / 9e9 < 0.002 && 1000 * 3600 === 3.6e6 && Math.abs(1e3 / 3600 * 3.6 - 1) < 1e-12);

  // the button at the head of the sheet
  const jump = await p.evaluate(() => { const pn = document.getElementById('formula-panel'), bt = pn.querySelector('.fp-jump'); pn.scrollTop = 0;
    const r = bt.getBoundingClientRect(), before = pn.scrollTop; bt.click();
    const h = [...pn.querySelectorAll('.formula-chapter')].slice(-4)[0].getBoundingClientRect(), w = pn.getBoundingClientRect();
    return { text: bt.textContent, h: r.height, before, after: pn.scrollTop, headTop: h.top - w.top, headVisible: h.top >= w.top && h.bottom <= w.bottom, focus: document.activeElement.id }; });
  t('the button at its head names the shared part and is a finger\'s target', jump.text === L('קבועים, קידומות ויחידות ↓') && jump.h >= 44, JSON.stringify(jump));
  t('and brings it into view, clear of the sheet\'s title', jump.after > jump.before + 200 && jump.headVisible && jump.headTop >= 40 && jump.focus === 'fp-ref', JSON.stringify(jump));
  await p.keyboard.press('Escape');
  const closed = await p.evaluate(() => ({ open: document.getElementById('formula-panel').classList.contains('open'), lock: document.body.style.overflow }));
  t('Escape closes the sheet', !closed.open && closed.lock === '', JSON.stringify(closed));

  // a formula that holds only in a particular case says so
  const cond = await p.evaluate(() => { const find = (s, f) => { const r = FORMULA_BY_SUBJECT[s].flatMap(c => c.rows).find(x => x.f.replace(/<[^>]+>/g, '') === f); return r ? r.d : null; };
    return { work: find('mechanics', 'W = F·Δx·cosθ'), fric: find('mechanics', 'ΔEk + ΔEp = Wf'), slit: find('optics', 'a·sinθ = mλ'), crit: find('optics', 'sinθc = n2/n1'), film: find('optics', '2nt = (m+½)λ'),
      sol: FORMULA_BY_SUBJECT.magnetism.flatMap(c => c.rows).some(x => /n = N\/L/.test(x.f)), defl: find('electro', 'y = qVL²/(2mdv0²)') }; });
  t('work is of a constant force; friction\'s work is negative', cond.work === L('עבודה של כוח קבוע (θ: הזווית בין F ל־Δx)') && cond.fric === L('עם חיכוך (W_f היא עבודת החיכוך — שלילית)'), JSON.stringify([cond.work, cond.fric]));
  t('single-slit minima exclude m = 0; the critical angle needs n₁ > n₂', /0/.test(cond.slit || '') && /±1/.test(cond.slit || '') && /n₁ > n₂/.test(cond.crit || ''), JSON.stringify([cond.slit, cond.crit]));
  t('the thin film, the solenoid and the deflection name their symbols', /λ/.test(cond.film || '') && cond.sol && /V:/.test(cond.defl || '') && /L:/.test(cond.defl || ''), JSON.stringify([cond.film, cond.sol, cond.defl]));
  await p.setViewportSize({ width: 320, height: 568 }); await p.waitForTimeout(300);
  const sym = await p.evaluate(() => { const cut = [], wide = []; let n = 0;
    for (const s of SUBJECTS) for (const { c, s: x } of _lessons(s)) {
      if (!CONTENT[c + '.' + x] || !CONTENT[c + '.' + x].theory) continue;
      state.subject = s.id; state.chapter = c; state.section = x; state.tab = 'theory'; render();
      document.querySelectorAll('#main-content .param-wrap').forEach(q => { const m = q.querySelector('.math-ltr'); if (!m) return; n++;
        if (m.scrollWidth > m.clientWidth + 3) cut.push(x + ' ' + m.textContent.slice(0, 12) + ' ' + m.clientWidth + '/' + m.scrollWidth); if (q.scrollWidth > q.clientWidth + 1) wide.push(x + ' ' + m.textContent.slice(0, 12)); }); }
    return { n, cut, wide }; });
  t(`at 320 px every symbol beside a formula is whole (${sym.n} symbols)`, sym.n > 600 && !sym.cut.length && !sym.wide.length, JSON.stringify([sym.n, sym.cut.slice(0, 6), sym.wide.slice(0, 6)]));
  t('no page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await ctx.close();
  await b.close();
  console.log(`check_sheet: ${checks - fail}/${checks} passed (${subj.map(s => per[s].own).join(' + ')} formulas + ${per.mechanics.rows - per.mechanics.own} shared rows${courses.length ? '; the Academy: ' + courses.map(s => acad[s].own).join(' + ') + ' formulas' : ''}; ${LANG})`);
  process.exit(fail ? 1 : 0);
})();
