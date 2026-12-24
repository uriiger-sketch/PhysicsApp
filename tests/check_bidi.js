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
// A lesson of the Academy is walked further, into the views a learner opens
// one press later and three faults once sat in unseen: its quiz with every
// question answered (each explanation, and a hint where there is one), its
// guided problem with both hints of every step open and again with every step
// solved (each explanation), and its simulation with the first-visit tip
// shown. (The folds of the theory page are opened for every lesson.) And the
// scan looks, in every view of every lesson, for three things no pattern above
// calls a formula out of order:
//  • a conjugate's star -- "z*" after a Hebrew prefix, "ו־z* מקיף" -- that the
//    line set on the far side of its letter ("*z");
//  • with KaTeX (KATEX=local): a formula KaTeX could not read, drawn as its
//    red source ("\argṼ", in a problem's hint);
//  • with KaTeX: a formula in a simulation's tip stacked into a column (the
//    tip's text-wrap reached into KaTeX: "z = a + iθ" in three rows).
// Before the walk, each of the three is planted and must be found, and the
// same line as the page's own pass sets it must not.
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
  // A conjugate's star -- z*, (z³)*, Ã* -- is its letter's own mark. A star
  // that no operand follows, after a Latin or Greek letter (or a bracket that
  // closes one), is a neutral: left loose in a Hebrew line it is set on the far
  // side of its letter ("ו־z* מקיף" read "*z", and "z + z* ממשי" read
  // "*z + z"). Wherever such a star is, it must stand just right of the
  // character before it (P3-05's measure), whichever text node that is in.
  {
    const SYM = /[A-Za-z\\u00C0-\\u024F\\u0370-\\u03FF\\u1E00-\\u1EFF\\u0300-\\u036F)\\]²³⁰-⁹₀-₉]/, OPND = /^[ \\t]*[A-Za-z0-9\\u0370-\\u03FF(\\[{√∑]/;
    const shown = m => !!m.parentElement && !m.parentElement.closest('script,style,.katex-mathml,annotation');
    const blockOf = e => { while (e && e !== host && getComputedStyle(e).display.indexOf('inline') === 0) e = e.parentElement; return e; };
    const tw = document.createTreeWalker(host, NodeFilter.SHOW_TEXT), w4 = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, FILTER);
    const r = document.createRange(), rect = (q, j) => { r.setStart(q, j); r.setEnd(q, j + 1); return r.getBoundingClientRect(); };
    let q;
    while ((q = w4.nextNode())) {
      const s = q.nodeValue;
      if (s.indexOf('*') < 0) continue;
      const blk = blockOf(q.parentElement);
      if (!blk || !HEB.test(blk.textContent) || getComputedStyle(blk).direction !== 'rtl') continue;
      for (let i = s.indexOf('*'); i >= 0; i = s.indexOf('*', i + 1)) {
        if (OPND.test(s.slice(i + 1))) continue;                       // a product: an operand follows
        // the character before the star: in this node, or the last one of the text before it in the block
        let pn = q, pj = i - 1;
        if (pj < 0) { tw.currentNode = q; pn = null;
          for (let k = 0; k < 40; k++) { const m = tw.previousNode(); if (!m) break; if (!m.nodeValue || !shown(m)) continue; pn = m; pj = m.nodeValue.length - 1; break; }
          if (!pn || blockOf(pn.parentElement) !== blk) continue; }
        // (a letter's own mark -- the tilde of Ã -- has no width of its own: the letter under it is measured)
        while (pj > 0 && pn.nodeValue.charCodeAt(pj) >= 0x300 && pn.nodeValue.charCodeAt(pj) <= 0x36F) pj--;
        const c = pn.nodeValue[pj];
        if (!SYM.test(c)) continue;                                    // a footnote's star after a word, a list's bullet
        if ((c === ')' || c === ']') && pj > 0 && HEB.test(pn.nodeValue[pj - 1])) continue;
        const a = rect(pn, pj), b = rect(q, i);
        if (!a.width || !b.width || Math.abs(a.top - b.top) > 6) continue;   // not on screen, or wrapped
        if (Math.abs(b.left - a.right) > 3) out.push('star: ' + (pn === q ? s.slice(Math.max(0, i - 10), i + 8) : pn.nodeValue.slice(-8) + s.slice(0, i + 8)).replace(/\\s+/g, ' ').trim());
      }
    }
  }
  // With KaTeX (KATEX=local). A formula KaTeX could not read: tex() asks for
  // no throw, so it is drawn as its red source, and every pattern above passes it.
  host.querySelectorAll('.katex-error').forEach(e => out.push('unread: ' + e.textContent.slice(0, 40)));
  // and its name for a screen reader (tex: KaTeX's boxes are hidden from one), a line of text and no source,
  // in which neither the T of a transpose nor the upper limit of an integral is called a power.
  // (What stands between dollar signs KaTeX draws itself, with its MathML.)
  host.querySelectorAll('.katex').forEach(k => {
    const n = k.getAttribute('aria-label');
    if (!k.querySelector('.katex-mathml') && (!n || !n.trim() || /[\\\\^{}]|<\\/?(?:span|su[bp]|br|b|i)(?:\\s[^<]*)?>/.test(n) || new RegExp(_SAY_POW + ' T(?![A-Za-z0-9/])|[∫∬∮∑∏][^ ]* ?' + _SAY_POW).test(n))) out.push('name: ' + (n || 'none') + ' for ' + k.textContent.slice(0, 40));
  });
  // A formula in a simulation's first-visit tip is laid out as it is anywhere
  // else: each of KaTeX's blocks (.base -- it never wraps inside; a formula at
  // the end of a row may wrap between two) is as wide as in a copy of the
  // formula set alone. (.sim-tip span{text-wrap:pretty} reached every span of
  // KaTeX: "z =" was 18 × 63 px for 32 × 22.)
  host.querySelectorAll('.sim-tip .katex').forEach(k => {
    const c = document.createElement('span');
    c.style.cssText = 'position:absolute;left:0;top:0;white-space:nowrap;font-size:' + getComputedStyle(k.parentElement).fontSize;
    c.appendChild(k.cloneNode(true)); document.body.appendChild(c);
    const a = k.querySelectorAll('.base'), z = c.querySelectorAll('.base');
    let thin = false;
    for (let i = 0; i < a.length && i < z.length; i++) if (a[i].getBoundingClientRect().width < z[i].getBoundingClientRect().width - 1) thin = true;
    c.remove();
    if (thin) out.push('tip: ' + k.textContent.slice(0, 40));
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

  // ── a maths token with no Hebrew around it: a quiz option of one run with a
  // mark at its edge ("−1" read "1−" in a Bagrut quiz; "−30°", "3!", "x′",
  // "z*", "Ar⁺", "≈ 3", "−½"), each first character left of its last after the
  // page's pass; and a Latin letter with a mark of its own (ẑ, ŷ, ẍ, Ã) stays
  // inside its run in a Hebrew line ("x̂×(−ẑ)=+ŷ" broke at ẑ) ──
  const tok = await p.evaluate(() => {
    const host = document.createElement('div'); host.dir = 'rtl'; host.lang = 'he';
    host.style.cssText = 'position:absolute;top:0;left:0;width:900px;font:16px Heebo,sans-serif';
    document.body.appendChild(host);
    const OPTS = ['−1', '+1', '−0.25', '−30°', '+∞', '√2', '3√5', '−½', 'Ar⁺', 'e⁻', '−ΔE', '3!', '~10', '≈ 3', 'x′', 'f″', 'z*', 'zz*', '2+', '−8i', 'Ã*'];
    const order = (s) => {
      const b = document.createElement('button'); b.className = 'quiz-opt';
      const t = document.createElement('span'); t.className = 'quiz-opt-text'; t.textContent = s; b.appendChild(t); host.appendChild(b);
      if (typeof fixInlineMath === 'function') fixInlineMath(b);
      const w = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), nodes = []; let n;
      while ((n = w.nextNode())) nodes.push(n);
      const first = nodes[0], last = nodes[nodes.length - 1], r = document.createRange();
      r.setStart(first, 0); r.setEnd(first, 1); const a = r.getBoundingClientRect();
      r.setStart(last, last.length - 1); r.setEnd(last, last.length); const z = r.getBoundingClientRect();
      return a.left < z.left ? '' : s;
    };
    const opts = OPTS.map(order).filter(Boolean);
    // an icon beside a word is not maths: it keeps its place
    const icon = document.createElement('span'); icon.textContent = '★ XP!'; host.appendChild(icon);
    if (typeof fixInlineMath === 'function') fixInlineMath(host);
    const keep = icon.querySelector('.ltr-run') ? 'isolated' : '';
    const runs = ['כיוון הכוח: x̂×(−ẑ)=+ŷ ולכן', 'התאוצה ẍ = −ω²x בכל רגע', 'המשרעת המרוכבת Ã = A e^(iφ) כאן'].map((s) => {
      const r = _mathRuns(s), want = s.match(/[A-Za-zÀ-ɏḀ-ỿ][^\u0590-\u05FF]*[A-Za-z0-9À-ɏḀ-ỿ²)]/)[0];
      return r.some(([x, y]) => s.slice(x, y) === want) ? '' : s + ' → ' + JSON.stringify(r.map(([x, y]) => s.slice(x, y)));
    }).filter(Boolean);
    // a conjugate's star stays just right of its letter in a Hebrew line, and a star between operands is a product
    const STAR = ['z + z* ממשי, והוא פותר', 'ו־z* מקיף בכיוון ההפוך', '(z*)³ הוא תמונת הראי', 'הצמוד z* = x − iy, ולכן', 'המכפלה zz* = |z|² ממשית'];
    const star = STAR.filter(s => { const d = document.createElement('p'); d.textContent = s; host.appendChild(d); fixInlineMath(d);
      const nodes = [], w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) nodes.push(n);
      const flat = []; nodes.forEach(n => { for (let i = 0; i < n.length; i++) flat.push([n, i]); });
      const r = document.createRange(), box = ([n, i]) => { r.setStart(n, i); r.setEnd(n, i + 1); return r.getBoundingClientRect(); };
      return flat.some(([n, i], k) => n.nodeValue[i] === '*' && k > 0 && Math.abs(box(flat[k]).left - box(flat[k - 1]).right) > 3); });
    const prod = ['ולכן a*b = 6 כאן', 'ולכן 2*3 = 6 כאן'].filter(s => { const r = _mathRuns(s); return !(r.length === 1 && s.slice(r[0][0], r[0][1]).indexOf('= 6') > 0); });
    // a sign after its symbol ("Re ±", the buttons Re − and Re +) and a power of an absolute value ("|z|³") are
    // in their run
    const PF = [['בכפתורי Re ± ו־Im ± (צעד של 0.01)', ['Re ±', 'Im ±']], ['הכפתורים y ± מזיזים', ['y ±']], ['אורכו של z³ הוא |z|³. כמה', ['|z|³']], ['כלומר |w|⁸ צריך', ['|w|⁸']],
      // (a number and °C, and °C by itself: the degree sign opens its unit)
      ['כוס קפה ב־80 °C עומדת בחדר של 20 °C, וכעבור', ['80 °C', '20 °C']], ['מתארך לכל °C אחת', ['°C']],
      // (∂, ∇, ∫ and ∮ open a symbol; a bracket that holds a list -- a point, components, arguments -- is one atom, and
      // a bracket of the Hebrew sentence is not)
      ['השיפוע ∂h/∂x הוא 160 m/km, ו־∂h/∂y הוא −120', ['∂h/∂x', '160 m/km', '∂h/∂y', '−120']], ['הגרדיאנט ∇f ניצב', ['∇f']],
      ['הכוח F = −∇U מצביע במורד', ['F = −∇U']], ['נתון (∂P/∂T)_V כאן', ['(∂P/∂T)_V']], ['סביב לולאה ∮F·dr = 0 תמיד', ['∮F·dr = 0']],
      ['W = α∫(x dy − y dx) סביב', ['W = α∫(x dy − y dx)']], ['השדה F = c(−y, x) מסתובב', ['F = c(−y, x)']],
      ['הכוח הוא (3.0, −1.6) N בנקודה (30, 40)', ['(3.0, −1.6) N', '(30, 40)']], ['לחץ (p, בפסקל) ונפח', []],
      ['בתגובה ¹²C(α,γ)¹⁶O נוצר חמצן', ['¹²C(α,γ)¹⁶O']], ['הגודל (x, y)² כאן', ['(x, y)²']], ['כך ש־{Q, P} = 1', ['{Q, P} = 1']],
      ['מביאים אתכם למרחק של 141 m.)', ['141 m']]].filter(([s, w]) => JSON.stringify(_mathRuns(s).map(r => s.slice(r[0], r[1]))) !== JSON.stringify(w)).map(x => x[0]);
    // ...and where they land: in a Hebrew line each of "Re ±", "Im ±", "y ±", "τ ±", "|z|³" and "|w|⁸" reads
    // in order on screen ("±Re", "±y", "±τ", "z|³|" and "w|⁸|" on v28.60; "Im ±" read in order there already,
    // the bracket after it closing its run: a guard)
    const SEEN = [['הסתכלו על הלוח הימני: כשמזיזים את z מעט, z³ זז הרבה יותר. התקרבו לאט, בכפתורי Re ± ו־Im ± (צעד של 0.01).', ['Re ±', 'Im ±']],
      ['הכפתורים y ± מזיזים אותו ב־5 מילימטרים. עם הכפתורים τ ± לצעדים של 0.01 ms.', ['y ±', 'τ ±']],
      ['אורכו של z³ הוא |z|³. כמה צריך להיות |z|?', ['|z|³']],
      ['הזוויות מתחברות: שמונה צעדים שווים לסיבוב אחד. והאורכים מוכפלים: |w|⁸ צריך להיות 0.5.', ['|w|⁸']],
      // ("C° 80" on v28.62)
      ['כוס קפה ב־80 °C עומדת בחדר של 20 °C, וכעבור חמש דקות היא ב־50 °C.', ['80 °C', '20 °C', '50 °C']],
      ['השיפוע מזרחה, ∂h/∂x, גדול; הגרדיאנט ∇f ניצב לקו, והכוח הוא (3.0, −1.6) N בנקודה.', ['∂h/∂x', '∇f', '(3.0, −1.6) N']],
      ['בתגובה ¹²C(α,γ)¹⁶O נוצר חמצן.', ['¹²C(α,γ)¹⁶O']]];
    const seen = [];
    SEEN.forEach(([s, subs]) => {
      const d = document.createElement('p'); d.textContent = s; host.appendChild(d); fixInlineMath(d);
      const map = [], w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT); let n, full = '';
      while ((n = w.nextNode())) for (let i = 0; i < n.length; i++) { map.push([n, i]); full += n.nodeValue[i]; }
      const r = document.createRange();
      subs.forEach(x => {
        const at = full.indexOf(x); if (at < 0) { seen.push(x + ' (not in the line)'); return; }
        const ch = [];
        for (let k = 0; k < x.length; k++) if (x[k] !== ' ') { r.setStart(map[at + k][0], map[at + k][1]); r.setEnd(map[at + k][0], map[at + k][1] + 1); ch.push([r.getBoundingClientRect().left, x[k]]); }
        const vis = ch.sort((a, b) => a[0] - b[0]).map(c => c[1]).join('');
        if (vis !== x.replace(/ /g, '')) seen.push(x + ' drawn ' + vis);
      });
    });
    host.remove();
    return { opts, keep, runs, star: star.concat(prod), pf: PF, seen };
  });
  t('a maths token with no Hebrew around it reads left to right ("−1", "−30°", "3!", "x′", "z*", "Ar⁺", "≈ 3", "−½", …)', tok.opts.join(' | '), '');
  t('an icon beside a word is not taken for maths', tok.keep, '');
  t('a Latin letter with a mark of its own stays in its run ("x̂×(−ẑ)=+ŷ", "ẍ = −ω²x", "Ã = A e^(iφ)")', tok.runs.join(' | '), '');
  t('a conjugate\'s star stays with its letter ("z + z*", "(z*)³", "z* = x − iy"), a star between operands is a product', tok.star.join(' | '), '');
  t('a postfix ± and a power of an absolute value stay in their run ("Re ±", "|z|³"), °C with its number, ∂h/∂x, ∇f and (3.0, −1.6) whole', tok.pf.join(' | '), '');
  t('in a Hebrew line "Re ±", "Im ±", "y ±", "τ ±", "|z|³", "|w|⁸", "80 °C", "∂h/∂x" and "(3.0, −1.6) N" read in order', tok.seen.join(' | '), '');

  // ── a matrix without a network (_texFallback, NOTATION §14.1): by its rows, (a, b; c, d), a column as (x, y), with
  // powers and roots inside, after \\det and between R and its transpose. In a Hebrew line it is one piece that reads
  // left to right, with the word before it on its right and the word after it on its left ("begin(pmatrix)2 ..." on v28.66) ──
  const mat = await p.evaluate(() => {
    const host = document.createElement('div'); host.dir = 'rtl'; host.lang = 'he';
    host.style.cssText = 'position:absolute;top:0;left:0;width:900px;font:16px Heebo,sans-serif';
    document.body.appendChild(host);
    const m = (...rows) => '\\begin{pmatrix}' + rows.join('\\\\') + '\\end{pmatrix}';
    const CASES = [['A=' + m('2&-1', '-1&2'), 'A = (2, −1; −1, 2)'], [m('x', 'y'), '(x, y)'], ['\\vec v=' + m('3', '-2'), 'v = (3, −2)'],
      [m('x^2', '\\sqrt{x^2+y^2}'), '(x², √(x²+y²))'], [m('10^{-3}&\\tfrac{\\sqrt3}{2}'), '(10⁻³, √3/2)'],
      ['\\det A=\\det' + m('a&b', 'c&d') + '=ad-bc', 'det A = det(a, b; c, d) = ad−bc'],
      ['A=R' + m('\\lambda_1&0', '0&\\lambda_2') + 'R^{\\mathsf T}', 'A = R (λ₁, 0; 0, λ₂)RT'], ['R^{-1}=R^{\\mathsf{T}}', 'R⁻¹=RT'],
      [m('a&b', 'c&d') + m('v_x', 'v_y') + '=v_x' + m('a', 'c') + '+v_y' + m('b', 'd'), '(a, b; c, d)(vₓ, vy) = vₓ (a, c) + vy (b, d)'],
      ['A^{-1}=\\frac{1}{ad-bc}' + m('d&-b', '-c&a'), 'A⁻¹ = 1/(ad−bc)·(d, −b; −c, a)'],
      ['R(\\varphi)=' + m('\\cos\\varphi&-\\sin\\varphi', '\\sin\\varphi&\\cos\\varphi'), 'R(φ) = (cos φ, −sin φ; sin φ, cos φ)']];
    const text = [], order = [];
    CASES.forEach(([f, want]) => {
      const q = document.createElement('p');
      q.innerHTML = 'המטריצה <span class="math-ltr">' + _texFbInline(_texFallback(f)) + '</span> מתארת את הקפיצים.';
      host.appendChild(q);
      if (typeof fixInlineMath === 'function') fixInlineMath(q);
      const e = q.querySelector('.math-ltr'), got = e.textContent.replace(/\u00a0/g, ' ');
      if (got !== want) text.push(got);
      const r = document.createRange(), w = document.createTreeWalker(q, NodeFilter.SHOW_TEXT), b = [[], [], []];
      let n, part = 0;
      while ((n = w.nextNode())) {
        const inside = e.contains(n); if (inside) part = 1; else if (part === 1) part = 2;
        for (let i = 0; i < n.length; i++) if (/\S/.test(n.nodeValue[i])) { r.setStart(n, i); r.setEnd(n, i + 1); const c = r.getBoundingClientRect(); if (c.width) b[part].push(c); }
      }
      const f0 = b[1][0], f1 = b[1][b[1].length - 1];
      if (b[1].some((c, i) => i && c.left < b[1][i - 1].left) || b[0].some(c => c.left < f1.right - 1) || b[2].some(c => c.right > f0.left + 1)) order.push(want);
    });
    // in a narrow box a long product wraps, and no break falls inside a matrix or between a factor and its matrix
    const d = document.createElement('p'), cut = new Set(); let most = 0; host.appendChild(d);
    for (const f of [CASES[8][0], CASES[CASES.length - 1][0]]) for (let wide = 130; wide <= 330; wide += 10) {
      d.innerHTML = '<span class="ltr-run tex-fb" style="white-space:normal">' + _texFallback(f) + '</span>';
      d.style.width = wide + 'px';
      const rows = [], r = document.createRange(), w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT); let n, low = null;
      while ((n = w.nextNode())) for (let i = 0; i < n.length; i++) { r.setStart(n, i); r.setEnd(n, i + 1);
        const c = r.getBoundingClientRect(); if (!c.width) continue;
        if (low === null || c.top > low - 4) { rows.push(''); low = c.bottom; } rows[rows.length - 1] += n.nodeValue[i]; }
      most = Math.max(most, rows.length);
      rows.forEach(q => { if (q.split('(').length !== q.split(')').length || /[vₓy]\s*$/.test(q)) cut.add(q); });
    }
    host.remove();
    return { text, order, most, cut: [...cut] };
  });
  t('a matrix without KaTeX reads by its rows, (a, b; c, d), a column (x, y), det(...), R (...)Rᵀ', mat.text.join(' | '), '');
  t('in a Hebrew line it reads left to right, between the word before it and the word after it', mat.order.join(' | '), '');
  t('a long product breaks between its factors, never inside a matrix', (mat.most > 2 ? '' : 'not wrapped') + mat.cut.join(' | '), '');

  // ── a power typed with a caret is raised outside KaTeX, as an index is
  // lowered ("e^(iπ/2)", "e^z", "(½)^(t/T½)"); the caret of a number, which
  // tells a learner how to type a power ("2.25×10^8"), is kept ──
  const sup = await p.evaluate(() => { const d = document.createElement('p'); d.dir = 'rtl';
    d.textContent = 'המעריך e^(iπ/2) = i, ו־e^z = −2, ו־N₀·(½)^(t/T½), אבל אפשר להקליד 2.25×10^8 או 3.74×10^-19';
    document.body.appendChild(d); fixInlineMath(d); const r = [...d.querySelectorAll('sup')].map(e => e.textContent).join(',') + ' | ' + (d.textContent.match(/10\^-?\d+/g) || []).join(','); d.remove(); return r; });
  t('a caret power is raised ("e^(iπ/2)", "e^z", "(½)^(t/T½)"), a typed number\'s caret is kept', sup, 'iπ/2,z,t/T½ | 10^8,10^-19');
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

  // ── what the walk looks for beyond a formula out of order, planted: a
  // conjugate's star after a Hebrew prefix, loose in the line and then as the
  // page's pass sets it; and, with KaTeX, a formula it could not read and a
  // formula in a simulation's tip, stacked and then as the page sets it ──
  const more = await p.evaluate(([scan, kx]) => {
    const runScan = eval('(' + scan + ')');
    const host = document.createElement('div'); host.dir = 'rtl'; host.lang = 'he';
    host.style.cssText = 'position:absolute;top:0;left:0;width:560px;font:16px Heebo,sans-serif';
    document.body.appendChild(host);
    const count = (kind, e) => runScan(e).filter(h => h.indexOf(kind + ':') === 0).length;
    const P = (html, text) => { const q = document.createElement('p'); if (text) q.textContent = html; else q.innerHTML = html; host.appendChild(q); return q; };
    const out = {};
    // the caption of the lesson's animation, loose; "z + z" set apart and its star left behind, as the pass once set it; the page's own
    const a = P('הנקודה z מקיפה את הראשית ו־z* מקיף בכיוון ההפוך', true), b = P('<span class="ltr-run">z + z</span>* ממשי, והוא פותר'),
      c = P('הנקודה z מקיפה את הראשית ו־z* מקיף בכיוון ההפוך, וגם z + z* ממשי', true), d = P('כוכבית של הערה* ושל רשימה (ראו למטה)* ומכפלה 2*3 = 6 אינן צמוד', true);
    // (and after a letter with a mark of its own, A with its tilde: loose, and as the page sets it)
    const e = P('המשרעת המרוכבת A' + String.fromCharCode(0x303) + '* מסתובבת בכיוון ההפוך', true), g = P('המשרעת המרוכבת A' + String.fromCharCode(0x303) + '* מסתובבת בכיוון ההפוך', true);
    fixInlineMath(c); fixInlineMath(d); fixInlineMath(g);
    out.star = [count('star', a), count('star', b), count('star', e), count('star', c), count('star', d), count('star', g)].join(',');
    if (kx) {
      const bad = P('הזווית ' + tex('\\argV\u0303=-\\arctan(184/138)') + ' שלילית'), ok = P('הזווית ' + tex('\\arg V\u0303=-\\arctan(184/138)') + ' שלילית');
      out.unread = [count('unread', bad), count('unread', ok)].join(',');
      // the name for a screen reader: none, the source, a tag; and the page's own, its power in words and the sign "<" of a relation kept
      const named = P('הזרם ' + tex('e^{-t/\\tau}<1') + ' דועך'), own = named.querySelector('.katex').getAttribute('aria-label') || '';
      const say = (n) => { const e = named.querySelector('.katex'); if (n === null) e.removeAttribute('aria-label'); else e.setAttribute('aria-label', n); return count('name', named); };
      out.name = [say(null), say('e^{-t}'), say('e<sup>-t</sup>'), say('R ' + _SAY_POW + ' T'), say('∫₀ ' + _SAY_POW + ' R'), say(own), own.includes(_SAY_POW) && own.includes('<') ? 1 : 0].join(',');
      // a tip as showSimTooltip builds it; "stacked" is the fault itself, the rule that reached every span inside
      const css = document.createElement('style'); css.textContent = '.bidi-probe-stacked span{text-wrap:pretty}'; host.appendChild(css);
      const tip = (stack) => { const e = document.createElement('div'); e.className = 'sim-tip' + (stack ? ' bidi-probe-stacked' : ''); e.innerHTML = '<span>🔬 משמאל ' + tex('z=a+i\\theta') + ', מימין ' + tex('e^{z}') + ' והדרך ' + tex('1+z/N') + '</span>';
        host.appendChild(e); return e; };
      out.tip = [count('tip', tip(true)), count('tip', tip(false))].join(',');
    }
    host.remove();
    return out;
  }, [SCAN, K.ON]);
  t('the walk finds a conjugate\'s star set on the far side of its letter ("ו־z* מקיף", "z + z" and then "* ממשי", "Ã*"); none once the page has set the line, and none in a footnote\'s star or a product', more.star, '1,1,1,0,0,0');
  if (K.ON) {
    t('the walk finds a formula KaTeX could not read ("\\argṼ"), and none in the same formula written rightly', more.unread, '1,0');
    t('the walk finds a formula with no name for a screen reader, one named by its source, by its tags, with a transpose or an upper limit as a power; none in the page\'s own, whose power is in words', more.name, '1,1,1,1,1,0,1');
    t('the walk finds the formulas of a simulation\'s tip stacked by text-wrap, and none in the tip as the page sets it', more.tip, '3,0');
  }

  // (named on the command line: a subject, academy, a course or a chapter)
  const ONLY = process.argv.slice(2);
  const chapters = await p.evaluate(only => {
    const acad = __acad().map(c => c.id);
    return [].concat(MECH_CHAPTERS, OPTICS_CHAPTERS, ELECTRO_CHAPTERS, DC_CHAPTERS, MAG_CHAPTERS, __acad())
      .filter(c => !only.length || only.includes(c.id) || only.includes(_subjectOf(c.id)) || (only.includes('academy') && acad.includes(c.id)))
      .map(c => ({ id: c.id, s: c.sections.map(x => x.id), acad: acad.includes(c.id) }));
  }, ONLY);

  const bad = {};
  let scanned = 0, further = 0, tips = 0;
  for (const ch of chapters) for (const se of ch.s) {
    for (const tab of ['theory', 'quiz', 'problem', 'sim']) {
      const hits = await p.evaluate(async ([c, x, tb, scan, acad]) => {
        // compiled before the first await: the page's CSP has no 'unsafe-eval',
        // and only the synchronous start of an evaluate runs as DevTools code
        const runScan = eval('(' + scan + ')');
        // (a lesson of the Academy has the stages it was given)
        if (_stages(CONTENT[c + '.' + x]).indexOf(tb) < 0) return null;
        state.subject = _subjectOf(c);
        state.chapter = c; state.section = x; state.tab = tb;
        markCompleted(c, x, 'quiz', 0);
        // (an Academy simulation is scanned as a first visit shows it, its tip above the controls)
        if (acad && tb === 'sim') try { localStorage.removeItem('simtip_' + c + '.' + x); } catch (e) {}
        render();
        await new Promise(r => setTimeout(r, tb === 'theory' ? 620 : tb === 'sim' ? 750 : 120));
        if (tb === 'theory') document.querySelectorAll('.fold-btn').forEach(b2 => b2.click());
        if (tb === 'quiz') {   // reveal an explanation, which is where much of the maths lives
          const o = document.querySelector('#app .quiz-opt'); if (o) o.click();
          await new Promise(r => setTimeout(r, 40));
        }
        const found = runScan(document.getElementById('app'));
        // (an Academy lesson's folds were all open under the scan)
        if (acad && tb === 'theory' && [].some.call(document.querySelectorAll('#app .fold-body'), f => f.style.display === 'none')) found.push('not shown');
        if (acad && tb === 'sim' && CONTENT[c + '.' + x].sim.desc) found.push(document.querySelector('#app .sim-tip') ? 'tip shown' : 'no tip');
        return found;
      }, [ch.id, se, tab, SCAN, !!ch.acad]);
      if (!hits) continue;
      scanned++;
      if (ch.acad && tab === 'sim') { if (hits.indexOf('tip shown') >= 0) tips++; hits.splice(0, hits.length, ...hits.filter(h => h !== 'tip shown')); }
      hits.forEach(h => { const k = `${ch.id}.${se}/${tab}`; (bad[k] = bad[k] || []).push(h); });
    }
    if (!ch.acad) continue;
    // The further views of an Academy lesson: every question of its quiz answered (wrongly: both marks, the
    // explanation, and the formula a wrong answer is shown) with its hint open; every step of its guided
    // problem open with both of its hints; every step solved, each with its explanation.
    const views = await p.evaluate(async ([c, x, scan]) => {
      const runScan = eval('(' + scan + ')');   // (before the first await, as above)
      const k = c + '.' + x, C = CONTENT[k], st = _stages(C), out = [], app = () => document.getElementById('app');
      const show = async (tb) => { state.subject = _subjectOf(c); state.chapter = c; state.section = x; state.tab = tb; markCompleted(c, x, 'quiz', 0); render(); await new Promise(r => setTimeout(r, 120)); };
      if (st.indexOf('quiz') >= 0) {
        for (let qi = 0; qi < C.quiz.length; qi++) {
          const q = C.quiz[qi], qs = getQS(c, x);
          qs.cur = qi; qs.done = false; qs.ans = []; qs.ans[qi] = (quizView(q).ci + 1) % q.opts.length; qs.v = 2;
          if (q.hint) { qs.hints = {}; qs.hints[qi] = true; }
          await show('quiz');
          out.push(['quiz, question ' + (qi + 1), document.querySelector('#app .quiz-feedback') ? runScan(app()) : ['not shown']]);
        }
        delete state.quizState[k];
      }
      if (st.indexOf('problem') >= 0) {
        const n = C.problem.steps.length;
        let ps = getPS(c, x); ps.done = false; ps.idx = n - 1; ps.solved = []; ps.feedback = []; ps.hints = Array(n).fill(2);
        await show('problem');
        out.push(['problem, hints', document.querySelectorAll('#app .hint-box').length >= n ? runScan(app()) : ['not shown']]);
        ps = getPS(c, x); ps.done = false; ps.idx = n - 1; ps.solved = Array(n).fill(true); ps.feedback = []; ps.hints = [];
        await show('problem');
        out.push(['problem, solved', document.querySelectorAll('#app .step-fb.ok').length === n ? runScan(app()) : ['not shown']]);
        delete state.problemState[k];
      }
      return out;
    }, [ch.id, se, SCAN]);
    views.forEach(([view, hits]) => { further++; hits.forEach(h => { const k = `${ch.id}.${se}/${view}`; (bad[k] = bad[k] || []).push(h); }); });
  }
  const keys = Object.keys(bad);
  const total = keys.reduce((a, k) => a + bad[k].length, 0);
  const of = (re) => keys.reduce((a, k) => a + bad[k].filter(h => re.test(h)).length, 0);
  const split = of(/^split:/), prefix = of(/^prefix/), star = of(/^star:/), unread = of(/^unread:/), stacked = of(/^tip:/), name = of(/^name:/), unseen = of(/^not shown$/), notip = of(/^no tip$/);
  console.log(`   ${scanned} tab-renders scanned` + (ONLY.length ? ` (${ONLY.join(', ')})` : ''));
  if (further) console.log(`   ${further} further views of the Academy's lessons (each quiz question answered, a problem's hints, its steps solved), ${tips} simulations with their tip shown`);
  if (total) {
    console.log(`   ${total} misordered formulas in ${keys.length} places, first few:`);
    keys.slice(0, 12).forEach(k => console.log(`      ${k}: ${[...new Set(bad[k])].slice(0, 4).map(x => JSON.stringify(x)).join(', ')}`));
  }
  // (also with a filter: a name that fits no chapter, such as a lesson's key, scans nothing and must not pass)
  t('the walk scanned the lessons', scanned > 0, true);
  t('no formula renders right-to-left', total - split - prefix - star - unread - stacked - name - unseen - notip, 0);
  t('no relation split over two elements renders right-to-left', split, 0);
  t('no √, ∑ or × is left out of its operand\'s run in a Hebrew line', prefix, 0);
  t('no conjugate\'s star is set apart from its letter', star, 0);
  if (K.ON) {
    t('no formula is drawn as its red source (one KaTeX could not read)', unread, 0);
    t('no formula of a simulation\'s tip is stacked into a column', stacked, 0);
    t('every formula has a name for a screen reader: a line of text, and no source', name, 0);
  }
  if (chapters.some(c => c.acad)) {
    t('every fold and every further view of an Academy lesson was open when it was scanned', unseen, 0);
    t('every Academy simulation was scanned with its first-visit tip shown', notip, 0);
    if (!K.ON) console.log('   (a formula KaTeX could not read and the formulas of a tip are looked for with KATEX=local)');
  }
  await b.close();
  console.log(fail ? `\n❌ ${fail} FAILED` : '\n✅ ALL MATHS READS LEFT TO RIGHT');
  process.exit(fail ? 1 : 0);
})();
