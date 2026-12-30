window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function () {
  'use strict';

  var activeLabId = 'tvm';
  var calcDrawerEl = null;

  var LABS = [
    { id: 'tvm', vi: 'TVM & NPV/IRR', en: 'TVM & NPV/IRR', code: 'QM/CI' },
    { id: 'bonds', vi: 'Trái phiếu & Duration', en: 'Bonds & Duration', code: 'FI' },
    { id: 'portfolio', vi: 'Đường biên hiệu quả', en: 'Efficient Frontier', code: 'PM' },
    { id: 'options', vi: 'BSM & Greeks', en: 'Options BSM & Greeks', code: 'DER' },
    { id: 'equity', vi: 'DDM, H-Model & DuPont', en: 'DDM, H-Model & DuPont', code: 'EQ/FSA' },
    { id: 'ips', vi: 'Phân bổ tài sản IPS', en: 'L3 IPS & Allocation', code: 'AA/PWM' }
  ];

  var labState = {
    tvm: { n: 10, iy: 8, pv: -1000, pmt: 80, fv: 1000, bgn: false, solveFor: 'pv', cfRate: 10, cfs: '-1000, 300, 380, 420, 450' },
    bonds: { face: 1000, coupon: 6, ytm: 7, years: 10, freq: 2, shockBps: 100 },
    portfolio: { r1: 11, s1: 18, r2: 5.5, s2: 7, rho: 0.2, rf: 3.5, w1: 60 },
    options: { type: 'call', s: 100, k: 100, r: 5, q: 1, sigma: 22, t: 0.5 },
    equity: { d0: 2.4, gS: 14, h: 4, gL: 4, r: 9.5, ni: 180, ebt: 240, ebit: 290, rev: 1850, assets: 1400, eq: 650 },
    ips: { wEq: 55, wFi: 30, wAlt: 10, wCash: 5, wealth: 1000000, years: 20, infl: 2.8, corridor: 5, driftEq: 63 }
  };

  function getState() { return window.CFAMastery.Core.State.get(); }
  function lang() { return (getState().prefs && getState().prefs.lang) || 'vi'; }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function icon(name, cls) { return window.CFAMastery.Core.Icons ? window.CFAMastery.Core.Icons.get(name, cls || '') : ''; }
  function fmt(v, d) {
    if (!isFinite(v)) return '—';
    return Number(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function fmtPct(v, d) { return isFinite(v) ? fmt(v * 100, d !== undefined ? d : 2) + '%' : '—'; }

  // ===== Math Helpers =====
  function normPDF(x) { return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI); }

  // Abramowitz & Stegun 26.2.17 (error < 7.5e-8)
  function normCDF(x) {
    var sign = x < 0 ? -1 : 1;
    var ax = Math.abs(x) / Math.sqrt(2);
    var t = 1 / (1 + 0.3275911 * ax);
    var erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
    return 0.5 * (1 + sign * erf);
  }

  function tvmBalance(n, r, pv, pmt, fv, bgn) {
    var type = bgn ? 1 : 0;
    if (Math.abs(r) < 1e-12) return pv + pmt * n + fv;
    var pow = Math.pow(1 + r, n);
    return pv * pow + pmt * (1 + r * type) * ((pow - 1) / r) + fv;
  }

  function solveTVM(p, target) {
    var n = Number(p.n), r = Number(p.iy) / 100, pv = Number(p.pv), pmt = Number(p.pmt), fv = Number(p.fv);
    var type = p.bgn ? 1 : 0;
    if (target === 'fv') {
      if (Math.abs(r) < 1e-12) return -(pv + pmt * n);
      var pow = Math.pow(1 + r, n);
      return -(pv * pow + pmt * (1 + r * type) * ((pow - 1) / r));
    }
    if (target === 'pv') {
      if (Math.abs(r) < 1e-12) return -(pmt * n + fv);
      var pow2 = Math.pow(1 + r, n);
      return -(fv + pmt * (1 + r * type) * ((pow2 - 1) / r)) / pow2;
    }
    if (target === 'pmt') {
      if (Math.abs(r) < 1e-12) return n !== 0 ? -(pv + fv) / n : NaN;
      var pow3 = Math.pow(1 + r, n);
      var denom = (1 + r * type) * ((pow3 - 1) / r);
      return denom !== 0 ? -(pv * pow3 + fv) / denom : NaN;
    }
    if (target === 'n') {
      if (Math.abs(r) < 1e-12) return pmt !== 0 ? -(pv + fv) / pmt : NaN;
      var adj = pmt * (1 + r * type) / r;
      var num = -fv + adj, den = pv + adj;
      if (num / den <= 0) return NaN;
      return Math.log(num / den) / Math.log(1 + r);
    }
    if (target === 'iy') {
      var rate = 0.05;
      for (var i = 0; i < 60; i++) {
        var f = tvmBalance(n, rate, pv, pmt, fv, p.bgn);
        var eps = 1e-6;
        var df = (tvmBalance(n, rate + eps, pv, pmt, fv, p.bgn) - f) / eps;
        if (!isFinite(f) || !isFinite(df) || Math.abs(df) < 1e-14) break;
        var next = rate - f / df;
        if (next <= -0.99 || next > 10 || !isFinite(next)) break;
        if (Math.abs(next - rate) < 1e-9) return next * 100;
        rate = next;
      }
      var lo = -0.95, hi = 2.0, fLo = tvmBalance(n, lo, pv, pmt, fv, p.bgn);
      if (fLo * tvmBalance(n, hi, pv, pmt, fv, p.bgn) > 0) return NaN;
      for (var j = 0; j < 100; j++) {
        var mid = (lo + hi) / 2, fMid = tvmBalance(n, mid, pv, pmt, fv, p.bgn);
        if (Math.abs(fMid) < 1e-8 || (hi - lo) < 1e-9) return mid * 100;
        if (fLo * fMid <= 0) hi = mid; else { lo = mid; fLo = fMid; }
      }
      return ((lo + hi) / 2) * 100;
    }
    return NaN;
  }

  function calcNPV(cfs, r) {
    var total = 0;
    for (var t = 0; t < cfs.length; t++) total += cfs[t] / Math.pow(1 + r, t);
    return total;
  }

  function calcIRR(cfs) {
    if (cfs.length < 2) return NaN;
    if (!cfs.some(function (x) { return x > 0; }) || !cfs.some(function (x) { return x < 0; })) return NaN;
    var r = 0.1;
    for (var i = 0; i < 60; i++) {
      var f = 0, df = 0;
      for (var t = 0; t < cfs.length; t++) {
        var d = Math.pow(1 + r, t);
        f += cfs[t] / d;
        if (t > 0) df -= t * cfs[t] / (d * (1 + r));
      }
      if (Math.abs(df) < 1e-14) break;
      var nr = r - f / df;
      if (!isFinite(nr) || nr <= -0.99 || nr > 10) break;
      if (Math.abs(nr - r) < 1e-9) return nr;
      r = nr;
    }
    var lo = -0.95, hi = 5.0, fLo = calcNPV(cfs, lo);
    if (fLo * calcNPV(cfs, hi) > 0) return NaN;
    for (var j = 0; j < 100; j++) {
      var mid = (lo + hi) / 2, fM = calcNPV(cfs, mid);
      if (Math.abs(fM) < 1e-7) return mid;
      if (fLo * fM <= 0) hi = mid; else { lo = mid; fLo = fM; }
    }
    return (lo + hi) / 2;
  }

  function bondMetrics(face, couponPct, ytmPct, years, freq) {
    var m = Math.max(1, Number(freq) || 2), n = Math.max(1, Math.round(years * m));
    var c = face * (couponPct / 100) / m, y = (ytmPct / 100) / m;
    var price = 0, macNum = 0, convNum = 0;
    for (var t = 1; t <= n; t++) {
      var cf = t === n ? c + face : c;
      var pv = cf / Math.pow(1 + y, t);
      price += pv;
      macNum += (t / m) * pv;
      convNum += t * (t + 1) * pv;
    }
    var macDur = price > 0 ? macNum / price : 0;
    var modDur = macDur / (1 + y);
    var conv = price > 0 ? convNum / (price * m * m * Math.pow(1 + y, 2)) : 0;
    return { price: price, macDur: macDur, modDur: modDur, conv: conv, currentYield: price > 0 ? (face * couponPct / 100) / price : 0 };
  }

  function bsm(type, s, k, rPct, qPct, sigPct, t) {
    var r = rPct / 100, q = qPct / 100, sig = Math.max(0.0001, sigPct / 100), T = Math.max(0.0001, t);
    var sqrtT = Math.sqrt(T);
    var d1 = (Math.log(s / k) + (r - q + 0.5 * sig * sig) * T) / (sig * sqrtT);
    var d2 = d1 - sig * sqrtT;
    var eq = Math.exp(-q * T), er = Math.exp(-r * T);
    var nd1 = normCDF(d1), nd2 = normCDF(d2), n_d1 = normCDF(-d1), n_d2 = normCDF(-d2), pdf = normPDF(d1);
    var call = s * eq * nd1 - k * er * nd2;
    var put = k * er * n_d2 - s * eq * n_d1;
    return {
      call: call, put: put, price: type === 'call' ? call : put, d1: d1, d2: d2,
      delta: type === 'call' ? eq * nd1 : -eq * n_d1,
      gamma: eq * pdf / (s * sig * sqrtT),
      vega: s * eq * pdf * sqrtT / 100,
      theta: type === 'call'
        ? (-s * eq * pdf * sig / (2 * sqrtT) - r * k * er * nd2 + q * s * eq * nd1) / 365
        : (-s * eq * pdf * sig / (2 * sqrtT) + r * k * er * n_d2 - q * s * eq * n_d1) / 365,
      rho: type === 'call' ? k * T * er * nd2 / 100 : -k * T * er * n_d2 / 100,
      eq: eq, er: er
    };
  }

  // ===== Individual Lab Renderers =====
  function renderTVM(el) {
    var p = labState.tvm, l = lang();
    var solved = solveTVM(p, p.solveFor);
    var cfs = String(p.cfs).split(/[,\s]+/).map(Number).filter(function (x) { return isFinite(x); });
    if (!cfs.length) cfs = [-1000, 400, 400, 400];
    var npv = calcNPV(cfs, p.cfRate / 100), irr = calcIRR(cfs);

    var W = 540, H = 210, padL = 44, padR = 24, padT = 24, padB = 34;
    var maxAbs = Math.max.apply(null, cfs.map(Math.abs).concat([1]));
    var midY = padT + (H - padT - padB) / 2, halfH = (H - padT - padB) / 2 - 14;
    var stepX = (W - padL - padR) / Math.max(1, cfs.length), barW = Math.min(44, Math.max(14, stepX * 0.58));
    var bars = cfs.map(function (cf, idx) {
      var x = padL + idx * stepX + (stepX - barW) / 2;
      var h = (Math.abs(cf) / maxAbs) * halfH, y = cf >= 0 ? midY - h : midY;
      return '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + Math.max(2, h) + '" rx="3" fill="' + (cf >= 0 ? 'var(--success)' : 'var(--danger)') + '" />' +
        '<text x="' + (x + barW / 2) + '" y="' + (cf >= 0 ? y - 5 : y + h + 13) + '" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="var(--ink)">' + fmt(cf, 0) + '</text>' +
        '<text x="' + (x + barW / 2) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="var(--ink-muted)">t=' + idx + '</text>';
    }).join('');

    el.innerHTML = '<div class="lab-layout">' +
      '<div class="lab-controls">' +
        '<h3>' + (l === 'vi' ? 'Giải bài toán TVM' : 'TVM Solver') + '</h3>' +
        '<div class="grid-2">' +
          '<label class="field"><span class="field-label">' + (l === 'vi' ? 'Cần tính' : 'Solve for') + '</span><select class="select" data-tvm="solveFor">' + [['pv', 'PV'], ['fv', 'FV'], ['pmt', 'PMT'], ['n', 'N'], ['iy', 'I/Y (%)']].map(function (o) { return '<option value="' + o[0] + '"' + (p.solveFor === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
          '<label class="field"><span class="field-label">' + (l === 'vi' ? 'Chế độ' : 'Mode') + '</span><select class="select" data-tvm="bgn"><option value="0"' + (!p.bgn ? ' selected' : '') + '>END</option><option value="1"' + (p.bgn ? ' selected' : '') + '>BGN</option></select></label>' +
        '</div>' +
        '<div class="grid-2">' + ['n', 'iy', 'pv', 'pmt', 'fv'].map(function (k) {
          var lbl = { n: 'N', iy: 'I/Y (%)', pv: 'PV', pmt: 'PMT', fv: 'FV' }[k];
          var isT = p.solveFor === k;
          return '<label class="field"><span class="field-label">' + lbl + (isT ? ' *' : '') + '</span><input class="input mono" type="number" step="any" data-tvm="' + k + '" value="' + esc(isT && isFinite(solved) ? solved.toFixed(4) : p[k]) + '"' + (isT ? ' disabled style="border-color:var(--primary);font-weight:600"' : '') + ' /></label>';
        }).join('') + '</div>' +
        '<hr class="divider" />' +
        '<h3>NPV & IRR</h3>' +
        '<label class="field"><span class="field-label">' + (l === 'vi' ? 'Dòng tiền (phẩy)' : 'Cash Flows') + '</span><input class="input mono" type="text" data-tvm="cfs" value="' + esc(p.cfs) + '" /></label>' +
        '<div class="slider-row"><div class="slider-header"><span>' + (l === 'vi' ? 'Chiết khấu' : 'Discount Rate') + '</span><span class="slider-value">' + fmt(p.cfRate, 1) + '%</span></div><input class="slider-input" type="range" min="0" max="30" step="0.5" data-tvm="cfRate" value="' + p.cfRate + '" /></div>' +
      '</div>' +
      '<div class="lab-stage">' +
        '<div class="kpi-strip">' +
          '<div class="kpi-tile"><div class="stat-label">' + p.solveFor.toUpperCase() + '</div><div class="stat-value text-primary">' + (isFinite(solved) ? fmt(solved, p.solveFor === 'iy' ? 3 : 2) + (p.solveFor === 'iy' ? '%' : '') : 'Error') + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">NPV</div><div class="stat-value ' + (npv >= 0 ? 'text-success' : 'text-danger') + '">' + fmt(npv, 2) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">IRR</div><div class="stat-value">' + (isFinite(irr) ? fmtPct(irr, 2) : 'N/A') + '</div></div>' +
        '</div>' +
        '<div class="lab-chart-wrap"><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto" role="img" aria-label="Cash flow timeline"><line x1="' + padL + '" y1="' + midY + '" x2="' + (W - padR) + '" y2="' + midY + '" stroke="var(--border-strong)" stroke-width="1.5" />' + bars + '</svg></div>' +
        '<p class="text-xs text-muted" style="margin:0">' + (l === 'vi' ? 'Quy ước dấu chuẩn CFA: dòng tiền ra âm (−), dòng tiền vào dương (+). IRR giải bằng Newton-Raphson kèm dự phòng chia đôi.' : 'CFA sign convention: outflows (−), inflows (+). IRR solved via Newton-Raphson with bisection fallback.') + '</p>' +
      '</div></div>';

    el.querySelectorAll('[data-tvm]').forEach(function (inp) {
      inp.addEventListener(inp.type === 'range' || inp.tagName === 'SELECT' ? 'input' : 'change', function () {
        var k = inp.getAttribute('data-tvm');
        if (k === 'bgn') p.bgn = inp.value === '1';
        else if (k === 'solveFor' || k === 'cfs') p[k] = inp.value;
        else p[k] = Number(inp.value);
        renderTVM(el);
      });
    });
  }

  function renderBonds(el) {
    var p = labState.bonds, l = lang();
    var m0 = bondMetrics(p.face, p.coupon, p.ytm, p.years, p.freq);
    var dy = 0.001;
    var mUp = bondMetrics(p.face, p.coupon, p.ytm + dy * 100, p.years, p.freq);
    var mDn = bondMetrics(p.face, p.coupon, Math.max(0.05, p.ytm - dy * 100), p.years, p.freq);
    var effDur = (mDn.price - mUp.price) / (2 * m0.price * dy);
    var sDec = p.shockBps / 10000;
    var mShock = bondMetrics(p.face, p.coupon, Math.max(0.05, p.ytm + sDec * 100), p.years, p.freq);
    var actualPct = (mShock.price - m0.price) / m0.price;
    var durOnlyPct = -m0.modDur * sDec;
    var durConvPct = -m0.modDur * sDec + 0.5 * m0.conv * sDec * sDec;

    var W = 540, H = 260, padL = 56, padR = 20, padT = 20, padB = 38;
    var yMin = 1, yMax = Math.max(14, p.ytm + 6), pts = [], pMin = Infinity, pMax = -Infinity;
    for (var yi = yMin; yi <= yMax; yi += 0.25) {
      var pr = bondMetrics(p.face, p.coupon, yi, p.years, p.freq).price;
      var tan = m0.price * (1 - m0.modDur * ((yi - p.ytm) / 100));
      pts.push({ y: yi, pr: pr, tan: tan });
      if (pr < pMin) pMin = pr; if (pr > pMax) pMax = pr;
    }
    var pSpan = Math.max(1, pMax - pMin);
    var sx = function (y) { return padL + ((y - yMin) / (yMax - yMin)) * (W - padL - padR); };
    var sy = function (pr) { return H - padB - ((pr - pMin) / pSpan) * (H - padT - padB); };
    var curvePath = pts.map(function (pt, idx) { return (idx ? 'L' : 'M') + sx(pt.y).toFixed(1) + ' ' + sy(pt.pr).toFixed(1); }).join(' ');
    var tanPts = pts.filter(function (pt) { return pt.tan >= pMin - pSpan * 0.1 && pt.tan <= pMax + pSpan * 0.1; });
    var tanPath = tanPts.map(function (pt, idx) { return (idx ? 'L' : 'M') + sx(pt.y).toFixed(1) + ' ' + sy(pt.tan).toFixed(1); }).join(' ');

    el.innerHTML = '<div class="lab-layout">' +
      '<div class="lab-controls">' +
        '<h3>' + (l === 'vi' ? 'Thông số trái phiếu' : 'Bond Parameters') + '</h3>' +
        '<div class="grid-2"><label class="field"><span class="field-label">Face Value</span><input class="input mono" type="number" data-bond="face" value="' + p.face + '" /></label><label class="field"><span class="field-label">Freq</span><select class="select" data-bond="freq"><option value="1"' + (p.freq == 1 ? ' selected' : '') + '>1×/yr</option><option value="2"' + (p.freq == 2 ? ' selected' : '') + '>2×/yr</option><option value="4"' + (p.freq == 4 ? ' selected' : '') + '>4×/yr</option></select></label></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Coupon Rate</span><span class="slider-value">' + fmt(p.coupon, 2) + '%</span></div><input class="slider-input" type="range" min="0" max="14" step="0.25" data-bond="coupon" value="' + p.coupon + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>YTM</span><span class="slider-value">' + fmt(p.ytm, 2) + '%</span></div><input class="slider-input" type="range" min="1" max="15" step="0.25" data-bond="ytm" value="' + p.ytm + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>' + (l === 'vi' ? 'Kỳ hạn (năm)' : 'Maturity (yrs)') + '</span><span class="slider-value">' + p.years + 'y</span></div><input class="slider-input" type="range" min="1" max="30" step="1" data-bond="years" value="' + p.years + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Δy Shock</span><span class="slider-value">' + (p.shockBps >= 0 ? '+' : '') + p.shockBps + ' bps</span></div><input class="slider-input" type="range" min="-300" max="300" step="25" data-bond="shockBps" value="' + p.shockBps + '" /></div>' +
      '</div>' +
      '<div class="lab-stage">' +
        '<div class="kpi-strip">' +
          '<div class="kpi-tile"><div class="stat-label">Price</div><div class="stat-value text-primary">' + fmt(m0.price, 2) + '</div><div class="stat-meta">CY ' + fmtPct(m0.currentYield, 2) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">MacDur</div><div class="stat-value">' + fmt(m0.macDur, 3) + 'y</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">ModDur</div><div class="stat-value">' + fmt(m0.modDur, 3) + '</div><div class="stat-meta">Eff ' + fmt(effDur, 3) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Convexity</div><div class="stat-value text-success">' + fmt(m0.conv, 2) + '</div></div>' +
        '</div>' +
        '<div class="lab-chart-wrap"><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto" role="img" aria-label="Bond price-yield curve">' +
          '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-strong)" />' +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-strong)" />' +
          '<path d="' + tanPath + '" fill="none" stroke="var(--danger)" stroke-width="1.8" stroke-dasharray="6 4" />' +
          '<path d="' + curvePath + '" fill="none" stroke="var(--primary)" stroke-width="2.6" />' +
          '<circle cx="' + sx(p.ytm) + '" cy="' + sy(m0.price) + '" r="5.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2" />' +
          '<text x="' + (padL + 8) + '" y="' + (padT + 14) + '" font-size="11" fill="var(--primary)" font-weight="600">— Actual Price Curve (Convex)</text>' +
          '<text x="' + (padL + 8) + '" y="' + (padT + 30) + '" font-size="11" fill="var(--danger)">-- Duration Tangent</text>' +
          '<text x="' + (W / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="var(--ink-muted)">YTM (%)</text>' +
          '<text x="' + (padL - 6) + '" y="' + (padT + 5) + '" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--ink-muted)">' + fmt(pMax, 0) + '</text>' +
          '<text x="' + (padL - 6) + '" y="' + (H - padB) + '" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--ink-muted)">' + fmt(pMin, 0) + '</text>' +
        '</svg></div>' +
        '<div class="table-wrap"><table class="exhibit-table"><thead><tr><th>Shock ' + (p.shockBps >= 0 ? '+' : '') + p.shockBps + ' bps</th><th class="num">% ΔP</th><th class="num">Est. Price</th></tr></thead><tbody>' +
          '<tr><td>Duration only</td><td class="num">' + fmtPct(durOnlyPct, 3) + '</td><td class="num">' + fmt(m0.price * (1 + durOnlyPct), 2) + '</td></tr>' +
          '<tr><td>Duration + Convexity</td><td class="num">' + fmtPct(durConvPct, 3) + '</td><td class="num">' + fmt(m0.price * (1 + durConvPct), 2) + '</td></tr>' +
          '<tr><td><strong>Actual Repriced</strong></td><td class="num"><strong>' + fmtPct(actualPct, 3) + '</strong></td><td class="num"><strong>' + fmt(mShock.price, 2) + '</strong></td></tr>' +
        '</tbody></table></div>' +
      '</div></div>';

    el.querySelectorAll('[data-bond]').forEach(function (inp) {
      inp.addEventListener('input', function () { p[inp.getAttribute('data-bond')] = Number(inp.value); renderBonds(el); });
    });
  }

  function renderPortfolio(el) {
    var p = labState.portfolio, l = lang();
    var r1 = p.r1 / 100, s1 = p.s1 / 100, r2 = p.r2 / 100, s2 = p.s2 / 100, rho = p.rho, rf = p.rf / 100;
    var cov = rho * s1 * s2;
    function stats(w) {
      var er = w * r1 + (1 - w) * r2;
      var sd = Math.sqrt(Math.max(0, w * w * s1 * s1 + (1 - w) * (1 - w) * s2 * s2 + 2 * w * (1 - w) * cov));
      return { w: w, er: er, sd: sd, sharpe: sd > 1e-8 ? (er - rf) / sd : 0 };
    }
    var denom = s1 * s1 + s2 * s2 - 2 * cov;
    var wMVP = denom > 1e-10 ? Math.max(0, Math.min(1, (s2 * s2 - cov) / denom)) : 0.5;
    var mvp = stats(wMVP), bestTan = mvp;
    for (var i = 0; i <= 100; i++) { var st = stats(i / 100); if (st.sharpe > bestTan.sharpe) bestTan = st; }
    var cur = stats(p.w1 / 100);

    var W = 540, H = 265, padL = 52, padR = 24, padT = 20, padB = 38;
    var pts = [], maxSd = Math.max(s1, s2, 0.22) * 1.15, minEr = Math.min(rf, r1, r2) - 0.015, maxEr = Math.max(r1, r2, rf + 0.06) + 0.025;
    for (var k = 0; k <= 80; k++) pts.push(stats(k / 80));
    var sx = function (x) { return padL + (x / maxSd) * (W - padL - padR); };
    var sy = function (y) { return H - padB - ((y - minEr) / Math.max(0.01, maxEr - minEr)) * (H - padT - padB); };
    var efPath = pts.map(function (pt, idx) { return (idx ? 'L' : 'M') + sx(pt.sd).toFixed(1) + ' ' + sy(pt.er).toFixed(1); }).join(' ');

    el.innerHTML = '<div class="lab-layout">' +
      '<div class="lab-controls">' +
        '<h3>' + (l === 'vi' ? '2 tài sản & Tương quan' : '2-Asset Inputs') + '</h3>' +
        '<div class="grid-2">' +
          '<label class="field"><span class="field-label">E(R₁) %</span><input class="input mono" type="number" step="0.5" data-pf="r1" value="' + p.r1 + '" /></label>' +
          '<label class="field"><span class="field-label">σ₁ %</span><input class="input mono" type="number" step="0.5" min="1" data-pf="s1" value="' + p.s1 + '" /></label>' +
          '<label class="field"><span class="field-label">E(R₂) %</span><input class="input mono" type="number" step="0.5" data-pf="r2" value="' + p.r2 + '" /></label>' +
          '<label class="field"><span class="field-label">σ₂ %</span><input class="input mono" type="number" step="0.5" min="1" data-pf="s2" value="' + p.s2 + '" /></label>' +
        '</div>' +
        '<div class="slider-row"><div class="slider-header"><span>Correlation ρ</span><span class="slider-value">' + fmt(p.rho, 2) + '</span></div><input class="slider-input" type="range" min="-0.99" max="0.99" step="0.02" data-pf="rho" value="' + p.rho + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Risk-Free R<sub>f</sub></span><span class="slider-value">' + fmt(p.rf, 2) + '%</span></div><input class="slider-input" type="range" min="0" max="10" step="0.25" data-pf="rf" value="' + p.rf + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Weight w₁</span><span class="slider-value">' + p.w1 + '%</span></div><input class="slider-input" type="range" min="0" max="100" step="1" data-pf="w1" value="' + p.w1 + '" /></div>' +
      '</div>' +
      '<div class="lab-stage">' +
        '<div class="kpi-strip">' +
          '<div class="kpi-tile"><div class="stat-label">MVP (w₁=' + fmtPct(mvp.w, 0) + ')</div><div class="stat-value text-success">σ ' + fmtPct(mvp.sd, 2) + '</div><div class="stat-meta">E(R) ' + fmtPct(mvp.er, 2) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Tangency (w₁=' + fmtPct(bestTan.w, 0) + ')</div><div class="stat-value">SR ' + fmt(bestTan.sharpe, 2) + '</div><div class="stat-meta">E(R) ' + fmtPct(bestTan.er, 2) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Selected</div><div class="stat-value text-danger">SR ' + fmt(cur.sharpe, 2) + '</div><div class="stat-meta">E(R) ' + fmtPct(cur.er, 2) + ' · σ ' + fmtPct(cur.sd, 2) + '</div></div>' +
        '</div>' +
        '<div class="lab-chart-wrap"><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto" role="img" aria-label="Efficient frontier and CAL">' +
          '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-strong)" />' +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-strong)" />' +
          '<line x1="' + sx(0) + '" y1="' + sy(rf) + '" x2="' + sx(maxSd * 0.95) + '" y2="' + sy(rf + bestTan.sharpe * maxSd * 0.95) + '" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="5 4" />' +
          '<path d="' + efPath + '" fill="none" stroke="var(--primary)" stroke-width="2.6" />' +
          '<circle cx="' + sx(mvp.sd) + '" cy="' + sy(mvp.er) + '" r="5" fill="var(--success)" /><text x="' + (sx(mvp.sd) + 7) + '" y="' + (sy(mvp.er) + 4) + '" font-size="10.5" fill="var(--success)" font-weight="600">MVP</text>' +
          '<circle cx="' + sx(bestTan.sd) + '" cy="' + sy(bestTan.er) + '" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5" /><text x="' + (sx(bestTan.sd) + 8) + '" y="' + (sy(bestTan.er) - 5) + '" font-size="10.5" fill="var(--accent)" font-weight="600">Tangency</text>' +
          '<circle cx="' + sx(cur.sd) + '" cy="' + sy(cur.er) + '" r="5.5" fill="var(--danger)" stroke="var(--surface)" stroke-width="1.5" />' +
          '<text x="' + (W / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="var(--ink-muted)">Volatility σ (%)</text>' +
          '<text x="' + (padL - 6) + '" y="' + (padT + 5) + '" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--ink-muted)">' + fmtPct(maxEr, 0) + '</text>' +
          '<text x="' + sx(maxSd) + '" y="' + (H - padB + 15) + '" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--ink-muted)">' + fmtPct(maxSd, 0) + '</text>' +
        '</svg></div>' +
      '</div></div>';

    el.querySelectorAll('[data-pf]').forEach(function (inp) {
      inp.addEventListener('input', function () { p[inp.getAttribute('data-pf')] = Number(inp.value); renderPortfolio(el); });
    });
  }

  function renderOptions(el) {
    var p = labState.options, l = lang();
    var res = bsm(p.type, p.s, p.k, p.r, p.q, p.sigma, p.t);
    var lhs = res.call + p.k * res.er, rhs = res.put + p.s * res.eq;
    var W = 540, H = 250, padL = 50, padR = 20, padT = 20, padB = 34;
    var sMin = Math.max(10, p.k * 0.55), sMax = p.k * 1.45, pts = [];
    var yMin = -res.price * 1.4, yMax = Math.max(p.k * 0.45, res.price * 2.5);
    for (var i = 0; i <= 60; i++) {
      var sp = sMin + (i / 60) * (sMax - sMin);
      var pl = (p.type === 'call' ? Math.max(0, sp - p.k) : Math.max(0, p.k - sp)) - res.price;
      var valNow = bsm(p.type, sp, p.k, p.r, p.q, p.sigma, p.t).price - res.price;
      pts.push({ s: sp, pl: pl, now: valNow });
      if (pl < yMin) yMin = pl; if (pl > yMax) yMax = pl;
    }
    var sx = function (s) { return padL + ((s - sMin) / (sMax - sMin)) * (W - padL - padR); };
    var sy = function (y) { return H - padB - ((y - yMin) / Math.max(1, yMax - yMin)) * (H - padT - padB); };
    var plPath = pts.map(function (pt, idx) { return (idx ? 'L' : 'M') + sx(pt.s).toFixed(1) + ' ' + sy(pt.pl).toFixed(1); }).join(' ');
    var nowPath = pts.map(function (pt, idx) { return (idx ? 'L' : 'M') + sx(pt.s).toFixed(1) + ' ' + sy(pt.now).toFixed(1); }).join(' ');

    el.innerHTML = '<div class="lab-layout">' +
      '<div class="lab-controls">' +
        '<h3>Black-Scholes-Merton</h3>' +
        '<div class="segmented"><button type="button" class="segmented-btn' + (p.type === 'call' ? ' is-active' : '') + '" data-opt-type="call">Call</button><button type="button" class="segmented-btn' + (p.type === 'put' ? ' is-active' : '') + '" data-opt-type="put">Put</button></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Spot S</span><span class="slider-value">' + fmt(p.s, 1) + '</span></div><input class="slider-input" type="range" min="50" max="160" step="1" data-opt="s" value="' + p.s + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Strike K</span><span class="slider-value">' + fmt(p.k, 1) + '</span></div><input class="slider-input" type="range" min="50" max="160" step="1" data-opt="k" value="' + p.k + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Volatility σ</span><span class="slider-value">' + fmt(p.sigma, 1) + '%</span></div><input class="slider-input" type="range" min="5" max="80" step="1" data-opt="sigma" value="' + p.sigma + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Time T (yrs)</span><span class="slider-value">' + fmt(p.t, 2) + '</span></div><input class="slider-input" type="range" min="0.05" max="3" step="0.05" data-opt="t" value="' + p.t + '" /></div>' +
        '<div class="grid-2"><label class="field"><span class="field-label">r (%)</span><input class="input mono" type="number" step="0.25" data-opt="r" value="' + p.r + '" /></label><label class="field"><span class="field-label">q (%)</span><input class="input mono" type="number" step="0.25" data-opt="q" value="' + p.q + '" /></label></div>' +
      '</div>' +
      '<div class="lab-stage">' +
        '<div class="kpi-strip">' +
          '<div class="kpi-tile"><div class="stat-label">' + p.type.toUpperCase() + ' Price</div><div class="stat-value text-primary">' + fmt(res.price, 3) + '</div><div class="stat-meta">d₁ ' + fmt(res.d1, 2) + ' · d₂ ' + fmt(res.d2, 2) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Call / Put</div><div class="stat-value" style="font-size:1.25rem">' + fmt(res.call, 2) + ' / ' + fmt(res.put, 2) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Put-Call Parity</div><div class="stat-value text-success" style="font-size:1.25rem">Δ ' + fmt(lhs - rhs, 4) + '</div><div class="stat-meta">' + fmt(lhs, 2) + ' = ' + fmt(rhs, 2) + '</div></div>' +
        '</div>' +
        '<div class="kpi-strip">' +
          '<div class="kpi-tile"><div class="stat-label">Delta Δ</div><div class="mono font-semibold">' + fmt(res.delta, 4) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Gamma Γ</div><div class="mono font-semibold">' + fmt(res.gamma, 4) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Vega ν</div><div class="mono font-semibold">' + fmt(res.vega, 4) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Theta Θ/d</div><div class="mono font-semibold">' + fmt(res.theta, 4) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Rho ρ</div><div class="mono font-semibold">' + fmt(res.rho, 4) + '</div></div>' +
        '</div>' +
        '<div class="lab-chart-wrap"><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto" role="img" aria-label="Option payoff curve">' +
          '<line x1="' + padL + '" y1="' + sy(0) + '" x2="' + (W - padR) + '" y2="' + sy(0) + '" stroke="var(--border-strong)" stroke-dasharray="4 3" />' +
          '<line x1="' + sx(p.s) + '" y1="' + padT + '" x2="' + sx(p.s) + '" y2="' + (H - padB) + '" stroke="var(--accent)" stroke-dasharray="3 3" />' +
          '<path d="' + plPath + '" fill="none" stroke="var(--ink-muted)" stroke-width="2" />' +
          '<path d="' + nowPath + '" fill="none" stroke="var(--primary)" stroke-width="2.6" />' +
          '<text x="' + (padL + 8) + '" y="' + (padT + 14) + '" font-size="11" fill="var(--primary)" font-weight="600">— ' + (l === 'vi' ? 'Lãi/Lỗ hôm nay (BSM)' : 'Today P/L (BSM)') + '</text>' +
          '<text x="' + (padL + 8) + '" y="' + (padT + 30) + '" font-size="11" fill="var(--ink-muted)">— ' + (l === 'vi' ? 'Đáo hạn' : 'Expiry P/L') + '</text>' +
          '<text x="' + (W / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="var(--ink-muted)">Spot S</text>' +
        '</svg></div>' +
      '</div></div>';

    el.querySelectorAll('[data-opt-type]').forEach(function (b) { b.addEventListener('click', function () { p.type = b.getAttribute('data-opt-type'); renderOptions(el); }); });
    el.querySelectorAll('[data-opt]').forEach(function (inp) { inp.addEventListener('input', function () { p[inp.getAttribute('data-opt')] = Number(inp.value); renderOptions(el); }); });
  }

  function renderEquity(el) {
    var p = labState.equity;
    var r = p.r / 100, gL = p.gL / 100, gS = p.gS / 100;
    var ggm = r > gL ? (p.d0 * (1 + gL)) / (r - gL) : NaN;
    var hVal = r > gL ? (p.d0 * (1 + gL) + p.d0 * p.h * (gS - gL)) / (r - gL) : NaN;
    var taxB = p.ebt ? p.ni / p.ebt : 0, intB = p.ebit ? p.ebt / p.ebit : 0, ebitM = p.rev ? p.ebit / p.rev : 0, at = p.assets ? p.rev / p.assets : 0, lev = p.eq ? p.assets / p.eq : 0;
    var roe = taxB * intB * ebitM * at * lev;

    var rSteps = [r - 0.01, r - 0.005, r, r + 0.005, r + 0.01];
    var gSteps = [gL - 0.01, gL - 0.005, gL, gL + 0.005, gL + 0.01];
    var matrixRows = rSteps.map(function (rv) {
      return '<tr><th class="mono">' + fmtPct(rv, 1) + '</th>' + gSteps.map(function (gv) {
        var val = rv > gv ? (p.d0 * (1 + gv)) / (rv - gv) : NaN;
        var mid = Math.abs(rv - r) < 1e-6 && Math.abs(gv - gL) < 1e-6;
        return '<td class="num"' + (mid ? ' style="background:var(--primary-soft);font-weight:700;color:var(--primary)"' : '') + '>' + (isFinite(val) ? fmt(val, 1) : '∞') + '</td>';
      }).join('') + '</tr>';
    }).join('');

    var dupBars = [
      { lbl: 'Tax Burden', v: taxB, max: 1.2 }, { lbl: 'Interest Burden', v: intB, max: 1.2 },
      { lbl: 'EBIT Margin', v: ebitM, max: 0.5 }, { lbl: 'Asset Turnover', v: at, max: 3.0 },
      { lbl: 'Equity Multiplier', v: lev, max: 4.0 }
    ].map(function (b) {
      return '<div class="bar-row"><span>' + b.lbl + '</span><div class="bar-track"><div class="bar-fill" style="width:' + Math.min(100, Math.max(4, (Math.max(0, b.v) / b.max) * 100)).toFixed(1) + '%"></div></div><strong class="mono" style="text-align:right">' + fmt(b.v, 2) + '×</strong></div>';
    }).join('');

    el.innerHTML = '<div class="lab-layout">' +
      '<div class="lab-controls">' +
        '<h3>Gordon & H-Model</h3>' +
        '<div class="grid-2"><label class="field"><span class="field-label">D₀ ($)</span><input class="input mono" type="number" step="0.1" data-eq="d0" value="' + p.d0 + '" /></label><label class="field"><span class="field-label">H (yrs)</span><input class="input mono" type="number" step="0.5" min="0" data-eq="h" value="' + p.h + '" /></label></div>' +
        '<div class="slider-row"><div class="slider-header"><span>g<sub>S</sub> (high)</span><span class="slider-value">' + fmt(p.gS, 1) + '%</span></div><input class="slider-input" type="range" min="2" max="30" step="0.5" data-eq="gS" value="' + p.gS + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>g<sub>L</sub> (terminal)</span><span class="slider-value">' + fmt(p.gL, 1) + '%</span></div><input class="slider-input" type="range" min="0" max="8" step="0.25" data-eq="gL" value="' + p.gL + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Cost of Equity r</span><span class="slider-value">' + fmt(p.r, 2) + '%</span></div><input class="slider-input" type="range" min="4" max="18" step="0.25" data-eq="r" value="' + p.r + '" /></div>' +
        '<hr class="divider" /><h3>5-Stage DuPont ROE</h3>' +
        '<div class="grid-2">' + [['ni', 'Net Income'], ['ebt', 'EBT'], ['ebit', 'EBIT'], ['rev', 'Revenue'], ['assets', 'Assets'], ['eq', 'Equity']].map(function (pair) {
          return '<label class="field"><span class="field-label">' + pair[1] + '</span><input class="input mono" type="number" data-eq="' + pair[0] + '" value="' + p[pair[0]] + '" /></label>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="lab-stage">' +
        '<div class="kpi-strip">' +
          '<div class="kpi-tile"><div class="stat-label">GGM V₀</div><div class="stat-value">' + (isFinite(ggm) ? '$' + fmt(ggm, 2) : 'r ≤ g') + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">H-Model V₀</div><div class="stat-value text-primary">' + (isFinite(hVal) ? '$' + fmt(hVal, 2) : 'r ≤ g') + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">DuPont ROE</div><div class="stat-value text-success">' + fmtPct(roe, 2) + '</div></div>' +
        '</div>' +
        '<div class="exhibit-card"><div class="exhibit-title">GGM Sensitivity Matrix (r × gL)</div><div class="table-wrap"><table class="exhibit-table"><thead><tr><th>r \\ g<sub>L</sub></th>' + gSteps.map(function (g) { return '<th class="num">' + fmtPct(g, 1) + '</th>'; }).join('') + '</tr></thead><tbody>' + matrixRows + '</tbody></table></div></div>' +
        '<div class="card-flat" style="padding:16px"><h3 style="margin-bottom:10px;font-size:1rem">5-Stage DuPont Decomposition</h3><div class="bar-list">' + dupBars + '</div></div>' +
      '</div></div>';

    el.querySelectorAll('[data-eq]').forEach(function (inp) { inp.addEventListener('input', function () { p[inp.getAttribute('data-eq')] = Number(inp.value); renderEquity(el); }); });
  }

  function renderIPS(el) {
    var p = labState.ips, l = lang();
    var sum = Math.max(0.01, p.wEq + p.wFi + p.wAlt + p.wCash);
    var w = [p.wEq / sum, p.wFi / sum, p.wAlt / sum, p.wCash / sum];
    var mu = [0.085, 0.045, 0.075, 0.032], sd = [0.165, 0.06, 0.13, 0.01];
    var corr = [[1, 0.1, 0.65, 0], [0.1, 1, 0.2, 0.05], [0.65, 0.2, 1, 0], [0, 0.05, 0, 1]];
    var er = 0, v = 0;
    for (var i = 0; i < 4; i++) { er += w[i] * mu[i]; for (var j = 0; j < 4; j++) v += w[i] * w[j] * sd[i] * sd[j] * corr[i][j]; }
    var vol = Math.sqrt(Math.max(0, v)), realEr = (1 + er) / (1 + p.infl / 100) - 1, sharpe = vol > 0 ? (er - 0.032) / vol : 0;
    var cvar95 = -(er - vol * 2.0627);

    var W = 540, H = 250, padL = 56, padR = 20, padT = 20, padB = 34, pts = [], maxW = p.wealth;
    for (var yr = 0; yr <= p.years; yr++) {
      var drift = (realEr - 0.5 * vol * vol) * yr, sT = vol * Math.sqrt(yr);
      var p10 = p.wealth * Math.exp(drift - 1.2816 * sT), p50 = p.wealth * Math.exp(drift), p90 = p.wealth * Math.exp(drift + 1.2816 * sT);
      if (p90 > maxW) maxW = p90;
      pts.push({ yr: yr, p10: p10, p50: p50, p90: p90 });
    }
    var sx = function (yr) { return padL + (yr / Math.max(1, p.years)) * (W - padL - padR); };
    var sy = function (val) { return H - padB - (val / Math.max(1, maxW)) * (H - padT - padB); };
    var area = pts.map(function (pt, idx) { return (idx ? 'L' : 'M') + sx(pt.yr).toFixed(1) + ' ' + sy(pt.p90).toFixed(1); }).join(' ') + pts.slice().reverse().map(function (pt) { return 'L' + sx(pt.yr).toFixed(1) + ' ' + sy(pt.p10).toFixed(1); }).join(' ') + ' Z';
    var medPath = pts.map(function (pt, idx) { return (idx ? 'L' : 'M') + sx(pt.yr).toFixed(1) + ' ' + sy(pt.p50).toFixed(1); }).join(' ');
    var last = pts[pts.length - 1], eqTarget = w[0] * 100, driftDiff = p.driftEq - eqTarget, needsRebal = Math.abs(driftDiff) > p.corridor;

    el.innerHTML = '<div class="lab-layout">' +
      '<div class="lab-controls">' +
        '<h3>Strategic Asset Allocation</h3>' +
        '<div class="slider-row"><div class="slider-header"><span>Equity</span><span class="slider-value">' + fmt(w[0] * 100, 0) + '%</span></div><input class="slider-input" type="range" min="0" max="100" data-ips="wEq" value="' + p.wEq + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>IG Fixed Income</span><span class="slider-value">' + fmt(w[1] * 100, 0) + '%</span></div><input class="slider-input" type="range" min="0" max="100" data-ips="wFi" value="' + p.wFi + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Alternatives</span><span class="slider-value">' + fmt(w[2] * 100, 0) + '%</span></div><input class="slider-input" type="range" min="0" max="60" data-ips="wAlt" value="' + p.wAlt + '" /></div>' +
        '<div class="slider-row"><div class="slider-header"><span>Cash</span><span class="slider-value">' + fmt(w[3] * 100, 0) + '%</span></div><input class="slider-input" type="range" min="0" max="50" data-ips="wCash" value="' + p.wCash + '" /></div>' +
        '<div class="grid-2">' +
          '<label class="field"><span class="field-label">Horizon (yrs)</span><input class="input mono" type="number" min="5" max="40" data-ips="years" value="' + p.years + '" /></label>' +
          '<label class="field"><span class="field-label">Inflation %</span><input class="input mono" type="number" step="0.2" data-ips="infl" value="' + p.infl + '" /></label>' +
          '<label class="field"><span class="field-label">Corridor ±%</span><input class="input mono" type="number" min="1" max="15" data-ips="corridor" value="' + p.corridor + '" /></label>' +
          '<label class="field"><span class="field-label">Drifted Eq %</span><input class="input mono" type="number" min="0" max="100" data-ips="driftEq" value="' + p.driftEq + '" /></label>' +
        '</div>' +
      '</div>' +
      '<div class="lab-stage">' +
        '<div class="kpi-strip">' +
          '<div class="kpi-tile"><div class="stat-label">E(R) Nominal</div><div class="stat-value text-primary">' + fmtPct(er, 2) + '</div><div class="stat-meta">Real ' + fmtPct(realEr, 2) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Volatility σ</div><div class="stat-value">' + fmtPct(vol, 2) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">Sharpe</div><div class="stat-value text-success">' + fmt(sharpe, 2) + '</div></div>' +
          '<div class="kpi-tile"><div class="stat-label">CVaR 95%</div><div class="stat-value text-danger">' + fmtPct(cvar95, 2) + '</div></div>' +
        '</div>' +
        '<div class="callout ' + (needsRebal ? 'callout-trap' : 'callout-trick') + '"><div class="callout-title">' + icon(needsRebal ? 'alert' : 'check') + '<span>' + (needsRebal ? (l === 'vi' ? 'Cảnh báo tái cân bằng!' : 'Rebalance Triggered!') : (l === 'vi' ? 'Trong biên độ an toàn' : 'Within Corridor')) + '</span></div><div class="text-sm">Equity ' + p.driftEq + '% vs Target ' + fmt(eqTarget, 1) + '% (drift ' + fmt(driftDiff, 1) + '%, corridor ±' + p.corridor + '%).</div></div>' +
        '<div class="lab-chart-wrap"><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto" role="img" aria-label="Real wealth fan chart"><line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-strong)" /><path d="' + area + '" fill="var(--primary)" opacity="0.18" /><path d="' + medPath + '" fill="none" stroke="var(--primary)" stroke-width="2.5" /><text x="' + (padL + 8) + '" y="' + (padT + 14) + '" font-size="10.5" fill="var(--primary)" font-weight="600">P50: $' + fmt(last.p50 / 1e6, 2) + 'M (P10 $' + fmt(last.p10 / 1e6, 2) + 'M – P90 $' + fmt(last.p90 / 1e6, 2) + 'M)</text><text x="' + (W / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="var(--ink-muted)">Horizon (Years)</text></svg></div>' +
      '</div></div>';

    el.querySelectorAll('[data-ips]').forEach(function (inp) { inp.addEventListener('input', function () { p[inp.getAttribute('data-ips')] = Number(inp.value); renderIPS(el); }); });
  }

  // ===== BA II Plus Virtual Financial Calculator Drawer =====
  var calc = { display: '0', fresh: true, acc: null, op: null, second: false, cptMode: false, bgn: false, tvm: { n: 0, iy: 0, pv: 0, pmt: 0, fv: 0 }, lastMsg: 'READY' };

  function applyOp(a, b, op) {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return b !== 0 ? a / b : NaN;
    if (op === '^') return Math.pow(a, b);
    return b;
  }

  function handleCalcKey(k, root) {
    var val = Number(calc.display); if (!isFinite(val)) val = 0;
    if (/^[0-9]$/.test(k)) { if (calc.fresh || calc.display === '0') { calc.display = k; calc.fresh = false; } else if (calc.display.length < 14) calc.display += k; calc.lastMsg = ''; }
    else if (k === '.') { if (calc.fresh) { calc.display = '0.'; calc.fresh = false; } else if (calc.display.indexOf('.') === -1) calc.display += '.'; }
    else if (k === 'BS') calc.display = calc.display.length > 1 ? calc.display.slice(0, -1) : '0';
    else if (k === '+/-') calc.display = calc.display === '0' ? '0' : String(-val);
    else if (k === 'CE') { calc.display = '0'; calc.acc = null; calc.op = null; calc.fresh = true; calc.cptMode = false; calc.lastMsg = 'CLEARED'; }
    else if (k === '2ND') { calc.second = !calc.second; calc.lastMsg = calc.second ? '2ND' : ''; }
    else if (k === 'BGN') { calc.bgn = !calc.bgn; calc.lastMsg = calc.bgn ? 'MODE: BGN' : 'MODE: END'; }
    else if (k === 'CLRTVM') { calc.tvm = { n: 0, iy: 0, pv: 0, pmt: 0, fv: 0 }; calc.display = '0'; calc.fresh = true; calc.second = false; calc.lastMsg = 'TVM CLEARED'; }
    else if (k === 'CPT') { calc.cptMode = true; calc.lastMsg = 'CPT → N / I/Y / PV / PMT / FV'; }
    else if (['n', 'iy', 'pv', 'pmt', 'fv'].indexOf(k) !== -1) {
      if (calc.second && k === 'fv') { calc.tvm = { n: 0, iy: 0, pv: 0, pmt: 0, fv: 0 }; calc.second = false; calc.lastMsg = 'TVM CLEARED'; }
      else if (calc.cptMode) {
        var ans = solveTVM({ n: calc.tvm.n, iy: calc.tvm.iy, pv: calc.tvm.pv, pmt: calc.tvm.pmt, fv: calc.tvm.fv, bgn: calc.bgn }, k);
        calc.cptMode = false;
        if (isFinite(ans)) { calc.tvm[k] = ans; calc.display = String(Number(ans.toFixed(6))); calc.lastMsg = k.toUpperCase() + ' = ' + Number(ans.toFixed(4)); }
        else { calc.display = 'Error'; calc.lastMsg = 'CHECK INPUTS'; }
        calc.fresh = true;
      } else { calc.tvm[k] = val; calc.fresh = true; calc.lastMsg = k.toUpperCase() + ' ← ' + val; }
    } else if (['+', '-', '*', '/', '^'].indexOf(k) !== -1) {
      if (calc.acc !== null && calc.op && !calc.fresh) { calc.acc = applyOp(calc.acc, val, calc.op); calc.display = String(Number(calc.acc.toFixed(8))); }
      else calc.acc = val;
      calc.op = k; calc.fresh = true;
    } else if (k === '=') {
      if (calc.acc !== null && calc.op) { var res = applyOp(calc.acc, val, calc.op); calc.display = isFinite(res) ? String(Number(res.toFixed(8))) : 'Error'; calc.acc = null; calc.op = null; calc.fresh = true; }
    } else if (k === 'SQRT') { calc.display = val >= 0 ? String(Number(Math.sqrt(val).toFixed(8))) : 'Error'; calc.fresh = true; }
    else if (k === 'SQR') { calc.display = String(Number((val * val).toFixed(8))); calc.fresh = true; }
    else if (k === 'INV') { calc.display = val !== 0 ? String(Number((1 / val).toFixed(8))) : 'Error'; calc.fresh = true; }
    paintCalc(root);
  }

  function paintCalc(root) {
    if (!root) return;
    var disp = root.querySelector('.calc-display'); if (disp) disp.textContent = calc.display;
    var sub = root.querySelector('.calc-subdisplay');
    if (sub) sub.innerHTML = '<span>' + (calc.second ? '2ND ' : '') + (calc.cptMode ? 'CPT ' : '') + (calc.bgn ? 'BGN' : 'END') + '</span><span>' + esc(calc.lastMsg) + '</span>';
    var regs = root.querySelector('#calc-regs');
    if (regs) regs.innerHTML = ['n', 'iy', 'pv', 'pmt', 'fv'].map(function (k) { return '<span class="badge badge-neutral mono" style="justify-content:center;font-size:0.68rem">' + k.toUpperCase() + ' ' + fmt(calc.tvm[k], k === 'iy' ? 1 : 0) + '</span>'; }).join('');
  }

  function openCalculator() {
    var mount = document.getElementById('calc-root') || document.body;
    if (calcDrawerEl && mount.contains(calcDrawerEl)) { calcDrawerEl.classList.add('is-open'); paintCalc(calcDrawerEl); return; }
    var keys = [
      ['CPT', 'CPT', 'calc-key-primary'], ['2ND', '2ND', 'calc-key-accent'], ['BGN', 'BGN', 'calc-key-fn'], ['CLRTVM', 'CLR', 'calc-key-fn'], ['CE', 'CE/C', 'calc-key-fn'],
      ['SQR', 'x²', 'calc-key-fn'], ['SQRT', '√x', 'calc-key-fn'], ['INV', '1/x', 'calc-key-fn'], ['^', 'yˣ', 'calc-key-fn'], ['/', '÷', 'calc-key-fn'],
      ['7', '7', ''], ['8', '8', ''], ['9', '9', ''], ['*', '×', 'calc-key-fn'], ['BS', '⌫', 'calc-key-fn'],
      ['4', '4', ''], ['5', '5', ''], ['6', '6', ''], ['-', '−', 'calc-key-fn'], ['+/-', '+/−', 'calc-key-fn'],
      ['1', '1', ''], ['2', '2', ''], ['3', '3', ''], ['+', '+', 'calc-key-fn'], ['=', '=', 'calc-key-primary'],
      ['0', '0', ''], ['.', '.', '']
    ];
    var wrap = document.createElement('aside');
    wrap.className = 'calc-drawer is-open';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-label', 'BA II Plus Virtual Calculator');
    wrap.innerHTML =
      '<div class="calc-header"><strong class="row-sm">' + icon('calculator') + ' BA II Plus™</strong><button type="button" class="btn btn-ghost btn-icon" id="calc-close" aria-label="Close">' + icon('x') + '</button></div>' +
      '<div class="calc-body">' +
        '<div class="calc-screen"><div class="calc-subdisplay"></div><div class="calc-display">0</div></div>' +
        '<div id="calc-regs" class="calc-tvm-row"></div>' +
        '<div class="calc-tvm-row">' + ['n', 'iy', 'pv', 'pmt', 'fv'].map(function (k) { return '<button type="button" class="calc-key calc-key-primary" data-ck="' + k + '">' + (k === 'iy' ? 'I/Y' : k.toUpperCase()) + '</button>'; }).join('') + '</div>' +
        '<div class="calc-grid">' + keys.map(function (it) { return '<button type="button" class="calc-key ' + it[2] + '" data-ck="' + esc(it[0]) + '"' + (it[0] === '0' ? ' style="grid-column:span 2"' : '') + '>' + esc(it[1]) + '</button>'; }).join('') + '</div>' +
        '<p class="text-xs text-muted" style="margin:0">Tip: Enter value → press N / I/Y / PV / PMT / FV. To solve, press CPT → target register.</p>' +
      '</div>';
    mount.appendChild(wrap);
    calcDrawerEl = wrap;
    wrap.querySelectorAll('[data-ck]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handleCalcKey(btn.getAttribute('data-ck'), wrap);
        if (window.CFAMastery.Core.Bridge) window.CFAMastery.Core.Bridge.haptic('light');
      });
    });
    wrap.querySelector('#calc-close').addEventListener('click', function () { wrap.classList.remove('is-open'); });
    paintCalc(wrap);
  }

  function render(container, labId) {
    var l = lang();
    if (labId && LABS.some(function (x) { return x.id === labId; })) activeLabId = labId;
    var tabs = LABS.map(function (lb) {
      var act = lb.id === activeLabId;
      return '<a href="#/labs/' + lb.id + '" class="tab-btn' + (act ? ' is-active' : '') + '" style="text-decoration:none"><span class="mono text-xs">' + esc(lb.code) + '</span><span>' + esc(lb[l]) + '</span></a>';
    }).join('');
    container.innerHTML =
      '<div class="stack-lg">' +
        '<header class="page-header"><div><h1 class="page-title">' + (l === 'vi' ? 'Phòng thí nghiệm định lượng CFA' : 'CFA Quantitative Labs') + '</h1><p class="page-subtitle">' + (l === 'vi' ? '6 mô phỏng tương tác chuẩn xác + máy tính tài chính BA II Plus ảo.' : '6 live financial simulators plus a working BA II Plus calculator.') + '</p></div><button type="button" class="btn btn-primary" id="lab-open-calc">' + icon('calculator') + '<span>BA II Plus</span></button></header>' +
        '<nav class="tabs" aria-label="Select lab">' + tabs + '</nav>' +
        '<div id="lab-stage"></div>' +
      '</div>';
    var stage = container.querySelector('#lab-stage');
    if (activeLabId === 'tvm') renderTVM(stage);
    else if (activeLabId === 'bonds') renderBonds(stage);
    else if (activeLabId === 'portfolio') renderPortfolio(stage);
    else if (activeLabId === 'options') renderOptions(stage);
    else if (activeLabId === 'equity') renderEquity(stage);
    else if (activeLabId === 'ips') renderIPS(stage);
    var openBtn = container.querySelector('#lab-open-calc');
    if (openBtn) openBtn.addEventListener('click', openCalculator);
  }

  window.CFAMastery.Views.Labs = {
    render: render,
    openCalculator: openCalculator,
    _math: { normCDF: normCDF, bsm: bsm, bondMetrics: bondMetrics, solveTVM: solveTVM, calcIRR: calcIRR }
  };
})();
