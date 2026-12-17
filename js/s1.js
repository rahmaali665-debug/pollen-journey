/* =====================================================================
   s1.js — المحطة ١: التوقع (PLAN_v3 §4 S1, book grade 2 p.11)
   1.1 two twin bean plants in the same sun (pot أ right, pot ب left) -> tap the foil roll
   1.2 a boy's hands wrap the leaves of pot ب -> chip «أوراقها مغطاة»
   1.3 tap the watering can -> both pots get the same water («الماء نفسه»), v01c: the only difference
   1.4 predict: both plants ringed (choice) -> badge «توقعي»
   1.5 reason: three cards, each pulses while v02 reads it (not scored)
   1.6 the saved card flies into the notebook icon in the top bar; v03; next
   Store: 'prediction' = {plant:'light'|'dark', reason:0|1|2}  ('light' = plant أ, uncovered)
   ===================================================================== */
(function () {
  'use strict';
  window.SCREENS = window.SCREENS || [];

  var CSS = [
    '.sim-s1{justify-content:flex-start;gap:10px;padding-top:10px}',
    '.s1-bench{position:relative;flex:1 1 auto;min-height:0;border-radius:28px;overflow:hidden;border:4px solid #fff;',
    '  box-shadow:0 0 0 2px #A9D2F0,0 16px 24px -16px rgba(10,40,60,.55);',
    '  background:linear-gradient(180deg,#CFE9FB 0%,#F4FAFF 52%,#B98A5A 52.5%,#9C6B3F 70%,#7D5230 100%)}',
    '.s1-sun{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;z-index:3;mix-blend-mode:screen;opacity:.9}',
    '.s1-sunfb{position:absolute;inset:0;pointer-events:none;z-index:3;background:radial-gradient(70% 60% at 92% -4%,rgba(255,236,160,.85),rgba(255,236,160,0) 70%),',
    '  repeating-linear-gradient(115deg,rgba(255,246,200,.0) 0 40px,rgba(255,246,200,.16) 40px 70px)}',
    '.s1-pots{position:absolute;inset:4% 3% 13%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20%;z-index:2}',
    '.s1-pot{position:relative;min-height:0;border-radius:24px;cursor:pointer;transition:filter .3s,opacity .3s}',
    '.s1-pot .s1-img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;transition:opacity .8s}',
    '.s1-pot .s1-img.is-b{opacity:0}',
    /* the plant image is square, object-fit:contain + bottom anchor -> its side s = min(box w, box h) = 100cqmin.
       soil top at 0.57s, pot body at 0.68s, leaves 0.38..0.62s (measured on plant_*_d0.png 1024²) */
    '.s1-pot{container-type:size}',
    '.s1-hit{position:absolute;z-index:3;left:12%;right:12%;bottom:2%;height:58%;border-radius:24px;transition:box-shadow .3s}',
    '.s1-tag{position:absolute;bottom:26%;left:calc(50% - 22px);z-index:4;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;',
    '  font-size:26px;font-weight:700;color:#5A3A05;background:#FFF8E7;border:3px solid #C9A56E;box-shadow:0 3px 0 rgba(90,58,5,.35)}',
    '@supports (container-type:size){.s1-hit{left:calc(50% - 26cqmin);right:auto;width:52cqmin;bottom:10cqmin;height:56cqmin}.s1-tag{bottom:calc(32cqmin - 22px)}}',
    '.s1-chip{position:absolute;left:50%;top:calc(100% + 6px);transform:translateX(-50%);z-index:5;white-space:nowrap;font-size:var(--fs-body);animation:s1-pop .45s cubic-bezier(.3,1.6,.5,1) both}',
    '.s1-mine{position:absolute;top:-22px;left:50%;z-index:6;white-space:nowrap;font-size:var(--fs-body);animation:s1-pop .45s cubic-bezier(.3,1.6,.5,1) both}',
    '.s1-pot.is-chosen .s1-hit{box-shadow:0 0 0 6px var(--honey-400),0 0 30px 10px rgba(255,209,102,.7)}',
    '.s1-pot.is-other{opacity:.5;filter:grayscale(.4)}',
    '.s1-props{position:absolute;left:50%;bottom:6%;transform:translateX(-50%);z-index:4;display:flex;flex-direction:column;align-items:center;gap:18px}',
    '.s1-prop{width:clamp(84px,13vw,130px);height:clamp(84px,13vw,130px);border-radius:50%;cursor:pointer;background:rgba(255,255,255,.75);border:3px solid #fff;',
    '  box-shadow:0 6px 12px -4px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;transition:opacity .4s,transform .4s}',
    '.s1-prop img{width:88%;height:88%;object-fit:contain}',
    '.s1-prop[hidden]{display:none}',
    '.s1-prop.is-gone{opacity:0;transform:scale(.4);pointer-events:none}',
    '.s1-eq{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);z-index:5;display:flex;flex-direction:column;align-items:center;gap:4px;',
    '  font-weight:700;font-size:var(--fs-body);color:#1E5E8C;animation:s1-pop .5s both}',
    '.s1-eq b{width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:44px;color:#fff;background:#3B8FCF;border:3px solid #fff;box-shadow:0 4px 0 #1E5E8C}',
    '.s1-over{position:absolute;z-index:6;pointer-events:none}',
    '.s1-over img{width:100%;height:100%;object-fit:contain}',
    '.s1-drop{position:absolute;width:6px;height:12px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#6FC1F2;z-index:6;pointer-events:none;animation:s1-drop .7s ease-in forwards}',
    '@keyframes s1-drop{0%{transform:translateY(0);opacity:1}100%{transform:translateY(var(--fall));opacity:0}}',
    '.s1-foil{position:absolute;z-index:6;pointer-events:none;transition:all 1.4s cubic-bezier(.4,0,.2,1)}',
    '.s1-foil img{width:100%;height:100%;object-fit:contain}',
    '.s1-banner{align-self:center;max-width:94%;text-align:center;padding:8px 26px 7px;border-radius:24px;font-size:var(--fs-big);font-weight:700;line-height:1.3;',
    '  color:var(--honey-900);background:linear-gradient(180deg,#FFF3C4,#FFD166 55%,#F2A93B);border:3px solid #fff;box-shadow:0 4px 0 #C9821E;animation:s1-pop .45s both}',
    '.s1-banner[hidden]{display:none}',
    '.s1-reasons{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;width:calc(100% - 20px);max-width:960px;align-self:center;margin-top:52px}',
    '.s1-reasons[hidden]{display:none}',
    '.s1-reason{position:relative;display:flex;align-items:center;gap:8px;min-height:84px;padding:8px 12px;border-radius:22px;border:3px solid #87C76B;',
    '  font-size:var(--fs-body);font-weight:700;line-height:1.3;color:var(--green-800);text-align:right;cursor:pointer;',
    '  background:linear-gradient(180deg,#FFFFFF,#F3FBEE);box-shadow:0 5px 0 rgba(32,91,69,.35),0 12px 16px -8px rgba(0,0,0,.25)}',
    '.s1-reason img{flex:none;width:64px;height:64px;object-fit:contain;border-radius:50%;background:#FFF8E7}',
    '.s1-reason{transition:transform .25s,background .25s,border-color .25s}',
    '.s1-reason.is-read{transform:scale(1.07);background:linear-gradient(180deg,#FFFDF4,#FFE9A8);border-color:var(--honey-600)}',
    '.s1-reason.is-sel{border-color:var(--honey-600);background:linear-gradient(180deg,#FFFDF4,var(--honey-100))}',
    '.s1-saved{position:fixed;max-width:min(90vw,420px);box-sizing:border-box;z-index:9500;padding:10px 18px;border-radius:20px;background:#FFFDF4;border:3px solid var(--honey-600);font-weight:700;color:var(--green-800);',
    '  box-shadow:0 10px 20px rgba(0,0,0,.3);display:flex;align-items:center;gap:10px;transition:all 1s cubic-bezier(.5,0,.3,1)}',
    '.s1-saved img{width:70px;height:70px;object-fit:contain}',
    '@keyframes s1-pop{from{transform:translateX(var(--tx,0)) scale(.3);opacity:0}to{transform:translateX(var(--tx,0)) scale(1);opacity:1}}',
    '.s1-chip,.s1-eq,.s1-mine{--tx:-50%}',
    '@media (orientation:portrait){.s1-pots{top:22%;bottom:9%;gap:8%}.s1-eq{top:13%}.s1-reasons{gap:20px}',
    '  .s1-reason{flex-direction:column;justify-content:center;text-align:center;min-height:120px}}'
  ].join('\n');

  var ART = {
    A_dry: ['plants/bean_A_d0_dry.png', 'plants/plant_light_d0.png'],
    B_dry: ['plants/bean_B_bare_d0_dry.png', 'plants/plant_light_d0.png'],
    B_foil_dry: ['plants/bean_B_foil_d0_dry.png', 'plants/plant_dark_d0.png'],
    A_wet: ['plants/bean_A_d0.png', 'plants/plant_light_d0.png'],
    B_foil_wet: ['plants/bean_B_foil_d0.png', 'plants/plant_dark_d0.png'],
    foil: ['plants/foil_roll.png', P2.FB.foil],
    can: ['plants/can_idle.png', P2.FB.can],
    sun: ['plants/sun_shaft.png']
  };
  /* neutral drawn stand-ins for the three reason icons (used only while the planned 256² renders are missing).
     A green leaf in each, so the icons speak about the plant: + sun / + water drop / under a magnifier (no grains). */
  var S2 = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">';
  var LEAF = '<path d="M60 176C30 130 46 70 120 52c8 70-10 112-60 124z" fill="#4E9C3A"/><path d="M62 172C78 130 96 96 118 58" stroke="#2F6B22" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<g stroke="#3B7E2C" stroke-width="3" fill="none" stroke-linecap="round"><path d="M76 140l-14-14M88 116l-18-10M100 94l-16-6M80 136l22-4M92 112l22-6"/></g>';
  var ICON = {
    sun: P2.uri(S2 + '<circle cx="146" cy="52" r="24" fill="#FFC93C"/><g stroke="#F2A93B" stroke-width="7" stroke-linecap="round"><path d="M146 12v10M146 82v10M106 52h10M176 52h10M118 24l7 7M167 73l7 7M174 24l-7 7M125 73l-7 7"/></g>' +
      '<path d="M128 72l-40 40M148 84l-26 40M114 64l-46 26" stroke="#FFE08F" stroke-width="6" stroke-linecap="round" opacity=".85"/>' + LEAF + '</svg>'),
    drop: P2.uri(S2 + LEAF + '<path d="M150 30c-16 24-26 38-26 52a26 26 0 0052 0c0-14-10-28-26-52z" fill="#5DB3EA" stroke="#2C7FB8" stroke-width="4"/><path d="M140 76c0 8 6 14 12 14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></svg>'),
    lens: P2.uri(S2 + LEAF + '<circle cx="120" cy="86" r="46" fill="rgba(210,236,255,.45)" stroke="#5A6B78" stroke-width="10"/><circle cx="120" cy="86" r="46" fill="none" stroke="#C9D3DA" stroke-width="3"/>' +
      '<path d="M154 120l30 30" stroke="#7A4E2A" stroke-width="16" stroke-linecap="round"/><path d="M100 64c-8 6-12 14-12 22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/></svg>')
  };
  /* reason texts: the user's own wording (unchanged) */
  var REASONS = [
    { t: 'لأن النبات يحتاج إلى الضوء.', icon: ['plants/icon_leaf_sun.png', ICON.sun] },
    { t: 'لأن النبات يحتاج إلى الماء فقط.', icon: ['plants/icon_leaf_drop.png', ICON.drop] },
    { t: 'لا أعرف، سأتحقق بالمشاهدة.', icon: ['plants/icon_magnifier.png', ICON.lens] }
  ];

  function mount(root, api) {
    var h = api.h;
    root.appendChild(h('style', { text: CSS }));
    var bench = h('div', { class: 's1-bench' });
    var sun = api.pic(ART.sun, { class: 's1-sun' });
    sun.addEventListener('error', function () { sun.remove(); bench.appendChild(h('div', { class: 's1-sunfb' })); });
    bench.appendChild(sun);
    var pots = h('div', { class: 's1-pots' });
    function pot(tag, paths, name) {
      var p = h('div', { class: 's1-pot', role: 'button', 'aria-label': name });
      var im = api.pic(paths, { class: 's1-img', alt: '' });
      p.appendChild(im); p._img = im;
      var hit = h('span', { class: 's1-hit' });   // plant-sized target for the rings/arrows (the pot box is much taller in portrait)
      p.appendChild(hit); p._hit = hit;
      p.appendChild(h('span', { class: 's1-tag', text: tag }));
      return p;
    }
    var potA = pot('أ', ART.A_dry, 'النبتة الأولى');
    var potB = pot('ب', ART.B_dry, 'النبتة الثانية');
    pots.appendChild(potA); pots.appendChild(potB);   // RTL: أ on the right, ب on the left
    bench.appendChild(pots);
    var props = h('div', { class: 's1-props' });
    var foil = h('div', { class: 's1-prop', role: 'button', 'aria-label': 'ورق الألومنيوم' }, [api.pic(ART.foil)]);
    var can = h('div', { class: 's1-prop', role: 'button', 'aria-label': 'مرشة الماء', hidden: '' }, [api.pic(ART.can)]);
    props.appendChild(foil); props.appendChild(can);
    bench.appendChild(props);
    root.appendChild(bench);
    var banner = h('div', { class: 's1-banner', hidden: '' });
    root.appendChild(banner);
    var reasons = h('div', { class: 's1-reasons', hidden: '' });
    root.appendChild(reasons);

    function swap(p, paths) {   // cross-fade a pot image
      var nb = api.pic(paths, { class: 's1-img is-b', alt: '' });
      p.insertBefore(nb, p._img.nextSibling);
      requestAnimationFrame(function () { requestAnimationFrame(function () { nb.classList.remove('is-b'); }); });
      var old = p._img; p._img = nb;
      api.timeout(function () { old.remove(); }, 850);
    }
    /* where the plant image really is: square, object-fit:contain, bottom-anchored.
       Returns bench-relative px: s (side), x0/y0 (image top-left), cx (pot centre), soil (soil top y). */
    function geo(p) {
      var br = bench.getBoundingClientRect(), r = p.getBoundingClientRect();
      var s = Math.min(r.width, r.height), x0 = r.left - br.left + (r.width - s) / 2, y0 = r.top - br.top + (r.height - s);
      return { s: s, x0: x0, y0: y0, cx: x0 + s / 2, soil: y0 + s * 0.57 };
    }
    function overOn(p, rel) {   // overlay box over a pot (fractions of the pot box)
      var br = bench.getBoundingClientRect(), r = p.getBoundingClientRect();
      var o = h('div', { class: 's1-over' });
      o.style.left = (r.left - br.left + r.width * rel[0]) + 'px'; o.style.top = (r.top - br.top + r.height * rel[1]) + 'px';
      o.style.width = (r.width * rel[2]) + 'px'; o.style.height = (r.height * rel[3]) + 'px';
      bench.appendChild(o);
      return o;
    }

    /* 1.1 / 1.2 wrap */
    var step = 'foil';
    api.timeout(function () { api.guide(foil, { shape: 'circle' }); }, 300);
    api.say('v01a');
    api.tap(foil, function () {
      if (step !== 'foil') return; step = 'busy';
      api.unguide();
      var o = overOn(potB, [0, 0, 1, 1]);
      var im = h('img', { alt: '' }); o.appendChild(im);
      api.seq(im, api.frames('plants/hand_wrap_##.png', 6), 420).then(function (ok) {
        if (!api.alive()) return;
        if (!ok) {   /* stand-in: the foil sheet flies onto the leaves */
          o.remove();
          var br = bench.getBoundingClientRect(), fr = foil.getBoundingClientRect();
          var f = h('div', { class: 's1-foil' }, [api.pic(ART.foil)]);
          f.style.left = (fr.left - br.left) + 'px'; f.style.top = (fr.top - br.top) + 'px'; f.style.width = fr.width + 'px'; f.style.height = fr.height + 'px';
          bench.appendChild(f);
          requestAnimationFrame(function () { requestAnimationFrame(function () {
            var g = geo(potB);   // land on the leaves (image y 0.38..0.62 s)
            f.style.left = (g.cx - g.s * 0.2) + 'px'; f.style.top = (g.y0 + g.s * 0.3) + 'px';
            f.style.width = (g.s * 0.4) + 'px'; f.style.height = (g.s * 0.4) + 'px'; f.style.opacity = '0';
          }); });
          api.timeout(function () { f.remove(); }, 1500);
          return api.wait(1100);
        }
        return true;
      }).then(function (ok) {
        if (!ok || !api.alive()) return;
        swap(potB, ART.B_foil_dry);
        Array.prototype.forEach.call(bench.querySelectorAll('.s1-over'), function (x) { api.timeout(function () { x.remove(); }, 700); });
        potB.appendChild(h('span', { class: 'chip white s1-chip', text: 'أوراقها مغطاة' }));
        foil.classList.add('is-gone');
        can.hidden = false;
        step = 'can';
        api.timeout(function () { api.guide(can, { shape: 'circle' }); }, 400);
        api.say('v01b');
      });
    });

    /* 1.3 water both pots the same way */
    function pour(p, wet) {
      var g = geo(p);
      var o = h('div', { class: 's1-over' });   // planned frames are drawn over the plant render's own square
      o.style.left = g.x0 + 'px'; o.style.top = g.y0 + 'px'; o.style.width = o.style.height = g.s + 'px';
      bench.appendChild(o);
      var im = h('img', { alt: '' }); o.appendChild(im);
      return api.seq(im, api.frames('plants/can_pour_##.png', 6), 200).then(function (ok) {
        if (!api.alive()) return false;
        if (!ok) {   /* stand-in: the drawn can, mirrored and tipped 68deg so the spout is its LOWEST point and
                        points down-left at the soil; drops fall from the spout tip onto the soil top */
          var W = g.s * 0.45;
          var tipX = g.cx + g.s * 0.08, tipY = g.soil - g.s * 0.15;
          /* FB.can spout tip (183,62)/200 -> after rotate(68deg) about the centre and scaleX(-1): (0.168, 0.814) of the box */
          o.style.left = (tipX - 0.168 * W) + 'px'; o.style.top = (tipY - 0.814 * W) + 'px';
          o.style.width = o.style.height = W + 'px';
          var ci = h('img', { src: P2.FB.can, alt: '' }); o.replaceChild(ci, im); im = ci;
          im.style.transform = 'scaleX(-1) rotate(68deg)';
          for (var i = 0; i < 18; i++) {
            var d = h('span', { class: 's1-drop' });
            var dx = (Math.random() - 0.5) * g.s * 0.06;
            d.style.left = (tipX - 3 + dx) + 'px';
            d.style.top = (tipY - 6) + 'px';
            d.style.setProperty('--fall', (g.soil - tipY + g.s * 0.015) + 'px');
            d.style.animationDelay = (i * 0.06) + 's';
            bench.appendChild(d);
            (function (x) { api.timeout(function () { x.remove(); }, 1900); })(d);
          }
          return api.wait(1300);
        }
        return true;
      }).then(function (ok) { o.remove(); if (ok) swap(p, wet); return ok; });
    }
    api.tap(can, function () {
      if (step !== 'can') return; step = 'busy';
      api.unguide();
      can.classList.add('is-gone');
      pour(potA, ART.A_wet).then(function (ok) { return ok && pour(potB, ART.B_foil_wet); }).then(function (ok) {
        if (!ok) return;
        bench.appendChild(h('div', { class: 's1-eq' }, [h('b', { text: '=' }), h('span', { text: 'الماء نفسه' })]));
        banner.textContent = 'الفرق الوحيد: أوراق النبتة الثانية مغطاة';
        banner.hidden = false;
        return api.say('v01c');
      }).then(function () { if (api.alive()) predict(); });
    });

    /* 1.4 predict */
    var choice = null;
    function predict() {
      banner.textContent = 'أي النبتتين تبقى أوراقها خضراء بعد أسبوع؟';
      step = 'pred';
      armPots();
      api.guide([potA._hit, potB._hit], { choice: true });
      api.say('v01');
    }
    /* the pots become tap targets only now, so the engine does not dim them during 1.1-1.3 */
    var armed = false;
    function armPots() {
      if (armed) return; armed = true;
      [potA, potB].forEach(function (p) {
        api.tap(p, function () {
          if (step !== 'pred') return; step = 'busy';
          api.unguide();
          choice = p === potA ? 'light' : 'dark';
          var other = p === potA ? potB : potA;
          p.classList.add('is-chosen');
          p.setAttribute('data-locked', '');        // stays bright in the reason step
          other.removeAttribute('data-tap');        // keeps only its own .is-other fade
          other.classList.add('is-other');
          p._hit.appendChild(h('span', { class: 'chip s1-mine', text: 'توقعي' }));
        api.sfx('ok');
        api.store.set('prediction', { plant: choice, reason: null });
          api.wait(700).then(function (ok) { if (ok) askReason(); });
        });
      });
    }

    /* 1.5 reason: each card pulses while v02 reads it */
    var cards = [];
    function askReason() {
      banner.hidden = true;
      /* the bench shrinks when the cards appear: drop the «أوراقها مغطاة» chip so it is not clipped under the card arrows
         (the foil on pot ب and its tag stay visible) */
      Array.prototype.forEach.call(bench.querySelectorAll('.s1-chip'), function (x) { x.remove(); });
      reasons.hidden = false;
      cards = REASONS.map(function (r, i) {
        var c = h('div', { class: 's1-reason', role: 'button', 'aria-label': r.t }, [api.pic(r.icon, { alt: '' }), h('span', { text: r.t })]);
        api.tap(c, function () { pickReason(i, c); });
        reasons.appendChild(c);
        return c;
      });
      step = 'reason';
      api.timeout(function () { api.guide(cards, { choice: true, pad: 4 }); }, 200);
      var full = api.voiceText('v02'), ms = api.voiceMs('v02') * api.speed;
      var from = 0;   // whole sentence, searched after the previous one (reasons 0 and 1 share their first words)
      REASONS.forEach(function (r, i) {
        var key = r.t.replace(/\.$/, '');
        var at = full.indexOf(key, from);
        if (at < 0) at = full.length * (0.35 + i * 0.22); else from = at + key.length;
        api.timeout(function () {
          if (step !== 'reason') return;
          cards.forEach(function (c) { c.classList.remove('is-read'); });
          cards[i].classList.add('is-read');
          api.timeout(function () { cards[i].classList.remove('is-read'); }, Math.max(500, ms * 0.22));
        }, ms * at / full.length);
      });
      api.say('v02');
    }
    function pickReason(i, c) {
      if (step !== 'reason') return; step = 'busy';
      api.unguide();
      c.classList.add('is-sel');
      cards.forEach(function (x) { x.classList.remove('is-read'); });
      api.sfx('ok');
      api.store.set('prediction', { plant: choice, reason: i });
      /* 1.6 the saved card flies into the notebook icon */
      var r = c.getBoundingClientRect();
      var potImg = (choice === 'light' ? potA : potB)._img.src;
      var saved = h('div', { class: 's1-saved' }, [h('img', { src: potImg, alt: '' }),
        h('div', {}, [h('div', { text: 'توقعك: ' + (choice === 'light' ? 'النبتة الأولى (أ)' : 'النبتة الثانية (ب)') }), h('div', { text: 'السبب: ' + REASONS[i].t })])]);
      document.body.appendChild(saved);
      var sw = saved.offsetWidth;
      saved.style.left = Math.max(8, Math.min(r.left, innerWidth - sw - 8)) + 'px';
      saved.style.top = Math.max(8, r.top - saved.offsetHeight - 8) + 'px';
      api.timeout(function () {
        var note = api.note(true);
        var nr = note ? note.getBoundingClientRect() : { left: 20, top: 20, width: 40, height: 40 };
        saved.style.left = nr.left + 'px'; saved.style.top = nr.top + 'px';
        saved.style.transform = 'scale(.15)'; saved.style.transformOrigin = '0 0'; saved.style.opacity = '.2';
      }, 900);
      api.timeout(function () { saved.remove(); }, 2100);
      api.say('v03').then(function () { return api.wait(700); }).then(function (ok) { if (ok) api.next(); });
    }
  }

  window.SCREENS[1] = { mount: mount, unmount: function () { Array.prototype.forEach.call(document.querySelectorAll('.s1-saved'), function (x) { x.remove(); }); } };
})();
