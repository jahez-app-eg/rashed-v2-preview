addEventListener("error",function(e){document.documentElement.setAttribute("data-err",e.message+" @ "+e.filename+":"+e.lineno)});
/* RASHED SAID — single CONFIG, then everything reads from it. */
const CONFIG = {
  whatsapp: '201207431172',            // ← Rashed's WhatsApp. Replace here only.
  socials: {
    instagram: 'https://www.instagram.com/rashedsaid0/',
    tiktok: 'https://www.tiktok.com/@rashedsaid',
    facebook: '#'                        // ← real profile URL not supplied yet
  },
  placeholders: { certificate: true, transformations: true, testimonials: true, prices: true }
};

/* ───────── copy ───────── */
const T = {
  en: {
    'brand.sub': 'PERSONAL TRAINING',
    'nav.programs': 'PROGRAMS', 'nav.results': 'RESULTS', 'nav.process': 'PROCESS',
    'nav.pricing': 'PRICING', 'nav.faq': 'FAQ', 'nav.cta': 'BOOK CONSULT',
    'hero.eyebrow': 'PERSONAL TRAINING &middot; ALEXANDRIA',
    'hero.h1a': 'BUILD YOUR <em class="rd">STRONGER</em>',
    'hero.h1b': '<em class="out">SELF.</em>',
    'hero.sub': 'One-to-one coaching built on structure, not guesswork. Training, nutrition and accountability in one written protocol, made for your body and the week you actually live.',
    'hero.cta1': 'BOOK FREE CONSULT', 'hero.cta2': 'VIEW PROGRAMS',
    'hero.cap': 'NASM CERTIFIED',
    'hero.s1t': 'Send a message', 'hero.s1d': 'Tell me your goal and where you are now.',
    'hero.s2t': 'Free assessment', 'hero.s2d': 'We audit training, nutrition and lifestyle.',
    'hero.s3t': 'Your protocol', 'hero.s3d': 'A plan you can hold to, reviewed weekly.',
    'hero.cardLabel': 'TRANSFORMATION', 'hero.cardTitle': 'SAMPLE PLACEHOLDER',
    'hero.cardNote': 'Real client result to be added.',
    'mq': ['NO SHORTCUTS', 'SCIENCE-BASED', '12-WEEK PROTOCOL', 'PROGRESS OVER PERFECTION'],
    'about.eyebrow': '01 / MEET YOUR COACH',
    'about.h2a': 'THE COACH BEHIND', 'about.h2b': 'THE PROTOCOL',
    'about.p1': 'I coach people who are done with random workouts and recycled plans. Every client starts with an honest audit of where they are, then follows a written protocol: training, nutrition, recovery and a weekly check-in.',
    'about.p2': 'No shortcuts, no crash diets, no hype. Structure you can repeat, progress you can measure, and a coach who answers.',
    'about.cred1': 'NASM-CERTIFIED PERSONAL TRAINER', 'about.cred2': 'ONE-TO-ONE &amp; ONLINE COACHING',
    'about.cap': 'COACH RASHED SAID &middot; ALEXANDRIA, EG',
    'about.certLabel': 'CERTIFICATE &mdash; PLACEHOLDER',
    'about.certNote': 'An empty frame, to be replaced with the real certificate. Nothing is claimed here until it is.',
    'goals.eyebrow': '02 / WHAT YOU GET',
    'goals.h2a': 'TRAIN FOR WHAT', 'goals.h2b': 'YOU WANT',
    'goals.intro': 'One protocol, six directions. Your goal picks the emphasis, the programming does the rest.',
    'goals.g1n': 'BUILD MUSCLE', 'goals.g1d': 'Progressive overload, tracked lift by lift.',
    'goals.g2n': 'LOSE FAT', 'goals.g2d': 'A deficit you can hold, not a crash you quit.',
    'goals.g3n': 'STRENGTH', 'goals.g3d': 'Compound-first work built around the big lifts.',
    'goals.g4n': 'PERFORMANCE', 'goals.g4d': 'Power, speed and conditioning for your sport.',
    'goals.g5n': 'MOBILITY', 'goals.g5d': 'Range you keep and joints that stop complaining.',
    'goals.g6n': 'NUTRITION', 'goals.g6d': 'Simple rules, weekly review, no food guilt.',
    'proto.eyebrow': '03 / THE PROTOCOL',
    'proto.h2a': 'HOW THE WORK', 'proto.h2b': 'GETS DONE',
    'proto.sub': 'Four steps, in order, every client. No mystery, no monthly re-invention.',
    'proto.p1t': 'AUDIT &amp; GOALS', 'proto.p1d': 'A full read of training history, nutrition, sleep and schedule. Then one measurable target, not ten vague ones.',
    'proto.p2t': 'THE BUILD', 'proto.p2d': 'Your protocol is written: training split, progression scheme, nutrition targets, all inside the days you actually have.',
    'proto.p3t': 'EXECUTION', 'proto.p3d': 'You train, log and check in weekly. Loads, calories and habits move on real numbers, not guesses.',
    'proto.p4t': 'REFINE &amp; SCALE', 'proto.p4d': 'We re-test at set checkpoints and raise the bar. The plan keeps moving as you do.',
    'res.eyebrow': '04 / TRANSFORMATIONS',
    'res.h2a': 'RESULTS, NOT', 'res.h2b': 'PROMISES',
    'res.before': 'BEFORE', 'res.after': 'AFTER', 'res.frameNote': 'SAMPLE PLACEHOLDER',
    'res.frameNote2': 'SAMPLE PLACEHOLDER', 'res.client': 'CLIENT &mdash; SAMPLE',
    'res.drag': 'DRAG TO COMPARE',
    'res.note': "Sample layout. Real client results will be added here, each with the client's permission. No numbers or photos are invented.",
    'pr.eyebrow': '05 / PACKAGES',
    'pr.h2a': 'PICK YOUR', 'pr.h2b': 'COMMITMENT',
    'pr.demo': 'DEMO PRICES &mdash; TO BE UPDATED',
    'pr.s_dur': '4 WEEKS', 'pr.s_name': 'STARTER', 'pr.s_price': '2,500 <small>EGP</small>',
    'pr.s_f1': 'Written training protocol', 'pr.s_f2': 'Nutrition targets', 'pr.s_f3': 'Weekly check-in', 'pr.s_f4': 'WhatsApp support',
    'pr.p_dur': '12 WEEKS', 'pr.p_name': 'PRO', 'pr.p_price': '4,500 <small>EGP</small>',
    'pr.p_f1': 'Everything in Starter', 'pr.p_f2': 'Full nutrition plan', 'pr.p_f3': 'Weekly video review', 'pr.p_f4': 'Two mid-protocol re-tests', 'pr.p_f5': 'Habit coaching',
    'pr.e_dur': '12 WEEKS +', 'pr.e_name': 'ELITE', 'pr.e_price': '7,000 <small>EGP</small>',
    'pr.e_f1': 'Everything in Pro', 'pr.e_f2': 'Weekly 1:1 call', 'pr.e_f3': 'Same-day message replies', 'pr.e_f4': 'Travel &amp; event programming',
    'pr.pop': 'MOST POPULAR', 'pr.cta': 'START ON WHATSAPP', 'pr.cta2': 'START ON WHATSAPP',
    'te.eyebrow': '06 / TESTIMONIALS',
    'te.h2a': 'WHAT CLIENTS', 'te.h2b': 'SAY',
    'te.empty': 'Client reviews will appear here',
    'te.emptySub': "The structure is ready. Nothing is written in his clients' names until they say it themselves.",
    'fq.eyebrow': '07 / FAQ', 'fq.h2a': 'QUESTIONS,', 'fq.h2b': 'ANSWERED',
    'fq.q1': 'Do I need a gym membership?',
    'fq.a1': 'A gym makes progression easier, but the protocol can be built around a home setup. Tell me what you have and the plan adapts.',
    'fq.q2': 'How long until I see results?',
    'fq.a2': 'Strength and energy usually shift in the first weeks. Visible change depends on your starting point and consistency, so we measure at set checkpoints instead of guessing.',
    'fq.q3': 'Is nutrition included?',
    'fq.a3': 'Yes. You get targets and simple rules, not a banned-food list. If you have a medical condition, clear it with your doctor first.',
    'fq.q4': 'How does the weekly check-in work?',
    'fq.a4': "You send your logs and photos on WhatsApp, I review them, and next week's targets are set from that.",
    'fq.q5': 'Can I train around an injury?',
    'fq.a5': 'Often yes, with adjustments. Anything medical goes through your doctor or physio before we program around it.',
    'cta.eyebrow': '08 / START',
    'cta.h2a': 'READY TO BUILD YOUR', 'cta.h2b': 'STRONGER SELF?',
    'cta.sub': 'One message is enough to start. Tell me the goal and I will tell you the plan.',
    'cta.btn': 'MESSAGE ON WHATSAPP',
    'ftr.tag': 'Personal training, written down.',
    'ftr.rights': '&copy; 2026 Rashed Said',
    'ftr.preview': 'Preview build &middot; placeholders are marked'
  },
  ar: {
    'brand.sub': 'تدريب شخصي',
    'nav.programs': 'البرامج', 'nav.results': 'النتائج', 'nav.process': 'طريقة العمل',
    'nav.pricing': 'الباقات', 'nav.faq': 'أسئلة', 'nav.cta': 'احجز استشارة',
    'hero.eyebrow': 'تدريب شخصي &middot; الإسكندرية',
    'hero.h1a': 'مش مجرد تمرين،',
    'hero.h1b': '<em class="rd">دي بداية</em> <em class="out">نسخة أقوى منك.</em>',
    'hero.sub': 'تدريب فردي مبني على نظام، مش تخمين. تمرين وتغذية ومتابعة في بروتوكول واحد مكتوب، متظبط على جسمك والأسبوع اللي انت عايشه فعلًا.',
    'hero.cta1': 'احجز استشارة مجانية', 'hero.cta2': 'شوف البرامج',
    'hero.cap': 'شهادة NASM',
    'hero.s1t': 'ابعت رسالة', 'hero.s1d': 'قول لي هدفك وانت واقف فين دلوقتي.',
    'hero.s2t': 'تقييم مجاني', 'hero.s2d': 'بنراجع التمرين والتغذية والنوم والوقت المتاح.',
    'hero.s3t': 'بروتوكولك', 'hero.s3d': 'خطة تقدر تكمل عليها، ومراجعة كل أسبوع.',
    'hero.cardLabel': 'تحوّل', 'hero.cardTitle': 'عينة مؤقتة',
    'hero.cardNote': 'نتيجة عميل حقيقية هتتضاف هنا.',
    'mq': ['من غير اختصارات', 'علمي', 'بروتوكول 12 أسبوع', 'التقدم أهم من الكمال'],
    'about.eyebrow': '01 / تعرّف على الكوتش',
    'about.h2a': 'الكوتش اللي ورا', 'about.h2b': 'البروتوكول',
    'about.p1': 'أنا بدرّب ناس خلاص تعبت من التمرين العشوائي والخطط المنسوخة. كل عميل يبدأ بتقييم صادق لوضعه، وبعدها يمشي على بروتوكول مكتوب: تمرين، تغذية، راحة، ومراجعة كل أسبوع.',
    'about.p2': 'مفيش طرق مختصرة، مفيش رجيم قاسي، ومفيش كلام دعاية. نظام تقدر تكرره، وتقدم تقدر تقيسه، وكوتش بيرد عليك.',
    'about.cred1': 'مدرب شخصي معتمد من NASM', 'about.cred2': 'تدريب فردي وأونلاين',
    'about.cap': 'الكابتن راشد سعيد &middot; الإسكندرية',
    'about.certLabel': 'الشهادة &mdash; مكان مؤقت',
    'about.certNote': 'إطار فاضي، هيتحط فيه الشهادة الحقيقية. مفيش أي ادعاء هنا لحد ما تتحط.',
    'goals.eyebrow': '02 / اللي هتاخده',
    'goals.h2a': 'اتمرن عشان', 'goals.h2b': 'اللي انت عايزه',
    'goals.intro': 'بروتوكول واحد، ست اتجاهات. هدفك يحدد التركيز، والبرمجة تعمل الباقي.',
    'goals.g1n': 'بناء عضل', 'goals.g1d': 'زيادة تدريجية محسوبة، تمرين بتمرين.',
    'goals.g2n': 'حرق دهون', 'goals.g2d': 'عجز سعرات تقدر تكمل عليه، مش حمية تقطعها.',
    'goals.g3n': 'قوة', 'goals.g3d': 'برمجة مبنية على التمارين الأساسية الكبيرة.',
    'goals.g4n': 'أداء رياضي', 'goals.g4d': 'قوة انفجارية وسرعة وتحمل لرياضتك.',
    'goals.g5n': 'مرونة', 'goals.g5d': 'مدى حركة تحافظ عليه ومفاصل بطلت تشتكي.',
    'goals.g6n': 'تغذية', 'goals.g6d': 'قواعد بسيطة، مراجعة أسبوعية، ومن غير ذنب أكل.',
    'proto.eyebrow': '03 / البروتوكول',
    'proto.h2a': 'إزاي الشغل', 'proto.h2b': 'بيتعمل',
    'proto.sub': 'أربع خطوات، بالترتيب، مع كل عميل. مفيش أسرار ولا خطة جديدة كل شهر.',
    'proto.p1t': 'تقييم وأهداف', 'proto.p1d': 'مراجعة كاملة لتاريخ التمرين والتغذية والنوم والوقت المتاح. بعدها هدف واحد قابل للقياس، مش عشر أهداف مبهمة.',
    'proto.p2t': 'بناء الخطة', 'proto.p2d': 'بروتوكولك بيتكتب: تقسيم التمرين، طريقة الزيادة، أهداف التغذية، كله جوه الأيام اللي عندك فعلًا.',
    'proto.p3t': 'التنفيذ', 'proto.p3d': 'بتتمرن وتسجل وتبعت كل أسبوع. الأحمال والسعرات والعادات بتتغير على أرقام حقيقية، مش تخمين.',
    'proto.p4t': 'تعديل وتوسيع', 'proto.p4d': 'بنعيد التقييم في نقاط محددة ونرفع السقف. الخطة بتتحرك معاك.',
    'res.eyebrow': '04 / التحولات',
    'res.h2a': 'نتايج، مش', 'res.h2b': 'وعود',
    'res.before': 'قبل', 'res.after': 'بعد', 'res.frameNote': 'عينة مؤقتة',
    'res.frameNote2': 'عينة مؤقتة', 'res.client': 'عميل &mdash; عينة',
    'res.drag': 'اسحب للمقارنة',
    'res.note': 'تخطيط تجريبي. نتايج العملاء الحقيقية هتتحط هنا، كل واحد بموافقته. مفيش أرقام أو صور متألفة.',
    'pr.eyebrow': '05 / الباقات',
    'pr.h2a': 'اختار', 'pr.h2b': 'التزامك',
    'pr.demo': 'أسعار تجريبية &mdash; قابلة للتعديل',
    'pr.s_dur': '4 أسابيع', 'pr.s_name': 'ستارتر', 'pr.s_price': '2,500 <small>ج.م</small>',
    'pr.s_f1': 'بروتوكول تمرين مكتوب', 'pr.s_f2': 'أهداف تغذية', 'pr.s_f3': 'مراجعة أسبوعية', 'pr.s_f4': 'دعم على واتساب',
    'pr.p_dur': '12 أسبوع', 'pr.p_name': 'برو', 'pr.p_price': '4,500 <small>ج.م</small>',
    'pr.p_f1': 'كل حاجة في ستارتر', 'pr.p_f2': 'خطة تغذية كاملة', 'pr.p_f3': 'مراجعة فيديو أسبوعية', 'pr.p_f4': 'تقييمين في نص المدة', 'pr.p_f5': 'متابعة العادات',
    'pr.e_dur': '12 أسبوع +', 'pr.e_name': 'إيليت', 'pr.e_price': '7,000 <small>ج.م</small>',
    'pr.e_f1': 'كل حاجة في برو', 'pr.e_f2': 'كول أسبوعي 1:1', 'pr.e_f3': 'رد على الرسايل في نفس اليوم', 'pr.e_f4': 'برمجة للسفر والمناسبات',
    'pr.pop': 'الأكثر اختيارًا', 'pr.cta': 'ابدأ على واتساب', 'pr.cta2': 'ابدأ على واتساب',
    'te.eyebrow': '06 / آراء العملاء',
    'te.h2a': 'العملاء', 'te.h2b': 'بيقولوا إيه',
    'te.empty': 'آراء العملاء هتظهر هنا',
    'te.emptySub': 'الهيكل جاهز. مفيش كلام مكتوب باسم عميل لحد ما يقوله بنفسه.',
    'fq.eyebrow': '07 / أسئلة', 'fq.h2a': 'أسئلة،', 'fq.h2b': 'وأجوبة',
    'fq.q1': 'محتاج جيم؟',
    'fq.a1': 'الجيم يسهّل التقدم، بس البروتوكول ممكن يتبني على تمرين البيت. قول لي عندك إيه والخطة تتظبط.',
    'fq.q2': 'أشوف نتيجة بعد قد إيه؟',
    'fq.a2': 'القوة والطاقة غالبًا بتتغير في أول أسابيع. التغيير الظاهر بيعتمد على نقطة البداية والانتظام، فبنقيس في نقاط محددة بدل التخمين.',
    'fq.q3': 'التغذية ضمن الباقة؟',
    'fq.a3': 'أيوه. بتاخد أهداف وقواعد بسيطة، مش قايمة أكل ممنوع. لو عندك حالة صحية، راجع دكتورك الأول.',
    'fq.q4': 'المراجعة الأسبوعية بتشتغل إزاي؟',
    'fq.a4': 'بتبعت سجلاتك وصورك على واتساب، أنا براجعهم، وأهداف الأسبوع اللي بعده بتتحدد على أساسهم.',
    'fq.q5': 'أقدر أتمرن مع إصابة؟',
    'fq.a5': 'غالبًا أيوه، مع تعديلات. أي حاجة طبية بتمر على دكتورك أو أخصائي العلاج الأول.',
    'cta.eyebrow': '08 / ابدأ',
    'cta.h2a': 'جاهز تبني', 'cta.h2b': 'نسختك الأقوى؟',
    'cta.sub': 'رسالة واحدة كفاية تبدأ. قول لي الهدف وأنا أقولك الخطة.',
    'cta.btn': 'كلمني على واتساب',
    'ftr.tag': 'تدريب شخصي، مكتوب بالتفصيل.',
    'ftr.rights': '&copy; 2026 راشد سعيد',
    'ftr.preview': 'نسخة معاينة &middot; الأماكن المؤقتة معلّمة'
  }
};

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const params = new URLSearchParams(location.search);
if (params.get('flat') !== null) document.documentElement.classList.add('flat');

let LANG = 'en';

/* ───────── language ───────── */
function applyLang(lang) {
  LANG = lang;
  const dict = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-t]').forEach(el => {
    const k = el.getAttribute('data-t');
    if (dict[k] != null) el.innerHTML = dict[k];
  });
  $('#langBtn').textContent = lang === 'ar' ? 'EN' : 'AR';
  document.title = lang === 'ar' ? 'راشد سعيد — تدريب شخصي' : 'Rashed Said — Personal Training';
  buildMarquee();
  setLinks();
}

function buildMarquee() {
  const words = T[LANG].mq;
  const track = $('#mqTrack');
  track.innerHTML = '';
  for (let set = 0; set < 2; set++) {
    words.forEach(w => {
      const s = document.createElement('span');
      s.textContent = w;
      track.appendChild(s);
    });
  }
}

function waLink(pkg) {
  const msg = LANG === 'ar'
    ? `أهلًا كوتش راشد، عايز أبدأ${pkg ? ' — مهتم بباقة ' + pkg : ''}.`
    : `Hi Coach Rashed, I want to start${pkg ? " — I'm interested in the " + pkg + " package" : ""}.`;
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
}

function setLinks() {
  const base = waLink();
  ['#waMain', '#waFloat', '#waSocial'].forEach(sel => {
    const el = $(sel);
    if (el) { el.href = base; el.target = '_blank'; el.rel = 'noopener'; }
  });
  $$('.plan').forEach(plan => {
    const name = plan.querySelector('h3') ? plan.querySelector('h3').textContent.trim() : '';
    const btn = plan.querySelector('.btn-block');
    if (btn) { btn.href = waLink(name); btn.target = '_blank'; btn.rel = 'noopener'; }
  });
  const ig = $('#igSocial'), fb = $('#fbSocial'), tt = $('#ttSocial');
  if (ig) ig.href = CONFIG.socials.instagram;
  if (tt) tt.href = CONFIG.socials.tiktok;
  if (fb) {
    if (CONFIG.socials.facebook && CONFIG.socials.facebook !== '#') fb.href = CONFIG.socials.facebook;
    else { fb.href = '#'; fb.setAttribute('aria-disabled', 'true'); fb.title = 'Facebook link pending'; }
  }
}

/* ───────── intro (approved animation) ───────── */
const introEl = $('#intro'), curtain = $('#curtain'), markFly = $('#markFly');
const sq = $('#sq'), tR = $('#tR'), tS = $('#tS'), bar = $('#bar');
const iname = $('#iname'), itag = $('#itag'), igrid = $('#igrid'), iglow = $('#iglow');

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => cl((t - a) / (b - a));
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eo = x => 1 - Math.pow(1 - x, 3);
const eoi = x => x * x * (3 - 2 * x);

const NAME = 'COACH RASHED';
[...NAME].forEach(ch => {
  const c = document.createElement('span');
  if (ch === ' ') { c.className = 'sp'; }
  else { c.className = 'c'; c.innerHTML = '<b>' + ch + '</b>'; }
  iname.appendChild(c);
});
const CH = $$('.c b', iname);

const DRAW_END = 2.9, FLY_START = 2.95, FLY_END = 3.9;
let isNow = 1, startPos = { x: 0, y: 0, s: 1 }, endPos = { x: 0, y: 0, s: 1 };
let tRlen = 0, tSlen = 0, raf = 0, startedAt = 0, finished = false;

function measure() {
  isNow = Math.max(innerWidth / 1920, innerHeight / 1080);
  document.documentElement.style.setProperty('--is', isNow.toFixed(4));
  const s = 120 * isNow;
  startPos = { x: (innerWidth - s) / 2, y: innerHeight / 2 - 160 * isNow, s: isNow };
  const r = $('#brandMark').getBoundingClientRect();
  endPos = { x: r.left, y: r.top, s: r.width / 120 };
}

function render(t) {
  igrid.style.opacity = eoi(seg(t, 0, .5)) * .9;
  iglow.style.opacity = eoi(seg(t, 0, .7)) * (.6 + .4 * eoi(seg(t, .35, 1.15))) * (1 - eoi(seg(t, 2.6, 3.0)) * .5);
  sq.style.strokeDashoffset = 1 - eio(seg(t, .35, .95));
  tR.style.strokeDashoffset = tRlen * (1 - eio(seg(t, .75, 1.1)));
  tS.style.strokeDashoffset = tSlen * (1 - eio(seg(t, .9, 1.25)));
  const fl = eoi(seg(t, 1.1, 1.35));
  tR.style.fillOpacity = fl; tS.style.fillOpacity = fl;
  const bw = 60 * eio(seg(t, 1.15, 1.4));
  bar.setAttribute('x', 120 - bw); bar.setAttribute('width', bw);
  CH.forEach((b, i) => {
    const k = eio(seg(t, 1.0 + i * .045, 1.45 + i * .045));
    b.style.transform = `translateY(${(1 - k) * 100}%)`;
  });
  itag.style.opacity = eoi(seg(t, 1.6, 1.95));

  const c = eio(seg(t, DRAW_END, 3.75));
  curtain.style.transform = `translateY(${-c * 100}%)`;

  const p = eio(seg(t, FLY_START, FLY_END));
  const x = startPos.x + (endPos.x - startPos.x) * p;
  const y = startPos.y + (endPos.y - startPos.y) * p;
  const s = startPos.s * Math.pow(endPos.s / startPos.s, p);
  markFly.style.transform = `translate(${x}px,${y}px) scale(${s})`;

  if (t >= FLY_START && !document.body.classList.contains('intro-done')) startSite();
  if (t >= FLY_END && !finished) finishIntro();
}

function finishIntro() {
  finished = true;
  cancelAnimationFrame(raf);
  markFly.style.display = 'none';
  introEl.style.display = 'none';
  document.documentElement.classList.remove('lock');
  try { sessionStorage.setItem('rs-intro', '1'); } catch (e) {}
  measure();
  onScroll();
}

function startSite() {
  document.body.classList.add('intro-done');
  revealInit();
}

function skipIntro() {
  introEl.style.display = 'none';
  markFly.style.display = 'none';
  document.documentElement.classList.remove('lock');
  document.body.classList.add('intro-done');
  revealInit();
  onScroll();
  finished = true;
}

function runIntro() {
  document.documentElement.classList.add('lock');
  measure();
  // stroke lengths, as in the approved file
  const bbR = tR.getBBox(), bbS = tS.getBBox();
  tRlen = 2 * (bbR.width + bbR.height);
  tSlen = 2 * (bbS.width + bbS.height);
  tR.style.strokeDasharray = tRlen; tS.style.strokeDasharray = tSlen;

  const frozen = params.get('intro');
  if (frozen !== null) { render(parseFloat(frozen) || 0); return; }
  if (params.get('nointro') !== null) { skipIntro(); return; }

  introEl.addEventListener('pointerdown', () => { if (!finished) finishIntro(); });
  startedAt = performance.now();
  const tick = now => {
    const t = (now - startedAt) / 1000;
    render(t);
    if (!finished) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
}

/* ───────── reveal / count-up ───────── */
let revealed = false;
function revealInit() {
  if (revealed) return;
  revealed = true;
  if (RM) { $$('.rv').forEach(el => el.classList.add('in')); $$('.sn,.gn').forEach(countUp); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      $$('.sn,.gn', e.target).forEach(countUp);
      if (/sn|gn/.test(e.target.className)) countUp(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));
  setTimeout(() => $$('.hero .rv').forEach(el => el.classList.add('in')), 60);
}

function countUp(el) {
  const target = parseInt(el.textContent, 10);
  if (!target || el.dataset.counted) return;
  el.dataset.counted = '1';
  const dur = 700, t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / dur);
    el.textContent = String(Math.round(target * eio(k))).padStart(2, '0');
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ───────── header, parallax, float button ───────── */
const hdr = $('#hdr'), heroImg = $('#heroImg'), heroEl = $('.hero'), waFloat = $('#waFloat');
let heroH = 600;
function onScroll() {
  const y = scrollY;
  hdr.classList.toggle('solid', y > heroH * .72);
  waFloat.classList.toggle('show', y > heroH * .55);
  if (FINE && !RM && heroImg && y < heroH * 1.2) heroImg.style.transform = `translate3d(0,${y * .07}px,0)`;
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', () => {
  heroH = heroEl.offsetHeight;
  if (introEl.style.display !== 'none' && !finished) measure();
}, { passive: true });

/* ───────── nav, accordion ───────── */
const nav = $('#nav'), burger = $('#burger');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
});
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
}));

$$('.acc-item').forEach(item => {
  const btn = item.querySelector('button'), body = item.querySelector('.acc-body');
  btn.addEventListener('click', () => {
    const open = item.classList.contains('open');
    $$('.acc-item').forEach(o => {
      o.classList.remove('open');
      o.querySelector('button').setAttribute('aria-expanded', 'false');
      o.querySelector('.acc-body').style.height = '0px';
    });
    if (!open) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      body.style.height = body.scrollHeight + 'px';
    }
  });
});

/* ───────── before / after ───────── */
(function () {
  const ba = $('#ba'), barEl = $('#baBar');
  if (!ba) return;
  let dragging = false;
  const setP = (clientX) => {
    const r = ba.getBoundingClientRect();
    const p = cl((clientX - r.left) / r.width) * 100;
    ba.style.setProperty('--p', p + '%');
    barEl.setAttribute('aria-valuenow', Math.round(p));
  };
  ba.addEventListener('pointerdown', e => { dragging = true; setP(e.clientX); ba.setPointerCapture(e.pointerId); });
  ba.addEventListener('pointermove', e => { if (dragging) setP(e.clientX); });
  ['pointerup', 'pointercancel'].forEach(ev => ba.addEventListener(ev, () => dragging = false));
  barEl.addEventListener('keydown', e => {
    const cur = parseFloat(getComputedStyle(ba).getPropertyValue('--p')) || 50;
    let p = cur;
    if (e.key === 'ArrowLeft') p = cur - 4;
    if (e.key === 'ArrowRight') p = cur + 4;
    if (e.key === 'Home') p = 0;
    if (e.key === 'End') p = 100;
    if (p !== cur) { e.preventDefault(); ba.style.setProperty('--p', cl(p / 100) * 100 + '%'); barEl.setAttribute('aria-valuenow', Math.round(cl(p / 100) * 100)); }
  });
})();

/* ───────── tilt, magnet, cursor ───────── */
if (FINE && !RM) {
  $$('[data-tilt]').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(760px) rotateY(${dx * 5}deg) rotateX(${-dy * 5}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
  $$('[data-magnet]').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
      btn.style.transform = `translate(${dx * 8}px,${dy * 6}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });

  const dot = $('#curDot'), ring = $('#curRing');
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  document.body.classList.add('cursor-on');
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    const hot = e.target.closest('a,button,[data-tilt],.ba');
    ring.classList.toggle('hot', !!hot);
  }, { passive: true });
  (function loop() {
    rx += (mx - rx) * .16; ry += (my - ry) * .16;
    ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
}

/* ───────── language button ───────── */
$('#langBtn').addEventListener('click', () => applyLang(LANG === 'en' ? 'ar' : 'en'));

/* ───────── boot ───────── */
applyLang('en');
heroH = heroEl.offsetHeight;
onScroll();
const seen = (() => { try { return sessionStorage.getItem('rs-intro') === '1'; } catch (e) { return false; } })();
if (RM || seen) skipIntro(); else runIntro();
addEventListener('load', () => { heroH = heroEl.offsetHeight; });
