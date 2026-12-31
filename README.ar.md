<div align="center" dir="rtl">

<a href="https://mallouka-motors.netlify.app/ar"><img src="public/og/ar.jpg" width="100%" alt="مالوكا موتورز: محركات مستوردة من أوروبا، نركّبها في ورشتنا"></a>

# مالوكا موتورز

موقع مالوكا موتورز، مستورد محركات ومحل قطع غيار وورشة ميكانيكية في تونس.<br>صفحة واحدة، وثلاث لغات، ورسالة واتساب جاهزة للإرسال.

<a href="README.md">English</a> · <a href="README.fr.md">Français</a> · <strong>العربية</strong>

<p>
  <img alt="Next.js 15.5" src="https://img.shields.io/badge/Next.js-15.5-001c54?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-1550b0?style=flat-square&logo=react&logoColor=white">
  <img alt="TypeScript 5.9" src="https://img.shields.io/badge/TypeScript-5.9-1550b0?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 3.4" src="https://img.shields.io/badge/Tailwind%20CSS-3.4-1550b0?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="next-intl 3.26" src="https://img.shields.io/badge/next--intl-3.26-1550b0?style=flat-square&logo=googletranslate&logoColor=white">
  <img alt="Netlify live" src="https://img.shields.io/badge/Netlify-live-d5071a?style=flat-square&logo=netlify&logoColor=white">
</p>

<strong><a href="https://mallouka-motors.netlify.app/ar">زيارة الموقع</a></strong>

<sub><a href="#عن-المشروع">عن المشروع</a> · <a href="#الشاشات">الشاشات</a> · <a href="#المزايا">المزايا</a> · <a href="#التقنيات">التقنيات</a> · <a href="#بدء-الاستخدام">بدء الاستخدام</a> · <a href="#بنية-المشروع">بنية المشروع</a> · <a href="#تعديل-المحتوى">تعديل المحتوى</a> · <a href="#نظام-التصميم">نظام التصميم</a> · <a href="#النشر-والأمان">النشر والأمان</a> · <a href="#الاتصال">الاتصال</a> · <a href="#المطور-والحقوق">المطور والحقوق</a></sub>

</div>

---

<div dir="rtl">

## عن المشروع

يستورد مالوكا موتورز من أوروبا محركات وعلب سرعات وقطع غيار، ويبيعها في محله ويركّبها في ورشته. وما زال كثير من العملاء يعرفونه باسم **ألو كاس أوتو**.

للموقع هدف واحد: مساعدة صاحب السيارة على طلب القطعة المناسبة. يختار الزائر العلامة ويصف سيارته، فيُفتح واتساب والرسالة مكتوبة مسبقاً.

| السنة | الاسم | ما الذي تغيّر |
| --- | --- | --- |
| 2003 | مرسى كاس | البدايات في خدمات السيارات، في المرسى |
| 2012 | ألو كاس أوتو | اسم جديد وخدمات أكثر لعملاء من كامل تونس |
| 2020 | مالوكا موتورز | عنوانان وعرض متكامل، من القطعة إلى التركيب |

## الشاشات

<p align="center">
  <img src="docs/screenshots/ar/home.webp" width="100%" alt="الصفحة الرئيسية">
  <br><sub>الصفحة الرئيسية</sub>
</p>

<p align="center">
  <img src="docs/screenshots/ar/request.webp" width="100%" alt="نموذج الطلب: 29 علامة ورسالة تُكتب أثناء الإدخال">
  <br><sub>نموذج الطلب: 29 علامة ورسالة تُكتب أثناء الإدخال</sub>
</p>

<p align="center">
  <img src="docs/screenshots/ar/phones.webp" width="100%" alt="على الهاتف: زرّا الاتصال وواتساب في متناول اليد دائماً">
  <br><sub>على الهاتف: زرّا الاتصال وواتساب في متناول اليد دائماً</sub>
</p>

### عندما يحدث خطأ

لكل من العنوان الخاطئ وانقطاع الاتصال وتعطل الصفحة شاشة خاصة. تعرض كل شاشة قطعة سيارة مألوفة، وتشرح ما حدث، وتقترح حلاً.

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="docs/screenshots/ar/404.webp"><img src="docs/screenshots/ar/404.webp" alt="404: الصفحة غير موجودة"></a>
      <br><strong>404: الصفحة غير موجودة</strong><br>الصفر قرص فرامل يدور بالفأرة أو باللمس أو بلوحة المفاتيح.
    </td>
    <td width="33%" valign="top">
      <a href="docs/screenshots/ar/offline.webp"><img src="docs/screenshots/ar/offline.webp" alt="بدون اتصال"></a>
      <br><strong>بدون اتصال</strong><br>بطارية فارغة. يُعاد توصيلها أثناء اختبار الشبكة، ثم تُحمَّل الصفحة.
    </td>
    <td width="33%" valign="top">
      <a href="docs/screenshots/ar/error.webp"><img src="docs/screenshots/ar/error.webp" alt="خطأ"></a>
      <br><strong>خطأ</strong><br>محرك متوقف. اضغط مطولاً على العداد لتسريعه، أو أعد تشغيل الصفحة.
    </td>
  </tr>
</table>

## المزايا

| للزوار | كيف تعمل |
| --- | --- |
| **ثلاث لغات** | الفرنسية افتراضياً، والإنجليزية، والعربية من اليمين إلى اليسار |
| **نموذج الطلب** | يجهّز رسالة واتساب، ولا يحفظ الموقع أي بيانات |
| **المعرض** | 18 صورة وفيديو مع مرشّحات، ولا تُحمَّل الفيديوهات إلا عند فتحها |
| **خرائط عند الطلب** | لا تُحمَّل خرائط Google إلا بعد النقر |
| **يعمل بدون اتصال** | بعد الزيارة الأولى، تُفتح الصفحة الرئيسية من نسخة محفوظة |
| **سهولة الوصول** | استخدام لوحة المفاتيح، وتحديد واضح للعنصر النشط، وعناصر HTML أصلية، واحترام خيار تقليل الحركة |
| **سهل المشاركة** | عناوين وأوصاف وصور معاينة بكل لغة، مع بيانات منظّمة وخريطة للموقع |

نتائج Lighthouse للهاتف على نسخة إنتاج محلية (31 ديسمبر 2026):

| الصفحة | الأداء | سهولة الوصول | أفضل الممارسات | SEO |
| --- | --- | --- | --- | --- |
| الصفحة الرئيسية (FR) | 97 | 100 | 100 | 100 |
| الصفحة الرئيسية (EN) | 100 | 100 | 100 | 100 |
| الصفحة الرئيسية (AR) | 100 | 100 | 100 | 100 |

<sub>تتغير النتائج قليلاً من اختبار إلى آخر. صفحتا 404 وعدم الاتصال مستبعدتان عمداً من محركات البحث.</sub>

## التقنيات

| الطبقة | الأداة | الدور |
| --- | --- | --- |
| إطار العمل | [Next.js](https://nextjs.org) 15.5 (App Router) | صفحات مُعدّة مسبقاً وصور وبيانات وصفية |
| الواجهة | [React](https://react.dev) 19 | المكوّنات |
| اللغة | [TypeScript](https://www.typescriptlang.org) 5.9 | أنواع محددة للمكوّنات والبيانات |
| التنسيق | [Tailwind CSS](https://tailwindcss.com) 3.4 | أصناف مبنية على متغيرات CSS |
| الترجمة | [next-intl](https://next-intl.dev) 3.26 | مسارات ونصوص كل لغة |
| الأيقونات | [Lucide](https://lucide.dev) | أيقونات الواجهة |
| الاستضافة | [Netlify](https://www.netlify.com) | نشر تلقائي عند كل دفع إلى <code dir="ltr">main</code> |

تعتمد الحركات على CSS ومكوّنات React صغيرة، بدون مكتبة للحركة.

</div>

```mermaid
flowchart RL
  A["يفتح الزائر عنواناً"] --> B{"هل يوجد اتصال؟"}
  B -- "لا" --> F["صفحة عدم الاتصال أو نسخة محفوظة"]
  B -- "نعم" --> C{"هل اللغة في العنوان؟"}
  C -- "لا" --> R["تحويل إلى لغة الزائر"]
  R --> C
  C -- "صفحة معروفة" --> D["الصفحة الرئيسية بتلك اللغة"]
  C -- "صفحة غير معروفة" --> E["صفحة 404"]
  classDef page fill:#1550b0,stroke:#001c54,color:#ffffff
  classDef alert fill:#d5071a,stroke:#ad0414,color:#ffffff
  class D page
  class E,F alert
```

<div dir="rtl">

## بدء الاستخدام

تحتاج إلى [Node.js](https://nodejs.org) بالإصدار 20 أو أحدث وإلى npm. لا حاجة إلى متغيرات بيئة أو مفاتيح API.

</div>

```bash
# Get the code
git clone https://github.com/fekikarim/mallouka-landing.git
cd mallouka-landing

# Install the packages
npm install

# Start the development server
npm run dev
```

<div dir="rtl">

افتح [localhost:3000](http://localhost:3000). يحوّلك العنوان إلى <code dir="ltr">/fr</code> أو <code dir="ltr">/en</code> أو <code dir="ltr">/ar</code> حسب متصفحك.

| الأمر | الوظيفة |
| --- | --- |
| <code dir="ltr">npm run dev</code> | خادم التطوير مع التحديث المباشر |
| <code dir="ltr">npm run build</code> | إنشاء نسخة الإنتاج |
| <code dir="ltr">npm run start</code> | تشغيل نسخة الإنتاج |
| <code dir="ltr">npm run lint</code> | فحص الكود باستخدام ESLint |

</div>

> [!NOTE]
> لمشاهدة الشاشات الخاصة محلياً، افتح <code dir="ltr">/ar/offline</code> أو أي عنوان خاطئ مثل <code dir="ltr">/ar/nope</code>. عامل الخدمة (service worker) معطّل على <code dir="ltr">localhost</code>، لذلك اختبر العمل الفعلي بدون اتصال على الموقع المنشور.

<div dir="rtl">

## بنية المشروع

| المسار | المحتوى |
| --- | --- |
| <code dir="ltr">app/[locale]/</code> | التخطيط والصفحة الرئيسية وصفحتا الخطأ وعدم الاتصال لكل لغة |
| <code dir="ltr">app/global-not-found.tsx</code> | صفحة 404 |
| <code dir="ltr">app/global-error.tsx</code> | صفحة الخطأ عند تعطل رأس الصفحة أو تذييلها |
| <code dir="ltr">app/globals.css</code> | متغيرات التصميم وأنماط المكوّنات |
| <code dir="ltr">components/layout/</code> | رأس الصفحة والقائمة والتذييل وشريط الإجراءات |
| <code dir="ltr">components/ui/</code> | النموذج والمعرض والخرائط وشاشات 404 وعدم الاتصال والخطأ |
| <code dir="ltr">sections/</code> | ملف لكل قسم من الصفحة الرئيسية |
| <code dir="ltr">data/</code> | بيانات الاتصال والعلامات والمعرض والفريق |
| <code dir="ltr">messages/</code> | جميع النصوص: <code dir="ltr">fr.json</code> و<code dir="ltr">en.json</code> و<code dir="ltr">ar.json</code> |
| <code dir="ltr">lib/</code> | روابط الاتصال والبيانات الوصفية والمنظّمة |
| <code dir="ltr">public/</code> | الصور والفيديوهات وصور المشاركة وعامل الخدمة |
| <code dir="ltr">docs/screenshots/</code> | لقطات الشاشة المستخدمة في هذه الملفات |
| <code dir="ltr">middleware.ts</code> | تحديد اللغة |
| <code dir="ltr">next.config.js</code> | ترويسات الأمان والصور وإعادة توجيه المسارات |

## تعديل المحتوى

| لتعديل | الملف |
| --- | --- |
| أي نص | <code dir="ltr">messages/fr.json</code> و<code dir="ltr">en.json</code> و<code dir="ltr">ar.json</code>، بالمفاتيح نفسها في الملفات الثلاثة |
| الهاتف والعناوين والأوقات وروابط التواصل | <code dir="ltr">data/company.ts</code> |
| علامات السيارات | <code dir="ltr">data/brands.ts</code>، مع الشعار في <code dir="ltr">public/assets/car-models/</code> |
| الصور والفيديوهات | <code dir="ltr">data/gallery.ts</code>، مع التعليقات تحت <code dir="ltr">gallery.galleryItems</code> في <code dir="ltr">messages/</code> |
| الفريق | <code dir="ltr">data/team.ts</code> |
| الألوان والأحجام والمسافات | المتغيرات في بداية <code dir="ltr">app/globals.css</code> |
| عنوان الموقع | <code dir="ltr">SITE_URL</code> في <code dir="ltr">lib/seo/constants.ts</code> |
| صور المشاركة | <code dir="ltr">public/og/</code> بمقاس 1200 × 630 بكسل. تحفظ شبكات التواصل الصور حسب اسم الملف، لذلك غيّر الاسم وحدّث المسار في <code dir="ltr">lib/seo/metadata.ts</code> |

</div>

> [!IMPORTANT]
> بعد تعديل <code dir="ltr">public/service-worker.js</code>، ارفع الرقم في <code dir="ltr">CACHE_VERSION</code> حتى تحذف المتصفحات نسخها القديمة.

<div dir="rtl">

## نظام التصميم

التصميم مستوحى من الشعار ومن طلاء المبنيين: جدار أبيض وشريط أحمر وقاعدة زرقاء.

| المتغير | القيمة | الاستخدام |
| --- | --- | --- |
| <code dir="ltr">wall</code> | <code dir="ltr">#ffffff</code> | خلفية الصفحة |
| <code dir="ltr">plaster</code> | <code dir="ltr">#f2f5f9</code> | الأقسام المتناوبة |
| <code dir="ltr">navy</code> | <code dir="ltr">#001c54</code> | العناوين والرسومات |
| <code dir="ltr">paint</code> | <code dir="ltr">#1550b0</code> | القاعدة الزرقاء والروابط وإطار التركيز |
| <code dir="ltr">stripe</code> | <code dir="ltr">#d5071a</code> | الزر الرئيسي والشريط الأحمر |
| <code dir="ltr">ink</code> | <code dir="ltr">#0a1733</code> | النص الأساسي |
| <code dir="ltr">muted</code> | <code dir="ltr">#475672</code> | النص الثانوي |

- **الخطوط:** Archivo، وNoto Kufi Arabic للعربية، وكلاهما مستضاف مع الموقع
- **الأشكال:** زوايا بمقدار 6 بكسل، بدون ظلال أو تدرجات
- **الحركة:** الموضع والدوران والشفافية فقط، وليست ضرورية أبداً لاستخدام الصفحة

## النشر والأمان

تبني Netlify الموقع وتنشره عند كل دفع إلى <code dir="ltr">main</code>. قبل الدفع، شغّل:

</div>

```bash
npm run lint
npm run build
```

<div dir="rtl">

- سياسة أمان المحتوى (CSP) وبقية ترويسات الأمان معرّفة في <code dir="ltr">next.config.js</code>.
- لا يحتوي الموقع على قاعدة بيانات أو حسابات أو أدوات تتبع.
- تستخدم صفحة 404 العامة خيار <code dir="ltr">globalNotFound</code> التجريبي في Next.js. تحقق من هذه الصفحة بعد كل تحديث لـ Next.js.

## الاتصال

|  | المحل: محركات وقطع غيار | الورشة الميكانيكية |
| --- | --- | --- |
| **العنوان** | <bdi dir="ltr">Rue Ibn El Jazzar, Bhar Lazreg, La Marsa, Tunis 2046</bdi> | <bdi dir="ltr">Rue Jaber Ibn Hayen, El Bahr, Tunis 2070</bdi> |
| **الاتجاهات** | [فتح الخريطة](https://www.google.com/maps?cid=13034714754443133732) | [فتح الخريطة](https://www.google.com/maps?cid=2047429183524695198) |

|  | الاتصال |
| --- | --- |
| **الهاتف** | [<bdi dir="ltr">+216 24 270 888</bdi>](tel:+21624270888) |
| **واتساب** | [<bdi dir="ltr">+216 44 511 011</bdi>](https://wa.me/21644511011) |
| **البريد الإلكتروني** | [malloukamotors21@gmail.com](mailto:malloukamotors21@gmail.com) |
| **ساعات العمل** | الاثنين إلى الجمعة <bdi dir="ltr">8:30–17:30</bdi>، السبت <bdi dir="ltr">8:30–15:30</bdi>، الأحد مغلق |
| **التواصل الاجتماعي** | [Facebook](https://www.facebook.com/Mallouka.motors) · [Instagram](https://www.instagram.com/Mallouka.motors/) · [TikTok](https://www.tiktok.com/@allo.casse.auto.tn) · [LinkedIn](https://www.linkedin.com/company/mallouka-motors) |

## المطور والحقوق

تصميم وتطوير **Karim Feki**، وهو أيضاً مصمم الهوية البصرية وشعار مالوكا موتورز.

روابط المطور: [GitHub](https://github.com/fekikarim) · [LinkedIn](https://www.linkedin.com/in/karimfeki/) · [Portfolio](https://karimfeki.is-a.dev)

حقوق النشر © 2003–2026 مالوكا موتورز (ألو كاس أوتو سابقاً). جميع الحقوق محفوظة. علامات السيارات وشعاراتها ملك لأصحابها.

<p align="center"><a href="#مالوكا-موتورز">العودة إلى الأعلى</a></p>

</div>
