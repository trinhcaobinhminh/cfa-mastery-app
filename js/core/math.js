window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function (App) {
  'use strict';

  var SYMBOLS = {
    sigma: '&sigma;', Sigma: '&Sigma;',
    mu: '&mu;', beta: '&beta;', alpha: '&alpha;',
    rho: '&rho;', lambda: '&lambda;', Lambda: '&Lambda;',
    theta: '&theta;', gamma: '&gamma;', Gamma: '&Gamma;',
    delta: '&delta;', Delta: '&Delta;',
    pi: '&pi;', epsilon: '&epsilon;', varepsilon: '&epsilon;',
    phi: '&phi;', Phi: '&Phi;', omega: '&omega;', Omega: '&Omega;',
    tau: '&tau;', eta: '&eta;', kappa: '&kappa;', nu: '&nu;', chi: '&chi;',
    times: '<span class="math-op">&times;</span>',
    cdot: '<span class="math-op">&middot;</span>',
    div: '<span class="math-op">&divide;</span>',
    pm: '<span class="math-op">&plusmn;</span>',
    mp: '<span class="math-op">&#8723;</span>',
    le: '<span class="math-op">&le;</span>',
    leq: '<span class="math-op">&le;</span>',
    ge: '<span class="math-op">&ge;</span>',
    geq: '<span class="math-op">&ge;</span>',
    neq: '<span class="math-op">&ne;</span>',
    ne: '<span class="math-op">&ne;</span>',
    approx: '<span class="math-op">&approx;</span>',
    equiv: '<span class="math-op">&equiv;</span>',
    sim: '<span class="math-op">&sim;</span>',
    propto: '<span class="math-op">&prop;</span>',
    to: '<span class="math-op">&rarr;</span>',
    rightarrow: '<span class="math-op">&rarr;</span>',
    Rightarrow: '<span class="math-op">&rArr;</span>',
    implies: '<span class="math-op">&rArr;</span>',
    leftrightarrow: '<span class="math-op">&harr;</span>',
    iff: '<span class="math-op">&hArr;</span>',
    uparrow: '<span class="math-op">&uarr;</span>',
    downarrow: '<span class="math-op">&darr;</span>',
    Uparrow: '<span class="math-op">&uArr;</span>',
    Downarrow: '<span class="math-op">&dArr;</span>',
    land: '<span class="math-op">&and;</span>',
    lor: '<span class="math-op">&or;</span>',
    in: '<span class="math-op">&isin;</span>',
    notin: '<span class="math-op">&notin;</span>',
    subset: '<span class="math-op">&sub;</span>',
    subseteq: '<span class="math-op">&sube;</span>',
    supset: '<span class="math-op">&sup;</span>',
    cup: '<span class="math-op">&cup;</span>',
    cap: '<span class="math-op">&cap;</span>',
    forall: '&forall;',
    exists: '&exist;',
    infty: '&infin;',
    partial: '&part;',
    cdots: '&hellip;',
    ldots: '&hellip;',
    dots: '&hellip;'
  };

  var SPOKEN_SYMBOLS = {
    sigma: 'sigma', Sigma: 'sum',
    mu: 'mu', beta: 'beta', alpha: 'alpha',
    rho: 'rho', lambda: 'lambda', Lambda: 'lambda',
    theta: 'theta', gamma: 'gamma', Gamma: 'gamma',
    delta: 'delta', Delta: 'change in',
    pi: 'pi', epsilon: 'epsilon', varepsilon: 'epsilon',
    phi: 'phi', Phi: 'standard normal', omega: 'omega', Omega: 'omega',
    tau: 'tau', eta: 'eta', kappa: 'kappa', nu: 'nu', chi: 'chi',
    times: 'times', cdot: 'times', div: 'divided by',
    pm: 'plus or minus', mp: 'minus or plus',
    le: 'less than or equal to', leq: 'less than or equal to',
    ge: 'greater than or equal to', geq: 'greater than or equal to',
    neq: 'not equal to', ne: 'not equal to',
    approx: 'approximately equal to', equiv: 'equivalent to', sim: 'distributed as',
    propto: 'proportional to',
    to: 'approaches', rightarrow: 'implies', Rightarrow: 'implies', implies: 'implies',
    leftrightarrow: 'if and only if', iff: 'if and only if',
    uparrow: 'increases', downarrow: 'decreases',
    Uparrow: 'strongly increases', Downarrow: 'strongly decreases',
    land: 'and', lor: 'or',
    in: 'in', notin: 'not in',
    subset: 'subset of', subseteq: 'subset or equal to', supset: 'superset of',
    cup: 'union', cap: 'intersection',
    forall: 'for all', exists: 'there exists',
    infty: 'infinity', partial: 'partial derivative',
    cdots: 'and so on', ldots: 'and so on', dots: 'and so on'
  };

  var FUNCTIONS = {
    ln: 'ln', log: 'log', exp: 'exp', max: 'max', min: 'min',
    sin: 'sin', cos: 'cos', tan: 'tan', lim: 'lim', argmax: 'arg max', argmin: 'arg min'
  };

  var BIG_OPS = {
    sum: { html: '&sum;', spoken: 'sum' },
    prod: { html: '&prod;', spoken: 'product' },
    int: { html: '&int;', spoken: 'integral' }
  };

  function escapeHTML(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }

  function skipSpaces(s, i) {
    while (i < s.length && (s[i] === ' ' || s[i] === '\t' || s[i] === '\n' || s[i] === '\r')) i++;
    return i;
  }

  function readCommand(s, i) {
    // s[i] === '\\'
    if (i + 1 >= s.length) return { cmd: '', next: i + 1 };
    var ch = s[i + 1];
    if (!/[a-zA-Z]/.test(ch)) {
      return { cmd: ch, next: i + 2 };
    }
    var j = i + 1;
    while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
    return { cmd: s.slice(i + 1, j), next: j };
  }

  function readGroup(s, i) {
    i = skipSpaces(s, i);
    if (i >= s.length) return { content: '', next: i };
    if (s[i] === '{') {
      var depth = 1;
      var j = i + 1;
      while (j < s.length && depth > 0) {
        if (s[j] === '\\' && j + 1 < s.length) {
          j += 2;
          continue;
        }
        if (s[j] === '{') depth++;
        else if (s[j] === '}') depth--;
        j++;
      }
      var end = depth === 0 ? j - 1 : j;
      return { content: s.slice(i + 1, end), next: j };
    }
    if (s[i] === '\\') {
      var c = readCommand(s, i);
      return { content: s.slice(i, c.next), next: c.next };
    }
    return { content: s[i], next: i + 1 };
  }

  function readOptionalBracket(s, i) {
    i = skipSpaces(s, i);
    if (s[i] !== '[') return null;
    var depth = 1;
    var j = i + 1;
    while (j < s.length && depth > 0) {
      if (s[j] === '[') depth++;
      else if (s[j] === ']') depth--;
      j++;
    }
    return { content: s.slice(i + 1, j - 1), next: j };
  }

  function parseToHTML(tex) {
    var out = '';
    var i = 0;
    var len = tex.length;

    while (i < len) {
      var ch = tex[i];

      if (ch === '\\') {
        var c = readCommand(tex, i);
        var cmd = c.cmd;
        i = c.next;

        if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
          var numG = readGroup(tex, i);
          var denG = readGroup(tex, numG.next);
          i = denG.next;
          out += '<span class="math-frac"><span class="math-num">' + parseToHTML(numG.content) +
            '</span><span class="math-den">' + parseToHTML(denG.content) + '</span></span>';
          continue;
        }

        if (cmd === 'sqrt') {
          var opt = readOptionalBracket(tex, i);
          if (opt) i = opt.next;
          var radG = readGroup(tex, i);
          i = radG.next;
          var rootPrefix = opt ? '<sup class="math-sup">' + parseToHTML(opt.content) + '</sup>' : '';
          out += '<span class="math-sqrt">' + rootPrefix +
            '<span class="math-sqrt-sign">&radic;</span><span class="math-radicand">' +
            parseToHTML(radG.content) + '</span></span>';
          continue;
        }

        if (cmd === 'text' || cmd === 'mathrm' || cmd === 'operatorname') {
          var tG = readGroup(tex, i);
          i = tG.next;
          out += '<span class="math-text">' + escapeHTML(tG.content) + '</span>';
          continue;
        }

        if (cmd === 'mathbf' || cmd === 'textbf' || cmd === 'boldsymbol') {
          var bG = readGroup(tex, i);
          i = bG.next;
          out += '<strong class="math-bold">' + parseToHTML(bG.content) + '</strong>';
          continue;
        }

        if (cmd === 'bar' || cmd === 'overline') {
          var barG = readGroup(tex, i);
          i = barG.next;
          out += '<span class="math-bar">' + parseToHTML(barG.content) + '</span>';
          continue;
        }

        if (cmd === 'hat' || cmd === 'widehat') {
          var hatG = readGroup(tex, i);
          i = hatG.next;
          out += '<span class="math-hat">' + parseToHTML(hatG.content) + '</span>';
          continue;
        }

        if (cmd === 'left' || cmd === 'right') {
          i = skipSpaces(tex, i);
          if (i < len) {
            if (tex[i] === '.') {
              i++;
            } else if (tex[i] === '\\') {
              var delim = readCommand(tex, i);
              i = delim.next;
              if (delim.cmd === '{' || delim.cmd === '}' || delim.cmd === '|') {
                out += '<span class="math-paren">' + escapeHTML(delim.cmd) + '</span>';
              } else if (SYMBOLS[delim.cmd]) {
                out += SYMBOLS[delim.cmd];
              }
            } else {
              out += '<span class="math-paren">' + escapeHTML(tex[i]) + '</span>';
              i++;
            }
          }
          continue;
        }

        if (BIG_OPS[cmd]) {
          var subHtml = '';
          var supHtml = '';
          for (var pass = 0; pass < 2; pass++) {
            var nextIdx = skipSpaces(tex, i);
            if (tex[nextIdx] === '_') {
              var sg = readGroup(tex, nextIdx + 1);
              subHtml = parseToHTML(sg.content);
              i = sg.next;
            } else if (tex[nextIdx] === '^') {
              var ug = readGroup(tex, nextIdx + 1);
              supHtml = parseToHTML(ug.content);
              i = ug.next;
            }
          }
          if (subHtml || supHtml) {
            out += '<span class="math-lim">' +
              (supHtml ? '<span class="math-lim-sup">' + supHtml + '</span>' : '') +
              '<span class="math-lim-op">' + BIG_OPS[cmd].html + '</span>' +
              (subHtml ? '<span class="math-lim-sub">' + subHtml + '</span>' : '') +
              '</span>';
          } else {
            out += '<span class="math-lim-op">' + BIG_OPS[cmd].html + '</span>';
          }
          continue;
        }

        if (FUNCTIONS[cmd]) {
          out += '<span class="math-fn">' + FUNCTIONS[cmd] + '</span>';
          continue;
        }

        if (SYMBOLS[cmd]) {
          out += SYMBOLS[cmd];
          continue;
        }

        if (cmd === '%' || cmd === '$' || cmd === '{' || cmd === '}' || cmd === '_' || cmd === '#' || cmd === '&') {
          out += escapeHTML(cmd);
          continue;
        }

        if (cmd === ',' || cmd === ';' || cmd === ':' || cmd === ' ' || cmd === 'quad' || cmd === 'qquad') {
          out += '&nbsp;';
          continue;
        }

        if (cmd === '\\') {
          out += '<br>';
          continue;
        }

        if (cmd === '!' || cmd === 'limits' || cmd === 'displaystyle') {
          continue;
        }

        out += escapeHTML(cmd);
        continue;
      }

      if (ch === '^') {
        var supG = readGroup(tex, i + 1);
        i = supG.next;
        out += '<sup class="math-sup">' + parseToHTML(supG.content) + '</sup>';
        continue;
      }

      if (ch === '_') {
        var subG = readGroup(tex, i + 1);
        i = subG.next;
        out += '<sub class="math-sub">' + parseToHTML(subG.content) + '</sub>';
        continue;
      }

      if (ch === '{') {
        var grp = readGroup(tex, i);
        i = grp.next;
        out += parseToHTML(grp.content);
        continue;
      }

      if (ch === '}') {
        i++;
        continue;
      }

      if (ch === '+' || ch === '-' || ch === '=' || ch === '<' || ch === '>') {
        var opGlyph = ch === '-' ? '&minus;' : escapeHTML(ch);
        out += '<span class="math-op">' + opGlyph + '</span>';
        i++;
        continue;
      }

      out += escapeHTML(ch);
      i++;
    }

    return out;
  }

  function parseToSpoken(tex) {
    var parts = [];
    var i = 0;
    var len = tex.length;

    while (i < len) {
      var ch = tex[i];

      if (ch === '\\') {
        var c = readCommand(tex, i);
        var cmd = c.cmd;
        i = c.next;

        if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
          var nG = readGroup(tex, i);
          var dG = readGroup(tex, nG.next);
          i = dG.next;
          parts.push('(' + parseToSpoken(nG.content) + ') divided by (' + parseToSpoken(dG.content) + ')');
          continue;
        }
        if (cmd === 'sqrt') {
          var opt = readOptionalBracket(tex, i);
          if (opt) i = opt.next;
          var rG = readGroup(tex, i);
          i = rG.next;
          parts.push((opt ? opt.content + 'th root of ' : 'square root of ') + parseToSpoken(rG.content));
          continue;
        }
        if (cmd === 'text' || cmd === 'mathrm' || cmd === 'mathbf' || cmd === 'textbf' || cmd === 'operatorname') {
          var tG = readGroup(tex, i);
          i = tG.next;
          parts.push(tG.content);
          continue;
        }
        if (cmd === 'bar' || cmd === 'overline') {
          var bG = readGroup(tex, i);
          i = bG.next;
          parts.push('mean ' + parseToSpoken(bG.content));
          continue;
        }
        if (cmd === 'hat' || cmd === 'widehat') {
          var hG = readGroup(tex, i);
          i = hG.next;
          parts.push('estimated ' + parseToSpoken(hG.content));
          continue;
        }
        if (cmd === 'left' || cmd === 'right') {
          i = skipSpaces(tex, i);
          if (i < len && tex[i] === '.') i++;
          continue;
        }
        if (BIG_OPS[cmd]) {
          parts.push(BIG_OPS[cmd].spoken);
          continue;
        }
        if (FUNCTIONS[cmd]) {
          parts.push(FUNCTIONS[cmd]);
          continue;
        }
        if (SPOKEN_SYMBOLS[cmd]) {
          parts.push(SPOKEN_SYMBOLS[cmd]);
          continue;
        }
        if (cmd === '%') { parts.push('percent'); continue; }
        if (cmd === '$') { parts.push('dollars'); continue; }
        continue;
      }

      if (ch === '^') {
        var supG = readGroup(tex, i + 1);
        i = supG.next;
        var sv = parseToSpoken(supG.content).trim();
        if (sv === '2') parts.push('squared');
        else if (sv === '3') parts.push('cubed');
        else parts.push('to the power of ' + sv);
        continue;
      }

      if (ch === '_') {
        var subG = readGroup(tex, i + 1);
        i = subG.next;
        parts.push('sub ' + parseToSpoken(subG.content));
        continue;
      }

      if (ch === '{') {
        var grp = readGroup(tex, i);
        i = grp.next;
        parts.push(parseToSpoken(grp.content));
        continue;
      }

      if (ch === '}') { i++; continue; }
      if (ch === '=') { parts.push('equals'); i++; continue; }
      if (ch === '+') { parts.push('plus'); i++; continue; }
      if (ch === '-') { parts.push('minus'); i++; continue; }
      if (ch === '*') { parts.push('times'); i++; continue; }

      parts.push(ch);
      i++;
    }

    return parts.join(' ').replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim();
  }

  function toSpoken(tex) {
    if (!tex) return '';
    var cleaned = String(tex).replace(/^\$\$|\$\$$/g, '').replace(/^\$|\$$/g, '').trim();
    return parseToSpoken(cleaned);
  }

  function renderTeX(tex, displayMode) {
    var raw = String(tex == null ? '' : tex).trim();
    if (!raw) return '';
    var html = parseToHTML(raw);
    var spoken = escapeHTML(toSpoken(raw));
    var tag = displayMode ? 'div' : 'span';
    var cls = displayMode ? 'math-block' : 'math-inline';
    return '<' + tag + ' class="' + cls + '" data-spoken="' + spoken + '" aria-label="' + spoken + '">' + html + '</' + tag + '>';
  }

  // Distinguish genuine inline math ($r_f + \beta$) from currency prose ($1,000 and $60)
  function looksLikeCurrencySpan(inner) {
    if (!inner || inner.indexOf('\n') !== -1) return true;
    if (inner[0] === ' ' || inner[inner.length - 1] === ' ') return true;
    if (/^\d[\d,.]*\s+[a-zA-ZÀ-ỹ]{2,}/.test(inner) && !/[\\^_=]/.test(inner)) {
      return true;
    }
    return false;
  }

  function formatProseEscaped(escapedText) {
    if (!escapedText) return '';
    var s = escapedText;
    // Bold: **...**
    s = s.replace(/\*\*((?:(?!\*\*|\r|\n).)+?)\*\*/g, '<strong>$1</strong>');
    // Italic: *...* (non-whitespace edges so multiplication like "2 * 3" is untouched)
    s = s.replace(/(^|[^*])\*([^\s*](?:[^*\r\n]*?[^\s*])?)\*(?!\*)/g, '$1<em>$2</em>');
    // Line breaks
    s = s.replace(/\r?\n/g, '<br>');
    return s;
  }

  function render(str) {
    if (str == null) return '';
    var s = String(str);
    if (!s) return '';

    // If caller passed a raw bare LaTeX formula (no $ delimiters) containing LaTeX commands
    if (s.indexOf('$') === -1 && s.indexOf('\\(') === -1 && s.indexOf('\\[') === -1) {
      if (/\\(frac|dfrac|tfrac|sqrt|sum|prod|int|sigma|Sigma|mu|beta|alpha|rho|lambda|theta|gamma|delta|Delta|pi|epsilon|chi|times|cdot|pm|le|leq|ge|geq|neq|approx|to|Rightarrow|implies|iff|uparrow|downarrow|land|lor|in|subset|infty|left|bar|hat|text|mathbf|mathrm)\b/.test(s)) {
        return renderTeX(s, false);
      }
      return formatProseEscaped(escapeHTML(s));
    }

    var mathSlots = [];
    var out = '';
    var i = 0;
    var n = s.length;

    function pushMath(html) {
      var idx = mathSlots.length;
      mathSlots.push(html);
      return '\u0000M' + idx + '\u0000';
    }

    while (i < n) {
      // Escaped literal dollar sign outside math
      if (s[i] === '\\' && s[i + 1] === '$') {
        out += '$';
        i += 2;
        continue;
      }

      // Display math: $$ ... $$
      if (s[i] === '$' && s[i + 1] === '$') {
        var endD = s.indexOf('$$', i + 2);
        if (endD !== -1) {
          out += pushMath(renderTeX(s.slice(i + 2, endD), true));
          i = endD + 2;
          continue;
        }
      }

      // Display math: \[ ... \]
      if (s[i] === '\\' && s[i + 1] === '[') {
        var endB = s.indexOf('\\]', i + 2);
        if (endB !== -1) {
          out += pushMath(renderTeX(s.slice(i + 2, endB), true));
          i = endB + 2;
          continue;
        }
      }

      // Inline math: \( ... \)
      if (s[i] === '\\' && s[i + 1] === '(') {
        var endP = s.indexOf('\\)', i + 2);
        if (endP !== -1) {
          out += pushMath(renderTeX(s.slice(i + 2, endP), false));
          i = endP + 2;
          continue;
        }
      }

      // Inline math: $ ... $
      if (s[i] === '$' && s[i + 1] !== '$') {
        var j = i + 1;
        var found = -1;
        while (j < n) {
          if (s[j] === '\\' && j + 1 < n) {
            j += 2;
            continue;
          }
          if (s[j] === '$') {
            found = j;
            break;
          }
          j++;
        }
        if (found !== -1) {
          var inner = s.slice(i + 1, found);
          if (!looksLikeCurrencySpan(inner)) {
            out += pushMath(renderTeX(inner, false));
            i = found + 1;
            continue;
          }
        }
      }

      // Regular text character (HTML escaped)
      out += escapeHTML(s[i]);
      i++;
    }

    var formatted = formatProseEscaped(out);
    if (mathSlots.length === 0) return formatted;

    return formatted.replace(/\u0000M(\d+)\u0000/g, function (_, idx) {
      return mathSlots[Number(idx)] || '';
    });
  }

  App.Core.Math = {
    render: render,
    renderTeX: renderTeX,
    toSpoken: toSpoken,
    escapeHTML: escapeHTML
  };
})(window.CFAMastery);
