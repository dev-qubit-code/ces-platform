# توثيق لوحة التحكم (apps/dashboard)

مرجع كامل لتطبيق الإدارة في منصة CES (جمعية هندسة الحاسوب — جامعة حضرموت). يرافقه
[`apps/dashboard/AGENTS.md`](../apps/dashboard/AGENTS.md) المخصص لوكلاء الذكاء الاصطناعي.

---

## 1. نظرة عامة

- لوحة تحكم عربية RTL لإدارة المحتوى والمستخدمين: الاختبارات (كل/معلقة)، الملازم (كل/معلقة)، المواد، الدكاترة،
  الأخبار، ملفات أعمال الطلاب، المستخدمين (للدور `admin`)، الشكاوى/البلاغات، سجلات النظام، ونبذة المطورين.
- تعمل كتطبيق SPA بواسطة Vite + React 19، وتتحدث مع نفس باك اند الموقع (`/api/v1`).

---

## 2. التقنيات

| التقنية | الاستخدام |
| --- | --- |
| React 19 + TypeScript + Vite | التطبيق |
| React Router 8 | المسارات + `lazy` للتحميل الكسول |
| TanStack Query | الجلب والمطابقات (`mutations`) |
| TanStack Table | جداول الميزات |
| Axios | الاتصال بالـ API |
| Zustand | حالة عامة: المستخدم، Sheet، Dialog، Header/Breadcrumb |
| React Hook Form + Zod | النماذج |
| Tailwind CSS v4 + مكونات `@repo/ui` / shadcn محلية | الواجهة |
| `sonner` | الإشعارات |
| Recharts | رسم بياني في لوحة القيادة |
| `universal-cookie` | قراءة/حذف توكن الجلسة |

---

## 3. بنية المجلدات

```text
apps/dashboard/src/
├── main.tsx / App.tsx          # نقطة الدخول + المزوّدات
├── feature/                    # صفحات وميزات المنتج (Feature-Driven)
│   ├── panel/                  # لوحة القيادة (إحصائيات + رسم + أحدث الإضافات)
│   ├── auth/login/
│   ├── tests/{all,pending}/    # الاختبارات
│   ├── memoirs/{all,pending}/  # الملازم
│   ├── courses/                # المواد
│   ├── lecturers/              # الدكاترة
│   ├── news/                   # الأخبار
│   ├── student-portfolios/     # ملفات أعمال الطلاب
│   ├── users/                  # المستخدمين (admin فقط)
│   ├── issus/                  # الشكاوى/البلاغات
│   ├── system-logs/            # سجلات النظام
│   └── about/                  # نبذة المطورين
├── api/                        # طبقة الـ API (domains)
│   ├── instance.ts             # api + queryClient + VERSION_ONE
│   ├── api-endpoint.ts         # أسماء الموارد
│   ├── type.ts                 # TPaginationResponse
│   └── <domain>/               # api.ts, type.ts, transform.ts, index.ts
├── components/                 # مكونات مشتركة (DataTable, Header, Sidebar, ui/, form/)
├── routes/index.tsx            # تعريف المسارات + حماية الدور
├── layout/app-layout.tsx       # التخطيط العام
├── middlewares/                # auth.middleware, persist-user.middleware
├── store/                      # user.store, sheet-store, dialog-store, header-store
├── hooks/                      # use-pagination, use-debounce, use-paginated-select
├── enum/                       # user-role, test-status, note-status, issus-priority
└── lib/                        # env, constant, cookies, utils, file-view, api-error
```

تنظيم الميزة:

```text
feature/<name>/
├── index.tsx           # الصفحة + الجدول + فتح الـ Sheet/Dialog
├── helper.tsx          # أعمدة الجدول + Breadcrumb
├── type.ts             # أنواع الواجهة
└── components/         # نماذج الإضافة/التعديل/العرض/الحذف
```

---

## 4. المسارات والقائمة الجانبية

| المسار | الميزة | ملاحظات |
| --- | --- | --- |
| `/` | `panel` | إحصائيات + رسم اختبارات شهري + آخر السجلات |
| `/login` | `auth/login` | محمي بـ `PersistUserMiddleware` (إعادة توجيه للرئيسية إن كان مسجلًا) |
| `/tests/all` | كل الاختبارات | إضافة (معتمد مباشرة) / تعديل / عرض / حذف |
| `/tests/pending` | الاختبارات المعلقة | `Status=2` من الخادم + اعتماد/رفض عبر `PUT /tests/{id}/status` |
| `/courses` | المواد | CRUD |
| `/lecturers` | الدكاترة | CRUD |
| `/memoirs/all` | كل الملازم | إضافة (معتمدة مباشرة) / تعديل / عرض / حذف |
| `/memoirs/pending` | الملازم المعلقة | `Status=2` من الخادم + اعتماد/رفض عبر `PUT /notes/{id}/status` |
| `/student-portfolios` | ملفات أعمال الطلاب | بحث + فلترة بالتقنية (`SkillName`) / تعديل / عرض / حذف |
| `/users` | المستخدمين | يظهر فقط إذا `role === 'admin'` (مسار + قائمة) |
| `/issus` | الشكاوى/البلاغات | عرض القائمة + تفاصيل البلاغ |
| `/logs` | سجلات النظام | بحث + باجينيشن |
| `/news` | الأخبار | إضافة/تعديل مع صورة غلاف اختيارية / عرض / حذف |
| `/about` | نبذة المطورين | ثابت |
| `*` | `not-found` | |

القائمة الجانبية في `components/sidebar/sidebar-config.tsx` وتُبنى حسب `role`.

---

## 5. المصادقة والصلاحيات

- توكن الجلسة يُحفظ في كوكي باسم `TOKEN_KEY` (`lib/constant.ts`) بعد `POST /auth/login`.
- `middlewares/auth.middleware.tsx`: إذا لا يوجد توكن → `/login`؛ وإلا يستدعي `GET /auth/me`،
  يعبّئ `store/user.store.ts` ويعرض `<Outlet />`؛ أي خطأ → `/login`.
- `middlewares/persist-user.middleware.tsx`: لصفحة الدخول؛ إذا يوجد توكن صالح → إعادة توجيه إلى `/`.
- `instance.ts` يضيف هيدر `Authorization: Bearer <token>` لكل الطلبات إن وُجد التوكن.
- الدور `admin` يفتح صفحة/قائمة المستخدمين؛ باقي الصفحات متاحة للمندوبين.
- عند إضافة صفحة إدارية: أضف الحراسة في `routes/index.tsx` والقائمة في `sidebar-config.tsx`.

---

## 6. طبقة الـ API

### 6.1 الأساس

- `VITE_BACKEND_URL` من `lib/env.ts` (يرمي خطأ إن لم يُضبط).
- `api` من `src/api/instance.ts` (axios + interceptor) و`queryClient` مشترك.
- `VERSION_ONE = 'v1'`، وكل المسارات `${VERSION_ONE}/${RESOURCE}`.
- الـ interceptor يعرض `toast.error` للأخطاء؛ النماذج لا تكرر رسالة الخطأ.
- استجابة القوائم PagedResult (نفس `TPaginationResponse` في `api/type.ts`).

### 6.2 الـ domains

| المجلد | الموارد | أهم الـ hooks |
| --- | --- | --- |
| `auth` | `auth` | `useLogin`, `useMe` |
| `dashboard` | `dashboard` | `useDashboard` |
| `course` | `courses` | `useCourses` + CRUD |
| `teacher` | `teachers` | `useTeachers` + CRUD |
| `tests` | `tests` | `useTests`, `useTestById`, `useCreateTest` (معلق), `useCreateApprovedTest`, `useUpdateTest`, `useDeleteTest`, `useChangeTestStatus` |
| `notes` | `notes` | `useNotes`, `usePendingNotes`, `useNoteById`, `useCreateNote` (`POST /notes/approved`), `useUpdateNote`, `useDeleteNote`, `useChangeNoteStatus` |
| `articles` | `articles` | `useArticles`, `useArticleById`, `useCreateArticle`, `useUpdateArticle`, `useDeleteArticle` |
| `student-infos` | `students-infos` | `useStudentInfos`, `useStudentInfoById`, `useCreateStudentInfo`, `useUpdateStudentInfo`, `useDeleteStudentInfo`, `useSkills` |
| `user` | `users` | `useUsers`, `useUserById`, `useCreateUser`, `useUpdateUser`, `useDeleteUser`, `useUpdateUserStatus` (`PUT /users/{id}/activation`) |
| `issus` | `reports` | `useReports`, `useReportById`, `useCreateReport` |
| `logs` | `logs` | `useLogs` |

### 6.3 عقود الـ API (مطابقة لـ Swagger + فحص حي)

- **المصادقة**: `POST /auth/login` بجسم `{email, password}` يعيد `{token, role}`؛ `GET /auth/me` يعيد `{id, name, email, role, isActive}`.
- **المستخدمون**: `POST/GET /users`, `PUT/GET/DELETE /users/{userId}`, `PUT /users/{userId}/activation` بجسم `{isActive}`.
  - `UserRole`: رقم (`0/1/2` حسب `enum/user-role.enum.ts`).
- **الكورسات والدكاترة**: CRUD كامل بجسم `{name}`.
- **الاختبارات**:
  - `GET /tests` يدعم `Search, Page, PageSize, SortColumn, SortDirection, Status, TestKind, Year`.
  - `POST /tests` (معلق) و`POST /tests/approved` (معتمد): باراميترات query `CourseId, TeacherId, TestDate, kind` + `multipart` بحقل `File`.
  - `PUT /tests/{testId}` بجسم `{teacherId, courseId, kind, testDate}`.
  - `PUT /tests/{testId}/status` بجسم `{status}` (`TestStatus`: 0 الكل، 1 مرفوض، 2 معلق، 3 معتمد).
  - `GET /tests/years` (متاح، غير مستخدم حاليًا في اللوحة).
- **الملازم**:
  - `GET /notes` يدعم `Search, Page, PageSize, SortColumn, SortDirection, Status, TeacherName, CourseName, Year`.
  - صفحة المعلّقة تستخدم `Status=2` مع باجينيشن من الخادم (لم تعد تجلب كل الصفحات وتفلتر محليًا).
  - `POST /notes` (معلق) و`POST /notes/approved` (معتمد): query `Name, CourseId, TeacherId, Date` + multipart `File`.
  - `PUT /notes/{Id}` بجسم `{name, date, courseId, teacherId}`؛ `PUT /notes/{noteId}/status` بجسم `{status}`
    (`NoteStatus`: 0 الكل، 1 مرفوض، 2 معلق، 3 معتمد).
- **الأخبار (محدّث — مهم)**:
  - `GET /articles?Search&Page&PageSize`، `GET /articles/{id}`، `DELETE /articles/{id}`.
  - `POST /articles` و`PUT /articles/{articleId}`:
    - **query**: `Title`, `Description`, `Date` (ISO date-time).
    - **body**: `multipart/form-data` فيه حقل اختياري `Thumbnail` (صورة الغلاف).
  - التنفيذ في `api/articles/api.ts` + `transform.ts` (`articleRequestToFormData`), والنماذج تستخدم `FileUploadField` لحقل `thumbnail`.
  - `ArticleResponse` يعيد `thumbnailUrl`، ويعرضه `view-article.tsx`، والموقع العام يعرضه أيضًا.
- **ملفات الطلاب**:
  - `GET /students-infos?Search&Page&PageSize&SkillName`، `GET /students-infos/{id}`، `PUT /students-infos/{id}`، `DELETE /students-infos/{id}`.
  - `GET /students-infos/skills` لقائمة التقنيات؛ صفحة `student-portfolios` فيها قائمة تصفية بالتقنية (تمرر `SkillName`).
  - جسم الإنشاء/التعديل: `{name, about, major, skills: string[], sources: {name, url}[]}`.
- **البلاغات**: `GET /reports?Search&Page&PageSize`، `GET /reports/{reportId}`، `POST /reports`. (لا يوجد تعديل/حذف في الـ API).
- **سجلات النظام**: `GET /logs?Search&Page&PageSize`.
- **لوحة القيادة**: `GET /dashboard` يعيد `{usersCount, teachersCount, approvedTestsCount, pendingTestsCount, notesCount, studentInfoCount, dashboardLogs, dashboardTests}`.

---

## 7. أنماط الواجهة والنماذج

- **الجداول**: `components/app-table` (`DataTable`) مع أعمدة من `helper.tsx` وقائمة إجراءات (عرض/تعديل/حذف).
  - مع `usePagination({pagination, setPage, setPageSize})` و`useDebounce` للبحث، و`placeholderData: prev => prev`.
- **الـ Sheet/Dialog**:
  - `store/sheet-store.ts`: `setSheet({title, description, content, primaryAction: {text, formId}, secondaryAction})`.
  - النموذج يربط زر الإجراء بـ `formId` ويحدّث `primaryAction` (النص/التعطيل) أثناء `isPending`.
  - `store/dialog-store.ts` للحذف والتأكيدات.
- **النماذج**: React Hook Form + Zod + مكونات `components/form/*` (`InputField`, `TextareaField`, `SelectField`, `FileUploadField`).
  - `SelectField` يدعم `onLoadMore` عبر `IntersectionObserver` ويُستخدم مع `usePaginatedSelect` للمواد والدكاترة.
- **الإشعارات**: `toast.success` داخل الـ mutation hooks بعد تبريد الكاش (`invalidateQueries`).
- **قائمة الإجراءات**: صفحة `index.tsx` للميزة + عنصر القائمة في `sidebar-config.tsx` + المسار في `routes/index.tsx`.
- **الـ Breadcrumb**: `useHeader(state => state.setBreadcrumb)` مع تعريف في `helper.tsx`.

---

## 8. التشغيل والبناء والنشر

```bash
pnpm --filter ces-platform-dashboard dev
pnpm --filter ces-platform-dashboard lint
pnpm --filter ces-platform-dashboard build     # tsc -b && vite build
```

- متغير البيئة المطلوب: `VITE_BACKEND_URL` (مثال: `https://ces-platform.runasp.net/api/v1` — حسب ما هو مضبوط في `.env`).
- `vercel.json`: rewrites لكل المسارات إلى `/index.html` (SPA).
- لا تضع أسرارًا في الكود.

---

## 9. قرارات ومحاذير

- لا تنشئ axios instance جديدًا؛ استخدم `api` من `instance.ts` (توكن + interceptor + toast مركزي).
- أضف الأنواع بدل `any` (إعداد TS يمنع المتغيرات غير المستخدمة: `noUnusedLocals` / `noUnusedParameters`).
- بعد أي create/update/delete: `invalidateQueries({queryKey: [KEY()[0]], exact: false})`.
- الأخبار: لا ترجع لطريقة JSON القديمة؛ الـ API الحالي query + multipart `Thumbnail`.
- الملازم المعلقة: استخدم `Status: NOTE_STATUS.pending` ولا تجلب كل الصفحات.
- ملفات الطلاب: يدعم الـ API فلترة `SkillName` (استخدمها بدل الفلترة في المتصفح).
- حافظ على RTL والنصوص العربية.
- `about` و`logs` و`user activation` كلها مربوطة؛ عند إضافة endpoint جديد من الباك اند اربطه هنا وحدّث هذا الملف و`AGENTS.md`.
