/* =====================================================================
   s0.js — screen 0: الترحيب «رحلة حبة اللقاح» (PLAN_v3 §4 S0)
   0.1 garden, two pomegranate flowers, title + subtitle; the bee hovers in the
       centre with its wings flapping (8-frame sheet). Only «ابدأ» is guided;
       caption s0_start (audio still locked); a silent hand taps the button.
   0.2 tap «ابدأ» -> sfx_ok, v00, the button fades away; while the voice plays
       the bee flies to flower A, hovers, dust rises from the stamens onto its
       body (dusted sheet on arrival), flies to flower B facing its direction
       of travel, a few specks drop, back to the centre.
   0.3 after v00 + route: short pause -> api.next() (nothing else glows).
   ===================================================================== */
(function () {
  'use strict';
  window.SCREENS = window.SCREENS || [];

  var CSS = [
    '.sim-s0{padding:10px 14px 6px;overflow:hidden}',
    /* one caption height for s0_start (1 line) and v00 (3 lines in portrait),
       so the stage does not jump up when «ابدأ» is pressed */
    'html[data-screen="0"] #sim-caption{min-height:140px}',
    '@media (orientation:portrait){html[data-screen="0"] #sim-caption{min-height:168px}}',
    '.s0-wrap{position:relative;flex:1;min-height:0;border-radius:30px;overflow:hidden;border:4px solid #fff;',
    '  box-shadow:0 6px 0 rgba(32,91,69,.35),0 18px 30px -14px rgba(10,40,25,.55);background:#8EC9F5 center 62%/cover no-repeat}',
    '.s0-wrap::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(70% 45% at 50% 14%,rgba(255,255,255,.5),rgba(255,255,255,0) 70%)}',
    '.s0-plate{position:absolute;z-index:3;left:50%;top:3.5%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:4px;',
    '  padding:12px 40px 14px;border-radius:34px;border:4px solid #fff;width:max-content;max-width:92%;box-sizing:border-box;',
    '  background:linear-gradient(180deg,#FFF6D2 0%,#FFD166 55%,#F2A93B 100%);box-shadow:0 6px 0 #C9821E,0 20px 26px -12px rgba(90,58,5,.6);animation:s0-drop .7s cubic-bezier(.3,1.5,.5,1) both}',
    '.s0-title{margin:0;font-size:clamp(38px,6.2vmin,62px);line-height:1.15;font-weight:700;color:#205B45;text-align:center;text-shadow:0 2px 0 #fff}',
    '.s0-sub{margin:0;font-size:clamp(19px,2.8vmin,27px);font-weight:700;color:#7A4B00;text-align:center;text-wrap:balance}',
    /* pomegranate is a shrub/tree: each flower hangs on a twig that comes in from the side
       edge of the wrap. Each PNG is turned about the end of its twig (TWIG below);
       layout() puts that point just outside the wrap, so the cut end never shows. */
    '.s0-flower{position:absolute;z-index:1;pointer-events:none;transform:rotate(var(--r,0deg));animation:s0-sway 4.2s ease-in-out infinite}',
    '.s0-flower img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 8px rgba(10,40,25,.3))}',
    '.s0-flower.f2{animation-delay:-2.1s}',
    '.s0-bee{position:absolute;left:0;top:0;z-index:4;pointer-events:none;will-change:transform}',
    '.s0-bee > div{position:absolute;inset:0}',
    '.s0-speck{position:absolute;z-index:5;width:4px;height:4px;margin:-2px;border-radius:50%;background:#F3CF3E;box-shadow:0 0 3px rgba(255,214,70,.9);pointer-events:none}',
    '.s0-start{position:absolute;z-index:5;left:50%;bottom:5%;transform:translateX(-50%);overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:16px;',
    '  min-width:min(300px,62vw);min-height:88px;padding:0 54px;border:4px solid #fff;border-radius:48px;cursor:pointer;',
    '  font:700 clamp(36px,5.4vmin,50px)/1 Calibri,"Segoe UI",Tahoma,sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.25);',
    '  background:linear-gradient(180deg,#8ED36F 0%,#4E9C5B 55%,#2B6E3E 100%);box-shadow:0 7px 0 #163F30,0 20px 26px -10px rgba(10,40,25,.6)}',
    '.s0-start .s0-play{width:44px;height:44px;flex:none;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}',
    '.s0-start .s0-play svg{width:24px;height:24px}',
    '.s0-start.is-used{pointer-events:none;filter:grayscale(.7);opacity:.55}',
    '.s0-demo{position:absolute;z-index:6;width:80px;height:80px;pointer-events:none;opacity:0;filter:drop-shadow(0 2px 2px rgba(0,0,0,.45))}',
    '.s0-demo.on{animation:s0-demo 3s ease-in-out infinite}',
    /* the hand comes in from above-right, so it never crosses the wrap bottom */
    '@keyframes s0-demo{0%,100%{opacity:0;transform:translate(30px,-30px)}25%{opacity:1;transform:translate(8px,-8px)}38%{opacity:1;transform:translate(0,0) scale(.88)}50%{opacity:1;transform:translate(0,0)}70%{opacity:0;transform:translate(24px,-24px)}}',
    '@keyframes s0-drop{0%{opacity:0;transform:translate(-50%,-40px)}100%{opacity:1;transform:translateX(-50%)}}',
    '@keyframes s0-sway{0%,100%{transform:rotate(calc(var(--r,0deg) - 2deg))}50%{transform:rotate(calc(var(--r,0deg) + 2deg))}}',
    '@media (prefers-reduced-motion:reduce){.s0-flower{animation:none}}'
  ].join('\n');

  var PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5 L6 12 L16 19 Z" fill="#2B6E3E"/></svg>';
  var FC = { x: 0.5, y: 0.42 };   // stamen crown of pom_flower_a/b (same as s2)
  /* where the twig ends in each square render (fractions) and which way it runs there
     (screen angle, 0 = right, 90 = down). Measured on the 17 Dec renders:
     a = stem leaves the bottom edge straight down; b = rounded twig end low right. */
  var TWIG = { a: { x: 0.47, y: 1.0, dir: 90 }, b: { x: 0.71, y: 0.885, dir: 66 } };
  var HAND = 80, TIP = { x: 0.48, y: 0.06 };   // fingertip of ui/hand.svg inside its box

  function mount(root, api) {
    var h = api.h;
    root.appendChild(h('style', { text: CSS }));
    var wrap = h('div', { class: 's0-wrap' });
    wrap.style.backgroundImage = 'url("' + api.art('bg/bg_garden.jpg') + '")';
    wrap.appendChild(h('div', { class: 's0-plate' }, [
      h('h1', { class: 's0-title', text: 'رحلة حبة اللقاح' }),
      h('p', { class: 's0-sub', text: 'نتذكر معًا ما تعلمناه عن النبات في الصف الثاني' })
    ]));
    var fA = h('div', { class: 's0-flower f1' }, [api.pic(['carriers/pom_flower_a.png', 'pom/pom_4_flowers.png'], { alt: '' })]);
    var fB = h('div', { class: 's0-flower f2' }, [api.pic(['carriers/pom_flower_b.png', 'carriers/pom_flower_a.png'], { alt: '' })]);
    wrap.appendChild(fA); wrap.appendChild(fB);
    var beeBox = h('div', { class: 's0-bee' });
    var sp = h('div');
    beeBox.appendChild(sp);
    wrap.appendChild(beeBox);
    var start = h('button', { class: 's0-start', type: 'button', 'aria-label': 'ابدأ' });
    start.innerHTML = '<span>ابدأ</span><span class="s0-play">' + PLAY_SVG + '</span>';
    wrap.appendChild(start);
    var demo = h('img', { class: 's0-demo', src: api.art('ui/hand.svg'), alt: '' });
    wrap.appendChild(demo);
    root.appendChild(wrap);

    var routing = false, idleP = Promise.resolve(true);

    /* flowers are placed in % of the wrap (they follow any resize, also during the
       route); L keeps the px numbers the bee flight needs and is refreshed on resize */
    var L = {};
    function layout() {
      var w = wrap.clientWidth, hh = wrap.clientHeight;
      if (!w || !hh) return;
      var fs = Math.min(hh * 0.6, w * 0.34);
      var fy = hh * 0.6;                       // height of the twig where it enters
      /* bee box ~0.38 of the flower box: a honeybee (1.2-1.5 cm) beside an open
         pomegranate flower (3-5 cm). Its size is frozen once the route starts. */
      var bs = routing && L.bs ? L.bs : Math.max(70, Math.min(fs * 0.38, 160));
      /* the twig end sits TW outside the side edge and the card is turned so the twig runs
         out sideways (OUT deg below the horizon): A comes in from the right, B from the left,
         and both flowers lean in over the lawn toward the bee */
      var TW = fs * 0.07, OUT = 15;
      L = { w: w, h: hh, fs: fs, bs: bs };
      function place(el, tw, px, outDir) {     // px = x of the twig end (pivot)
        var deg = outDir - tw.dir;
        el.style.left = ((px - fs * tw.x) / w * 100) + '%';
        el.style.top = ((fy - fs * tw.y) / hh * 100) + '%';
        el.style.width = (fs / w * 100) + '%';
        el.style.height = (fs / hh * 100) + '%';
        el.style.transformOrigin = (tw.x * 100) + '% ' + (tw.y * 100) + '%';
        el.style.setProperty('--r', deg + 'deg');
        /* stamen crown, turned with the card about the pivot */
        var t = deg * Math.PI / 180, dx = (FC.x - tw.x) * fs, dy = (FC.y - tw.y) * fs;
        return { x: px + dx * Math.cos(t) - dy * Math.sin(t), y: fy + dx * Math.sin(t) + dy * Math.cos(t) };
      }
      L.pa = place(fA, TWIG.a, w + TW, OUT + 20);  // a: only stem/leaf on the bottom edge right of the pivot, so it may tip further
      L.pb = place(fB, TWIG.b, -TW, 180 - OUT);
      beeBox.style.width = beeBox.style.height = bs + 'px';
      L.c = { x: w * 0.5, y: hh * 0.46 };
      var sr = start.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
      demo.style.left = (sr.left - wr.left + sr.width * 0.5 - HAND * TIP.x) + 'px';
      demo.style.top = (sr.top - wr.top + sr.height * 0.5 - HAND * TIP.y) + 'px';
    }
    layout();
    var bee = api.sprite(sp, 'carriers/bee_fly_sheet.png', { fallback: 'carriers/bee_fly_512.png' });

    /* idle hover in the centre until «ابدأ» */
    function idle() {
      if (routing || !api.alive()) return;
      layout();
      idleP = api.hover(beeBox, L.c.x, L.c.y, 500, 8);
      idleP.then(function (ok) { if (ok) idle(); });
    }
    api.on(window, 'resize', layout);
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { if (api.alive()) layout(); else ro.disconnect(); });
      ro.observe(wrap);
    }
    api.timeout(idle, 30);

    /* pollen rises from the stamen crown onto the bee's body; resolves on arrival */
    function dustUp(from, to, n) {
      var dur = 950, maxDelay = 250;
      for (var i = 0; i < n; i++) {
        var s = h('span', { class: 's0-speck' });
        var x = from.x + (Math.random() - 0.5) * L.fs * 0.16, y = from.y + (Math.random() - 0.5) * L.fs * 0.06;
        s.style.left = x + 'px'; s.style.top = y + 'px';
        wrap.appendChild(s);
        var tx = to.x + (Math.random() - 0.5) * L.bs * 0.3 - x, ty = to.y + (Math.random() - 0.5) * L.bs * 0.15 - y;
        s.animate([{ transform: 'translate(0,0)', opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.8 },
          { transform: 'translate(' + tx.toFixed(0) + 'px,' + ty.toFixed(0) + 'px)', opacity: 0 }],
          { duration: dur, delay: Math.random() * maxDelay, easing: 'ease-in-out', fill: 'both' });
        (function (el) { api.timeout(function () { el.remove(); }, dur + maxDelay + 100); })(s);
      }
      return api.wait(dur + maxDelay - 120);
    }

    /* a few specks fall from the bee (flower B only) */
    function specks(x, y, n, fall) {
      for (var i = 0; i < n; i++) {
        var s = h('span', { class: 's0-speck' });
        s.style.left = (x + (Math.random() - 0.5) * L.bs * 0.25) + 'px';
        s.style.top = (y + Math.random() * 6) + 'px';
        wrap.appendChild(s);
        s.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(' + ((Math.random() - 0.5) * 20).toFixed(0) + 'px,' + (fall * (0.6 + Math.random() * 0.6)).toFixed(0) + 'px)', opacity: 0 }],
          { duration: 1300 + Math.random() * 500, delay: Math.random() * 300, easing: 'ease-in', fill: 'both' });
        (function (el) { api.timeout(function () { el.remove(); }, 2200); })(s);
      }
    }

    function route() {
      routing = true;
      return idleP.then(function (ok) { return ok && routeGo(); });
    }
    function routeGo() {
      /* landing points are re-read from L before every leg, so a resize or a
         turn of the tablet mid-route still lands the bee on the flowers */
      function la() { return { x: L.pa.x, y: L.pa.y - L.bs * 0.3 }; }
      function lb() { return { x: L.pb.x, y: L.pb.y - L.bs * 0.3 }; }
      layout();
      var a0 = la();
      return api.fly(beeBox, { pts: [L.c, { x: (L.c.x + a0.x) / 2, y: L.c.y - L.h * 0.08 }, a0], dur: 1800, bob: 6 })
        .then(function (ok) { var a = la(); return ok && api.hover(beeBox, a.x, a.y, 500, 3, -1); })
        .then(function (ok) {
          if (!ok) return false;
          var a = la();
          var stay = api.hover(beeBox, a.x, a.y, 1300, 3, -1);
          var dust = dustUp(L.pa, { x: a.x, y: a.y + L.bs * 0.08 }, 12).then(function (ok2) {
            if (ok2) bee.set('carriers/bee_fly_sheet_dusted.png', 'carriers/bee_fly_512.png');
            return ok2;
          });
          return Promise.all([stay, dust]).then(function (r) { return r[0] && r[1]; });
        })
        .then(function (ok) {
          if (!ok) return false;
          api.sfx('buzz');
          var a = la(), b = lb();
          return api.fly(beeBox, { pts: [a, { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - L.h * 0.16 }, b], dur: 2600, bob: 6 });
        })
        .then(function (ok) {
          if (!ok) return false;
          var b = lb();
          specks(b.x, b.y + L.bs * 0.25, 5, 18);
          return api.hover(beeBox, b.x, b.y, 1100, 3, 1);
        })
        .then(function (ok) {
          var b = lb();
          return ok && api.fly(beeBox, { pts: [b, { x: (b.x + L.c.x) / 2, y: L.c.y - L.h * 0.1 }, L.c], dur: 1700, bob: 6 });
        });
    }

    var used = false;
    api.tap(start, function () {
      if (used) return;
      used = true;
      api.unguide();
      demo.classList.remove('on');
      start.classList.add('is-used');
      start.setAttribute('data-locked', '');
      /* the pressed button leaves the scene: only the bee story stays */
      start.animate([{ opacity: 0.55 }, { opacity: 0, transform: 'translate(-50%,20px)' }], { duration: 400, fill: 'forwards' });
      api.sfx('ok');
      var voice = api.say('v00');
      var safety = api.wait(6000);   // if audio fails the flow still moves on
      Promise.all([voice, route()]).then(function () { return safety; }).then(function () {
        if (!api.alive()) return;
        api.wait(600).then(function (ok) { if (ok) api.next(); });
      });
    });

    api.timeout(function () {
      layout();
      api.guide(start, { shape: 'box', pad: 12 });
      demo.classList.add('on');
    }, 250);
    api.say('s0_start');
  }

  window.SCREENS[0] = {
    mount: mount,
    unmount: function () {}
  };
})();
