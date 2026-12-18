// Mathematics inside Hebrew text must read left to right. This does not guess:
// for every formula-looking run it measures where the FIRST and LAST character
// actually land on screen, and reports the run as broken when the first sits to
// the right of the last (i.e. the run was reordered as if it were Hebrew).
//
// A relation whose two sides are in different text nodes is no such run:
// "<b>v</b> = 10 m/s", a symbol of M() and then "= 3 m" as text, or
// "T ~ √(L/g)" where the page's own pass (fixInlineMath) isolates "√(L/g)" and
// leaves "T ~" in the Hebrew. A right-to-left line lays its two sides out in
// reverse ("10 m/s = v"). So every relation sign (= ≈ ~ ≠ < > ≤ ≥ ∝) in a
// right-to-left block is measured across the nodes too: the nearest character
// on its left in the source and the nearest on its right, in one line of that
// block, must keep that order on screen. Before the walk, a probe of its own:
// two such relations planted in a right-to-left line must be found reversed,
// and a relation the page's pass sets as one run, intact.
//
// A run that opens with a prefix operator -- "פי √6", "∑F", "גדל ×2" -- may be
// one atom, which no pattern above calls a formula; left in the Hebrew, the
// operator is set on the far side of its operand ("6√"). The walk flags every
// √, ∑ or × before its operand that a Hebrew line holds outside an .ltr-run
// (the page's pass isolates each). And before the walk, the pass itself: such
// runs from the Bagrut course, a sign right after a maqaf ("ב־−1", once shown
// as "1−"), the same marks in a canvas label, measured where they land.
//
// Every tab of every section of the five subjects, and every stage of every
// written lesson of the Academy (tests/_academy.js).
//
//   node tests/check_bidi.js                 (everything)
//   node tests/check_bidi.js <name> …        (only these: a subject -- mechanics,
//                                             optics, electro, circuits,
//                                             magnetism --, academy, a course's
//                                             id, or a chapter's id)
const { chromium } = require('playwright');
const path = require('path');
const K = require('./_katex');   // KATEX=local: with KaTeX loaded
const academy = require('./_academy.js');
const F = 'file://' + (process.env.APP_FILE ? path.resolve(process.env.APP_FILE) : path.resolve(__dirname, '..', 'physics_game_v28.html'));   // APP_FILE: test a language build

let fail = 0;
const t = (name, got, want) => {
  const ok = String(got) === String(want);
  if (!ok) fail++;
  console.log(`   ${ok ? 'PASS' : 'FAIL'} ${name}: got ${got} want ${want}`);
};

// (a function of the element it scans, as source: it is compiled in the page)
const SCAN = `((host) => {
  const HEB = /[\\u0590-\\u05FF]/;
  // a formula: contains a relation or operator, and no Hebrew of its own
  const MATH = /[A-Za-z0-9₀-₉⁰-⁹\\u0370-\\u03FF()\\[\\]{}.,^_|√°%]+(?:\\s*[=≈≠<>≤≥+\\-−×·*/^⇒→∝]\\s*[A-Za-z0-9₀-₉⁰-⁹\\u0370-\\u03FF()\\[\\]{}.,^_|√°%]+)+/g;
  const out = [];
  if (!host) return out;
  const FILTER = {
    acceptNode(n) {
      if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      let e = n.parentElement;
      while (e && e !== host) {
        const tag = e.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'INPUT') return NodeFilter.FILTER_REJECT;
        if (e.classList.contains('katex') || e.classList.contains('math-ltr')) return NodeFilter.FILTER_REJECT;
        if (e.getAttribute && e.getAttribute('dir') === 'ltr') return NodeFilter.FILTER_REJECT;
        e = e.parentElement;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  };
  const walk = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, FILTER);
  let n;
  while ((n = walk.nextNode())) {
    const s = n.nodeValue;
    // only text that actually sits in a Hebrew (RTL) context can be reordered
    if (!HEB.test(n.parentElement.textContent)) continue;
    MATH.lastIndex = 0;
    let m;
    while ((m = MATH.exec(s))) {
      // sentence punctuation is not part of the formula; a trailing full stop
      // belongs to the Hebrew sentence and legitimately sits on its left
      let run = m[0].trim().replace(/[.,;:]+$/, '');
      const count = (str, chr) => str.split(chr).length - 1;
      while (run.length && count(run, ')') > count(run, '(') && run.endsWith(')'))
        run = run.slice(0, -1);
      while (run.length && count(run, '(') > count(run, ')') && run.startsWith('('))
        run = run.slice(1);
      if (run.length < 3 || HEB.test(run)) continue;
      const off = s.indexOf(run, m.index);
      if (off < 0) continue;
      const i0 = off, i1 = i0 + run.length - 1;
      const box = (a, b2) => { const r = document.createRange(); r.setStart(n, a); r.setEnd(n, b2);
        return r.getBoundingClientRect(); };
      const A = box(i0, i0 + 1), B = box(i1, i1 + 1);
      if (!A.width || !B.width) continue;
      if (Math.abs(A.top - B.top) > 4) continue;          // wrapped across lines
      if (A.left > B.left) out.push(run);                  // first char to the RIGHT of last
    }
  }
  // A relation whose two sides are not in one text node (see the head): no
  // run above holds it. Measure the characters nearest its sign instead.
  {
    const REL = /[=≈~≠<>≤≥∝]/g, SIDE = /[0-9A-Za-z\\u0370-\\u03FF₀-₉⁰-⁹√()|′%°²³]/;
    const blockOf = e => { while (e && e !== host && getComputedStyle(e).display.indexOf('inline') === 0) e = e.parentElement; return e; };
    // what a reader sees: not KaTeX's MathML copy (for screen readers, off screen)
    const shown = m => !!m.parentElement && !m.parentElement.closest('script,style,.katex-mathml,annotation');
    const tw = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
    // the nearest character that is not a space, before (d = -1) or after (d = +1) place i of node q
    const side = (q, i, d) => {
      for (let j = i + d; j >= 0 && j < q.nodeValue.length; j += d) if (/\\S/.test(q.nodeValue[j])) return [q, j];
      tw.currentNode = q;
      for (let k = 0; k < 80; k++) {
        const m = d < 0 ? tw.previousNode() : tw.nextNode(); if (!m) return null;
        const v = m.nodeValue; if (!v.trim() || !shown(m)) continue;
        return [m, d < 0 ? v.replace(/\\s+$/, '').length - 1 : v.search(/\\S/)];
      }
      return null;
    };
    const rect = (q, j) => { const r = document.createRange(); r.setStart(q, j); r.setEnd(q, j + 1); return r.getBoundingClientRect(); };
    const words = (q, j, d) => d < 0 ? q.nodeValue.slice(0, j + 1).replace(/^[^]*[\\u0590-\\u05FF]\\s*/, '').slice(-10)
      : q.nodeValue.slice(j).replace(/\\s*[\\u0590-\\u05FF][^]*$/, '').slice(0, 12);
    const w2 = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, FILTER);
    let q;
    while ((q = w2.nextNode())) {
      REL.lastIndex = 0;
      if (!REL.test(q.nodeValue)) continue;
      const blk = blockOf(q.parentElement);
      if (!blk || !HEB.test(blk.textContent) || getComputedStyle(blk).direction !== 'rtl') continue;
      REL.lastIndex = 0;
      let m;
      while ((m = REL.exec(q.nodeValue))) {
        const L = side(q, m.index, -1), R = side(q, m.index, +1);
        if (!L || !R || (L[0] === q && R[0] === q)) continue;        // both sides in this node: a run, judged above
        // a sign between two quantities, not between two words
        if (!SIDE.test(L[0].nodeValue[L[1]]) || !SIDE.test(R[0].nodeValue[R[1]])) continue;
        if (blockOf(L[0].parentElement) !== blk || blockOf(R[0].parentElement) !== blk) continue;
        const a = rect(L[0], L[1]), c = rect(R[0], R[1]);
        if (!a.width || !c.width || Math.abs(a.top - c.top) > 4) continue;   // not on screen, or wrapped
        if (a.left > c.left) out.push('split: ' + (words(L[0], L[1], -1) + ' ' + m[0] + ' ' + words(R[0], R[1], 1)).replace(/\\s+/g, ' ').trim());
      }
    }
  }
  // A prefix operator -- √, ∑, the × of a factor -- before its operand in a
  // Hebrew line ("פי √6", "גדל ×2"): a neutral that the line sets on the far
  // side of its operand ("6√") unless the run is set apart. The page's pass
  // isolates each one (an .ltr-run); one left loose in the text is a fault
  // (P4-25's guard), and where it landed is said with it.
  {
    const PRE = /(^|[\\s\\u05D0-\\u05EA\\u05BE])([√∑×])(?=[0-9A-Za-z\\u0370-\\u03FF(])/g;
    const w3 = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, FILTER);
    let q;
    while ((q = w3.nextNode())) {
      const s = q.nodeValue;
      if (!HEB.test(q.parentElement.textContent) || q.parentElement.closest('.ltr-run')) continue;
      if (getComputedStyle(q.parentElement).direction !== 'rtl') continue;
      PRE.lastIndex = 0;
      let m;
      while ((m = PRE.exec(s))) {
        const i = m.index + m[1].length, r = document.createRange();
        r.setStart(q, i); r.setEnd(q, i + 1); const A = r.getBoundingClientRect();
        r.setStart(q, i + 1); r.setEnd(q, i + 2); const B = r.getBoundingClientRect();
        const turned = A.width && B.width && Math.abs(A.top - B.top) <= 4 && A.left > B.left;
        out.push('prefix' + (turned ? ', turned round' : '') + ': ' + s.slice(Math.max(0, i - 10), i + 6).replace(/\\s+/g, ' ').trim());
      }
    }
  }
  // KaTeX's own output (KATEX=local): a formula is a row of inline blocks, one
  // per relation or operator, which a right-to-left line lays out in reverse
  host.querySelectorAll('.katex').forEach(k => {
    const bs = k.querySelectorAll(':scope > .katex-html > .base');
    for (let i = 1; i < bs.length; i++) {
      const a = bs[i - 1].getBoundingClientRect(), c = bs[i].getBoundingClientRect();
      if (a.width && c.width && Math.abs(a.top - c.top) < 4 && a.left > c.left + 1) { out.push('KaTeX: ' + k.textContent.slice(0, 40)); break; }
    }
  });
  return out;
})`;

(async () => {
  const b = await chromium.launch({ executablePath: require('./_browser'), args: ['--no-sandbox'] });
  const p = await b.newPage();
  await K.route(p);
  await academy(p);
  await p.goto(F);
  await p.waitForTimeout(800);
  await K.ready(p);
  await p.evaluate(() => { if (window.closeOnboarding) closeOnboarding(); });

  // ── the scan sees what it must: a relation whose sides are in two elements
  // of a right-to-left line is found reversed; one the page's own pass sets
  // as a single run, intact ──
  const probe = await p.evaluate(([scan]) => {
    const runScan = eval('(' + scan + ')');
    const host = document.createElement('div'); host.dir = 'rtl'; host.lang = 'he';
    host.style.cssText = 'position:absolute;top:0;left:0;width:560px;font:16px Heebo,sans-serif';
    host.innerHTML = '<p>המהירות היא <b>v</b> = <span dir="ltr">10 m/s</span> בכל רגע.</p>' +
      '<p>זמן המחזור הוא T ~ <span dir="ltr">√(L/g)</span> בלבד.</p>' +
      '<p>המהירות היא v = 10 m/s בכל רגע.</p>';
    document.body.appendChild(host);
    if (typeof fixInlineMath === 'function') fixInlineMath(host);   // as on every page the app renders
    const r = [].map.call(host.querySelectorAll('p'), q => runScan(q).filter(h => /^split:/.test(h)).length);
    host.remove();
    return r;
  }, [SCAN]);
  t('the probe finds "<b>v</b> = 10 m/s" and "T ~ √(L/g)" split over two elements reversed', probe.slice(0, 2).join(','), '1,1');
  t('and "v = 10 m/s" set as one run by the page, intact', probe[2], 0);

  // ── the page's own pass, on what a right-to-left line turns round: a run
  // that opens with √, ∑ or the × of a factor ("פי √6" showed as "6√"), and a
  // sign right after a maqaf ("ב־−1" showed as "1−"). Strings of the Bagrut
  // course as the pass sets them (where each mark lands, measured), the same
  // marks in a canvas label (_mathIso: inside U+2066…U+2069), _mathRuns
  // itself, and the walk's guard on a loose "פי √6" ──
  const eng = await p.evaluate(([scan]) => {
    const runScan = eval('(' + scan + ')');
    const host = document.createElement('div'); host.dir = 'rtl'; host.lang = 'he';
    host.style.cssText = 'position:absolute;top:0;left:0;width:900px;font:16px Heebo,sans-serif';
    document.body.appendChild(host);
    // the mark (√ ∑ ×, or a sign after ־) must sit left of the character after it, and in a run of its own
    const MARK = /[√∑×]|(?<=\u05BE)[−-]/;
    const set = (s) => {
      const q = document.createElement('p'); q.textContent = s; host.appendChild(q);
      if (typeof fixInlineMath === 'function') fixInlineMath(q);
      const i = q.textContent.search(MARK), w = document.createTreeWalker(q, NodeFilter.SHOW_TEXT), box = [];
      let n, k = 0, node = null;
      while ((n = w.nextNode())) {
        for (const j of [i, i + 1]) if (j >= k && j < k + n.nodeValue.length) {
          const r = document.createRange(); r.setStart(n, j - k); r.setEnd(n, j - k + 1); box.push(r.getBoundingClientRect());
          if (j === i) node = n;
        }
        k += n.nodeValue.length;
      }
      const ok = box.length === 2 && box[0].left < box[1].left && !!node.parentElement.closest('.ltr-run');
      return ok ? '' : s + (box.length === 2 && box[0].left > box[1].left ? ' (turned round)' : ' (not set apart)');
    };
    const ROOTS = ['הכבידה שם גדולה ממנה פי √10', 'זמן המחזור גדל פי √2', 'נקודת האיזון זזה פי √3', 'המתח האפקטיבי הוא השיא חלקי √2.',
      'זמן המחזור קטן פי √8 והתדירות גדלה', 'פיזור גדל כמו √N', 'הסכום ∑F מתאפס'];
    const out = { roots: ROOTS.map(set).filter(Boolean), times: ['מסה גדולה ×4', 'T גדל ×2'].map(set).filter(Boolean),
      maqaf: ['המשוואה כולה מוכפלת ב־−1 — וזו אותה משוואה', 'הכדור עוזב את הרצפה מ־−4.95 m/s'].map(set).filter(Boolean) };
    out.runs = JSON.stringify(_mathRuns('מ־−4.95 m/s', true));
    // a canvas label: what reaches fillText, laid out as a right-to-left canvas lays it out
    out.canvas = ['משרעת ×2 ← פער ×4.09', 'בהגדלה ×100 לפחות', 'קטן פי √6', 'שיפוע משמאל מ־−4.95 m/s'].map(s => {
      const t2 = _mathIso(s);
      let d = 0, loose = false;
      for (let i = 0; i < t2.length; i++) {
        const c = t2[i];
        if (c === '\u2066') d++; else if (c === '\u2069') d--;
        else if (!d && (/[√∑×]/.test(c) || (/[−-]/.test(c) && t2[i - 1] === '\u05BE'))) loose = true;
      }
      return loose ? s + ' → ' + JSON.stringify(t2) : '';
    }).filter(Boolean);
    // the walk's guard: a loose "פי √6" is found, and once the page's pass has set it, it is not
    const g = document.createElement('p'); g.textContent = 'התשובה: קטן פי √6 בלבד'; host.appendChild(g);
    out.guard = [runScan(g).filter(h => /^prefix/.test(h)).length];
    if (typeof fixInlineMath === 'function') fixInlineMath(g);
    out.guard.push(runScan(g).filter(h => /^prefix/.test(h)).length);
    host.remove();
    return out;
  }, [SCAN]);
  t('a run that opens with √ or ∑ is set apart and reads left to right ("פי √10", "חלקי √2.", "∑F", …)', eng.roots.join(' | '), '');
  t('so is the × of a factor ("מסה גדולה ×4")', eng.times.join(' | '), '');
  t('a sign right after a maqaf is the number\'s own ("ב־−1", "מ־−4.95 m/s")', eng.maqaf.join(' | '), '');
  t('_mathRuns("מ־−4.95 m/s", single) takes the sign', eng.runs, '[[2,11]]');
  t('a canvas label isolates ×N, √N and a sign after a maqaf', eng.canvas.join(' | '), '');
  t('the walk\'s guard finds a loose "פי √6", and none once the page has set it', eng.guard.join(','), '1,0');
  // ...and in every text of every lesson -- all its quiz questions, options
  // and explanations, and every problem step, most of which the walk below
  // never opens: each √, ∑ or × before its operand in Hebrew text, and each
  // sign after a maqaf, falls inside a run the page's pass sets apart (P4-25's
  // guard, on the source)
  const loose = await p.evaluate(() => {
    const out = [], seen = new Set(), HEB = /[\u0590-\u05FF]/, PRE = /(^|[\s\u05D0-\u05EA\u05BE])([√∑×])(?=[0-9A-Za-z\u0370-\u03FF(])/g, MQ = /\u05BE[−-](?=[0-9])/g;
    const tpl = document.createElement('template');
    const text = (s, where) => {
      if (typeof s !== 'string' || !/[√∑×]|\u05BE[−-]/.test(s) || seen.has(s)) return;
      seen.add(s);
      tpl.innerHTML = '<div>' + s + '</div>';      // inert: nothing in it runs or loads
      const w = document.createTreeWalker(tpl.content, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        const v = n.nodeValue, pe = n.parentElement;
        // what fixInlineMath leaves alone, or sets as a whole (no Hebrew around it)
        if (!pe || pe.closest('.katex,.math-ltr,.ltr-run,[dir="ltr"]') || !HEB.test(pe.textContent)) continue;
        const runs = _mathRuns(v).filter(r => { const x = v.slice(r[0], r[1]); return x.length >= 2 && !HEB.test(x); });
        // (and a sign right after a maqaf: "ב־−1")
        const at = [];
        let m;
        PRE.lastIndex = 0; while ((m = PRE.exec(v))) at.push(m.index + m[1].length);
        MQ.lastIndex = 0; while ((m = MQ.exec(v))) at.push(m.index + 1);
        at.forEach(i => { if (!runs.some(r => r[0] <= i && i < r[1])) out.push(where + ': ' + v.slice(Math.max(0, i - 14), i + 6).trim()); });
      }
    };
    const walk = (o, where) => { if (typeof o === 'string') text(o, where); else if (o && typeof o === 'object') Object.keys(o).forEach(k => walk(o[k], where)); };
    Object.keys(CONTENT).forEach(k => walk(CONTENT[k], k));
    return out;
  });
  t(`no lesson text leaves a √, ∑, × or a sign after a maqaf out of its operand's run${loose.length ? ` (${loose.length})` : ''}`, loose.slice(0, 8).join(' | '), '');

  // (named on the command line: a subject, academy, a course or a chapter)
  const ONLY = process.argv.slice(2);
  const chapters = await p.evaluate(only => {
    const acad = __acad().map(c => c.id);
    return [].concat(MECH_CHAPTERS, OPTICS_CHAPTERS, ELECTRO_CHAPTERS, DC_CHAPTERS, MAG_CHAPTERS, __acad())
      .filter(c => !only.length || only.includes(c.id) || only.includes(_subjectOf(c.id)) || (only.includes('academy') && acad.includes(c.id)))
      .map(c => ({ id: c.id, s: c.sections.map(x => x.id) }));
  }, ONLY);

  const bad = {};
  let scanned = 0;
  for (const ch of chapters) for (const se of ch.s) {
    for (const tab of ['theory', 'quiz', 'problem', 'sim']) {
      const hits = await p.evaluate(async ([c, x, tb, scan]) => {
        // compiled before the first await: the page's CSP has no 'unsafe-eval',
        // and only the synchronous start of an evaluate runs as DevTools code
        const runScan = eval('(' + scan + ')');
        // (a lesson of the Academy has the stages it was given)
        if (_stages(CONTENT[c + '.' + x]).indexOf(tb) < 0) return null;
        state.subject = _subjectOf(c);
        state.chapter = c; state.section = x; state.tab = tb;
        markCompleted(c, x, 'quiz', 0);
        render();
        await new Promise(r => setTimeout(r, tb === 'theory' ? 620 : tb === 'sim' ? 750 : 120));
        if (tb === 'theory') document.querySelectorAll('.fold-btn').forEach(b2 => b2.click());
        if (tb === 'quiz') {   // reveal an explanation, which is where much of the maths lives
          const o = document.querySelector('#app .quiz-opt'); if (o) o.click();
          await new Promise(r => setTimeout(r, 40));
        }
        return runScan(document.getElementById('app'));
      }, [ch.id, se, tab, SCAN]);
      if (!hits) continue;
      scanned++;
      hits.forEach(h => { const k = `${ch.id}.${se}/${tab}`; (bad[k] = bad[k] || []).push(h); });
    }
  }
  const keys = Object.keys(bad);
  const total = keys.reduce((a, k) => a + bad[k].length, 0);
  const split = keys.reduce((a, k) => a + bad[k].filter(h => /^split:/.test(h)).length, 0);
  const prefix = keys.reduce((a, k) => a + bad[k].filter(h => /^prefix/.test(h)).length, 0);
  console.log(`   ${scanned} tab-renders scanned` + (ONLY.length ? ` (${ONLY.join(', ')})` : ''));
  if (total) {
    console.log(`   ${total} misordered formulas in ${keys.length} places, first few:`);
    keys.slice(0, 12).forEach(k => console.log(`      ${k}: ${[...new Set(bad[k])].slice(0, 4).map(x => JSON.stringify(x)).join(', ')}`));
  }
  if (!ONLY.length) t('the walk scanned the lessons', scanned > 0, true);
  t('no formula renders right-to-left', total - split - prefix, 0);
  t('no relation split over two elements renders right-to-left', split, 0);
  t('no √, ∑ or × is left out of its operand\'s run in a Hebrew line', prefix, 0);
  await b.close();
  console.log(fail ? `\n❌ ${fail} FAILED` : '\n✅ ALL MATHS READS LEFT TO RIGHT');
  process.exit(fail ? 1 : 0);
})();
