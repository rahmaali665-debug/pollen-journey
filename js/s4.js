/* s4.js — المحطة ٤ «دورة حياة شجرة الرمان» (PLAN_v3 §4 S4; book grade 2 p.21, p.13, p.19)
 * Part A «شاهد الدورة» (teaches, not scored): a stage window in the middle of the ring of five slots.
 *   Tap the seed -> it is planted (slot ١). Then tap each glowing arc arrow in turn: the window plays
 *   the change (sprout, grow, bloom, fruit) and the stage card lands in the next slot. Tap the fruit:
 *   it opens, seeds inside. Tap the gold arc ٥→١: a seed is planted and a new plant rises.
 * Part B «رتّب الدورة» (scored): the five cards are shuffled into the tray; drag each to the glowing
 *   slot, then «شغّل المحاكاة». Wrong slots stay red 1.8 s with a hint for the first wrong slot;
 *   from the 2nd failed check the slot replays its change; from the 3rd, faded ghosts show the answer.
 *   Order right: the pupil taps the gold arc ٥→١ himself (a seed is planted, a new plant) = p.15 row ٥.
 * Boundary: no bee, no pollen, no flower parts in this station.
 */
(function () {
  'use strict';

  var STAGES = [
    { name: 'بذرة', img: ['pom/pom_1_seed.png'], hint: 's4_f1' },
    { name: 'بادرة', img: ['pom/pom_2_sprout.png'], hint: 'v12' },
    { name: 'شجرة كبيرة', img: ['pom/pom_3_tree.png'], hint: 's4_f3' },
    { name: 'أزهار', img: ['pom/pom_4_flowers.png'], hint: 's4_f4' },
    { name: 'ثمار بداخلها البذور', img: ['pom/pom_5_fruit.png'], hint: 's4_f5' }
  ];
  /* Part-A steps: arc i leads from slot i to slot i+1 (arc 4 = gold, ٥ → ١) */
  var ARCS = [
    { seq: 'sprout', n: 12, code: 's4_a2', label: 'تنبت البذرة فتصير بادرة', to: 1 },
    { seq: 'grow', n: 12, code: 's4_a3', label: 'تنمو البادرة فتصير شجرة كبيرة مكتملة النمو', to: 2 },
    { seq: 'bloom', n: 12, code: 's4_a4', label: 'الشجرة الكبيرة تنتج أزهارًا', to: 3 },
    { seq: 'fruit', n: 12, code: 's4_a5', label: 'تتحول الأزهار إلى ثمار، وبداخلها البذور', to: 4 },
    { seq: 'sow', n: 12, code: 's4_a7', label: 'تنبت البذرة وتصير نباتًا جديدًا', to: 0 }
  ];
  var SEQ_EXT = ['.webp', '.png'];   // PLAN §5: WebP with alpha; .png accepted too

  var CSS = [
    '.sim-s4 .s4-wrap{position:absolute;inset:6px 14px 4px;display:flex;align-items:center;justify-content:center;gap:22px}',
    '.sim-s4 .s4-wrap.is-portrait{flex-direction:column-reverse;justify-content:flex-end;gap:14px}',
    '.sim-s4 .s4-side{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;flex:none}',
    '.sim-s4 .s4-tray{position:relative;display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:34px 22px;padding:18px 18px 30px;border-radius:30px;min-height:120px;',
    '  background:linear-gradient(180deg,rgba(255,255,255,.78),rgba(234,246,226,.82));border:3px solid #FFFFFF;box-shadow:0 5px 0 rgba(43,110,62,.35),0 16px 24px -14px rgba(10,40,25,.45)}',
    '.sim-s4 .s4-tray-title{position:absolute;top:-17px;right:50%;transform:translateX(50%);white-space:nowrap;padding:4px 18px;border-radius:18px;font-weight:700;font-size:var(--fs-small,18px);',
    '  color:#FFFFFF;background:linear-gradient(180deg,var(--green-400,#6DBA5A),var(--green-800,#205B45));box-shadow:0 3px 0 var(--green-900,#163F30)}',
    '.sim-s4 .s4-say{display:none;max-width:100%;font-size:var(--fs-big);font-weight:700;line-height:1.35;color:var(--green-800);text-align:center;padding:6px 6px 0}',
    '.sim-s4 .is-watch .s4-say{display:block}',
    '.sim-s4 .is-watch .s4-cell{display:none}',
    '.sim-s4 .s4-cell{position:relative;width:var(--t);height:var(--t);border-radius:50%;background:rgba(32,91,69,.08);box-shadow:inset 0 3px 8px rgba(10,40,25,.14)}',
    '.sim-s4 .s4-card{position:absolute;inset:0;border-radius:50%;cursor:grab;touch-action:none;transition:scale .15s,opacity .4s}',
    '.sim-s4 .s4-card.is-hid{opacity:0;pointer-events:none}',
    '.sim-s4 .s4-disc{position:absolute;inset:0;border-radius:50%;overflow:hidden;border:4px solid #FFFFFF;',
    '  background:radial-gradient(circle at 50% 30%,#FFFFFF 0%,#E4F3FF 55%,#B8DCF7 100%);box-shadow:0 5px 0 rgba(32,91,69,.35),0 12px 16px -8px rgba(10,40,25,.45)}',
    /* PLAN rule: the subject fills the disc (renders are framed in a circle r = .45 W) */
    '.sim-s4 .s4-disc img{position:absolute;left:-5%;top:-5%;width:110%;height:110%;object-fit:contain;pointer-events:none}',
    '.sim-s4 .s4-name{position:absolute;left:50%;bottom:-20px;transform:translateX(-50%);z-index:2;width:max-content;white-space:nowrap;padding:3px 12px 4px;',
    '  border-radius:16px;background:#FFFFFF;border:3px solid var(--green-500,#4E9C5B);color:var(--green-800,#205B45);font-weight:700;font-size:var(--s4-fs,18px);line-height:1.15;text-align:center;',
    '  box-shadow:0 3px 0 rgba(32,91,69,.35);pointer-events:none}',
    '.sim-s4 .s4-slot .s4-name{font-size:15px;bottom:-22px;padding:2px 10px 3px}',
    '.sim-s4 .s4-card.sim-dragging{z-index:60}',
    '.sim-s4 .s4-card[data-locked]{cursor:default}',
    '.sim-s4 .s4-ring{position:relative;flex:none;width:var(--d);height:var(--d)}',
    '.sim-s4 .s4-ring svg.s4-arcs{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}',
    '.sim-s4 .s4-arc{fill:none;stroke:#FFFFFF;stroke-width:13;stroke-linecap:round;opacity:.9}',
    '.sim-s4 .s4-arc-in{fill:none;stroke:var(--honey-600,#E9A21A);stroke-width:7;stroke-linecap:round;stroke-dasharray:2 16;animation:s4-flow 1.1s linear infinite}',
    '.sim-s4 .s4-arc-in.is-gold{stroke:#F5C518;stroke-width:9;filter:drop-shadow(0 0 6px rgba(245,197,24,.9))}',
    '.sim-s4 .s4-head{fill:var(--honey-600,#E9A21A);stroke:#FFFFFF;stroke-width:3;stroke-linejoin:round}',
    '@keyframes s4-flow{to{stroke-dashoffset:-18}}',
    '.sim-s4 .s4-slot{position:absolute;width:var(--s);height:var(--s);margin:calc(var(--s) / -2) 0 0 calc(var(--s) / -2);border-radius:50%;',
    '  border:5px dashed #6DBA5A;background:radial-gradient(circle at 50% 35%,rgba(255,255,255,.95),rgba(234,246,226,.8));',
    '  box-shadow:0 0 0 3px rgba(255,255,255,.8),0 0 12px 3px rgba(255,209,102,.5);transition:border-color .2s,background .2s,box-shadow .2s;z-index:4}',
    '.sim-s4 .s4-slot[data-filled]{border-style:solid;border-color:#FFFFFF;background:#FFFFFF;box-shadow:0 0 0 3px rgba(78,156,91,.55),0 10px 16px -8px rgba(10,40,25,.4)}',
    '.sim-s4 .s4-slot.sim-drop-hover{border-style:solid;border-color:var(--ok,#3E9B4F);scale:1.07}',
    '.sim-s4 .s4-slot .s4-card,.sim-s4 .s4-slot .s4-shown{inset:4px;cursor:default}',
    '.sim-s4 .s4-shown{position:absolute;inset:4px;border-radius:50%;transition:transform .8s cubic-bezier(.5,0,.3,1),opacity .4s;z-index:4;animation:s4-pop .5s cubic-bezier(.3,1.6,.5,1)}',
    '.sim-s4 .s4-ghost{position:absolute;inset:6px;border-radius:50%;opacity:.35;pointer-events:none;filter:grayscale(.3)}',
    '.sim-s4 .s4-num{position:absolute;top:-14px;right:-8px;z-index:5;width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;',
    '  font-size:26px;font-weight:700;color:#FFFFFF;border:3px solid #FFFFFF;background:linear-gradient(180deg,var(--honey-500,#F2A93B),var(--honey-700,#C9821E));',
    '  box-shadow:0 3px 0 var(--honey-900,#5A3A05);pointer-events:none}',
    '.sim-s4 .s4-slot.sim-ok .s4-num{background:linear-gradient(180deg,var(--green-400,#6DBA5A),var(--green-800,#205B45));box-shadow:0 3px 0 var(--green-900,#163F30)}',
    '.sim-s4 .s4-slot.sim-ok,.sim-s4 .s4-slot.sim-no{border-radius:50%}',
    /* wrong stays red 1.8 s on this screen (engine default 0.9 s) */
    '.sim-s4 .s4-slot.s4-red{outline:6px solid var(--no,#D9534F);outline-offset:3px;box-shadow:0 0 0 9px rgba(255,255,255,.9),0 0 26px 10px var(--no-glow)}',
    '.sim-s4 .s4-slot.s4-lit{scale:1.1;box-shadow:0 0 0 4px #FFFFFF,0 0 34px 14px rgba(255,209,102,.95)!important;transition:scale .3s,box-shadow .3s}',
    /* stage window */
    '.sim-s4 .s4-win{position:absolute;left:50%;top:var(--hy);width:var(--h);height:var(--h);margin:calc(var(--h) / -2) 0 0 calc(var(--h) / -2);border-radius:50%;overflow:hidden;',
    '  border:5px solid #FFFFFF;box-shadow:0 0 0 3px #F2C45A,0 12px 18px -10px rgba(90,58,5,.45);',
    '  background:linear-gradient(180deg,#BFE3FA 0%,#E7F5FF 58%,#8B5A3C 58.5%,#6E4128 100%);z-index:3}',
    '.sim-s4 .s4-win img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:opacity .6s,transform .9s}',
    '.sim-s4 .s4-win img.is-b{opacity:0}',
    '.sim-s4 .s4-win.is-tap{cursor:pointer}',
    /* window chips sit just under the window, never over the picture */
    '.sim-s4 .s4-wchip{position:absolute;left:50%;top:calc(var(--hy) + var(--h) / 2 - 6px);transform:translateX(-50%);white-space:nowrap;padding:2px 12px 3px;font-size:16px;z-index:6;pointer-events:none;animation:s4-pop .4s both}',
    '.sim-s4 .s4-hubtxt{position:absolute;left:50%;top:var(--hy);transform:translate(-50%,-50%);z-index:4;width:calc(var(--h) * .9);text-align:center;pointer-events:none;',
    '  font-size:var(--fs-body);font-weight:700;color:#fff;background:rgba(32,91,69,.86);border-radius:18px;padding:6px 10px;animation:s4-pop .5s both}',
    /* arc tap buttons (the arc itself is thin: a 60 px button on its middle is the target) */
    '.sim-s4 .s4-arcbtn{position:absolute;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;border:3px solid #fff;z-index:5;cursor:pointer;display:none;',
    '  background:radial-gradient(circle at 50% 35%,#FFF3C4,#E9A21A);box-shadow:0 4px 0 #C9821E,0 0 18px 6px rgba(255,209,102,.8);align-items:center;justify-content:center}',
    '.sim-s4 .s4-arcbtn.on{display:flex;animation:s4-pop .4s cubic-bezier(.3,1.6,.5,1)}',
    '.sim-s4 .s4-arcbtn.gold{background:radial-gradient(circle at 50% 35%,#FFF8D0,#F5C518);box-shadow:0 4px 0 #B8901A,0 0 26px 10px rgba(245,197,24,.95)}',
    '.sim-s4 .s4-arcbtn svg{width:34px;height:34px}',
    /* run button */
    '.sim-s4 .s4-run{position:absolute;left:50%;top:50%;translate:-50% -50%;z-index:4;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:72px;white-space:nowrap}',
    '.sim-s4 .s4-run svg{width:30px;height:30px;flex:none}',
    '.sim-s4 .s4-run.is-hidden{display:none}',
    '.sim-s4 .s4-run.is-ready{background:linear-gradient(180deg,var(--green-400,#6DBA5A) 0%,var(--green-600,#3E8C4A) 55%,var(--green-700,#2B6E3E) 100%);color:#FFFFFF;',
    '  text-shadow:0 1px 0 rgba(0,0,0,.25);box-shadow:0 5px 0 #1C4D33,0 12px 16px -8px rgba(0,0,0,.35)}',
    '.sim-s4 .s4-next{position:relative;left:auto;bottom:auto;transform:none}',
    '.sim-s4 .s4-win.is-open img{animation:s4-open .9s cubic-bezier(.3,1.5,.5,1)}',
    '@keyframes s4-open{0%{scale:.82;rotate:-6deg}60%{scale:1.08;rotate:3deg}100%{scale:1;rotate:0deg}}',
    '.sim-s4 .s4-pop{animation:s4-pop .45s cubic-bezier(.3,1.6,.5,1)}',
    '@keyframes s4-pop{0%{scale:.7}100%{scale:1}}'
  ].join('\n');

  var PLAY_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="rgba(255,255,255,.3)"/><path d="M12 9l12 7-12 7z" fill="#FFFFFF"/></svg>';
  var ARROW_SVG = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 20h20" stroke="#5A3A05" stroke-width="6" stroke-linecap="round"/><path d="M22 10l12 10-12 10" fill="none" stroke="#5A3A05" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function shuffledOrder() {
    var a, i, j, t, tries = 0;
    do {
      a = [0, 1, 2, 3, 4];
      for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
      tries++;
    } while (tries < 200 && (a.join() === '0,1,2,3,4' || a.join() === '4,3,2,1,0' || a.some(function (k, n) { return k === n; })));
    return a;
  }

  window.SCREENS = window.SCREENS || [];
  window.SCREENS[4] = {
    mount: function (root, api) {
      var h = api.h;
      root.appendChild(h('style', { text: CSS }));

      var wrap = h('div', { class: 's4-wrap is-watch' });
      var side = h('div', { class: 's4-side' });
      var tray = h('div', { class: 's4-tray', role: 'group', 'aria-label': 'بطاقات مراحل حياة شجرة الرمان' });
      var trayTitle = h('div', { class: 's4-tray-title', text: 'شاهد الدورة' });
      tray.appendChild(trayTitle);
      var sayBox = h('div', { class: 's4-say' });
      tray.appendChild(sayBox);
      var run = h('button', { class: 'sim-btn s4-run is-hidden', type: 'button', html: PLAY_SVG + '<span>شغّل المحاكاة</span>' });
      side.appendChild(tray);
      tray.appendChild(run);

      var ring = h('div', { class: 's4-ring', role: 'group', 'aria-label': 'دورة حياة شجرة الرمان' });
      var svgNS = 'http://www.w3.org/2000/svg';
      var arcs = document.createElementNS(svgNS, 'svg');
      arcs.setAttribute('class', 's4-arcs'); arcs.setAttribute('aria-hidden', 'true');
      ring.appendChild(arcs);
      var win = h('div', { class: 's4-win', role: 'button', 'aria-label': 'نافذة المرحلة' });
      var wa = api.pic(['pom/pom_palm_open.png', 'pom/pom_1_seed.png'], { alt: '' });
      var wb = h('img', { class: 'is-b', alt: '', draggable: 'false' });
      win.appendChild(wa); win.appendChild(wb);
      ring.appendChild(win);

      var slots = STAGES.map(function (s, i) {
        var slot = h('div', { class: 's4-slot', 'data-k': String(i), 'aria-label': 'الخانة ' + api.num(i + 1) });
        slot.appendChild(h('span', { class: 's4-num', text: api.num(i + 1) }));
        ring.appendChild(slot);
        return slot;
      });
      var arcBtns = ARCS.map(function (a, i) {
        var b = h('div', { class: 's4-arcbtn' + (i === 4 ? ' gold' : ''), role: 'button', 'aria-label': i === 4 ? 'السهم الذهبي' : 'السهم المضيء', html: ARROW_SVG });
        ring.appendChild(b);
        return b;
      });

      var order = shuffledOrder();
      var cells = [], cards = [];
      order.forEach(function (k) {
        var cell = h('div', { class: 's4-cell' });
        var card = h('div', { class: 's4-card is-hid', 'data-k': String(k), 'aria-label': STAGES[k].name }, [
          h('div', { class: 's4-disc' }, [api.pic(STAGES[k].img, { alt: STAGES[k].name })]),
          h('span', { class: 's4-name', text: STAGES[k].name })
        ]);
        card._cell = cell;
        cell.appendChild(card);
        tray.appendChild(cell);
        cells.push(cell); cards.push(card);
      });
      wrap.appendChild(side); wrap.appendChild(ring);
      root.appendChild(wrap);

      /* ---------- layout ---------- */
      var geo = null;
      function layout() {
        if (!api.alive()) return;
        var portrait = window.innerHeight > window.innerWidth;
        wrap.classList.toggle('is-portrait', portrait);
        var w = wrap.clientWidth, hgt = wrap.clientHeight;
        if (!w || !hgt) return;
        var T, D, trayCols, colGap;
        if (!portrait) {
          colGap = 22;
          D = Math.min(hgt - 24, w * 0.56);
          var trayAvail = w - D - 22;
          T = Math.min((trayAvail - 42 - 2 * colGap) / 3, (hgt - 54 - 34) / 2, 150);
          trayCols = 3;
          ring.style.alignSelf = 'center';
        } else {
          colGap = 14;
          T = Math.max(80, Math.floor(Math.min((w - 42 - 4 * colGap) / 5, 140)));
          trayCols = 5;
          tray.style.width = (trayCols * T + (trayCols - 1) * colGap + 42) + 'px';   // before measuring its height
          /* Part A: the tray only holds the sentence, so the ring may use its real height */
          var trayH = wrap.classList.contains('is-watch') && tray.offsetHeight ? tray.offsetHeight : (T + 54);
          D = Math.min(w - 10, hgt - trayH - 14 - 22 - 20);
          ring.style.alignSelf = '';
        }
        ring.style.marginTop = portrait ? '20px' : '';
        T = Math.max(80, Math.floor(T));
        D = Math.max(260, Math.floor(D));
        tray.style.columnGap = colGap + 'px';
        tray.style.width = (trayCols * T + (trayCols - 1) * colGap + 42) + 'px';
        var S = Math.min(Math.floor(D * 0.22), 150);
        /* the arc buttons sit just outside the slot ring (off the cards), still inside the ring box */
        var R = D / 2 - S / 2 - 42;
        /* centre the content in the box: the bottom arc button reaches further than the top slot */
        var cy = D / 2 - 13;
        wrap.style.setProperty('--t', T + 'px');
        wrap.style.setProperty('--d', D + 'px');
        wrap.style.setProperty('--s', S + 'px');
        wrap.style.setProperty('--s4-fs', (T < 125 ? 15 : 17) + 'px');
        /* room for the slot names (22 px below each slot) and the number badges */
        var hubD = Math.max(120, Math.min(2 * (R - S / 2) - 64, 280));
        wrap.style.setProperty('--h', hubD + 'px');
        wrap.style.setProperty('--hy', cy + 'px');
        var pos = slots.map(function (slot, i) {
          var a = (-90 + i * 72) * Math.PI / 180;
          slot.style.left = (D / 2 + R * Math.cos(a)) + 'px';
          slot.style.top = (cy + R * Math.sin(a)) + 'px';
          /* number badge on the outer side (right slots: top-right; left slots: left), never toward the window,
           * never on the name below, never under the green check badge (top-left) */
          var nb = (Math.cos(a) > -0.01 ? -45 : 180) * Math.PI / 180, num = slot.querySelector('.s4-num');
          num.style.right = 'auto';
          num.style.left = (S / 2 + S * 0.46 * Math.cos(nb) - 23) + 'px';
          num.style.top = (S / 2 + S * 0.46 * Math.sin(nb) - 23) + 'px';
          return a;
        });
        arcBtns.forEach(function (b, i) {
          var a = pos[i] + 36 * Math.PI / 180, rb = R + S / 2 + 10;
          b.style.left = (D / 2 + rb * Math.cos(a)) + 'px';
          b.style.top = (cy + rb * Math.sin(a)) + 'px';
          b.firstChild.style.transform = 'rotate(' + (a * 180 / Math.PI + 90) + 'deg)';
        });
        geo = { D: D, R: R, S: S, cy: cy, angles: pos };
        drawArcs();
      }
      var goldOn = false;
      function drawArcs() {
        var D = geo.D, R = geo.R, cy = geo.cy;
        arcs.setAttribute('viewBox', '0 0 ' + D + ' ' + D);
        var gap = (geo.S / 2 + 9) / R, html = '';
        for (var i = 0; i < 5; i++) {
          var a0 = geo.angles[i] + gap, a1 = geo.angles[i] + 72 * Math.PI / 180 - gap - 0.06;
          if (a1 <= a0) continue;
          var x0 = D / 2 + R * Math.cos(a0), y0 = cy + R * Math.sin(a0);
          var x1 = D / 2 + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
          var d = 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + R.toFixed(1) + ' ' + R.toFixed(1) + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1);
          var tx = -Math.sin(a1), ty = Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1), L = 22, Wd = 13;
          var head = 'M' + (x1 + tx * L).toFixed(1) + ' ' + (y1 + ty * L).toFixed(1) + ' L' + (x1 + nx * Wd).toFixed(1) + ' ' + (y1 + ny * Wd).toFixed(1) + ' L' + (x1 - nx * Wd).toFixed(1) + ' ' + (y1 - ny * Wd).toFixed(1) + ' Z';
          html += '<path class="s4-arc" d="' + d + '"/><path class="s4-arc-in' + (i === 4 && goldOn ? ' is-gold' : '') + '" d="' + d + '"/><path class="s4-head" d="' + head + '"/>';
        }
        arcs.innerHTML = html;
      }
      layout();
      api.on(window, 'resize', layout);
      api.on(window, 'orientationchange', function () { api.timeout(layout, 250); });
      api.timeout(layout, 60);
      api.timeout(layout, 400);

      /* ---------- window helpers ---------- */
      function showInWin(paths) {   // cross-fade to a still
        return new Promise(function (res) {
          var im = api.pic(paths, { class: 'is-b', alt: '' });
          win.appendChild(im);
          requestAnimationFrame(function () { requestAnimationFrame(function () { im.classList.remove('is-b'); }); });
          api.timeout(function () {
            Array.prototype.forEach.call(win.querySelectorAll('img'), function (x) { if (x !== im) x.remove(); });
            wa = im; res(true);
          }, 650);
        });
      }
      /* a frame sequence plays inside the window (frames are checked first, so the picture is
       * never blank); when the frames are missing the fallback (a cross-fade) runs instead */
      function playSeq(name, n, fallback) {
        function tryExt(k) {
          if (k >= SEQ_EXT.length) return Promise.resolve(null);
          var fr = api.frames('pom/pom_seq_' + name + '_##' + SEQ_EXT[k], n);
          return api.preload(fr[0]).then(function (ok0) {
            if (!ok0) return tryExt(k + 1);
            return Promise.all(fr.map(function (p) { return api.preload(p); })).then(function (oks) {
              return oks.every(Boolean) ? fr : tryExt(k + 1);
            });
          });
        }
        return tryExt(0).then(function (fr) {
          if (!api.alive()) return false;
          if (!fr) return fallback();
          var im = h('img', { alt: '', draggable: 'false' });
          Array.prototype.forEach.call(win.querySelectorAll('img'), function (x) { x.remove(); });
          win.appendChild(im); wa = im;
          return api.seq(im, fr, 110);
        });
      }
      /* a short label under the window (never over the picture) */
      function chip(text, ms) {
        clearChips();
        var c = h('span', { class: 'chip green s4-wchip', text: text });
        ring.appendChild(c);
        if (ms) api.timeout(function () { c.remove(); }, ms);
        return c;
      }
      function clearChips() {
        Array.prototype.forEach.call(ring.querySelectorAll('.s4-wchip'), function (c) { c.remove(); });
      }
      function placeShown(i) {
        var d = h('div', { class: 's4-shown' }, [
          h('div', { class: 's4-disc' }, [api.pic(STAGES[i].img, { alt: STAGES[i].name })]),
          h('span', { class: 's4-name', text: STAGES[i].name })
        ]);
        slots[i].appendChild(d);
        slots[i].classList.add('s4-lit');
        api.timeout(function () { slots[i].classList.remove('s4-lit'); }, 900);
      }

      /* ======================= arc buttons (one tap handler each, used by Part A and Part B) ======================= */
      var onArc = null;
      arcBtns.forEach(function (b, i) {
        api.tap(b, function () {
          if (!b.classList.contains('on') || !onArc) return;
          onArc(i, b);
        });
      });
      function guideWin() { api.guide(win, { shape: 'circle', pad: 4, arrow: 'up' }); }
      function guideArc(i) {
        arcBtns.forEach(function (b, k) { b.classList.toggle('on', k === i); });
        if (i === 4) { goldOn = true; drawArcs(); }
        /* the button sits outside the slot ring: the arrow comes from outside too */
        var a = geo ? geo.angles[i] + 36 * Math.PI / 180 : 0;
        /* bottom button (sin ~ 1): its arrow comes down through the wide gap between slots 3 and 4,
         * so it stays on the screen; side buttons below the middle: arrow from below; top buttons: from above */
        var sn = Math.sin(a);
        api.guide(arcBtns[i], { shape: 'circle', pad: 4, keep: [win], arrow: sn > 0.9 ? 'down' : (sn > 0.3 ? 'up' : 'down') });
      }
      /* one bare pale seed on a strip of moist soil (never the heap of red arils) */
      var SEED_SOIL = ['pom/pom_seed_soil.png', 'pom/pom_seq_sprout_00.webp', 'pom/pom_seq_sprout_00.png', STAGES[0].img];
      /* fallback for the gold arc: the seed goes into the soil, then the new seedling */
      function sowStill() {
        return showInWin(SEED_SOIL).then(function () { return api.wait(500); })
          .then(function () { return showInWin(['pom/pom_seed_planted.png'].concat(STAGES[1].img)); })
          .then(function () { return api.wait(400); })
          .then(function () { return showInWin(STAGES[1].img); });
      }
      /* the closed fruit: a whole pomegranate (no seeds seen yet) */
      var WHOLE = ['pom/pom_5_whole.png', 'pom/pom_seq_split_00.webp', 'pom/pom_seq_split_00.png', STAGES[4].img];
      /* the fruit opens: whole -> cut, seeds inside */
      function openFruit() {
        return playSeq('split', 8, function () {
          return showInWin(STAGES[4].img).then(function () {
            win.classList.add('is-open');
            api.timeout(function () { win.classList.remove('is-open'); }, 1000);
            return api.wait(900);
          });
        });
      }

      /* ======================= Part A ======================= */
      var stepIdx = -1;
      function setSay(t) { sayBox.textContent = t || ''; }
      function partA() {
        win.classList.add('is-tap');
        api.timeout(function () { guideWin(); }, 200);
        api.say('s4_a0');
        setSay('تبدأ دورة حياة شجرة الرمان ببذرة.');
        var phase = 'seed';
        api.tap(win, function () {
          if (phase === 'seed') {
            phase = 'busy'; api.unguide(); win.classList.remove('is-tap');
            /* the seed sinks into moist soil */
            wa.style.transform = 'translateY(30%) scale(.45)';
            wa.style.opacity = '.0';
            api.timeout(function () {
              /* one bare seed lying on moist soil (= first frame of the sprout sequence) */
              showInWin(SEED_SOIL).then(function () {
                placeShown(0);
                setSay('هذه بذرة الرمان.');
                stepIdx = 0;
                api.say('s4_a1');
                guideArc(0);
              });
            }, 800);
          } else if (phase === 'fruit') {
            phase = 'busy'; api.unguide(); win.classList.remove('is-tap');
            openFruit().then(function () {
              if (!api.alive()) return;
              /* only now, after the fruit is opened, the card «ثمار بداخلها البذور» lands in slot ٥ */
              placeShown(4);
              setSay('تتكون البذور داخل الثمار.');
              api.say('s4_a6');
              stepIdx = 4;
              guideArc(4);
            });
          }
        });
        onArc = function (i, b) {
          if (i !== stepIdx) return;
          b.classList.remove('on'); api.unguide();
          stepIdx = -1;
          var A = ARCS[i];
          setSay(A.label + '.');
          clearChips();
          var said = api.say(A.code);
          var anim;
          if (i === 1) {
            /* frames 00-05: seedling -> small plant; hold on «نبات صغير»; frames 06-11: -> big tree */
            var grewSeq = true;
            anim = playSeq('grow', 6, function () {
              grewSeq = false;
              return showInWin(['pom/pom_small.png', 'pom/pom_2_sprout.png']).then(function () { chip('نبات صغير', 1500); return api.wait(1600); })
                .then(function () { return showInWin(STAGES[2].img); });
            }).then(function () {
              if (!grewSeq || !api.alive()) return true;
              chip('نبات صغير', 1500);
              return api.wait(1600).then(function () {
                if (!api.alive()) return false;
                var ext = /\.png(\?|$)/i.test(wa.src || '') ? '.png' : '.webp';
                return api.seq(wa, api.frames('pom/pom_seq_grow_##' + ext, 12).slice(6), 110)
                  .then(function (ok) { return ok || showInWin(STAGES[2].img); });
              });
            });
          } else if (i === 3) {
            /* flowers -> a whole red pomegranate on the branch (crown = calyx), closed: the seeds are found by opening it */
            anim = playSeq('fruit', 12, function () { return showInWin(['pom/pom_fruit_branch.png'].concat(WHOLE)); });
          } else if (i === 4) {
            anim = playSeq('sow', 12, sowStill);
          } else {
            anim = playSeq(A.seq, A.n, function () { return showInWin(STAGES[A.to].img); });
          }
          anim.then(function () {
            if (!api.alive()) return;
            if (i === 1) chip('مكتملة النمو', 2500);
            if (i < 3) { placeShown(A.to); }
            return said;
          }).then(function () {
            if (!api.alive()) return;
            if (i < 3) { stepIdx = i + 1; guideArc(i + 1); }
            if (i === 3) { phase = 'fruit'; win.classList.add('is-tap'); guideWin(); }
            if (i === 4) closeA();
          });
        };
      }
      /* the prompt line after a sequence is the end of the same voice line, so no extra say is needed */
      function closeA() {
        var hub = h('div', { class: 's4-hubtxt', text: 'نبات جديد، وتبدأ الدورة من جديد' });
        ring.appendChild(hub);
        var lit = Promise.resolve(true);
        slots.forEach(function (s) {
          lit = lit.then(function (ok) {
            if (!ok) return false;
            slots.forEach(function (x) { x.classList.remove('s4-lit'); }); s.classList.add('s4-lit');
            return api.wait(450);
          });
        });
        lit.then(function (ok) {
          slots.forEach(function (x) { x.classList.remove('s4-lit'); });
          return ok && api.wait(1600);
        }).then(function (ok) {
          if (!ok) return;
          hub.remove();
          goldOn = false; drawArcs();
          toTray();
        });
      }
      /* the shown cards lift out of the slots and drop into the tray (shuffled) */
      function toTray() {
        wrap.classList.remove('is-watch');
        trayTitle.textContent = 'رتّب الدورة';
        setSay('');
        clearChips();
        layout();
        api.timeout(function () {
          slots.forEach(function (slot, i) {
            var shown = slot.querySelector('.s4-shown');
            var card = cards.filter(function (c) { return +c.getAttribute('data-k') === i; })[0];
            if (!shown || !card) return;
            var a = shown.getBoundingClientRect(), b = card._cell.getBoundingClientRect();
            shown.style.transform = 'translate(' + (b.left - a.left + (b.width - a.width) / 2) + 'px,' + (b.top - a.top + (b.height - a.height) / 2) + 'px) scale(' + (b.width / a.width).toFixed(3) + ')';
          });
          api.timeout(function () {
            Array.prototype.forEach.call(ring.querySelectorAll('.s4-shown'), function (s) { s.remove(); });
            cards.forEach(function (c) { c.classList.remove('is-hid'); });
            win.style.display = 'none';
            partB();
          }, 850);
        }, 80);
      }

      /* ======================= Part B ======================= */
      var fails = 0, checking = false, done = false;
      function cardIn(slot) { return slot.querySelector('.s4-card'); }
      function emptySlots() { return slots.filter(function (s) { return !cardIn(s); }); }
      function guideStep() {
        if (!api.alive() || checking || done) return;
        var empty = emptySlots();
        if (empty.length) {
          run.classList.add('is-hidden'); run.classList.remove('is-ready');
          /* one ring: the glowing slot. The cards in the tray stay active (kept) without a ring,
           * so no card is pointed at as if it were the answer */
          api.guide(empty[0], { shape: 'circle', keep: [tray].concat(empty.slice(1)) });
        } else {
          run.classList.remove('is-hidden'); run.classList.add('is-ready', 's4-pop');
          api.timeout(function () { run.classList.remove('s4-pop'); }, 500);
          api.guide(run);
        }
      }
      function partB() {
        slots.forEach(function (s) { s.setAttribute('data-drop', ''); });
        cards.forEach(function (card) {
          card._ctl = api.drag(card, {
            targets: slots, place: 'append', feedback: false,
            onDrop: function (slot) {
              if (checking || done) return false;
              if (cardIn(slot) || slot.hasAttribute('data-filled')) return false;
              var g = slot.querySelector('.s4-ghost'); if (g) g.remove();
              api.timeout(function () { slot.classList.add('s4-pop'); api.timeout(function () { slot.classList.remove('s4-pop'); }, 500); guideStep(); }, 40);
              return true;
            }
          });
        });
        api.tap(run, function () { if (!checking && !done && !emptySlots().length) check(); });
        guideStep();
        api.say('v11');
      }
      function check() {
        checking = true;
        api.unguide();
        run.classList.add('is-hidden'); run.classList.remove('is-ready');
        var wrong = [];
        var chain = Promise.resolve(true);
        slots.forEach(function (slot, i) {
          chain = chain.then(function (alive) {
            if (!alive) return false;
            var card = cardIn(slot);
            if (slot.hasAttribute('data-ok')) return api.wait(60);
            if (card && +card.getAttribute('data-k') === i) {
              slot.setAttribute('data-ok', ''); card._ctl.lock();
              api.ok(slot, { keep: true });
            } else {
              wrong.push(slot);
              api.no(slot, { badge: true });
              slot.classList.add('s4-red');
            }
            return api.wait(420);
          });
        });
        chain.then(function (alive) {
          if (!alive || !api.alive()) return;
          if (!wrong.length) { success(); return; }
          fails++;
          var tries = fails;
          var firstWrong = +wrong[0].getAttribute('data-k');
          var hint = api.say(STAGES[firstWrong].hint);
          api.wait(1800).then(function (ok) {
            if (!ok) return;
            wrong.forEach(function (slot) {
              slot.classList.remove('s4-red', 'sim-no');
              var card = cardIn(slot);
              if (!card) return;
              card._ctl.reset();
              card._cell.appendChild(card);
              slot.removeAttribute('data-filled');
              card.classList.add('s4-pop');
              api.timeout(function () { card.classList.remove('s4-pop'); }, 500);
            });
            if (fails >= 2) replayIn(wrong[0], firstWrong);
            if (fails >= 3) ghosts();
            checking = false;
            guideStep();
            /* after the hint, say again what to do (one chain, so the lines never cut each other) */
            hint.then(function (heard) {
              if (!heard || done || checking || tries !== fails) return;
              api.say(fails >= 3 ? 's4_ghost' : 'v11');
            });
          });
        });
      }
      /* the right change replayed inside the first wrong slot: the stage before it in the cycle
       * turns into it (slot ١: fruit with seeds -> seed, as the gold arc ٥ -> ١) */
      function replayIn(slot, k) {
        var d = h('div', { class: 's4-ghost', style: { opacity: '.9', zIndex: 3 } });
        var im = api.pic(STAGES[(k + 4) % 5].img, { alt: '' });
        im.style.cssText = 'width:100%;height:100%;object-fit:contain;border-radius:50%';
        d.appendChild(im); slot.appendChild(d);
        api.timeout(function () { im.setSrc(STAGES[k].img); }, 900);
        api.timeout(function () { d.remove(); }, 2100);
      }
      function ghosts() {
        slots.forEach(function (slot, i) {
          if (cardIn(slot) || slot.querySelector('.s4-ghost')) return;
          var g = h('div', { class: 's4-ghost' }, [api.pic(STAGES[i].img, { alt: '', style: 'width:100%;height:100%;object-fit:contain;border-radius:50%' })]);
          slot.appendChild(g);
        });
      }
      /* order right: the pupil closes the cycle himself with the gold arc ٥ -> ١ (a new plant) */
      function success() {
        done = true; checking = false;
        api.unguide();
        api.store.set('st4', { first: fails === 0 });
        api.complete();
        cells.forEach(function (c) { c.style.display = 'none'; });
        trayTitle.textContent = 'أكمل الدورة';
        setSay('تتكون البذور داخل الثمار.');
        sayBox.style.display = 'block';
        api.say('s4_a6');
        api.timeout(function () { guideArc(4); }, 300);
        onArc = function (i, b) {
          if (i !== 4) return;
          onArc = null;
          b.classList.remove('on'); api.unguide();
          setSay(ARCS[4].label + '.');
          var said = api.say('s4_a7');
          /* the window comes back in the middle: a seed is planted and a new plant rises */
          win.style.display = '';
          Array.prototype.forEach.call(win.querySelectorAll('img'), function (x) { x.remove(); });
          wa = api.pic(STAGES[4].img, { alt: '' });
          win.appendChild(wa);
          playSeq('sow', 12, sowStill).then(function () {
            if (!api.alive()) return false;
            api.ok(slots[0], { keep: true, badge: false });
            return said;
          }).then(function (ok) {
            if (ok === false || !api.alive()) return;
            finish();
          });
        };
      }
      function finish() {
        var spoken = api.say('s4end');
        var lit = Promise.resolve(true);
        slots.forEach(function (slot) {
          lit = lit.then(function (alive) {
            if (!alive) return false;
            slots.forEach(function (s) { s.classList.remove('s4-lit'); });
            slot.classList.add('s4-lit');
            return api.wait(900);
          });
        });
        lit.then(function (alive) {
          if (!alive) return;
          slots.forEach(function (s) { s.classList.remove('s4-lit'); });
          return spoken;
        }).then(function () {
          if (!api.alive()) return;
          var btn = P2.nextBtn(api);
          btn.classList.add('s4-next');
          setSay('');
          sayBox.style.display = 'none';
          trayTitle.style.visibility = 'hidden';
          tray.appendChild(btn);
          api.tap(btn, function () { api.unguide(); api.next(); });
          api.guide(btn);
        });
      }

      /* test harness: SIM_CONFIG.s4part = 'b' starts with Part B */
      if ((window.SIM_CONFIG || {}).s4part === 'b') {
        STAGES.forEach(function (s, i) { placeShown(i); });
        api.timeout(toTray, 300);
      } else partA();
    },
    unmount: function () {}
  };
})();
