/* engine.js — app shell for the simulation «رحلة حبة اللقاح» (grade 3, path 2).
 * Owned by the ENGINE agent. No external libraries; works offline from the folder (file://).
 * Full API reference: ../ENGINE_API.md
 *
 * Screens use ONLY the api object passed to mount(root, api):
 *   say, guide, unguide, ok, no, store, next, goto, art, drag  (+ small helpers: tap, on, wait,
 *   timeout, interval, num, h, complete, restart, back, alive, index, meta)
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   * 1. Voice lines (code -> caption). Single source of truth:
   *    audio/voice_script.json. The table between the markers is GENERATED
   *    by gen_voice.mjs (caption = tts without tashkeel); never edit by hand.
   * ------------------------------------------------------------------ */
  /* VOICE-BEGIN */
  var VOICE = {
    "s0_start": "اضغط على زر «ابدأ».",
    "v00": "مرحبًا يا صديقي! أنا النحلة، وسأرافقك في رحلة حبة اللقاح. سنتذكر معًا ما تعلمته عن النبات في الصف الثاني.",
    "v01a": "أمامك نبتتان متشابهتان في مكان مشمس. اضغط على ورق الألومنيوم لنغطي أوراق النبتة الثانية.",
    "v01b": "نسقي النبتتين بالماء نفسه. اضغط على مرشة الماء.",
    "v01c": "الفرق الوحيد: أوراق النبتة الثانية مغطاة، فلا يصلها الضوء.",
    "v01": "التوقع أن تقول ماذا سيحدث قبل أن تراه. أي النبتتين تبقى أوراقها خضراء بعد أسبوع؟ اضغط على النبتة التي تتوقعها.",
    "v02": "اضغط على السبب الذي تراه مناسبًا: لأن النبات يحتاج إلى الضوء، أو لأن النبات يحتاج إلى الماء فقط، أو: لا أعرف، سأتحقق بالمشاهدة.",
    "v03": "حفظت توقعك، وسنتحقق منه في آخر الرحلة.",
    "s2_a1": "اضغط على وسط الزهرة.",
    "s2_a2": "تنتج الزهرة مسحوقًا ناعمًا يسمى حبوب اللقاح.",
    "s2_a3": "اضغط على العدسة لترى حبوب اللقاح مكبرة.",
    "s2_b1": "اضغط على يد الولد.",
    "s2_b2": "حبوب اللقاح تساعد النبات على إنتاج البذور.",
    "v04": "تنقل الحيوانات، مثل النحل والطيور، حبوب اللقاح من زهرة إلى أخرى، وتنقلها الرياح والماء أيضًا في بعض النباتات. اضغط على النحلة.",
    "s2_bee_t": "تطير النحلة إلى الزهرة، فتعلق حبوب اللقاح بشعر جسمها، ثم تنقلها إلى زهرة أخرى.",
    "s2_bird": "اضغط على الطائر.",
    "s2_bird_t": "يشرب الطائر الطنان رحيق الزهرة، فتعلق حبوب اللقاح برأسه، ثم ينقلها إلى زهرة أخرى.",
    "s2_wind": "اضغط على الرياح.",
    "s2_wind_t": "تحمل الرياح حبوب اللقاح الخفيفة من نبتة إلى أخرى، في بعض النباتات مثل الذرة.",
    "s2_water": "اضغط على الماء.",
    "s2_water_t": "في بعض النباتات التي تعيش في الماء، يحمل الماء حبوب اللقاح من زهرة إلى زهرة أخرى.",
    "s2_q1": "ماذا ينتج النبات بمساعدة حبوب اللقاح؟ اضغط على الصورة الصحيحة.",
    "s2_q1_ok": "أحسنت! حبوب اللقاح تساعد النبات على إنتاج البذور.",
    "s2_q1_no": "حاول مرة أخرى. تذكر يد الولد.",
    "s2_q1_ans": "الإجابة الصحيحة: البذور. حبوب اللقاح تساعد النبات على إنتاج البذور.",
    "s2_q2": "اضغط على كل صورة لشيء ينقل حبوب اللقاح.",
    "s2_q2_soil": "التربة لا تنقل حبوب اللقاح.",
    "s2_q2_root": "الجذور تحت التربة، ولا تصل إلى الأزهار.",
    "v05": "أحسنت! عرفت دور حبوب اللقاح، ومن ينقلها. اضغط على زر «التالي».",
    "s3_a1": "هذا فول سوداني في قشرته. اضغط على القشرة لتفتحها.",
    "s3_a2": "القشرة صلبة، وهي تحمي البذور التي في داخلها.",
    "s3_b1": "اضغط على البذرة.",
    "s3_b2": "هذا غلاف البذرة؛ رقيق، ولونه بني غامق، وهو يحمي البذرة من الجفاف.",
    "v06": "اضغط على البذرة لتفتحها.",
    "s3_c1": "اضغط على الجزء الصغير في طرف البذرة.",
    "s3_c2": "هذا هو الجنين؛ نبات صغير له جذر صغير وأوراق مطوية، سينمو ويكبر. البذور مخلوقات حية.",
    "s3_d1": "اضغط على الجزأين الكبيرين.",
    "s3_d2": "هذه الأجزاء فيها غذاء يساعد الجنين، النبات الصغير، على النمو.",
    "s3_e0": "الآن اسحب كل اسم إلى وظيفته.",
    "s3_g_coat": "أحسنت! الغلاف يحمي البذرة من الجفاف.",
    "s3_g_embryo": "أحسنت! الجنين نبات صغير سينمو ويكبر.",
    "s3_g_food": "أحسنت! الغذاء يساعد الجنين على النمو.",
    "v10": "الغلاف رقيق يغطي البذرة. مم يحميها؟",
    "s3_h_embryo": "الجنين صغير في طرف البذرة. ماذا سيصير؟",
    "s3_h_food": "الغذاء في الجزأين الكبيرين. من يحتاج إليه؟",
    "s3_i": "انظر إلى السهم، واسحب البطاقة إلى وظيفتها.",
    "s3end": "أحسنت! عرفت أجزاء البذرة، ووظيفة كل جزء. اضغط على زر «التالي».",
    "s4_a0": "دورة الحياة تبين كيف ينمو المخلوق الحي ويعيش، وينتج المزيد من نوعه، ثم يموت. تبدأ دورة حياة شجرة الرمان ببذرة. اضغط على البذرة.",
    "s4_a1": "هذه بذرة الرمان. اضغط على السهم المضيء.",
    "s4_a2": "تنبت البذرة فتصير بادرة. اضغط على السهم المضيء.",
    "s4_a3": "تنمو البادرة فتصير نباتًا صغيرًا، ثم شجرة رمان كبيرة مكتملة النمو. اضغط على السهم المضيء.",
    "s4_a4": "أشجار الرمان الكبيرة تنتج أزهارًا. اضغط على السهم المضيء.",
    "s4_a5": "تتحول الأزهار إلى ثمار الرمان، وبداخلها البذور. اضغط على الرمانة لتفتحها.",
    "s4_a6": "تتكون البذور داخل الثمار. اضغط على السهم الذهبي لتزرع بذرة.",
    "s4_a7": "تنبت البذرة وتصير نباتًا جديدًا، فتبدأ الدورة من جديد.",
    "v11": "الآن رتب المراحل: اسحب كل بطاقة إلى الخانة المضيئة، ثم اضغط على زر «شغل المحاكاة» لتتحقق.",
    "s4_f1": "الدورة تبدأ بالبذرة.",
    "v12": "ماذا يخرج من البذرة أولًا؟",
    "s4_f3": "تنمو البادرة فتصير شجرة كبيرة.",
    "s4_f4": "الأزهار تظهر على الشجرة الكبيرة.",
    "s4_f5": "الثمار تأتي بعد الأزهار، وبداخلها البذور.",
    "s4_ghost": "انظر إلى الصورة الباهتة في الخانة، واسحب مثلها.",
    "s4end": "أحسنت! بذرة، ثم بادرة، ثم شجرة كبيرة، ثم أزهار، ثم ثمار بداخلها البذور. اضغط على زر «التالي».",
    "s5_a": "هاتان النبتتان في ضوء الشمس، وأوراق النبتة الثانية مغطاة. اسحب شريط الأيام، ولاحظ النبتتين يومًا بعد يوم.",
    "s5_b": "مر أسبوع. اضغط على ورق الألومنيوم لترفعه عن أوراق النبتة الثانية.",
    "s5_c": "ما لون أوراق النبتة الثانية الآن؟ اضغط على اللون الذي تراه.",
    "s5_c_ok": "صحيح! صارت أوراق النبتة المغطاة صفراء باهتة.",
    "s5_c_no": "انظر إلى الأوراق مرة أخرى.",
    "s5_d": "هذا توقعك، وهذا ما شاهدته. هل كان توقعك صحيحًا؟ اضغط على «نعم» أو «لا».",
    "s5_d_yes": "أحسنت! توقعك صحيح، والدليل ما شاهدته.",
    "s5_d_no": "أحسنت! حكمت بالدليل. توقعك لم يكن صحيحًا، ولا بأس، فالمشاهدة تعلمنا.",
    "s5_d_wrong": "قارن توقعك بما شاهدته مرة أخرى.",
    "s5_e": "اضغط على الدليل الذي يفسر النتيجة.",
    "s5_ok": "أحسنت! سقينا النبتتين بالماء نفسه، لكن ضوء الشمس لم يصل إلى أوراق النبتة المغطاة، فصارت صفراء ولم تكبر. أما النبتة غير المغطاة فكبرت وبقيت أوراقها خضراء. الأوراق تأخذ الهواء، وتستخدم ضوء الشمس لتصنع الغذاء.",
    "s5_no1": "انظر إلى أوراق النبتة المغطاة: هل بقيت خضراء؟",
    "s5_no2": "قارن لون الأوراق: أي نبتة بقيت أوراقها خضراء؟",
    "s5retry": "اضغط على زر «أعد المشاهدة».",
    "s5end": "أحسنت! فسرت ما شاهدته بالدليل. اضغط على زر «التالي».",
    "s6_l1": "حبوب اللقاح تساعد على إنتاج البذور. ينقلها النحل والطيور من زهرة إلى أخرى، وتنقلها الرياح والماء في بعض النباتات.",
    "s6_l2": "للبذرة غلاف يحميها من الجفاف، وجنين سينمو ويكبر، وغذاء يساعده على النمو.",
    "s6_l3": "دورة حياة شجرة الرمان: بذرة، ثم بادرة، ثم شجرة كبيرة، ثم أزهار، ثم ثمار بداخلها البذور.",
    "s6_l4": "أوراق النبات تحتاج إلى ضوء الشمس لتصنع الغذاء.",
    "v15": "أحسنت! ارجع إلى الكتاب الإلكتروني، واضغط على زر «ابدأ تقييم المسار».",
    "s6close": "أغلق هذه الصفحة لتعود إلى الكتاب.",
    "v09": "حاول مرة أخرى.",
    "g_glow": "اضغط على البطاقة المضيئة."
  };  /* VOICE-END */
  function hasVoice(code) { return !!code && VOICE[code] != null; }

  var CFG = window.SIM_CONFIG || {};
  var AUDIO_DIR = CFG.audioDir || 'audio/';
  var ART_DIR = CFG.artDir || 'art/';
  var MUTE = !!CFG.mute;               // test harness: no audio files are requested
  var STORE_NS = 'sim2:';
  var STATIONS = [1, 2, 3, 4, 5];
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

  function num(n) { return String(n).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function isEl(x) { return x && x.nodeType === 1; }
  function toList(x) {
    if (!x) return [];
    if (typeof x === 'function') x = x();
    if (isEl(x)) return [x];
    return Array.prototype.slice.call(x).filter(isEl);
  }
  function attached(el) { return isEl(el) && document.documentElement.contains(el); }
  var SPEED = CFG.speed > 0 ? +CFG.speed : 1;   // test harness only: shortens the muted reading delay
  function readMs(text) { return SPEED * Math.min(14000, Math.max(1600, (text || '').length * 85)); }

  /* ------------------------------------------------------------------ *
   * 2. Base styles for engine-owned parts. Inserted FIRST in <head> and
   *    written with :where() (zero specificity) so css/style.css (UI agent)
   *    can restyle every class without !important.
   * ------------------------------------------------------------------ */
  var BASE_CSS = [
    ':where(html,body){margin:0;height:100%;overflow:hidden;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}',
    ':where(body){font-family:Calibri,"Segoe UI",Tahoma,sans-serif;background:#FFF8E7;color:#205B45}',
    ':where(#sim-app){position:fixed;inset:0;display:flex;flex-direction:column;direction:rtl}',
    ':where(#sim-top){flex:none;display:flex;align-items:center;gap:12px;padding:8px 14px;min-height:64px;box-sizing:border-box;background:linear-gradient(180deg,#4E9C5B,#205B45);color:#fff;border-bottom:3px solid #FFD166}',
    ':where(#sim-title){flex:1;font-size:26px;font-weight:700;line-height:1.15;text-shadow:0 2px 0 #123A2C;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}',
    ':where(#sim-dots){display:flex;gap:8px;align-items:center}',
    ':where(.sim-dot){width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:700;background:rgba(255,255,255,.22);color:#fff;border:2px solid rgba(255,255,255,.5);box-sizing:border-box;transition:all .3s}',
    ':where(.sim-dot.is-done){background:#6DBA5A;border-color:#fff}',
    ':where(.sim-dot.is-current){background:#FFD166;color:#5A3A05;border-color:#fff;transform:scale(1.18)}',
    ':where(#sim-redo){min-height:56px;min-width:56px;padding:0 18px;border:0;border-radius:28px;font:700 21px Calibri,"Segoe UI",sans-serif;color:#5A3A05;background:linear-gradient(180deg,#FFE08F,#E9A21A);box-shadow:0 4px 0 #C98A1B;cursor:pointer;display:flex;align-items:center;gap:8px}',
    ':where(#sim-redo[hidden]){display:none}',
    ':where(#sim-stage){position:relative;flex:1;overflow:hidden;min-height:0}',
    ':where(.sim-screen){position:absolute;inset:0;box-sizing:border-box;transition:opacity .35s ease,transform .35s ease}',
    ':where(.sim-screen.sim-enter){opacity:0;transform:translateX(-40px)}',
    ':where(.sim-screen.sim-leave){opacity:0;transform:translateX(40px);pointer-events:none}',
    ':where(#sim-caption){flex:none;display:flex;align-items:center;gap:12px;min-height:84px;padding:8px 14px;box-sizing:border-box;background:#FFFDF6;border-top:3px solid #205B45}',
    ':where(#sim-caption-avatar){width:64px;height:64px;object-fit:contain;flex:none}',
    ':where(#sim-caption-text){flex:1;font-size:24px;font-weight:700;line-height:1.35;color:#205B45}',
    ':where(#sim-say-again){flex:none;width:60px;height:60px;border-radius:50%;border:0;background:linear-gradient(180deg,#4E9C5B,#205B45);box-shadow:0 4px 0 #163F30;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    ':where(#sim-caption.is-speaking #sim-say-again){animation:sim-speak 1s ease-in-out infinite}',
    /* guidance */
    ':where(#sim-guide-layer){position:fixed;inset:0;pointer-events:none;z-index:9000}',
    ':where(.sim-ring){position:fixed;box-sizing:border-box;border:5px solid #FFD166;border-radius:24px;box-shadow:0 0 0 4px rgba(255,209,102,.35),0 0 26px 8px rgba(255,209,102,.85);animation:sim-pulse 1.2s ease-in-out infinite}',
    ':where(.sim-arrow){position:fixed;width:60px;height:70px;margin-left:-30px}',
    ':where(.sim-arrow svg){width:100%;height:100%;display:block;animation:sim-bounce .8s ease-in-out infinite;filter:drop-shadow(0 4px 4px rgba(10,40,25,.35))}',
    ':where(.sim-arrow.is-up svg){transform:rotate(180deg);animation-name:sim-bounce-up}',
    ':where(.sim-guiding .sim-dim){opacity:.38;filter:grayscale(.65);pointer-events:none;transition:opacity .25s,filter .25s}',
    ':where(.sim-guided){position:relative;z-index:5}',
    ':where(.sim-path-hint){position:fixed;width:64px;height:64px;margin:-12px 0 0 -12px;animation:sim-path 2s ease-in-out infinite}',
    ':where(.sim-path-hint img){width:100%;height:100%;display:block;filter:drop-shadow(0 4px 6px rgba(10,40,25,.45))}',
    /* feedback */
    ':where(.sim-ok){outline:5px solid #3FA34D;outline-offset:3px;box-shadow:0 0 22px 6px rgba(63,163,77,.55)}',
    ':where(.sim-no){outline:5px solid #D64545;outline-offset:3px;animation:sim-shake .45s ease}',
    ':where(.sim-badge){position:fixed;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 34px/1 Calibri,sans-serif;color:#fff;border:3px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.3);animation:sim-pop .9s ease forwards}',
    ':where(.sim-badge.is-ok){background:#3FA34D}',
    ':where(.sim-badge.is-no){background:#D64545}',
    /* drag */
    ':where([data-drag]){touch-action:none;cursor:grab}',
    ':where(.sim-dragging){z-index:50;cursor:grabbing;transition:none !important;filter:drop-shadow(0 12px 14px rgba(10,40,25,.35))}',
    ':where(.sim-snapback){transition:translate .35s cubic-bezier(.3,1.4,.6,1) !important}',
    ':where(.sim-drop-hover){outline:4px dashed #FFD166;outline-offset:4px}',
    /* fallback screen (when a js/s<n>.js file is missing) */
    ':where(.sim-fallback){display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;height:100%;font-size:30px;font-weight:700}',
    ':where(.sim-btn){min-height:64px;min-width:160px;padding:0 30px;border:0;border-radius:32px;font:700 28px Calibri,"Segoe UI",sans-serif;color:#5A3A05;background:linear-gradient(180deg,#FFE08F,#E9A21A);box-shadow:0 5px 0 #C98A1B;cursor:pointer}',
    ':where(.sim-keep){position:fixed;width:50px;height:50px;margin:-25px 0 0 -25px;border-radius:50%;z-index:2;background:#3E9B4F;box-shadow:0 0 0 4px #fff,0 4px 10px rgba(0,0,0,.35);animation:sim-keep-in .5s cubic-bezier(.3,1.6,.5,1) both}',
    ':where(.sim-keep)::after{content:"";position:absolute;inset:0;background:url("' + ART_DIR + 'ui/check.svg") center/78% no-repeat}',
    ':where(.sim-answer){position:fixed;transform:translate(-50%,-50%);white-space:nowrap;padding:5px 16px 4px;border-radius:18px;border:3px solid #fff;font:700 20px/1.2 Calibri,sans-serif;color:#fff;background:linear-gradient(180deg,#4E9C5B,#205B45);box-shadow:0 3px 0 #163F30,0 6px 12px rgba(0,0,0,.3);animation:sim-keep-in .5s cubic-bezier(.3,1.6,.5,1) both}',
    ':where(.sim-revealed){outline:6px solid #3E9B4F;outline-offset:4px}',
    ':where(.sim-sprite){position:absolute;left:0;top:0;overflow:hidden;pointer-events:none;will-change:transform}',
    ':where(.sim-strip){position:absolute;left:0;top:0;height:100%;background:0 0/100% 100% no-repeat;animation-name:sim-strip;animation-iteration-count:infinite}',
    ':where(.sim-sprite.is-still .sim-strip){animation-play-state:paused}',
    ':where(.sim-still){position:absolute;inset:0}',
    ':where(.sim-still img){width:100%;height:100%;object-fit:contain;display:block}',
    ':where(.sim-wings){position:absolute;left:38%;top:6%;width:30%;height:44%;overflow:visible}',
    ':where(.sim-wings g){transform-origin:50% 50px;animation:sim-flap .09s linear infinite alternate}',
    ':where(.sim-wings .w2){animation-delay:-.045s}',
    ':where(.sim-sprite.is-still .sim-wings g){animation:none;transform:rotate(-55deg)}',
    ':where(.pic-missing){outline:3px dashed rgba(201,130,30,.7);outline-offset:-6px;background:rgba(255,243,196,.55)}',
    ':where(#sim-note){display:flex;align-items:center;gap:4px;font:700 18px Calibri,sans-serif;color:#205B45}',
    ':where(#sim-note[hidden]){display:none}',
    ':where(#sim-note svg){width:40px;height:40px}',
    '@keyframes sim-strip{from{transform:translateX(0)}to{transform:translateX(-100%)}}',
    '@keyframes sim-flap{from{transform:rotate(-60deg) scaleY(1)}to{transform:rotate(25deg) scaleY(.8)}}',
    '@keyframes sim-keep-in{0%{transform:scale(0)}100%{transform:scale(1)}}',
    ':where(.sim-answer){animation-name:sim-ans-in}',
    '@keyframes sim-ans-in{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}',
    '@keyframes sim-pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.07);opacity:.7}}',
    '@keyframes sim-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(14px)}}',
    '@keyframes sim-bounce-up{0%,100%{transform:rotate(180deg) translateY(0)}50%{transform:rotate(180deg) translateY(14px)}}',
    '@keyframes sim-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-10px)}40%{transform:translateX(10px)}60%{transform:translateX(-7px)}80%{transform:translateX(7px)}}',
    '@keyframes sim-pop{0%{transform:scale(.3);opacity:0}25%{transform:scale(1.15);opacity:1}70%{transform:scale(1);opacity:1}100%{transform:scale(1);opacity:0}}',
    '@keyframes sim-path{0%{transform:translate(0,0);opacity:0}12%{opacity:1}70%{transform:translate(var(--dx),var(--dy));opacity:1}100%{transform:translate(var(--dx),var(--dy));opacity:0}}',
    '@keyframes sim-speak{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}'
  ].join('\n');

  function injectBaseCss() {
    if (document.getElementById('sim-engine-base')) return;
    var st = document.createElement('style');
    st.id = 'sim-engine-base';
    st.textContent = BASE_CSS;
    var head = document.head || document.documentElement;
    head.insertBefore(st, head.firstChild);
  }

  var ARROW_SVG = '<svg viewBox="0 0 60 70" aria-hidden="true"><path d="M18 4h24v30h14L30 66 4 34h14z" fill="#FFD166" stroke="#205B45" stroke-width="4" stroke-linejoin="round"/><path d="M23 9h6v26h-6z" fill="#FFF3C4" opacity=".8"/></svg>';
  var SPEAKER_SVG = '<svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><path d="M4 12h6l8-7v22l-8-7H4z" fill="#fff"/><path d="M22 10a8 8 0 0 1 0 12M25 6a13 13 0 0 1 0 20" stroke="#FFD166" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
  var REDO_SVG = '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M6 16a10 10 0 1 0 3-7" stroke="#5A3A05" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M4 4v8h8" stroke="#5A3A05" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ------------------------------------------------------------------ *
   * 3. Store (localStorage with in-memory fallback, JSON values)
   * ------------------------------------------------------------------ */
  var PLAYED = {};   // code -> times played (test harness reads it through window.SIM.played)
  var memStore = {};
  /* 17 Dec: one tablet serves many pupils, so nothing is kept between visits. Every page load
   * (refresh or a new visit) starts from the beginning: progress lives in memory only, and any
   * progress an older version saved on this device is wiped here. */
  var lsOK = false;
  (function () {
    try {
      var ks = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(STORE_NS) === 0) ks.push(k);
      }
      ks.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) { /* storage blocked: nothing to wipe */ }
  })();
  var store = {
    get: function (key, dflt) {
      var raw = lsOK ? localStorage.getItem(STORE_NS + key) : memStore[key];
      if (raw === null || raw === undefined) return dflt === undefined ? null : dflt;
      try { return JSON.parse(raw); } catch (e) { return raw; }
    },
    set: function (key, val) {
      var raw = JSON.stringify(val === undefined ? null : val);
      if (lsOK) { try { localStorage.setItem(STORE_NS + key, raw); return; } catch (e) { /* quota */ } }
      memStore[key] = raw;
    },
    remove: function (key) {
      if (lsOK) localStorage.removeItem(STORE_NS + key);
      delete memStore[key];
    },
    clear: function () {
      if (lsOK) {
        var ks = [];
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf(STORE_NS) === 0) ks.push(k);
        }
        ks.forEach(function (k) { localStorage.removeItem(k); });
      }
      memStore = {};
    }
  };

  /* ------------------------------------------------------------------ *
   * 4. Audio: one reusable voice element (unlocked by the first tap),
   *    small sfx pool, WebAudio beep fallback when an sfx file is missing.
   * ------------------------------------------------------------------ */
  var voice = MUTE ? null : new Audio();
  if (voice) { voice.preload = 'auto'; }
  var unlocked = false;
  var actx = null;
  var voiceToken = 0;
  var pendingResolve = null;
  var lastCode = null;
  var lastText = '';
  var lastOpts = null;

  function silentWav() {
    // 0.05 s of silence, 8 kHz mono 8-bit PCM, built in memory (no file needed).
    var n = 400, buf = new Uint8Array(44 + n), dv = new DataView(buf.buffer);
    function s(o, t) { for (var i = 0; i < t.length; i++) buf[o + i] = t.charCodeAt(i); }
    s(0, 'RIFF'); dv.setUint32(4, 36 + n, true); s(8, 'WAVE'); s(12, 'fmt ');
    dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, 8000, true); dv.setUint32(28, 8000, true); dv.setUint16(32, 1, true); dv.setUint16(34, 8, true);
    s(36, 'data'); dv.setUint32(40, n, true);
    for (var i = 0; i < n; i++) buf[44 + i] = 128;
    var bin = ''; for (var j = 0; j < buf.length; j++) bin += String.fromCharCode(buf[j]);
    return 'data:audio/wav;base64,' + btoa(bin);
  }

  function unlockAudio() {
    if (unlocked) return;
    unlocked = true;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !MUTE) { actx = actx || new AC(); if (actx.state === 'suspended') actx.resume(); }
    } catch (e) { /* ignore */ }
    if (voice && !voice.src) {
      try { voice.src = silentWav(); var p = voice.play(); if (p && p.catch) p.catch(function () {}); } catch (e) { /* ignore */ }
    }
    Object.keys(sfxPool).forEach(function (k) {
      var a = sfxPool[k];
      try { a.muted = true; var p = a.play(); if (p && p.then) p.then(function () { a.pause(); a.currentTime = 0; a.muted = false; }, function () { a.muted = false; }); } catch (e) { a.muted = false; }
    });
  }

  function beep(kind) {
    if (MUTE || !actx) return;
    try {
      var t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.connect(g); g.connect(actx.destination);
      if (kind === 'ok') { o.type = 'sine'; o.frequency.setValueAtTime(660, t); o.frequency.setValueAtTime(990, t + .12); }
      else if (kind === 'no') { o.type = 'square'; o.frequency.setValueAtTime(220, t); o.frequency.setValueAtTime(160, t + .15); }
      else { o.type = 'sawtooth'; o.frequency.setValueAtTime(180, t); }
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .35);
      o.start(t); o.stop(t + .38);
    } catch (e) { /* ignore */ }
  }

  var sfxPool = {};
  var sfxBroken = {};
  function sfx(name) {          // name: 'ok' | 'no' | 'buzz'
    if (MUTE) return;
    if (sfxBroken[name]) { beep(name); return; }
    var a = sfxPool[name];
    if (!a) return beep(name);
    try { a.currentTime = 0; var p = a.play(); if (p && p.catch) p.catch(function () { beep(name); }); }
    catch (e) { beep(name); }
  }
  if (!MUTE) {
    ['ok', 'no', 'buzz'].forEach(function (k) {
      var a = new Audio(AUDIO_DIR + 'sfx_' + k + '.mp3');
      a.preload = 'auto';
      if (k === 'buzz') a.volume = .5;
      a.addEventListener('error', function () { sfxBroken[k] = true; });
      sfxPool[k] = a;
    });
  }

  function setCaption(text, speaking) {
    var box = $('#sim-caption'), t = $('#sim-caption-text');
    if (!box || !t) return;
    t.textContent = text || '';
    box.classList.toggle('is-empty', !text);
    box.classList.toggle('is-speaking', !!speaking);
  }

  function stopVoice() {
    voiceToken++;
    if (voice) { try { voice.pause(); } catch (e) { /* ignore */ } }
    if (pendingResolve) { var r = pendingResolve; pendingResolve = null; r(false); }
    var box = $('#sim-caption'); if (box) box.classList.remove('is-speaking');
  }

  /* say(code[, opts]) -> Promise<boolean>. Resolves true when the line ended,
   * false when it was interrupted (another say, screen change). If the mp3 is
   * missing or audio is locked, the caption still shows and the promise
   * resolves after a reading-time delay, so screen flows never stall. */
  function sayRaw(code, opts) {
    opts = opts || {};
    var text = opts.text != null ? String(opts.text) : (VOICE[code] != null ? VOICE[code] : '');
    if (code) { PLAYED[code] = (PLAYED[code] || 0) + 1; if (!hasVoice(code)) console.warn('[engine] unknown voice code ' + code); }
    stopVoice();
    var my = voiceToken;
    lastCode = code; lastText = text; lastOpts = opts;
    setCaption(text, true);
    return new Promise(function (resolve) {
      var done = false;
      function finish(v) {
        if (done) return; done = true;
        if (pendingResolve === finish) pendingResolve = null;
        if (my === voiceToken) { var box = $('#sim-caption'); if (box) box.classList.remove('is-speaking'); }
        clearTimeout(cap);
        resolve(v);
      }
      pendingResolve = finish;
      var cap = setTimeout(function () { finish(true); }, 30000);
      function fallback() { setTimeout(function () { if (my === voiceToken) finish(true); }, readMs(text)); }
      if (!voice || !code || !hasVoice(code) && !opts.src) { fallback(); return; }
      voice.onended = function () { if (my === voiceToken) finish(true); };
      voice.onerror = function () { if (my === voiceToken) fallback(); };
      try {
        voice.src = opts.src || (AUDIO_DIR + code + '.mp3');
        voice.currentTime = 0;
        var p = voice.play();
        if (p && p.catch) p.catch(function (err) {
          if (my !== voiceToken) return;
          if (err && err.name === 'AbortError') return;
          fallback();
        });
      } catch (e) { fallback(); }
    });
  }

  /* ------------------------------------------------------------------ *
   * 5. Guidance: ring + bouncing arrow on the current target(s);
   *    every other interactive element inside the stage is dimmed and inert.
   * ------------------------------------------------------------------ */
  var INTERACTIVE = '[data-tap],[data-drag],[data-drop],button,a[href],input,select,.tap';
  var guides = [];        // [{el, ring, arrow, opts}]
  var guideRaf = 0;

  function layer() { return $('#sim-guide-layer'); }

  function placeGuides() {
    guideRaf = 0;
    if (!guides.length) return;
    var vh = window.innerHeight, vw = window.innerWidth;
    guides = guides.filter(function (g) {
      if (!attached(g.el)) { g.ring.remove(); g.arrow.remove(); return false; }
      return true;
    });
    guides.forEach(function (g) {
      var r = g.el.getBoundingClientRect();
      var hidden = r.width === 0 && r.height === 0;
      g.ring.style.display = g.arrow.style.display = hidden ? 'none' : '';
      if (hidden) return;
      var pad = g.opts.pad != null ? g.opts.pad : 14;
      var w = r.width + pad * 2, h = r.height + pad * 2;
      var round = g.opts.shape === 'circle' || (g.opts.shape !== 'box' && Math.max(w, h) / Math.min(w, h) < 1.35);
      g.ring.style.left = (r.left - pad) + 'px';
      g.ring.style.top = (r.top - pad) + 'px';
      g.ring.style.width = w + 'px';
      g.ring.style.height = h + 'px';
      g.ring.style.borderRadius = round ? '50%' : '26px';
      if (g.opts.arrow === false) { g.arrow.style.display = 'none'; return; }
      var dir = g.opts.arrow === 'up' || g.opts.arrow === 'down' ? g.opts.arrow : autoDir(g, r, pad);
      var cx = Math.min(vw - 34, Math.max(34, r.left + r.width / 2));
      g.arrow.classList.toggle('is-up', dir === 'up');
      g.arrow.style.left = cx + 'px';
      g.arrow.style.top = (dir === 'down' ? (r.top - pad - 78) : Math.min(vh - 74, r.bottom + pad + 6)) + 'px';
    });
    placePath();
    guideRaf = requestAnimationFrame(placeGuides);
  }

  function overlaps(a, b) { return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top; }
  function autoDir(g, r, pad) {
    var cx = r.left + r.width / 2, vh = window.innerHeight;
    var above = { left: cx - 30, right: cx + 30, top: r.top - pad - 80, bottom: r.top - pad };
    var below = { left: cx - 30, right: cx + 30, top: r.bottom + pad, bottom: r.bottom + pad + 80 };
    var others = guides.filter(function (o) { return o !== g; }).map(function (o) { return o.el.getBoundingClientRect(); });
    function free(box) { return !others.some(function (o) { return overlaps(box, o); }); }
    var aboveOk = above.top >= 70, belowOk = below.bottom <= vh - 4;
    if (aboveOk && free(above)) return 'down';
    if (belowOk && free(below)) return 'up';
    return aboveOk ? 'down' : 'up';
  }
  /* path hint: a hand/dot that glides from guides[0] to guides[1] (drag steps) */
  var pathEl = null;
  function placePath() {
    if (!pathEl || guides.length < 2) return;
    var a = guides[0].el.getBoundingClientRect(), b = guides[1].el.getBoundingClientRect();
    pathEl.style.left = (a.left + a.width / 2) + 'px';
    pathEl.style.top = (a.top + a.height / 2) + 'px';
    pathEl.style.setProperty('--dx', (b.left + b.width / 2 - a.left - a.width / 2) + 'px');
    pathEl.style.setProperty('--dy', (b.top + b.height / 2 - a.top - a.height / 2) + 'px');
  }

  function applyDim(stage, opts) {
    clearDim();
    if (!stage || opts.dim === false) return;
    stage.classList.add('sim-guiding');
    var targets = guides.map(function (g) { return g.el; }).concat(toList(opts.keep));
    Array.prototype.forEach.call(stage.querySelectorAll(INTERACTIVE), function (n) {
      var related = targets.some(function (t) { return t === n || t.contains(n) || n.contains(t); });
      if (!related && !n.closest('[data-locked],[data-filled],.sim-ok')) n.classList.add('sim-dim');
    });
  }
  function clearDim() {
    var stage = $('#sim-stage');
    if (!stage) return;
    stage.classList.remove('sim-guiding');
    Array.prototype.forEach.call(stage.querySelectorAll('.sim-dim'), function (n) { n.classList.remove('sim-dim'); });
  }

  function unguideRaw() {
    guides.forEach(function (g) { g.ring.remove(); g.arrow.remove(); g.el.classList.remove('sim-guided'); });
    guides = [];
    if (pathEl) { pathEl.remove(); pathEl = null; }
    if (guideRaf) { cancelAnimationFrame(guideRaf); guideRaf = 0; }
    clearDim();
  }

  /* guide(el | [el, el…] [, opts]) — opts: {arrow:'auto'|'up'|'down'|false, dim:true,
   * keep: el|[els] (stay active but no ring), pad:10, shape:'auto'|'circle'|'box',
   * path:true (with 2+ elements: a hand glides from the 1st to the 2nd = "drag this here")} */
  function guideRaw(target, opts) {
    opts = opts || {};
    if (opts.choice && opts.arrow == null) opts.arrow = 'auto';
    unguideRaw();
    var L = layer();
    toList(target).filter(attached).forEach(function (el) {
      var ring = document.createElement('div'); ring.className = 'sim-ring';
      var arrow = document.createElement('div'); arrow.className = 'sim-arrow'; arrow.innerHTML = ARROW_SVG;
      L.appendChild(ring); L.appendChild(arrow);
      el.classList.add('sim-guided');
      el.classList.remove('sim-dim');
      guides.push({ el: el, ring: ring, arrow: arrow, opts: opts });
    });
    if (!guides.length) return;
    if (opts.path && guides.length >= 2) {
      pathEl = document.createElement('div'); pathEl.className = 'sim-path-hint';
      pathEl.innerHTML = '<img alt="" src="' + ART_DIR + 'ui/hand.svg">';
      L.appendChild(pathEl);
    }
    applyDim($('#sim-stage'), opts);
    placeGuides();
  }

  /* ------------------------------------------------------------------ *
   * 6. Feedback: ok / no
   * ------------------------------------------------------------------ */
  function badge(el, kind) {
    if (!attached(el)) return;
    var r = el.getBoundingClientRect();
    var b = document.createElement('div');
    b.className = 'sim-badge is-' + kind;
    b.textContent = kind === 'ok' ? '✔' : '✘';
    b.style.left = Math.min(window.innerWidth - 30, Math.max(30, r.left + 8)) + 'px';   // RTL: badge on the leading-left corner
    b.style.top = Math.max(30, r.top + 8) + 'px';
    layer().appendChild(b);
    setTimeout(function () { b.remove(); }, 1900);
  }
  function okRaw(el, opts) {
    opts = opts || {};
    if (opts.sound !== false) sfx('ok');
    if (isEl(el)) {
      el.classList.remove('sim-no');
      el.classList.add('sim-ok');
      if (opts.keep) addKept(el, 'ok');
      else if (opts.badge !== false) badge(el, 'ok');
    }
    return new Promise(function (res) { setTimeout(res, 650); });
  }
  function noRaw(el, opts) {
    opts = opts || {};
    if (opts.sound !== false) sfx('no');
    try { if (navigator.vibrate) navigator.vibrate(120); } catch (e) { /* ignore */ }
    if (isEl(el)) {
      el.classList.remove('sim-ok', 'sim-no');
      void el.offsetWidth;          // restart the shake animation
      el.classList.add('sim-no');
      if (opts.badge !== false) badge(el, 'no');
      setTimeout(function () { el.classList.remove('sim-no'); }, 900);
    }
    return new Promise(function (res) { setTimeout(res, 650); });
  }

  /* ------------------------------------------------------------------ *
   * 6b. Kept marks (✔ that stays), reveal label, art helpers
   * ------------------------------------------------------------------ */
  var kept = [];          // [{el, node, kind}]
  var keptRaf = 0;
  function placeKept() {
    keptRaf = 0;
    kept = kept.filter(function (k) {
      if (!attached(k.el)) { k.node.remove(); return false; }
      return true;
    });
    kept.forEach(function (k) {
      var r = k.el.getBoundingClientRect();
      var hid = (r.width === 0 && r.height === 0) || k.el.closest('[hidden]');
      k.node.style.display = hid ? 'none' : '';
      if (hid) return;
      if (k.kind === 'ok') {
        k.node.style.left = Math.min(window.innerWidth - 26, Math.max(26, r.left + 10)) + 'px';
        k.node.style.top = Math.max(26, r.top + 10) + 'px';
      } else {
        k.node.style.left = (r.left + r.width / 2) + 'px';
        k.node.style.top = Math.min(window.innerHeight - 24, r.bottom - 6) + 'px';
      }
    });
    if (kept.length) keptRaf = requestAnimationFrame(placeKept);
  }
  function addKept(el, kind) {
    if (!attached(el)) return;
    for (var i = 0; i < kept.length; i++) if (kept[i].el === el && kept[i].kind === kind) return;
    var n = document.createElement('div');
    n.className = kind === 'ok' ? 'sim-keep' : 'sim-answer';
    if (kind !== 'ok') n.textContent = 'الإجابة الصحيحة';
    layer().appendChild(n);
    kept.push({ el: el, node: n, kind: kind });
    if (!keptRaf) placeKept();
  }
  function dropKept(el) {
    kept = kept.filter(function (k) { if (el && k.el !== el) return true; k.node.remove(); return false; });
  }
  function revealRaw(el, opts) {
    opts = opts || {};
    if (!isEl(el)) return Promise.resolve();
    el.classList.add('sim-revealed');
    addKept(el, 'label');
    return okRaw(el, { keep: true, sound: opts.sound });
  }

  /* missing art is listed (not thrown): window.SIM.missing() */
  var MISSING = {};
  var LOADED = {};
  function preload(src) {
    return new Promise(function (res) {
      if (LOADED[src] === true) return res(true);
      if (MISSING[src]) return res(false);
      var im = new Image();
      im.onload = function () { LOADED[src] = true; res(true); };
      im.onerror = function () { MISSING[src] = true; res(false); };
      im.src = src;
    });
  }
  function artPath(p) {
    p = String(p || '');
    if (/^(art\/|[a-z]+:|\.{0,2}\/)/i.test(p)) return p;
    return ART_DIR + p;
  }
  /* pic([path, fallback…], attrs) -> <img>; tries each path in turn; all missing -> .pic-missing */
  function pic(paths, attrs) {
    paths = (Array.isArray(paths) ? paths : [paths]).filter(Boolean).map(artPath);
    var im = document.createElement('img');
    im.alt = (attrs && attrs.alt) || '';
    im.draggable = false;
    Object.keys(attrs || {}).forEach(function (k) { if (k === 'class') im.className = attrs[k]; else if (k !== 'alt') im.setAttribute(k, attrs[k]); });
    var i = 0;
    im.addEventListener('error', function () {
      MISSING[paths[i]] = true;
      i++;
      if (i < paths.length) im.src = paths[i];
      else im.classList.add('pic-missing');
    });
    im.src = paths[0];
    im.setSrc = function (list) { paths = (Array.isArray(list) ? list : [list]).map(artPath); i = 0; im.classList.remove('pic-missing'); im.src = paths[0]; };
    return im;
  }

  /* sprite(box, sheet, {frames:8, fps:24, fallback:'carriers/bee_fly_512.png', wings:true})
   * Wing-flap from an 8-frame horizontal strip (stepped translateX inside overflow:hidden).
   * If the sheet is not there yet: the fallback still image + drawn flapping wings. */
  var WINGS_SVG = '<svg class="sim-wings" viewBox="0 0 100 100" aria-hidden="true"><g class="w1"><ellipse cx="50" cy="26" rx="13" ry="25" fill="rgba(235,245,255,.55)" stroke="rgba(60,70,80,.55)" stroke-width="1.2"/></g><g class="w2"><ellipse cx="50" cy="28" rx="10" ry="20" fill="rgba(235,245,255,.45)" stroke="rgba(60,70,80,.45)" stroke-width="1"/></g></svg>';
  function sprite(box, sheet, opts, sess) {
    opts = opts || {};
    var frames = opts.frames || 8, fps = opts.fps || 24;
    box.classList.add('sim-sprite');
    box.innerHTML = '';
    var strip = document.createElement('div'); strip.className = 'sim-strip';
    strip.style.width = (frames * 100) + '%';
    strip.style.animationDuration = (frames / fps) + 's';
    strip.style.animationTimingFunction = 'steps(' + frames + ')';
    box.appendChild(strip);
    var still = null;
    var ctl = {
      el: box, real: false,
      set: function (sh, fb) {
        var src = artPath(sh);
        preload(src).then(function (ok) {
          if (sess && !sess.alive) return;
          if (ok) {
            ctl.real = true;
            strip.style.backgroundImage = 'url("' + src + '")';
            strip.style.display = '';
            if (still) { still.remove(); still = null; }
          } else {
            ctl.real = false;
            strip.style.display = 'none';
            if (!still) {
              still = document.createElement('div'); still.className = 'sim-still';
              box.appendChild(still);
            }
            still.innerHTML = '<img alt="" draggable="false" src="' + artPath(fb || opts.fallback) + '">' + (opts.wings === false ? '' : WINGS_SVG);
          }
        });
        return ctl;
      },
      flap: function (on) { box.classList.toggle('is-still', !on); return ctl; },
      speed: function (f) { strip.style.animationDuration = (frames / (fps * (f || 1))) + 's'; return ctl; }
    };
    ctl.set(sheet, opts.fallback);
    return ctl;
  }

  /* seq(img, [srcs], msPerFrame) -> Promise<boolean>: plays a numbered frame sequence on an <img>.
   * Resolves false at once when any frame is missing (caller shows its fallback move). */
  function seqRaw(img, srcs, ms, sess) {
    srcs = srcs.map(artPath);
    return Promise.all(srcs.map(preload)).then(function (oks) {
      if (!oks.every(Boolean) || (sess && !sess.alive)) return false;
      return new Promise(function (res) {
        var i = 0;
        (function step() {
          if (sess && !sess.alive) return res(false);
          img.classList.remove('pic-missing');
          img.src = srcs[i];
          i++;
          if (i >= srcs.length) return res(true);
          setTimeout(step, ms || 90);
        })();
      });
    });
  }
  function frameList(pattern, n) {   // 'pom/pom_seq_grow_##.webp', 12 -> [..._00.webp … _11.webp]
    var out = [];
    for (var i = 0; i < n; i++) out.push(pattern.replace('##', (i < 10 ? '0' : '') + i));
    return out;
  }

  /* fly(el, {pts:[{x,y}…], dur, bob:6, bank:true, faces:'left'}) -> Promise
   * Moves an absolutely positioned element (left:0;top:0) through the points on a smooth
   * Catmull-Rom curve, centre-anchored, facing its direction of travel, with a vertical bob. */
  function flyRaw(el, o, sess) {
    var pts = o.pts, dur = o.dur || 2000, bob = o.bob == null ? 6 : o.bob;
    var w = el.offsetWidth, hh = el.offsetHeight;
    function cr(p0, p1, p2, p3, t) {
      var t2 = t * t, t3 = t2 * t;
      return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
    }
    function at(u) {
      var n = pts.length - 1, f = Math.min(n - 1e-6, Math.max(0, u * n)), i = Math.floor(f), t = f - i;
      var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)];
      return { x: cr(p0.x, p1.x, p2.x, p3.x, t), y: cr(p0.y, p1.y, p2.y, p3.y, t) };
    }
    var faceLeft = (o.faces || 'left') === 'left';
    var flip = 1;
    return new Promise(function (res) {
      var t0 = performance.now(), prev = at(0);
      function ease(u) { return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
      function frame(now) {
        if (sess && !sess.alive) return res(false);
        var u = Math.min(1, (now - t0) / dur), e = o.linear ? u : ease(u);
        var p = at(e);
        var dx = p.x - prev.x, dy = p.y - prev.y;
        if (Math.abs(dx) > 0.4) flip = (dx > 0) === faceLeft ? -1 : 1;
        var bank = o.bank === false ? 0 : Math.max(-16, Math.min(16, (dy * 2.2) * (flip === 1 ? 1 : -1)));
        var by = Math.sin(now / 130) * bob;
        el.style.transform = 'translate(' + (p.x - w / 2).toFixed(1) + 'px,' + (p.y - hh / 2 + by).toFixed(1) + 'px) rotate(' + bank.toFixed(1) + 'deg) scaleX(' + flip + ')';
        prev = p;
        if (u < 1) requestAnimationFrame(frame); else res(true);
      }
      requestAnimationFrame(frame);
    });
  }
  /* hover(el, x, y, ms, amp): stays near a point with a small figure-eight drift */
  function hoverRaw(el, x, y, ms, amp, sess, flip) {
    var w = el.offsetWidth, hh = el.offsetHeight; amp = amp == null ? 5 : amp;
    return new Promise(function (res) {
      var t0 = performance.now();
      function frame(now) {
        if (sess && !sess.alive) return res(false);
        var t = (now - t0) / 1000;
        var px = x + Math.sin(t * 2.4) * amp, py = y + Math.sin(t * 4.8) * amp * 0.6;
        el.style.transform = 'translate(' + (px - w / 2).toFixed(1) + 'px,' + (py - hh / 2).toFixed(1) + 'px) scaleX(' + (flip || 1) + ')';
        if (now - t0 < ms) requestAnimationFrame(frame); else res(true);
      }
      requestAnimationFrame(frame);
    });
  }

  /* ------------------------------------------------------------------ *
   * 7. Drag helper (pointer events = touch + mouse + pen)
   * ------------------------------------------------------------------ */
  function hitTarget(list, x, y, el) {
    var best = null, bestD = Infinity, slop = 24;
    var er = el.getBoundingClientRect(), ex = er.left + er.width / 2, ey = er.top + er.height / 2;
    list.forEach(function (t) {
      if (t === el || !attached(t)) return;
      var r = t.getBoundingClientRect();
      var inPtr = x >= r.left - slop && x <= r.right + slop && y >= r.top - slop && y <= r.bottom + slop;
      var inCtr = ex >= r.left && ex <= r.right && ey >= r.top && ey <= r.bottom;
      if (!inPtr && !inCtr) return;
      var d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
      if (d < bestD) { bestD = d; best = t; }
    });
    return best;
  }

  /* drag(el, {targets, onDrop, onStart, place, feedback}) -> controller
   * onDrop(target, el) returns true/false (or a Promise of it).
   *   true  -> api.ok(el) (unless feedback:false), el is placed (place:'center'|'append'|'none'),
   *            and stays locked (no more dragging).
   *   false -> api.no(el) (unless feedback:false) and el snaps back to its start.
   * Dropped on nothing -> snaps back silently. */
  function makeDrag(el, opts, session) {
    opts = opts || {};
    var place = opts.place || 'center';
    var state = null, locked = false, destroyed = false;
    el.setAttribute('data-drag', '');
    el.style.touchAction = 'none';

    function setT(x, y) { el.style.translate = (x || y) ? (x + 'px ' + y + 'px') : ''; }
    function snapBack() {
      el.classList.add('sim-snapback');
      setT(0, 0);
      setTimeout(function () { el.classList.remove('sim-snapback'); }, 380);
    }
    function clearHover() { toList(opts.targets).forEach(function (t) { t.classList.remove('sim-drop-hover'); }); }

    function down(e) {
      if (locked || destroyed || state || !session.alive) return;
      if (el.classList.contains('sim-dim')) return;
      if (e.button != null && e.button > 0) return;
      e.preventDefault();
      unlockAudio();
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      state = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
      el.classList.remove('sim-snapback');
      el.classList.add('sim-dragging');
      if (opts.onStart) { try { opts.onStart(el); } catch (err) { console.error(err); } }
    }
    function move(e) {
      if (!state || e.pointerId !== state.id) return;
      e.preventDefault();
      state.dx = e.clientX - state.x; state.dy = e.clientY - state.y;
      setT(state.dx, state.dy);
      var list = toList(opts.targets), hit = hitTarget(list, e.clientX, e.clientY, el);
      list.forEach(function (t) { t.classList.toggle('sim-drop-hover', t === hit); });
    }
    function up(e) {
      if (!state || e.pointerId !== state.id) return;
      var s = state; state = null;
      el.classList.remove('sim-dragging');
      try { el.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      clearHover();
      if (e.type === 'pointercancel') { snapBack(); return; }
      var hit = hitTarget(toList(opts.targets), e.clientX, e.clientY, el);
      if (!hit) { snapBack(); return; }
      var res;
      try { res = opts.onDrop ? opts.onDrop(hit, el) : true; } catch (err) { console.error(err); res = false; }
      Promise.resolve(res).then(function (accepted) {
        if (destroyed || !session.alive) return;
        if (accepted) {
          locked = true;
          el.setAttribute('data-locked', '');
          hit.setAttribute('data-filled', '');
          ctl.target = hit;
          [el, hit].forEach(function (n) {   // a filled slot / placed card is never dimmed
            n.classList.remove('sim-dim');
            Array.prototype.forEach.call(n.querySelectorAll('.sim-dim'), function (c) { c.classList.remove('sim-dim'); });
          });
          el.style.cursor = 'default';
          if (place === 'append') { setT(0, 0); hit.appendChild(el); }
          else if (place === 'none') { setT(0, 0); }
          else {
            var er = el.getBoundingClientRect(), tr = hit.getBoundingClientRect();
            el.classList.add('sim-snapback');
            setT(s.dx + (tr.left + tr.width / 2) - (er.left + er.width / 2), s.dy + (tr.top + tr.height / 2) - (er.top + er.height / 2));
            setTimeout(function () { el.classList.remove('sim-snapback'); }, 380);
          }
          if (opts.feedback !== false) okRaw(el);
          if (opts.feedback !== false && !el.querySelector(".sim-okmark")) { var mk = document.createElement("span"); mk.className = "sim-okmark"; if (getComputedStyle(el).position === "static") el.style.position = "relative"; el.appendChild(mk); }
        } else {
          if (opts.feedback !== false) noRaw(el);
          snapBack();
        }
      });
    }
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    var ctl = {
      el: el,
      target: null,
      get locked() { return locked; },
      reset: function () { locked = false; state = null; el.removeAttribute('data-locked'); if (ctl.target) { ctl.target.removeAttribute('data-filled'); ctl.target = null; } el.style.cursor = ''; el.classList.remove('sim-dragging', 'sim-ok', 'sim-no'); var mk = el.querySelector(".sim-okmark"); if (mk) mk.remove(); setT(0, 0); },
      lock: function () { locked = true; el.setAttribute('data-locked', ''); },
      destroy: function () {
        destroyed = true;
        el.removeEventListener('pointerdown', down);
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up);
        el.removeEventListener('pointercancel', up);
        clearHover();
      }
    };
    return ctl;
  }

  /* ------------------------------------------------------------------ *
   * 8. Screen manager, per-mount api objects, shell UI
   * ------------------------------------------------------------------ */
  var current = -1;
  var session = null;      // {alive, n, cleanups[]}
  var doneSet = {};

  function meta(n) { return (window.SCREEN_META || [])[n] || { n: n, station: 0, title: '' }; }
  function count() { return Math.max((window.SCREEN_META || []).length, 7); }

  function renderDots() {
    var box = $('#sim-dots'); if (!box) return;
    if (!box.children.length) {
      STATIONS.forEach(function (s) {
        var d = document.createElement('div');
        d.className = 'sim-dot';
        d.setAttribute('data-station', s);
        d.textContent = num(s);
        box.appendChild(d);
      });
    }
    var cur = meta(current).station;
    Array.prototype.forEach.call(box.children, function (d) {
      var s = +d.getAttribute('data-station');
      d.classList.toggle('is-current', s === cur);
      d.classList.toggle('is-done', !!doneSet[s] && s !== cur);
    });
  }

  function markDone(n) {
    var st = meta(n).station;
    if (st) { doneSet[st] = true; store.set('done', Object.keys(doneSet).map(Number)); }
    renderDots();
  }

  function makeApi(sess) {
    function live() { return sess.alive; }
    function track(fn) { sess.cleanups.push(fn); }
    var api = {
      /* --- contract --- */
      say: function (code, opts) { return live() ? sayRaw(code, opts) : Promise.resolve(false); },
      guide: function (el, opts) { if (live()) guideRaw(el, opts); },
      unguide: function () { if (live()) unguideRaw(); },
      ok: function (el, opts) { return live() ? okRaw(el, opts) : Promise.resolve(); },
      no: function (el, opts) { return live() ? noRaw(el, opts) : Promise.resolve(); },
      /* ok(el,{keep:true}) = green + ✔ that stays until the screen ends; reveal(el) = same + «الإجابة الصحيحة» */
      reveal: function (el, opts) { return live() ? revealRaw(el, opts) : Promise.resolve(); },
      unmark: function (el) { dropKept(el); if (isEl(el)) el.classList.remove('sim-ok', 'sim-revealed'); },
      pic: function (paths, attrs) { return pic(paths, attrs); },
      preload: function (p) { return preload(artPath(p)); },
      sprite: function (box, sheet, opts) { return sprite(box, sheet, opts, sess); },
      seq: function (img, srcs, ms) { return seqRaw(img, srcs, ms, sess); },
      frames: frameList,
      fly: function (el, o) { return flyRaw(el, o, sess); },
      hover: function (el, x, y, ms, amp, flip) { return hoverRaw(el, x, y, ms, amp, sess, flip); },
      note: function (on) { var n = $('#sim-note'); if (n) n.hidden = !on; return n; },
      store: store,
      next: function () { if (live()) { markDone(sess.n); go(sess.n + 1); } },
      goto: function (n) { if (live()) go(n); },
      art: function (path) {
        path = String(path || '');
        if (/^(art\/|[a-z]+:|\.{0,2}\/)/i.test(path)) return path;
        return ART_DIR + path;
      },
      drag: function (el, opts) {
        if (!isEl(el)) return null;
        var c = makeDrag(el, opts, sess);
        track(c.destroy);
        return c;
      },
      /* --- helpers (auto-cleaned when the screen unmounts) --- */
      tap: function (el, fn) {
        if (!isEl(el)) return;
        el.setAttribute('data-tap', '');
        var h = function (e) {
          if (!live() || el.classList.contains('sim-dim')) return;
          unlockAudio();
          fn.call(el, e);
        };
        el.addEventListener('click', h);
        track(function () { el.removeEventListener('click', h); });
      },
      on: function (target, type, fn, o) {
        target.addEventListener(type, fn, o);
        track(function () { target.removeEventListener(type, fn, o); });
      },
      timeout: function (fn, ms) {
        var id = setTimeout(function () { if (live()) fn(); }, ms);
        track(function () { clearTimeout(id); });
        return id;
      },
      interval: function (fn, ms) {
        var id = setInterval(function () { if (live()) fn(); }, ms);
        track(function () { clearInterval(id); });
        return id;
      },
      wait: function (ms) {
        return new Promise(function (res) { var id = setTimeout(function () { res(live()); }, ms); track(function () { clearTimeout(id); res(false); }); });
      },
      sfx: function (name) { if (live()) sfx(name); },
      num: num,
      h: function (tag, attrs, kids) {
        var el = document.createElement(tag);
        Object.keys(attrs || {}).forEach(function (k) {
          var v = attrs[k];
          if (k === 'class') el.className = v;
          else if (k === 'text') el.textContent = v;
          else if (k === 'html') el.innerHTML = v;
          else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
          else if (v === true) el.setAttribute(k, '');
          else if (v != null && v !== false) el.setAttribute(k, v);
        });
        toListKids(kids).forEach(function (c) { el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
        return el;
      },
      complete: function () { if (live()) markDone(sess.n); },
      restart: function () { if (live()) { store.clear(); doneSet = {}; go(0); } },
      back: function () { goBack(); },
      alive: function () { return sess.alive; },
      index: sess.n,
      meta: meta(sess.n),
      voiceText: function (code) { return VOICE[code] || ''; },
      voiceMs: function (code) { return readMs(VOICE[code] || '') / SPEED; },
      speed: SPEED,
      unlock: unlockAudio
    };
    return api;
  }
  function toListKids(k) { return k == null ? [] : (Array.isArray(k) ? k : [k]); }

  function goBack() {
    stopVoice();
    if (CFG.bookUrl) { location.href = CFG.bookUrl; return; }
    if (history.length > 1) history.back(); else window.close();
    // A tab the script did not open cannot be closed: tell the pupil what to do.
    setTimeout(function () {
      if (!window.closed) sayRaw('s6close');
    }, 400);
  }

  function fallbackScreen(n) {
    return {
      mount: function (root, api) {
        var box = api.h('div', { class: 'sim-fallback' }, [
          api.h('div', { text: meta(n).title || ('الشاشة ' + num(n)) }),
          api.h('button', { class: 'sim-btn', type: 'button', text: n >= count() - 1 ? 'أعد الرحلة' : 'التالي' })
        ]);
        root.appendChild(box);
        var b = box.querySelector('button');
        api.tap(b, function () { if (n >= count() - 1) api.restart(); else api.next(); });
        api.guide(b);
      },
      unmount: function () {}
    };
  }

  function go(n) {
    n = Math.max(0, Math.min(count() - 1, n | 0));
    var stage = $('#sim-stage');
    // 1. tear down the old screen
    stopVoice();
    unguideRaw();
    dropKept();
    if (session) {
      var old = session;
      old.alive = false;
      try { if (old.screen && old.screen.unmount) old.screen.unmount(); } catch (e) { console.error('[engine] unmount ' + old.n, e); }
      old.cleanups.splice(0).forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
      var oldRoot = old.root;
      if (oldRoot) {
        oldRoot.classList.add('sim-leave');
        setTimeout(function () { oldRoot.remove(); }, 380);
      }
    }
    // 2. build the new one
    current = n;
    var scr = (window.SCREENS || [])[n];
    if (!scr || typeof scr.mount !== 'function') scr = fallbackScreen(n);
    var root = document.createElement('div');
    root.className = 'sim-screen sim-enter sim-s' + n;
    root.setAttribute('data-screen', n);
    stage.appendChild(root);
    session = { alive: true, n: n, screen: scr, root: root, cleanups: [] };
    // 3. shell state
    var m = meta(n);
    var title = $('#sim-title'); if (title) title.textContent = m.station ? ('المحطة ' + num(m.station) + ': ' + m.title) : 'رحلة حبة اللقاح';
    var redo = $('#sim-redo'); if (redo) redo.hidden = !m.station;
    var note = $('#sim-note'); if (note) note.hidden = !(n >= 2 && n <= 5 && store.get('prediction'));
    document.documentElement.setAttribute('data-screen', n);
    setCaption('', false);
    renderDots();
    store.set('screen', n);
    // 4. mount
    try { scr.mount(root, makeApi(session)); }
    catch (e) { console.error('[engine] mount ' + n, e); }
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('sim-enter'); }); });
  }

  function buildShell() {
    var app = $('#sim-app');
    if (!app) { app = document.createElement('div'); app.id = 'sim-app'; document.body.appendChild(app); }
    if (!$('#sim-top')) {
      app.insertAdjacentHTML('afterbegin',
        '<header id="sim-top">' +
          '<div id="sim-title">رحلة حبة اللقاح</div>' +
          '<div id="sim-dots" aria-label="المحطات"></div>' +
          '<div id="sim-note" hidden title="توقعي"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="4" width="27" height="33" rx="4" fill="#FFFDF4" stroke="#205B45" stroke-width="3"/><path d="M13 13h15M13 19h15M13 25h10" stroke="#E9A21A" stroke-width="3" stroke-linecap="round"/><path d="M4 9h6M4 17h6M4 25h6" stroke="#205B45" stroke-width="3" stroke-linecap="round"/></svg><span>توقعي</span></div>' +
          '<button id="sim-redo" type="button" hidden>' + REDO_SVG + '<span>أعد المحطة</span></button>' +
        '</header>');
    }
    if (!$('#sim-stage')) app.insertAdjacentHTML('beforeend', '<main id="sim-stage"></main>');
    if (!$('#sim-caption')) {
      app.insertAdjacentHTML('beforeend',
        '<footer id="sim-caption" class="is-empty">' +
          '<img id="sim-caption-avatar" alt="" src="' + ART_DIR + 'ui/guide_bee.png">' +
          '<div id="sim-caption-text" aria-live="polite"></div>' +
          '<button id="sim-say-again" type="button" aria-label="أعد الجملة">' + SPEAKER_SVG + '</button>' +
        '</footer>');
    }
    if (!$('#sim-guide-layer')) {
      var gl = document.createElement('div'); gl.id = 'sim-guide-layer'; document.body.appendChild(gl);
    }
    var av = $('#sim-caption-avatar');
    if (av) av.addEventListener('error', function () { av.style.display = 'none'; });
    $('#sim-redo').addEventListener('click', function () { unlockAudio(); if (current >= 0) go(current); });
    $('#sim-say-again').addEventListener('click', function () {
      unlockAudio();
      if (!lastCode) return;
      // The replay keeps the screen's pending say() promise alive: it resolves
      // when the replay ends, so a speaker tap never stalls a screen flow.
      var prev = pendingResolve; pendingResolve = null;
      var code = lastCode, opts = lastOpts;
      // Screen 0 shows the welcome as caption only (s0cap); the speaker plays v00.
      if (!hasVoice(code) && !(opts && opts.src) && current === 0) { code = 'v00'; opts = null; }
      sayRaw(code, opts).then(function (v) { if (prev) prev(v); });
    });
  }

  function startIndex() {
    if (CFG.start != null) return CFG.start | 0;
    var m = /(?:^#|[?&]s=)(\d)/.exec(location.hash || '') || /[?&]s=(\d)/.exec(location.search || '');
    return m ? +m[1] : 0;
  }

  function boot() {
    injectBaseCss();
    buildShell();
    (store.get('done', []) || []).forEach(function (s) { doneSet[s] = true; });
    // keyboard-free, tablet-first: block zoom gestures, context menu, text drag
    document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
    document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    document.addEventListener('dragstart', function (e) { e.preventDefault(); });
    document.addEventListener('pointerdown', unlockAudio, true);
    document.addEventListener('touchend', unlockAudio, true);
    window.addEventListener('pagehide', stopVoice);
    go(startIndex());
  }

  /* Engine handle for debugging/tests (screens must use the api passed to mount). */
  window.SIM = {
    VOICE: VOICE,
    played: function () { return PLAYED; },
    missing: function () { return Object.keys(MISSING); },
    version: '1.0.0',
    goto: function (n) { go(n); },
    get current() { return current; },
    store: store,
    unlock: unlockAudio
  };

  injectBaseCss();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 0);
})();
