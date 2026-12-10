/* BLF R&D calculator (prototype). Vanilla JS, no dependencies. New file; does not change site.js.
   Copy: copy.md v1.1 (DRAFT, not approved). Design: design/src/calc.css. Every constant below is a PLACEHOLDER, to be confirmed by a BLF CPA. */
(function () {
  'use strict';

  var CONFIG = {
    // PLACEHOLDER, to be confirmed. Source: /workspace/blf-verifee-rd/spec.md section 4 (inferred, confidence medium on structure, low on constants).
    contractorShare: 0.65,   // share of U.S. contractor cost counted as QRE (IRC section 41 rule)
    likelyRate: 0.06,        // demo credit rate on QRE (ASC "no prior history" rate)
    bandLow: 0.85,           // low = likely x 0.85
    bandHigh: 1.15,          // high = likely x 1.15
    lookbackMultiple: 3,     // earlier years = likely x 3 (potential only, depends on open tax years)
    sliderMin: 5, sliderMax: 100, sliderStep: 5, fallbackShare: 50,
    timeEstimate: '1 minute',
    // TODO: ASC with prior history = 14% x max(0, QRE - 50% x average of the prior 3 years of QRE). Dropped for the demo (BLF client bot, Dec 10).
    // TODO: section 280C reduction (decide with the BLF CPA), payroll tax offset note for small startups, Regular Credit comparison.
    // Industry options from copy.md section 3.1. Default R&D wage share (%):
    //   from spec.md (a competitor's assumptions, review with CPA): Manufacturing 25, Automotive 30, Technology and software 65, Engineering 50, Something else 50.
    //   PLACEHOLDER with no source (set to the "something else" default of 50, BLF CPA to set): Dental or healthcare, Chiropractic or functional medicine, Construction, Product development.
    industries: [
      ['Dental or healthcare practice', 50], ['Chiropractic or functional medicine', 50], ['Manufacturing', 25], ['Construction', 50],
      ['Automotive', 30], ['Technology and software', 65], ['Engineering', 50], ['Product development', 50], ['Something else', 50]
    ],
    states: ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming']
  };

  var STEP_TITLES = ['Start With the Basics', 'Sharpen the Estimate', 'Your Estimate Is Ready', 'Your Estimated R&D Credit'];
  var CHECK = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>';
  var root = document.getElementById('rdc');
  if (!root) return;
  var form = root.querySelector('form');
  var $ = function (id) { return document.getElementById(id); };
  var steps = [].slice.call(root.querySelectorAll('.rdc-step'));
  var dots = [].slice.call(root.querySelectorAll('.stp li'));
  var label = $('rdc-stepno'), live = $('rdc-live');
  var current = 0;

  var selInd = $('f-industry'), selSt = $('f-state'), slider = $('f-share'), sliderOut = $('f-share-out');
  CONFIG.industries.forEach(function (o, i) { selInd.add(new Option(o[0], String(i))); });
  CONFIG.states.forEach(function (s) { selSt.add(new Option(s, s)); });
  slider.min = CONFIG.sliderMin; slider.max = CONFIG.sliderMax; slider.step = CONFIG.sliderStep;
  function setShare(v) {
    slider.value = v; sliderOut.textContent = v + '%'; slider.setAttribute('aria-valuetext', v + ' percent');
    slider.style.setProperty('--p', ((v - CONFIG.sliderMin) / (CONFIG.sliderMax - CONFIG.sliderMin) * 100) + '%');
  }
  setShare(CONFIG.fallbackShare);
  slider.addEventListener('input', function () { setShare(slider.value); });
  [selInd, selSt].forEach(function (s) { s.addEventListener('change', function () { s.classList.toggle('ph', s.value === ''); }); });
  selInd.addEventListener('change', function () {
    var d = CONFIG.industries[+selInd.value];
    if (d) { setShare(d[1]); $('share-hint').textContent = 'We started you at a typical share for ' + d[0] + '. Slide it to match your business.'; }
  });
  // pill radios: keep the .on class in sync; tapping the active "years" pill clears it
  [].slice.call(form.querySelectorAll('.pill input')).forEach(function (inp) {
    inp.addEventListener('click', function () {
      if (inp.name === 'years' && inp.dataset.was === '1') { inp.checked = false; }
      [].slice.call(form.querySelectorAll('input[name="' + inp.name + '"]')).forEach(function (o) { o.dataset.was = o.checked ? '1' : ''; o.parentNode.classList.toggle('on', o.checked); });
    });
    inp.dataset.was = inp.checked ? '1' : '';
  });

  function parseMoney(s) { s = String(s || '').replace(/[$,\s]/g, ''); if (s === '' || !/^\d*\.?\d+$/.test(s)) return NaN; return parseFloat(s); }
  var fmt = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  function setErr(key, text) {
    var wrap = $('w-' + key), e = $('e-' + key), f = $('f-' + key);
    if (!wrap || !e) return;
    if (text) { e.querySelector('span').textContent = text; e.hidden = false; wrap.classList.add('bad'); if (f) f.setAttribute('aria-invalid', 'true'); }
    else { e.hidden = true; wrap.classList.remove('bad'); if (f) f.removeAttribute('aria-invalid'); }
  }
  function announce(msg) { live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 30); }

  function validate(n) {
    var keys = [], v;
    if (n === 0) {
      keys = ['industry', 'wages', 'state'];
      setErr('industry', selInd.value === '' ? 'Choose the industry closest to yours.' : '');
      v = parseMoney($('f-wages').value);
      setErr('wages', $('f-wages').value.trim() === '' ? 'Enter your total wages.' : (isNaN(v) || v <= 0 ? 'Enter wages as a dollar amount greater than $0.' : (v > 5e9 ? 'That number looks too large. Enter a smaller amount.' : '')));
      setErr('state', selSt.value === '' ? 'Choose your state.' : '');
    } else if (n === 1) {
      keys = ['supplies', 'contractors', 'revenue'];
      keys.forEach(function (k) {
        var raw = $('f-' + k).value.trim();
        if (raw === '') { setErr(k, ''); return; }
        var x = parseMoney(raw);
        setErr(k, isNaN(x) || x < 0 ? 'Enter a dollar amount of $0 or more, or leave it blank.' : (x > 5e10 ? 'That number looks too large.' : ''));
      });
    } else if (n === 2) {
      keys = ['name', 'email', 'phone', 'consent'];
      var nm = $('f-name').value.trim(), em = $('f-email').value.trim(), ph = $('f-phone').value.replace(/\D/g, '');
      setErr('name', nm === '' ? 'Enter your name.' : (nm.length > 120 ? 'That name is too long.' : ''));
      setErr('email', em === '' ? 'Enter your email.' : ((!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) || em.length > 200) ? 'Enter a valid email address, like you@yourbusiness.com.' : ''));
      setErr('phone', (ph.length === 10 || (ph.length === 11 && ph.charAt(0) === '1')) ? '' : 'Enter a valid 10-digit phone number.');
      setErr('consent', $('f-consent').checked ? '' : 'Please check the box so we can send your estimate and follow up.');
    }
    for (var i = 0; i < keys.length; i++) {
      var w = $('w-' + keys[i]);
      if (w && w.classList.contains('bad')) {
        $('f-' + keys[i]).focus();
        announce('Please fix the highlighted fields. ' + $('e-' + keys[i]).querySelector('span').textContent);
        return false;
      }
    }
    return true;
  }

  function estimate() {
    var wages = parseMoney($('f-wages').value) || 0, share = +slider.value / 100;
    var supplies = parseMoney($('f-supplies').value) || 0, contractors = parseMoney($('f-contractors').value) || 0;
    var qre = wages * share + supplies + CONFIG.contractorShare * contractors;   // revenue and years in business are collected but not used yet
    var likely = qre * CONFIG.likelyRate;
    return { qre: qre, likely: likely, low: likely * CONFIG.bandLow, high: likely * CONFIG.bandHigh, lookback: likely * CONFIG.lookbackMultiple };
  }
  function renderResults(e) {
    var st = selSt.value;
    $('r-low').textContent = $('r-low2').textContent = fmt(e.low);
    $('r-high').textContent = $('r-high2').textContent = fmt(e.high);
    $('r-likely').textContent = fmt(e.likely);
    $('r-img').setAttribute('aria-label', 'Conservative ' + Math.round(e.low) + ' dollars, most likely ' + Math.round(e.likely) + ' dollars, upper end ' + Math.round(e.high) + ' dollars');
    $('r-state-l').firstChild.nodeValue = st + ' credit';
    $('r-state-n').textContent = st + ' may offer its own R&D credit on top of the federal one. A specialist will confirm what applies.';
    $('r-lookback').textContent = 'Up to ' + fmt(e.lookback);
  }

  function show(n, moveFocus) {
    current = n;
    steps.forEach(function (s, i) { s.hidden = i !== n; });
    dots.forEach(function (d, i) {
      d.className = i < n ? 'done' : (i === n ? 'cur' : '');
      if (i === n) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
      d.querySelector('.n').innerHTML = i < n ? CHECK : String(i + 1);
    });
    label.textContent = 'Step ' + (n + 1) + ' of 4';
    announce('Step ' + (n + 1) + ' of 4: ' + STEP_TITLES[n]);
    if (moveFocus !== false) { steps[n].querySelector('h2').focus({ preventScroll: true }); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (!validate(current)) return;
    if (current === 2) {
      // TODO: GHL webhook. Post the lead (name, email, phone, consent) plus inputs and the estimate to a GHL inbound webhook,
      // then trigger the workflow that emails the report. The webhook URL comes from Jon through the vault. Never put it in this repo.
      // Nothing is submitted anywhere in this prototype.
      renderResults(estimate());
    }
    if (current < 3) show(current + 1);
  });
  [].slice.call(root.querySelectorAll('[data-back]')).forEach(function (b) { b.addEventListener('click', function () { show(Math.max(0, current - 1)); }); });
  $('rdc-edit').addEventListener('click', function () { show(0); });
  $('rdc-again').addEventListener('click', function () {
    form.reset(); setShare(CONFIG.fallbackShare);
    $('share-hint').textContent = 'We started you at a typical share. Slide it to match your business.';
    [selInd, selSt].forEach(function (s) { s.classList.add('ph'); });
    [].slice.call(form.querySelectorAll('.pill')).forEach(function (p) { var i = p.querySelector('input'); p.classList.toggle('on', i.checked); i.dataset.was = i.checked ? '1' : ''; });
    [].slice.call(form.querySelectorAll('.fld.bad')).forEach(function (w) { w.classList.remove('bad'); });
    [].slice.call(form.querySelectorAll('.msg')).forEach(function (m) { m.hidden = true; });
    [].slice.call(form.querySelectorAll('[aria-invalid]')).forEach(function (f) { f.removeAttribute('aria-invalid'); });
    show(0);
  });
  $('rdc-start').addEventListener('click', function (e) { e.preventDefault(); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (current === 0) $('f-industry').focus({ preventScroll: true }); });
  form.addEventListener('input', function (ev) { var t = ev.target; if (t.id && t.getAttribute('aria-invalid') === 'true') setErr(t.id.replace('f-', ''), ''); });
  form.addEventListener('change', function (ev) { var t = ev.target; if (t.id && t.getAttribute('aria-invalid') === 'true') setErr(t.id.replace('f-', ''), ''); });
  show(0, false);
})();
