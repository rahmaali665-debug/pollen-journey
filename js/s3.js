/* =====================================================================
   s3.js — المحطة ٣: داخل البذرة (PLAN_v3 §4 S3, book grade 2 p.20)
   A shell : tap the peanut pod -> it splits (pod_open_00..07) -> tag «القشرة» (s3_a1, s3_a2)
   B coat  : one kernel zooms in -> tap -> outline traces the thin skin, tag «الغلاف» (s3_b1, s3_b2)
             + silent inset: with its coat the seed stays plump, without it it dries
   C open  : tap the kernel (v06) -> coat peels, the two halves open (seed_open)
   D embryo: tap the small part at the tip (s3_c1) -> 4x lens, tag «الجنين», fact chip (s3_c2)
   E food  : tap the two big halves (s3_d1) -> golden specks flow from BOTH halves to the embryo (s3_d2)
   F check : drag each name to its function (s3_e0); guide the card only; right -> row green ✔ (stays);
             1st wrong -> v09 + part hint; 2nd wrong on the same card -> path hand + s3_i
   G end   : s3end, «التالي» guided. Store st3 = {first: no wrong drops}.
   ===================================================================== */
(function () {
  'use strict';
  window.SCREENS = window.SCREENS || [];

  var CSS = [
    '.sim-s3{background:center bottom / cover no-repeat;padding:12px 18px 10px;--s3-cw:150px;--s3-ch:62px}',
    '.s3-wrap{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:center}',
    '.s3-wrap.is-task{grid-template-columns:minmax(0,46fr) minmax(0,54fr)}',
    '.s3-task{display:none;flex-direction:column;gap:12px;min-height:0;min-width:0}',
    '.s3-wrap.is-task .s3-task{display:flex;animation:s3-rise .5s ease-out both}',
    '.s3-col{position:relative;height:100%;min-height:0;min-width:0;display:flex;align-items:center;justify-content:center}',
    '.s3-box{position:relative;flex:none;width:300px;height:300px}',
    '.s3-plate{position:absolute;left:10%;right:10%;bottom:4%;height:16%;border-radius:50%;background:radial-gradient(closest-side,rgba(90,58,5,.3),rgba(90,58,5,0));pointer-events:none}',
    '.s3-art{position:absolute;inset:-3%;pointer-events:none}',
    '.s3-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 12px 12px rgba(60,35,5,.35));transition:opacity .55s,transform .6s cubic-bezier(.3,1.3,.5,1)}',
    '.s3-art img.is-out{opacity:0}',
    '.s3-art img.is-small{transform:scale(.55)}',
    '.s3-hit{position:absolute;border-radius:50%;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent;transform:translate(-50%,-50%)}',
    '.s3-tag{position:absolute;z-index:3;white-space:nowrap;translate:-50% -50%;padding:2px 14px 1px;border-radius:16px;border:3px solid #fff;font-size:var(--fs-body,24px);font-weight:700;line-height:1.25;color:#fff;',
    '  background:linear-gradient(180deg,#6FBF63,#2B6E3E);box-shadow:0 3px 0 #163F30;animation:s3-pop .45s cubic-bezier(.3,1.6,.5,1) both;pointer-events:none;transition:opacity .4s}',
    '.s3-tag.brown{background:linear-gradient(180deg,#B98352,#7A4B22);box-shadow:0 3px 0 #4A2C10}',
    '.s3-tag.gold{background:linear-gradient(180deg,#F2C14E,#C9821E);box-shadow:0 3px 0 #7A4B00}',
    '.s3-tag.is-faded{opacity:0}',
    '.s3-tag.side-l{translate:calc(-100% - 10px) -50%}',
    '.s3-tag.side-r{translate:10px -50%}',
    '.s3-ring{position:absolute;z-index:2;border-radius:50%;translate:-50% -50%;border:5px solid #3E9B4F;box-shadow:0 0 0 3px #fff,0 0 24px 8px rgba(88,200,96,.85);pointer-events:none;animation:s3-pop .45s both}',
    '.s3-ring.pulse{animation:s3-ringp .6s ease-in-out 4 alternate}',
    '@keyframes s3-ringp{to{box-shadow:0 0 0 3px #fff,0 0 40px 18px rgba(88,200,96,1)}}',
    '.s3-art img.s3-trace{animation:s3-tr 1s ease-in-out infinite alternate}',
    '@keyframes s3-tr{from{filter:drop-shadow(0 0 2px #FFF3B0) drop-shadow(0 0 6px #FFD166)}to{filter:drop-shadow(0 0 4px #FFF3B0) drop-shadow(0 0 16px #FFB830)}}',
    '.s3-outline{position:absolute;z-index:2;inset:16% 10%;border-radius:48% 52% 46% 54%/55% 50% 50% 45%;border:4px dashed rgba(255,236,140,.95);box-shadow:0 0 18px 4px rgba(255,214,70,.8);pointer-events:none;',
    '  animation:s3-trace 1.4s linear infinite}',
    '@keyframes s3-trace{to{transform:rotate(3deg)}}',
    '.s3-glowpart{position:absolute;z-index:1;border-radius:50%;translate:-50% -50%;pointer-events:none;background:radial-gradient(closest-side,rgba(255,240,190,.85),rgba(255,226,140,0));animation:s3-warm 1s ease-in-out infinite alternate}',
    '@keyframes s3-warm{from{opacity:.55}to{opacity:1}}',
    '.s3-speck{position:absolute;z-index:3;width:7px;height:7px;margin:-3px;border-radius:50%;background:#F5C842;box-shadow:0 0 6px rgba(255,200,60,.95);pointer-events:none}',
    '.s3-lens{position:absolute;z-index:4;border-radius:50%;overflow:hidden;translate:-50% -50%;border:6px solid #C9A56E;box-shadow:0 0 0 4px #fff,0 12px 22px rgba(0,0,0,.4);pointer-events:none;',
    '  background:#F3E6CC no-repeat;animation:s3-pop .6s cubic-bezier(.3,1.4,.5,1) both}',
    '.s3-lens img{width:100%;height:100%;object-fit:cover}',
    '.s3-lens .pulse{position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 0 0 rgba(255,236,140,.0);animation:s3-lp 1.2s ease-in-out 3}',
    '@keyframes s3-lp{50%{box-shadow:inset 0 0 30px 12px rgba(255,236,140,.75)}}',
    '.s3-inset{position:absolute;z-index:5;left:2%;bottom:2%;display:flex;gap:10px;align-items:flex-end;padding:8px 10px 6px;border-radius:20px;background:rgba(255,253,244,.94);border:3px solid #E9A21A;',
    '  box-shadow:0 8px 16px -6px rgba(0,0,0,.4);animation:s3-pop .45s both}',
    '.s3-inset figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:18px;font-weight:700;color:#5A3A05}',
    '.s3-inset .pic{width:clamp(70px,11vmin,110px);height:clamp(70px,11vmin,110px);position:relative;border-radius:14px;background:radial-gradient(circle at 50% 30%,#FFF6D8,#F2D9A2)}',
    '.s3-inset .pic img{position:absolute;inset:4%;width:92%;height:92%;object-fit:contain}',
    '.s3-inset .dry img{animation:s3-dry 3s ease-in forwards}',
    '@keyframes s3-dry{to{transform:scale(.9);filter:saturate(.55) brightness(.86) contrast(1.15)}}',
    '.s3-inset .vap{position:absolute;left:30%;top:0;width:40%;height:50%;background:radial-gradient(closest-side,rgba(255,255,255,.8),rgba(255,255,255,0));animation:s3-vap 1.5s ease-out infinite}',
    '@keyframes s3-vap{0%{transform:translateY(10px);opacity:0}50%{opacity:.8}100%{transform:translateY(-20px);opacity:0}}',
    '.s3-inset .lamp{font-size:16px;color:#7A4B00;align-self:center;writing-mode:horizontal-tb}',
    '.s3-fact{position:absolute;z-index:5;left:50%;top:2%;translate:-50% 0;white-space:nowrap;padding:4px 18px 3px;border-radius:18px;border:3px solid #fff;font-size:var(--fs-body,24px);font-weight:700;color:#fff;',
    '  background:linear-gradient(180deg,#E3564A,#A8281E);box-shadow:0 3px 0 #6E160F;animation:s3-pop .45s both}',
    '.s3-fact b{background:#fff;color:#A8281E;border-radius:10px;padding:0 8px;margin-inline-end:8px}',
    '.s3-capcard{position:absolute;z-index:5;right:2%;top:4%;max-width:46%;padding:8px 14px;border-radius:18px;background:rgba(255,253,244,.95);border:3px solid #87C76B;font-size:var(--fs-body,24px);font-weight:700;color:#205B45;animation:s3-pop .45s both}',
    /* task side */
    '.s3-pool{position:relative;display:flex;justify-content:center;gap:14px;padding:12px;border-radius:26px;background:rgba(255,255,255,.6);border:3px dashed rgba(233,162,26,.75)}',
    '.s3-pool.is-empty{display:none}',
    '.s3-name{position:relative;z-index:6;width:var(--s3-cw);height:var(--s3-ch);flex:none;display:flex;align-items:center;justify-content:center;border-radius:22px;border:3px solid #fff;',
    '  font-size:var(--fs-big,28px);font-weight:700;color:#5A3A05;cursor:grab;background:linear-gradient(180deg,#FFF3C4,#FFD166 55%,#F2A93B);box-shadow:0 5px 0 #C9821E,0 10px 16px -6px rgba(0,0,0,.35)}',
    '.s3-name[data-locked]{cursor:default;color:#fff;background:linear-gradient(180deg,#8FD07A,#4E9C5B 55%,#2B6E3E);box-shadow:0 4px 0 #163F30}',
    '.s3-rows{display:flex;flex-direction:column;gap:12px}',
    '.s3-row{position:relative;display:flex;align-items:center;gap:14px;padding:10px 12px 10px 18px;border-radius:26px;background:linear-gradient(180deg,#fff,#FFF8E7);border:3px solid #B9E0A6;',
    '  box-shadow:0 5px 0 rgba(32,91,69,.22),0 14px 22px -14px rgba(10,40,25,.5)}',
    '.s3-row.sim-ok{border:5px solid #3E9B4F;background:linear-gradient(180deg,#F3FBEF,#CFEBC2)}',
    '.s3-hole{position:relative;flex:none;width:calc(var(--s3-cw) + 10px);height:calc(var(--s3-ch) + 10px);display:flex;align-items:center;justify-content:center;border-radius:24px;',
    '  border:4px dashed #87C76B;background:rgba(234,246,226,.7);font-size:32px;font-weight:700;color:#87C76B}',
    '.s3-rows.is-dragging .s3-hole:not([data-filled]){border-color:#FFD166;background:rgba(255,243,196,.92);animation:s3-slot 1.1s ease-in-out infinite}',
    '@keyframes s3-slot{0%,100%{box-shadow:0 0 0 3px #fff,0 0 12px 4px rgba(255,209,102,.6)}50%{box-shadow:0 0 0 3px #fff,0 0 28px 12px rgba(255,209,102,.95)}}',
    '.s3-hole[data-filled]{border:0;background:none;animation:none}',
    '.s3-hole[data-filled] .s3-q{display:none}',
    '.s3-hole.sim-drop-hover{border-style:solid;border-color:#E9A21A}',
    '.s3-fn{flex:1;min-width:0;font-size:var(--fs-big,28px);font-weight:700;line-height:1.3;color:#205B45;text-align:right}',
    '.s3-nextrow{display:flex;justify-content:center;margin-top:84px}',
    '.s3-nextrow[hidden]{display:none}',
    '@keyframes s3-pop{0%{opacity:0;scale:.3}100%{opacity:1;scale:1}}',
    '@keyframes s3-rise{0%{opacity:0;transform:translateY(24px)}100%{opacity:1;transform:none}}',
    '@media (orientation:landscape){.sim-s3{padding-top:50px}}',
    '@media (orientation:landscape) and (max-height:700px){.sim-s3{--s3-cw:136px;--s3-ch:56px}.s3-rows{gap:8px}.s3-row{padding:6px 10px 6px 14px}}',
    '@media (orientation:portrait){.s3-wrap.is-task{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;align-items:stretch}.s3-row{padding:6px 10px 6px 16px}}'
  ].join('\n');

  var PARTS = [
    { k: 'coat', name: 'الغلاف', fn: 'يحمي البذرة من الجفاف.', ok: 's3_g_coat', hint: 'v10' },
    { k: 'embryo', name: 'الجنين', fn: 'نبات صغير سينمو ويكبر.', ok: 's3_g_embryo', hint: 's3_h_embryo' },
    { k: 'food', name: 'الغذاء', fn: 'يساعد الجنين على النمو.', ok: 's3_g_food', hint: 's3_h_food' }
  ];
  var ROW_ORDER = ['embryo', 'food', 'coat'];   // rows never in the card order
  /* copy of art/seed/seed_parts.json (pixels of seed_open.png, 1024²); fetched again over http.
     food_L / food_R are the two halves; when only `food` exists both use it (mirrored). */
  var XY = { coat: { x: 483, y: 800, r: 55 }, embryo: { x: 450, y: 294, r: 75 }, food: { x: 463, y: 514, r: 120 },
    /* the two halves, measured from the alpha of the current seed_open.png (left 328-616 px, right 616-904 px) */
    food_L: { x: 470, y: 500, r: 135 }, food_R: { x: 760, y: 480, r: 130 } };
  var POD_SHELL = { x: 512, y: 512, r: 300 };

  function byK(k) { for (var i = 0; i < PARTS.length; i++) if (PARTS[i].k === k) return PARTS[i]; return null; }

  function mount(root, api) {
    var h = api.h;
    root.style.backgroundImage = 'url("' + api.art('bg/bg_lab.jpg') + '")';
    root.appendChild(h('style', { text: CSS }));

    var art = h('div', { class: 's3-art' });
    var box = h('div', { class: 's3-box' }, [h('div', { class: 's3-plate' }), art]);
    var col = h('div', { class: 's3-col' }, box);
    var names = {}, holes = {}, rows = {};
    var pool = h('div', { class: 's3-pool' });
    PARTS.forEach(function (p) { names[p.k] = h('div', { class: 's3-name', 'data-k': p.k, text: p.name }); pool.appendChild(names[p.k]); });
    var rowsBox = h('div', { class: 's3-rows' });
    ROW_ORDER.forEach(function (k) {
      holes[k] = h('div', { class: 's3-hole', 'data-drop': '', 'data-k': k }, h('span', { class: 's3-q', text: '؟' }));
      rows[k] = h('div', { class: 's3-row', 'data-k': k }, [holes[k], h('div', { class: 's3-fn', text: byK(k).fn })]);
      rowsBox.appendChild(rows[k]);
    });
    var next = P2.nextBtn(api);
    next.classList.remove('p2-next');
    var nextRow = h('div', { class: 's3-nextrow', hidden: '' }, next);
    var task = h('div', { class: 's3-task' }, [pool, rowsBox, nextRow]);
    var wrap = h('div', { class: 's3-wrap' }, [col, task]);
    root.appendChild(wrap);

    function fit() {
      var w = col.clientWidth, hh = col.clientHeight;
      if (!w || !hh) return;
      var s = Math.max(170, Math.floor(Math.min(w * 0.94, hh * 0.96)));
      box.style.width = box.style.height = s + 'px';
    }
    fit();
    api.on(window, 'resize', fit);
    api.timeout(fit, 60);
    try {
      if (window.fetch && location.protocol !== 'file:') {
        fetch(api.art('seed/seed_parts.json')).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
          if (!j) return;
          ['coat', 'embryo', 'food', 'food_L', 'food_R'].forEach(function (k) { if (j[k] && j[k].x != null) XY[k] = j[k]; });
          if (j.shell && j.shell.x != null) POD_SHELL = j.shell;
        }).catch(function () {});
      }
    } catch (e) { /* keep the copy */ }
    function halves() {
      if (XY.food_L && XY.food_R) return [XY.food_L, XY.food_R];
      var f = XY.food, e = XY.embryo;
      return [{ x: f.x - f.r * 0.55, y: f.y, r: f.r * 0.75 }, { x: f.x + f.r * 0.55, y: f.y + (f.y - e.y) * 0.1, r: f.r * 0.75 }];
    }
    /* % of the art box for a pixel of the 1024² render */
    function pct(p) { return { x: p.x / 10.24, y: p.y / 10.24 }; }
    function place(el, p, d) {   // centre at pixel p, diameter d (pixels of the render) in % of art
      var c = pct(p);
      el.style.left = c.x + '%'; el.style.top = c.y + '%';
      if (d) { el.style.width = (d / 10.24) + '%'; el.style.height = (d / 10.24) + '%'; }
      return el;
    }
    function hit(p, d, label) {
      var e = h('div', { class: 's3-hit', role: 'button', 'aria-label': label });
      place(e, p, d);
      art.appendChild(e);
      return e;
    }
    function tag(p, text, cls) {
      var t = h('span', { class: 's3-tag ' + (cls || ''), text: text });
      place(t, p);
      art.appendChild(t);
      return t;
    }
    /* a name tag beside a part ring, anchored to the ring edge (fixed gap in screen px, whatever the box size) */
    function sideTag(p, text, cls) {
      var right = p.x > 512;
      return tag({ x: right ? p.x + p.r : p.x - p.r, y: p.y }, text, (cls || '') + (right ? ' side-r' : ' side-l'));
    }
    var img = api.pic(['seed/pod_closed.png', P2.FB.pod], { alt: 'فول سوداني في قشرته' });
    art.appendChild(img);
    function show(paths) { img.setSrc(paths); }
    function play(pattern, n, ms) { return api.seq(img, api.frames(pattern, n), ms); }

    var tags = [];
    var first = true;

    /* ---------- A shell ---------- */
    function stepA() {
      var hp = hit({ x: 516, y: 486 }, 780, 'القشرة');   // pod_closed.png: opaque box 77..955 × 316..656 (ring hugs the pod, arrow clears the top bar)
      api.guide(hp, { shape: 'circle' });
      api.say('s3_a1');
      var done = false;
      api.tap(hp, function () {
        if (done) return; done = true;
        api.unguide(); hp.remove();
        api.sfx('ok');
        play('seed/pod_open_##.png', 8, 140).then(function (ok) {
          if (!api.alive()) return;
          if (!ok) {   // no open frames: the pod fades and the two kernels it held appear, so «البذور التي في داخلها» are seen
            img.classList.add('is-out');
            [{ x: 380, y: 512 }, { x: 650, y: 512 }].forEach(function (p) {
              var k = api.pic(['seed/seed_closed.png'], { alt: '' });
              k.style.cssText = 'inset:auto;width:40%;height:40%;translate:-50% -50%;animation:s3-pop .45s both';
              place(k, p); k.style.width = k.style.height = '40%';
              art.appendChild(k); tags.push(k);
            });
          }
          /* pod_open_07: the lifted half-shell is at the top (centre ~512,235), the two kernels lie in the lower half.
             seed_parts.json «shell» (x,y without r) wins when present. */
          var sp = POD_SHELL.r == null ? POD_SHELL : ok ? { x: 512, y: 235 } : { x: POD_SHELL.x, y: POD_SHELL.y - POD_SHELL.r * 0.75 };
          var t = tag(sp, 'القشرة', 'brown');
          tags.push(t);
          return api.say('s3_a2');
        }).then(function () { if (api.alive()) stepB(); });
      });
    }

    /* ---------- B coat ---------- */
    function stepB() {
      tags.forEach(function (t) { t.remove(); }); tags = [];
      img.classList.add('is-out');
      api.wait(450).then(function (ok) {
        if (!ok) return;
        show(['seed/seed_closed.png']);
        img.classList.remove('is-out');
        var hp = hit({ x: 512, y: 512 }, 700, 'البذرة');
        api.guide(hp, { shape: 'circle' });
        api.say('s3_b1');
        var done = false;
        api.tap(hp, function () {
          if (done) return; done = true;
          api.unguide(); hp.remove();
          var outline = { remove: function () { img.classList.remove('s3-trace'); } };
          img.classList.add('s3-trace');
          var t = tag({ x: 240, y: 340 }, 'الغلاف', 'brown');   // upper-left edge of the seed: the caption card (top right) cannot cover it
          var cap = h('div', { class: 's3-capcard', text: 'الغلاف رقيق، ويحمي البذرة من الجفاف.' });
          box.appendChild(cap);
          dryInset();
          api.say('s3_b2').then(function () { return api.wait(600); }).then(function (ok) {
            if (!ok) return;
            outline.remove(); t.remove(); cap.remove();
            var ins = box.querySelector('.s3-inset'); if (ins) ins.remove();
            stepC();
          });
        });
      });
    }
    function dryInset() {   // silent: with its coat the seed stays plump, without it it dries
      var fr = ['seed/seed_coat_torn_0.png', 'seed/seed_coat_torn_1.png', 'seed/seed_coat_torn_2.png'];
      // show the inset only when all its own pictures exist (no look-alike fallback that contradicts the caption)
      Promise.all(['seed/seed_coat_ok.png'].concat(fr).map(function (p) {
        return new Promise(function (res) { var t = new Image(); t.onload = function () { res(t.naturalWidth > 0); }; t.onerror = function () { res(false); }; t.src = 'art/' + p; });
      })).then(function (all) {
        if (!api.alive() || !all.every(Boolean) || !box.querySelector('.s3-capcard') || box.querySelector('.s3-inset')) return;
        var ok = api.pic(['seed/seed_coat_ok.png'], { alt: '' });
        var torn = api.pic([fr[0]], { alt: '' });
        var dry = h('div', { class: 'pic' }, [torn, h('span', { class: 'vap' })]);   // the frames themselves shrink and wrinkle
        box.appendChild(h('div', { class: 's3-inset' }, [
          h('figure', {}, [h('div', { class: 'pic' }, ok), h('figcaption', { text: 'بغلافها' })]),
          h('figure', {}, [dry, h('figcaption', { text: 'بلا غلاف… تجف البذرة' })])
        ]));
        api.seq(torn, fr, 1000);
      });
    }

    /* ---------- C open ---------- */
    function stepC() {
      var hp = hit({ x: 512, y: 512 }, 700, 'البذرة');
      api.guide(hp, { shape: 'circle' });
      api.say('v06');
      /* warm the cache while v06 plays, so the peel starts at once on the tap */
      api.frames('seed/seed_peel_##.png', 8).concat(['seed/seed_open.png']).forEach(function (p) { api.preload(p); });
      var done = false;
      api.tap(hp, function () {
        if (done) return; done = true;
        api.unguide(); hp.remove();
        api.sfx('ok');
        var flakes = [];
        /* the open seed is preloaded, then the current frame fades out and seed_open fades in (no empty flash) */
        function toOpen() {
          return api.preload('seed/seed_open.png').then(function () { return api.wait(350); }).then(function (a) {
            if (!a) return false;
            img.classList.add('is-out');
            return api.wait(560);
          }).then(function (a) {
            if (!a) return false;
            img.getAnimations().forEach(function (an) { an.cancel(); });
            flakes.forEach(function (f) { f.remove(); }); flakes = [];
            show(['seed/seed_open.png']);
            img.classList.remove('is-out');
            return api.wait(600);
          });
        }
        /* no peel frames: thin red-brown flakes lift off the kernel outline and drift to where the
           peeled coat lies in seed_open (coat 483,800), while the kernel turns ivory */
        function peelFallback() {
          var W = art.clientWidth || 300;
          [[290, 440, -40], [420, 370, 30], [570, 372, -25], [720, 420, 45], [350, 600, 20], [640, 610, -35]].forEach(function (f, i) {
            var s = h('span', { 'aria-hidden': 'true' });
            s.style.cssText = 'position:absolute;pointer-events:none;border-radius:62% 38% 55% 45%;opacity:0;' +
              'background:linear-gradient(135deg,rgba(196,104,80,.95),rgba(142,63,44,.9));box-shadow:0 2px 3px rgba(60,25,10,.3)';
            place(s, { x: f[0], y: f[1] }, 110);
            s.style.height = (60 / 10.24) + '%';
            art.appendChild(s);
            flakes.push(s);
            var dx = (483 + (i % 3 - 1) * 40 - f[0]) / 1024 * W, dy = (800 + (i % 2) * 30 - f[1]) / 1024 * W;
            s.animate([
              { transform: 'translate(-50%,-50%) rotate(0deg) scale(1)', opacity: 0 },
              { transform: 'translate(-50%,-50%) rotate(0deg) scale(1)', opacity: 0.95, offset: 0.15 },
              { transform: 'translate(calc(-50% + ' + (dx * 0.3) + 'px),calc(-50% + ' + (dy * 0.15 - 18) + 'px)) rotate(' + f[2] + 'deg) scale(1,.7)', opacity: 0.95, offset: 0.45 },
              { transform: 'translate(calc(-50% + ' + dx + 'px),calc(-50% + ' + dy + 'px)) rotate(' + (f[2] * 2.5) + 'deg) scale(.55,.35)', opacity: 0 }
            ], { duration: 1150, delay: i * 90, easing: 'ease-in', fill: 'forwards' });
          });
          var DS = 'drop-shadow(0 12px 12px rgba(60,35,5,.35))';
          img.animate([{ filter: DS }, { filter: DS + ' sepia(.35) saturate(.42) brightness(1.6)' }],
            { duration: 900, delay: 250, easing: 'ease-in-out', fill: 'forwards' });
          return api.wait(1500);
        }
        play('seed/seed_peel_##.png', 8, 150).then(function (peeled) {
          if (!api.alive()) return false;
          if (!peeled) return peelFallback().then(function (a) { return a && toOpen(); });
          return play('seed/seed_split_##.png', 8, 110).then(function (split) {
            if (!api.alive()) return false;
            if (split) { show(['seed/seed_open.png']); return true; }
            return toOpen();   // peel frames there, split frames not yet: fade from the bare kernel
          });
        }).then(function () {
          if (!api.alive()) return;
          img.getAnimations().forEach(function (an) { an.cancel(); });
          img.style.filter = ''; img.classList.remove('is-out', 'is-small');
          flakes.forEach(function (f) { f.remove(); }); flakes = [];
          stepD();
        });
      });
    }

    /* ---------- D embryo ---------- */
    function stepD() {
      var e = XY.embryo;
      var hp = hit(e, Math.max(150, e.r * 2.2), 'الجنين');
      api.guide(hp, { shape: 'circle' });
      api.say('s3_c1');
      var done = false;
      api.tap(hp, function () {
        if (done) return; done = true;
        api.unguide(); hp.remove();
        var ring = place(h('div', { class: 's3-ring' }), e, e.r * 2);
        art.appendChild(ring);
        /* 4x lens: the real render if there, else the open-seed render magnified around the embryo */
        var lens = h('div', { class: 's3-lens' });
        var lensD = 420;
        var lp = { x: e.x > 512 ? e.x - 330 : e.x + 330, y: Math.min(1024 - lensD / 2, Math.max(lensD / 2, e.y + 120)) };
        place(lens, lp, lensD);
        var zim = api.pic(['seed/seed_embryo_zoom.png'], { alt: '' });
        zim.addEventListener('error', function () {
          zim.remove();
          lens.style.backgroundImage = 'url("' + api.art('seed/seed_open.png') + '")';
          /* a true 4x of the seed on screen (lens = lensD of the 1024 render), centred on the embryo:
             size k = 4 * 1024 / lensD, position% = (k f - 0.5) / (k - 1) */
          var k = 4 * 1024 / lensD;
          lens.style.backgroundSize = (k * 100).toFixed(1) + '% ' + (k * 100).toFixed(1) + '%';
          lens.style.backgroundPosition = ((k * e.x / 1024 - 0.5) / (k - 1) * 100).toFixed(1) + '% ' + ((k * e.y / 1024 - 0.5) / (k - 1) * 100).toFixed(1) + '%';
        });
        lens.appendChild(zim);
        lens.appendChild(h('span', { class: 'pulse' }));
        art.appendChild(lens);
        var t = tag({ x: lp.x, y: lp.y - lensD / 2 - 40 }, 'الجنين');
        api.say('s3_c2').then(function () {
          if (!api.alive()) return;
          return api.wait(200);
        }).then(function () {
          if (!api.alive()) return;
          lens.remove(); t.remove();
          tags.push(sideTag(e, 'الجنين'));
          stepE(ring);
        });
        api.timeout(function () {
          box.appendChild(h('div', { class: 's3-fact', html: '<b>حقيقة</b>البذور مخلوقات حية' }));
        }, Math.max(1500, api.voiceMs('s3_c2') * api.speed * 0.7));
      });
    }

    /* ---------- E food (both halves) ---------- */
    function stepE(embryoRing) {
      var hs = halves();
      var hits = hs.map(function (p) { return hit(p, p.r * 2, 'الغذاء'); });
      embryoRing.style.visibility = 'hidden';   // keep the food rings and arrows clear of the embryo
      api.guide(hits, { shape: 'circle', arrow: 'up' });
      api.say('s3_d1');
      var done = false;
      hits.forEach(function (hp) {
        api.tap(hp, function () {
          if (done) return; done = true;
          api.unguide(); hits.forEach(function (x) { x.remove(); });
          var fact = box.querySelector('.s3-fact'); if (fact) fact.remove();
          hs.forEach(function (p) { art.appendChild(place(h('div', { class: 's3-glowpart' }), p, p.r * 2.1)); });
          /* golden specks flow from both halves into the embryo */
          var e = XY.embryo;
          for (var i = 0; i < 22; i++) {
            var src = hs[i % 2];
            var s = h('span', { class: 's3-speck' });
            var sx = src.x + (Math.random() - 0.5) * src.r, sy = src.y + (Math.random() - 0.5) * src.r;
            place(s, { x: sx, y: sy });
            art.appendChild(s);
            var bw = box.clientWidth / 1024;
            s.animate([{ transform: 'translate(0,0)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'translate(' + ((e.x - sx) * bw).toFixed(0) + 'px,' + ((e.y - sy) * bw).toFixed(0) + 'px)', opacity: 0.2 }],
              { duration: 1400, delay: (i % 11) * 70, easing: 'ease-in', fill: 'both' });
            (function (el) { api.timeout(function () { el.remove(); }, 2300); })(s);
          }
          embryoRing.style.visibility = '';
          embryoRing.classList.add('pulse');
          var mid = { x: (hs[0].x + hs[1].x) / 2, y: Math.max(hs[0].y, hs[1].y) + Math.max(hs[0].r, hs[1].r) * 0.75 };
          tags.push(tag(mid, 'الغذاء', 'gold'));
          api.say('s3_d2').then(function () { return api.wait(500); }).then(function (ok) {
            if (!ok) return;
            Array.prototype.forEach.call(art.querySelectorAll('.s3-tag,.s3-ring,.s3-glowpart'), function (x) { x.remove(); });
            tags = [];
            stepF();
          });
        });
      });
    }

    /* ---------- F match ---------- */
    var wrongs = { coat: 0, embryo: 0, food: 0 };
    var order = ['coat', 'embryo', 'food'];
    function left() { return order.filter(function (k) { return !names[k].hasAttribute('data-locked'); }); }
    function stepF() {
      wrap.classList.add('is-task');
      fit();
      PARTS.forEach(function (p) {
        api.drag(names[p.k], {
          targets: function () { return ROW_ORDER.filter(function (k) { return !holes[k].hasAttribute('data-filled'); }).map(function (k) { return holes[k]; }); },
          place: 'append',
          feedback: false,
          onStart: function () { rowsBox.classList.add('is-dragging'); },
          onDrop: onDrop
        });
        api.on(names[p.k], 'pointerup', function () { rowsBox.classList.remove('is-dragging'); });
        api.on(names[p.k], 'pointercancel', function () { rowsBox.classList.remove('is-dragging'); });
      });
      api.timeout(fit, 30);
      api.timeout(guideCard, 80);
      api.say('s3_e0');
    }
    function guideCard() {
      if (!api.alive()) return;
      var k = left()[0];
      if (!k) return;
      /* 2nd wrong: rings on the card and the right slot + gliding hand. The arrow stays on the card only
         (s3_i says «انظر إلى السهم»); the slot's arrow would land on the row above (rows are too close). */
      if (wrongs[k] >= 2) {
        api.guide([names[k], holes[k]], { path: true });
        var ar = document.querySelectorAll('#sim-guide-layer .sim-arrow');
        if (ar.length > 1) ar[ar.length - 1].style.visibility = 'hidden';
      }
      else api.guide(names[k], { keep: ROW_ORDER.filter(function (x) { return !holes[x].hasAttribute('data-filled'); }).map(function (x) { return holes[x]; }) });
    }
    function pinPart(k) {
      if (k === 'food') {
        var hs = halves();
        hs.forEach(function (p) { art.appendChild(place(h('div', { class: 's3-glowpart' }), p, p.r * 2)); });
        tags.push(tag({ x: (hs[0].x + hs[1].x) / 2, y: Math.max(hs[0].y, hs[1].y) + Math.max(hs[0].r, hs[1].r) * 0.75 }, 'الغذاء', 'gold'));
      } else {
        var p = XY[k];
        var r = place(h('div', { class: 's3-ring pulse' }), p, p.r * 2);
        art.appendChild(r);
        tags.push(sideTag(p, byK(k).name, k === 'coat' ? 'brown' : ''));
      }
    }
    function onDrop(hole, el) {
      rowsBox.classList.remove('is-dragging');
      var k = el.getAttribute('data-k');
      var right = hole.getAttribute('data-k') === k;
      if (right) {
        api.unguide();
        api.ok(rows[k], { keep: true });
        pinPart(k);
        var last = left().filter(function (x) { return x !== k; }).length === 0;
        if (!last) api.timeout(guideCard, 0);
        api.say(byK(k).ok).then(function () { if (api.alive() && last) finish(); });
      } else {
        first = false;
        wrongs[k]++;
        api.no(el);
        var hk = hole.getAttribute('data-k');
        if (rows[hk]) api.no(rows[hk], { sound: false, badge: false });
        guideCard();   // re-guide at once: only the current card stays active
        if (wrongs[k] >= 2) {
          api.say('s3_i');
        } else {
          api.say('v09').then(function (ok) { if (api.alive() && ok !== false) return api.say(byK(k).hint); });
        }
      }
      return right;
    }

    /* ---------- G end ---------- */
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      api.store.set('st3', { first: first });
      api.complete();
      pool.classList.add('is-empty');
      nextRow.hidden = false;
      api.timeout(fit, 30);
      api.tap(next, function () { api.unguide(); api.next(); });
      api.timeout(function () { api.guide(next); api.say('s3end'); }, 120);
    }

    api.timeout(stepA, 350);
  }

  window.SCREENS[3] = { mount: mount, unmount: function () {} };
})();
