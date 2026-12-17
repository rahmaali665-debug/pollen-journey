/* تقييم الهدف: رحلة النحلة في شجرة الخوخ — سؤال واحد بالسحب والربط (بلا مكتبات، يعمل دون اتصال) */
(function () {
  'use strict';

  /* ---------- أدوات ---------- */
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(v) { return String(v).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function show(id) {
    ['cover', 'instr', 'quiz', 'result', 'teacher'].forEach(function (s) { $(s).classList.toggle('hidden', s !== id); });
    var s = $(id); s.classList.remove('screen-in'); void s.offsetWidth; s.classList.add('screen-in');
    window.scrollTo(0, 0);
  }

  /* ---------- السؤال (الهدف نفسه بصيغة الأمر) ----------
     المصدر: كتاب العلوم، الصف الثالث، الجزء الأول، ص٣٢–٣٤. */
  var STEM = 'اربط بين عملية تلقيح الأزهار وتكوّن البذور والثمار في دورة حياة شجرة الخوخ.';
  var HOW = 'اقرأ كل موقف، ثم اسحب النتيجة المناسبة وضعها بجانبه. انتبه: توجد بطاقتان زائدتان لا مكان لهما. ثم اضغط على «تحقق».';
  /* مواقف جديدة (ليست جمل «لحظة الربط» في النشاط) حتى يقيس السؤال الربط لا التذكر */
  var PAIRS = [
    { id: 'p1', cause: 'زارت نحلة زهرة خوخ، ثم طارت إلى زهرة خوخ ثانية وعلى جسمها مسحوق أصفر.', result: 'تصل حبوب اللقاح إلى الزهرة الثانية ويحدث التلقيح.',
      fb: 'المسحوق الأصفر هو حبوب اللقاح. عندما تنقله النحلة إلى الجزء الأنثوي في زهرة أخرى يحدث التلقيح.', station: 'المحطة ٣ «التلقيح»' },
    { id: 'p2', cause: 'وصلت حبة لقاح إلى الجزء الأنثوي في الزهرة، واندمجت مع البويضة.', result: 'تبدأ البذرة بالتكوّن.',
      fb: 'بعد التلقيح تندمج حبة اللقاح مع البويضة، فتتكوّن البذرة.', station: 'المحطة ٤ «البذرة»' },
    { id: 'p3', cause: 'بعد أسابيع سقطت بتلات الزهرة، وفي داخلها بذرة تنمو.', result: 'تنمو ثمرة الخوخ حول البذرة.',
      fb: 'بعد أن تتكوّن البذرة، تتكوّن ثمرة الخوخ حولها.', station: 'المحطة ٥ «الثمرة»' },
    { id: 'p4', cause: 'شجرة خوخ أزهرت، ولم تصل حبوب اللقاح إلى الجزء الأنثوي في أزهارها.', result: 'تذبل الأزهار ولا تتكوّن ثمار.',
      fb: 'الزهرة التي لا تصل حبوب اللقاح إلى جزئها الأنثوي لا يحدث فيها تلقيح، فلا تتكوّن بذرة ولا ثمرة.', station: 'المحطة ٣ «التلقيح»' }
  ];
  /* بطاقتان زائدتان (مشتتان): لا مكان صحيحًا لهما */
  var EXTRA = [
    { id: 'x1', result: 'تتكوّن الثمرة أولًا ثم تظهر الزهرة.', why: 'ترتيب خطأ: الزهرة تظهر أولًا، ثم يحدث التلقيح، ثم تتكوّن البذرة والثمرة.' },
    { id: 'x2', result: 'تتحول حبة اللقاح وحدها إلى بذرة.', why: 'تصور خطأ: حبة اللقاح لا تصير بذرة وحدها، بل تندمج مع البويضة.' }
  ];
  var N = PAIRS.length;
  function pairById(id) { var all = PAIRS.concat(EXTRA); for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; }

  /* ---------- الحالة ---------- */
  var S;
  function resetState() { S = { name: '', klass: '', links: [], started: null, finished: null, checked: false }; }

  /* ---------- رسم السؤال ---------- */
  function renderQuestion() {
    var card = $('qCard'); card.innerHTML = '';
    card.appendChild(el('p', 'q-stem', STEM));
    card.appendChild(el('p', 'q-how', HOW));
    var rows = el('div', 'm-rows');
    rows.appendChild(el('div', 'm-head', '<b>الموقف (السبب)</b><span></span><b class="res">النتيجة</b>'));
    PAIRS.forEach(function (p, i) {
      var r = el('div', 'm-row');
      r.appendChild(el('div', 'm-cause', '<span class="n">' + ar(i + 1) + '</span><span>' + p.cause + '</span>'));
      r.appendChild(el('div', 'm-arrow', '←'));
      var s = el('div', 'slot', '<span class="hint">ضع النتيجة هنا</span>'); s.dataset.pair = p.id;
      r.appendChild(s); rows.appendChild(r);
    });
    card.appendChild(rows);
    card.appendChild(el('div', 'pool-ttl', 'بطاقات النتائج'));
    var pool = el('div', 'pool'); pool.id = 'pool';
    var order;
    var ALL = PAIRS.concat(EXTRA);
    do { order = shuffle(ALL); } while (order.slice(0, N).map(function (p) { return p.id; }).join() === PAIRS.map(function (p) { return p.id; }).join());
    order.forEach(function (p) {
      var d = el('div', 'card-drag', p.result); d.dataset.id = p.id; d.setAttribute('role', 'button'); d.tabIndex = 0;
      makeDraggable(d); pool.appendChild(d);
    });
    card.appendChild(pool);
    var act = el('div', 'q-act'); act.id = 'qAct';
    var row = el('div', 'btn-row');
    var chk = el('button', 'btn leaf', 'تحقق'); chk.type = 'button'; chk.id = 'btnCheck'; chk.disabled = true;
    chk.addEventListener('click', function () { check(); });
    row.appendChild(chk); act.appendChild(row); card.appendChild(act);

    /* بديل السحب: اضغط على البطاقة ثم على المكان */
    rows.addEventListener('click', function (e) {
      if (S.checked) return;
      var s = e.target.closest('.slot'); var sel = document.querySelector('.card-drag.sel');
      if (s && sel && !sel.classList.contains('dragging')) { placeIn(sel, s); sel.classList.remove('sel'); }
    });
    pool.addEventListener('click', function (e) {
      if (S.checked) return;
      var sel = document.querySelector('.card-drag.sel');
      if (sel && sel.parentElement !== pool && !e.target.closest('.card-drag')) { backToPool(sel); sel.classList.remove('sel'); }
    });
  }
  function hintOf(slot) { return slot.querySelector('.hint'); }
  function updateSlots() {
    document.querySelectorAll('.m-row .slot').forEach(function (s) { var h = hintOf(s); if (h) h.style.display = s.querySelector('.card-drag') ? 'none' : ''; });
    var filled = document.querySelectorAll('.m-row .slot .card-drag').length;
    var b = $('btnCheck'); if (b) b.disabled = filled !== N;
  }
  function backToPool(card) { $('pool').appendChild(card); updateSlots(); }
  function placeIn(card, slot) {
    var existing = slot.querySelector('.card-drag');
    var from = card.parentElement;
    if (existing && existing !== card) {
      if (from && from.classList.contains('slot')) from.appendChild(existing); else $('pool').appendChild(existing);
    }
    slot.appendChild(card);
    updateSlots();
  }
  function slotAt(x, y) {
    var list = document.querySelectorAll('.m-row .slot');
    for (var i = 0; i < list.length; i++) { var r = list[i].getBoundingClientRect(); if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return list[i]; }
    return null;
  }
  function makeDraggable(card) {
    var drag = null;
    card.style.touchAction = 'none';
    card.addEventListener('pointerdown', function (e) {
      if (S.checked || (e.button != null && e.button > 0)) return;
      var r = card.getBoundingClientRect();
      drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, moved: false, ph: null };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);
    });
    function move(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved) {
        if (Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0) < 8) return;
        drag.moved = true;
        drag.ph = el('div', 'card-drag'); drag.ph.style.visibility = 'hidden'; drag.ph.style.width = drag.w + 'px'; drag.ph.textContent = card.textContent;
        card.parentElement.insertBefore(drag.ph, card);
        card.style.width = drag.w + 'px';
        card.classList.add('dragging');
      }
      e.preventDefault();
      card.style.left = (e.clientX - drag.dx) + 'px';
      card.style.top = (e.clientY - drag.dy) + 'px';
      var over = slotAt(e.clientX, e.clientY);
      document.querySelectorAll('.slot.over').forEach(function (s) { if (s !== over) s.classList.remove('over'); });
      if (over) over.classList.add('over');
    }
    function end(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      if (!d.moved) {
        var was = card.classList.contains('sel');
        document.querySelectorAll('.card-drag.sel').forEach(function (c) { c.classList.remove('sel'); });
        if (!was) card.classList.add('sel');
        return;
      }
      var over = e.type === 'pointercancel' ? null : slotAt(e.clientX, e.clientY);
      var pr = $('pool').getBoundingClientRect();
      var inPool = e.clientX >= pr.left && e.clientX <= pr.right && e.clientY >= pr.top && e.clientY <= pr.bottom;
      document.querySelectorAll('.slot.over').forEach(function (s) { s.classList.remove('over'); });
      card.classList.remove('dragging'); card.style.left = card.style.top = card.style.width = '';
      if (d.ph) d.ph.remove();
      if (over) placeIn(card, over); else if (inPool && e.type !== 'pointercancel') backToPool(card); else updateSlots();
    }
    card.addEventListener('keydown', function (e) {
      if (S.checked) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); var was = card.classList.contains('sel'); document.querySelectorAll('.card-drag.sel').forEach(function (c) { c.classList.remove('sel'); }); if (!was) card.classList.add('sel'); }
    });
  }

  /* ---------- التحقق والتغذية الراجعة ---------- */
  function check() {
    if (S.checked) return;
    S.checked = true; S.finished = new Date();
    $('btnCheck').disabled = true;
    document.querySelectorAll('.card-drag.sel').forEach(function (c) { c.classList.remove('sel'); });
    S.links = [];
    document.querySelectorAll('.m-row .slot').forEach(function (s, i) {
      var c = s.querySelector('.card-drag'); var id = c ? c.dataset.id : '';
      var good = id === s.dataset.pair;
      s.classList.add(good ? 'ok' : 'no');
      var m = el('img', 'mark'); m.src = 'img/' + (good ? 'check' : 'cross') + '.svg'; m.alt = good ? 'صحيح' : 'خطأ'; s.appendChild(m);
      var chosen = pairById(id);
      S.links.push({ q: i + 1, chosen: chosen ? chosen.result : '', correct: good });
    });
    var score = S.links.filter(function (a) { return a.correct; }).length;
    var ok = score === N;
    var act = $('qAct'); act.innerHTML = '';
    var html;
    if (ok) {
      html = '<img src="img/check.svg" alt=""><div>أحسنت! ربطت التلقيح بتكوّن البذور والثمار: تنقل النحلة حبوب اللقاح فيحدث التلقيح، ثم تتكوّن البذرة، ثم تنمو الثمرة حول البذرة. وإذا لم تصل حبوب اللقاح فلا تتكوّن بذرة ولا ثمرة.</div>';
    } else {
      html = '<img src="img/cross.svg" alt=""><div>ربطت ' + ar(score) + ' من ' + ar(N) + ' ربطًا صحيحًا. انظر إلى الربط الصحيح:<ul class="m-fb-list">';
      S.links.forEach(function (a, i) { if (!a.correct) html += '<li>' + PAIRS[i].fb + ' <span class="st">ارجع إلى ' + PAIRS[i].station + '</span></li>'; });
      html += '</ul></div>';
    }
    act.appendChild(el('div', 'fb ' + (ok ? 'good' : 'bad'), html));
    var row = el('div', 'btn-row');
    var nx = el('button', 'btn leaf', 'نتيجتي'); nx.type = 'button';
    nx.addEventListener('click', function () { renderResult(score); show('result'); });
    row.appendChild(nx); act.appendChild(row);
    sendResults(score);
    setTimeout(function () { act.scrollIntoView({ block: 'end', behavior: 'smooth' }); }, 60);
  }

  /* ---------- النتيجة ---------- */
  function renderResult(score) {
    var ok = score === N;
    var w = $('resWrap'); w.innerHTML = '';
    w.appendChild(el('div', 'headbar', '<div class="hex">★</div><div class="ttl"><b>نتيجتي في تقييم الهدف</b><small>' + escapeHtml(S.name) + (S.klass ? ' — ' + escapeHtml(S.klass) : '') + '</small></div>'));
    var p = el('div', 'panel');
    p.style.display = 'flex'; p.style.flexDirection = 'column'; p.style.gap = '16px';
    var stars = el('div', 'stars'); var nStars = score >= 4 ? 3 : score >= 3 ? 2 : score >= 2 ? 1 : 0;
    for (var i = 0; i < 3; i++) stars.appendChild(el('i', i < nStars ? '' : 'off'));
    p.appendChild(stars);
    p.appendChild(el('div', 'score-ring', '<b>' + ar(score) + '</b><small>من ' + ar(N) + '</small>'));
    if (ok) {
      p.appendChild(el('p', 'verdict pass', 'أحسنت! تحقق الهدف: ربطت بين تلقيح الأزهار وتكوّن البذور والثمار في دورة حياة شجرة الخوخ.'));
    } else {
      var v = el('div', 'verdict fail', 'لم يتحقق الهدف بعد. ارجع إلى هذه المحطات في نشاط «رحلة النحلة في شجرة الخوخ»، ثم أعد التقييم:');
      var ul = el('ul', 'st-list');
      var seen = []; S.links.forEach(function (a, i) { if (!a.correct && seen.indexOf(PAIRS[i].station) < 0) { seen.push(PAIRS[i].station); ul.appendChild(el('li', '', PAIRS[i].station)); } });
      v.appendChild(ul); p.appendChild(v);
    }
    var sent = el('p', 'sent hidden', 'تم إرسال نتيجتك إلى المعلم'); sent.id = 'sentMsg'; if (S.sent) sent.classList.remove('hidden');
    p.appendChild(sent);
    var row = el('div', 'btn-row');
    var again = el('button', 'btn honey', 'أعد التقييم'); again.type = 'button';
    again.addEventListener('click', function () { var n = S.name, k = S.klass; resetState(); S.name = n; S.klass = k; beginQuiz(); });
    row.appendChild(again); p.appendChild(row);
    w.appendChild(p);
    w.appendChild(el('div', 'guide', '<img src="img/guide_bee.png" alt=""><div class="bubble">' + (ok ? 'رائع يا عالم البستان! أكمل القراءة في الكتاب الإلكتروني.' : 'لا بأس، راجع المحطة ثم حاول مرة أخرى. أنت تستطيع!') + '</div>'));
  }

  /* ---------- إرسال النتيجة إلى المعلم ---------- */
  function sendResults(score) {
    var url = window.RESULTS_URL;
    if (!url || typeof fetch !== 'function') return;
    var payload = {
      sheet: 'تقييم الهدف',
      name: S.name, klass: S.klass, score: score,
      answers: S.links,
      level_scores: { '1': score, '2': '', '3': '' },
      started: S.started ? S.started.toISOString() : '', finished: S.finished ? S.finished.toISOString() : '',
      duration_s: S.started && S.finished ? Math.round((S.finished - S.started) / 1000) : 0
    };
    try {
      fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload) })
        .then(function () { S.sent = true; var m = $('sentMsg'); if (m) m.classList.remove('hidden'); })
        ['catch'](function () { /* بلا رسالة: لا نعطل التلميذ */ });
    } catch (e) { /* لا شيء */ }
  }

  function beginQuiz() { S.started = new Date(); renderQuestion(); show('quiz'); }

  /* ---------- عرض المعلم ---------- */
  function renderTeacher() {
    var w = $('tWrap'); w.innerHTML = '';
    w.appendChild(el('div', 'headbar', '<div class="hex">م</div><div class="ttl"><b>خاص بالمعلم: تصميم تقييم الهدف</b><small>رحلة النحلة في شجرة الخوخ - العلوم - الصف الثالث الابتدائي</small></div>'));
    var p = el('div', 'panel t-item');
    p.appendChild(el('div', 't-meta', 'الهدف: أن يربط التلميذ بين عملية تلقيح الأزهار وتكوّن البذور والثمار في دورة حياة شجرة الخوخ.'));
    p.appendChild(el('div', 't-meta', 'نوع السؤال: سؤال واحد بالسحب والربط (موقف ← نتيجة)، أربعة مواقف جديدة وست بطاقات نتائج (منها بطاقتان زائدتان)، يُصحَّح آليًا مع تغذية راجعة فورية.'));
    p.appendChild(el('p', 'q-stem', STEM));
    p.appendChild(el('div', 't-ans', 'الربط الصحيح:'));
    PAIRS.forEach(function (x, i) {
      var r = el('div', 't-pair');
      r.appendChild(el('div', 'm-cause', '<span class="n">' + ar(i + 1) + '</span><span>' + x.cause + '</span>'));
      r.appendChild(el('div', 'm-arrow', '←'));
      r.appendChild(el('div', 'card-drag', x.result));
      p.appendChild(r);
    });
    p.appendChild(el('div', 't-meta', 'التغذية الراجعة لكل ربط خاطئ:'));
    var ul = el('ul', 't-fb');
    PAIRS.forEach(function (x) { ul.appendChild(el('li', '', '<b>' + x.result + '</b> ' + x.fb + ' (ارجع إلى ' + x.station + ')')); });
    p.appendChild(ul);
    p.appendChild(el('div', 't-meta', 'البطاقتان الزائدتان (لا مكان لهما):'));
    var ux = el('ul', 't-fb');
    EXTRA.forEach(function (x) { ux.appendChild(el('li', '', '<b>' + x.result + '</b> ' + x.why)); });
    p.appendChild(ux);
    p.appendChild(el('div', 't-ans', 'معيار تحقق الهدف: ٤ من ٤ (الروابط الأربعة صحيحة). من لم يتحقق عنده الهدف يرجع إلى المحطة ثم يعيد التقييم.'));
    p.appendChild(el('div', 't-meta', 'المصدر: كتاب العلوم، الصف الثالث الابتدائي، الجزء الأول، ص٣٢–٣٤.'));
    w.appendChild(p);
  }

  function init() {
    resetState();
    if (/[?&]teacher=1\b/.test(location.search)) { renderTeacher(); show('teacher'); return; }
    $('btnCover').addEventListener('click', function () { show('instr'); });
    $('btnStart').addEventListener('click', function () {
      var n = $('inName').value.trim();
      if (!n) { $('nameErr').textContent = 'اكتب اسمك أولًا.'; $('fName').classList.add('err'); $('inName').focus(); return; }
      $('nameErr').textContent = ''; $('fName').classList.remove('err');
      resetState(); S.name = n; S.klass = $('inClass').value.trim();
      beginQuiz();
    });
    $('inName').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('btnStart').click(); });
  }
  window.__assess = { PAIRS: PAIRS, EXTRA: EXTRA, state: function () { return S; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
