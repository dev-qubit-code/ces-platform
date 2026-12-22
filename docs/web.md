# توثيق تطبيق الويب (apps/web)

مرجع كامل لموقع الطلاب في منصة CES (جمعية هندسة الحاسوب — جامعة حضرموت). يرافق هذا الملف ملف
[`apps/web/AGENTS.md`](../apps/web/AGENTS.md) المخصص لوكلاء الذكاء الاصطناعي.

---

## 1. نظرة عامة

- `apps/web` هو **الموقع العام للطلاب**: تصفح الاختبارات، الملازم، دليل الطلاب، الأخبار، صفحة عن الجمعية،
  رفع محتوى (اختبار / ملزمة / ملف أعمال)، وإرسال بلاغات.
- لا يوجد تسجيل دخول في الموقع. الإدارة كلها في `apps/dashboard`.
- الواجهة عربية بالكامل و RTL (`<html lang="ar" dir="rtl">`).
- الموقع يعرض المحتوى المعتمد فقط (الاختبارات والملازم ذات `Status = 3`).
- المستودع Monorepo يديره Turborepo، والحزم المشتركة: `@repo/ui`, `@repo/eslint-config`, `@repo/typescript-config`.

---

## 2. التقنيات

| التقنية | الاستخدام |
| --- | --- |
| Next.js 16 (App Router) + React 19 + TypeScript | إطار العمل |
| TanStack Query | جلب البيانات وإدارة الكاش في مكونات العميل |
| Axios | الاتصال بالـ API |
| Tailwind CSS v4 | التنسيق + متغيرات الثيم في `app/globals.css` |
| GSAP + Lenis | الحركة والتمرير (ممنوع Framer Motion) |
| `@repo/ui` (shadcn) | أزرار وشارات وواجهات مشتركة |
| `sonner` | الإشعارات |
| `zod` + `react-hook-form` | النماذج عند الحاجة |
| `@tabler/icons-react` | الأيقونات |

---

## 3. بنية المجلدات

```text
apps/web/
├── app/
│   ├── layout.tsx                 # RTL + الخطوط + SEO + Header/Footer + SeasonalThemeProvider + SeasonalOverlay
│   ├── globals.css                # Tailwind + tokens + أساسيات فقط (~233 سطر)
│   ├── seasonal-themes.css        # نظام الثيمات الموسمية (جديد)
│   ├── page.tsx                   # الرئيسية
│   ├── _sections/                 # أقسام الرئيسية (hero, marquee, board, features, ...)
│   ├── _components/               # مكونات الرئيسية والشريط (home-motion, banner-search, seasonal-*)
│   ├── tests/                     # الاختبارات
│   ├── memoirs/                   # الملازم
│   ├── students/ + [studentId]/   # دليل الطلاب وصفحة الطالب
│   ├── news/ + [newsId]/          # الأخبار وتفاصيل الخبر
│   ├── upload/                    # رفع المحتوى (exam / memoir / portfolio)
│   ├── report/                    # البلاغ
│   ├── about/                     # عن الجمعية
│   ├── error.tsx / not-found.tsx / loading.tsx
├── components/                    # مكونات مشتركة (Header, Footer, BrandBox, Select, Seasonal*)
├── lib/
│   ├── api/                       # طبقة الاتصال بالـ API (كانت apps/web/api سابقًا)
│   ├── seasonal-theme.ts          # كاشف المناسبة
│   ├── seasonal-content.ts        # الرسائل الرسمية للمناسبات
│   ├── env.ts / site.ts / file-view.ts / utils.ts
├── hooks/                         # use-page-params, use-pagination, use-catalog-options
├── providers/react-query.tsx
└── enum/test-status.enum.ts
```

كل مجلد مسار (`app/<route>/`) يتبع:

```text
app/<route>/
├── page.tsx           # Server Component: metadata + تجميع الأقسام
├── loading.tsx        # Skeleton
├── _sections/         # أقسام الصفحة (Banner, Filters, List/Form)
├── _components/       # مكونات خاصة بالصفحة
└── components/        # مكونات عرض (بعض الصفحات القديمة)
```

البادئة `_` لا تُعتبر مسارًا. الصفحات Server Components افتراضيًا، والجزء التفاعلي فقط `'use client'`.

---

## 4. المسارات والربط بالـ API

| الصفحة / المسار | المصدر | الحالة |
| --- | --- | --- |
| `/` | `getAllTestsByServer` + `getAllNotesByServer` (أحدث 4 + عدادات hero) | مربوط (`Status=3`) |
| `/tests` | `GET /tests?Status=3&Search&TestKind&Year&SortColumn&SortDirection` + `GET /tests/years` + `GET /courses` | مربوط |
| `/memoirs` | `GET /notes?Status=3&Search&CourseName&TeacherName&Year&SortColumn&SortDirection` + `GET /courses` + `GET /teachers` | مربوط (الفلترة على الخادم) |
| `/students` | `GET /students-infos?Search&SkillName` + `GET /students-infos/skills` | مربوط |
| `/students/[studentId]` | `GET /students-infos/{id}` (server) | مربوط |
| `/news` | `GET /articles?Search&Page&PageSize` | مربوط |
| `/news/[newsId]` | `GET /articles/{id}` (server) | مربوط (يعرض `thumbnailUrl` إن وجدت) |
| `/upload` | `GET /courses`, `GET /teachers`, `POST /tests`, `POST /notes`, `POST /students-infos` | مربوط |
| `/report` | `POST /reports` | مربوط |
| `/about` | ثابت | لا يحتاج API |

> ملاحظة: رابط الخبر يُقرأ في `articleApiToClient` والمكوّن `news-item.tsx` يستخدم `thumbnailUrl` مع صورة بديلة
> `paper.png` إن كانت فارغة. رفع صورة الغلاف يتم من لوحة التحكم.

---

## 5. طبقة الـ API

### 5.1 الأساس

- `NEXT_PUBLIC_BACKEND_URL` من `lib/env.ts`، وكل المسارات تبدأ بـ `/api/v1` (`VERSION_ONE = 'v1'`).
- الموارد في `lib/api/api-endpoint.ts` (`courses`, `teachers`, `tests`, `notes`, `articles`, `reports`, `students-infos`, ...).
- **لا تنشئ axios instance جديد.** استخدم:

| المثيل | الملف | الاستخدام |
| --- | --- | --- |
| `baseApi` | `lib/api/base-instance.ts` | الأساس + interceptors |
| `clientApi` | `lib/api/client-instance.ts` | مكونات `'use client'` + `queryClient` |
| `serverApi` | `lib/api/server-instance.ts` | Server Components فقط |

- الـ interceptor يعرض `toast.error` لأي خطأ API؛ لا تكرر رسالة الخطأ في النموذج.
- **لماذا `lib/api` وليس `api`؟** على Vercel، أي مجلد باسم `api` في جذر التطبيق يُعامل كدوال Serverless. لذلك نُقل
  المجلد إلى `lib/api` (قرار مثبت).

### 5.2 نمط الـ domain

```text
lib/api/<domain>/
├── api.ts         # دوال الطلب + hooks (useX, useXById, useCreateX, ...)
├── type.ts        # أنواع الطلب والاستجابة كما يعيدها الـ API
├── transform.ts   # تحويل الاستجابة لشكل الواجهة
└── index.ts       # تصدير عام عند الحاجة
```

قواعد:

- `queryKey` بالشكل `['DOMAIN', params]`.
- `invalidateQueries` بعد نجاح أي mutation: `{queryKey: [KEY()[0]], exact: false}`.
- استخدم `select: data => data.data` داخل المكوّن لفك `AxiosResponse`.
- استخدم `placeholderData: prev => prev` في القوائم.
- استجابة القوائم **PagedResult** رغم أن Swagger يعلنها array:

```ts
type TPaginationResponse<T> = {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};
```

### 5.3 عقود الباك اند (مؤكدة بفحص حي على `https://ces-platform.runasp.net`)

- `GET /courses`, `/teachers`, `/tests`, `/notes`, `/articles`, `/students-infos` عامة وترجع PagedResult.
- `GET /tests` يدعم: `Search, Page, PageSize, SortColumn, SortDirection, Status, TestKind, Year`.
  - `TestStatus`: `0` الكل، `1` مرفوض، `2` معلق، `3` معتمد.
  - `TestKind`: `0` شهري، `1` نصفي، `2` نهائي.
- `GET /tests/years` يعيد السنوات المتاحة (مثال: `[1, 1997, ..., 2026]`).
- `GET /notes` يدعم: `Search, Page, PageSize, SortColumn, SortDirection, Status, TeacherName, CourseName, Year`.
  - `NoteStatus`: `0` الكل، `1` مرفوض، `2` معلق، `3` معتمد.
  - الموقع يرسل `Status=3` دائمًا، والفلترة (مادة / دكتور / سنة) والترتيب تُرسل للخادم الآن، والصفحات من الخادم.
  - ملاحظة: القيمة `Status=0` تعني «كل الحالات» وليس «بدون حالة».
- `POST /tests` (رفع اختبار): باراميترات **query**: `CourseId, TeacherId, TestDate (yyyy-MM-dd), kind`،
  والجسم `multipart/form-data` بحقل `File`. (يوجد أيضًا `POST /tests/approved` للإدارة).
- `POST /notes` (رفع ملزمة): باراميترات **query**: `Name, CourseId, TeacherId, Date (yyyy-MM-dd)`،
  والجسم `multipart/form-data` بحقل `File`. (يوجد `POST /notes/approved` للإدارة).
- `POST /students-infos`: JSON `{name, about, major, skills: string[], sources: {name, url}[]}`.
- `GET /students-infos` يدعم `Search, Page, PageSize, SkillName`، و`GET /students-infos/skills` يعيد قائمة المهارات.
- `POST /reports`: JSON `{title, description, priority}`؛ `priority`: `0` منخفض، `1` متوسط، `2` عالي.
- `GET /articles` و`GET /articles/{id}` عامة، وتحتوي `thumbnailUrl` (قد تكون فارغة).
  - رفع/تعديل الخبر من لوحة التحكم فقط: باراميترات query `Title, Description, Date` + حقل multipart اختياري `Thumbnail`.
- معالجة الأخطاء: الـ interceptor يعرض toast؛ النموذج يكتفي بتفريغ الحقول وإظهار النجاح عند النجاح.

---

## 6. جلب البيانات والعرض

- **الصفحات ثابتة (Static Prerender)**: `next build` يظهر `/tests`, `/memoirs`, `/students`, `/news`, `/upload` كـ `○`.
- بسبب ذلك:
  - لا تستخدم `useSearchParams` مباشرة في مسارات ثابتة (يؤخر العرض)؛ استخدم `hooks/use-page-params.ts`
    (يقرأ `window.location.search` بعد التركيب فقط) أو client wrapper يقرأ العنوان (مثل `TestsClient`).
  - `TestsClient.updateParams`: يحدّث الحالة أولًا ثم `router.replace` عبر `queueMicrotask` (وليس داخل updater)
    لتفادي خطأ React: «Cannot update a component (`Router`) while rendering a different component».
  - `SeasonalThemeProvider` يقرأ التاريخ في المتصفح (لا في السيرفر) حتى لا يتجمد الثيم وقت البناء.
- `hooks/use-pagination.tsx`: يربط `AppPagination` مع استجابة PagedResult.
- `hooks/use-catalog-options.tsx`: يحوّل قوائم المواد والدكاترة إلى خيارات Select (تُستخدم في الفلاتر وصفحة الرفع).
- `BannerSearch` (`app/_components/banner-search.tsx`): بحث autocomplete عبر باراميتر `search` في الـ API،
  والتنقل الكامل عبر `window.location.assign` (لا router داخلي).
- `file-view.ts`: تحويل روابط Google Drive المعتمدة إلى `https://drive.google.com/file/d/{id}/view`
  وتوليد رابط المصغرة.

---

## 7. التصميم والواجهة

- ألوان العلامة (الافتراضية): `#1C2A39` (navy)، `#0E4E84` (blue)، `#D4A72C` (gold)، `#EDF5FB` (paper)، `#EEF5FA` (mist).
  - هذه المتغيرات معرفة في `globals.css` داخل كتلة `@theme` **بدون inline** حتى تستخدمها utilities مثل
    `bg-brand-navy` كمرجع `var(--color-brand-navy)` وتتبع الثيم الموسمي.
- الخطوط: `Alexandria` للعربي/اللاتيني و`IBM_Plex_Mono` للأكواد (عبر `next/font`).
- `BrandBox` (`components/brand-box.tsx`): صندوق ببطاقات متنوعة (`default, dark-blue, light-blue, ice-cream, vanilla, purple, light-green, black, list-item`)
  ويحمل `data-brand-box` لتمكين الثيمات من استهداف كل نوع.
- `components/select.tsx`: قائمة منسدلة مكتوبة محليًا (بدون `@repo/ui`) تدعم البحث والتصفية ورسالة «لا توجد نتائج»،
  وتُستخدم في كل قوائم الويب.
- `Header` (`components/header.tsx`): شريط ثابت؛ يعرض أول 6 عناصر في سطح المكتب (`desktopNav = navItems.slice(0, 6)`)،
  والقائمة الكاملة في الجوال. الروابط: الرئيسية، الاختبارات، الملازم، دليل الطلاب، الأخبار، عن الجمعية (+ بلاغ في الجوال).
- `Footer` (`components/footer.tsx`): عنوان رئيسي وعبارة ختامية وكلمة زخرفية تتغير مع المناسبة الموسمية.
- الحركة: GSAP + Lenis فقط. **لا تعدّل `app/_components/home-motion.tsx`** (مسؤول عن حركة الرئيسية المثبتة).
  راعِ `prefers-reduced-motion` (معرفة في `globals.css`).
- RTL: لا تضع `left/right` ثابتة عند الحاجة للاتجاه؛ استخدم `start/end` أو خصائص منطقية.
- التمرير الأفقي للجوال: `overflow-x: hidden` على `html` فقط. لا تضعه على `body` لأنه يحوّل `body` إلى حاوية تمرير
  ويُعطّل `position: sticky` (مشهد «جرّب البحث الآن»).

---

## 8. النظام الموسمي (Seasonal Theme System)

### 8.1 الفكرة

الموقع كامل يتغير شكله ومحتواه الرسمي تلقائيًا حسب التاريخ:

| الثيم | متى يتفعّل |
| --- | --- |
| `ramadan` | هجري — شهر 9 (رمضان كامل) |
| `eid-fitr` | هجري — 1 إلى 5 شوال |
| `eid-adha` | هجري — 9 إلى 13 ذو الحجة (تشمل يوم عرفة) |
| `exams` | ميلادي — 10–31 يناير، 1–31 مايو، 1–30 يونيو (تقريبي) |
| `new-year` | ميلادي — 25 ديسمبر إلى 5 يناير |
| `default` | باقي الأيام (الثيم العادي) |

### 8.2 الكشف والتفعيل

- `lib/seasonal-theme.ts`:
  - `resolveSeasonalTheme(date?)` يحسب التقويم الهجري (أم القرى) عبر `Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura')`
    ثم يفحص النوافذ الميلادية.
  - `themeLabel(theme)` يعيد اسمًا رسميًا: «رمضان المبارك»، «عيد الفطر المبارك»، «عيد الأضحى المبارك»،
    «فترة الاختبارات»، «رأس السنة الميلادية»، «عادي».
- `components/seasonal-theme-provider.tsx`:
  - Client Component يستخدم `useLayoutEffect` ليضبط `document.documentElement.dataset.theme` قبل أول رسم.
  - يوضع في `app/layout.tsx` بجانب `SeasonalOverlay`.
  - لماذا في العميل؟ لأن الصفحات ثابتة البناء، وقراءة التاريخ في السيرفر تجمّد الثيم على تاريخ آخر بناء.
- للاختبار محليًا: من DevTools نفّذ `document.documentElement.setAttribute('data-theme','ramadan')`
  (أو `eid-fitr`, `eid-adha`, `exams`, `new-year`, `default`). لإعادة التحميل الطبيعي أعد تحميل الصفحة.

### 8.3 التصميم: كل ما يتغير مع المناسبة

Tokens على `html[data-theme='<theme>']` في `app/seasonal-themes.css`:

- ألوان العلامة: `--color-brand-navy/blue/gold/paper/mist` (تتغير كلها، فتتبعها كل utilities وشارات Tailwind).
- متغيرات الموسم: `--season-deep`, `--season-bright`, `--season-glow`, `--season-border`, `--season-body-wash`,
  `--season-body-wash-2`, `--season-pattern` (نمط SVG)، `--season-pattern-size`.

مبدأ التصميم: **Tailwind أولًا**. `globals.css` (~233 سطر) للأساسيات فقط (imports، `@theme`، tokens، base، keyframes،
كلاسات runtime، و utilities خلفيات `brand-grid`/`brand-dots`/`hero-grain`)، وكل تنسيق المكونات utilities في TSX.
`seasonal-themes.css` (~208 سطر) قصير ومقصود ولا يحوي إلا:

1. **خلفية الصفحة**: لون الورق + توهجات علوية/سفلية + نمط هندسي/نجوم/سطور خلف كل الصفحات.
2. **Header** (`site-header-shell`) و**Footer** (`site-footer`) + عنوان رئيسي رسمي (`SeasonalFooterHeadline`) + كلمة زخرفية
   (`SeasonalFooterWord`: رمضان / العيد / الأضحى / اختبارات / عام، والافتراضي CES) + تدرج ذهبي للكلمة.
3. **Hero الرئيسية** و**ستارة الدخول**: تدرجات كبيرة بلون الموسم + النمط + زخارف
   (هلال وفوانيس ونجوم/قصاصات/ألعاب نارية/كتب).
4. **مشهد الخاتمة «جرّب البحث الآن»**: أرضية الليل والهالة ولون النص تتبع الثيم.
5. **Keyframes** فقط: `season-twinkle/float/sway/pulse` تُستخدم عبر utilities `animate-twinkle`, `animate-float`, `animate-sway`,
   `animate-soft-pulse` (معرّفة في `@theme` داخل `globals.css`) مع `motion-reduce:animate-none`.

أشياء تتبع الثيم تلقائيًا بدون قواعد موسمية:

- كل utilities الألوان `*-brand-*` (الأزرار، الرقائق، الحدود، الخلفيات).
- اللوحات الداكنة (بطاقة board، لوحة support، upload-cta، بطاقة «من نحن») والشريط المتحرك (bg=`brand-navy`)
  عبر utilities في TSX تستخدم `var(--color-brand-*)` و`var(--season-deep/glow, fallback)`.
- `brand-dots`, `brand-grid`, `hero-grain` عبر utilities في `globals.css` تستخدم متغيرات العلامة.
- `BrandBox` variants وأزرار `website-*` في `packages/ui` عبر utilities العلامة (`from-brand-blue`, `to-brand-gold`, ...).
- البطاقات البيضاء تبقى بيضاء (بدون تلوين موسمي).

مكونات العرض:

- `components/seasonal-overlay.tsx`: طبقة زخرفية ثابتة خلف المحتوى (`fixed z-0`) لكل ثيم:
  - رمضان: نمط نجمة، هلال، فوانيس متأرجحة، نجوم متلألئة، توهجات.
  - العيدان: نمط معينات، قصاصات ملوّنة عائمة، هلال، نجوم.
  - الاختبارات: نمط سطور دفتر، كتاب وقلم عائمان، نقاط ذهبية.
  - رأس السنة: نمط نجوم، ألعاب نارية نابضة.
  - `layout.tsx` يجعل `<main>` و`footer` فوقها (`relative z-10`) وتظل الزخارف ظاهرة في الفراغات.
- `app/_components/seasonal-hero-decor.tsx`: زخارف داخل hero الرئيسية (نفس لغة كل ثيم).
- `app/_components/seasonal-greeting.tsx`: شارة الرسالة الرسمية في hero وبنرات الصفحات الداخلية
  (`location='hero' | 'banner'`).
- `components/seasonal-footer.tsx`: العنوان والكلمة الزخرفية للفوتر.

### 8.4 الرسائل الرسمية — `lib/seasonal-content.ts`

- النبرة **رسمية بالعربية الفصحى** وبأسلوب الجامعة/الجمعية. ممنوع الكلام الفكاهي أو الساخر («كلام أهبل»).
- الأنواع: `SeasonalOccasion = 'ramadan' | 'eid-fitr' | 'eid-adha' | 'exams' | 'new-year'`.
- السياقات: `greeting, hero, banner, late-night, suhoor, pre-iftar, post-iftar, last-ten, progress, empty, welcome, completed, pending`.
- كل رسالة: `{id, occasion, contexts, text}`.
- `pickMessage({occasion, context, location, date})`: اختيار حتمي (deterministic) حسب
  `${YYYY-MM-DD}:${location}:${context}:${occasion}` — تتغير يوميًا/حسب السياق وليس عشوائيًا.
- `getContextualRamadanContext(date)`: سياق رمضان حسب الوقت (السحور 3–5، قبل الإفطار 16–18، بعد الإفطار 19–22،
  آخر الليل 22–3) والعشر الأواخر (اليوم الهجري ≥ 21).
- `themeToOccasion(theme)`: تحويل الثيم إلى مناسبة (أو `null` للثيم العادي).
- `getSeasonalTagline(theme)`: جملة الفوتر الرسمية.
- `getSeasonalWord(theme)`: الكلمة الزخرفية في الفوتر.
- `getMessagesForOccasion(occasion)`: كل رسائل مناسبة (للاستخدام المستقبلي/الاختبار).

**كيف تضيف أو تعدّل؟**

- نص جديد: أضف عنصرًا في مصفوفة المناسبة بالسياقات المناسبة، بنبرة رسمية.
- ثيم/مناسبة جديدة: أضف القيمة في `SeasonalTheme` و`resolveSeasonalTheme` و`themeLabel`، ثم أضف
  `SeasonalOccasion` والعناصر والدوال في `seasonal-content.ts`، ثم block tokens في `seasonal-themes.css`،
  ثم فرعًا في `SeasonalOverlay` و`SeasonalHeroDecor` و`ICONS` في `SeasonalGreeting`.
- لا تعدّل `lib/seasonal-theme.ts` بدون تحديث هذا الملف و`AGENTS.md`.

---

## 9. قرارات SEO والعرض والبناء

- `next.config.ts`: `cacheComponents: false`, `partialPrefetching: false`, `poweredByHeader: false`, `compress: true`.
- صفحات ثابتة + جلب بيانات في العميل لمعظم القوائم (مع Server fetching للرئيسية والصفحات التفصيلية).
- لا مسارات API داخل Next (`app/api`)؛ كل الطلبات تذهب للباك اند عبر axios.
- SEO: metadata لكل صفحة (title/description/keywords/canonical/openGraph/twitter)، `opengraph-image.tsx`,
  `twitter-image.tsx`, JSON-LD (Organization + WebSite + SearchAction) في `layout.tsx`, و`sitemap`/`manifest` في `public`.
- `images.unoptimized` مستخدمة لصور الروابط الخارجية (Drive) حيث تلزم.

---

## 10. الأوامر

```bash
pnpm --filter web dev        # تشغيل محلي
pnpm --filter web lint
pnpm --filter web build
cd apps/web && npx tsc --noEmit
```

---

## 11. محاذير سريعة

- لا تستخدم `@repo/ui`'s Select في الويب؛ استخدم `components/select.tsx`.
- لا تنشئ axios instance؛ استخدم `clientApi` / `serverApi`.
- لا تستعمل `useSearchParams` مباشرة في الصفحات الثابتة (استخدم `usePageParams` / client wrappers).
- لا تلمس `home-motion.tsx` ولا تدخل Framer Motion.
- حافظ على النبرة الرسمية في أي نص موسمي.
- أي تغيير في `globals.css` أو `seasonal-themes.css` يجب أن يحافظ على `prefers-reduced-motion` و RTL.
