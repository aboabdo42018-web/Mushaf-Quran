مصحف المدينة - تطبيق ويب (PWA) يعمل بدون إنترنت
================================================

الملفات: index.html + style.css + app.js + data.js (نص القرآن وبيانات الصفحات) + fonts/ + sw.js + manifest.webmanifest

أولا: تشغيله على الموبايل (مجانا عبر GitHub Pages)
1) أنشئ مستودعا جديدا على github.com (Public).
2) ارفع محتويات هذا المجلد كلها (وليس المجلد نفسه) إلى المستودع.
3) Settings > Pages > Branch: main > Save.
4) افتح الرابط الذي يظهر (https://اسمك.github.io/اسم-المستودع/) في Chrome على الأندرويد.
5) القائمة (⋮) > "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية". بعد أول فتح يعمل بدون نت.

ثانيا: تحويله إلى APK
الطريقة السهلة: ادخل pwabuilder.com، ألصق رابط التطبيق، اختر Android ثم Download، فتحصل على APK/AAB جاهز.
الطريقة المحلية (Capacitor + Android Studio):
  npm init -y && npm i @capacitor/core @capacitor/cli @capacitor/android
  ضع ملفات التطبيق في مجلد www ثم:
  npx cap init "القرآن الكريم" com.example.mushaf --web-dir www
  npx cap add android && npx cap sync
  npx cap open android   (ثم Build > Build APK في Android Studio)

المصادر: نص القرآن (رواية حفص، رسم عثماني) من حزمة quran-json (CC-BY-4.0)، وبيانات الصفحات والأجزاء والأحزاب والسجدات من حزمة quran-meta (MIT)، وخط Scheherazade New وReem Kufi (SIL OFL).
يُنصح بمراجعة النص مع نسخة مطبوعة معتمدة قبل النشر العام.
