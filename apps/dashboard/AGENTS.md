# Dashboard Agent Guide — apps/dashboard

> مرجع سريع لوكلاء الذكاء الاصطناعي والمطورين داخل `apps/dashboard` (لوحة التحكم).
> التوثيق الكامل: [`docs/dashboard.md`](../../docs/dashboard.md). اقرأ هذا الملف قبل أي تعديل وحدّثه عند تغيير معماري.

## 1. الهوية والنطاق

- لوحة تحكم SPA عربية RTL (React + Vite) لإدارة منصة CES: الاختبارات (كل/معلقة)، الملازم (كل/معلقة)، المواد، الدكاترة،
  الأخبار، ملفات أعمال الطلاب، المستخدمين (admin فقط)، البلاغات، سجلات النظام، نبذة المطورين.
- تتحدث مع نفس باك اند الموقع: `VITE_BACKEND_URL` + `/api/v1`. لا تسجيل مستخدمين هنا (فقط `/auth/login`).

## 2. التقنيات

- React 19 + TypeScript + Vite + React Router 8 (`lazy` صفحات) + TanStack Query + TanStack Table + Axios + Zustand
  + React Hook Form + Zod + Tailwind v4 + `sonner` + Recharts + `universal-cookie`.
- الحزم المشتركة: `@repo/ui` (وأيضًا مكونات shadcn محلية في `src/components/ui`).

## 3. خريطة المجلدات

```text
src/
├── feature/           # الصفحات (Feature-Driven): panel, auth/login, tests/{all,pending}, memoirs/{all,pending},
│                      # courses, lecturers, news, student-portfolios, users, issus, system-logs, about
├── api/               # الـ domains (api.ts, type.ts, transform.ts, index.ts) + instance.ts + api-endpoint.ts
├── components/        # مشتركة: app-table (DataTable), header, sidebar, ui/, form/
├── routes/index.tsx   # المسارات + lazy + حماية الدور admin
├── layout/app-layout.tsx
├── middlewares/       # auth.middleware, persist-user.middleware
├── store/             # user.store, sheet-store, dialog-store, header-store
├── hooks/             # use-pagination, use-debounce, use-paginated-select
├── enum/              # user-role, test-status, note-status, issus-priority
└── lib/               # env, constant, cookies, utils, file-view, api-error
```

تنظيم الميزة: `index.tsx` (الصفحة/الجدول + فتح Sheet/Dialog) + `helper.tsx` (أعمدة + Breadcrumb) + `type.ts` + `components/` (نماذج).

## 4. قواعد إضافة ميزة

1. أنشئ `src/feature/<name>/index.tsx` + `components/` + `helper.tsx` + `type.ts`.
2. أضف طبقة API في `src/api/<domain>` بنفس النمط القائم.
3. اربط المسار في `src/routes/index.tsx` بـ `lazy` (ومسارات admin داخل شرط `role == 'admin'`).
4. أضف عنصر القائمة في `src/components/sidebar/sidebar-config.tsx`.
5. شغّل lint/build/tsc.
- لا تنقل منطق ميزة إلى `components/` العامة إلا إذا كان قابلًا لإعادة الاستخدام فعلًا.

## 5. طبقة الـ API — قواعد وعقود

- استخدم `api` من `src/api/instance.ts` (فيه `queryClient` و`VERSION_ONE='v1'`). **لا تنشئ axios instance جديد.**
- `api-endpoint.ts` يحوي أسماء الموارد (`users, teachers, courses, students-infos, reports, auth, notes, tests, status, approved, articles, dashboard, logs`).
- `VITE_BACKEND_URL` من `src/lib/env.ts` (إلزامي).
- `queryKey` لكل resource، وبعد أي create/update/delete: `invalidateQueries({queryKey: [KEY()[0]], exact: false})` + `toast.success`.
- الـ interceptor يعرض `toast.error`؛ لا تكرر رسالة الخطأ.
- استجابة القوائم PagedResult: `{items, totalCount, currentPage, pageSize, totalPages, hasPreviousPage, hasNextPage}`.
- العقود المهمة (مؤكدة من `https://ces-platform.runasp.net/openapi/v1.json` + فحص حي):

| المجال | العقود |
| --- | --- |
| `auth` | `POST /auth/login` (`{email,password}` → `{token, role}`) — `GET /auth/me` → `{id,name,email,role,isActive}` |
| `dashboard` | `GET /dashboard` → `{usersCount, teachersCount, approvedTestsCount, pendingTestsCount, notesCount, studentInfoCount, dashboardLogs, dashboardTests}` |
| `courses` / `teachers` | CRUD كامل، الجسم `{name}` |
| `tests` | `GET /tests` (Search, Page, PageSize, SortColumn, SortDirection, Status, TestKind, Year) — `POST /tests` (معلّق) و`POST /tests/approved` (query: `CourseId, TeacherId, TestDate, kind` + multipart `File`) — `PUT /tests/{testId}` (`{teacherId,courseId,kind,testDate}`) — `PUT /tests/{testId}/status` (`{status}`) — `GET /tests/years` متاح (غير مستخدم) |
| `notes` | `GET /notes` (Search, Page, PageSize, SortColumn, SortDirection, Status, TeacherName, CourseName, Year) — `POST /notes` (معلّق) و`POST /notes/approved` (query: `Name, CourseId, TeacherId, Date` + multipart `File`) — `PUT /notes/{Id}` (`{name,date,courseId,teacherId}`) — `PUT /notes/{noteId}/status` (`{status}`) |
| `articles` | `POST /articles` و`PUT /articles/{articleId}`: **query** `Title, Description, Date` + **multipart** بحقل اختياري `Thumbnail` — `GET /articles`, `GET/DELETE /articles/{id}` |
| `student-infos` | `GET /students-infos` (`Search, Page, PageSize, SkillName`) — `GET /students-infos/skills` — `POST/PUT/DELETE` (`{name, about, major, skills: string[], sources: {name,url}[]}`) |
| `users` | CRUD + `PUT /users/{userId}/activation` (`{isActive}`) — صفحة المستخدمين لـ admin فقط |
| `reports` (issus) | `GET /reports`, `GET /reports/{id}`, `POST /reports` — لا تعديل/حذف في الـ API |
| `logs` | `GET /logs?Search&Page&PageSize` |

- **Enums**: `TestStatus` و`NoteStatus`: `0` الكل (في GET)، `1` مرفوض، `2` معلق، `3` معتمد.
  `TestKind`: `0` شهري، `1` نصفي، `2` نهائي. `ReportPriority`: `0` منخفض، `1` متوسط، `2` عالي. `UserRole` في `enum/user-role.enum.ts`.
- **هلع/قرارات مربوطة**:
  - صفحة الملازم المعلقة تستخدم `Status: NOTE_STATUS.pending` (2) مع باجينيشن من الخادم (حُذف جلب كل الصفحات والفلترة المحلية).
  - الأخبار: `articleRequestToFormData` في `api/articles/transform.ts` يبني `FormData` + `params` (Title/Description/Date ISO)،
    ونماذج الإضافة/التعديل فيها `FileUploadField` باسم `thumbnail` (اختياري).
  - ملفات الطلاب: `useSkills` + قائمة تقنية تصفّي بـ `SkillName` من الخادم (لا فلترة محلية).

## 6. المصادقة والصلاحيات

- توكن الجلسة في كوكي `TOKEN_KEY` (تُقرأ عبر `universal-cookie`)، ويُضاف كـ `Authorization: Bearer` في `instance.ts`.
- `middlewares/auth.middleware.tsx`: بلا توكن → `/login`؛ مع توكن → `GET /auth/me` (يعبّئ `store/user.store.ts`)؛ خطأ → `/login`.
- `middlewares/persist-user.middleware.tsx`: لصفحة `/login`؛ توكن صالح → إعادة توجيه للرئيسية.
- الدور `admin` يتحكم في مسار `/users` وقائمة المستخدمين. لا تغيّر تدفق auth/role بدون مراجعة `middlewares/` و`user.store.ts`.

## 7. أنماط الواجهة

- جداول عبر `DataTable` (`components/app-table`) + أعمدة `helper.tsx` + `usePagination` + `useDebounce` + `placeholderData`.
- Sheet (`store/sheet-store.ts`): `{title, description, content, primaryAction: {text, formId}, secondaryAction}`؛
  النموذج يحدّث نص/تعطيل `primaryAction` أثناء `isPending`، وزر الإرسال مرتبط بـ `formId`.
- Dialog (`store/dialog-store.ts`) للتأكيدات (اعتماد/رفض/حذف).
- النماذج: RHF + Zod + `components/form/*` (`InputField, TextareaField, SelectField, FileUploadField`)؛
  الخيارات الكبيرة تُحمّل تدريجيًا عبر `usePaginatedSelect` + `SelectField onLoadMore`.
- Breadcrumb عبر `store/header-store.tsx`.
- RTL والنصوص العربية دائمًا.

## 8. أوامر التحقق

```bash
pnpm --filter ces-platform-dashboard dev
pnpm --filter ces-platform-dashboard lint
pnpm --filter ces-platform-dashboard build     # tsc -b && vite build
```

- `vercel.json`: rewrites لكل المسارات إلى `/index.html`.
- TS صارم: `noUnusedLocals` و`noUnusedParameters` مفعّلان؛ أزل الاستيرادات غير المستخدمة.

## 9. قائمة مراجعة قبل الإنهاء

- [ ] الكود في الميزة/الـ domain الصحيح، والأنواع بدل `any`.
- [ ] `queryKey` ثابت و`invalidateQueries` بعد الـ mutations، والـ toast message واضحة.
- [ ] حالات loading/error/empty ظاهرة (لا واجهة نجاح وهمية).
- [ ] المسار والقائمة الجانبية مربوطان، والصلاحية (admin) محفوظة.
- [ ] RTL ونصوص عربية.
- [ ] لم تُرجِع الأخبار إلى JSON القديم، ولم تُعِد فلترة الملازم المعلقة محليًا.
- [ ] شغّلت lint/build/tsc، وحدّثت هذا الملف و`docs/dashboard.md` عند تغيير معماري.
