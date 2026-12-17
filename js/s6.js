/* =====================================================================
   s6.js — النهاية «أنهيت رحلة حبة اللقاح» (PLAN_v3 §4 S6)
   6.1 sfx_ok, stars pop.
   6.2 four recap rows, read one by one (s6_l1..s6_l4); the row being read turns green ✔.
       ١ pollen helps produce seeds + the four carriers   ٢ seed parts   ٣ pomegranate life cycle
       ٤ leaves need sunlight
   6.3 rows whose station was not right on the first try get an amber dot (st2..st5).
       «ارجع إلى الكتاب» guided while v15 plays («أعد الرحلة» dimmed); afterwards «أعد الرحلة»
       is usable without a ring. No press within 10 s -> v15 once more.
   The bee flies a slow figure-eight in the side panel, wings flapping (8-frame sheet).
   ===================================================================== */
(function () {
  'use strict';
  window.SCREENS = window.SCREENS || [];

  var CSS = [
    '.sim-s6{padding:10px 16px 6px;justify-content:stretch;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,0) 40%),var(--s6-bg) center 70%/cover no-repeat}',
    '.s6-wrap{flex:1;min-height:0;display:grid;gap:12px 18px;grid-template-columns:minmax(0,1fr) minmax(200px,24%);align-items:stretch}',
    '.s6-card{min-height:0;display:flex;flex-direction:column;gap:8px;padding:10px 16px 12px;border-radius:28px;border:4px solid #fff;',
    '  background:radial-gradient(120% 90% at 50% 0%,rgba(255,255,255,.97),rgba(255,248,231,.95));box-shadow:0 0 0 2px #F2C45A,0 7px 0 var(--honey-700),0 22px 30px -14px rgba(10,40,25,.55)}',
    '.s6-head{display:flex;align-items:center;justify-content:center;gap:12px}',
    '.s6-title{margin:0;font-size:clamp(26px,3.8vmin,38px);font-weight:700;color:var(--green-800);text-align:center;line-height:1.2}',
    '.s6-head .stars i{width:34px;height:34px;animation:s6-star .5s cubic-bezier(.3,1.7,.5,1) both}',
    '.s6-head .stars i:nth-child(2){width:44px;height:44px;animation-delay:.15s}.s6-head .stars i:nth-child(3){animation-delay:.3s}',
    '@keyframes s6-star{0%{transform:scale(0) rotate(-40deg)}100%{transform:none}}',
    '.s6-list{list-style:none;margin:0;padding:0;flex:1;min-height:0;display:grid;grid-template-rows:repeat(4,minmax(0,1fr));gap:7px}',
    '.s6-row{position:relative;min-height:0;display:flex;align-items:center;gap:12px;padding:4px 12px 4px 8px;border-radius:20px;background:#fff;border:3px solid var(--green-200);',
    '  box-shadow:0 4px 0 rgba(32,91,69,.2);opacity:.35;transition:opacity .4s,border-color .4s,background .4s}',
    '.s6-row.on{opacity:1}',
    '.s6-row.is-read{border-color:#3E9B4F;background:linear-gradient(180deg,#F3FBEF,#E1F3D8)}',
    '.s6-pics{flex:none;height:100%;display:flex;align-items:center;gap:4px;direction:rtl}',
    '.s6-pic{position:relative;height:100%;aspect-ratio:1;max-height:118px;border-radius:14px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#fff,#E7F2FB)}',
    '.s6-pic img{width:100%;height:100%;object-fit:contain}',
    '.s6-pic.sm{max-height:62px}',
    '.s6-pic .lb{position:absolute;bottom:1px;left:50%;transform:translateX(-50%);width:max-content;max-width:96%;text-align:center;line-height:1.15;font-size:clamp(14px,1.9vmin,16px);font-weight:700;color:#205B45;background:rgba(255,255,255,.92);border-radius:8px;padding:0 4px}',
    /* stand-in for bean_B_open_d7: a copy of plant A laid on top, leaves only (the pot is cut out), tinted pale yellow */
    '.s6-pic img.s6-pale{position:absolute;inset:0;filter:sepia(.9) saturate(1.6) hue-rotate(5deg) brightness(1.2);',
    '  clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,45% 52%,66% 52%,66% 88%,36% 88%,36% 62%,45% 62%,45% 52%)}',
    '.s6-tiles{display:grid;grid-template-columns:repeat(3,auto);gap:2px 4px;align-items:center;height:100%}',
    '.s6-tiles .grp{display:flex;flex-direction:column;align-items:center;gap:1px;font-size:clamp(14px,1.9vmin,16px);line-height:1.15;font-weight:700;color:#5A3A05}',
    '.s6-tiles .two{display:flex;gap:3px}',
    '.s6-tiles img{width:clamp(34px,5.4vmin,54px);height:clamp(34px,5.4vmin,54px);object-fit:cover;border-radius:10px}',
    '.s6-div{width:2px;align-self:stretch;background:#E2C98F;margin:6px 2px}',
    '.s6-arrow{font-size:20px;font-weight:700;color:#E9A21A}',
    /* row ٢: the seed picture (cropped, clipped) in the middle of a 2:1 map; labels sit in the free margins with leader lines */
    '.s6-smap{position:relative;flex:none;height:100%;aspect-ratio:2;max-height:118px;direction:ltr}',
    '.s6-seed{position:absolute;left:25%;top:0;width:50%;height:100%;overflow:hidden;border-radius:14px;background:radial-gradient(circle at 50% 35%,#fff,#F6ECD8)}',
    '.s6-seed img{position:absolute;max-width:none;max-height:none;object-fit:contain}',
    '.s6-smap svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}',
    '.s6-smap line{stroke:#2B6E3E;stroke-width:2;vector-effect:non-scaling-stroke;stroke-linecap:round}',
    '.s6-smap .dot{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:#2B6E3E;box-shadow:0 0 0 2px #fff}',
    '.s6-smap .ld{position:absolute;white-space:nowrap;font-size:clamp(15px,2vmin,16px);line-height:1.25;font-weight:700;color:#fff;background:#2B6E3E;border-radius:8px;padding:0 6px;box-shadow:0 0 0 2px #fff}',
    '.s6-cycle{display:flex;align-items:center;gap:2px;height:100%;position:relative}',
    '.s6-cycle .s6-pic{max-height:66px}',
    '.s6-ret{position:absolute;left:4%;right:4%;bottom:-3px;height:10px;border:2px solid #E9A21A;border-top:0;border-radius:0 0 12px 12px;pointer-events:none}',
    '.s6-ret::after{content:"";position:absolute;right:-7px;top:-9px;border:6px solid transparent;border-top:0;border-bottom:10px solid #E9A21A}',
    '.s6-txt{flex:1;min-width:0;font-size:clamp(18px,2.7vmin,25px);font-weight:700;color:var(--ink);line-height:1.35;text-align:right;padding-left:34px}',
    '.s6-txt b{color:var(--green-700)}',
    '.s6-amber{display:inline-flex;vertical-align:middle;margin-inline-start:8px;white-space:nowrap;align-items:center;gap:5px;padding:0 8px 0 6px;border-radius:12px;background:#FFF4DE;border:2px solid #F2A93B;font-size:15px;font-weight:700;color:#8A5300;line-height:1.4}',
    '.s6-amber i{width:12px;height:12px;border-radius:50%;background:#F2A93B;box-shadow:0 0 6px rgba(242,169,59,.9)}',
    '.s6-off{opacity:.38;filter:grayscale(.65);pointer-events:none;transition:opacity .25s,filter .25s}',
    '.s6-side{min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:14px}',
    '.s6-beebox{position:relative;flex:1;min-height:0;width:100%}',
    '.s6-bee{position:absolute;left:0;top:0;pointer-events:none}',
    '.s6-btns{flex:none;display:flex;flex-direction:column;align-items:stretch;gap:14px;width:100%;padding:0 14px;box-sizing:border-box}',
    '.s6-btns .btn{width:100%;min-height:62px;padding:0 18px;font-size:clamp(21px,3vmin,27px)}',
    '.s6-btns .btn img{width:26px;height:26px}',
    '@media (orientation:portrait){',
    '  .s6-wrap{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto}',
    '  .s6-side{flex-direction:row;align-items:flex-end;gap:20px;padding-top:70px}',
    '  .s6-beebox{flex:0 1 40%;align-self:stretch;min-height:120px}',
    '  .s6-btns{flex:0 1 55%}',
    '}'
  ].join('\n');

  function mount(root, api) {
    var h = api.h;
    root.style.setProperty('--s6-bg', 'url("' + api.art('bg/bg_end.jpg') + '")');
    root.appendChild(h('style', { text: CSS }));
    function pic(paths, cls, label) {
      var d = h('div', { class: 's6-pic ' + (cls || '') }, api.pic(paths, { alt: '' }));
      if (label) d.appendChild(h('span', { class: 'lb', text: label }));
      return d;
    }

    /* row ١ */
    var tile = function (k, fb) { return api.pic(['carriers/tile_' + k + '.png'].concat(fb), { alt: '' }); };
    var r1pics = h('div', { class: 's6-pics' }, [
      pic(['pom/pom_palm_open.png', 'pom/pom_1_seed.png']),
      h('div', { class: 's6-tiles' }, [
        h('div', { class: 'grp' }, [h('div', { class: 'two' }, [tile('bee', ['carriers/bee_512.png']), tile('bird', ['carriers/bird_512.png'])]), h('span', { text: 'من زهرة إلى أخرى' })]),
        h('span', { class: 's6-div' }),
        h('div', { class: 'grp' }, [h('div', { class: 'two' }, [tile('wind', ['carriers/maize_a_03.png']), api.pic(['carriers/water/tile_water.png', P2.FB.pondTarget], { alt: '' })]), h('span', { text: 'في بعض النباتات' })])
      ])
    ]);
    /* row ٢: seed picture + three leader labels (dot on the part, line to a badge in the margin).
       seed_open.png crop: a 720 px square from (255,195); points from art/seed/seed_parts.json
       (embryo = tip of the LEFT half, coat = the peeled red skin, food = the right cotyledon). */
    var CROP = { x: 255, y: 195, s: 720 };
    var seedImg = api.pic(['seed/seed_open.png'], { alt: '' });
    var k = 1024 / CROP.s * 100;
    seedImg.style.width = seedImg.style.height = k + '%';
    seedImg.style.left = (-CROP.x / CROP.s * 100) + '%'; seedImg.style.top = (-CROP.y / CROP.s * 100) + '%';
    var seed = h('div', { class: 's6-smap' }, h('div', { class: 's6-seed' }, seedImg));
    var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 200 100'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    seed.appendChild(svg);
    // map x: seed box = 25%..75% of the 2:1 map (= 50..150 in viewBox units); y: 0..100
    var LD = [
      { t: 'جنين', px: 450, py: 294, lx: 16, ly: 12, css: { left: '0', top: '0' } },
      { t: 'غلاف', px: 483, py: 800, lx: 16, ly: 88, css: { left: '0', bottom: '0' } },
      { t: 'غذاء', px: 760, py: 500, lx: 186, ly: 45, css: { right: '0', top: '33%' } }
    ];
    LD.forEach(function (d) {
      var x = 50 + (d.px - CROP.x) / CROP.s * 100, y = (d.py - CROP.y) / CROP.s * 100;
      var ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', d.lx); ln.setAttribute('y1', d.ly); ln.setAttribute('x2', x); ln.setAttribute('y2', y);
      svg.appendChild(ln);
      seed.appendChild(h('span', { class: 'dot', style: { left: (x / 2) + '%', top: y + '%' } }));
      var l = h('span', { class: 'ld', text: d.t });
      Object.keys(d.css).forEach(function (p) { l.style[p] = d.css[p]; });
      seed.appendChild(l);
    });
    /* row ٣: the cycle strip, right -> left, with a thin return arrow 5 -> 1 */
    var CY = [['pom/pom_1_seed.png', 'بذرة'], ['pom/pom_2_sprout.png', 'بادرة'], ['pom/pom_3_tree.png', 'شجرة'], ['pom/pom_4_flowers.png', 'أزهار'], ['pom/pom_5_fruit.png', 'ثمار']];
    var cyc = h('div', { class: 's6-cycle' });
    CY.forEach(function (c, i) {
      if (i) cyc.appendChild(h('span', { class: 's6-arrow', text: '←' }));
      cyc.appendChild(pic([c[0]], '', c[1]));
    });
    cyc.appendChild(h('span', { class: 's6-ret' }));
    /* row ٤ */
    var r4pics = h('div', { class: 's6-pics' }, [
      pic(['plants/bean_A_d7.png', 'plants/plant_light_d5.png'], '', 'أ: أوراقها مكشوفة'),
      pic(['plants/bean_B_open_d7.png', 'plants/plant_light_d5.png'], '', 'ب: كانت أوراقها مغطاة')
    ]);
    /* Until bean_B_open_d7.png exists, plant B is the SAME plant as A (same size, same leaves) with its
       leaves turned pale yellow — never the small, wilted plant_dark_d5 (PLAN D8). */
    (function (im) {
      function chk() {
        if (!/plant_light_d5\.png$/.test(im.src) || im.nextSibling && im.nextSibling.classList && im.nextSibling.classList.contains('s6-pale')) return;
        var c = h('img', { class: 's6-pale', alt: '', src: im.src }); c.draggable = false;
        im.parentNode.insertBefore(c, im.nextSibling);
      }
      im.addEventListener('load', chk); if (im.complete) chk();
    })(r4pics.children[1].querySelector('img'));

    var ROWS = [
      { code: 's6_l1', st: 'st2', pics: r1pics, html: 'حبوب اللقاح <b>تساعد على إنتاج البذور</b>. ينقلها <b>النحل والطيور</b> من زهرة إلى أخرى، و<b>الرياح والماء</b> في بعض النباتات.' },
      { code: 's6_l2', st: 'st3', pics: h('div', { class: 's6-pics' }, seed), html: 'للبذرة <b>غلاف</b> يحميها من الجفاف، و<b>جنين</b> سينمو ويكبر، و<b>غذاء</b> يساعده على النمو.' },
      { code: 's6_l3', st: 'st4', pics: h('div', { class: 's6-pics' }, cyc), html: 'دورة حياة شجرة الرمان: <b>بذرة ← بادرة ← شجرة كبيرة ← أزهار ← ثمار فيها بذور</b>.' },
      { code: 's6_l4', st: 'st5', pics: r4pics, html: 'أوراق النبات تحتاج إلى <b>ضوء الشمس</b> لتصنع الغذاء.' }
    ];
    var list = h('ul', { class: 's6-list' });
    ROWS.forEach(function (r) {
      r.el = h('li', { class: 's6-row' }, [r.pics, h('span', { class: 's6-txt', html: r.html })]);
      var res = api.store.get(r.st, null);
      if (res && res.first === false) r.el.querySelector('.s6-txt').appendChild(h('span', { class: 's6-amber' }, [h('i'), 'راجعها']));
      list.appendChild(r.el);
    });
    var card = h('section', { class: 's6-card' }, [
      h('div', { class: 's6-head' }, [h('h1', { class: 's6-title', text: 'أنهيت رحلة حبة اللقاح' }), h('div', { class: 'stars', 'aria-hidden': 'true' }, [h('i'), h('i'), h('i')])]),
      list
    ]);
    var book = h('button', { class: 'btn big leaf', type: 'button' }, [h('img', { src: api.art('ui/back_w.svg'), alt: '' }), 'ارجع إلى الكتاب']);
    var again = h('button', { class: 'btn white', type: 'button' }, [h('img', { src: api.art('ui/replay.svg'), alt: '' }), 'أعد الرحلة']);
    var beeBox = h('div', { class: 's6-beebox' });
    var bee = h('div', { class: 's6-bee' }, h('div', { style: { position: 'absolute', inset: '0' } }));
    beeBox.appendChild(bee);
    var side = h('div', { class: 's6-side' }, [beeBox, h('div', { class: 's6-btns' }, [book, again])]);
    root.appendChild(h('div', { class: 's6-wrap' }, [card, side]));
    api.sprite(bee.firstChild, 'carriers/bee_fly_sheet.png', { fallback: 'carriers/bee_fly_512.png' });

    /* bee: slow figure-eight inside its box, facing its direction of travel */
    var t0 = performance.now(), prevX = 0;
    (function fly(now) {
      if (!api.alive()) return;
      var w = beeBox.clientWidth, hh = beeBox.clientHeight, s = Math.max(70, Math.min(w * 0.6, hh * 0.6, 200));
      bee.style.width = bee.style.height = s + 'px';
      var t = (now - t0) / 1000;
      var land = w > 0 && window.innerWidth > window.innerHeight;
      if (land) s = Math.max(60, Math.min(s, hh * 0.5));     // landscape: the guide arrow bounces in the lower part of this box
      var cy = land ? hh * 0.3 : hh / 2, ay = land ? Math.max(0, hh * 0.3 - s / 2) : (hh / 2 - s / 2) * 0.6;
      bee.style.width = bee.style.height = s + 'px';
      var x = w / 2 + Math.sin(t * 0.7) * (w / 2 - s / 2) * 0.85, y = cy + Math.sin(t * 1.4) * ay;
      var flip = x > prevX ? -1 : 1; prevX = x;
      bee.style.transform = 'translate(' + (x - s / 2).toFixed(1) + 'px,' + (y - s / 2 + Math.sin(now / 130) * 4).toFixed(1) + 'px) scaleX(' + flip + ')';
      requestAnimationFrame(fly);
    })(t0);

    var pressed = false, leaving = false, reading = true;
    /* while the rows are read, both buttons are inert (only the current target is active) */
    book.classList.add('s6-off'); again.classList.add('s6-off');
    api.tap(book, function () {
      if (reading) return;
      pressed = true; leaving = true;
      api.unguide();                         // no ring: the page may not be able to close itself
      again.classList.remove('s6-off');      // «أعد الرحلة» stays usable
      api.back();                            // engine: back / close, else says s6close
    });
    api.tap(again, function () { if (reading) return; pressed = true; api.unguide(); api.restart(); });

    api.complete();
    api.sfx('ok');
    /* read the rows one by one */
    var chain = api.wait(700);
    ROWS.forEach(function (r) {
      chain = chain.then(function (ok) {
        if (!ok || leaving) return false;
        r.el.classList.add('on', 'is-read');
        api.ok(r.el, { keep: true, sound: false });
        return api.say(r.code).then(function () { return api.alive() && !leaving; });
      });
    });
    ROWS.forEach(function (r, i) { api.timeout(function () { r.el.classList.add('on'); }, 300 + i * 150); });
    chain.then(function (ok) {
      if (!ok || leaving) return false;
      reading = false;
      book.classList.remove('s6-off');       // «أعد الرحلة» stays dimmed until v15 has ended
      api.guide(book);
      return api.say('v15').then(function () { return true; });
    }).then(function (ok) {
      if (!ok || !api.alive() || leaving) return;
      again.classList.remove('s6-off');
      api.guide(book, { keep: again });
      api.timeout(function () {
        if (pressed || leaving) return;
        api.say('v15');
      }, 10000);
    });
  }

  window.SCREENS[6] = { mount: mount, unmount: function () {} };
})();
