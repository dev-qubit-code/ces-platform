<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

# CES Platform — Agent Overview

Monorepo (pnpm + Turborepo) لمنصة جمعية هندسة الحاسوب — جامعة حضرموت، فيه تطبيقان:

| التطبيق | المجلد | الوصف | الدليل |
| --- | --- | --- | --- |
| موقع الطلاب | `apps/web` | Next.js 16 (App Router) + React 19، عربي RTL، صفحات ثابتة + API | [`apps/web/AGENTS.md`](apps/web/AGENTS.md) — [`docs/web.md`](docs/web.md) |
| لوحة التحكم | `apps/dashboard` | Vite + React Router SPA، إدارة المحتوى والمستخدمين | [`apps/dashboard/AGENTS.md`](apps/dashboard/AGENTS.md) — [`docs/dashboard.md`](docs/dashboard.md) |

الحزم المشتركة: `packages/ui` (`@repo/ui`)، `packages/eslint-config`، `packages/typescript-config`.

## Backend

- عنوان الـ API: `https://ces-platform.runasp.net` — البادئة `/api/v1` — Swagger: `https://ces-platform.runasp.net/swagger/index.html`
  ومخطط OpenAPI: `https://ces-platform.runasp.net/openapi/v1.json`.
- المتغيرات: `NEXT_PUBLIC_BACKEND_URL` في `apps/web`، و`VITE_BACKEND_URL` في `apps/dashboard`.
- قواعد ثابتة: استجابة القوائم PagedResult (رغم أن Swagger يعلنها array)، والاعتماد = `Status = 3`،
  والمعلّق = `Status = 2`، و`Status = 0` تعني «كل الحالات».
- رفع الأخبار (لوحة التحكم): query `Title/Description/Date` + multipart اختياري `Thumbnail`.

## قرارات معمارية رئيسية

- **الموقع (`apps/web`)**:
  - طبقة الـ API في `apps/web/lib/api` (نُقلت من `api` لتفادي تعارض Vercel Serverless).
  - `cacheComponents` و`partialPrefetching` معطّلان؛ الصفحات تُبنى ثابتة وتقرأ الـ query params في العميل
    عبر `usePageParams` / client wrappers.
  - الحركة: GSAP + Lenis فقط؛ **ممنوع Framer Motion** و**ممنوع تعديل `apps/web/app/_components/home-motion.tsx`**.
  - `components/select.tsx` قائمة قابلة للبحث تُستخدم في كل الويب؛ `BrandBox` له variants و`data-brand-box`.
  - الثيم الموسمي: كشف هجري (أم القرى) + نوافذ ميلادية في `lib/seasonal-theme.ts`، يُفعّل على `html[data-theme]`
    من العميل (`SeasonalThemeProvider`). **Tailwind أولًا**: `app/globals.css` للأساسيات فقط (~230 سطر: imports، `@theme`، tokens، base، keyframes،
    وكلاسات runtime التي يولّدها GSAP)، و`app/seasonal-themes.css` قصير (~208 سطر: tokens لكل ثيم + خلفية الصفحة والهيدر
    والفوتر وتدرجات hero/intro ومشهد الخاتمة + keyframes فقط). كل تنسيق المكونات والأقسام utilities داخل TSX، والثيم يتبع
    تلقائيًا عبر `*-brand-*` و`var(--season-*)` في utility classes.
    مع `SeasonalOverlay` و`SeasonalHeroDecor` و`SeasonalGreeting` و`SeasonalFooter*` (زخارفها بـ `animate-twinkle/float/sway/soft-pulse`).
  - الرسائل الموسمية في `lib/seasonal-content.ts`: **نبرة رسمية بالفصحى فقط** (لا كلام فكاهي/ساخر)، اختيار حتمي
    حسب التاريخ/السياق. المكتبة التسويقية في `docs/seasonal-marketing-copy.md` (رسمية، غير مربوطة بالكود).
  - الملازم: فلترة `Status=3` + مادة/دكتور/سنة/ترتيب وباجينيشن من الخادم (في `lib/api/notes/api.ts`).
- **اللوحة (`apps/dashboard`)**:
  - Feature-Driven: `src/feature/<name>` + `src/api/<domain>` + ربط المسار في `routes/index.tsx` والقائمة في `sidebar-config.tsx`.
  - Auth: كوكي توكن → `GET /auth/me` عبر `middlewares/auth.middleware.tsx`، و`admin` فقط يرى `/users`.
  - الأخبار تستخدم `FormData` + query params مع صورة غلاف `Thumbnail` (انظر `api/articles/transform.ts`).
  - الملازم المعلقة تُجلب بـ `Status=2` من الخادم، وملفات الطلاب تُفلتر بالتقنية عبر `SkillName` + `GET /students-infos/skills`.
  - المكونات المشتركة: `DataTable`, `Sheet`/`Dialog` stores, `SelectField` مع `usePaginatedSelect`, `FileUploadField`.

## الأوامر

```bash
pnpm dev                 # تشغيل التطبيقين
pnpm lint                # eslint للكل
pnpm check-types         # فحص الأنواع
pnpm build               # بناء الكل
pnpm --filter web dev | lint | build
pnpm --filter ces-platform-dashboard dev | lint | build
```

## توثيق إضافي

- [`docs/README.md`](docs/README.md) — فهرس التوثيق.
- [`docs/web.md`](docs/web.md) و[`docs/dashboard.md`](docs/dashboard.md) — التوثيق التفصيلي لكل تطبيق.
- [`docs/seasonal-marketing-copy.md`](docs/seasonal-marketing-copy.md) — مكتبة العبارات الموسمية الرسمية.
- [`README.md`](README.md) — نظرة عامة وتشغيل المستودع.
