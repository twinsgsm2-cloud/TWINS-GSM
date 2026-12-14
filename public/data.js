/* ============================================================
   TWINS GSM — عدّل من هنا فقط
   غيّر الأرقام والروابط والنصوص حسب بياناتك الحقيقية.
   ============================================================ */
window.TWINS_DATA = {
  contact: {
    phoneDisplay: "+20 100 000 0000",           // ✏️ رقمك الظاهر
    whatsapp: "https://wa.me/20100000000?text=" + encodeURIComponent("السلام عليكم، عندي جهاز محتاج صيانة سوفت وير وعايز أتعاون مع TWINS GSM"),
    phone2: "+20 121 288 1889",                  // ✏️ الرقم الثاني
    waGroup: "https://chat.whatsapp.com/GDwfpDIca6z06zbmeMRRRU?mode=gi_t",   // ✏️ لينك جروب واتساب
    email: "hello@twinsgsm.example",             // ✏️ إيميلك
    facebook: "#",                               // ✏️ رابط فيسبوك
    tiktok: "#",                                 // ✏️ رابط تيك توك
    instagram: "#"                               // ✏️ رابط إنستغرام
  },

  stats: [
    { value: "+502", label: "جهاز تم إصلاحه بنجاح" },
    { value: "100%", label: "ضمان على السوفت وير" },
    { value: "99%", label: "حفظ بيانات الجهاز" },
    { value: "2024", label: "سنة خبرة عملية" }
  ],

  services: [
    { icon: "bolt", title: "إحياء الأجهزة العالقة", desc: "حل مشكلة الـ Bootloop والريستارت التلقائي وتفليش الروم الرسمي بأمان تام.", tag: "Bootloop" },
    { icon: "lock", title: "فك الحمايات والأقفال", desc: "تخطي حسابات Google وMi Account وHuawei ID ورموز الشاشة مع الحفظ حيثما أمكن.", tag: "FRP & Locks" },
    { icon: "signal", title: "إصلاح مشاكل الشبكة والـ IMEI", desc: "تشخيص وإصلاح السيريال وفقدان الشبكة وخطوط IMEI للعودة للعمل.", tag: "GSM / IMEI" }
  ],

  steps: [
    { title: "ابعتلنا المشكلة", desc: "صورة أو وصف بسيط لنوع الجهاز والعطل اللي بيظهر." },
    { title: "نشخّص ونحدّد الحل", desc: "نقول لك الحل المتوقع والوقت والتكلفة قبل أي خطوة." },
    { title: "الجهاز يرجع يشتغل", desc: "تنفيذ دقيق واختبار كامل قبل التسليم مع ضمان." }
  ],

  works: [
    { category: "iphone", brand: "iPhone", model: "iPhone XS Max", desc: "passcode + استعادة الجهاز للعمل بدون فقدان البيانات." },
    { category: "samsung", brand: "Samsung", model: "Galaxy A56", desc: "FRP Android 17 — تم التخطي وتفعيل الشبكة." },
    { category: "xiaomi", brand: "Xiaomi", model: "Redmi 12 5G", desc: "إصلاح مشكلة السيريال وإرجاع الجهاز يعمل بنجاح." },
    { category: "iphone", brand: "iPhone", model: "iPhone 11", desc: "Bypass iCloud مع الحفاظ على تشغيل الشبكة." },
    { category: "tablet", brand: "iPad", model: "iPad Air 3", desc: "إزالة iCloud وتفعيل الجهاز من جديد." },
    { category: "samsung", brand: "Samsung", model: "Galaxy Tab A11", desc: "خروج من المنظومة وإعادة ضبط التوجيه." },
    { category: "other", brand: "Realme", model: "Realme Note 50", desc: "إصلاح مشاكل السيريال وIMEI." },
    { category: "other", brand: "Pico", model: "Pico 4 Ultra", desc: "مبرمجة التخطي — جاهزة للشحن لكل المحافظات." },
    { category: "iphone", brand: "iPhone", model: "iPhone 8", desc: "فتح جهاز واستعادة النظام بعد تعليق." }
  ],

  workCategories: [
    { id: "all", label: "كل الأعمال" },
    { id: "iphone", label: "آيفون" },
    { id: "samsung", label: "سامسونج" },
    { id: "xiaomi", label: "شاومي" },
    { id: "tablet", label: "تابلت" },
    { id: "other", label: "أجهزة أخرى" }
  ],

  // الأدوات الحقيقية بتتضاف من لوحة التحكم (Firestore).
  tools: [],

  toolCategories: [
    { id: "all", label: "كل الأدوات" },
    { id: "frp", label: "FRP / أقفال" },
    { id: "network", label: "شبكات / IMEI" },
    { id: "flash", label: "تفليش / إقلاع" }
  ],

  testimonials: [
    { name: "Eesaf", text: "خدمة ممتازة وسريعة ومن الناس المحترمة.", role: "عميل" },
    { name: "Hamza Ali", text: "أخويا بالتوفيق، شغل ممتاز ✅", role: "عميل" },
    { name: "طه الخطيب", text: "عاش يا أخويا، حقيقي بتعب وربنا هيكرمك إن شاء الله 🤍🔥", role: "عميل" },
    { name: "أبو معاذ", text: "بالتوفيق إن شاء الله، أحلى تيم شغال في السوفت وير.", role: "عميل" },
    { name: "Mohamed Mossa", text: "الله ينور وبالتوفيق ❤", role: "عميل" },
    { name: "Amr Saleh", text: "Trusted 10000% — تعاملهم محترم جداً.", role: "عميل" }
  ],

  faqs: [
    { q: "هل إصلاح السوفت وير بيحذف بياناتي؟", a: "في أغلب الحالات بنحافظ على البيانات قدر الإمكان، ولو التفليش ضروري بنقولك قبل أي خطوة وننقل ملفاتك أولاً." },
    { q: "ممكن أصلح جهازي من البيت؟", a: "أيوه، الخدمة عن بُعد بتتم بربط الهاتف بالكمبيوتر عبر كابل USB وبرنامج اتصال آمن، وهنكون معاك طول الوقت." },
    { q: "الضمان بيشمل إيه؟", a: "ضمان على السوفت وير اللي عملناه، ولو رجع نفس العطل خلال مدة الضمان بنراجعه مجاناً." },
    { q: "إزاي أنزل الأدوات من الموقع؟", a: "ادخل قسم الأدوات، دوّر على الأداة اللي محتاجها واضغط زر التحميل. لو في أي استفسار كلّمنا على واتساب." }
  ]
};
