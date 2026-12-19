# Web Agent Guide

هذه الوثيقة مرجع سريع لوكلاء الذكاء الاصطناعي والمطورين الذين يعملون داخل
`apps/web`. راجعها قبل أي تعديل، وحدّثها عند إضافة ميزة أو تغيير نمط العمل.

## نطاق التطبيق

`apps/web` هو **موقع الطلاب** في منصة CES (جمعية هندسة الحاسوب بجامعة حضرموت).
الموقع عام: الطالب يتصفح الاختبارات والملازم والأخبار ودليل الطلاب، ويرسل
البلاغات، ويرفع محتوى (اختبار / ملزمة / ملف أعمال). لا يوجد تسجيل دخول في
الموقع؛ الإدارة كلها في `apps/dashboard`.

الواجهة عربية بالكامل وتعمل باتجاه RTL (`dir="rtl"` و`lang="ar"` في
`app/layout.tsx`).

## التقنيات

- Next.js 16 (App Router) + React 19 + TypeScript.
- TanStack Query لجلب البيانات في مكونات العميل (`'use client'`).
- Axios للاتصال بالـ API.
- Tailwind CSS + مكونات مشتركة من `@repo/ui` (shadcn).
- `sonner` للإشعارات، `zod` للتحقق عند الحاجة.
- الحزم المشتركة: `@repo/ui`, `@repo/eslint-config`, `@repo/typescript-config`.

## خرائط المجلدات

```text
apps/web/
├── app/                         # مسارات Next.js (App Router)
│   ├── layout.tsx               # RTL + الخطوط + Header/Footer + ReactQueryProvider
│   ├── page.tsx                 # الرئيسية (أقسام في _sections)
│   ├── tests/                   # صفحة الاختبارات (_sections, _components)
│   ├── memoirs/                 # صفحة الملازم
│   ├── students/                # دليل الطلاب + [studentId]/ لصفحة الطالب
│   ├── news/                    # قائمة الأخبار + [newsId]/ لتفاصيل الخبر
│   ├── upload/                  # صفحة الرفع (اختبار / ملزمة / ملف أعمال)
│   ├── report/                  # صفحة البلاغ
│   └── about/                   # عن الجمعية
├── api/                         # طبقة الاتصال بالباك اند (domain لكل endpoint)
│   ├── api-endpoint.ts          # أسماء الموارد (مثل tests, notes, reports)
│   ├── base-instance.ts         # baseApi + VERSION_ONE = 'v1'
│   ├── client-instance.ts       # clientApi (في المتصفح) + queryClient
│   ├── server-instance.ts       # serverApi (في السيرفر)
│   ├── type.ts                  # TPaginationResponse وأنواع مشتركة
│   └── <domain>/                # api.ts, type.ts, transform.ts, index.ts
├── components/                  # مكونات مشتركة داخل الموقع (Input, Select, ...)
├── hooks/                       # hooks مشتركة (use-pagination, ...)
├── lib/                         # env.ts, constant.ts, utils.ts
├── providers/                   # ReactQueryProvider
└── enum/                        # قيم محددة (test-status)
```

كل مجلد مسار (`app/<route>/`) ينقسم عادةً إلى:

```text
app/<route>/
├── page.tsx           # Server Component: يقرأ searchParams/params ويجمع الأقسام
├── loading.tsx        # حالة التحميل (Skeleton)
├── _sections/         # أقسام الصفحة (Banner, Filters, List/Form)
├── _components/       # مكونات خاصة بالصفحة (Card, Skeleton)
├── _constants/        # ثوابت وخيارات خاصة بالصفحة
├── _types/            # أنواع خاصة بالصفحة
└── _lib/              # دوال مساعدة خاصة بالصفحة
```

- البادئة `_` تعني مجلد خاص لا يُعتبر مسارًا.
- الصفحات Server Components افتراضيًا. الجزء التفاعلي فقط يأخذ `'use client'`
  (الفلاتر، القوائم التي تستخدم hooks، النماذج).

## كيف يتحدث الموقع مع الباك اند

الـ Backend عنوانه في `NEXT_PUBLIC_BACKEND_URL` (في `.env`)، وكل المسارات تبدأ
من `/api/v1`.

### مثيلات Axios الثلاثة

| الملف | الاسم | يُستخدم في |
| --- | --- | --- |
| `api/base-instance.ts` | `baseApi` | الأساس فقط (baseURL + معالجة الأخطاء) |
| `api/client-instance.ts` | `clientApi` | المكونات `'use client'`؛ يضيف توكن `token` من الكوكيز إن وجد |
| `api/server-instance.ts` | `serverApi` | Server Components فقط؛ التوكن يُمرر يدويًا في الهيدر إن احتاج الطلب |

- **لا تنشئ axios instance جديد.** استخدم `clientApi` أو `serverApi` فقط.
- الـ interceptor يعرض `toast.error` لكل خطأ API. لا تكرر رسالة الخطأ نفسها.
- كل الطلبات تبدأ بـ `${VERSION_ONE}/${RESOURCE}` حيث `VERSION_ONE = 'v1'`
  والـ resource من `api/api-endpoint.ts`.

### نمط الـ domain

عند إضافة domain جديد اتبع النمط الموجود `api/course` و`api/tests`:

- `api.ts`: دوال الطلبات الصرفة + TanStack Query hooks
  (`useX`, `useXById`, `useCreateX`, ...).
- `type.ts`: أنواع الطلب والاستجابة كما يعيدها الباك اند.
- `transform.ts`: تحويل استجابة الـ API إلى شكل تستخدمه الواجهة.
- `index.ts`: التصدير العام للـ domain (عند الحاجة).

قواعد ثابتة:

- `queryKey` ثابت لكل domain بالشكل `['DOMAIN', params]`، و`invalidateQueries`
  بعد نجاح أي create/update/delete بـ `{queryKey: [KEY()[0]], exact: false}`.
- استخدم `select: data => data.data` داخل المكون لفك `AxiosResponse`.
- استخدم `placeholderData: prev => prev` في القوائم لتفادي وميض الصفحات.
- الـ API الباك اند يرجع **PagedResult** لكل القوائم الكبيرة رغم أن الـ Swagger
  يعلنها array:

```ts
type TPaginationResponse<T> = {
  items: T[]; totalCount: number; currentPage: number; pageSize: number;
  totalPages: number; hasPreviousPage: boolean; hasNextPage: boolean;
};
```

### عقد الباك اند المهم (مؤكد بفحص حي)

- `GET /courses`, `/teachers`, `/tests`, `/notes`, `/articles`, `/students-infos`
  كلها عامة (بدون توكن) وترجع PagedResult.
- `POST /tests` (طلب رفع اختبار): الباراميترات **query**:
  `CourseId`, `TeacherId`, `TestDate` (yyyy-MM-dd), `kind` (0 شهري، 1 نصفي،
  2 نهائي)، والجسم **multipart/form-data** فيه حقل `File`.
- `POST /notes`: JSON `{name, courseId, teacherId, date}`.
- `POST /students-infos`: JSON `{name, about, major, skills: string[],
  sources: {name, url}[]}`.
- `POST /reports`: JSON `{title, description, priority}` و`priority` رقم:
  0 منخفض، 1 متوسط، 2 عالي.
- `GET /articles/{id}` لتفاصيل الخبر. الأخبار لا تدعم رفع صورة غلاف حاليًا
  (`thumbnailUrl` قد يكون فارغًا).
- الموقع العام يعرض الاختبارات المعتمدة فقط: أرسل `Status=3` (و0 تعني كل الحالات في الباك اند).
- `GET /tests/years` يعيد السنوات المتاحة. `GET /notes` يدعم
  `TeacherName, CourseName, Year`. `GET /students-infos` يدعم `SkillName`.
- `GET /tests` يدعم `SortColumn, SortDirection, TestKind, Year, Status`.
- معالجة الأخطاء: أي خطأ يظهر toast من الـ interceptor؛ النموذج يكتفي بإعادة
  تعيين الحقول وإظهار رسالة نجاح عند النجاح.

## نمط النماذج (Forms)

- النموذج مكوّن `'use client'`.
- الحالة محلية (useState) أو React Hook Form + Zod حسب حجم النموذج.
- تحقق قبل الإرسال برسالة عربية واضحة.
- زر الإرسال يعطّل أثناء `isPending` ويغيّر النص (مثل «جارٍ الإرسال...»).
- بعد النجاح: `toast.success` + تفريغ النموذج (أو رسالة تأكيد للبلاغ).
- كل حالة يجب أن تكون مغطاة: تحميل / فراغ / خطأ.

## الأنماط والتسميات

- أسماء الملفات kebab-case (`report-form.tsx`)، المكونات PascalCase.
- استخدم alias `@/` من جذر `apps/web` بدل المسارات النسبية الطويلة.
- استخدم مكونات `components/` الموجودة (`Input`, `Select`, `Textarea`,
  `BrandBox`, `AppPagination`) قبل إنشاء مكون مشابه.
- ألوان التصميم الأساسية: `#1C2A39` للنص، `#EEF5FA` للحقول، `#EDF5FB` للخلفية.
- لا تضع أسرارًا في الكود؛ استخدم `NEXT_PUBLIC_BACKEND_URL` من `lib/env.ts`.
- لا تنقل كود خاص بصفحة إلى `components/` إلا إذا استُخدم في أكثر من مكان.
- الموقع لا يستخدم مسارات API داخل Next (`app/api`)؛ كل الطلبات تذهب مباشرة
  إلى الباك اند عبر مثيلات axios.

## حالة الميزات

| الميزة | المسار | الحالة |
| --- | --- | --- |
| الرئيسية (اختبارات وملازم حديثة + أخبار) | `/` | مربوط (الاختبارات المعتمدة فقط وفق `Status=3`) |
| قائمة الاختبارات | `/tests` | مربوط (سنوات من `/tests/years`، عرض الملف عبر `fileUrl`، ترتيب التاريخ) |
| قائمة الملازم | `/memoirs` | مربوط (بحث + مادة + دكتور + سنة + ترتيب من الـ API) |
| دليل الطلاب + صفحة الطالب | `/students`, `/students/[id]` | مربوط (فلتر التقنيات من `/students-infos/skills`، زر واتساب يظهر عند توفر الرقم فقط) |
| الأخبار + تفاصيل الخبر | `/news`, `/news/[id]` | مربوط مع باجينيشن وحالات فراغ/خطأ |
| رفع المحتوى (اختبار/ملزمة/ملف أعمال) | `/upload` | مربوط |
| البلاغ | `/report` | مربوط |
| عن الجمعية | `/about` | ثابت (لا يحتاج API) |

## أوامر التحقق

نفّذ من جذر المستودع:

```bash
pnpm --filter web dev
pnpm --filter web lint
pnpm --filter web build
```

ولفحص الأنواع بدون بناء:

```bash
cd apps/web && npx tsc --noEmit
```

## قائمة مراجعة قبل إنهاء المهمة

- هل الطلب يمر عبر `clientApi` أو `serverApi` مع `VERSION_ONE`؟
- هل الـ types تطابق رد الباك اند الفعلي (خصوصًا PagedResult)؟
- هل أضفت `queryKey` و`invalidateQueries` عند الـ mutations؟
- هل حافظت على RTL والنصوص العربية؟
- هل غطيت حالات التحميل والفراغ والخطأ والنجاح؟
- هل شغّلت `tsc --noEmit` و`lint`/`build` المناسبين؟
- هل حدّثت جدول حالة الميزات في هذه الوثيقة عند ربط ميزة جديدة؟
