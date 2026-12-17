/* =====================================================================
   s5.js — المحطة ٥: الملاحظة والتفسير (PLAN_v3 §4 S5, book grade 2 p.11 steps 3–4, p.14)
   5.1 observe : same bench and pots as S1; drag the day slider ٠→٧; frames d0/d3/d7;
                 days ٢، ٤، ٦ both pots get the same water; a day strip fills (s5_a)
   5.2 lift    : day ٧ -> slider locks -> tap the foil on ب (s5_b) -> pale-yellow leaves
   5.3 record  : green / yellow swatch (s5_c) -> right ✔ stays (s5_c_ok) | wrong (s5_c_no)
   5.4 judge   : «توقعك» beside «ما شاهدته» -> نعم / لا (s5_d -> s5_d_yes | s5_d_no | s5_d_wrong)
   5.5 explain : three evidence cards (s5_e) -> right (s5_ok) | wrong s5_no1/s5_no2 + «أعد المشاهدة» (s5retry)
                 2nd wrong -> only the right card ringed (g_glow), labelled «الإجابة الصحيحة»
   5.6 end     : s5end, «التالي» guided. Store st5 = {first: 5.3, 5.4, 5.5 right on the first try}
   Contract: reads 'prediction' = {plant:'light'|'dark', reason} ('light' = plant أ, uncovered).
   ===================================================================== */
(function () {
  'use strict';
  window.SCREENS = window.SCREENS || [];

  var CSS = [
    '.sim-s5{justify-content:flex-start;gap:8px;padding-top:8px}',
    '.s5-bench{position:relative;flex:1 1 auto;min-height:40%;border-radius:28px;overflow:hidden;border:4px solid #fff;',
    '  box-shadow:0 0 0 2px #A9D2F0,0 16px 24px -16px rgba(10,40,60,.55);',
    '  background:linear-gradient(180deg,#CFE9FB 0%,#F4FAFF 52%,#B98A5A 52.5%,#9C6B3F 70%,#7D5230 100%)}',
    '.s5-sun{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;z-index:3;mix-blend-mode:screen;opacity:.9}',
    '.s5-sunfb{position:absolute;inset:0;pointer-events:none;z-index:3;background:radial-gradient(70% 60% at 92% -4%,rgba(255,236,160,.85),rgba(255,236,160,0) 70%),',
    '  repeating-linear-gradient(115deg,rgba(255,246,200,0) 0 40px,rgba(255,246,200,.16) 40px 70px)}',
    '.s5-pots{position:absolute;inset:4% 3% 3%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20%;z-index:2}',
    '.s5-pot{position:relative;min-height:0;border-radius:24px}',
    '.s5-pot .s5-img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;transition:opacity .8s}',
    '.s5-pot .s5-img.is-b{opacity:0}',
    '.s5-tag{position:absolute;top:4px;right:6px;z-index:4;width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;',
    '  font-size:27px;font-weight:700;color:#5A3A05;background:#FFF8E7;border:3px solid #C9A56E;box-shadow:0 3px 0 rgba(90,58,5,.35)}',
    '.s5-chip{position:absolute;left:50%;bottom:-2px;transform:translateX(-50%);z-index:5;white-space:nowrap;font-size:var(--fs-body)}',
    '.s5-leafhit{position:absolute;border-radius:50%;z-index:6;cursor:pointer}',
    '.s5-look{position:absolute;border-radius:50%;z-index:6;pointer-events:none;border:5px dashed #E9A21A;box-shadow:0 0 22px 6px rgba(255,209,102,.8);animation:s5-pop .4s both}',
    /* yellowed leaves: leaf-only recolour (SVG filter #s5-etiol) of the same render as plant أ */
    '.s5-etiol{filter:url(#s5-etiol)}',
    '.s5-daychip{position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:8;font-size:var(--fs-big);font-weight:700;animation:s5-pop .4s both}',
    '.s5-btnrow.s5-btnfloat{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);margin:0;z-index:9}',
    '.s5-nob{position:absolute;bottom:4px;inset-inline-end:6px;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;',
    '  font:700 24px/1 Calibri,sans-serif;color:#fff;background:#D64545;border:3px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.3);pointer-events:none;animation:s5-pop .3s both}',
    '.s5-crop{position:relative;overflow:hidden}',
    '.s5-crop img{position:absolute;max-width:none;width:1024% !important;height:1024% !important;left:-600%;top:-458%;object-fit:fill !important}',
    '.s5-over{position:absolute;z-index:7;pointer-events:none}',
    '.s5-over img{width:100%;height:100%;object-fit:contain}',
    '.s5-drop{position:absolute;width:6px;height:12px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#6FC1F2;z-index:7;pointer-events:none}',
    '.s5-foilfx{position:absolute;z-index:7;pointer-events:none}',
    '.s5-foilfx img{width:100%;height:100%;object-fit:contain}',
    '.s5-crumple{position:absolute;z-index:5;width:16%;aspect-ratio:1;pointer-events:none;animation:s5-pop .5s both}',
    '.s5-crumple img{width:100%;height:100%;object-fit:contain}',
    /* sun beam on plant أ: near-white, low alpha, screen blend, ends above the leaves, fades out (leaves keep their true green) */
    '.s5-beam{position:absolute;z-index:4;pointer-events:none;mix-blend-mode:screen;background:linear-gradient(200deg,rgba(255,255,255,0),rgba(255,252,230,.28) 60%,rgba(255,252,230,0));',
    '  clip-path:polygon(70% 0,100% 0,72% 45%,40% 45%);animation:s5-beam 1.8s ease-out both}',
    '@keyframes s5-beam{0%{opacity:0;transform:translate(20%,-20%)}45%{opacity:1;transform:none}100%{opacity:0;transform:none}}',
    '.s5-macro{position:absolute;z-index:8;top:4%;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:18px;font-weight:700;color:#205B45;animation:s5-pop .5s both}',
    '.s5-macro .pic{width:clamp(70px,11vmin,120px);height:clamp(70px,11vmin,120px);border-radius:50%;overflow:hidden;border:4px solid #fff;box-shadow:0 6px 12px rgba(0,0,0,.3);background:#ddd}',
    '.s5-macro .pic img{width:100%;height:100%;object-fit:cover}',
    '.s5-macro span{background:rgba(255,255,255,.92);border-radius:12px;padding:0 8px}',
    /* control area */
    '.s5-ctrl{flex:none;display:flex;flex-direction:column;gap:8px;align-items:stretch;min-height:0}',
    '.s5-sliderrow{display:flex;align-items:center;gap:14px;padding:6px 14px;border-radius:22px;background:rgba(255,255,255,.9);border:3px solid #87C76B}',
    '.s5-sliderrow[hidden]{display:none}',
    '.s5-day{flex:none;min-width:120px;font-size:var(--fs-big);font-weight:700;color:var(--green-800);text-align:center}',
    '.s5-range{flex:1;min-width:0;height:44px;accent-color:#E9A21A;cursor:pointer}',
    '.s5-range:disabled{cursor:default;opacity:.7}',
    '.s5-strip{display:grid;grid-template-columns:auto repeat(8,minmax(0,1fr));gap:3px;padding:6px 10px;border-radius:18px;background:rgba(255,253,244,.94);border:2px solid #E2C98F;font-weight:700;font-size:18px;color:#5A3A05}',
    '.s5-strip .hd{text-align:center;font-size:16px;color:#7A4B00}',
    '.s5-strip .rl{padding-inline-end:6px;white-space:nowrap}',
    '.s5-cell{height:28px;border-radius:8px;background:#EFE6D2;display:flex;align-items:center;justify-content:center;font-size:16px;transition:background .4s}',
    '.s5-cell.g{background:radial-gradient(circle,#5DA445 40%,#3F7E2E)}',
    '.s5-cell.f{background:linear-gradient(135deg,#E4E8EC,#AEB5BC);color:#555}',
    '.s5-cell.y{background:radial-gradient(circle,#E6DA82 40%,#CDBE5C)}',
    '.s5-cell.w::after{content:"";width:9px;height:13px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#3B8FCF}',
    '.s5-strip[hidden],.s5-log[hidden]{display:none}',
    '.s5-log{font-size:18px;font-weight:700;color:#1E5E8C;text-align:center;min-height:22px}',
    '.s5-q{display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 10px 2px}',
    '.s5-q[hidden]{display:none}',
    '.s5-qtext{font-size:var(--fs-big);font-weight:700;color:var(--green-800);text-align:center}',
    '.s5-opts{display:flex;justify-content:center;gap:22px;width:100%;margin-top:44px}',
    '.s5-sw{display:flex;align-items:center;gap:10px;padding:8px 22px 8px 12px;border-radius:22px;border:3px solid #87C76B;background:#fff;font-size:var(--fs-big);font-weight:700;color:var(--green-800);cursor:pointer;box-shadow:0 5px 0 rgba(32,91,69,.3)}',
    '.s5-sw .pic{width:58px;height:58px;border-radius:50%;overflow:hidden;flex:none}',
    '.s5-sw .pic img{width:100%;height:100%;object-fit:cover}',
    '.s5-yn{min-width:140px;justify-content:center;padding:10px 26px}',
    '.s5-compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:100%}',
    '.s5-panel{padding:8px 12px;border-radius:18px;background:#FFFDF4;border:3px solid #E9A21A;font-size:var(--fs-body);font-weight:700;color:var(--green-800);line-height:1.35}',
    '.s5-panel .hd{color:#7A4B00;font-size:18px}',
    '.s5-panel.flash{animation:s5-flash .5s ease-in-out 4 alternate}',
    '@keyframes s5-flash{to{box-shadow:0 0 0 5px #FFD166,0 0 24px 8px rgba(255,209,102,.9)}}',
    '.s5-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;width:100%;margin-top:44px}',
    '.s5-card{position:relative;padding:10px 14px;border-radius:20px;border:3px solid #87C76B;background:linear-gradient(180deg,#fff,#F3FBEE);font-size:var(--fs-body);font-weight:700;line-height:1.35;color:var(--green-800);cursor:pointer;',
    '  box-shadow:0 5px 0 rgba(32,91,69,.3)}',
    '.s5-gold{position:absolute;top:-16px;left:50%;transform:translateX(-50%);white-space:nowrap;padding:1px 12px;border-radius:12px;background:linear-gradient(180deg,#F2C14E,#C9821E);color:#fff;font-size:17px;border:2px solid #fff}',
    '.s5-btnrow{display:flex;justify-content:center;gap:16px;margin-top:40px}',
    '.s5-btnrow[hidden]{display:none}',
    '@keyframes s5-pop{0%{opacity:0;scale:.4}100%{opacity:1;scale:1}}',
    '.s5-card,.s5-yn{padding-bottom:24px}',
    '.s5-sw.sim-revealed{padding-bottom:30px}',
    '@media (orientation:portrait){.s5-bench{min-height:34%}.s5-opts{margin-top:92px !important}.s5-panel{padding:4px 10px}.s5-cards{margin-top:92px !important;gap:24px}.s5-pots{gap:14%}.s5-compare{grid-template-columns:minmax(0,1fr)}}',
    '@media (orientation:landscape) and (max-height:800px){.s5-strip{font-size:15px}.s5-cell{height:22px}.s5-opts,.s5-cards{margin-top:84px}.s5-cards{gap:22px}.s5-judging .s5-bench{min-height:22%}}'
  ].join('\n');

  var ART = {
    A: ['plants/bean_A_d0.png', 'plants/plant_light_d0.png'],
    A3: ['plants/bean_A_d3.png', 'plants/plant_light_d0.png'],
    /* plant أ (leaves in the light) grows through the week: fallback = the taller render plant_light_d5 */
    A7: ['plants/bean_A_d7.png', 'plants/plant_light_d5.png'],
    B: ['plants/bean_B_foil_d0.png', 'plants/plant_dark_d0.png'],
    B3: ['plants/bean_B_foil_d3.png', 'plants/bean_B_foil_d0.png', 'plants/plant_dark_d0.png'],
    B7: ['plants/bean_B_foil_d7.png', 'plants/bean_B_foil_d0.png', 'plants/plant_dark_d0.png'],
    /* plant_light_d0 = the same plant without foil; .s5-etiol turns only its green parts pale yellow */
    Bopen: ['plants/bean_B_open_d7.png', 'plants/plant_light_d0.png'],
    sun: ['plants/sun_shaft.png'],
    can: ['plants/can_idle.png', P2.FB.can],
    foil: ['plants/foil_roll.png', P2.FB.foil],
    crumple: ['plants/foil_crumpled.png', P2.FB.foil],
    leafG: ['plants/leaf_green.png'],
    leafY: ['plants/leaf_yellow.png'],
    leafSrc: 'plants/plant_light_d0.png'   // close-up source: the right-hand leaf of the bench render
  };
  /* leaf-only recolour: mask = green-dominant pixels (G > R), painted pale yellow (#D9CF7A at mid tone) over the original */
  var ETIOL_SVG = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="s5-etiol" color-interpolation-filters="sRGB">' +
    '<feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 4 0 0 0" result="m"/>' +
    '<feComposite in="m" in2="SourceAlpha" operator="in" result="m2"/>' +
    '<feColorMatrix in="SourceGraphic" type="matrix" values="0 1.25 0 0 .225  0 1.25 0 0 .185  0 .9 0 0 .03  0 0 0 1 0" result="y"/>' +
    '<feComposite in="y" in2="m2" operator="in" result="ym"/>' +
    '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="ym"/></feMerge></filter></svg>';
  var REASONS = ['لأن النبات يحتاج إلى الضوء.', 'لأن النبات يحتاج إلى الماء فقط.', 'لا أعرف، سأتحقق بالمشاهدة.'];
  /* evidence cards: the user's wording; k = right; no = its wrong line */
  var CARDS = [
    { t: 'صارت أوراق النبتة المغطاة صفراء، فالأوراق تحتاج إلى ضوء الشمس.', right: true },
    { t: 'النبتتان بقيتا سليمتين.', no: 's5_no1' },
    { t: 'النبتة المغطاة أوراقها نمت أفضل.', no: 's5_no2' }
  ];
  var CARD_ORDER = [1, 0, 2];   // the right card is never first
  var MAX_DAY = 7, WATER_DAYS = [2, 4, 6];

  function mount(root, api) {
    var h = api.h;
    root.appendChild(h('style', { text: CSS }));
    root.appendChild(h('div', { html: ETIOL_SVG, style: { position: 'absolute', width: '0', height: '0', overflow: 'hidden' } }));
    var first = true;
    var bench = h('div', { class: 's5-bench' });
    var sun = api.pic(ART.sun, { class: 's5-sun' });
    sun.addEventListener('error', function () { sun.remove(); bench.appendChild(h('div', { class: 's5-sunfb' })); });
    bench.appendChild(sun);
    var pots = h('div', { class: 's5-pots' });
    function pot(tag, paths, name, chip) {
      var p = h('div', { class: 's5-pot', 'aria-label': name });
      var im = api.pic(paths, { class: 's5-img', alt: '' });
      p.appendChild(im); p._img = im; p._key = paths[0];
      p.appendChild(h('span', { class: 's5-tag', text: tag }));
      p.appendChild(h('span', { class: 'chip white s5-chip', text: chip }));
      return p;
    }
    var potA = pot('أ', ART.A, 'النبتة الأولى', 'أوراقها مكشوفة');
    var potB = pot('ب', ART.B, 'النبتة الثانية', 'أوراقها مغطاة');
    pots.appendChild(potA); pots.appendChild(potB);   // RTL: أ right, ب left (as in S1)
    bench.appendChild(pots);
    root.appendChild(bench);

    function swap(p, paths) {
      if (p._key === paths[0]) return;
      p._key = paths[0];
      var nb = api.pic(paths, { class: 's5-img is-b' + (paths === ART.Bopen ? ' s5-etiol' : ''), alt: '' });
      p.insertBefore(nb, p._img.nextSibling);
      requestAnimationFrame(function () { requestAnimationFrame(function () { nb.classList.remove('is-b'); }); });
      var old = p._img; p._img = nb;
      api.timeout(function () { old.remove(); }, 850);
    }
    function overOn(p, rel, cls) {
      var br = bench.getBoundingClientRect(), r = p.getBoundingClientRect();
      var o = h('div', { class: cls || 's5-over' });
      o.style.left = (r.left - br.left + r.width * rel[0]) + 'px'; o.style.top = (r.top - br.top + r.height * rel[1]) + 'px';
      o.style.width = (r.width * rel[2]) + 'px'; o.style.height = (r.height * rel[3]) + 'px';
      bench.appendChild(o);
      return o;
    }
    /* place el on the leaf zone of the rendered plant image (object-fit:contain, bottom-aligned), not on fixed % of the pot box */
    function onLeaves(p, el, grow) {
      var im = p._img, r = p.getBoundingClientRect();
      var nw = im.naturalWidth || 1024, nh = im.naturalHeight || 1024;
      var k = Math.min(r.width / nw, r.height / nh), iw = nw * k, ih = nh * k, il = (r.width - iw) / 2, it = r.height - ih;
      var g = grow || 0;
      var x0 = il + iw * (0.30 - g), x1 = il + iw * (0.79 + g), y0 = it + ih * (0.36 - g), y1 = it + ih * (0.66 + g);
      var w = Math.max(72, x1 - x0), hh = Math.max(60, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      el.style.left = (cx - w / 2) + 'px'; el.style.top = (cy - hh / 2) + 'px';
      el.style.width = w + 'px'; el.style.height = hh + 'px';
    }
    /* leaf close-up: leaf_*.png if it exists, else a crop of the same leaf from the bench render (yellow = same crop, recoloured) */
    function leafPic(yellow) {
      var box = h('div', { class: 'pic' });
      var im = api.pic(yellow ? ART.leafY : ART.leafG, { alt: '' });
      im.addEventListener('error', function () {
        if (!im.classList.contains('pic-missing')) return;
        var c = api.pic([ART.leafSrc], { alt: '', class: yellow ? 's5-etiol' : '' });
        box.innerHTML = ''; box.classList.add('s5-crop'); box.appendChild(c);
      });
      box.appendChild(im);
      return box;
    }

    /* ---------- controls ---------- */
    var ctrl = h('div', { class: 's5-ctrl' });
    var dayLbl = h('div', { class: 's5-day', text: 'اليوم ' + api.num(0) });
    var range = h('input', { class: 's5-range', type: 'range', min: '0', max: String(MAX_DAY), step: '1', value: '0', 'aria-label': 'شريط الأيام' });
    var sliderRow = h('div', { class: 's5-sliderrow' }, [dayLbl, range]);
    var strip = h('div', { class: 's5-strip' });
    var cells = { A: [], B: [] };
    strip.appendChild(h('span', { class: 'hd', text: '' }));
    for (var d = 0; d <= MAX_DAY; d++) strip.appendChild(h('span', { class: 'hd', text: api.num(d) }));
    [['A', 'أ'], ['B', 'ب']].forEach(function (row) {
      strip.appendChild(h('span', { class: 'rl', text: row[1] }));
      for (var i = 0; i <= MAX_DAY; i++) { var c = h('span', { class: 's5-cell' }); cells[row[0]].push(c); strip.appendChild(c); }
    });
    var log = h('div', { class: 's5-log' });
    var q = h('div', { class: 's5-q', hidden: '' });
    ctrl.appendChild(sliderRow); ctrl.appendChild(strip); ctrl.appendChild(log); ctrl.appendChild(q);
    root.appendChild(ctrl);

    /* ---------- 5.1 observe ---------- */
    var shown = 0, watered = {}, busyWater = Promise.resolve();
    function fillTo(day) {
      for (var i = 0; i <= day; i++) {
        cells.A[i].classList.add('g');
        if (!cells.B[i].classList.contains('y')) { cells.B[i].classList.add('f'); cells.B[i].textContent = cells.B[i].classList.contains('w') ? '' : '؟'; }
      }
    }
    function framesFor(day) {
      if (day >= 7) return [ART.A7, ART.B7];
      if (day >= 4) return [ART.A7, ART.B3];   // plant أ is visibly taller from mid-week
      if (day >= 3) return [ART.A3, ART.B3];
      return [ART.A, ART.B];
    }
    function pour(p) {
      var o = overOn(p, [-0.1, -0.15, 0.75, 0.6]);
      var im = h('img', { alt: '' }); o.appendChild(im);
      return api.seq(im, api.frames('plants/can_pour_##.png', 6), 200).then(function (ok) {
        if (!api.alive()) return false;
        if (!ok) {
/* stand-in (same as screen 1): the drawn can, mirrored and tipped 68deg so the spout is its LOWEST point
             and points down at the soil; drops fall from the spout tip onto the soil top */
          var br = bench.getBoundingClientRect(), r = p.getBoundingClientRect();
          var s = Math.min(r.width, r.height), x0 = r.left - br.left + (r.width - s) / 2, y0 = r.top - br.top + (r.height - s);
          var cx = x0 + s / 2, soil = y0 + s * 0.57, W = s * 0.45;
          var tipX = cx + s * 0.08, tipY = soil - s * 0.15;
          o.style.left = (tipX - 0.168 * W) + 'px'; o.style.top = (tipY - 0.814 * W) + 'px';
          o.style.width = o.style.height = W + 'px';
          var ci = h('img', { src: P2.FB.can, alt: '' }); o.replaceChild(ci, im); im = ci;
          im.style.transform = 'scaleX(-1) rotate(68deg)';
          for (var i = 0; i < 18; i++) {
            var dr = h('span', { class: 's5-drop' });
            dr.style.left = (tipX - 3 + (Math.random() - 0.5) * s * 0.06) + 'px';
            dr.style.top = (tipY - 6) + 'px';
            bench.appendChild(dr);
            dr.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(' + (soil - tipY + s * 0.015).toFixed(0) + 'px)', opacity: 0 }], { duration: 700, delay: i * 60, easing: 'ease-in', fill: 'both' });
            (function (x) { api.timeout(function () { x.remove(); }, 1900); })(dr);
          }
          return api.wait(1300);
        }
        return true;
      }).then(function (ok) { o.remove(); return ok; });
    }
    function water(day) {
      if (watered[day]) return;
      watered[day] = true;
      busyWater = busyWater.then(function () { return pour(potA); }).then(function (ok) { return ok && pour(potB); }).then(function (ok) {
        if (!ok) return;
        cells.A[day].classList.add('w'); cells.B[day].classList.add('w'); cells.B[day].textContent = '';
        log.textContent = 'اليوم ' + api.num(day) + ': نسقي النبتتين بالماء نفسه (أ ✔ ب ✔)';
      });
    }
    function onDay() {
      var day = +range.value;
      if (day < shown) { range.value = String(shown); return; }   // time moves forward only
      if (day === shown) return;
      for (var dd = shown + 1; dd <= day; dd++) if (WATER_DAYS.indexOf(dd) >= 0) water(dd);
      shown = day;
      dayLbl.textContent = 'اليوم ' + api.num(day);
      var f = framesFor(day);
      swap(potA, f[0]); swap(potB, f[1]);
      fillTo(day);
      if (day >= MAX_DAY) {
        range.disabled = true;
        range.setAttribute('data-locked', '');
        api.unguide();
        busyWater.then(function () { return api.wait(500); }).then(function (ok) { if (ok) stepLift(); });
      }
    }
    api.on(range, 'input', onDay);
    api.on(range, 'change', onDay);
    fillTo(0);
    api.timeout(function () { api.guide(range, { shape: 'box' }); }, 300);
    api.say('s5_a');

    /* ---------- 5.2 lift the foil ---------- */
    function stepLift(replay) {
      var hit = h('div', { class: 's5-leafhit', role: 'button', 'aria-label': 'ورق الألومنيوم' });
      potB.appendChild(hit);
      if (replay) { swap(potB, ART.B7); }
      onLeaves(potB, hit, 0.04);
      var place = function () { if (hit.parentNode) onLeaves(potB, hit, 0.04); };
      api.on(window, 'resize', place);
      api.timeout(place, 900);   // after the frame cross-fade (new image may differ in size)
      api.guide(hit, { shape: 'circle' });
      api.say('s5_b');
      var done = false;
      api.tap(hit, function () {
        if (done) return; done = true;
        api.unguide(); hit.remove();
        var o = overOn(potB, [0, 0, 1, 1]);
        var im = h('img', { alt: '' }); o.appendChild(im);
        api.seq(im, api.frames('plants/hand_lift_##.png', 6), 220).then(function (ok) {
          if (!api.alive()) return false;
          o.remove();
          swap(potB, ART.Bopen);
          if (!ok) {   // stand-in: the foil sheet lifts off and flies to the bench
            var f = overOn(potB, [0.25, 0.08, 0.5, 0.4], 's5-foilfx');
            f.appendChild(api.pic(ART.foil, { alt: '' }));
            f.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(-60%,-30%) rotate(-25deg)', opacity: 1, offset: 0.4 }, { transform: 'translate(-90%,120%) rotate(-60deg) scale(.5)', opacity: 0 }],
              { duration: 1200, easing: 'ease-in-out', fill: 'both' });
            api.timeout(function () { f.remove(); }, 1300);
          }
          if (!bench.querySelector('.s5-crumple')) {
            var br = bench.getBoundingClientRect(), r = potB.getBoundingClientRect();
            var c = h('div', { class: 's5-crumple' }, [api.pic(ART.crumple, { alt: '' })]);
            c.style.left = Math.max(4, r.left - br.left - r.width * 0.05) + 'px';
            c.style.top = (r.bottom - br.top - r.width * 0.2) + 'px';
            api.timeout(function () { bench.appendChild(c); }, 900);
          }
          return api.wait(1300);
        }).then(function (ok) {
          if (!ok) return;
          if (replay) { replay(); return; }
          sliderRow.hidden = true;
          stepRecord();
        });
      });
    }

    /* ---------- helpers for choice questions ---------- */
    function ask(text, kids) {
      q.innerHTML = '';
      q.hidden = false;
      q.appendChild(h('div', { class: 's5-qtext', text: text }));
      kids.forEach(function (k) { q.appendChild(k); });
    }

    /* ---------- 5.3 record the colour ---------- */
    /* own voice line if the voice team adds it, else the step's own instruction (never «البطاقة» for a button) */
    function glowLine(code, fallback) { return api.voiceText(code) ? code : fallback; }
    function stepRecord() {
      strip.hidden = true; log.hidden = true;   // room for the bench, so plant ب stays big enough to judge
      cells.B[MAX_DAY].classList.remove('f'); cells.B[MAX_DAY].textContent = '';
      var swG = h('div', { class: 's5-sw', role: 'button', 'aria-label': 'خضراء' }, [leafPic(false), h('span', { text: 'خضراء' })]);
      var swY = h('div', { class: 's5-sw', role: 'button', 'aria-label': 'صفراء' }, [leafPic(true), h('span', { text: 'صفراء' })]);
      ask('ما لون أوراق النبتة الثانية (ب) الآن؟', [h('div', { class: 's5-opts' }, [swG, swY])]);
      var mac = macro();   // close-up of ب's leaves before the question (neutral label)
      var tries = 0, done = false, look = null;
      api.timeout(function () { api.guide([swG, swY], { choice: true }); }, 150);
      api.say('s5_c');
      api.tap(swY, function () {
        if (done) return; done = true;
        api.unguide();
        if (look) look.remove();
        (tries >= 2 ? api.reveal(swY) : api.ok(swY, { keep: true }));
        cells.B[MAX_DAY].classList.add('y');
        mac.done();
        api.say('s5_c_ok').then(function () { return api.wait(500); }).then(function (ok) { if (ok) stepJudge(); });
      });
      api.tap(swG, function () {
        if (done) return;
        tries++; first = false;
        api.no(swG);
        if (!look) { look = h('div', { class: 's5-look' }); onLeaves(potB, look, 0.06); potB.appendChild(look); }
        if (tries >= 2) {
          api.timeout(function () { api.guide(swY); }, 300);
          api.say(glowLine('s5_c_glow', 's5_c'));
        } else {
          api.say('s5_c_no');
          api.timeout(function () { api.guide([swG, swY], { choice: true }); }, 700);
        }
      });
    }
    function macro() {
      var lbB = h('span', { text: 'أوراق النبتة الثانية' });
      var mB = h('div', { class: 's5-macro', style: { left: '2%' } }, [leafPic(true), lbB]);
      bench.appendChild(mB);
      return {
        done: function () {   // after the right answer: both close-ups with their colours
          lbB.textContent = 'الثانية: صفراء';
          var mA = h('div', { class: 's5-macro', style: { right: '2%' } }, [leafPic(false), h('span', { text: 'الأولى: خضراء' })]);
          bench.appendChild(mA);
        }
      };
    }

    /* ---------- 5.4 judge the prediction ---------- */
    function stepJudge() {
      strip.hidden = true; log.hidden = true;
      root.classList.add('s5-judging');   // landscape: smaller bench so نعم / لا stay above the caption
      var pred = api.store.get('prediction', null);
      if (!pred || (pred.plant !== 'light' && pred.plant !== 'dark')) { stepExplain(); return; }
      var predText = pred.plant === 'light' ? 'تبقى أوراق النبتة الأولى (أ) المكشوفة خضراء.' : 'تبقى أوراق النبتة الثانية (ب) المغطاة خضراء.';
      var pPred = h('div', { class: 's5-panel' }, [h('div', { class: 'hd', text: 'توقعك' }), h('div', { text: predText }),
        pred.reason != null && REASONS[pred.reason] ? h('div', { class: 'hd', text: 'السبب: ' + REASONS[pred.reason] }) : null].filter(Boolean));
      var pSeen = h('div', { class: 's5-panel' }, [h('div', { class: 'hd', text: 'ما شاهدته بعد أسبوع' }),
        h('div', { text: 'أوراق النبتة الأولى (أ) بقيت خضراء، وأوراق النبتة الثانية (ب) صارت صفراء.' })]);
      var yes = h('div', { class: 's5-sw s5-yn', role: 'button', 'aria-label': 'نعم', text: 'نعم' });
      var no = h('div', { class: 's5-sw s5-yn', role: 'button', 'aria-label': 'لا', text: 'لا' });
      ask('هل كان توقعك صحيحًا؟', [h('div', { class: 's5-compare' }, [pPred, pSeen]), h('div', { class: 's5-opts' }, [yes, no])]);
      var right = pred.plant === 'light' ? yes : no, wrong = right === yes ? no : yes;
      var tries = 0, done = false;
      api.timeout(function () { api.guide([yes, no], { choice: true }); }, 150);
      api.say('s5_d');
      api.tap(right, function () {
        if (done) return; done = true;
        api.unguide();
        (tries >= 2 ? api.reveal(right) : api.ok(right, { keep: true }));
        api.say(right === yes ? 's5_d_yes' : 's5_d_no').then(function () { return api.wait(500); }).then(function (ok) { if (ok) stepExplain(); });
      });
      api.tap(wrong, function () {
        if (done) return;
        tries++; first = false;
        api.no(wrong);
        [pPred, pSeen].forEach(function (p) { p.classList.remove('flash'); void p.offsetWidth; p.classList.add('flash'); });
        if (tries >= 2) {
          api.timeout(function () { api.guide(right); }, 300);
          api.say(glowLine('s5_d_glow', 's5_d'));
        } else {
          api.say('s5_d_wrong');
          api.timeout(function () { api.guide([yes, no], { choice: true }); }, 700);
        }
      });
    }

    /* ---------- 5.5 explain with evidence ---------- */
    function stepExplain() {
      strip.hidden = true; log.hidden = true;
      root.classList.remove('s5-judging');
      var els = CARD_ORDER.map(function (i) {
        var c = CARDS[i];
        var el = h('div', { class: 's5-card', role: 'button', 'aria-label': c.t, text: c.t });
        el._c = c;
        return el;
      });
      var retry = h('button', { class: 'btn honey', type: 'button', text: 'أعد المشاهدة' });
      /* the button floats in the bench centre, so it can never fall under the caption box */
      var btnRow = h('div', { class: 's5-btnrow s5-btnfloat', hidden: '' }, retry);
      bench.appendChild(btnRow);
      ask('أي دليل يفسر النتيجة؟', [h('div', { class: 's5-cards' }, els)]);
      var rightEl = els.filter(function (e) { return e._c.right; })[0];
      var wrongCount = 0, done = false, waiting = false;
      function guideCards() { if (wrongCount >= 2) { api.guide(rightEl, { shape: 'box' }); } else api.guide(els, { choice: true, shape: 'box' }); }
      api.timeout(guideCards, 150);
      api.say('s5_e');
      els.forEach(function (el) {
        api.tap(el, function () {
          if (done || waiting) return;
          if (el._c.right) {
            done = true;
            api.unguide();
            (wrongCount >= 2 ? api.reveal(el) : api.ok(el, { keep: true }));
            if (wrongCount < 2) el.appendChild(h('span', { class: 's5-gold', text: 'الدليل الصحيح' }));
            var beam = overOn(potA, [-0.1, -0.35, 1.1, 0.95], 's5-beam');
            beam.style.zIndex = 4;
            api.timeout(function () { beam.remove(); }, 1900);
            api.say('s5_ok').then(function () { return api.wait(400); }).then(function (ok) { if (ok) finish(); });
            return;
          }
          wrongCount++; first = false;
          api.no(el, { badge: false });   // own ✘ inside the tapped card (the engine badge crossed into the next card)
          var nb = h('span', { class: 's5-nob', text: '✘' });
          el.appendChild(nb);
          api.timeout(function () { nb.remove(); }, 1900);
          if (wrongCount >= 2) {
            api.timeout(function () { api.guide(rightEl, { shape: 'box' }); }, 300);
            api.say(el._c.no).then(function (ok) { if (api.alive() && ok !== false && !done) api.say('g_glow'); });
            return;
          }
          api.unguide();   // nothing looks active while the hint plays
          waiting = true;
          api.say(el._c.no).then(function () {
            if (!api.alive() || done) return;
            btnRow.hidden = false;
            api.guide(retry);
            api.say('s5retry');
          });
        });
      });
      var replaying = false;
      api.tap(retry, function () {
        if (replaying) return; replaying = true;
        api.unguide();
        btnRow.hidden = true;
        /* replay the reveal only: day ٦ (foil on) -> day ٧ -> foil lifted again. Plant أ stays as it is. */
        var bm = bench.querySelectorAll('.s5-macro'); Array.prototype.forEach.call(bm, function (x) { x.style.visibility = 'hidden'; });
        var cr = bench.querySelector('.s5-crumple'); if (cr) cr.style.visibility = 'hidden';
        var dc = h('span', { class: 'chip white s5-daychip', text: 'اليوم ' + api.num(6) });
        bench.appendChild(dc);
        swap(potB, ART.B3);
        api.wait(1100).then(function (ok) {
          if (!ok) return;
          swap(potB, ART.B7);
          dc.textContent = 'اليوم ' + api.num(7);
          return api.wait(900);
        }).then(function (ok) {
          if (!ok) return;
          stepLift(function () {
            dc.remove();
            Array.prototype.forEach.call(bm, function (x) { x.style.visibility = ''; });
            if (cr) cr.style.visibility = '';
            replaying = false; waiting = false;
            guideCards();
            api.say('s5_e');
          });
        });
      });
    }

    /* ---------- 5.6 end ---------- */
    function finish() {
      api.store.set('st5', { first: first });
      api.complete();
      var next = P2.nextBtn(api);
      next.classList.remove('p2-next');
      bench.appendChild(h('div', { class: 's5-btnrow s5-btnfloat' }, next));
      api.tap(next, function () { api.unguide(); api.next(); });
      api.timeout(function () { api.guide(next); api.say('s5end'); }, 120);
    }
  }

  window.SCREENS[5] = { mount: mount, unmount: function () {} };
})();
