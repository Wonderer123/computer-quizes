/* RRB Computer Mock — quiz engine. No login, no build step. Works from GitHub Pages or by opening index.html. */
(function () {
  'use strict';

  var SETS = window.QUIZ_SETS || [];
  var CFG = Object.assign({ sheetUrl: '', examMinutes: 15, marksPerQ: 0.5, negPerQ: 0.125 }, window.QUIZ_CONFIG || {});
  var KEY = { name: 'rrbq.name', mode: 'rrbq.mode', hist: 'rrbq.history', live: 'rrbq.live', pending: 'rrbq.pending' };
  var LETTERS = 'ABCDE';
  var PIN_RE = /^(none of these|all of these|all of the above|none of the above)$/i;
  var TARGET_SEC = (CFG.examMinutes * 60) / 40;

  var S = null;          // the attempt in progress
  var timerId = null;
  var reviewFilter = 'all';

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function load(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  function fmtTime(sec) { sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function fmtMarks(n) { return String(Math.round(n * 1000) / 1000); }
  function fmtDate(ts) {
    var d = new Date(ts);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  }
  function getSet(id) { for (var i = 0; i < SETS.length; i++) if (SETS[i].id === id) return SETS[i]; return null; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function optionOrder(q) {
    var idx = q.o.map(function (_, i) { return i; });
    if (q.fixed) return idx;
    var pinned = idx.filter(function (i) { return PIN_RE.test(q.o[i][0].trim()); });
    var free = shuffle(idx.filter(function (i) { return pinned.indexOf(i) < 0; }));
    return free.concat(pinned);
  }
  function uid() { return 'A' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase(); }
  function show(view) {
    ['home', 'quiz', 'result'].forEach(function (v) { $('#view-' + v).hidden = v !== view; });
    window.scrollTo(0, 0);
  }

  /* ---------- modal ---------- */
  function modal(opts) {
    var m = $('#modal');
    m.innerHTML = '<div class="modal-back"></div><div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="m-title">' +
      '<h3 id="m-title">' + esc(opts.title) + '</h3><div class="modal-body">' + opts.body + '</div>' +
      '<div class="modal-actions">' + opts.actions.map(function (a, i) {
        return '<button class="btn ' + (a.cls || '') + '" data-i="' + i + '">' + esc(a.label) + '</button>';
      }).join('') + '</div></div>';
    m.hidden = false;
    function close() { m.hidden = true; m.innerHTML = ''; document.removeEventListener('keydown', onEsc); }
    function onEsc(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onEsc);
    $('.modal-back', m).onclick = close;
    $$('button[data-i]', m).forEach(function (b) {
      b.onclick = function () { var a = opts.actions[+b.dataset.i]; close(); if (a.onClick) a.onClick(); };
    });
    var primary = $('.modal-actions .btn:last-child', m); if (primary) primary.focus();
  }

  /* =====================================================================
     HOME
     ===================================================================== */
  function renderHome() {
    stopTimer();
    var name = load(KEY.name, '');
    var mode = load(KEY.mode, 'exam');
    var live = load(KEY.live, null);
    var hist = load(KEY.hist, []);
    var liveSet = live && getSet(live.setId);

    var html = '' +
      '<header class="hero"><div class="wrap">' +
        '<p class="eyebrow">IBPS RRB PO &amp; Clerk Mains · Computer Knowledge</p>' +
        '<h1>DBMS &amp; Memory: Mock Tests</h1>' +
        '<p class="lead">Asli exam jaisa pattern: 40 sawal, 20 marks, 15 minute, ¼ negative marking. Har option ka reason Hinglish me milega.</p>' +
        '<div class="pills"><span>+0.5 sahi</span><span>−0.125 galat</span><span>0 skip</span><span>~22 sec / sawal</span></div>' +
      '</div></header>' +
      '<div class="wrap home-body">' +
        (liveSet ? '<div class="card resume"><p><b>Aapka ek test adhoora hai:</b> ' + esc(liveSet.title) + ' (' + (live.mode === 'exam' ? 'Exam' : 'Practice') + ')' +
          (live.mode === 'exam' ? ', ' + fmtTime(live.remaining) + ' baaki' : '') + '</p>' +
          '<div style="display:flex;gap:8px"><button class="btn sm ghost" id="btn-discard">Chhod do</button><button class="btn sm primary" id="btn-resume">Wahi se shuru karo</button></div></div>' : '') +
        '<div class="card setup">' +
          '<label class="field" id="f-name"><span>Aapka naam</span>' +
            '<input id="inp-name" type="text" maxlength="40" autocomplete="name" placeholder="Jaise: Priya" value="' + esc(name) + '">' +
            '<div class="hint">Login nahi chahiye. Naam sirf result pehchanne ke liye hai.</div></label>' +
          '<div class="field"><span>Mode chuno</span><div class="seg" role="radiogroup" aria-label="Mode">' +
            '<button type="button" role="radio" data-mode="exam" aria-checked="' + (mode === 'exam') + '"><b>Exam mode</b><small>15 min timer. Answers aur reasons end me.</small></button>' +
            '<button type="button" role="radio" data-mode="practice" aria-checked="' + (mode === 'practice') + '"><b>Practice mode</b><small>No timer. Har answer ke turant baad reason.</small></button>' +
          '</div></div>' +
        '</div>' +
        '<div class="sets">' + SETS.map(setCard).join('') + '</div>' +
        historyHtml(hist) +
        '<div class="card how"><h3>Kaise chalega?</h3><ol>' +
          '<li>Naam likho, mode chuno, aur Set 1 ya Set 2 start karo.</li>' +
          '<li>Option par tap karo. Keyboard par <b>1–5</b> ya <b>A–E</b> se bhi answer de sakte ho.</li>' +
          '<li>Pakka na ho to <b>Mark for Review</b> karo, baad me wapas aao. Bilkul idea na ho to skip karo: galat answer par 0.125 marks katenge.</li>' +
          '<li>Submit ke baad score, topic-wise analysis aur har galat answer ka reason milega.</li>' +
        '</ol></div>' +
      '</div>' +
      '<footer class="site">Pattern: IBPS CRP RRBs-XV. Sawal RRB PYQs aur standard sources par based hain; har sawal ka source answer ke saath likha hai.</footer>';

    $('#view-home').innerHTML = html;
    show('home');

    var inp = $('#inp-name');
    inp.addEventListener('input', function () { store(KEY.name, inp.value.trim()); $('#f-name').classList.remove('err'); });
    $$('.seg button').forEach(function (b) {
      b.onclick = function () {
        store(KEY.mode, b.dataset.mode);
        $$('.seg button').forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); });
      };
    });
    $$('[data-start]').forEach(function (b) { b.onclick = function () { tryStart(b.dataset.start); }; });
    $$('[data-review]').forEach(function (b) {
      b.onclick = function () {
        var h = load(KEY.hist, []).filter(function (x) { return x.id === b.dataset.review; })[0];
        if (h) renderResult(h);
      };
    });
    var clr = $('#btn-clear-hist');
    if (clr) clr.onclick = function () {
      modal({ title: 'History delete karein?', body: '<p>Is device par save saare purane results hat jayenge.</p>',
        actions: [{ label: 'Nahi' }, { label: 'Haan, delete', cls: 'danger', onClick: function () { drop(KEY.hist); renderHome(); } }] });
    };
    if (liveSet) {
      $('#btn-resume').onclick = function () { S = live; renderQuiz(); };
      $('#btn-discard').onclick = function () { drop(KEY.live); renderHome(); };
    }
  }

  function setCard(set) {
    var topics = [];
    set.questions.forEach(function (q) { if (topics.indexOf(q.topic) < 0) topics.push(q.topic); });
    return '<article class="card set-card">' +
      '<h2>' + esc(set.title) + '</h2>' +
      '<p>' + esc(set.subtitle) + '</p>' +
      '<div class="set-meta"><span class="chip">' + set.questions.length + ' sawal</span><span class="chip">' + fmtMarks(set.questions.length * CFG.marksPerQ) + ' marks</span><span class="chip">' + CFG.examMinutes + ' min</span><span class="chip">5 options</span></div>' +
      '<div class="set-topics">' + topics.map(function (t) { return '<span class="chip lvl">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<p class="muted" style="font-size:.9rem">' + esc(set.blurb) + '</p>' +
      '<button class="btn primary" data-start="' + esc(set.id) + '">Start ' + esc(set.title.split('·')[0].trim()) + ' →</button>' +
    '</article>';
  }

  function historyHtml(hist) {
    if (!hist.length) return '';
    return '<div class="card hist"><h3>Aapke pichhle attempts (is device par)</h3>' +
      hist.map(function (h) {
        var set = getSet(h.setId);
        return '<div class="hist-row"><div><b>' + fmtMarks(h.score) + ' / ' + fmtMarks(h.total * CFG.marksPerQ) + '</b> · ' + esc(set ? set.title : h.setId) +
          '<br><small>' + esc(h.name || '—') + ' · ' + (h.mode === 'exam' ? 'Exam' : 'Practice') + ' · ' + fmtDate(h.ts) +
          ' · ✓' + h.correct + ' ✗' + h.wrong + ' –' + h.skipped + '</small></div>' +
          '<button class="btn sm" data-review="' + esc(h.id) + '">Analysis</button></div>';
      }).join('') +
      '<div class="hist-actions"><small class="muted">Last 20 attempts dikhte hain.</small><button class="btn sm ghost" id="btn-clear-hist">History clear karo</button></div></div>';
  }

  function tryStart(setId) {
    var inp = $('#inp-name');
    var name = inp.value.trim();
    if (!name) { $('#f-name').classList.add('err'); inp.focus(); return; }
    store(KEY.name, name);
    var live = load(KEY.live, null);
    if (live) {
      modal({ title: 'Naya test shuru karein?', body: '<p>Aapka pichhla adhoora test hat jayega.</p>',
        actions: [{ label: 'Cancel' }, { label: 'Haan, naya shuru', cls: 'primary', onClick: function () { startAttempt(setId); } }] });
    } else startAttempt(setId);
  }

  /* =====================================================================
     QUIZ
     ===================================================================== */
  function startAttempt(setId) {
    var set = getSet(setId);
    S = {
      v: 1, id: uid(), setId: setId, mode: load(KEY.mode, 'exam'), name: load(KEY.name, ''), startedAt: Date.now(),
      cur: 0, ord: set.questions.map(optionOrder),
      ans: {}, marked: {}, visited: { 0: true }, secs: {}, revealed: {},
      remaining: CFG.examMinutes * 60, elapsed: 0
    };
    persist();
    renderQuiz();
  }

  function persist() { if (S) store(KEY.live, S); }

  function renderQuiz() {
    var set = getSet(S.setId);
    var exam = S.mode === 'exam';
    $('#view-quiz').innerHTML =
      '<div class="qbar"><div class="wrap qbar-in">' +
        '<div class="qbar-title"><b>' + esc(set.title) + '</b><small>' + (exam ? 'Exam mode' : 'Practice mode') + ' · ' + esc(S.name) + '</small></div>' +
        '<div class="timer" id="timer" aria-live="off" title="' + (exam ? 'Time left' : 'Time spent') + '">' + (exam ? fmtTime(S.remaining) : fmtTime(S.elapsed)) + '</div>' +
        '<button class="btn sm pal-toggle" id="btn-pal" aria-label="Question palette">☰</button>' +
        '<button class="btn sm danger" id="btn-submit">Submit</button>' +
      '</div><div class="progress"><i id="prog"></i></div></div>' +
      '<div class="wrap qlayout">' +
        '<article class="card qpane" id="qpane"></article>' +
        '<aside class="card palette" id="palette" aria-label="Question palette"></aside>' +
      '</div>';
    show('quiz');
    $('#btn-submit').onclick = confirmSubmit;
    $('#btn-pal').onclick = function () { togglePalette(true); };
    renderQ();
    startTimer();
  }

  function renderQ() {
    var set = getSet(S.setId), n = set.questions.length, i = S.cur, q = set.questions[i], ord = S.ord[i];
    var chosen = S.ans[i];
    var reveal = S.mode === 'practice' && S.revealed[i];

    var opts = ord.map(function (oi, pos) {
      var cls = 'opt', mark = '';
      if (reveal) {
        if (oi === q.a) { cls += ' ok'; mark = '<span class="mark" aria-label="correct">✓</span>'; }
        else if (oi === chosen) { cls += ' bad'; mark = '<span class="mark" aria-label="wrong">✗</span>'; }
        else cls += ' dim';
      } else if (chosen === oi) cls += ' sel';
      return '<button class="' + cls + '" data-oi="' + oi + '"' + (reveal ? ' disabled' : '') + ' aria-pressed="' + (chosen === oi) + '">' +
        '<span class="ol">' + LETTERS[pos] + '</span><span class="ot">' + esc(q.o[oi][0]) + '</span>' + mark + '</button>';
    }).join('');

    var nav;
    if (S.mode === 'exam') {
      nav = '<button class="btn" id="b-prev"' + (i === 0 ? ' disabled' : '') + '>← Prev</button>' +
        '<button class="btn ghost" id="b-clear"' + (chosen == null ? ' disabled' : '') + '>Clear</button>' +
        '<span class="grow"></span>' +
        '<button class="btn rev" id="b-mark">' + (S.marked[i] ? 'Unmark' : 'Mark for Review') + ' &amp; Next</button>' +
        (i === n - 1 ? '<button class="btn primary" id="b-finish">Save &amp; Submit</button>' : '<button class="btn primary" id="b-next">Save &amp; Next →</button>');
    } else {
      nav = '<button class="btn" id="b-prev"' + (i === 0 ? ' disabled' : '') + '>← Prev</button><span class="grow"></span>' +
        (i === n - 1 ? '<button class="btn primary" id="b-finish">Test khatam karo</button>'
          : '<button class="btn ' + (reveal ? 'primary' : '') + '" id="b-next">' + (reveal ? 'Next →' : 'Skip →') + '</button>');
    }

    $('#qpane').innerHTML =
      '<div class="qmeta"><span class="qnum">Q' + (i + 1) + ' <small>/ ' + n + '</small></span>' +
        '<span class="chip">' + esc(q.topic) + '</span><span class="chip lvl">' + esc(q.lvl) + ' level</span>' +
        (q.bonus ? '<span class="chip warn">Bonus · RRB PYQ me nahi aaya</span>' : '') + '</div>' +
      '<h2 class="qtext">' + esc(q.q) + '</h2>' +
      '<div class="opts" role="group" aria-label="Options">' + opts + '</div>' +
      (reveal ? explainHtml(q, ord, chosen) : '') +
      '<div class="qnav">' + nav + '</div>' +
      '<p class="kbd-hint">Shortcut: 1–5 / A–E = option chuno · ← → = prev/next' + (S.mode === 'exam' ? ' · M = mark for review' : '') + '</p>';

    $$('.opt', $('#qpane')).forEach(function (b) { b.onclick = function () { choose(+b.dataset.oi); }; });
    bind('#b-prev', function () { go(S.cur - 1); });
    bind('#b-next', function () { go(S.cur + 1); });
    bind('#b-clear', function () { delete S.ans[S.cur]; persist(); renderQ(); });
    bind('#b-mark', function () {
      if (S.marked[S.cur]) delete S.marked[S.cur]; else S.marked[S.cur] = true;
      persist();
      if (S.cur < n - 1) go(S.cur + 1); else renderQ();
    });
    bind('#b-finish', confirmSubmit);

    $('#prog').style.width = (Object.keys(S.ans).length / n * 100) + '%';
    renderPalette();
  }

  function bind(sel, fn) { var el = $(sel); if (el) el.onclick = fn; }

  function choose(oi) {
    var i = S.cur;
    if (S.mode === 'practice') {
      if (S.revealed[i]) return;
      S.ans[i] = oi; S.revealed[i] = true;
      persist(); renderQ();
      var ex = $('.explain'); if (ex) ex.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      S.ans[i] = oi; persist(); renderQ();
    }
  }

  function go(i) {
    var n = getSet(S.setId).questions.length;
    if (i < 0 || i >= n) return;
    S.cur = i; S.visited[i] = true; persist();
    togglePalette(false);
    renderQ();
    var top = $('#qpane').getBoundingClientRect().top;
    if (top < 60 || top > window.innerHeight * .5) window.scrollTo({ top: Math.max(0, window.scrollY + top - 76), behavior: 'smooth' });
  }

  function paletteClass(i, q) {
    var c = S.ans[i];
    if (S.mode === 'practice') {
      if (S.revealed[i]) return c === q.a ? 'rok' : 'rbad';
      return S.visited[i] ? 'pn' : '';
    }
    var answered = c != null, marked = !!S.marked[i];
    if (answered && marked) return 'pam';
    if (marked) return 'pm';
    if (answered) return 'pa';
    if (S.visited[i]) return 'pn';
    return '';
  }

  function renderPalette() {
    var set = getSet(S.setId), qs = set.questions;
    var counts = { a: 0, n: 0, m: 0, v: 0, ok: 0, bad: 0 };
    var btns = qs.map(function (q, i) {
      var cls = paletteClass(i, q);
      if (cls === 'pa') counts.a++; else if (cls === 'pn') counts.n++; else if (cls === 'pm' || cls === 'pam') counts.m++;
      else if (cls === 'rok') counts.ok++; else if (cls === 'rbad') counts.bad++; else counts.v++;
      return '<button class="pal-btn ' + cls + (i === S.cur ? ' cur' : '') + '" data-q="' + i + '" aria-label="Question ' + (i + 1) + '">' + (i + 1) + '</button>';
    }).join('');
    var legend = S.mode === 'exam'
      ? '<span><i class="pa"></i>Answered (' + counts.a + ')</span><span><i class="pn"></i>Not answered (' + counts.n + ')</span>' +
        '<span><i class="pm"></i>Marked (' + counts.m + ')</span><span><i></i>Not visited (' + counts.v + ')</span>'
      : '<span><i class="rok"></i>Sahi (' + counts.ok + ')</span><span><i class="rbad"></i>Galat (' + counts.bad + ')</span>' +
        '<span><i class="pn"></i>Skipped (' + counts.n + ')</span><span><i></i>Not visited (' + counts.v + ')</span>';
    var pal = $('#palette');
    pal.innerHTML = '<button class="btn sm ghost pal-close" id="pal-close" aria-label="Close">✕</button>' +
      '<h3>Question palette</h3><div class="pal-grid">' + btns + '</div>' +
      '<div class="legend">' + legend + '</div>' +
      (S.mode === 'exam' ? '<p class="muted" style="font-size:.75rem;margin:10px 0 0">Marked + answered (hari bindi) wale sawal bhi check honge.</p>' : '') +
      '<button class="btn danger pal-submit" id="pal-submit">Submit test</button>';
    $$('.pal-btn', pal).forEach(function (b) { b.onclick = function () { go(+b.dataset.q); }; });
    $('#pal-close').onclick = function () { togglePalette(false); };
    $('#pal-submit').onclick = function () { togglePalette(false); confirmSubmit(); };
  }

  function togglePalette(open) {
    var pal = $('#palette'); if (!pal) return;
    pal.classList.toggle('open', open);
    var scrim = $('.scrim');
    if (open && !scrim) {
      scrim = document.createElement('div'); scrim.className = 'scrim';
      scrim.onclick = function () { togglePalette(false); };
      document.body.appendChild(scrim);
    } else if (!open && scrim) scrim.remove();
  }

  /* ---------- timer ---------- */
  function startTimer() {
    stopTimer();
    S._t = Date.now();
    timerId = setInterval(tick, 1000);
    updateTimer();
  }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function tick() {
    if (!S) return stopTimer();
    var now = Date.now(), d = (now - S._t) / 1000;
    S._t = now;
    S.secs[S.cur] = (S.secs[S.cur] || 0) + d;
    if (S.mode === 'exam') {
      S.remaining -= d;
      if (S.remaining <= 0) { S.remaining = 0; updateTimer(); finish(true); return; }
    } else S.elapsed += d;
    updateTimer();
    persist();
  }
  function updateTimer() {
    var t = $('#timer'); if (!t || !S) return;
    if (S.mode === 'exam') {
      t.textContent = fmtTime(S.remaining);
      t.classList.toggle('low', S.remaining <= 120);
    } else t.textContent = '⏱ ' + fmtTime(S.elapsed);
  }

  /* ---------- submit ---------- */
  function confirmSubmit() {
    var n = getSet(S.setId).questions.length;
    var answered = Object.keys(S.ans).length;
    var marked = Object.keys(S.marked).length;
    var body = '<table>' +
      '<tr><td>Answered</td><td>' + answered + '</td></tr>' +
      '<tr><td>Not answered</td><td>' + (n - answered) + '</td></tr>' +
      (S.mode === 'exam' ? '<tr><td>Marked for review</td><td>' + marked + '</td></tr>' : '') +
      (S.mode === 'exam' ? '<tr><td>Time left</td><td>' + fmtTime(S.remaining) + '</td></tr>' : '') +
      '</table><p>Submit ke baad answers change nahi honge.</p>';
    modal({ title: 'Test submit karein?', body: body,
      actions: [{ label: 'Wapas jao' }, { label: 'Submit', cls: 'danger', onClick: function () { finish(false); } }] });
  }

  function finish(auto) {
    stopTimer();
    togglePalette(false);
    var set = getSet(S.setId);
    var items = set.questions.map(function (q, i) {
      var c = S.ans[i];
      var counted = S.mode === 'exam' ? c != null : !!S.revealed[i];
      return { ch: counted ? c : null, ok: counted ? c === q.a : null, sec: Math.round(S.secs[i] || 0), ord: S.ord[i] };
    });
    var correct = items.filter(function (x) { return x.ok === true; }).length;
    var wrong = items.filter(function (x) { return x.ok === false; }).length;
    var R = {
      id: S.id, ts: Date.now(), name: S.name, setId: S.setId, mode: S.mode, total: items.length,
      correct: correct, wrong: wrong, skipped: items.length - correct - wrong,
      score: correct * CFG.marksPerQ - wrong * CFG.negPerQ,
      timeSec: Math.round(S.mode === 'exam' ? CFG.examMinutes * 60 - S.remaining : S.elapsed),
      auto: !!auto, sync: CFG.sheetUrl ? 'pending' : 'off', items: items
    };
    var hist = load(KEY.hist, []).filter(function (h) { return h.id !== R.id; });
    hist.unshift(R);
    store(KEY.hist, hist.slice(0, 20));
    drop(KEY.live);
    S = null;
    reviewFilter = 'all';
    renderResult(R);
    syncResult(R);
  }

  /* =====================================================================
     RESULT & ANALYSIS
     ===================================================================== */
  function topicStats(R) {
    var set = getSet(R.setId), map = {}, list = [];
    set.questions.forEach(function (q, i) {
      var it = R.items[i];
      if (!map[q.topic]) { map[q.topic] = { topic: q.topic, total: 0, correct: 0, wrong: 0, skipped: 0, sec: 0 }; list.push(map[q.topic]); }
      var t = map[q.topic];
      t.total++; t.sec += it.sec;
      if (it.ok === true) t.correct++; else if (it.ok === false) t.wrong++; else t.skipped++;
    });
    list.forEach(function (t) { t.marks = t.correct * CFG.marksPerQ - t.wrong * CFG.negPerQ; t.pct = t.correct / t.total; });
    return list;
  }

  function insights(R, topics) {
    var out = [];
    var attempted = R.correct + R.wrong;
    var acc = attempted ? Math.round(R.correct / attempted * 100) : 0;
    if (attempted) {
      out.push('Aapne <b>' + attempted + '</b> sawal attempt kiye, unme se <b>' + acc + '%</b> sahi. ' +
        (acc >= 80 ? 'Accuracy bahut achhi hai. Ab speed aur attempts badhao.' :
         acc >= 60 ? 'Accuracy theek hai. Galat answers ke reasons padhkar isse 80% tak le jao.' :
         'Accuracy kam hai. Exam me sirf woh sawal karo jinme confident ho, baaki skip karo.'));
    } else out.push('Aapne koi sawal attempt nahi kiya. Pehle <b>Practice mode</b> me explanations padh kar concepts clear karo.');
    if (R.wrong) {
      out.push('Negative marking se <b>' + fmtMarks(R.wrong * CFG.negPerQ) + ' marks</b> kate (' + R.wrong + ' galat × 0.125). ' +
        'Guess tabhi karo jab kam se kam 2 options pakka galat lag rahe hon.');
    }
    var weak = topics.filter(function (t) { return t.pct < 0.5; }).sort(function (a, b) { return a.pct - b.pct; });
    var strong = topics.filter(function (t) { return t.pct >= 0.75; });
    if (weak.length) out.push('<b>In topics ko revise karo:</b> ' + weak.map(function (t) { return esc(t.topic) + ' (' + t.correct + '/' + t.total + ')'; }).join(', ') + '. Neeche "Galat" filter lagakar unke reasons padho.');
    if (strong.length) out.push('<b>Strong topics:</b> ' + strong.map(function (t) { return esc(t.topic); }).join(', ') + '. Inhe exam me pehle aur jaldi karo.');
    if (R.mode === 'exam') {
      var avg = attempted ? R.timeSec / attempted : 0;
      out.push('Time: <b>' + fmtTime(R.timeSec) + '</b> laga' + (attempted ? ', yaani attempt kiye har sawal par ~' + Math.round(avg) + ' sec' : '') +
        '. Exam me ek sawal ke liye ~' + Math.round(TARGET_SEC) + ' sec milte hain. ' +
        (R.auto ? 'Time khatam ho gaya, isliye agli baar mushkil sawal par atko mat: Mark karo aur aage badho.' :
         R.timeSec < CFG.examMinutes * 60 * 0.6 ? 'Aapne jaldi khatam kiya. Bacha time marked sawal dobara check karne me lagao.' : ''));
    }
    var set = getSet(R.setId);
    var slow = R.items.map(function (it, i) { return { i: i, sec: it.sec }; })
      .filter(function (x) { return x.sec > TARGET_SEC * 2; })
      .sort(function (a, b) { return b.sec - a.sec; }).slice(0, 3);
    if (slow.length) out.push('Sabse zyada time inpar laga: ' + slow.map(function (x) {
      return 'Q' + (x.i + 1) + ' (' + esc(set.questions[x.i].topic) + ', ' + x.sec + 's)';
    }).join(', ') + '.');
    return out;
  }

  function renderResult(R) {
    var set = getSet(R.setId);
    if (!set) { renderHome(); return; }
    var topics = topicStats(R);
    var maxMarks = R.total * CFG.marksPerQ;
    var pct = Math.max(0, R.score) / maxMarks;
    var attempted = R.correct + R.wrong;
    var acc = attempted ? Math.round(R.correct / attempted * 100) : 0;
    var head = pct >= 0.75 ? 'Shandaar! 🎉' : pct >= 0.5 ? 'Achha prayas! 👍' : pct >= 0.25 ? 'Thodi aur practice chahiye' : 'Basics revise karo, ho jayega! 💪';
    var sorted = topics.slice().sort(function (a, b) { return a.pct - b.pct; });

    var html = '<div class="wrap result">' +
      '<div class="card res-head">' +
        '<div class="ring" style="--p:' + pct.toFixed(3) + '"><div><b>' + fmtMarks(R.score) + '</b><small>/ ' + fmtMarks(maxMarks) + ' marks</small></div></div>' +
        '<div class="res-info"><p class="eyebrow">' + esc(set.title) + ' · ' + (R.mode === 'exam' ? 'Exam mode' : 'Practice mode') + '</p>' +
          '<h1>' + head + '</h1><p>' + esc(R.name || '—') + ' · ' + fmtDate(R.ts) + '</p>' +
          (R.auto ? '<p class="note">Time khatam: test apne aap submit ho gaya.</p>' : '') +
          '<div id="sync">' + syncBadge(R.sync) + '</div>' +
          '<div class="res-actions">' +
            '<button class="btn primary" id="r-retake">Dobara do</button>' +
            '<button class="btn wa" id="r-share">WhatsApp par bhejo</button>' +
            '<button class="btn" id="r-home">Home</button>' +
          '</div></div>' +
      '</div>' +
      '<div class="stats">' +
        stat('Sahi', R.correct, 'ok') + stat('Galat', R.wrong, 'bad') + stat('Skip', R.skipped, 'skip') +
        stat('Accuracy', acc + '%') + stat('Time', fmtTime(R.timeSec)) + stat('Negative', '−' + fmtMarks(R.wrong * CFG.negPerQ), 'bad') +
      '</div>' +
      '<div class="card"><h3>Analysis</h3><ul class="insights">' + insights(R, topics).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h3>Topic-wise performance</h3><table class="topics"><thead><tr><th>Topic</th><th class="hide-sm">Progress</th><th style="text-align:right">Sahi</th><th style="text-align:right">Marks</th></tr></thead><tbody>' +
        sorted.map(function (t) {
          var badge = t.pct < 0.5 ? '<span class="badge weak">Revise</span>' : t.pct >= 0.75 ? '<span class="badge strong">Strong</span>' : '';
          return '<tr><td class="tname">' + esc(t.topic) + badge + '</td>' +
            '<td class="hide-sm"><div class="bar" title="' + t.correct + ' sahi, ' + t.wrong + ' galat, ' + t.skipped + ' skip">' +
              '<i class="c" style="width:' + (t.correct / t.total * 100) + '%"></i><i class="w" style="width:' + (t.wrong / t.total * 100) + '%"></i></div></td>' +
            '<td class="num">' + t.correct + '/' + t.total + '</td><td class="num">' + fmtMarks(t.marks) + '</td></tr>';
        }).join('') +
      '</tbody></table><p class="muted" style="font-size:.8rem;margin:10px 0 0">Hara = sahi, laal = galat, grey = skip. Sabse kamzor topic upar hai.</p></div>' +
      '<div class="card"><h3>Answer review</h3><p class="muted" style="margin:4px 0 0">Har sawal ke har option ka reason Hinglish me.</p>' +
        '<div class="filters" id="filters"></div><div id="review"></div></div>' +
    '</div>';

    $('#view-result').innerHTML = html;
    show('result');
    $('#r-home').onclick = renderHome;
    $('#r-retake').onclick = function () { store(KEY.mode, R.mode); startAttempt(R.setId); };
    $('#r-share').onclick = function () { shareWhatsApp(R, topics); };
    renderReview(R);
  }

  function stat(label, val, cls) { return '<div class="card stat ' + (cls || '') + '"><small>' + label + '</small><b>' + val + '</b></div>'; }

  function renderReview(R) {
    var set = getSet(R.setId);
    var counts = { all: R.total, bad: R.wrong, skip: R.skipped, ok: R.correct };
    var labels = { all: 'Sab', bad: 'Galat', skip: 'Skip', ok: 'Sahi' };
    $('#filters').innerHTML = ['all', 'bad', 'skip', 'ok'].map(function (f) {
      return '<button data-f="' + f + '" aria-pressed="' + (reviewFilter === f) + '">' + labels[f] + ' (' + counts[f] + ')</button>';
    }).join('');
    $$('#filters button').forEach(function (b) { b.onclick = function () { reviewFilter = b.dataset.f; renderReview(R); }; });

    var rows = set.questions.map(function (q, i) {
      var it = R.items[i];
      var st = it.ok === true ? 'ok' : it.ok === false ? 'bad' : 'skip';
      if (reviewFilter !== 'all' && reviewFilter !== st) return '';
      var res = st === 'ok' ? '✓ Sahi' : st === 'bad' ? '✗ Galat' : '– Skip';
      return '<div class="rv"><div class="rv-head"><span class="qnum">Q' + (i + 1) + '</span><span class="chip">' + esc(q.topic) + '</span>' +
        '<span class="chip lvl">' + esc(q.lvl) + '</span>' + (q.bonus ? '<span class="chip warn">Bonus</span>' : '') +
        '<span class="res ' + st + '">' + res + ' · ' + it.sec + 's</span></div>' +
        '<h3 class="qtext">' + esc(q.q) + '</h3>' + explainHtml(q, it.ord || q.o.map(function (_, k) { return k; }), it.ch) + '</div>';
    }).join('');
    $('#review').innerHTML = rows || '<p class="empty">Is filter me koi sawal nahi hai.</p>';
  }

  function explainHtml(q, ord, chosen) {
    var posOf = function (oi) { return LETTERS[ord.indexOf(oi)]; };
    var right = q.o[q.a];
    var head;
    if (chosen == null) {
      head = '<div class="verdict skip">Skip kiya. Sahi answer: ' + posOf(q.a) + '. ' + esc(right[0]) + '</div>';
    } else if (chosen === q.a) {
      head = '<div class="verdict ok">✓ Sahi jawab! +' + CFG.marksPerQ + '<p>' + esc(right[1]) + '</p></div>';
    } else {
      head = '<div class="verdict bad">✗ Galat jawab (−' + CFG.negPerQ + '). Aapne chuna: ' + posOf(chosen) + '. ' + esc(q.o[chosen][0]) +
        '<p><b>Kyun galat:</b> ' + esc(whyWrong(q.o[chosen][1])) + '</p>' +
        '<p><b>Sahi answer: ' + posOf(q.a) + '. ' + esc(right[0]) + '</b></p></div>';
    }
    var list = ord.map(function (oi, pos) {
      var isA = oi === q.a, isC = oi === chosen;
      return '<li class="' + (isA ? 'ok' : isC ? 'bad' : '') + '"><span class="ol">' + LETTERS[pos] + '</span><div><b>' + esc(q.o[oi][0]) + '</b>' +
        (isA ? '<em class="tag ok">Sahi answer</em>' : '') + (isC && !isA ? '<em class="tag">Aapka answer</em>' : '') +
        '<p>' + esc(q.o[oi][1]) + '</p></div></li>';
    }).join('');
    return '<section class="explain">' + head + '<h4>Har option kyun sahi / galat hai</h4><ul class="why">' + list + '</ul>' +
      (q.tip ? '<div class="tip"><b>💡 Yaad rakhne ka trick:</b> ' + esc(q.tip) + '</div>' : '') +
      '<p class="src">Source: ' + esc(q.src) + '</p></section>';
  }

  // "Galat. Data mining ..." → "Data mining ..." (the label already says it is wrong)
  function whyWrong(s) {
    var t = s.replace(/^Galat[.,]\s*/, '');
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function shareWhatsApp(R, topics) {
    var set = getSet(R.setId);
    var weak = topics.filter(function (t) { return t.pct < 0.5; }).map(function (t) { return t.topic; });
    var text = '📘 RRB Computer Mock: ' + set.title + ' (' + (R.mode === 'exam' ? 'Exam' : 'Practice') + ')\n' +
      '👤 ' + (R.name || '—') + '\n' +
      '🎯 Score: ' + fmtMarks(R.score) + ' / ' + fmtMarks(R.total * CFG.marksPerQ) + '\n' +
      '✅ ' + R.correct + '   ❌ ' + R.wrong + '   ⏭ ' + R.skipped + '   ⏱ ' + fmtTime(R.timeSec) + '\n' +
      (weak.length ? '📌 Revise: ' + weak.join(', ') + '\n' : '') +
      location.href.split('#')[0].split('?')[0];
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
  }

  /* =====================================================================
     SAVE TO GOOGLE SHEET (optional; see README)
     ===================================================================== */
  function syncBadge(state) {
    if (state === 'sent') return '<span class="sync ok">✓ Result save ho gaya</span>';
    if (state === 'pending') return '<span class="sync">Result save ho raha hai…</span>';
    if (state === 'failed') return '<span class="sync bad">Internet nahi tha. Result agli baar page kholne par save hoga.</span>';
    return '';
  }

  function payload(R) {
    var set = getSet(R.setId);
    return {
      attemptId: R.id, timestamp: new Date(R.ts).toISOString(), name: R.name, setId: R.setId, set: set.title,
      mode: R.mode, score: R.score, maxScore: R.total * CFG.marksPerQ, correct: R.correct, wrong: R.wrong, skipped: R.skipped,
      timeSec: R.timeSec, autoSubmitted: R.auto,
      topics: topicStats(R).map(function (t) { return t.topic + ' ' + t.correct + '/' + t.total; }).join(' | '),
      items: set.questions.map(function (q, i) {
        var it = R.items[i];
        return {
          n: i + 1, qid: q.id, topic: q.topic, lvl: q.lvl, question: q.q,
          chosen: it.ch == null ? '' : q.o[it.ch][0], correct: q.o[q.a][0],
          result: it.ok === true ? 'Correct' : it.ok === false ? 'Wrong' : 'Skipped', sec: it.sec
        };
      })
    };
  }

  function post(data) {
    return fetch(CFG.sheetUrl, {
      method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data)
    });
  }

  function markSync(id, state) {
    var hist = load(KEY.hist, []);
    hist.forEach(function (h) { if (h.id === id) h.sync = state; });
    store(KEY.hist, hist);
    var el = $('#sync'); if (el && !$('#view-result').hidden) el.innerHTML = syncBadge(state);
  }

  function syncResult(R) {
    if (!CFG.sheetUrl) return;
    var data = payload(R);
    post(data).then(function () { markSync(R.id, 'sent'); }).catch(function () {
      var pending = load(KEY.pending, []);
      pending.push(data);
      store(KEY.pending, pending.slice(-20));
      markSync(R.id, 'failed');
    });
  }

  function flushPending() {
    if (!CFG.sheetUrl) return;
    var pending = load(KEY.pending, []);
    if (!pending.length) return;
    drop(KEY.pending);
    pending.forEach(function (data) {
      post(data).then(function () { markSync(data.attemptId, 'sent'); }).catch(function () {
        var p = load(KEY.pending, []); p.push(data); store(KEY.pending, p.slice(-20));
      });
    });
  }

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    if (!S || $('#view-quiz').hidden || !$('#modal').hidden) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    var k = e.key.toLowerCase();
    var pos = '12345'.indexOf(k); if (pos < 0) pos = 'abcde'.indexOf(k);
    if (pos >= 0 && k.length === 1) { var oi = S.ord[S.cur][pos]; if (oi != null) { e.preventDefault(); choose(oi); } return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(S.cur + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(S.cur - 1); }
    else if (k === 'm' && S.mode === 'exam') { var b = $('#b-mark'); if (b) b.click(); }
  });

  window.addEventListener('beforeunload', function (e) {
    if (S && !$('#view-quiz').hidden) { persist(); e.preventDefault(); e.returnValue = ''; }
  });

  /* ---------- boot ---------- */
  if (!SETS.length) {
    document.body.innerHTML = '<p style="padding:24px;font:16px sans-serif">Questions load nahi hue. data/ folder check karein.</p>';
    return;
  }
  renderHome();
  flushPending();
})();
