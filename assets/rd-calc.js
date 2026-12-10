/* BLF R&D calculator (prototype). Vanilla JS, no dependencies. New file; does not change site.js.
   PLACEHOLDER: every constant below is a demo assumption, to be confirmed by a BLF CPA before any public use. */
(function () {
  'use strict';

  var CONFIG = {
    // PLACEHOLDER, to be confirmed (from /workspace/blf-verifee-rd/spec.md, inferred, not verified):
    contractorShare: 0.65,     // share of U.S. contractor cost counted as QRE (IRC section 41 rule)
    likelyRate: 0.06,          // simplified demo credit rate on QRE (ASC "no prior history" rate)
    bandLow: 0.85,             // low = likely x 0.85
    bandHigh: 1.15,            // high = likely x 1.15
    lookbackMultiple: 3,       // earlier years = likely x 3 (potential only, depends on open tax years)
    sliderMin: 5, sliderMax: 100, sliderStep: 5, fallbackShare: 50,
    // TODO: ASC with prior history = 14% x max(0, QRE - 50% x average of the prior 3 years of QRE).
    //       Dropped for the demo (client bot, Dec 10). Needs a prior-spend input and CPA review.
    // TODO: section 280C reduction, payroll tax offset note for small startups, Regular Credit comparison.
    // PLACEHOLDER industry default R&D wage shares, copied from the teardown spec (a competitor's assumptions). Review with a BLF CPA.
    industries: [
      ['Artificial intelligence', 65], ['Semiconductors', 65], ['Software development', 65], ['Robotics', 60],
      ['Aerospace and defense', 55], ['Architecture', 50], ['Biosciences', 50], ['Engineering', 50],
      ['Pharmaceutical and medical', 50], ['Energy and alternative fuels', 35], ['Automotive and transportation', 30],
      ['Oil and gas', 30], ['Food and beverage', 25], ['Manufacturing', 25], ['Metal fabrication and machining', 25],
      ['Plastics and molding', 25], ['Tool, die and machinery', 25], ['Agriculture', 25], ['Something else', 50]
    ],
    states: ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming']
  };

  var STEP_TITLES = ['Your business basics', 'Refine your numbers', 'Where should we send your estimate?', 'Your estimate'];
  var root = document.getElementById('rdc');
  if (!root) return;
  var form = root.querySelector('form');
  var $ = function (id) { return document.getElementById(id); };
  var steps = [].slice.call(root.querySelectorAll('.rdc-step'));
  var bars = [].slice.call(root.querySelectorAll('.rdc-bar span'));
  var label = $('rdc-stepno'), live = $('rdc-live');
  var current = 0, shareTouched = false;

  // ---- populate selects
  var selInd = $('f-industry'), selSt = $('f-state');
  CONFIG.industries.forEach(function (o, i) { var op = new Option(o[0], String(i)); selInd.add(op); });
  CONFIG.states.forEach(function (s) { selSt.add(new Option(s, s)); });
  var slider = $('f-share'), sliderOut = $('f-share-out');
  slider.min = CONFIG.sliderMin; slider.max = CONFIG.sliderMax; slider.step = CONFIG.sliderStep;

  function setShare(v) { slider.value = v; sliderOut.textContent = v + '%'; slider.setAttribute('aria-valuetext', v + ' percent'); }
  setShare(CONFIG.fallbackShare);
  slider.addEventListener('input', function () { shareTouched = true; setShare(slider.value); });
  selInd.addEventListener('change', function () {
    var d = CONFIG.industries[+selInd.value];
    if (d) { setShare(d[1]); shareTouched = false; }
  });

  // ---- helpers
  function parseMoney(s) {
    s = String(s || '').replace(/[$,\s]/g, '');
    if (s === '' || !/^\d*\.?\d+$/.test(s)) return NaN;
    return parseFloat(s);
  }
  var fmt = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  function setErr(id, msg) {
    var f = $(id), e = $('e-' + id.replace('f-', ''));
    if (!f || !e) return;
    if (msg) { e.textContent = msg; e.classList.add('show'); f.setAttribute('aria-invalid', 'true'); }
    else { e.textContent = ''; e.classList.remove('show'); f.removeAttribute('aria-invalid'); }
  }
  function firstInvalid(ids) { for (var i = 0; i < ids.length; i++) { if ($(ids[i]).getAttribute('aria-invalid') === 'true') return $(ids[i]); } return null; }
  function announce(msg) { live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 30); }

  // ---- validation per step
  function validate(n) {
    var ids = [], v;
    if (n === 0) {
      ids = ['f-industry', 'f-wages', 'f-state'];
      setErr('f-industry', selInd.value === '' ? 'Choose your industry.' : '');
      v = parseMoney($('f-wages').value);
      setErr('f-wages', isNaN(v) ? 'Enter total R&D wages as a dollar amount, for example 600000.' : (v <= 0 ? 'Wages must be greater than zero.' : (v > 5e9 ? 'That number looks too large. Enter a smaller amount.' : '')));
      setErr('f-state', selSt.value === '' ? 'Choose your state.' : '');
    } else if (n === 1) {
      ids = ['f-supplies', 'f-contractors', 'f-revenue'];
      ids.forEach(function (id) {
        var raw = $(id).value.trim();
        if (raw === '') { setErr(id, ''); return; }
        var x = parseMoney(raw);
        setErr(id, isNaN(x) ? 'Enter a dollar amount, or leave it blank.' : (x < 0 ? 'Enter zero or more.' : (x > 5e10 ? 'That number looks too large.' : '')));
      });
    } else if (n === 2) {
      ids = ['f-name', 'f-email', 'f-phone'];
      var nm = $('f-name').value.trim(), em = $('f-email').value.trim(), ph = $('f-phone').value.replace(/\D/g, '');
      setErr('f-name', nm === '' ? 'Enter your name.' : (nm.length > 120 ? 'Name is too long.' : ''));
      setErr('f-email', em === '' ? 'Enter your email address.' : (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) || em.length > 200 ? 'Enter a valid email address, like name@company.com.' : ''));
      setErr('f-phone', $('f-phone').value.trim() === '' ? 'Enter your phone number.' : ((ph.length === 10 || (ph.length === 11 && ph.charAt(0) === '1')) ? '' : 'Enter a 10 digit phone number.'));
    }
    var bad = firstInvalid(ids);
    if (bad) { bad.focus(); announce('Please fix the highlighted fields. ' + (bad.id ? ($('e-' + bad.id.replace('f-', '')) || {}).textContent : '')); return false; }
    return true;
  }

  // ---- estimate (all constants from CONFIG)
  function estimate() {
    var wages = parseMoney($('f-wages').value) || 0;
    var share = +slider.value / 100;
    var supplies = parseMoney($('f-supplies').value) || 0;
    var contractors = parseMoney($('f-contractors').value) || 0;
    var qre = wages * share + supplies + CONFIG.contractorShare * contractors;
    var likely = qre * CONFIG.likelyRate;
    return { qre: qre, likely: likely, low: likely * CONFIG.bandLow, high: likely * CONFIG.bandHigh, lookback: likely * CONFIG.lookbackMultiple };
  }

  function renderResults(e) {
    var st = selSt.value, first = (form.querySelector('input[name=first]:checked') || {}).value;
    $('r-range').textContent = fmt(e.low) + ' to ' + fmt(e.high);
    $('r-likely').textContent = fmt(e.likely);
    $('r-state').textContent = 'Many states, possibly ' + st + ', offer their own R&D credit. It is not included in the federal figure above. A specialist can confirm what applies to you.';
    $('r-lookback').innerHTML = '';
    var b = document.createElement('b'); b.textContent = 'Up to ' + fmt(e.lookback);
    $('r-lookback').appendChild(b);
    $('r-lookback-note').textContent = first === 'yes'
      ? 'Potential credits for earlier years (amended returns), if you did qualifying work then and those tax years are still open. This depends on your actual records.'
      : 'Potential credits for up to 3 earlier years (amended returns), if you did qualifying work then and those tax years are still open. This depends on your actual records.';
  }

  // ---- step control
  function show(n, moveFocus) {
    current = n;
    steps.forEach(function (s, i) { s.hidden = i !== n; });
    bars.forEach(function (b, i) { b.classList.toggle('on', i <= n); });
    label.textContent = 'Step ' + (n + 1) + ' of 4';
    var h = steps[n].querySelector('h2');
    announce('Step ' + (n + 1) + ' of 4: ' + STEP_TITLES[n]);
    if (moveFocus !== false) { h.focus({ preventScroll: true }); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (!validate(current)) return;
    if (current === 2) {
      // TODO: GHL webhook. Send the lead (name, email, phone) plus inputs and the estimate to a GHL inbound webhook.
      // The webhook URL is supplied by Jon through the vault. Never put it in this repo. Nothing is submitted anywhere in this prototype.
      renderResults(estimate());
    }
    if (current < 3) show(current + 1);
  });
  [].slice.call(root.querySelectorAll('[data-back]')).forEach(function (b) {
    b.addEventListener('click', function () { show(Math.max(0, current - 1)); });
  });
  $('rdc-edit').addEventListener('click', function () { show(0); });
  $('rdc-again').addEventListener('click', function () {
    form.reset(); setShare(CONFIG.fallbackShare); shareTouched = false;
    [].slice.call(form.querySelectorAll('[aria-invalid]')).forEach(function (f) { f.removeAttribute('aria-invalid'); });
    [].slice.call(form.querySelectorAll('.rdc-err')).forEach(function (e) { e.textContent = ''; e.classList.remove('show'); });
    show(0);
  });
  // clear a field's error as the user fixes it
  form.addEventListener('input', function (ev) { var t = ev.target; if (t.getAttribute && t.getAttribute('aria-invalid') === 'true') { var e = $('e-' + t.id.replace('f-', '')); if (e) { e.textContent = ''; e.classList.remove('show'); } t.removeAttribute('aria-invalid'); } });
  show(0, false);
})();
