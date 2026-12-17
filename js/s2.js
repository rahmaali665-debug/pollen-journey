/* =====================================================================
   s2.js — المحطة ٢: حبوب اللقاح وناقلاتها (PLAN_v3 §4 S2, book grade 2 pp.18–19)
   2أ  the powder: tap the flower centre -> a boy's finger picks up pollen -> tap the lens
   2ب  fact B (book sentence only): two still cards «حبوب اللقاح» -> «تساعد على إنتاج» -> tap the hand
   2ج  carriers, book order, one scene each, every animation narrated while it plays:
       bee  = 2 pomegranate flowers, wings flapping all through the flight, lands, dusted, flies on
       bird = 2 yellow-bells flowers, hummingbird hovers with its bill in the flower
       wind = 2 maize plants, moving SVG airflow + canvas pollen, most grains drift away
       water= clear shallow sea from the side, 2 seagrass plants of one kind with fixed flowers: enlarged pollen grains leave
              «زهرة ١» and drift with a gentle current; several reach «زهرة ٢» and stay; a magnifier shows them arriving
   2د  checks (auto-scored): س١١ (book p.19) and «كل صورة لشيء ينقل حبوب اللقاح»
   Boundary: no flower-part names, no fusion, no fruit forming; the pollen only travels.
   ===================================================================== */
(function () {
  'use strict';
  window.SCREENS = window.SCREENS || [];

  var CSS = [
    '.sim-s2{padding:10px 16px 8px;gap:10px}',
    '.s2-scene{position:relative;flex:1 1 auto;min-height:0;border-radius:28px;overflow:hidden;border:4px solid #fff;',
    '  box-shadow:0 0 0 2px #A9D2F0,0 16px 24px -16px rgba(10,40,60,.55);background:#CFE7C3}',
    '.s2-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .6s}',
    '.s2-layer{position:absolute;inset:0;transition:opacity .6s}',
    '.s2-layer.is-out{opacity:0;pointer-events:none}',
    '.s2-abs{position:absolute}',
    '.s2-abs > img{width:100%;height:100%;object-fit:contain;display:block}',
    '.s2-hit{position:absolute;border-radius:50%;cursor:pointer}',
    '.s2-glow{position:absolute;border-radius:50%;pointer-events:none;opacity:0;transform:translate(-50%,-50%);',
    '  background:radial-gradient(circle,rgba(255,236,140,.95) 0%,rgba(255,209,102,.55) 40%,rgba(255,209,102,0) 70%);transition:opacity .5s}',
    '.s2-glow.on{opacity:1;animation:s2-glow 1.2s ease-in-out infinite}',
    '@keyframes s2-glow{0%,100%{scale:1}50%{scale:1.2}}',
    '.s2-chip{position:absolute;z-index:6;transform:translate(-50%,-50%);white-space:nowrap;pointer-events:none;animation:s2-pop .5s cubic-bezier(.3,1.6,.5,1) both}',
    '.s2-line{position:absolute;z-index:6;left:50%;transform:translateX(-50%);bottom:12px;max-width:92%;text-align:center;font-size:var(--fs-big);font-weight:700;',
    '  color:var(--green-800);background:rgba(255,255,255,.94);border:3px solid var(--green-500);border-radius:22px;padding:6px 22px;box-shadow:0 4px 0 rgba(32,91,69,.3);animation:s2-pop .45s both}',
    '.s2-banner{position:absolute;z-index:6;bottom:10px;left:50%;transform:translateX(-50%);max-width:min(560px,46%);text-align:center;font-size:var(--fs-body);font-weight:700;',
    '  color:#fff;background:linear-gradient(180deg,var(--green-500),var(--green-800));border:3px solid #fff;border-radius:22px;padding:6px 20px;box-shadow:0 4px 0 var(--green-900);opacity:0;transition:opacity .35s}',
    '.s2-banner.on{opacity:1}',
    '@keyframes s2-pop{0%{opacity:0;scale:.4}100%{opacity:1;scale:1}}',
    /* pollen specks */
    '.p2-speck{position:absolute;width:5px;height:5px;margin:-2px;border-radius:50%;background:#F3CF3E;box-shadow:0 0 4px rgba(255,214,70,.9);pointer-events:none;z-index:7;animation:p2-speck 1.6s ease-in both}',
    '@keyframes p2-speck{0%{transform:translate(0,0);opacity:1}100%{transform:translate(var(--dx),var(--dy));opacity:0}}',
    '.s2-grain{position:absolute;width:6px;height:6px;border-radius:50%;background:#F3CF3E;box-shadow:0 0 5px rgba(255,214,70,.95);pointer-events:none}',
    /* lens + cards (2ب) */
    '.s2-lens{position:absolute;border-radius:50%;cursor:pointer;transform:translate(-50%,-50%);transition:left .7s,top .7s,width .7s,height .7s}',
    '.s2-lens img{width:100%;height:100%;object-fit:contain;border-radius:50%;box-shadow:0 0 0 6px #fff,0 10px 18px rgba(0,0,0,.35)}',
    '.s2-lens.grow{animation:s2-grow .6s cubic-bezier(.3,1.5,.5,1) both}',
    '@keyframes s2-grow{0%{scale:.3}100%{scale:1}}',
    '.s2-pair{position:absolute;inset:8% 4% 18%;display:flex;align-items:center;justify-content:center;gap:2%}',
    '.s2-card{position:relative;flex:0 1 34%;aspect-ratio:1/1;max-height:100%;border-radius:28px;background:radial-gradient(circle at 50% 30%,#fff,#EAF6E2);',
    '  border:4px solid #fff;box-shadow:0 0 0 2px #87C76B,0 10px 18px -8px rgba(10,40,25,.5);display:flex;align-items:center;justify-content:center}',
    '.s2-card img{width:92%;height:92%;object-fit:contain}',
    '.s2-card .chip{position:absolute;bottom:-18px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:var(--fs-body)}',
    '.s2-helps{flex:0 0 22%;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:var(--fs-body);font-weight:700;color:var(--honey-900);text-align:center}',
    '.s2-helps svg{width:100%;height:46px}',
    /* wind + water drawing layers */
    '.s2-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}',
    '.s2-stream{fill:none;stroke:rgba(255,255,255,.95);stroke-width:4;filter:drop-shadow(0 0 2px rgba(60,110,160,.55));stroke-linecap:round;stroke-dasharray:46 34;animation:s2-flow 1.1s linear infinite}',
    '@keyframes s2-flow{to{stroke-dashoffset:-80}}',
    '.s2-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5}',
    '.p2-maize{width:100%;height:100%;display:block;overflow:visible}',
    '.s2-plant{position:absolute;transform-origin:50% 100%;pointer-events:none}',
    '.s2-plant img{width:100%;height:100%;object-fit:contain;object-position:50% 100%;display:block}',
    '.s2-plantlab{font-size:clamp(16px,1.9vmax,20px);padding:3px 14px 2px}',
    /* water v3: sea stage, fixed flowers, labels, magnifier on زهرة ٢ */
    '.s2-seastage{z-index:0;pointer-events:none}',
    '.s2-seaedge{position:absolute;pointer-events:none;background-repeat:no-repeat}',
    '.s2-seafl{pointer-events:none;filter:drop-shadow(0 3px 6px rgba(0,40,60,.35))}',
    '.s2-lgrain{position:absolute;width:12%;height:12%;opacity:0;pointer-events:none;filter:drop-shadow(0 0 4px rgba(255,214,60,.85))}',
    '.s2-lgrain img{width:100%;height:100%;object-fit:contain;display:block}',
    '.s2-magsea .s2-magf2{left:-6%;top:-3%;width:100%;height:100%}',
    '.s2-flab{position:absolute;z-index:6;transform:translate(-50%,-50%);white-space:nowrap;pointer-events:none;font-size:clamp(17px,2vmax,22px);padding:2px 12px 1px;border-width:3px;border-color:#F2B705;box-shadow:0 2px 6px rgba(0,0,0,.25)}',
    '.s2-mag{position:absolute;z-index:7;transform:translate(-50%,-50%) scale(.2);opacity:0;border-radius:50%;overflow:hidden;pointer-events:none;',
    '  border:7px solid #fff;box-shadow:0 0 0 4px #F2B705,0 12px 24px rgba(0,0,0,.4);transition:transform .55s cubic-bezier(.3,1.5,.5,1),opacity .3s}',
    '.s2-mag.on{transform:translate(-50%,-50%) scale(1);opacity:1}',
    '.s2-magwater{position:absolute;inset:0;background:repeating-linear-gradient(100deg,rgba(255,255,255,0) 0 18%,rgba(255,255,255,.12) 22%,rgba(255,255,255,0) 27%),linear-gradient(180deg,#A6E1EE 0%,#58B4CF 60%,#2F8DAE 100%)}',
    '.s2-magf{position:absolute;top:8%;width:58%;height:58%}',
    '.s2-magf img{width:100%;height:100%;object-fit:contain;display:block}',
    '.s2-magf2{left:0;top:15%}',
    '.s2-magf2.glow img{animation:s2-magglow 0.9s ease-in-out infinite alternate}',
    '@keyframes s2-magglow{from{filter:drop-shadow(0 0 4px rgba(255,220,80,.8))}to{filter:drop-shadow(0 0 16px rgba(255,214,60,1)) brightness(1.08)}}',
    '.s2-magl{bottom:6%;top:auto!important;transform:translateX(-50%)!important;font-size:clamp(14px,1.6vmax,18px);padding:0 8px;border-width:2px}',
    '.s2-maglink{fill:none;stroke:#F2B705;stroke-width:4;stroke-dasharray:8 6;opacity:0;transition:opacity .4s}',
    '.s2-magspot{fill:rgba(255,255,255,.12);stroke:#F2B705;stroke-width:4;opacity:0;transition:opacity .4s}',
    '.s2-maglink.on,.s2-magspot.on{opacity:1}',
    /* water scene only: the caption banner moves to the top, over the water, so the plants stay clear */
    '.s2-scene:has(.s2-layer:not(.is-out) .s2-sea) .s2-banner{top:8px;bottom:auto;width:max-content;max-width:94%;font-size:clamp(17px,2vmax,22px);padding:4px 18px}',
    '.s2-sky{position:absolute;inset:0;background:linear-gradient(180deg,#9FD0F2 0%,#DDF0FF 60%,#CFE7C3 100%)}',
    '.s2-field{position:absolute;left:0;right:0;bottom:0;height:22%;background:linear-gradient(180deg,#9BBF5A,#6E9A3A)}',
    /* bottom bar: carrier tiles / check cards */
    '.s2-bar{flex:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}',
    '.s2-bar[hidden]{display:none}',
    '.s2-tile{min-height:0;padding:6px 6px 6px;gap:2px}',
    '.s2-tile img{height:clamp(62px,12vh,120px);width:auto;max-width:100%}',
    '.s2-tile .label{font-size:var(--fs-big)}',
    '.s2-q{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:10px 14px 16px;',
    '  background:radial-gradient(100% 80% at 50% 0%,rgba(255,255,255,.92),rgba(234,246,226,.92))}',
    '.s2-q .lead{margin:0 0 88px}',   /* room for the guide arrows above the cards */
    '.s2-qrow{display:flex;justify-content:center;gap:26px;width:100%}',   /* gap > 2x ring pad: rings never overlap */
    '.s2-qcard{flex:0 1 200px;min-width:0;padding:8px 8px 6px}',
    '.s2-qrow.six .s2-qcard{flex-basis:150px}',
    '.s2-qrow.six .s2-qcard img{height:clamp(80px,16vh,150px)}',
    '.s2-qcard img{height:clamp(90px,20vh,170px);width:auto;max-width:100%}',
    /* a wrong card that is locked looks finished, not active */
    '.s2-qcard[data-locked]:not(.sim-ok):not(.sim-no){opacity:.45;filter:grayscale(.6)}',
    /* while a carrier scene plays: the other tiles stay faded, the playing one is marked */
    '.s2-bar .s2-tile.sim-dim{opacity:.38;filter:grayscale(.65)}',
    '.s2-tile.s2-playing{box-shadow:0 0 0 4px #FFD166}',
    '.s2-mini{display:flex;align-items:center;gap:10px;font-weight:700;color:var(--honey-900);opacity:0;transition:opacity .4s}',
    '.s2-mini.on{opacity:1}',
    '.s2-mini img{width:64px;height:64px;object-fit:contain;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #FFD166}',
    '.s2-mini.flash img{animation:s2-flash .5s ease-in-out 4 alternate}',
    '@keyframes s2-flash{to{box-shadow:0 0 0 6px #FFD166,0 0 26px 10px rgba(255,209,102,.9)}}',
    '.s2-wrap{position:absolute;inset:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding:12px 8% 112px;background:rgba(255,255,255,.88)}',
    '.s2-wrap .tile img{height:clamp(60px,14vh,140px)}',
    '.p2-next{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:8}',
    '@media (orientation:portrait){.s2-bar{grid-template-columns:repeat(4,minmax(0,1fr))}.s2-pair{inset:10% 3% 20%}.s2-card{flex-basis:38%}.s2-qrow{flex-wrap:wrap}.s2-qcard{flex-basis:30%}.s2-qrow.six{row-gap:96px}.s2-qrow.six .s2-qcard{flex-basis:28%}.s2-qcard img,.s2-qrow.six .s2-qcard img{height:clamp(80px,13vh,150px)}}',
    '@media (prefers-reduced-motion:reduce){.s2-stream{animation-duration:3s}}'
  ].join('\n');

  /* art (planned path first, then a stand-in that exists today) */
  var A = {
    garden: ['bg/bg_garden.jpg'],
    flowerA: ['carriers/pom_flower_a.png', 'pom/pom_4_flowers.png'],
    flowerB: ['carriers/pom_flower_b.png', 'carriers/pom_flower_a.png', 'pom/pom_4_flowers.png'],
    lens: ['carriers/lens_pollen.png', P2.FB.lens],
    palmClosed: ['pom/pom_palm_closed.png', P2.FB.palmClosed],
    palmOpen: ['pom/pom_palm_open.png', 'pom/pom_1_seed.png'],
    tile: { bee: ['carriers/tile_bee.png', 'carriers/bee_512.png'], bird: ['carriers/tile_bird.png', 'carriers/bird_512.png'],
            wind: ['carriers/tile_wind.png', 'carriers/wind.png'], water: ['carriers/water/tile_water.png', 'carriers/tile_water.png', P2.FB.pondTarget] },
    roots: ['carriers/card_roots.png', P2.FB.roots], leaf: ['carriers/card_leaf.png', P2.FB.leaf], soil: ['carriers/card_soil.png', P2.FB.soil],
    trumpetA: ['carriers/trumpet_a.png', P2.FB.trumpet], trumpetB: ['carriers/trumpet_b.png', 'carriers/trumpet_a.png', P2.FB.trumpet]
  };
  /* where things sit inside the square renders (fractions of the image) */
  var FC = { x: 0.5, y: 0.42 };            // stamen crown of pom_flower_a
  var FC_B = { x: 0.5, y: 0.42 };          // open stamen cup of pom_flower_b (3/4 top view; Blender-projected anther level, 17 Dec)
  var MOUTH_A = { x: 0.71, y: 0.48 };      // throat of the right-facing flower in trumpet_a (render of 17 Dec 00:50)
  var MOUTH_B = { x: 0.75, y: 0.48 };      // throat of the right-facing flower in trumpet_b
  var BILL_TIP = { x: 0.04, y: 0.35 };     // bird sheet frame (512), facing left
  /* maize box (pw = ph*0.62) holds the 1024x1536 render with contain + bottom: box y = 0.07 + 0.93*image y */
  /* Blender-projected (maize.py, 17 Dec), IMAGE fractions per frame 00..04 = straight -> fully bent
     (frames 05..07 swing back, so the page only uses 00..04, picked by gust strength) */
  var TASSEL_F = [[0.578, 0.205], [0.492, 0.208], [0.338, 0.227], [0.185, 0.264], [0.109, 0.290]];  // tassel of plant ١ (maize_a)
  var EAR_F = [[0.618, 0.425], [0.583, 0.425], [0.519, 0.430], [0.454, 0.440], [0.421, 0.449]];     // husked ear + silks of plant ٢ (maize_b)
  var MAIZE_FRAMES = 4;
  var TASSEL = { x: 0.5, y: 0.15 };        // SVG stand-in only (image fractions)
  var EAR = { x: 0.55, y: 0.53 };          // SVG stand-in only: its drawn ear
  function maizePt(fr) { return { x: fr[0], y: 0.07 + 0.93 * fr[1] }; }   // image -> box fractions
  var MAIZE_BASE = 0.78;                   // stalk base in the box: sits on the scene floor, roots hidden below it

  var CARRIERS = [
    { key: 'bee', label: 'النحلة', fact: 's2_bee_t' },
    { key: 'bird', label: 'الطائر', fact: 's2_bird_t', prompt: 's2_bird' },
    { key: 'wind', label: 'الرياح', fact: 's2_wind_t', prompt: 's2_wind' },
    { key: 'water', label: 'الماء', fact: 's2_water_t', prompt: 's2_water' }
  ];

  var rafs = [];
  function stopRafs() { rafs.forEach(function (r) { r.stop = true; }); rafs = []; }

  function mount(root, api) {
    var h = api.h;
    root.appendChild(h('style', { text: CSS }));
    var scene = h('div', { class: 's2-scene' });
    var bg = api.pic(A.garden, { class: 's2-bg' });
    scene.appendChild(bg);
    var banner = h('div', { class: 's2-banner' });
    scene.appendChild(banner);
    root.appendChild(scene);
    var bar = h('div', { class: 's2-bar', hidden: '' });
    root.appendChild(bar);
    var first = { q1: true, q2: true };

    var layer = null;
    function newLayer() {
      var old = layer;
      if (old) { old.classList.add('is-out'); api.timeout(function () { old.remove(); }, 650); }
      stopRafs();
      layer = h('div', { class: 's2-layer' });
      scene.insertBefore(layer, banner);
      return layer;
    }
    function W() { return scene.clientWidth; }
    function H() { return scene.clientHeight; }
    function box(el, x, y, w, hh) {   // centre x,y (px), size w,h
      el.style.left = (x - w / 2) + 'px'; el.style.top = (y - hh / 2) + 'px';
      el.style.width = w + 'px'; el.style.height = hh + 'px';
      return el;
    }
    function abs(paths, cls) { var d = h('div', { class: 's2-abs ' + (cls || '') }); d.appendChild(api.pic(paths)); return d; }
    function glowAt(parent, x, y, d) { var g = h('div', { class: 's2-glow' }); g.style.left = x + 'px'; g.style.top = y + 'px'; g.style.width = g.style.height = d + 'px'; parent.appendChild(g); return g; }
    function setBanner(code) { banner.textContent = api.voiceText(code); banner.classList.add('on'); }
    function hideBanner() { banner.classList.remove('on'); }

    /* ================= 2أ the powder ================= */
    function stepA() {
      var L = newLayer();
      var w = W(), hh = H();
      var size = Math.min(hh * 0.95, w * 0.62);
      var cx = w * 0.5, cy = hh * 0.5;
      var fl = box(abs(A.flowerA), cx, cy, size, size);
      L.appendChild(fl);
      var hand = box(h('div', { class: 's2-abs' }), cx, cy, size, size);
      var handImg = api.pic(['carriers/hand_point_00.png'], { alt: '' });
      handImg.addEventListener('error', function () { hand.style.display = 'none'; });
      hand.appendChild(handImg);
      L.appendChild(hand);
      var fx = cx - size / 2 + size * FC.x, fy = cy - size / 2 + size * FC.y;
      var hit = box(h('div', { class: 's2-hit', role: 'button', 'aria-label': 'وسط الزهرة' }), fx, fy, size * 0.3, size * 0.3);
      L.appendChild(hit);
      api.guide(hit, { shape: 'circle' });
      api.say('s2_a1');
      var done = false;
      api.tap(hit, function () {
        if (done) return; done = true;
        api.unguide();
        hit.remove();
        if (handImg.complete && handImg.naturalWidth) hand.style.display = ''; else hand.remove();
        api.seq(handImg, api.frames('carriers/hand_point_##.png', 6), 140).then(function () {
          if (!api.alive()) return;
          P2.dust(api, L, fx, fy, 16, { spread: size * 0.08, fall: size * 0.25 });
          var chip = h('span', { class: 'chip s2-chip', text: 'حبوب اللقاح' });
          chip.style.left = (fx + size * 0.28) + 'px'; chip.style.top = (fy - size * 0.2) + 'px';
          L.appendChild(chip);
          L.appendChild(h('div', { class: 's2-line', text: 'مسحوق تنتجه الزهرة' }));
          var said = api.say('s2_a2');
          /* the lens grows out of the fingertip */
          var lens = h('div', { class: 's2-lens grow', role: 'button', 'aria-label': 'العدسة' });
          var ld = Math.min(size * 0.3, 150);
          lens.style.left = (fx - size * 0.3) + 'px'; lens.style.top = (fy + size * 0.12) + 'px';
          lens.style.width = lens.style.height = ld + 'px';
          lens.appendChild(api.pic(A.lens, { alt: '' }));
          said.then(function () {
            if (!api.alive()) return;
            L.appendChild(lens);
            api.guide(lens, { shape: 'circle' });
            api.say('s2_a3');
            api.tap(lens, function () {
              if (lens._open) return; lens._open = true;
              api.unguide();
              var big = Math.min(hh * 0.8, w * 0.42);
              lens.style.left = (w * 0.27) + 'px'; lens.style.top = (hh * 0.47) + 'px';
              lens.style.width = lens.style.height = big + 'px';
              api.sfx('ok');
              api.timeout(function () {
                var tag = h('span', { class: 'chip green s2-chip', text: 'مكبّرة' });
                tag.style.left = (w * 0.27) + 'px'; tag.style.top = (hh * 0.47 - big / 2 - 4) + 'px';
                L.appendChild(tag);
                L.querySelector('.s2-line').textContent = 'حبوب صغيرة جدًا، تبدو معًا مثل المسحوق';
              }, 700);
              api.wait(3600).then(function (ok) { if (ok) stepB(); });
            });
          });
        });
      });
    }

    /* ================= 2ب what pollen is for (book sentence only) ================= */
    function stepB() {
      var L = newLayer();
      L.style.background = 'rgba(255,255,255,.55)';
      var pair = h('div', { class: 's2-pair' });
      var c1 = h('div', { class: 's2-card' }, [api.pic(A.lens), h('span', { class: 'chip', text: 'حبوب اللقاح' })]);
      var helps = h('div', { class: 's2-helps', html: '<svg viewBox="0 0 120 40" aria-hidden="true"><path d="M112 20H18" stroke="#E9A21A" stroke-width="8" stroke-linecap="round"/><path d="M6 20l20-14v28z" fill="#E9A21A"/></svg><span>تساعد على إنتاج</span>' });
      var handImg = api.pic(A.palmClosed, { alt: 'يد الولد' });
      var c2 = h('div', { class: 's2-card', role: 'button', 'aria-label': 'يد الولد' }, [handImg]);
      pair.appendChild(c1); pair.appendChild(helps); pair.appendChild(c2);
      L.appendChild(pair);
      api.timeout(function () { api.guide(c2); }, 300);
      api.say('s2_b1');
      api.tap(c2, function () {
        if (c2._open) return; c2._open = true;
        api.unguide();
        handImg.setSrc(A.palmOpen);
        c2.appendChild(h('span', { class: 'chip', text: 'البذور' }));
        api.sfx('ok');
        L.appendChild(h('div', { class: 's2-line', text: 'حبوب اللقاح ← تساعد على إنتاج ← البذور' }));
        api.say('s2_b2').then(function () { return api.wait(900); }).then(function (ok) { if (ok && api.alive()) stepC(); });
      });
    }

    /* ================= 2ج carriers ================= */
    var tiles = [], cur = -1, busy = false;
    function stepC() {
      newLayer();
      bar.hidden = false;
      CARRIERS.forEach(function (c, i) {
        var t = h('div', { class: 'tile s2-tile', role: 'button', 'aria-label': c.label, 'data-k': c.key }, [
          api.pic(A.tile[c.key], { alt: '' }), h('span', { class: 'label', text: c.label })
        ]);
        api.tap(t, function () { onTile(i); });
        bar.appendChild(t); tiles.push(t);
      });
      cur = 0;
      api.timeout(function () { api.guide(tiles[0]); }, 200);
      api.say('v04');
    }
    function onTile(i) {
      if (busy || i !== cur) return;
      busy = true;
      api.unguide();
      tiles.forEach(function (t, k) { if (k !== i && !t.hasAttribute('data-locked')) t.classList.add('sim-dim'); });
      tiles[i].classList.add('s2-playing');
      var c = CARRIERS[i];
      if (c.key === 'water') setBanner(c.fact);   /* bee, bird, wind: the caption bar already shows this line */
      var said = api.say(c.fact);
      var anim = SCENES[c.key]();
      P2.both(api, [said, anim]).then(function (alive) {
        if (!alive) return;
        tiles[i].setAttribute('data-locked', '');
        return api.ok(tiles[i], { keep: true });
      }).then(function () { return api.wait(700); }).then(function (ok) {
        if (!ok) return;
        hideBanner();
        busy = false;
        tiles.forEach(function (t) { t.classList.remove('sim-dim', 's2-playing'); });
        cur = i + 1;
        if (cur < CARRIERS.length) {
          api.guide(tiles[cur]);
          api.say(CARRIERS[cur].prompt);
        } else wrapUp();
      });
    }

    /* ---- bee: two pomegranate flowers ---- */
    function sceneBee() {
      bg.setSrc(['carriers/scene_bee_bg.jpg'].concat(A.garden));
      var L = newLayer();
      var w = W(), hh = H();
      var fs = Math.min(hh * 0.66, w * 0.34);
      var ax = w * 0.74, bx = w * 0.27, fy = hh - fs / 2 - hh * 0.05;
      L.appendChild(box(abs(A.flowerA), ax, fy, fs, fs));
      L.appendChild(box(abs(A.flowerB), bx, fy, fs, fs));
      var pa = { x: ax - fs / 2 + fs * FC.x, y: fy - fs / 2 + fs * FC.y }, pb = { x: bx - fs / 2 + fs * FC_B.x, y: fy - fs / 2 + fs * FC_B.y };
      var gB = glowAt(L, pb.x, pb.y, fs * 0.45);
      var bs = Math.max(90, fs * 0.46);
      var wrap = h('div', { class: 's2-abs', style: { left: '0px', top: '0px', width: bs + 'px', height: bs + 'px', zIndex: 5 } });
      var sp = h('div', { style: { position: 'absolute', inset: '0' } });
      wrap.appendChild(sp);
      L.appendChild(wrap);
      var bee = api.sprite(sp, 'carriers/bee_fly_sheet.png', { fallback: 'carriers/bee_fly_512.png' });
      sp.style.width = bs + 'px'; sp.style.height = bs + 'px';
      var grains = [];
      function addGrains(n) {
        for (var i = 0; i < n; i++) {
          var g = h('span', { class: 's2-grain' });
          g.style.left = (bs * (0.42 + Math.random() * 0.2)) + 'px'; g.style.top = (bs * (0.5 + Math.random() * 0.15)) + 'px';
          wrap.appendChild(g); grains.push(g);
        }
      }
      var land = function (p) { return { x: p.x, y: p.y - bs * 0.22 }; };
      var la = land(pa), lb = land(pb);
      return api.fly(wrap, { pts: [{ x: w + bs, y: hh * 0.12 }, { x: w * 0.9, y: hh * 0.2 }, { x: la.x + bs * 0.3, y: la.y - bs * 0.7 }, la], dur: 2600, bob: 6 })
        .then(function (ok) {
          if (!ok) return false;
          bee.flap(false);
          P2.dust(api, L, pa.x, pa.y, 8, { spread: bs * 0.2, fall: 10 });
          return api.hover(wrap, la.x, la.y, 900, 3);
        }).then(function (ok) {
          if (!ok) return false;
          bee.set('carriers/bee_fly_sheet_dusted.png', 'carriers/bee_fly_512.png');
          addGrains(5);
          bee.flap(true);
          api.sfx('buzz');
          var top = Math.min(la.y, lb.y) - hh * 0.32;
          return api.fly(wrap, { pts: [la, { x: la.x - (la.x - lb.x) * 0.2, y: la.y - hh * 0.2 }, { x: (la.x + lb.x) / 2, y: Math.max(bs * 0.6, top) }, { x: lb.x + (la.x - lb.x) * 0.2, y: lb.y - hh * 0.2 }, lb], dur: 3200, bob: 6 });
        }).then(function (ok) {
          if (!ok) return false;
          bee.flap(false);
          /* two grains drop on flower B */
          grains.slice(0, 2).forEach(function (g) { g.remove(); });
          P2.dust(api, L, pb.x, pb.y - 6, 6, { spread: 8, fall: 12 });
          gB.classList.add('on');
          return api.hover(wrap, lb.x, lb.y, 1100, 3);
        }).then(function (ok) {
          if (!ok) return false;
          bee.flap(true);
          return api.fly(wrap, { pts: [lb, { x: lb.x - bs * 0.6, y: lb.y - hh * 0.3 }, { x: -bs, y: hh * 0.1 }], dur: 1600, bob: 6 });
        });
    }

    /* ---- bird: hummingbird and yellow bells ---- */
    function sceneBird() {
      bg.setSrc(['carriers/scene_bird_bg.jpg'].concat(A.garden));
      var L = newLayer();
      var w = W(), hh = H();
      var fs = Math.min(hh * 0.62, w * 0.3);
      var ax = w * 0.7, bx = w * 0.24, fy = hh * 0.56;
      L.appendChild(box(abs(A.trumpetA), ax, fy, fs, fs));
      L.appendChild(box(abs(A.trumpetB), bx, fy, fs, fs));
      var ma = { x: ax - fs / 2 + fs * MOUTH_A.x, y: fy - fs / 2 + fs * MOUTH_A.y };
      var mb = { x: bx - fs / 2 + fs * MOUTH_B.x, y: fy - fs / 2 + fs * MOUTH_B.y };
      var gB = glowAt(L, mb.x, mb.y, fs * 0.4);
      var bs = Math.max(110, fs * 0.62);
      var wrap = h('div', { class: 's2-abs', style: { left: '0px', top: '0px', width: bs + 'px', height: bs + 'px', zIndex: 5 } });
      var sp = h('div', { style: { position: 'absolute', inset: '0', width: bs + 'px', height: bs + 'px' } });
      wrap.appendChild(sp); L.appendChild(wrap);
      var bird = api.sprite(sp, 'carriers/bird_hover_sheet.png', { fallback: 'carriers/bird_512.png', fps: 30 });
      /* hover point = the bill tip in the flower throat; the flowers open to the right and the bird faces left,
         so it hovers on the open side of each flower with its bill inside */
      function feed(m) { return { x: m.x - bs * BILL_TIP.x + bs / 2, y: m.y - bs * BILL_TIP.y + bs / 2 }; }
      var fa = feed(ma), fb = feed(mb);
      return api.fly(wrap, { pts: [{ x: w + bs, y: hh * 0.2 }, { x: w * 0.92, y: hh * 0.3 }, { x: fa.x + bs * 0.4, y: fa.y - bs * 0.2 }, fa], dur: 2200, bob: 3 })
        .then(function (ok) { return ok && api.hover(wrap, fa.x, fa.y, 1300, 2); })
        .then(function (ok) {
          if (!ok) return false;
          bird.set('carriers/bird_hover_sheet_dusted.png', 'carriers/bird_512.png');
          P2.dust(api, L, ma.x + bs * 0.3, ma.y - bs * 0.08, 6, { spread: 10, fall: 6 });   /* on the bird's head */
          return api.fly(wrap, { pts: [fa, { x: fa.x + bs * 0.2, y: fa.y - hh * 0.22 }, { x: (fa.x + fb.x) / 2, y: Math.max(bs * 0.5, Math.min(fa.y, fb.y) - hh * 0.3) }, { x: fb.x + bs * 0.5, y: fb.y - bs * 0.3 }, fb], dur: 3000, bob: 3 });
        }).then(function (ok) {
          if (!ok) return false;
          P2.dust(api, L, mb.x, mb.y, 6, { spread: 8, fall: 8 });
          gB.classList.add('on');
          return api.hover(wrap, fb.x, fb.y, 1300, 2);
        }).then(function (ok) {
          if (!ok) return false;
          return api.fly(wrap, { pts: [fb, { x: fb.x + bs * 0.3, y: fb.y - hh * 0.3 }, { x: -bs, y: hh * 0.08 }], dur: 1500, bob: 3 });
        });
    }

    /* ---- wind: maize, airflow lines, drifting pollen ---- */
    function sceneWind() {
      bg.setSrc(['carriers/scene_wind_bg.jpg', P2.uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93C9F0"/><stop offset=".68" stop-color="#E2F2FF"/><stop offset=".7" stop-color="#A6C566"/><stop offset="1" stop-color="#6E9A3A"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/></svg>')]);
      var L = newLayer();
      var w = W(), hh = H();
      var ph = hh * 0.92, pw = ph * 0.62;
      var plants = [{ x: w * 0.73 }, { x: w * 0.3 }].map(function (p, i) {
        var el = h('div', { class: 's2-plant' });
        el.style.left = (p.x - pw / 2) + 'px'; el.style.top = (hh - ph * MAIZE_BASE) + 'px'; el.style.width = pw + 'px'; el.style.height = ph + 'px';
        var key = i ? 'b' : 'a';
        var img = api.pic(['carriers/maize_' + key + '_00.png'], { alt: '' });
        el._ok = [];
        api.frames('carriers/maize_' + key + '_##.png', 8).forEach(function (f, n) { api.preload(f).then(function (ok) { el._ok[n] = ok; }); });
        img.addEventListener('error', function () { img.remove(); el.insertAdjacentHTML('beforeend', P2.FB.maize); el._svg = true; });
        el.appendChild(img);
        el._img = img; el._key = key;
        L.appendChild(el);
        return { el: el, x: p.x, top: hh - ph * MAIZE_BASE };
      });
      /* where the tassel of plant ١ / the ear of plant ٢ is now (follows the shown bend frame) */
      function onPlant(p, table, fb) {
        var b = p.el._svg ? maizePt([fb.x, fb.y]) : maizePt(table[Math.min(MAIZE_FRAMES, p.el._f || 0)]);
        return { x: p.x - pw / 2 + pw * b.x, y: p.top + ph * b.y };
      }
      var tasA = onPlant(plants[0], TASSEL_F, TASSEL);
      var earB = onPlant(plants[1], EAR_F, EAR);
      var gB = glowAt(L, earB.x, earB.y, pw * 0.3);
      /* moving airflow lines, right -> left */
      var svgNS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(svgNS, 'svg'); svg.setAttribute('class', 's2-svg');
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + hh);
      var streams = [];
      for (var i = 0; i < 10; i++) {
        var y0 = hh * (0.08 + i * 0.075), amp = 8 + (i % 3) * 6, d = 'M' + (w + 20) + ' ' + y0;
        for (var x = w; x >= -40; x -= 40) d += ' L' + x + ' ' + (y0 + Math.sin(x / 90 + i) * amp).toFixed(1);
        var p = document.createElementNS(svgNS, 'path');
        p.setAttribute('d', d); p.setAttribute('class', 's2-stream');
        p.style.animationDelay = (-i * 0.13) + 's';
        p.style.opacity = '0';
        svg.appendChild(p); streams.push(p);
      }
      L.appendChild(svg);
      var cv = h('canvas', { class: 's2-canvas' });
      cv.width = w; cv.height = hh;
      L.appendChild(cv);
      var ctx = cv.getContext('2d');
      var parts = [], t0 = performance.now(), last = t0, R = { stop: false };
      rafs.push(R);
      var DUR = 6200;
      return new Promise(function (res) {
        function gust(t) { return Math.max(0, Math.min(1, 0.55 + 0.45 * Math.sin(t * 1.7) * Math.sin(t * 0.6 + 1))); }
        function frame(now) {
          if (R.stop || !api.alive()) return res(false);
          var t = (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000); last = now;
          var g = t < 0.6 ? t / 0.6 * 0.6 : gust(t);
          if (t > DUR / 1000 - 1) g *= Math.max(0, (DUR / 1000 - t));
          streams.forEach(function (s, k) { s.style.opacity = (0.25 + 0.75 * g * (0.6 + 0.4 * Math.sin(t * 2 + k))).toFixed(2); });
          plants.forEach(function (p, k) {
            var bend = g * (0.85 + 0.15 * Math.sin(t * 3 + k));
            if (p.el._svg) p.el.style.transform = 'rotate(' + (-bend * 9).toFixed(2) + 'deg)';
            else { var f = Math.min(MAIZE_FRAMES, Math.round(bend * MAIZE_FRAMES)); while (f > 0 && !p.el._ok[f]) f--; if (p.el._f !== f && p.el._ok[f]) { p.el._f = f; p.el._img.src = api.art('carriers/maize_' + p.el._key + '_0' + f + '.png'); } }
          });
          tasA = onPlant(plants[0], TASSEL_F, TASSEL);
          earB = onPlant(plants[1], EAR_F, EAR);
          gB.style.left = earB.x + 'px'; gB.style.top = earB.y + 'px';
          /* tassel A releases pollen for the first 3.6 s */
          if (t > 0.5 && t < 4.1) {
            var want = Math.min(64, Math.ceil((t - 0.5) * 18));   /* about 18 grains a second, so they stream out of the tassel */
            while (parts.length < want) {
              var catchIt = parts.length % 7 === 3;
              var tx = tasA.x;   /* tasA already follows the bend frame */
              parts.push({ x: tx +(Math.random() - 0.5) * pw * 0.2, y: tasA.y + (Math.random() - 0.3) * ph * 0.06, vx: 0, vy: 0, a: 1, seed: Math.random() * 6, c: catchIt, done: false });
            }
          }
          ctx.clearRect(0, 0, w, hh);
          parts.forEach(function (q) {
            if (q.done) { if (q.c) { q.x = earB.x + q.ox; q.y = earB.y + q.oy; ctx.fillStyle = 'rgba(243,207,62,.95)'; ctx.beginPath(); ctx.arc(q.x, q.y, 2.6, 0, 7); ctx.fill(); } return; }   /* caught grains ride on the ear */
            var wind = 70 + 190 * g;
            q.vx = -wind;
            q.vy = Math.sin(t * 3 + q.seed + q.x / 60) * 38 + 14;
            if (q.c) {   /* a few grains reach the other plant */
              var dx = earB.x - q.x, dy = earB.y - q.y, dd = Math.hypot(dx, dy);
              if (q.x < earB.x + pw * 0.9) { q.vx = dx / dd * wind * 0.9; q.vy = dy / dd * wind * 0.9; }
              if (dd < 10) { q.done = true; q.ox = q.x - earB.x; q.oy = q.y - earB.y; gB.classList.add('on'); }
            }
            q.x += q.vx * dt; q.y += q.vy * dt;
            if (!q.c && q.x < w * 0.12) q.a = Math.max(0, q.a - dt * 1.2);
            if (q.x < -10) q.a = 0;
            ctx.fillStyle = 'rgba(243,207,62,' + (0.9 * q.a).toFixed(2) + ')';
            ctx.beginPath(); ctx.arc(q.x, q.y, 2.4, 0, 7); ctx.fill();
          });
          if (now - t0 < DUR) requestAnimationFrame(frame); else res(true);
        }
        requestAnimationFrame(frame);
      });
    }

    /* ---- water (v3): two seagrass plants of the same kind, clear shallow sea seen from the side ----
       Art: art/carriers/water/ (sea_scene.png 1600x900 without flowers, flower1.png, flower2.png,
       grain.png) placed by layout_v3.json (stage pixels). Plant ١ stands on the right, plant ٢ on
       the left; the flowers never move. On press many enlarged pollen grains leave «زهرة ١» in
       bursts and drift through the water with a gentle current (wavy paths, faint current lines
       and bubbles going the same way). Some sink or scatter; several reach «زهرة ٢» and stay on it;
       «زهرة ٢» glows; a magnifier opens on it and shows big grains arriving and staying.
       Science: submarine water pollination of seagrasses (Halodule, Halophila; Bahrain's sea).
       No floating or moving flowers, no wind, no rain or drops, no land plant, no flower-part
       names, no seeds or fruit. */
    var SEA_DIR = 'carriers/water/';
    var SEA = {                 /* copy of layout_v3.json; fetched again over http */
      stage: { w: 1600, h: 900, image: 'sea_scene.png' },
      flower1: { x: 1168.9, y: 360 }, flower2: { x: 431.1, y: 360 },
      plant1_base: { x: 1160, y: 790 }, plant2_base: { x: 440, y: 790 },
      current_dir: 'rtl', surface_y: 213, flower_px: 240
    };
    if (window.fetch && location.protocol !== 'file:') {
      fetch(api.art(SEA_DIR + 'layout_v3.json')).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (!j) return;
        Object.keys(j).forEach(function (k) { if (j[k] !== null && j[k] !== undefined) SEA[k] = j[k]; });
      }).catch(function () {});
    }
    /* stand-ins used only if a render is missing */
    var SEA_FB = {
      grain: P2.uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="g" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#FFF4A8"/><stop offset=".55" stop-color="#F2C421"/><stop offset="1" stop-color="#B98A00"/></radialGradient></defs><circle cx="32" cy="32" r="27" fill="url(#g)"/><g fill="rgba(150,105,0,.35)"><circle cx="22" cy="40" r="3"/><circle cx="38" cy="44" r="2.5"/><circle cx="44" cy="30" r="3"/><circle cx="30" cy="24" r="2"/></g></svg>'),
      flower: P2.uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><g fill="#F4F1E4" stroke="#CFC7A6" stroke-width="2"><ellipse cx="100" cy="66" rx="22" ry="40"/><ellipse cx="100" cy="66" rx="22" ry="40" transform="rotate(72 100 100)"/><ellipse cx="100" cy="66" rx="22" ry="40" transform="rotate(144 100 100)"/><ellipse cx="100" cy="66" rx="22" ry="40" transform="rotate(216 100 100)"/><ellipse cx="100" cy="66" rx="22" ry="40" transform="rotate(288 100 100)"/></g><circle cx="100" cy="100" r="20" fill="#E9D77A"/></svg>')
    };
    function seaStageFB() {   /* drawn sea + two ribbon-leaf plants at the layout positions */
      var st = SEA.stage, s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + st.w + ' ' + st.h + '" preserveAspectRatio="none">' +
        '<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD3E6"/><stop offset=".75" stop-color="#2E8FB0"/><stop offset="1" stop-color="#1F6F8E"/></linearGradient>' +
        '<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8D6A6"/><stop offset="1" stop-color="#C9AE73"/></linearGradient></defs>' +
        '<rect width="' + st.w + '" height="' + st.h + '" fill="url(#w)"/>' +
        '<g fill="rgba(255,255,255,.08)"><path d="M300 0h90L210 900h-60z"/><path d="M780 0h70L760 900h-70z"/><path d="M1220 0h110l-40 900h-80z"/></g>' +
        '<path d="M0 ' + (st.h * 0.86) + 'Q' + st.w * 0.25 + ' ' + (st.h * 0.83) + ' ' + st.w * 0.5 + ' ' + (st.h * 0.86) + 'T' + st.w + ' ' + (st.h * 0.86) + 'V' + st.h + 'H0z" fill="url(#s)"/>';
      [[SEA.plant1_base, SEA.flower1], [SEA.plant2_base, SEA.flower2]].forEach(function (pf) {
        var b = pf[0], f = pf[1], top = f.y + 40;
        for (var i = -3; i <= 3; i++) {
          var tx = b.x + i * 26 + (i % 2 ? 18 : -10), ty = top + Math.abs(i) * 60;
          s += '<path d="M' + (b.x + i * 6) + ' ' + b.y + 'C' + (b.x + i * 10 + 20) + ' ' + (b.y - (b.y - ty) * 0.4) + ' ' + (tx - 20) + ' ' + (ty + (b.y - ty) * 0.3) + ' ' + tx + ' ' + ty + '" stroke="#3E8E4A" stroke-width="10" stroke-linecap="round" fill="none"/>';
        }
        s += '<path d="M' + b.x + ' ' + b.y + 'Q' + (b.x + 14) + ' ' + ((b.y + f.y) / 2) + ' ' + f.x + ' ' + (f.y + 30) + '" stroke="#5FA85A" stroke-width="7" fill="none"/>';
      });
      return P2.uri(s + '</svg>');
    }
    var SEA_BG = P2.uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD6E8"/><stop offset=".8" stop-color="#2F8FAE"/><stop offset=".86" stop-color="#D9C48F"/><stop offset="1" stop-color="#C4A86E"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/></svg>');
    function sceneWater() {
      var st = SEA.stage || { w: 1600, h: 900, image: 'sea_scene.png' };
      var seaPaths = [SEA_DIR + (st.image || 'sea_scene.png'), seaStageFB()];
      bg.setSrc([SEA_BG]);
      var L = newLayer();
      L.appendChild(h('span', { class: 's2-sea', style: { display: 'none' } }));   // moves the banner to the top
      var w = W(), hh = H();
      var F1 = SEA.flower1, F2 = SEA.flower2, B1 = SEA.plant1_base, B2 = SEA.plant2_base;
      var FS = SEA.flower_px || 240;
      var dir = SEA.current_dir === 'ltr' ? 1 : SEA.current_dir === 'rtl' ? -1 : (F2.x < F1.x ? -1 : 1);
      /* fit: keep both flowers, their labels and both plant bases in view, under the banner */
      var bH = banner.classList.contains('on') ? banner.offsetHeight : 0;
      var topRes = (bH ? bH + 16 : 10) + 34, botRes = 34;
      var minX = Math.min(F1.x, F2.x, B1.x, B2.x) - FS * 0.8, maxX = Math.max(F1.x, F2.x, B1.x, B2.x) + FS * 0.8;
      var ZOOM = 1.3;     /* flowers a little bigger than in the stage plan, so a child sees them well */
      var minY = Math.min(F1.y, F2.y) - FS * 0.5 * ZOOM, maxY = Math.max(B1.y, B2.y) - 30;
      var s = Math.min(Math.max(w / st.w, hh / st.h), w / (maxX - minX), (hh - topRes - botRes) / (maxY - minY));
      var ox = w / 2 - (minX + maxX) / 2 * s;
      var oy = topRes - minY * s + Math.max(0, (hh - topRes - botRes) - (maxY - minY) * s) * 0.5;
      if (st.w * s >= w) ox = Math.min(0, Math.max(w - st.w * s, ox));
      if (st.h * s >= hh) oy = Math.min(0, Math.max(hh - st.h * s, oy));
      function X(x) { return ox + x * s; }
      function Y(y) { return oy + y * s; }
      /* a box wider or taller than the stage: the stage's own plant-free edges are mirrored and stretched to fill it */
      var sw = st.w * s, sh = st.h * s, seaUrl = 'url("' + api.art(seaPaths[0]) + '")';
      function edge(x, y, bw, bh2, sx0, sx1, sy0, sy1, flip) {
        if (bw < 1 || bh2 < 1) return;
        var kx = bw / (sx1 - sx0), ky = bh2 / (sy1 - sy0);
        L.appendChild(h('div', { class: 's2-seaedge', style: { left: x + 'px', top: y + 'px', width: bw + 'px', height: bh2 + 'px',
          backgroundImage: seaUrl + ',url("' + seaPaths[1] + '")', backgroundSize: (st.w * kx) + 'px ' + (st.h * ky) + 'px',
          backgroundPosition: (-sx0 * kx) + 'px ' + (-sy0 * ky) + 'px', transform: flip } }));
      }
      var sideFill = ox > 2, fadeW = sideFill ? Math.round(sw * 0.05) : 0;   /* the side strips run under a soft stage edge */
      edge(0, oy, ox + 1 + fadeW, sh, 0, 60, 0, st.h, 'scaleX(-1)');
      edge(ox + sw - 1 - fadeW, oy, w - ox - sw + 1 + fadeW, sh, st.w - 40, st.w, 0, st.h, 'scaleX(-1)');
      edge(ox, 0, sw, oy + 1, 0, st.w, 0, 50, 'scaleY(-1)');
      edge(ox, oy + sh - 1, sw, hh - oy - sh + 1, 0, st.w, st.h - 50, st.h, 'scaleY(-1)');
      var stageEl = box(abs(seaPaths, 's2-seastage'), X(st.w / 2), Y(st.h / 2), sw, sh);
      if (sideFill) {
        var mk = 'linear-gradient(90deg,transparent 0,#000 ' + fadeW + 'px,#000 calc(100% - ' + fadeW + 'px),transparent 100%)';
        stageEl.style.webkitMaskImage = mk; stageEl.style.maskImage = mk;
      }
      L.appendChild(stageEl);
      var fs = FS * s * ZOOM;
      var p1 = { x: X(F1.x), y: Y(F1.y) }, p2 = { x: X(F2.x), y: Y(F2.y) };
      /* the two fixed flowers (glow sits behind زهرة ٢) */
      var gB = glowAt(L, p2.x, p2.y, fs * 1.45);
      var gA = glowAt(L, p1.x, p1.y, fs * 1.2);
      L.appendChild(box(abs([SEA_DIR + 'flower1.png', SEA_FB.flower], 's2-seafl'), p1.x, p1.y, fs, fs));
      L.appendChild(box(abs([SEA_DIR + 'flower2.png', SEA_DIR + 'flower1.png', SEA_FB.flower], 's2-seafl'), p2.x, p2.y, fs, fs));
      function chip(text, cls, x, y) {
        var c = h('span', { class: cls, text: text });
        c.style.left = x.toFixed(1) + 'px'; c.style.top = y.toFixed(1) + 'px';
        L.appendChild(c); return c;
      }
      var labY1 = Math.max(topRes - 14, p1.y - fs * 0.5 - 14), labY2 = Math.max(topRes - 14, p2.y - fs * 0.5 - 14);
      chip('زهرة ١', 'chip white s2-flab', p1.x, labY1);
      chip('زهرة ٢', 'chip white s2-flab', p2.x, labY2);
      [['نبتة ١', B1], ['نبتة ٢', B2]].forEach(function (lb) {
        chip(lb[0], 'chip green s2-chip s2-plantlab', X(lb[1].x), Math.min(hh - 20, Y(lb[1].y) + 22));
      });
      /* canvas: current lines, bubbles, pollen grains */
      var cv = h('canvas', { class: 's2-canvas' });
      cv.width = w; cv.height = hh;
      L.appendChild(cv);
      var ctx = cv.getContext('2d');
      var gImg = new Image(), gOk = false;
      gImg.onload = function () { gOk = true; };
      gImg.onerror = function () { if (gImg.src.indexOf('data:') !== 0) gImg.src = SEA_FB.grain; };
      gImg.src = api.art(SEA_DIR + 'grain.png');
      var gz = Math.max(12, Math.min(24, fs * 0.1));            // enlarged grain on screen
      var rnd = function (a, b) { return a + Math.random() * (b - a); };
      var sandY = Y(Math.max(B1.y, B2.y)) - fs * 0.15;
      var waterTop = Math.max(0, SEA.surface_y != null ? Y(SEA.surface_y) : Y(Math.min(F1.y, F2.y)) - fs * 1.1);
      /* faint current lines (same direction as the grains) */
      var lines = [];
      for (var li = 0; li < 6; li++) lines.push({ y: waterTop + (sandY - waterTop) * (0.12 + li * 0.15) + rnd(-10, 10), amp: rnd(5, 11), k: rnd(0.008, 0.014), ph: rnd(0, 6), sp: rnd(50, 80) });
      /* bubbles drifting with the current and rising */
      var bubbles = [];
      function newBubble(first) {
        return { x: first ? rnd(0, w) : (dir < 0 ? w + rnd(5, 30) : -rnd(5, 30)), y: first ? rnd(waterTop, sandY) : rnd((waterTop + sandY) / 2, sandY),
          r: rnd(1.6, 4.4), vx: dir * rnd(26, 52), vy: -rnd(12, 30), ph: rnd(0, 6) };
      }
      for (var bi = 0; bi < 20; bi++) bubbles.push(newBubble(true));
      /* pollen: 3 bursts of 12; 8 grains reach زهرة ٢ and stay */
      var BURSTS = [0.6, 1.8, 3.0], PER = 12, CATCH = { 0: [1, 5, 9], 1: [2, 6, 10], 2: [3, 8] };
      var grains = [], stuck = 0, sparks = [];
      BURSTS.forEach(function (bt, b) {
        for (var i = 0; i < PER; i++) {
          var c = CATCH[b].indexOf(i) >= 0;
          var ang = rnd(0, Math.PI * 2), rr = Math.sqrt(Math.random()) * fs * 0.16;
          var tr = Math.sqrt(Math.random()) * fs * 0.11, ta = rnd(0, Math.PI * 2);
          grains.push({
            te: bt + i * 0.045 + rnd(0, 0.12), c: c,
            x0: p1.x + Math.cos(ang) * rr, y0: p1.y - fs * 0.14 + Math.sin(ang) * rr * 0.7,
            T: c ? rnd(3.3, 3.9) : rnd(3.4, 4.6), reach: c ? 1 : rnd(1.05, 1.45),
            tx: p2.x + Math.cos(ta) * tr, ty: p2.y - fs * 0.1 + Math.sin(ta) * tr * 0.7,
            heavy: Math.random() < 0.45,
            lane: 0, sink: 0,
            amp: rnd(8, 18) * Math.max(0.6, s), waves: rnd(1.3, 2.4), ph: rnd(0, 6),
            rot: rnd(0, 6), spin: rnd(-1.6, 1.6), sz: gz * rnd(0.85, 1.15), done: false, a: 0
          });
          var gg = grains[grains.length - 1];
          gg.sink = gg.heavy ? rnd(40, 95) : rnd(4, 22);
          gg.lane = (gg.heavy ? 1 : (Math.random() < 0.5 ? -1 : 1)) * rnd(0.55, 1.1) * fs;
        }
      });
      function ease(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
      function drawGrain(x, y, sz, rot, a) {
        if (a <= 0.01) return;
        ctx.globalAlpha = a;
        if (gOk) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.drawImage(gImg, -sz / 2, -sz / 2, sz, sz); ctx.restore(); }
        else { ctx.fillStyle = '#F2C421'; ctx.beginPath(); ctx.arc(x, y, sz * 0.42, 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1;
      }
      /* magnifier on زهرة ٢ */
      var D = Math.round(Math.max(200, Math.min(320, Math.min(w * 0.36, hh * 0.6))));
      var mag = h('div', { class: 's2-mag s2-magsea', style: { width: D + 'px', height: D + 'px' } });
      mag.appendChild(h('div', { class: 's2-magwater' }));
      var mF2 = h('div', { class: 's2-magf s2-magf2' }, api.pic([SEA_DIR + 'flower2.png', SEA_DIR + 'flower1.png', SEA_FB.flower], { alt: '' }));
      mag.appendChild(mF2);
      mag.appendChild(h('span', { class: 'chip white s2-flab s2-magl', style: { left: '50%' }, text: 'زهرة ٢' }));
      var MG = { x: 0.44, y: 0.47 };    // centre of the flower inside the lens (fractions)
      var mGrains = [];
      for (var gi = 0; gi < 9; gi++) {
        var mg = h('div', { class: 's2-lgrain' }, api.pic([SEA_DIR + 'grain.png', SEA_FB.grain], { alt: '' }));
        var ma = gi * 2.4, mr = 0.025 + (gi % 3) * 0.035;
        mg._t = { x: MG.x + Math.cos(ma) * mr, y: MG.y + Math.sin(ma) * mr * 0.85 };
        mg._y0 = 0.25 + ((gi * 5) % 9) * 0.06;
        mag.appendChild(mg); mGrains.push(mg);
      }
      L.appendChild(mag);
      var svgNS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(svgNS, 'svg'); svg.setAttribute('class', 's2-svg s2-magsvg'); svg.setAttribute('viewBox', '0 0 ' + w + ' ' + hh);
      var link = document.createElementNS(svgNS, 'path'); link.setAttribute('class', 's2-maglink');
      var spot = document.createElementNS(svgNS, 'circle'); spot.setAttribute('class', 's2-magspot');
      svg.appendChild(link); svg.appendChild(spot); L.appendChild(svg);
      var T_LENS = 7.6, T_GR = 7.95, DUR = 12000;
      var t0 = performance.now(), last = t0, R = { stop: false }; rafs.push(R);
      var lensOn = false;
      function place(el, x, y) { el.style.left = x.toFixed(1) + 'px'; el.style.top = y.toFixed(1) + 'px'; }
      return new Promise(function (res) {
        function frame(now) {
          if (R.stop || !api.alive()) return res(false);
          var t = (now - t0) / 1000, dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
          ctx.clearRect(0, 0, w, hh);
          /* current lines */
          var la = Math.min(1, t / 0.8) * 0.26;
          ctx.lineWidth = Math.max(1.5, 2.6 * s); ctx.lineCap = 'round';
          ctx.strokeStyle = 'rgba(255,255,255,' + la.toFixed(3) + ')';
          lines.forEach(function (ln) {
            ctx.setLineDash([46 * Math.max(0.6, s), 38 * Math.max(0.6, s)]);
            ctx.lineDashOffset = -t * ln.sp;
            ctx.beginPath();
            for (var k = 0; k <= 40; k++) {
              var x = dir < 0 ? w + 20 - k * (w + 40) / 40 : -20 + k * (w + 40) / 40;
              var y = ln.y + Math.sin(x * ln.k + ln.ph + t * 0.9) * ln.amp;
              if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y);
            }
            ctx.stroke();
          });
          ctx.setLineDash([]);
          /* bubbles */
          bubbles.forEach(function (b, k) {
            b.x += b.vx * dt; b.y += b.vy * dt;
            var bx = b.x + Math.sin(t * 2.2 + b.ph) * 3;
            if (b.y < waterTop - 10 || (dir < 0 ? b.x < -12 : b.x > w + 12)) bubbles[k] = newBubble(false);
            ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.arc(bx, b.y, b.r, 0, 7); ctx.stroke();
            ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(bx - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.3, 0, 7); ctx.fill();
          });
          /* زهرة ١ glows softly while it lets the grains go */
          if (t > 0.5 && t < 4.0) gA.classList.add('on'); else gA.classList.remove('on');
          /* pollen grains */
          grains.forEach(function (g) {
            if (t < g.te) return;
            if (g.done) { drawGrain(g.tx, g.ty, g.sz, g.rot, 1); return; }
            var age = t - g.te, u = age / g.T;
            var x, y, a = Math.min(1, age / 0.25);
            g.rot += g.spin * dt;
            var wob = g.amp * Math.sin(u * g.waves * Math.PI * 2 + g.ph);
            if (g.c) {
              var e = ease(u);
              x = g.x0 + (g.tx - g.x0) * u + wob * 0.25 * Math.sin(Math.PI * Math.min(1, u));
              y = g.y0 + (g.ty - g.y0) * e + wob * Math.sin(Math.PI * Math.min(1, u)) * 0.9;
              if (u >= 1) {
                g.done = true; stuck++;
                sparks.push({ x: g.tx, y: g.ty, t: t });
                gB.classList.add('on');
                x = g.tx; y = g.ty;
              }
            } else {
              var v = u * g.reach;
              x = g.x0 + (p2.x - g.x0) * v;
              y = g.y0 + g.lane * ease(u * 1.3) + g.sink * age * 0.6 + wob;
              if (y > sandY) y = sandY;
              if (u > 0.75) a *= Math.max(0, 1 - (u - 0.75) / 0.45);
              if (a <= 0.01 && u > 0.8) return;
            }
            drawGrain(x, y, g.sz * (age < 0.25 ? 0.6 + age * 1.6 : 1), g.rot, a);
          });
          /* a small gold ring where a grain stays */
          sparks.forEach(function (sp) {
            var q = (t - sp.t) / 0.6;
            if (q > 1 || q < 0) return;
            ctx.strokeStyle = 'rgba(255,224,90,' + (0.9 * (1 - q)).toFixed(2) + ')'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(sp.x, sp.y, gz * (0.4 + q * 1.2), 0, 7); ctx.stroke();
          });
          /* magnifier */
          if (!lensOn && t >= T_LENS) {
            lensOn = true;
            var side = -dir;      // the lens opens on the side the grains came from,
            var cx = p2.x + side * (fs * 0.6 + D / 2 + 26);
            var outer = p2.x - side * (fs * 0.6 + D / 2 + 26);   // or on the outer side if it would hide زهرة ١
            if (Math.abs(cx - p1.x) < D / 2 + fs * 0.5) {
              if (outer - D / 2 >= 8 && outer + D / 2 <= w - 8) cx = outer;
              else {   /* narrow box: sit the lens in the gap between the two flowers, a little smaller if needed */
                var gap = Math.abs(p1.x - p2.x) - fs * 0.85 - 16;
                if (gap >= 170) {
                  D = Math.min(D, Math.round(gap));
                  mag.style.width = D + 'px'; mag.style.height = D + 'px';
                  cx = (p1.x + p2.x) / 2;
                }
              }
            }
            cx = Math.min(w - D / 2 - 10, Math.max(D / 2 + 10, cx));
            var cy = Math.max(topRes + D / 2 - 20, Math.min(hh - D / 2 - 10, p2.y + fs * 0.1));
            place(mag, cx, cy); mag.classList.add('on');
            var rS = fs * 0.36, sY = p2.y - fs * 0.08;
            spot.setAttribute('cx', p2.x.toFixed(1)); spot.setAttribute('cy', sY.toFixed(1)); spot.setAttribute('r', rS.toFixed(1));
            var ang = Math.atan2(cy - sY, cx - p2.x);
            link.setAttribute('d', 'M' + (p2.x + Math.cos(ang) * rS).toFixed(1) + ' ' + (sY + Math.sin(ang) * rS).toFixed(1) +
              ' L' + (cx - Math.cos(ang) * D / 2).toFixed(1) + ' ' + (cy - Math.sin(ang) * D / 2).toFixed(1));
            spot.classList.add('on'); link.classList.add('on');
          }
          if (lensOn) {
            var anyIn = false;
            mGrains.forEach(function (g, k) {
              var st2 = T_GR + k * 0.14, u2 = ease((t - st2) / 1.0);
              if (t < st2) { g.style.opacity = '0'; return; }
              var x0 = dir < 0 ? 1.08 : -0.08;
              var gx = x0 + (g._t.x - x0) * u2, gy = g._y0 + (g._t.y - g._y0) * u2 + Math.sin(u2 * Math.PI * 2 + k) * 0.05 * (1 - u2);
              g.style.opacity = '1';
              g.style.left = (gx * 100).toFixed(2) + '%'; g.style.top = (gy * 100).toFixed(2) + '%';
              g.style.transform = 'translate(-50%,-50%) rotate(' + (k * 40 + u2 * 140).toFixed(0) + 'deg)';
              if (u2 >= 1) anyIn = true;
            });
            if (anyIn) mF2.classList.add('glow');
          }
          if (now - t0 < DUR) requestAnimationFrame(frame); else res(true);
        }
        requestAnimationFrame(frame);
      });
    }
    var SCENES = { bee: sceneBee, bird: sceneBird, wind: sceneWind, water: sceneWater };

    function wrapUp() {
      bg.setSrc(A.garden);
      var L = newLayer();
      var grid = h('div', { class: 's2-wrap' });
      CARRIERS.forEach(function (c) {
        var t = h('div', { class: 'tile' }, [api.pic(A.tile[c.key], { alt: '' }), h('span', { class: 'label', text: c.label })]);
        grid.appendChild(t);
      });
      L.appendChild(grid);
      bar.hidden = true;
      var sum = 'النحل والطيور والرياح والماء تساعد على نقل حبوب اللقاح.';
      banner.textContent = sum;
      banner.classList.add('on');
      api.say(null, { text: sum });   /* caption only (no new voice code), so the caption and the screen agree */
      api.timeout(function () { Array.prototype.forEach.call(grid.children, function (t) { api.ok(t, { keep: true, sound: false }); }); }, 300);
      api.wait(3200).then(function (ok) { if (ok) { hideBanner(); check1(); } });
    }

    /* ================= 2د checks ================= */
    function qCard(paths, label, key) {
      return h('div', { class: 'tile s2-qcard', role: 'button', 'aria-label': label, 'data-k': key }, [api.pic(paths, { alt: '' }), h('span', { class: 'label', text: label })]);
    }
    function check1() {
      var L = newLayer();
      var q = h('div', { class: 's2-q' });
      q.appendChild(h('p', { class: 'lead', text: 'ماذا ينتج النبات بمساعدة حبوب اللقاح؟' }));
      var mini = h('div', { class: 's2-mini' }, [api.pic(A.lens), h('span', { text: 'حبوب اللقاح ← تساعد على إنتاج ←' }), api.pic(A.palmClosed)]);
      var cards = [qCard(A.roots, 'الجذور', 'roots'), qCard(A.palmOpen, 'البذور', 'seeds'), qCard(A.leaf, 'الأوراق', 'leaf')];
      var row = h('div', { class: 's2-qrow' }, cards);
      q.appendChild(row); q.appendChild(mini);
      L.appendChild(q);
      var wrong = 0, over = false;
      function ask() { api.guide(cards.filter(function (c) { return !c.hasAttribute('data-locked'); }), { choice: true, shape: 'box', arrow: 'down' }); }
      api.timeout(ask, 250);
      api.say('s2_q1');
      cards.forEach(function (c) {
        api.tap(c, function () {
          if (over || c.hasAttribute('data-locked')) return;
          if (c.getAttribute('data-k') === 'seeds') {
            over = true; api.unguide();
            api.ok(c, { keep: true });
            api.say('s2_q1_ok').then(function (ok) { if (api.alive()) api.wait(500).then(function (k) { if (k) check2(); }); });
            return;
          }
          wrong++; first.q1 = false;
          c.setAttribute('data-locked', '');
          api.unguide();
          api.no(c);
          if (wrong === 1) {
            mini.classList.add('on', 'flash');
            api.say('s2_q1_no').then(function () { if (api.alive() && !over) ask(); });
          } else {
            over = true; api.unguide();
            var right = cards[1];
            api.timeout(function () { api.reveal(right); }, 500);
            api.say('s2_q1_ans').then(function () { return api.wait(600); }).then(function (k) { if (k) check2(); });
          }
        });
      });
    }

    function check2() {
      var L = newLayer();
      var q = h('div', { class: 's2-q' });
      q.appendChild(h('p', { class: 'lead', text: 'اضغط على كل صورة لشيء ينقل حبوب اللقاح.' }));
      var cards = [qCard(A.tile.bee, 'النحلة', 'bee'), qCard(A.soil, 'التربة', 'soil'), qCard(A.tile.bird, 'الطائر', 'bird'),
                   qCard(A.tile.wind, 'الرياح', 'wind'), qCard(A.roots, 'الجذور', 'roots'), qCard(A.tile.water, 'الماء', 'water')];
      var RIGHT = { bee: 1, bird: 1, wind: 1, water: 1 }, NRIGHT = 4;   /* the four carriers of book p.15 row ١ */
      q.appendChild(h('div', { class: 's2-qrow six' }, cards));
      L.appendChild(q);
      var wrong = 0, found = 0, over = false;
      function open() { return cards.filter(function (c) { return !c.hasAttribute('data-locked'); }); }
      function ask() {
        if (wrong >= 2) {
          var nextRight = cards.filter(function (c) { return RIGHT[c.getAttribute('data-k')] && !c.hasAttribute('data-locked'); })[0];
          if (nextRight) { api.guide(nextRight, { shape: 'box' }); return true; }
        }
        api.guide(open(), { choice: true, shape: 'box', arrow: 'down' });
        return false;
      }
      api.timeout(ask, 250);
      api.say('s2_q2');
      cards.forEach(function (c) {
        api.tap(c, function () {
          if (over || c.hasAttribute('data-locked')) return;
          var k = c.getAttribute('data-k');
          c.setAttribute('data-locked', '');
          if (RIGHT[k]) {
            found++;
            api.ok(c, { keep: true });
            if (found === NRIGHT) { over = true; api.unguide(); api.wait(800).then(function (ok) { if (ok) finish(); }); }
            else ask();
            return;
          }
          wrong++; first.q2 = false;
          api.unguide();
          api.no(c);
          api.say(k === 'soil' ? 's2_q2_soil' : 's2_q2_root').then(function () {
            if (!api.alive() || over) return;
            if (ask()) api.say('g_glow'); else api.say('s2_q2');
          });
        });
      });
    }

    function finish() {
      api.store.set('st2', { first: first.q1 && first.q2 });
      api.complete();
      var btn = P2.nextBtn(api);
      layer.appendChild(btn);
      api.tap(btn, function () { api.unguide(); api.next(); });
      api.timeout(function () { api.guide(btn); }, 150);
      api.say('v05');
    }

    /* jump straight to a part (test harness only): index.html#2 with SIM_CONFIG.s2part */
    var part = (window.SIM_CONFIG || {}).s2part;
    api.timeout(function () {
      if (part === 'c') stepC(); else if (part === 'q') check1(); else stepA();
    }, 120);
  }

  window.SCREENS[2] = { mount: mount, unmount: stopRafs };
})();
