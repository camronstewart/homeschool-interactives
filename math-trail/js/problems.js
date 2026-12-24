/* Math Trail — Age 8 Self-Paced Math Problem Generator
 * Modes:
 *  - mult: Multiplication Camp (2-12, visual dot array hints)
 *  - frac: Fraction Trail (visual pie/bar fractions, equivalents, comparing, same-denominator adding)
 *  - mental: Mental Math Sprint (2-digit +/-, make 100, skip counting, missing numbers)
 */
(function (global) {
  'use strict';

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function fracHtml(n, d) {
    return '<span class="frac-inline"><span class="fn">' + n + '</span><span class="fd">' + d + '</span></span>';
  }

  function makeBarHtml(n, d, label, altColor) {
    let segs = '';
    for (let i = 0; i < d; i++) {
      const cls = i < n ? (altColor ? 'frac-seg filled-b' : 'frac-seg filled') : 'frac-seg';
      segs += '<div class="' + cls + '"></div>';
    }
    return (
      '<div class="frac-bar-wrap">' +
        (label ? '<div class="frac-bar-label">' + label + '</div>' : '') +
        '<div class="frac-bar" aria-label="' + n + ' out of ' + d + ' parts shaded">' + segs + '</div>' +
      '</div>'
    );
  }

  function makePieHtml(n, d) {
    const r = 42, cx = 50, cy = 50;
    let paths = '';
    for (let i = 0; i < d; i++) {
      const a0 = (i / d) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((i + 1) / d) * Math.PI * 2 - Math.PI / 2;
      const x0 = (cx + r * Math.cos(a0)).toFixed(2);
      const y0 = (cy + r * Math.sin(a0)).toFixed(2);
      const x1 = (cx + r * Math.cos(a1)).toFixed(2);
      const y1 = (cy + r * Math.sin(a1)).toFixed(2);
      const large = (a1 - a0) > Math.PI ? 1 : 0;
      const fill = i < n ? '#cf6234' : '#fffaf0';
      paths += '<path d="M ' + cx + ' ' + cy + ' L ' + x0 + ' ' + y0 + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1 + ' ' + y1 + ' Z" fill="' + fill + '" stroke="#5c3c1e" stroke-width="2.2"/>';
    }
    return '<svg class="frac-pie-svg" viewBox="0 0 100 100" aria-label="' + n + ' out of ' + d + ' slices shaded">' + paths + '</svg>';
  }

  function makeArrayHtml(rows, cols) {
    let dots = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dots += '<span class="array-dot' + (r % 2 === 1 ? ' alt-row' : '') + '"></span>';
      }
    }
    return '<div class="array-grid" style="grid-template-columns: repeat(' + cols + ', 11px);">' + dots + '</div>';
  }

  function uniqueNumericChoices(answer, candidates) {
    const set = new Set([answer]);
    const list = [answer];
    for (const c of candidates) {
      if (Number.isInteger(c) && c > 0 && !set.has(c)) {
        set.add(c);
        list.push(c);
      }
      if (list.length === 4) break;
    }
    let offset = 1;
    while (list.length < 4) {
      const c = answer + (offset % 2 === 0 ? offset : -offset);
      if (c > 0 && !set.has(c)) {
        set.add(c);
        list.push(c);
      }
      offset++;
    }
    return shuffle(list).map(function (v) {
      return { value: String(v), html: String(v) };
    });
  }

  /* 1. MULTIPLICATION CAMP (2..12) */
  let lastMultKey = '';
  function genMult() {
    let a, b, key;
    for (let i = 0; i < 10; i++) {
      a = randInt(2, 12);
      b = randInt(2, 12);
      key = a + 'x' + b;
      if (key !== lastMultKey) break;
    }
    lastMultKey = key;
    const ans = a * b;

    const candidates = shuffle([
      a * (b + 1),
      a * (b - 1),
      (a + 1) * b,
      (a - 1) * b,
      ans + 2,
      ans - 2,
      ans + 10,
    ]);

    const rows = Math.min(a, b);
    const cols = Math.max(a, b);
    let clueText;
    if (cols > 5) {
      const part1 = rows * 5;
      const part2 = rows * (cols - 5);
      clueText = rows + ' rows of ' + cols + ': try (' + rows + ' × 5 = ' + part1 + ') + (' + rows + ' × ' + (cols - 5) + ' = ' + part2 + ').';
    } else {
      clueText = 'Count ' + rows + ' equal rows of ' + cols + ' trail pinecones below!';
    }

    return {
      mode: 'mult',
      sub: 'Find the product to light the next lantern:',
      promptHtml: a + ' &times; ' + b + ' = ?',
      visualHtml: '',
      answer: String(ans),
      choices: uniqueNumericChoices(ans, candidates),
      clueText: clueText,
      clueVisualHtml: makeArrayHtml(rows, cols),
    };
  }

  /* 2. FRACTION TRAIL */
  let fracSubIdx = 0;
  function genFrac() {
    const type = fracSubIdx % 4;
    fracSubIdx++;

    if (type === 0) {
      // Visual identify (pie or bar)
      const pairs = [
        [1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5],[1,6],[5,6],[3,8],[5,8],[7,8]
      ];
      const pair = pick(pairs);
      const n = pair[0], d = pair[1];
      const ans = n + '/' + d;
      const usePie = Math.random() < 0.5;
      const wrongPool = [
        (d - n) + '/' + d,
        n + '/' + (d + 1),
        Math.max(1, n - 1) + '/' + d,
        Math.min(d, n + 1) + '/' + d,
        d + '/' + n,
        '1/' + d,
      ];
      const set = new Set([ans]);
      const opts = [{ value: ans, html: fracHtml(n, d) }];
      for (const w of shuffle(wrongPool)) {
        const parts = w.split('/').map(Number);
        if (parts[0] > 0 && parts[0] <= parts[1] && !set.has(w)) {
          set.add(w);
          opts.push({ value: w, html: fracHtml(parts[0], parts[1]) });
        }
        if (opts.length === 4) break;
      }
      while (opts.length < 4) {
        const p = pick(pairs);
        const w = p[0] + '/' + p[1];
        if (!set.has(w)) { set.add(w); opts.push({ value: w, html: fracHtml(p[0], p[1]) }); }
      }
      return {
        mode: 'frac',
        sub: 'What fraction of this trail marker is shaded?',
        promptHtml: 'Read the shaded fraction',
        visualHtml: usePie ? makePieHtml(n, d) : makeBarHtml(n, d, '', false),
        answer: ans,
        choices: shuffle(opts),
        clueText: 'Count the shaded parts for the top number (' + n + '), and ALL equal parts for the bottom number (' + d + ').',
        clueVisualHtml: '',
      };
    }

    if (type === 1) {
      // Equivalent fractions
      const eqs = [
        { n1: 1, d1: 2, n2: 2, d2: 4 },
        { n1: 1, d1: 2, n2: 3, d2: 6 },
        { n1: 1, d1: 2, n2: 4, d2: 8 },
        { n1: 1, d1: 3, n2: 2, d2: 6 },
        { n1: 2, d1: 3, n2: 4, d2: 6 },
        { n1: 1, d1: 4, n2: 2, d2: 8 },
        { n1: 3, d1: 4, n2: 6, d2: 8 },
        { n1: 2, d1: 5, n2: 4, d2: 10 },
      ];
      const eq = pick(eqs);
      const ans = eq.n2 + '/' + eq.d2;
      const mult = eq.d2 / eq.d1;
      const wrongCandidates = [
        (eq.n2 + 1) + '/' + eq.d2,
        Math.max(1, eq.n2 - 1) + '/' + eq.d2,
        eq.n1 + '/' + eq.d2,
        eq.n2 + '/' + (eq.d2 + 2),
        (eq.d2 - eq.n2) + '/' + eq.d2,
      ];
      const set = new Set([ans]);
      const opts = [{ value: ans, html: fracHtml(eq.n2, eq.d2) }];
      for (const w of shuffle(wrongCandidates)) {
        const parts = w.split('/').map(Number);
        if (parts[0] > 0 && parts[0] < parts[1] && !set.has(w) && parts[0] / parts[1] !== eq.n1 / eq.d1) {
          set.add(w);
          opts.push({ value: w, html: fracHtml(parts[0], parts[1]) });
        }
        if (opts.length === 4) break;
      }
      return {
        mode: 'frac',
        sub: 'Find the equivalent fraction with ' + eq.d2 + ' equal parts:',
        promptHtml: fracHtml(eq.n1, eq.d1) + ' = ?',
        visualHtml: makeBarHtml(eq.n1, eq.d1, eq.n1 + '/' + eq.d1, false),
        answer: ans,
        choices: shuffle(opts),
        clueText: 'Multiply both top and bottom by ' + mult + ', or match the same shaded length below!',
        clueVisualHtml: makeBarHtml(eq.n2, eq.d2, '? / ' + eq.d2, true),
      };
    }

    if (type === 2) {
      // Compare fractions
      const pairs = [
        { a: [3, 4], b: [1, 2] },
        { a: [2, 3], b: [1, 3] },
        { a: [1, 3], b: [1, 5] },
        { a: [5, 8], b: [3, 8] },
        { a: [4, 5], b: [2, 5] },
        { a: [1, 2], b: [1, 4] },
        { a: [5, 6], b: [2, 6] },
        { a: [1, 4], b: [1, 6] },
      ];
      const p = pick(pairs);
      const swap = Math.random() < 0.5;
      const left = swap ? p.b : p.a;
      const right = swap ? p.a : p.b;
      const leftVal = left[0] / left[1];
      const rightVal = right[0] / right[1];
      const winner = leftVal > rightVal ? left : right;
      const ans = winner[0] + '/' + winner[1];
      const other = leftVal > rightVal ? right : left;
      const opts = shuffle([
        { value: ans, html: fracHtml(winner[0], winner[1]) },
        { value: other[0] + '/' + other[1], html: fracHtml(other[0], other[1]) },
        { value: 'equal', html: 'Equal' },
        { value: '1', html: '1 Whole' },
      ]);
      return {
        mode: 'frac',
        sub: 'Compare the two trail bars — which fraction is greater?',
        promptHtml: fracHtml(left[0], left[1]) + ' &nbsp;or&nbsp; ' + fracHtml(right[0], right[1]) + ' ?',
        visualHtml:
          makeBarHtml(left[0], left[1], left[0] + '/' + left[1], false) +
          makeBarHtml(right[0], right[1], right[0] + '/' + right[1], true),
        answer: ans,
        choices: opts,
        clueText: 'Look at which shaded trail bar stretches farther to the right!',
        clueVisualHtml: '',
      };
    }

    // Type 3: Same-denominator addition
    const denoms = [4, 5, 6, 8, 10];
    const d = pick(denoms);
    const n1 = randInt(1, d - 2);
    const n2 = randInt(1, d - n1);
    const sum = n1 + n2;
    const ans = sum + '/' + d;
    const wrong = [
      (sum + 1) + '/' + d,
      Math.max(1, sum - 1) + '/' + d,
      sum + '/' + (d * 2),
      Math.min(d, sum + 2) + '/' + d,
    ];
    const set = new Set([ans]);
    const opts = [{ value: ans, html: fracHtml(sum, d) }];
    for (const w of shuffle(wrong)) {
      const parts = w.split('/').map(Number);
      if (parts[0] > 0 && !set.has(w)) {
        set.add(w);
        opts.push({ value: w, html: fracHtml(parts[0], parts[1]) });
      }
      if (opts.length === 4) break;
    }
    return {
      mode: 'frac',
      sub: 'Add the two trail legs with the same denominator:',
      promptHtml: fracHtml(n1, d) + ' + ' + fracHtml(n2, d) + ' = ?',
      visualHtml: makeBarHtml(n1, d, 'First leg: ' + n1 + '/' + d, false),
      answer: ans,
      choices: shuffle(opts),
      clueText: 'When the bottom numbers match, keep ' + d + ' on the bottom and add the tops: ' + n1 + ' + ' + n2 + '.',
      clueVisualHtml: makeBarHtml(sum, d, 'Combined trail', true),
    };
  }

  /* 3. MENTAL MATH SPRINT */
  let mentalSubIdx = 0;
  function genMental() {
    const type = mentalSubIdx % 5;
    mentalSubIdx++;

    if (type === 0) {
      // 2-digit addition
      const a = randInt(18, 68);
      const b = randInt(14, 39);
      const ans = a + b;
      const tensA = Math.floor(a / 10) * 10, onesA = a % 10;
      const tensB = Math.floor(b / 10) * 10, onesB = b % 10;
      return {
        mode: 'mental',
        sub: 'Add mentally — break into tens and ones:',
        promptHtml: a + ' + ' + b + ' = ?',
        visualHtml: '',
        answer: String(ans),
        choices: uniqueNumericChoices(ans, [ans + 10, ans - 10, ans + 1, ans - 1, ans + 2]),
        clueText: 'Add tens first (' + tensA + ' + ' + tensB + ' = ' + (tensA + tensB) + '), then add ones (' + onesA + ' + ' + onesB + ' = ' + (onesA + onesB) + ').',
        clueVisualHtml: '',
      };
    }

    if (type === 1) {
      // 2-digit subtraction
      const a = randInt(45, 94);
      const b = randInt(16, a - 12);
      const ans = a - b;
      const tensB = Math.floor(b / 10) * 10, onesB = b % 10;
      return {
        mode: 'mental',
        sub: 'Subtract mentally in two smooth jumps:',
        promptHtml: a + ' &minus; ' + b + ' = ?',
        visualHtml: '',
        answer: String(ans),
        choices: uniqueNumericChoices(ans, [ans + 10, ans - 10, ans + 2, ans - 2, ans + 1]),
        clueText: 'Start at ' + a + ', subtract ' + tensB + ' to get ' + (a - tensB) + ', then subtract ' + onesB + '.',
        clueVisualHtml: '',
      };
    }

    if (type === 2) {
      // Make 100
      const a = randInt(17, 86);
      const ans = 100 - a;
      const nextTen = Math.ceil(a / 10) * 10;
      const toTen = nextTen - a;
      const remTens = 100 - nextTen;
      return {
        mode: 'mental',
        sub: 'Make 100 to pack the trail supplies:',
        promptHtml: a + ' + ? = 100',
        visualHtml: '',
        answer: String(ans),
        choices: uniqueNumericChoices(ans, [ans + 10, ans - 10, ans + 1, ans - 1, 100 - (a - 10)]),
        clueText: toTen > 0
          ? 'Jump to the next ten: ' + a + ' + ' + toTen + ' = ' + nextTen + ', then add ' + remTens + ' more to reach 100!'
          : 'Count by tens from ' + a + ' up to 100.',
        clueVisualHtml: '',
      };
    }

    if (type === 3) {
      // Skip counting pattern
      const step = pick([3, 4, 6, 7, 8, 9, 12, 15, 25]);
      const start = step * randInt(1, 5);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      const ans = start + step * 4;
      return {
        mode: 'mental',
        sub: 'Follow the trail markers — what comes next?',
        promptHtml: seq.join(', ') + ', ?',
        visualHtml: '',
        answer: String(ans),
        choices: uniqueNumericChoices(ans, [ans + step, ans - step, ans + 2, ans - 2, ans + 1]),
        clueText: 'Each marker jumps forward by +' + step + '. Add ' + step + ' to ' + seq[3] + '!',
        clueVisualHtml: '',
      };
    }

    // Type 4: Missing number trail puzzle
    const ans = randInt(14, 48);
    const addend = randInt(12, 36);
    const total = ans + addend;
    return {
      mode: 'mental',
      sub: 'Find the missing trail number:',
      promptHtml: '? + ' + addend + ' = ' + total,
      visualHtml: '',
      answer: String(ans),
      choices: uniqueNumericChoices(ans, [ans + 10, ans - 10, ans + 2, ans - 2, total + addend]),
      clueText: 'Think backwards! Start at ' + total + ' and subtract ' + addend + ' to find the missing number.',
      clueVisualHtml: '',
    };
  }

  function generate(mode) {
    if (mode === 'frac') return genFrac();
    if (mode === 'mental') return genMental();
    return genMult();
  }

  global.MathTrailProblems = {
    generate: generate,
  };
})(window);
