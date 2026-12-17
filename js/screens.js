/* screens.js — screen registry for «رحلة حبة اللقاح» + small helpers shared by the screens.
 * Each screen file js/s<n>.js sets:  window.SCREENS[n] = { mount(root, api), unmount() }
 * This file must load BEFORE js/s0.js … js/s6.js and AFTER js/engine.js.
 */
(function () {
  'use strict';
  window.SCREENS = window.SCREENS || [];

  /* Order and titles follow the step table on page 16 (p16_path2b_v3.html) and PLAN_v3 §4. */
  window.SCREEN_META = [
    { n: 0, station: 0, title: 'الترحيب',                 file: 's0.js' },
    { n: 1, station: 1, title: 'التوقع',                  file: 's1.js' },
    { n: 2, station: 2, title: 'حبوب اللقاح وناقلاتها',     file: 's2.js' },
    { n: 3, station: 3, title: 'داخل البذرة',              file: 's3.js' },
    { n: 4, station: 4, title: 'دورة حياة شجرة الرمان',     file: 's4.js' },
    { n: 5, station: 5, title: 'الملاحظة والتفسير',         file: 's5.js' },
    { n: 6, station: 0, title: 'النهاية',                  file: 's6.js' }
  ];

  /* ------------------------------------------------------------------ *
   * Shared helpers (window.P2). Drawn stand-ins are used ONLY while a
   * planned Blender render is not in the art folder yet (api.pic tries the
   * render first). They are simple and neutral, never labelled.
   * ------------------------------------------------------------------ */
  function uri(svg) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }
  var S = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">';

  var FB = {
    roots: uri(S + '<rect x="94" y="10" width="12" height="50" rx="5" fill="#6E8B3D"/><g stroke="#C8A97A" stroke-width="6" fill="none" stroke-linecap="round"><path d="M100 58c0 40-6 70-2 120"/><path d="M100 80c-20 20-46 30-60 60"/><path d="M100 90c22 16 44 34 56 70"/><path d="M98 120c-14 12-22 30-26 50"/><path d="M101 118c14 12 22 26 24 46"/></g><g stroke="#D8BE95" stroke-width="2.5" fill="none"><path d="M60 120l-16 6M140 130l18 4M80 150l-10 12M124 150l10 14"/></g></svg>'),
    leaf: uri(S + '<path d="M100 186C40 150 30 70 100 14c70 56 60 136 0 172z" fill="#4E9C3A"/><path d="M100 22v160" stroke="#2F6B22" stroke-width="5"/><g stroke="#3B7E2C" stroke-width="3" fill="none"><path d="M100 60l-30-18M100 60l30-18M100 95l-38-20M100 95l38-20M100 130l-36-18M100 130l36-18"/></g></svg>'),
    soil: uri(S + '<ellipse cx="100" cy="132" rx="84" ry="44" fill="#5A3B22"/><ellipse cx="100" cy="118" rx="70" ry="36" fill="#6E4A2B"/><g fill="#3F2814"><circle cx="70" cy="110" r="6"/><circle cx="118" cy="104" r="5"/><circle cx="96" cy="128" r="7"/><circle cx="140" cy="126" r="4"/><circle cx="58" cy="132" r="4"/></g></svg>'),
    trumpet: uri(S + '<path d="M150 40c-30 10-62 40-80 70l-12 30 28-8c34-16 58-46 74-74z" fill="#F2C230"/><path d="M58 140c-6 18-4 34 6 44 10-12 14-26 10-42z" fill="#E7B01F"/><path d="M150 40c4 8 2 18-6 22" stroke="#C98A1B" stroke-width="3" fill="none"/><path d="M128 60c-20 16-40 40-56 68" stroke="#D89B12" stroke-width="2" fill="none"/></svg>'),
    pondFloat: uri(S + '<ellipse cx="100" cy="120" rx="44" ry="12" fill="rgba(255,255,255,.45)"/><g fill="#F7F3E6" stroke="#D9D2B8" stroke-width="2"><ellipse cx="100" cy="96" rx="16" ry="26"/><ellipse cx="100" cy="96" rx="16" ry="26" transform="rotate(60 100 106)"/><ellipse cx="100" cy="96" rx="16" ry="26" transform="rotate(-60 100 106)"/></g><g fill="#F2C230"><circle cx="96" cy="104" r="5"/><circle cx="106" cy="100" r="4"/><circle cx="100" cy="112" r="4"/></g></svg>'),
    pondTarget: uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 400"><path d="M100 120c-20 40 30 70 0 110s30 70 0 110-10 40 0 60" stroke="#6F9A4A" stroke-width="6" fill="none"/><g fill="#F7F3E6" stroke="#D9D2B8" stroke-width="2"><ellipse cx="80" cy="104" rx="18" ry="12"/><ellipse cx="120" cy="104" rx="18" ry="12"/><ellipse cx="100" cy="96" rx="12" ry="18"/></g><circle cx="100" cy="104" r="7" fill="#E8DFA8"/></svg>'),
    lens: uri(S + '<circle cx="100" cy="100" r="92" fill="#F7EBC9"/><g fill="#E6B93A" stroke="#B9871C" stroke-width="2.5"><ellipse cx="70" cy="70" rx="17" ry="21"/><ellipse cx="118" cy="62" rx="17" ry="21" transform="rotate(30 118 62)"/><ellipse cx="146" cy="104" rx="17" ry="21" transform="rotate(-20 146 104)"/><ellipse cx="100" cy="110" rx="17" ry="21"/><ellipse cx="60" cy="124" rx="17" ry="21" transform="rotate(40 60 124)"/><ellipse cx="96" cy="152" rx="17" ry="21" transform="rotate(-50 96 152)"/><ellipse cx="136" cy="148" rx="17" ry="21" transform="rotate(15 136 148)"/></g><g stroke="#B9871C" stroke-width="2" fill="none"><path d="M70 52v36M118 44v36M146 86v36M100 92v36M60 106v36M96 134v36M136 130v36"/></g><circle cx="100" cy="100" r="92" fill="none" stroke="#B08A3A" stroke-width="12"/></svg>'),
    foil: uri(S + '<rect x="30" y="70" width="140" height="60" rx="30" fill="#C9CED3"/><rect x="30" y="70" width="140" height="22" rx="11" fill="#EEF1F4"/><ellipse cx="170" cy="100" rx="14" ry="30" fill="#B5BBC1"/><ellipse cx="170" cy="100" rx="6" ry="14" fill="#7E858C"/><path d="M40 128l-10 40h110l6-38" fill="#DDE2E6"/></svg>'),
    can: uri(S + '<path d="M50 80h80l-8 90H58z" fill="#3E8C4A"/><path d="M130 100l50-40 6 8-48 44z" fill="#2B6E3E"/><path d="M70 80c0-40 40-40 40 0" stroke="#2B6E3E" stroke-width="10" fill="none"/><ellipse cx="183" cy="62" rx="10" ry="6" fill="#205B45"/></svg>'),
    pod: uri(S + '<path d="M40 70c20-30 60-24 70 0 10-24 56-30 70 6 12 34-20 62-70 50C60 140 20 110 40 70z" fill="#C9A56E" stroke="#9C7A45" stroke-width="3"/><g stroke="#A88653" stroke-width="2" fill="none"><path d="M50 80l20 30M70 66l10 50M130 70l-6 50M150 76l-16 40M96 80h30"/></g></svg>'),
    palmClosed: uri(S + '<path d="M40 190c10-40 10-70 30-90 20-20 70-24 90-6 16 14 14 40-4 56-14 12-30 18-30 40z" fill="#C68E62"/><path d="M70 100c10-18 34-24 54-16M80 120c16-10 34-12 50-6M86 140c12-6 26-8 40-4" stroke="#9E6A43" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 196c6-30 10-56 20-72l40 72z" fill="#F4F4F0"/></svg>'),
    maize: '<svg class="p2-maize" viewBox="0 0 200 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M100 300C98 220 102 120 100 40" stroke="#6E9E3A" stroke-width="9" fill="none"/><g fill="#6FA83F"><path d="M100 250c-30-6-62-28-84-60 30 18 58 30 84 40z"/><path d="M100 210c34-8 64-34 84-70-28 22-56 38-84 50z"/><path d="M100 170c-30-6-58-30-76-64 26 20 50 34 76 44z"/><path d="M100 130c30-8 54-30 70-60-24 18-46 32-70 40z"/></g><path d="M104 180c10-6 16-24 12-44-10 6-16 24-12 44z" fill="#E2D27A"/><path d="M110 140c6-4 10-10 12-18" stroke="#C9A07A" stroke-width="2" fill="none"/><g stroke="#C7B25A" stroke-width="3" fill="none" stroke-linecap="round"><path d="M100 44V6M100 30l-18-20M100 30l18-20M100 38l-26-12M100 38l26-12"/></g></svg>'
  };

  function nextBtn(api, label) {
    return api.h('button', { class: 'btn leaf big p2-next', type: 'button' }, [
      api.h('span', { text: label || 'التالي' }),
      api.h('img', { src: api.art('ui/next_w.svg'), alt: '' })
    ]);
  }
  /* a pulse of fine pollen specks from (x, y) inside a positioned parent */
  function dust(api, parent, x, y, n, opts) {
    opts = opts || {};
    for (var i = 0; i < n; i++) {
      var d = document.createElement('span');
      d.className = 'p2-speck';
      var a = Math.random() * Math.PI * 2, r = (opts.spread || 30) * (0.3 + Math.random());
      d.style.left = x + 'px'; d.style.top = y + 'px';
      d.style.setProperty('--dx', Math.round(Math.cos(a) * r) + 'px');
      d.style.setProperty('--dy', Math.round(Math.abs(Math.sin(a)) * r + (opts.fall || 40)) + 'px');
      d.style.animationDelay = (Math.random() * 0.25).toFixed(2) + 's';
      parent.appendChild(d);
      (function (el) { api.timeout(function () { el.remove(); }, 1900); })(d);
    }
  }
  /* wait for a say() line but never stall (screen left -> false) */
  function both(api, ps) { return Promise.all(ps).then(function () { return api.alive(); }); }

  window.P2 = { uri: uri, FB: FB, nextBtn: nextBtn, dust: dust, both: both };
})();
