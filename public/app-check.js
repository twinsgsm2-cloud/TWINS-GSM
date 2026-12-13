/* ============================================================
   TWINS GSM — Firebase App Check (reCAPTCHA Enterprise)
   ------------------------------------------------------------
   الحقل الوحيد اللي محتاج تعديل: SITE_KEY
   المفتاح ده عام (مش سري). لو فاضي، الملف مابيعملش أي حاجة.
   لازم يتحمّل بعد firebase-config.js و firebase-app-check-compat.js
   ============================================================ */
(function () {
  "use strict";
  var SITE_KEY = "6LccUkYuAAAAALHU8s1PXZJc50HAMW61n-vMeyU_";

  var cfg = window.TWINS_FIREBASE_CONFIG;
  if (!SITE_KEY || !cfg || !window.firebase || !firebase.appCheck) return;
  try {
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    firebase.appCheck().activate(
      new firebase.appCheck.ReCaptchaEnterpriseProvider(SITE_KEY),
      true // تجديد التوكن أوتوماتيك
    );
  } catch (e) {
    console.warn("App Check:", e && e.message);
  }
})();
