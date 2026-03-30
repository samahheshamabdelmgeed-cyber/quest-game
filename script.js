const STORAGE_KEY = "quest-game-static-save-v1";

const backgrounds = {
  office: "./assets/scene-office.jpg",
  breach: "./assets/scene-breach.jpg",
  doors: "./assets/scene-doors.jpg",
  server: "./assets/scene-serverroom.jpg",
  war: "./assets/scene-warroom.jpg",
};

const courses = {
  ai: { title: "AI Engineer", icon: "◈", blurb: "تميل لبناء أنظمة تتوقع الخطر قبل ظهوره." },
  backend: { title: "Backend Developer (.NET)", icon: "⌘", blurb: "تدخل مباشرة إلى منطق النظام لإصلاحه من الجذر." },
  soc: { title: "Cybersecurity SOC Analyst", icon: "⛨", blurb: "تقرأ سلوك الهجوم بسرعة وتغلق الثغرات تحت الضغط." },
  powerbi: { title: "Data Analyst With Excel & Power BI", icon: "▣", blurb: "تحوّل الفوضى إلى لوحات واضحة تساعد على القرار." },
  python: { title: "Data Analyst With Python", icon: "λ", blurb: "تلتقط الأنماط وتحب التحليل المؤتمت السريع." },
  devops: { title: "DevOps Engineer", icon: "⇄", blurb: "تفكر في خطوط النشر والبنية التشغيلية واستقرارها." },
  cloud: { title: "Cloud Engineer", icon: "☁", blurb: "توزّع الأحمال وتبني مرونة تمنع الانهيار الكامل." },
  mobile: { title: "Mobile Developer", icon: "◫", blurb: "عينك دائمًا على تجربة المستخدم في التطبيق نفسه." },
  network: { title: "Network Engineer", icon: "◎", blurb: "ترى المسارات والمنافذ والشبكات قبل أي شيء آخر." },
  pm: { title: "Tech Product Manager", icon: "◬", blurb: "تنسق الفرق وتعيد ترتيب الأولويات وسط الفوضى." },
  uiux: { title: "UI/UX Designer", icon: "✦", blurb: "تفكر في ارتباك المستخدم وتعيد صياغة التجربة بصريًا." },
  datacenter: { title: "Data Center", icon: "▤", blurb: "تنجذب إلى الطبقة الفيزيائية والثبات الحقيقي للبنية." },
};

function choice(id, title, detail, icon, next, impact, requiresReady = false, secretOnly = false) {
  return { id, title, detail, icon, next, impact, requiresReady, secretOnly };
}

function hotspot(id, title, detail, icon, impact) {
  return { id, title, detail, icon, impact };
}

function seq(id, title, icon) {
  return { id, title, icon };
}

function decode(id, code, detail, success, impact) {
  return { id, code, detail, success, impact };
}

function role(id, title, icon, detail, impact) {
  return { id, title, icon, detail, impact };
}

function ending(title, subtitle, body, background, icon) {
  return {
    title,
    subtitle,
    kicker: "الخاتمة",
    icon,
    background,
    atmosphere: "النتيجة النهائية ظهرت بناء على سلوكك في المشاهد السابقة.",
    micro: ["النهاية استقرت.", "النتيجة النهائية جاهزة.", "المسار الأنسب ظهر."],
    lines: [body],
    result: true,
    choices: [],
  };
}

const scenes = {
  intro: {
    title: "إنذار منتصف الليل",
    subtitle: "مقر APEX ينهار بصمت",
    kicker: "الخمسة ثواني الأولى",
    icon: "✶",
    background: "office",
    atmosphere: "ضوء متقطع يمر في الجدران وصوت إنذار مكتوم يتصاعد من الأسفل.",
    micro: ["نافذة مشوشة ظهرت ثم اختفت.", "الضوء الأزرق يمر على الحواف.", "نبضة خافتة تضرب الشاشة."],
    lines: [
      "تضيء شاشات الطابق التاسع باللون الأحمر. التنبيهات تتساقط والهواتف لا تتوقف.",
      "صوت مجهول يخترق البث الداخلي: عندكم سبع دقائق قبل أن أفصل المدينة عن بياناتها.",
      "أول قرار لن يحدد فقط ماذا ستفعل، بل سيكشف أي مجال تقني يشبهك فعلًا تحت الضغط."
    ],
    choices: [
      choice("intro-security", "أقفل مسار الاختراق فورًا", "أدخل غرفة المراقبة الرقمية وأبحث عن نقطة الدخول.", "⛨", "breachWall", { score: 10, progress: 8, tension: 6, affinity: { soc: 4, network: 2 } }),
      choice("intro-ui", "أفهم ما الذي يراه المستخدم الآن", "أقتحم الواجهة المصابة قبل أن يتحول الذعر إلى فوضى عامة.", "✦", "breachWall", { score: 9, progress: 8, tension: 5, affinity: { uiux: 4, mobile: 2 } }),
      choice("intro-command", "أجمع الفرق وأفرض أولويات المعركة", "لا أحد سيتحرك بشكل صحيح بدون قائد واضح.", "◬", "breachWall", { score: 9, progress: 8, tension: 4, affinity: { pm: 4, cloud: 1 } }),
    ],
  },
  breachWall: {
    title: "حائط الاختراق",
    subtitle: "اقرأ اللوحة قبل أن تختار",
    kicker: "لا تضغط بعشوائية",
    icon: "◎",
    background: "breach",
    atmosphere: "خريطة حية للكارثة. كل عنصر يومض وكأنه يطلب أن يُفهم لا أن يُضغط فقط.",
    micro: ["رسالة غامضة مرت أعلى الشاشة.", "وميض برتقالي قفز للحافة.", "خيط ضوء مر في الخلفية."],
    lines: [
      "هذه ليست فقرة نصية. إنها لوحة فيها دلائل حقيقية على مكان الهجوم.",
      "إذا فتحت العناصر الصحيحة ستفهم الصورة. إذا اخترت قبل ذلك، ستقرر وأنت أعمى."
    ],
    interaction: {
      type: "hotspots",
      title: "افتح عنصرين على الأقل من اللوحة",
      description: "كل عنصر يضيف فهمًا حقيقيًا ويعدل النتيجة النهائية.",
      min: 2,
      items: [
        hotspot("route", "مسار الشبكة", "يكشف منفذًا قديمًا ما زال مفتوحًا في الطبقة الخارجية.", "◎", { score: 5, progress: 6, tension: -2, affinity: { network: 3, soc: 1 } }),
        hotspot("logs", "سجل الخادم", "توقيع الطلبات المزورة يكرر نمطًا يصلح للتحليل البرمجي.", "λ", { score: 5, progress: 6, affinity: { python: 2, backend: 2 } }),
        hotspot("ui", "طبقة الواجهة", "رسالة الخطأ نفسها تزيد الذعر أكثر من المشكلة الحقيقية.", "✦", { score: 5, progress: 5, affinity: { uiux: 3, mobile: 1 } }),
      ],
    },
    choices: [
      choice("trace", "أتتبع خط التسلل داخل الشبكة", "أريد رؤية الباب الذي دخلوا منه أولًا.", "◎", "forensics", { score: 8, progress: 9, affinity: { network: 3, soc: 1 } }, true),
      choice("repair", "أعزل الطبقة البرمجية المصابة", "لو كان القلب البرمجي مكسورًا فلا فائدة من ملاحقة الظل فقط.", "⌘", "forensics", { score: 8, progress: 9, affinity: { backend: 3, devops: 1 } }, true),
      choice("dashboard", "أبني لوحة فهم واضحة للحادث", "أحتاج صورة مفهومة قبل أي قرار تنفيذي كبير.", "▣", "forensics", { score: 8, progress: 8, affinity: { powerbi: 3, pm: 1 } }, true),
    ],
  },
  forensics: {
    title: "جدار الأدلة",
    subtitle: "رتّب التسلسل الصحيح",
    kicker: "السرعة وحدها لا تكفي",
    icon: "⟡",
    background: "doors",
    atmosphere: "ثلاث خطوات على الطاولة، وخطأ واحد كفيل بأن يجعل الخصم يغيّر مساره.",
    micro: ["عداد خافت ظهر في الزاوية.", "سهم صغير يومض أسفل اللوحة.", "الهواء نفسه يبدو متوترًا."],
    lines: [
      "عليك أن تختار ترتيبًا منطقيًا لا مجرد أوامر قوية.",
      "التجميد ثم التتبع ثم التحليل هو المنطق الذي يفصل المحترف عن المستعجل."
    ],
    interaction: {
      type: "sequence",
      title: "نفّذ سلسلة الرد",
      description: "إذا أخطأت سيرتفع التوتر وتهتز الشاشة.",
      order: ["freeze", "trace", "model"],
      items: [
        seq("freeze", "جمّد خط النشر المشبوه", "⇄"),
        seq("trace", "تتبّع الجلسة المخفية", "⛨"),
        seq("model", "فعّل تحليل الأنماط الذكي", "◈"),
      ],
    },
    choices: [
      choice("decode-way", "أكسر الرسالة المشفرة التالية", "هناك تلميح حقيقي مخفي داخل الضوضاء.", "◈", "decode", { score: 10, progress: 10, affinity: { ai: 3, python: 2 } }, true),
      choice("elevator-way", "أقتحم الطابق المقفل عبر المصعد المعزول", "قد تكون الإجابة في البنية الفيزيائية قبل الرقمية.", "▤", "elevator", { score: 9, progress: 10, tension: 3, affinity: { datacenter: 3, cloud: 1 } }, true),
    ],
  },
  decode: {
    title: "فك الإشارة",
    subtitle: "اختر الرمز الصحيح",
    kicker: "رسالة داخل الضجيج",
    icon: "◈",
    background: "breach",
    atmosphere: "ثلاث نبضات على الحائط. واحدة فقط تحمل الطريق الحقيقي.",
    micro: ["الخط الأوسط يتردد.", "الرمز الأزرق يسطع للحظة.", "نبضة سمعية خافتة مرت."],
    lines: [
      "الخصم ترك شفرة، لكن اثنتين منها طعم للمستعجل.",
      "من يقرأ الأنماط جيدًا سيكتشف الممر السري لاحقًا."
    ],
    interaction: {
      type: "decode",
      title: "اختر الرمز الصحيح",
      description: "اختر رمزًا واحدًا فقط. القرار الصحيح يفتح النهاية السرية.",
      items: [
        decode("gh", "GH-71", "يتكرر بشكل مبالغ داخل السجل المضلل.", false, { score: -3, tension: 6, affinity: { soc: 1 } }),
        decode("ax", "AX-03", "هو الرمز الوحيد الذي ظهر بعد نبضة صامتة.", true, { score: 12, progress: 12, tension: -4, unlockSecret: true, affinity: { ai: 2, cloud: 2 } }),
        decode("sh", "SH-99", "يقود إلى خادم ظل مزيف.", false, { score: -2, tension: 5, affinity: { backend: 1 } }),
      ],
    },
    choices: [
      choice("to-command", "أفتح غرفة القيادة المركزية", "عندي ما يكفي لقيادة الهجوم المضاد.", "◬", "command", { score: 8, progress: 8, affinity: { pm: 2, cloud: 1 } }, true),
      choice("to-vault", "أدخل مباشرة إلى الخزنة الخادمية", "أريد الوصول إلى مصدر الطاقة الرقمية نفسه.", "▤", "serverVault", { score: 9, progress: 9, affinity: { datacenter: 2, cloud: 2 } }, true),
    ],
  },
  elevator: {
    title: "المصعد المغناطيسي",
    subtitle: "اسحب حتى النهاية",
    kicker: "هذا ليس زرًا",
    icon: "▤",
    background: "server",
    atmosphere: "قفل ثقيل يحتاج يدًا ثابتة. التردد في المنتصف يعيد كل شيء إلى الصفر.",
    micro: ["وميض أحمر عند المقبض.", "العداد اهتز للحظة.", "ظل مر خلف الباب."],
    lines: [
      "هذا المشهد يحتاج سحبًا فعليًا، وليس ضغطًا عشوائيًا.",
      "على الهاتف أو اللابتوب، يجب أن تدفع الذراع حتى النهاية لتفتح المسار."
    ],
    interaction: {
      type: "swipe",
      title: "اسحب ذراع الفتح",
      description: "اسحب الذراع أفقيا حتى 90% على الأقل.",
      threshold: 90,
    },
    choices: [
      choice("elevator-vault", "أنزل إلى غرفة الخوادم فورًا", "أريد مواجهة أصل المشكلة من الداخل.", "▤", "serverVault", { score: 10, progress: 10, affinity: { datacenter: 3, cloud: 2 } }, true),
      choice("elevator-command", "أصعد إلى غرفة القيادة أولًا", "قبل النزول أحتاج رؤية تنفيذية واضحة.", "◬", "command", { score: 8, progress: 7, affinity: { pm: 2, devops: 1 } }, true),
    ],
  },
  command: {
    title: "سطح القيادة",
    subtitle: "اختر فريقين فقط",
    kicker: "من تدفعه أولًا؟",
    icon: "◬",
    background: "war",
    atmosphere: "كل الفرق تنظر إليك. لن تستطيع تنشيط الجميع. اختيارك يكشف أين تميل غرائزك.",
    micro: ["أيقونة فريق تومض.", "خط دائري يلتف حول الخريطة.", "بطاقة صغيرة نبضت باللون الأخضر."],
    lines: [
      "يمكنك دعم فريقين فقط في هذه اللحظة.",
      "اختيارك هنا ليس شكليًا؛ هو جزء من تحديد المسار التقني المناسب لك."
    ],
    interaction: {
      type: "roles",
      title: "فعّل فريقين",
      description: "اختر فريقين فقط من اللوحة.",
      min: 2,
      items: [
        role("mobile-team", "فريق تجربة التطبيق", "◫", "يعالج الارتباك والانهيار في التطبيق أمام المستخدم.", { score: 4, progress: 4, affinity: { mobile: 3, uiux: 1 } }),
        role("ops-team", "فريق الحماية والنشر", "⇄", "يثبت النشر ويؤمن البنية التشغيلية.", { score: 5, progress: 5, affinity: { devops: 3, cloud: 1 } }),
        role("data-team", "فريق التحليل العميق", "λ", "يقرأ الأنماط ويحوّل السجلات إلى دلائل.", { score: 5, progress: 4, affinity: { python: 2, powerbi: 2, ai: 1 } }),
        role("shield-team", "فريق الاستجابة الأمنية", "⛨", "يراقب الاختراق ويستبق حركته التالية.", { score: 5, progress: 4, affinity: { soc: 3, network: 1 } }),
      ],
    },
    choices: [
      choice("mirror-way", "أطارد العقل المدبر نفسه", "هناك جهة واحدة تنسق كل هذه الحركات.", "✶", "mirrorCore", { score: 10, progress: 10, affinity: { pm: 2, ai: 1 } }, true),
      choice("vault-way", "أثبت الخوادم ثم أواجه العقل المدبر", "الانتصار يبدأ من تثبيت الأرض أولًا.", "▤", "serverVault", { score: 8, progress: 8, affinity: { cloud: 2, datacenter: 2 } }, true),
    ],
  },
  serverVault: {
    title: "الخزنة الخادمية",
    subtitle: "حرارة مرتفعة ومسارات متفرعة",
    kicker: "أين تنقذ الطاقة؟",
    icon: "▣",
    background: "server",
    atmosphere: "الهواء أثقل هنا، وصوت المراوح يشبه هديرًا مكتومًا يضغط على الصدر.",
    micro: ["شريط حرارة ارتفع ثم هبط.", "وميض أبيض قطع الرفوف.", "ظل غامض تحرك في العمق."],
    lines: [
      "يمكنك إعادة توزيع الأحمال، أو إصلاح المنطق الخلفي، أو تثبيت الرف المعزول.",
      "هذا الاختيار سيكشف إن كنت تفكر كمهندس سحابة أو Backend أو بنية فيزيائية."
    ],
    choices: [
      choice("cloud-route", "أعيد توزيع الأحمال على السحابة المرنة", "أزيل نقطة الفشل الواحدة وأوزع الخدمة بذكاء.", "☁", "ghostProtocol", { score: 12, progress: 13, tension: -3, affinity: { cloud: 4, devops: 2 } }),
      choice("backend-route", "أصلح المنطق الخلفي مباشرة من المصدر", "إذا عاد القلب البرمجي للعمل ستعود بقية الطبقات معه.", "⌘", "ghostProtocol", { score: 12, progress: 13, affinity: { backend: 4, devops: 1 } }),
      choice("rack-route", "أثبت الرف المعزول وأغلق المسار الفيزيائي", "لا يمكن تجاهل الطبقة الحقيقية تحت كل هذه الشاشات.", "▤", "ghostProtocol", { score: 11, progress: 12, affinity: { datacenter: 4, network: 1 } }),
    ],
  },
  ghostProtocol: {
    title: "بروتوكول الشبح",
    subtitle: "السؤال الأخير قبل قلب المرآة",
    kicker: "اختبار الرؤية",
    icon: "✶",
    background: "war",
    atmosphere: "الهدوء هنا غريب. كأن النظام ينتظر جوابًا فلسفيًا لا تقنيًا فقط.",
    micro: ["جملة مخفية ظهرت ثم اختفت.", "صدى بعيد مر على الخلفية.", "شرخ ضوئي صغير فتح ثم أغلق."],
    lines: [
      "تظهر رسالة جديدة: أنتم سريعون... لكن هل فهمتم لماذا انكسر النظام أصلًا؟",
      "يمكنك الرد ببناء كشف أذكى، أو إعادة تصميم التجربة، أو تحويل الفوضى إلى بروتوكول دائم."
    ],
    choices: [
      choice("ghost-ai", "أبني طبقة تتوقع الهجوم قبل أن يبدأ", "الرد الحقيقي لا يأتي بعد الاختراق بل قبله.", "◈", "mirrorCore", { score: 13, progress: 14, affinity: { ai: 4, python: 2 } }),
      choice("ghost-ux", "أعيد تصميم التجربة حتى لا ينهار المستخدم", "التجربة السيئة قد تضاعف أثر الأزمة أكثر من الخطأ نفسه.", "✦", "mirrorCore", { score: 12, progress: 14, affinity: { uiux: 4, mobile: 2 } }),
      choice("ghost-pm", "أحوّل الفوضى إلى بروتوكول عمل دائم", "إذا لم يتعلم الفريق فلن تنتهي الأزمة فعليًا.", "◬", "mirrorCore", { score: 12, progress: 14, affinity: { pm: 4, powerbi: 1 } }),
    ],
  },
  mirrorCore: {
    title: "قلب المرآة",
    subtitle: "النهاية تُصنع الآن",
    kicker: "القرار الأخير",
    icon: "✺",
    background: "breach",
    atmosphere: "واجهة كاملة تنبض ككائن حي. كل اختيار هنا يقود إلى نهاية ومسار مختلف.",
    micro: ["الشاشة انعكست للحظة.", "نبضة قوية مرت في المركز.", "كل الأزرار توهجت دفعة واحدة."],
    lines: [
      "ترى نسخة مرآتية من لوحتك، لكنها تعمل أسرع منك بنصف ثانية.",
      "الشبح يعرض صفقة: إنقاذ كامل، إغلاق حاسم، مطاردة خارج الجدار، أو الممر السري الذي لا يظهر للجميع."
    ],
    choices: [
      choice("end-hero", "أشغّل بروتوكول الإنقاذ الكامل", "خطة أصعب، لكنها تحاول إنقاذ النظام والمستخدمين معًا.", "✶", "endingHero", { score: 18, progress: 20, tension: -8, affinity: { cloud: 1, pm: 1 } }),
      choice("end-sacrifice", "أغلق القلب فورًا وأقبل الخسارة المحدودة", "قرار حاسم ينهي التهديد لكنه يترك أثرًا واضحًا.", "⛨", "endingSacrifice", { score: 12, progress: 16, tension: -2, affinity: { soc: 2, datacenter: 1 } }),
      choice("end-shadow", "أدخل عبر البوابة الرمادية وأطارد الشبح", "لن أكتفي بإنقاذ الداخل؛ أريد المصدر نفسه.", "◎", "endingShadow", { score: 14, progress: 17, tension: 3, affinity: { network: 2, backend: 1 } }),
      choice("end-secret", "أفعّل الممر الخفي AX-03", "هذا الطريق لا يظهر إلا لمن قرأ الإشارة الحقيقية.", "◈", "endingSecret", { score: 25, progress: 25, tension: -10, affinity: { ai: 3, cloud: 1 } }, false, true),
    ],
  },
  endingHero: ending("نهاية الإنقاذ الكامل", "النظام صمد", "تتزامن الطبقات أخيرًا وتعود المدينة إلى التنفس الطبيعي. لم تنقذ النظام فقط، بل كشفت المجال الذي تتحرك فيه بثقة تحت الضغط.", "war", "✶"),
  endingSacrifice: ending("نهاية الإغلاق الحاسم", "التهديد انتهى ولكن بثمن", "أنهيت النزيف بسرعة. القرار كان حادًا وفعّالًا، لكنه ترك أثرًا على بعض البيانات والمسارات.", "doors", "⛨"),
  endingShadow: ending("نهاية المطاردة", "أنت داخل أثر الشبح", "بدل الاكتفاء بإنقاذ الداخل، خرجت وراء الشبكة نفسها. اختياراتك تميل إلى فهم البنية ومطاردة المصدر.", "breach", "◎"),
  endingSecret: ending("النهاية السرية", "لقد قرأت ما لم يره أحد", "AX-03 لم يكن مجرد رمز، بل بابًا إلى طبقة تكشف كيف تتشكل الهجمات قبل وقوعها. هذه النهاية لا يراها إلا من يربط الإشارات ببعضها.", "office", "◈"),
};

let state = loadState() || initialState();
let currentTypingToken = 0;
let audioContext = null;
let ambientStarted = false;

const els = {
  backgroundLayer: document.getElementById("backgroundLayer"),
  flashLayer: document.getElementById("flashLayer"),
  particleField: document.getElementById("particleField"),
  sceneKicker: document.getElementById("sceneKicker"),
  sceneTitle: document.getElementById("sceneTitle"),
  sceneSubtitle: document.getElementById("sceneSubtitle"),
  sceneIcon: document.getElementById("sceneIcon"),
  atmosphereText: document.getElementById("atmosphereText"),
  microEventText: document.getElementById("microEventText"),
  typewriterText: document.getElementById("typewriterText"),
  interactionZone: document.getElementById("interactionZone"),
  choicesZone: document.getElementById("choicesZone"),
  progressBar: document.getElementById("progressBar"),
  tensionBar: document.getElementById("tensionBar"),
  progressValue: document.getElementById("progressValue"),
  tensionValue: document.getElementById("tensionValue"),
  radarCenterIcon: document.getElementById("radarCenterIcon"),
  coursePreview: document.getElementById("coursePreview"),
  restartButton: document.getElementById("restartButton"),
  resumeButton: document.getElementById("resumeButton"),
};

boot();

function boot() {
  createParticles();
  document.body.addEventListener("pointerdown", activateAudio, { once: true });
  els.restartButton.addEventListener("click", restartGame);
  els.resumeButton.addEventListener("click", resumeSavedGame);
  renderCoursePreview();
  renderScene();
}

function initialState() {
  return {
    sceneId: "intro",
    progress: 4,
    tension: 42,
    score: 0,
    unlockedSecret: false,
    affinity: {},
    visited: ["intro"],
    hotspots: [],
    sequence: [],
    decodeDone: false,
    swipeReady: false,
    roles: [],
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderScene() {
  const scene = scenes[state.sceneId];
  resetInteractionProgressIfNeeded(scene);
  saveState();
  els.sceneKicker.textContent = scene.kicker;
  els.sceneTitle.textContent = scene.title;
  els.sceneSubtitle.textContent = scene.subtitle;
  els.sceneIcon.textContent = scene.icon;
  els.radarCenterIcon.textContent = scene.icon;
  els.atmosphereText.textContent = scene.atmosphere;
  els.microEventText.textContent = randomItem(scene.micro);
  els.backgroundLayer.style.backgroundImage = `url("${backgrounds[scene.background]}")`;
  updateMeters();
  renderTypewriter(scene.lines);
  renderInteraction(scene);
  renderChoices(scene);
  renderResumeVisibility();
}

function resetInteractionProgressIfNeeded(scene) {
  if (scene.interaction) return;
  state.hotspots = [];
  state.sequence = [];
  state.decodeDone = false;
  state.swipeReady = false;
  state.roles = [];
}

function renderTypewriter(lines) {
  currentTypingToken += 1;
  const token = currentTypingToken;
  els.typewriterText.innerHTML = "";
  let lineIndex = 0;

  const drawLine = () => {
    if (token !== currentTypingToken || lineIndex >= lines.length) return;
    const line = document.createElement("p");
    line.className = "typewriter-line";
    els.typewriterText.appendChild(line);
    let charIndex = 0;
    const timer = setInterval(() => {
      if (token !== currentTypingToken) {
        clearInterval(timer);
        return;
      }
      charIndex += 1;
      line.textContent = lines[lineIndex].slice(0, charIndex);
      if (charIndex >= lines[lineIndex].length) {
        clearInterval(timer);
        lineIndex += 1;
        setTimeout(drawLine, 80);
      }
    }, 16);
  };

  drawLine();
}

function renderInteraction(scene) {
  if (!scene.interaction) {
    els.interactionZone.classList.add("hidden");
    els.interactionZone.innerHTML = "";
    return;
  }

  els.interactionZone.classList.remove("hidden");
  const shell = document.createElement("div");
  shell.className = "interaction-shell";
  shell.innerHTML = `
    <div class="interaction-header">
      <h3>${scene.interaction.title}</h3>
      <p>${scene.interaction.description}</p>
    </div>
  `;

  if (scene.interaction.type === "hotspots") shell.appendChild(renderHotspots(scene.interaction));
  if (scene.interaction.type === "sequence") shell.appendChild(renderSequence(scene.interaction));
  if (scene.interaction.type === "decode") shell.appendChild(renderDecode(scene.interaction));
  if (scene.interaction.type === "swipe") shell.appendChild(renderSwipe(scene.interaction));
  if (scene.interaction.type === "roles") shell.appendChild(renderRoles(scene.interaction));

  els.interactionZone.innerHTML = "";
  els.interactionZone.appendChild(shell);
}

function renderHotspots(interaction) {
  const grid = document.createElement("div");
  grid.className = "interaction-grid hotspots";
  interaction.items.forEach((item) => {
    const active = state.hotspots.includes(item.id);
    const card = interactionCard(item.icon, item.title, item.detail, active ? "active" : "");
    card.addEventListener("click", () => {
      if (state.hotspots.includes(item.id)) return;
      state.hotspots.push(item.id);
      applyImpact(item.impact);
      playSound("success");
      flash("success");
      renderScene();
    });
    grid.appendChild(card);
  });
  return grid;
}

function renderSequence(interaction) {
  const grid = document.createElement("div");
  grid.className = "interaction-grid sequence";
  interaction.items.forEach((item) => {
    const active = state.sequence.includes(item.id);
    const card = interactionCard(item.icon, item.title, active ? "تم تنفيذها" : "اختر هذه الخطوة إذا كانت التالية منطقيًا.", active ? "active" : "");
    card.addEventListener("click", () => {
      const stepIndex = state.sequence.length;
      const correct = interaction.order[stepIndex] === item.id;
      if (!correct) {
        state.sequence = [];
        applyImpact({ score: -2, tension: 6 });
        playSound("danger");
        flash("danger");
      } else {
        state.sequence.push(item.id);
        applyImpact({ score: 4, progress: 4, tension: -1 });
        playSound("success");
        flash("success");
      }
      renderScene();
    });
    grid.appendChild(card);
  });
  return grid;
}

function renderDecode(interaction) {
  const grid = document.createElement("div");
  grid.className = "interaction-grid decode";
  interaction.items.forEach((item) => {
    const selected = state.decodeDone && state.decodeDone === item.id;
    const card = interactionCard(item.code, item.code, item.detail, selected ? (item.success ? "active" : "failed") : "");
    card.addEventListener("click", () => {
      if (state.decodeDone) return;
      state.decodeDone = item.id;
      applyImpact(item.impact);
      playSound(item.success ? "success" : "danger");
      flash(item.success ? "success" : "danger");
      renderScene();
    });
    grid.appendChild(card);
  });
  return grid;
}

function renderSwipe(interaction) {
  const shell = document.createElement("div");
  shell.className = "swipe-shell";
  shell.innerHTML = `
    <div class="swipe-hint">
      <span>اسحب الذراع حتى النهاية</span>
      <strong>${state.swipeReady ? "مفتوح" : "مغلق"}</strong>
    </div>
    <div class="swipe-track">
      <div class="swipe-fill"></div>
      <div class="swipe-thumb">⟷</div>
    </div>
  `;

  const track = shell.querySelector(".swipe-track");
  const fill = shell.querySelector(".swipe-fill");
  const thumb = shell.querySelector(".swipe-thumb");
  let dragging = false;
  let currentPercent = state.swipeReady ? 96 : 12;

  const paint = () => {
    fill.style.width = `${currentPercent}%`;
    thumb.style.left = `${currentPercent}%`;
  };
  paint();

  const update = (clientX) => {
    const rect = track.getBoundingClientRect();
    currentPercent = Math.max(12, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    paint();
    if (currentPercent >= interaction.threshold && !state.swipeReady) {
      state.swipeReady = true;
      applyImpact({ score: 8, progress: 8, tension: -2 });
      playSound("success");
      flash("success");
      if (navigator.vibrate) navigator.vibrate(18);
      renderScene();
    }
  };

  thumb.addEventListener("pointerdown", () => { dragging = true; playSound("click"); });
  window.addEventListener("pointerup", () => { dragging = false; });
  window.addEventListener("pointermove", (event) => {
    if (!dragging || state.swipeReady) return;
    update(event.clientX);
  });

  return shell;
}

function renderRoles(interaction) {
  const grid = document.createElement("div");
  grid.className = "interaction-grid roles";
  interaction.items.forEach((item) => {
    const active = state.roles.includes(item.id);
    const card = interactionCard(item.icon, item.title, item.detail, active ? "active" : "");
    card.addEventListener("click", () => {
      const exists = state.roles.includes(item.id);
      if (exists) {
        state.roles = state.roles.filter((entry) => entry !== item.id);
      } else {
        state.roles = [...state.roles, item.id].slice(-2);
        applyImpact(item.impact);
        playSound("success");
      }
      renderScene();
    });
    grid.appendChild(card);
  });
  return grid;
}

function interactionCard(icon, title, detail, extraClass) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = `interaction-card ${extraClass}`.trim();
  card.innerHTML = `
    <div class="interaction-top">
      <div class="interaction-icon">${icon}</div>
    </div>
    <h4 class="interaction-title">${title}</h4>
    <p class="interaction-detail">${detail}</p>
  `;
  return card;
}

function renderChoices(scene) {
  els.choicesZone.innerHTML = "";

  if (scene.result) {
    els.choicesZone.appendChild(renderResult());
    return;
  }

  scene.choices
    .filter((item) => !item.secretOnly || state.unlockedSecret)
    .forEach((item) => {
      const ready = isChoiceReady(scene, item);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `choice-card ${ready ? "" : "disabled"}`.trim();
      card.innerHTML = `
        <div class="choice-top">
          <div class="choice-icon">${item.icon}</div>
          <span class="choice-tag">اختيار</span>
        </div>
        <h3 class="choice-title">${item.title}</h3>
        <p class="choice-detail">${item.detail}</p>
      `;

      card.addEventListener("click", () => {
        if (!ready) {
          playSound("danger");
          flash("danger");
          document.querySelector(".scene-panel").classList.add("shake");
          setTimeout(() => document.querySelector(".scene-panel").classList.remove("shake"), 300);
          return;
        }
        playSound("click");
        applyImpact(item.impact);
        state.sceneId = item.next;
        state.visited.push(item.next);
        renderScene();
      });

      els.choicesZone.appendChild(card);
    });
}

function renderResult() {
  const wrapper = document.createElement("div");
  wrapper.className = "result-shell";
  const best = bestCourse();
  wrapper.innerHTML = `
    <div class="result-course">
      <div class="scene-kicker">المجال الأنسب لك</div>
      <h2>${best.title}</h2>
      <p class="choice-detail">${best.blurb}</p>
    </div>
    <div class="result-badges">
      <div class="result-badge">
        <div class="badge-label">السكور</div>
        <div class="badge-value">${state.score}</div>
      </div>
      <div class="result-badge">
        <div class="badge-label">التقدم</div>
        <div class="badge-value">${state.progress}%</div>
      </div>
      <div class="result-badge">
        <div class="badge-label">التوتر النهائي</div>
        <div class="badge-value">${state.tension}%</div>
      </div>
    </div>
  `;
  return wrapper;
}

function bestCourse() {
  const ranked = Object.entries(courses).map(([key, value]) => ({
    value,
    score: state.affinity[key] || 0,
  })).sort((a, b) => b.score - a.score);
  return ranked[0]?.value || courses.pm;
}

function isChoiceReady(scene, item) {
  if (item.secretOnly && !state.unlockedSecret) return false;
  if (!item.requiresReady) return true;
  if (!scene.interaction) return true;
  if (scene.interaction.type === "hotspots") return state.hotspots.length >= scene.interaction.min;
  if (scene.interaction.type === "sequence") return state.sequence.length === scene.interaction.order.length;
  if (scene.interaction.type === "decode") return Boolean(state.decodeDone);
  if (scene.interaction.type === "swipe") return state.swipeReady;
  if (scene.interaction.type === "roles") return state.roles.length >= scene.interaction.min;
  return true;
}

function applyImpact(impact) {
  state.score = clamp(state.score + (impact.score || 0), 0, 999);
  state.progress = clamp(state.progress + (impact.progress || 0), 0, 100);
  state.tension = clamp(state.tension + (impact.tension || 0), 0, 100);
  state.unlockedSecret = state.unlockedSecret || Boolean(impact.unlockSecret);
  if (impact.affinity) {
    Object.entries(impact.affinity).forEach(([key, value]) => {
      state.affinity[key] = (state.affinity[key] || 0) + value;
    });
  }
  saveState();
}

function updateMeters() {
  els.progressBar.style.width = `${state.progress}%`;
  els.tensionBar.style.width = `${state.tension}%`;
  els.progressValue.textContent = `${state.progress}%`;
  els.tensionValue.textContent = `${state.tension}%`;
}

function renderCoursePreview() {
  els.coursePreview.innerHTML = "";
  ["ai", "backend", "soc", "uiux"].forEach((key) => {
    const card = document.createElement("div");
    card.className = "mini-card";
    card.innerHTML = `
      <div class="choice-top">
        <div class="mini-icon">${courses[key].icon}</div>
      </div>
      <h4 class="mini-title">${courses[key].title}</h4>
      <p class="mini-detail">${courses[key].blurb}</p>
    `;
    els.coursePreview.appendChild(card);
  });
}

function restartGame() {
  localStorage.removeItem(STORAGE_KEY);
  state = initialState();
  playSound("click");
  renderScene();
}

function resumeSavedGame() {
  const loaded = loadState();
  if (!loaded) return;
  state = loaded;
  playSound("click");
  renderScene();
}

function renderResumeVisibility() {
  const loaded = loadState();
  const shouldShow = loaded && loaded.sceneId && loaded.sceneId !== "intro" && loaded.sceneId !== state.sceneId;
  els.resumeButton.classList.toggle("hidden", !shouldShow);
}

function flash(kind) {
  els.flashLayer.className = `flash-layer ${kind}`;
}

function createParticles() {
  for (let index = 0; index < 18; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${8 + Math.random() * 10}s`;
    particle.style.animationDelay = `${Math.random() * 4}s`;
    els.particleField.appendChild(particle);
  }
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function activateAudio() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  if (ambientStarted) return;
  ambientStarted = true;
  startAmbient();
}

function playSound(type) {
  if (!audioContext) return;
  if (audioContext.state === "suspended") audioContext.resume();
  if (type === "click") tone(360, 0.08, 0.04, "triangle");
  if (type === "success") {
    tone(420, 0.12, 0.05, "sine");
    tone(650, 0.18, 0.04, "triangle");
  }
  if (type === "danger") {
    tone(150, 0.2, 0.06, "sawtooth");
    tone(90, 0.26, 0.05, "square");
  }
}

function tone(freq, duration, gainValue, type) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.value = freq;
  gain.gain.setValueAtTime(gainValue, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function startAmbient() {
  const gain = audioContext.createGain();
  gain.gain.value = 0.016;
  gain.connect(audioContext.destination);

  const low = audioContext.createOscillator();
  low.type = "sine";
  low.frequency.value = 48;
  const mid = audioContext.createOscillator();
  mid.type = "triangle";
  mid.frequency.value = 118;
  const lfo = audioContext.createOscillator();
  const lfoGain = audioContext.createGain();
  lfo.type = "sine";
  lfo.frequency.value = 0.12;
  lfoGain.gain.value = 20;
  lfo.connect(lfoGain);
  lfoGain.connect(mid.frequency);
  low.connect(gain);
  mid.connect(gain);
  low.start();
  mid.start();
  lfo.start();
}
