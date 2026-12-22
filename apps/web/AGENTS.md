# Web Agent Guide — apps/web

> مرجع سريع لوكلاء الذكاء الاصطناعي والمطورين داخل `apps/web` (موقع الطلاب).
> التوثيق الكامل: [`docs/web.md`](../../docs/web.md). اقرأ هذا الملف قبل أي تعديل وحدّثه عند تغيير معماري.

## 1. الهوية والنطاق

- `apps/web` = **الموقع العام** لمنصة CES (جمعية هندسة الحاسوب — جامعة حضرموت). عربي بالكامل وRTL (`dir="rtl"`).
- لا تسجيل دخول ولا إدارة هنا؛ لوحة التحكم في `apps/dashboard`.
- الموقع يعرض **المعتمد فقط**: اختبارات وملازم بـ `Status = 3`.
- صفحات ثابتة (Static Prerender) + جلب بيانات من العميل، مع Server fetching للرئيسية والصفحات التفصيلية.

## 2. التقنيات والقرارات المثبتة

- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4.
- TanStack Query + Axios + `sonner` + `zod`/`react-hook-form` + `@tabler/icons-react` + `@repo/ui`.
- **الحركة: GSAP + Lenis فقط. ممنوع Framer Motion.**
- **ممنوع تعديل `app/_components/home-motion.tsx`** (يتحكم بحركة الرئيسية المثبتة).
- `next.config.ts`: `cacheComponents: false`, `partialPrefetching: false`, `poweredByHeader: false`.
- **`lib/api` وليس `api`**: على Vercel أي مجلد `api` في جذر التطبيق يصبح Serverless، لذا كل طبقة الـ API في `lib/api`.
- لا مسارات API داخل Next؛ كل الطلبات تذهب مباشرة للباك اند عبر axios.

## 3. خريطة المجلدات

```text
app/
  layout.tsx          # RTL + خطوط + SEO + JSON-LD + Header/Footer + SeasonalThemeProvider + SeasonalOverlay
  globals.css         # Tailwind + متغيرات عامة (بدون كتلة الثيمات الموسمية)
  seasonal-themes.css # نظام الثيمات الموسمية
  page.tsx            # الرئيسية (_sections + _components)
  tests/ memoirs/ students/ students/[studentId]/ news/ news/[newsId]/ upload/ report/ about/
  _components/        # home-motion (لا تلمسه), banner-search, seasonal-greeting, seasonal-hero-decor, ...
components/           # Header, Footer, BrandBox, Select, SeasonalOverlay/Provider, seasonal-footer
lib/
  api/                # base/client/server instances + domains (api.ts, type.ts, transform.ts, index.ts)
  seasonal-theme.ts   # كاشف المناسبة (Hijri + نوافذ ميلادية)
  seasonal-content.ts # الرسائل الرسمية + tagline + word
  env.ts site.ts file-view.ts utils.ts
hooks/                # use-page-params, use-pagination, use-catalog-options
providers/react-query.tsx
enum/test-status.enum.ts
```

- البادئة `_` لا تُعتبر مسارًا. الصفحات Server Components، والتفاعلي فقط `'use client'`.
- كل مجلد مسار: `page.tsx` + `loading.tsx` + `_sections/` + `_components/` (+ `_constants`, `_types`, `_lib`).

## 4. طبقة الـ API — قواعد ثابتة

- `NEXT_PUBLIC_BACKEND_URL` من `lib/env.ts`؛ كل المسارات `${VERSION_ONE}/${RESOURCE}` (`v1`)، والموارد في `lib/api/api-endpoint.ts`.
- **لا تنشئ axios instance جديد.** استخدم `clientApi` (مكونات العميل + `queryClient`) أو `serverApi` (Server Components).
- الـ interceptor يعرض `toast.error` لكل خطأ API؛ لا تكرر رسالة الخطأ في النموذج.
- `queryKey` بالشكل `['DOMAIN', params]`، وبعد أي mutation: `invalidateQueries({queryKey: [KEY()[0]], exact: false})`.
- `select: data => data.data` لفك `AxiosResponse`، و`placeholderData: prev => prev` في القوائم.
- استجابة القوائم **PagedResult** رغم أن Swagger يعلنها array:
  `{items, totalCount, currentPage, pageSize, totalPages, hasPreviousPage, hasNextPage}`.

### العقود الحية (https://ces-platform.runasp.net)

| العملية | التفاصيل |
| --- | --- |
| `GET /courses`, `/teachers`, `/tests`, `/notes`, `/articles`, `/students-infos` | عامة، PagedResult |
| `GET /tests` | params: `Search, Page, PageSize, SortColumn, SortDirection, Status, TestKind, Year` — `TestStatus`: 0 الكل، 1 مرفوض، 2 معلق، 3 معتمد — `TestKind`: 0 شهري، 1 نصفي، 2 نهائي |
| `GET /tests/years` | قائمة السنوات المتاحة |
| `GET /notes` | params: `Search, Page, PageSize, SortColumn, SortDirection, Status, TeacherName, CourseName, Year` — `NoteStatus`: 0 الكل، 1 مرفوض، 2 معلق، 3 معتمد |
| `POST /tests` | query: `CourseId, TeacherId, TestDate, kind` + multipart `File` (الإدارة تستخدم `/tests/approved`) |
| `POST /notes` | query: `Name, CourseId, TeacherId, Date` + multipart `File` (الإدارة تستخدم `/notes/approved`) |
| `POST /students-infos` | JSON `{name, about, major, skills: string[], sources: {name, url}[]}` |
| `GET /students-infos` | params: `Search, Page, PageSize, SkillName` + `GET /students-infos/skills` |
| `POST /reports` | JSON `{title, description, priority}` — priority: 0 منخفض، 1 متوسط، 2 عالي |
| `GET /articles`, `GET /articles/{id}` | عامة؛ الحقل `thumbnailUrl` (قد يكون فارغًا)؛ الرفع/التعديل من اللوحة فقط |

- **الملازم**: `lib/api/notes/api.ts` يرسل الآن `Status=3` + `CourseName/TeacherName/Year/SortColumn/SortDirection` للخادم
  والباجينيشن من الخادم (لا تجلب كل الصفحات وتفلتر محليًا). القيمة `Status=0` تعني «كل الحالات».
- **الاختبارات**: filters / sort / Status كلها تُرسل للخادم.
- **الطلاب**: فلترة التقنية عبر `SkillName` من الخادم.
- **الأخبار**: صفحة الخبر تعرض `thumbnailUrl` إن وُجدت (fallback: `paper.png`).

## 5. العرض والتفاعل

- **لا تستخدم `useSearchParams` مباشرة** في الصفحات الثابتة (يؤخر العرض)؛ استخدم `hooks/use-page-params.ts`
  (يقرأ `window.location.search` بعد التركيب) أو client wrapper يقرأ العنوان (مثل `TestsClient`).
- `TestsClient.updateParams`: تحديث الحالة أولًا ثم `router.replace` عبر `queueMicrotask` خارج الـ updater
  (لتجنب «Cannot update a component (`Router`) while rendering a different component»).
- `hooks/use-pagination.tsx` لربط `AppPagination` مع PagedResult.
- `hooks/use-catalog-options.tsx` لخيارات المواد والدكاترة في الفلاتر وصفحة الرفع.
- `BannerSearch` (`app/_components/banner-search.tsx`): autocomplete عبر `search` param، والتنقل عبر `window.location.assign`.
- `components/select.tsx`: القائمة المنسدلة القابلة للبحث (بحث + تصفية + «لا توجد نتائج») — استخدمها بدل `@repo/ui` select.
- `lib/file-view.ts`: روابط Drive بالصيغة `https://drive.google.com/file/d/{id}/view` + رابط مصغرة.
- عند خطأ hydration/removeChild في الرئيسية: الأقسام المثبتة بـ GSAP تحتاج أبًا ثابتًا (مثل تغليف FeaturesSection في `<div>`).

## 6. التصميم

- ألوان العلامة (الافتراضية): `#1C2A39` navy، `#0E4E84` blue، `#D4A72C` gold، `#EDF5FB` paper، `#EEF5FA` mist.
  - معرفة في `globals.css` داخل `@theme` **بدون inline** حتى تستخدمها utilities (`bg-brand-navy`) كـ `var(--color-brand-navy)`
    وتتبع الثيم الموسمي. لا تُعدها إلى `@theme inline`.
- الخطوط: Alexandria + IBM Plex Mono عبر `next/font`.
- `components/brand-box.tsx`: variants (`default, dark-blue, light-blue, ice-cream, vanilla, purple, light-green, black, list-item`)
  ويحمل `data-brand-box` لاستهدافه في الثيمات.
- `components/header.tsx`: سطح المكتب أول 6 روابط (`desktopNav = navItems.slice(0, 6)`) والجوال القائمة الكاملة.
- `components/footer.tsx`: يستخدم `SeasonalFooterHeadline` و`SeasonalFooterWord`.
- RTL: استخدم خصائص منطقية (`start/end`, `ps/pe`). `overflow-x: hidden` على `html/body` (مشكلة تمرير الجوال محلولة).
- احترم `prefers-reduced-motion` (معرفة في `globals.css`).

## 7. النظام الموسمي (مهم جدًا)

### الكشف والتفعيل

- `lib/seasonal-theme.ts`: `resolveSeasonalTheme(date?)` يحسب الهجري (أم القرى) للعيدين ورمضان، والنوافذ الميلادية
  للاختبارات (10–31 يناير، مايو، يونيو) ورأس السنة (25 ديسمبر–5 يناير). `themeLabel` أسماء رسمية.
- `components/seasonal-theme-provider.tsx`: Client يستخدم `useLayoutEffect` لضبط `document.documentElement.dataset.theme`.
  **لماذا في العميل؟** الصفحات ثابتة البناء؛ قراءة التاريخ في السيرفر تجمّد الثيم على تاريخ البناء.
- اختبار يدوي: `document.documentElement.setAttribute('data-theme','ramadan')` (أو `eid-fitr`, `eid-adha`, `exams`, `new-year`, `default`).

### التغيير الجذري في الموقع (كل ما يتغير)

المبدأ: **Tailwind أولًا، وCSS قليل فقط لما لا تستطيعه utilities**.
- `app/globals.css` (~233 سطر) للأساسيات فقط: imports، `@theme` (ألوان العلامة + `--shadow-card/lift` + `--ease-out-quart` +
  `--animate-*`)، tokens الخاصة بـ shadcn، `@layer base`، `::selection`/focus، keyframes `skeleton-shimmer`/`intro-failsafe`،
  وثلاث utilities مشتركة لخلفيات زخرفية (`brand-grid`, `brand-dots`, `hero-grain`)، وكلاسات runtime التي يولّدها
  `home-motion.tsx` (`word-mask`, `word-inner`, `cursor-dot`, `cursor-ring`) وقاعدة `prefers-reduced-motion`.
- **لا تضف قواعد مكوّنات إلى `globals.css`**: انسخ التنسيق utilities داخل TSX. استخدم `shadow-card`, `shadow-lift`,
  `ease-out-quart`, `font-display` بدل `shadow-[var(--shadow-card)]` أو `font-mono` للعناوين.
- احتفظ بأسماء الكلاسات التي يبحث عنها `home-motion.tsx` أو `seasonal-themes.css`: `hero-bg`, `hero-word-gold`, `intro-panel`,
  `intro-mark`, `intro-line`, `hero-frame-scroll`, `section-head`, `features-pin`, `feature-card`, `hx-marquee-track`, `tabs-chip`,
  `sc-card`, `foot-word`, `seasonal-foot-word`, `lf-scene`, `lf-line`, `lf-lead`, `lf-key`, `lf-halo`, `lf-ground-night`, `lf-night-fill`.
- `app/seasonal-themes.css` (~208 سطر) يحوي فقط:
  - خلفية الصفحة والهيدر والفوتر وتدرجات hero/intro ومشهد الخاتمة + `@keyframes season-*`.
1. Tokens لكل ثيم: `--color-brand-navy/blue/gold/paper/mist` + `--season-deep`, `--season-bright`, `--season-glow`,
   `--season-border`, `--season-body-wash`, `--season-body-wash-2`, `--season-pattern`, `--season-pattern-size`.
  - خلفية الصفحة (توهجات + نمط SVG)، هيدر `site-header-shell`، فوتر `site-footer`، و`.hero-word-gold`.
  - تدرجات كبيرة فقط: `.hero-bg` + `::before` (النمط) و`.intro-panel`.
  - مشهد الخاتمة (`.lf-ground-night`, `.lf-night-fill`, `.lf-halo`, `.lf-key`).
  - `@keyframes` للزخارف فقط: `season-twinkle/float/sway/pulse` (تُستخدم عبر utilities `animate-twinkle`, `animate-float`,
    `animate-sway`, `animate-soft-pulse` المعرّفة في `@theme` داخل `globals.css`).

كل شيء آخر يتبع الثيم تلقائيًا بدون قواعد موسمية:
- استخدم utilities الألوان `*-brand-navy/blue/gold/paper/mist` (لا hex مثل `text-[#1C2A39]` — أزلنا المحوّلات).
- اللوحات الداكنة (بطاقة board، لوحة support، upload-cta، بطاقة «من نحن») تُنسّق utilities داخل TSX عبر
  `var(--color-brand-*)` و`var(--season-deep/glow, fallback)`.
- `brand-dots`/`brand-grid`/`hero-grain` utilities في `globals.css` تستخدم متغيرات العلامة.
- `BrandBox` variants وأزرار `website-*` في `packages/ui` تستخدم utilities العلامة (`from-brand-blue`, `to-brand-gold`, ...).
- الزخارف المتحركة تستخدم `animate-*` + `motion-reduce:animate-none` (لا helper classes).
- البطاقات البيضاء تبقى بيضاء في الثيمات (لا نلوّنها بقواعد).

مكونات الزخرفة والرسائل:
- `components/seasonal-overlay.tsx`: طبقة `fixed z-0` خلف المحتوى (`<main>` و`<footer>` بـ `relative z-10`) مع زخارف كل ثيم:
  رمضان (نمط نجمة/هلال/فوانيس/نجوم)، العيدان (معينات/قصاصات/هلال)، الاختبارات (سطور/كتاب/قلم)، رأس السنة (نجوم/ألعاب نارية).
- `app/_components/seasonal-hero-decor.tsx`: زخارف hero الرئيسية.
- `app/_components/seasonal-greeting.tsx`: شارة الرسالة الرسمية في hero (`location='hero'`) وبنرات الصفحات (`location='banner'`).
- `components/seasonal-footer.tsx`: `SeasonalFooterHeadline` + `SeasonalFooterWord`.

### نظام الرسائل — `lib/seasonal-content.ts`

- النبرة **رسمية بالعربية الفصحى** وبأسلوب جمعية جامعية. **ممنوع** الكلام الفكاهي/الساخر/العاميّ («كلام أهبل»).
- `SeasonalOccasion`: `ramadan | eid-fitr | eid-adha | exams | new-year`.
- `MessageContext`: `greeting, hero, banner, late-night, suhoor, pre-iftar, post-iftar, last-ten, progress, empty, welcome, completed, pending`.
- كل رسالة `{id, occasion, contexts, text}` وتُخزن في مصفوفة `ALL`.
- `pickMessage({occasion, context, location, date})`: اختيار حتمي حسب التاريخ/الموقع/السياق.
- `getContextualRamadanContext(date)`: سياق رمضان الزمني + العشر الأواخر (هجري ≥ 21).
- `themeToOccasion(theme)`, `getSeasonalTagline(theme)`, `getSeasonalWord(theme)`, `getMessagesForOccasion(occasion)`.
- **قالب الرسائل الرسمية**: «رمضان مبارك — تقبل الله صيامكم وقيامكم.» / «نسأل الله لكم التوفيق والنجاح في اختباراتكم.» /
  «عيد فطر مبارك — تقبل الله طاعتكم وصيامكم.» — جملة قصيرة، دعاء أو تهنئة رسمية، بلا نكات.
- إضافة ثيم/مناسبة جديدة: `SeasonalTheme` + `resolveSeasonalTheme` + `themeLabel` → `SeasonalOccasion` والعناصر والدوال →
  block tokens في `seasonal-themes.css` → فرع في `SeasonalOverlay` و`SeasonalHeroDecor` و`ICONS` في `SeasonalGreeting`.
- `docs/seasonal-marketing-copy.md` مكتبة عبارات تسويقية رسمية (غير مربوطة بالكود حاليًا).

## 8. حالة الميزات

| الميزة | المسار | الحالة |
| --- | --- | --- |
| الرئيسية | `/` | مربوط (اختبارات وملازم معتمدة فقط) + ثيم موسمي |
| الاختبارات | `/tests` | مربوط (نوع/سنة/ترتيب/بحث من الخادم + `tests/years`) |
| الملازم | `/memoirs` | مربوط (بحث + مادة + دكتور + سنة + ترتيب + Status من الخادم) |
| دليل الطلاب + الطالب | `/students`, `/students/[studentId]` | مربوط (تقنيات من `/students-infos/skills` و`SkillName`) |
| الأخبار + التفاصيل | `/news`, `/news/[newsId]` | مربوط (thumbnail عند التوفر) |
| الرفع | `/upload` | مربوط (اختبار/ملزمة/ملف أعمال) |
| البلاغ | `/report` | مربوط |
| عن الجمعية | `/about` | ثابت |

## 9. أوامر التحقق

```bash
pnpm --filter web lint
pnpm --filter web build
cd apps/web && npx tsc --noEmit
```

## 10. قائمة مراجعة قبل الإنهاء

- [ ] الطلب يمر عبر `clientApi`/`serverApi` مع `VERSION_ONE`، والأنواع تطابق الاستجابة (PagedResult).
- [ ] `queryKey` و`invalidateQueries` عند الـ mutations.
- [ ] لا `useSearchParams` مباشرة في مسار ثابت، ولا axios instance جديد.
- [ ] RTL + نصوص عربية + حالات تحميل/فراغ/خطأ/نجاح.
- [ ] لم تلمس `home-motion.tsx`، ولا Framer Motion.
- [ ] أي نص موسمي رسمي، والثيم يغطي العناصر المطلوبة دون كسر `default` أو `prefers-reduced-motion`.
- [ ] شغّلت lint/build/tsc المناسبين، وحدّثت هذا الملف و`docs/web.md` عند تغيير معماري.
