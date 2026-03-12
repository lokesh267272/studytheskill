# React → Next.js Migration Plan

## StudyTheSkill — Vite SPA to Next.js SSR

---

## Current Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 6 |
| Routing | react-router-dom v7 (BrowserRouter) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Language | TypeScript 5.8 |
| SEO | Client-side `useSEO` hook (DOM manipulation) |
| Code Splitting | `React.lazy()` per course TopicPage |
| State | Local `useState` + `useOutletContext` |
| Fonts | Google Fonts via `<link>` in `index.html` |
| Analytics | Deferred Google Analytics in `index.html` |
| Static Files | `public/` (sitemaps, robots.txt, favicons, manifest) |

## Target Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Rendering | SSR / SSG with `generateStaticParams` |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) |
| Language | TypeScript 5.8 |
| SEO | Next.js `metadata` / `generateMetadata` exports |
| Code Splitting | Automatic per-route + `next/dynamic` for heavy client components |
| State | Local `useState` + React Context (replacing `useOutletContext`) |
| Fonts | `next/font/google` (self-hosted, zero layout shift) |
| Analytics | `next/script` with `afterInteractive` strategy |
| Static Files | `public/` (same) + Next.js `sitemap.ts`, `robots.ts` conventions |

---

## Proposed Next.js Folder Structure

```
studytheskill-next/              (or just replace /workspace contents)
├── next.config.ts               # Next.js configuration
├── tsconfig.json                # Updated for Next.js
├── package.json                 # Swap vite deps → next deps
├── postcss.config.mjs           # PostCSS config for Tailwind v4
├── public/                      # Static assets (favicons, og-image, manifest)
│   ├── favicon.ico
│   ├── favicon-32x32.png
│   ├── favicon-16x16.png
│   ├── apple-touch-icon.png
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   ├── og-image.png
│   └── site.webmanifest
│
└── src/
    ├── app/                     # ★ Next.js App Router
    │   ├── layout.tsx           # Root layout (html, body, fonts, analytics, global CSS)
    │   ├── page.tsx             # Landing page  (route: /)
    │   ├── not-found.tsx        # Custom 404
    │   ├── loading.tsx          # Global loading UI (optional)
    │   ├── globals.css          # Tailwind imports + custom theme (from index.css)
    │   ├── sitemap.ts           # Dynamic sitemap generation
    │   ├── robots.ts            # Dynamic robots.txt
    │   │
    │   ├── dbms/                # DBMS course routes
    │   │   ├── layout.tsx       # Course layout (Navbar + Sidebar for DBMS)
    │   │   ├── page.tsx         # /dbms → redirect to first topic
    │   │   └── [topicSlug]/
    │   │       └── page.tsx     # /dbms/:topicSlug → DBMS TopicPage
    │   │
    │   ├── dsa/                 # DSA course routes
    │   │   ├── layout.tsx       # Course layout (Navbar + Sidebar for DSA)
    │   │   ├── page.tsx         # /dsa → redirect to first topic
    │   │   └── [topicSlug]/
    │   │       └── page.tsx     # /dsa/:topicSlug → DSA TopicPage
    │   │
    │   └── python-visual-series/  # Python course routes
    │       ├── layout.tsx       # Course layout (Navbar + Sidebar for Python)
    │       ├── page.tsx         # /python-visual-series → redirect to first topic
    │       └── [topicSlug]/
    │           └── page.tsx     # /python-visual-series/:topicSlug → Python TopicPage
    │
    ├── components/              # Shared components (moved from src/components/)
    │   ├── Layout/
    │   │   └── Navbar.tsx       # Mark "use client" (uses useState)
    │   ├── Sidebar/
    │   │   └── Sidebar.tsx      # Mark "use client" (uses useState, useParams)
    │   ├── Controls/
    │   │   └── SketchyComponents.tsx
    │   ├── CourseLayout.tsx      # ★ NEW: shared course layout wrapper
    │   ├── TopicHeadingBar.tsx
    │   ├── ConceptDefinitionSection.tsx
    │   └── ErrorBoundary.tsx
    │
    ├── courses/                 # Course data & page components (moved from src/courses/)
    │   ├── registry.ts          # COURSES array (unchanged, used by layouts)
    │   ├── dbms/
    │   │   ├── config.ts        # ★ course metadata (id, name, basePath, color, modules)
    │   │   ├── sidebarMeta.ts   # Sidebar module/topic structure (unchanged)
    │   │   ├── data/            # All data modules (unchanged)
    │   │   ├── pages/
    │   │   │   ├── TopicPage.tsx     # Mark "use client" (interactive)
    │   │   │   ├── TopicViewer.tsx   # Mark "use client"
    │   │   │   └── RevisionView.tsx  # Mark "use client"
    │   │   ├── components/
    │   │   │   └── AnimationEngine/  # All diagram components (unchanged, already client)
    │   │   └── svgs/
    │   ├── dsa/
    │   │   ├── config.ts
    │   │   ├── sidebarMeta.ts
    │   │   ├── types.ts
    │   │   ├── data/
    │   │   ├── pages/
    │   │   │   └── TopicPage.tsx     # Mark "use client"
    │   │   └── components/           # Visualizations (unchanged, already client)
    │   └── python/
    │       ├── config.ts
    │       ├── sidebarMeta.ts
    │       ├── types.ts
    │       ├── data/
    │       ├── pages/
    │       │   └── TopicPage.tsx     # Mark "use client"
    │       ├── editor/
    │       │   ├── pyodideLoader.ts
    │       │   └── PyodideMonacoEditor.tsx  # Mark "use client"
    │       └── animations/           # All animation components (unchanged)
    │
    ├── hooks/
    │   └── (useSEO.ts removed — replaced by Next.js metadata)
    │
    └── types/
        └── index.ts             # Shared types (unchanged)
```

---

## Migration Phases

### Phase 0 — Preparation (no code changes)

**Goal:** Set up the Next.js project skeleton alongside existing code.

| Step | Action | Details |
|------|--------|---------|
| 0.1 | Create a git branch | `git checkout -b nextjs-migration` |
| 0.2 | Back up current config | Save copies of `vite.config.ts`, `tsconfig.json`, `package.json`, `index.html` |
| 0.3 | Install Next.js | `npm install next@latest` and remove Vite deps (`vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`) |
| 0.4 | Install Tailwind PostCSS plugin | `npm install @tailwindcss/postcss` (replaces `@tailwindcss/vite`) |
| 0.5 | Update `package.json` scripts | Replace `"dev": "vite"` → `"dev": "next dev -p 3000"`, `"build": "next build"`, `"start": "next start"` |
| 0.6 | Create `next.config.ts` | Basic config with path aliases, image domains, etc. |
| 0.7 | Create `postcss.config.mjs` | `export default { plugins: { "@tailwindcss/postcss": {} } }` |
| 0.8 | Update `tsconfig.json` | Add Next.js required settings (`"jsx": "preserve"`, add `"next-env.d.ts"` to includes, etc.) |
| 0.9 | Delete Vite files | Remove `vite.config.ts`, `index.html`, `src/main.tsx` |

---

### Phase 1 — Root Layout & Global Styles

**Goal:** Create the root layout that replaces `index.html` + `src/main.tsx`.

| Step | Action | Details |
|------|--------|---------|
| 1.1 | Create `src/app/layout.tsx` | Root layout with `<html>`, `<body>`, font setup via `next/font/google`, global CSS import |
| 1.2 | Move `src/index.css` → `src/app/globals.css` | Change `@import "tailwindcss"` to Tailwind v4 PostCSS-compatible syntax; keep all custom `@theme` and utility styles |
| 1.3 | Set up Google Fonts | Use `next/font/google` for Inter, Fira Code, Patrick Hand — self-hosted, zero CLS |
| 1.4 | Add Google Analytics | Use `next/script` with `strategy="afterInteractive"` in root layout |
| 1.5 | Add global metadata | Export `metadata` object from root layout (title, description, OG, Twitter defaults) |
| 1.6 | Verify | `npm run dev` — blank page should load with correct fonts, no errors |

**Key code — `src/app/layout.tsx`:**
```tsx
import type { Metadata } from 'next';
import { Inter, Fira_Code, Patrick_Hand } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const firaCode = Fira_Code({ subsets: ['latin'], variable: '--font-code' });
const patrickHand = Patrick_Hand({ weight: '400', subsets: ['latin'], variable: '--font-hand' });

export const metadata: Metadata = {
  title: { default: 'StudyTheSkill – Learn DBMS & DSA with Interactive Visuals', template: '%s | StudyTheSkill' },
  description: 'Master DBMS and Data Structures & Algorithms through hand-drawn visuals, interactive animations, and quizzes.',
  metadataBase: new URL('https://studytheskill.com'),
  openGraph: { type: 'website', siteName: 'StudyTheSkill', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', images: ['/og-image.png'] },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable} ${patrickHand.variable}`}>
      <body>{children}</body>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-HEX3DQK3E7" strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-HEX3DQK3E7');
      `}</Script>
    </html>
  );
}
```

---

### Phase 2 — Landing Page

**Goal:** Migrate the landing page to a Next.js Server Component.

| Step | Action | Details |
|------|--------|---------|
| 2.1 | Create `src/app/page.tsx` | Import and render `LandingPage` |
| 2.2 | Audit `LandingPage.tsx` | Identify interactive parts needing `"use client"` vs. static parts that can be server-rendered |
| 2.3 | Split if needed | If LandingPage uses hooks (useState, useEffect, etc.), add `"use client"` directive. Otherwise keep as server component for SEO benefit |
| 2.4 | Remove `useSEO` call | Replace with `generateMetadata` export in `src/app/page.tsx` (or parent layout) |
| 2.5 | Delete static hero shell | The `#static-hero` HTML from old `index.html` is no longer needed — SSR renders real content immediately |
| 2.6 | Verify | Landing page renders at `/` with correct SEO meta tags in page source |

---

### Phase 3 — Shared Course Layout

**Goal:** Create a reusable course layout component that replaces `MainLayout.tsx`.

| Step | Action | Details |
|------|--------|---------|
| 3.1 | Create `src/components/CourseLayout.tsx` | Client component (`"use client"`) containing Navbar + Sidebar + content slot. Replace `useOutletContext` with React Context or direct props |
| 3.2 | Migrate `Navbar.tsx` | Add `"use client"` directive; replace any `react-router-dom` imports (`Link`, `useLocation`) with `next/link` and `next/navigation` equivalents |
| 3.3 | Migrate `Sidebar.tsx` | Add `"use client"`; replace `<Link>` from react-router with `next/link`; replace `useParams` with `useParams` from `next/navigation` |
| 3.4 | Create course-specific layouts | `src/app/dbms/layout.tsx`, `src/app/dsa/layout.tsx`, `src/app/python-visual-series/layout.tsx` — each imports `CourseLayout` and passes the correct course config |
| 3.5 | Verify | Navigate to `/dbms` — should see Navbar + Sidebar with correct course modules |

**Key code — `src/app/dbms/layout.tsx`:**
```tsx
import { CourseLayout } from '@/components/CourseLayout';
import { dbmsCourse } from '@/courses/dbms/config';

export default function DBMSLayout({ children }: { children: React.ReactNode }) {
  return <CourseLayout course={dbmsCourse}>{children}</CourseLayout>;
}
```

**Routing replacement map:**

| react-router-dom | next/navigation or next/link |
|---|---|
| `<Link to={...}>` | `<Link href={...}>` (from `next/link`) |
| `useLocation()` | `usePathname()` (from `next/navigation`) |
| `useParams()` | `useParams()` (from `next/navigation`) |
| `useNavigate()` | `useRouter()` (from `next/navigation`) |
| `<Navigate to={...} replace />` | `redirect(...)` (from `next/navigation`) in server components |
| `<Outlet context={...}>` | `{children}` prop + React Context if needed |

---

### Phase 4 — Course Index Redirects

**Goal:** Replicate the "redirect to first topic" behavior for `/dbms`, `/dsa`, `/python-visual-series`.

| Step | Action | Details |
|------|--------|---------|
| 4.1 | Create `src/app/dbms/page.tsx` | Server component that calls `redirect('/dbms/<first-topic-slug>')` |
| 4.2 | Create `src/app/dsa/page.tsx` | Same pattern for DSA |
| 4.3 | Create `src/app/python-visual-series/page.tsx` | Same pattern for Python |
| 4.4 | Verify | Hitting `/dbms` redirects to `/dbms/roadmap-to-dbms` (or whatever the first topic slug is) |

**Key code — `src/app/dbms/page.tsx`:**
```tsx
import { redirect } from 'next/navigation';
import { DBMS_SIDEBAR_MODULES } from '@/courses/dbms/sidebarMeta';

export default function DBMSIndexPage() {
  redirect(`/dbms/${DBMS_SIDEBAR_MODULES[0].topics[0].slug}`);
}
```

---

### Phase 5 — Topic Pages (The Big One)

**Goal:** Migrate all three course TopicPage components to Next.js dynamic routes.

| Step | Action | Details |
|------|--------|---------|
| 5.1 | Create `src/app/dbms/[topicSlug]/page.tsx` | Server component that: (a) looks up topic data by slug, (b) exports `generateMetadata` for SSR SEO, (c) exports `generateStaticParams` for SSG, (d) renders the client `<TopicPage>` component |
| 5.2 | Create `src/app/dsa/[topicSlug]/page.tsx` | Same pattern for DSA |
| 5.3 | Create `src/app/python-visual-series/[topicSlug]/page.tsx` | Same pattern for Python |
| 5.4 | Migrate DBMS `TopicPage.tsx` | Add `"use client"`; replace `useParams` → `next/navigation`; remove `useSEO` calls; receive topic data as props or look it up client-side |
| 5.5 | Migrate DSA `TopicPage.tsx` | Same |
| 5.6 | Migrate Python `TopicPage.tsx` | Same; `PyodideMonacoEditor` stays lazy with `next/dynamic` |
| 5.7 | Remove `React.lazy` wrappers | Not needed — Next.js handles route-level code splitting automatically. For heavy client components (Monaco, Pyodide), use `next/dynamic` with `ssr: false` |
| 5.8 | Add `generateStaticParams` | Pre-generate all topic pages at build time for maximum SSR/SSG performance |
| 5.9 | Verify | All topic pages render with correct content; view page source confirms SSR HTML |

**Key code — `src/app/dbms/[topicSlug]/page.tsx`:**
```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DBMS_SIDEBAR_MODULES } from '@/courses/dbms/sidebarMeta';
import { TopicPage } from '@/courses/dbms/pages/TopicPage';

// SSG: pre-render all topic pages at build time
export function generateStaticParams() {
  return DBMS_SIDEBAR_MODULES.flatMap(m =>
    m.topics.map(t => ({ topicSlug: t.slug }))
  );
}

// SSR SEO: dynamic metadata per topic
export function generateMetadata({ params }: { params: { topicSlug: string } }): Metadata {
  const topic = DBMS_SIDEBAR_MODULES
    .flatMap(m => m.topics)
    .find(t => t.slug === params.topicSlug);
  if (!topic) return {};
  return {
    title: topic.title,
    description: `Learn ${topic.title} in DBMS — interactive visuals, animations, and quizzes.`,
    openGraph: { title: topic.title, url: `/dbms/${topic.slug}` },
  };
}

export default function DBMSTopicRoute({ params }: { params: { topicSlug: string } }) {
  const topic = DBMS_SIDEBAR_MODULES
    .flatMap(m => m.topics)
    .find(t => t.slug === params.topicSlug);
  if (!topic) notFound();
  return <TopicPage />;
}
```

**`React.lazy` → `next/dynamic` replacement map:**

| Current (Vite) | Next.js Equivalent |
|---|---|
| `React.lazy(() => import('./pages/TopicPage'))` | Not needed — automatic route splitting |
| `React.lazy(() => import('../editor/PyodideMonacoEditor'))` | `dynamic(() => import('../editor/PyodideMonacoEditor'), { ssr: false })` |
| `<Suspense fallback={<PageLoader />}>` | `loading.tsx` file or `next/dynamic` `loading` option |

---

### Phase 6 — SEO Upgrades

**Goal:** Replace client-side SEO with server-rendered metadata.

| Step | Action | Details |
|------|--------|---------|
| 6.1 | Delete `src/hooks/useSEO.ts` | No longer needed — metadata is server-rendered |
| 6.2 | Remove all `useSEO()` calls | From TopicPage components and LandingPage |
| 6.3 | Add `generateMetadata` to every `[topicSlug]/page.tsx` | Already done in Phase 5 |
| 6.4 | Create `src/app/sitemap.ts` | Programmatically generate sitemap from course registry |
| 6.5 | Create `src/app/robots.ts` | Generate robots.txt with Next.js convention |
| 6.6 | Delete old static sitemap files | Remove `public/sitemap*.xml` and `public/robots.txt` (replaced by dynamic generation) |
| 6.7 | Delete `scripts/generate-sitemap.ts` | No longer needed |
| 6.8 | Verify | View page source — all meta tags rendered in initial HTML; `curl /sitemap.xml` returns valid sitemap |

**Key code — `src/app/sitemap.ts`:**
```tsx
import type { MetadataRoute } from 'next';
import { COURSES } from '@/courses/registry';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://studytheskill.com';
  const entries: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1.0 },
  ];
  for (const course of COURSES) {
    for (const mod of course.modules) {
      for (const topic of mod.topics) {
        entries.push({
          url: `${baseUrl}${course.basePath}/${topic.slug}`,
          lastModified: new Date(),
          changeFrequency: 'weekly',
          priority: 0.8,
        });
      }
    }
  }
  return entries;
}
```

---

### Phase 7 — Optimizations & Polish

**Goal:** Leverage Next.js features for performance.

| Step | Action | Details |
|------|--------|---------|
| 7.1 | Add `next/image` | Replace any `<img>` tags with `<Image>` for automatic optimization (if applicable) |
| 7.2 | Add `loading.tsx` files | Per-course loading skeletons in `src/app/dbms/[topicSlug]/loading.tsx` etc. |
| 7.3 | Use `next/dynamic` for heavy components | Monaco editor, Pyodide, Recharts, XYFlow — load client-only with `{ ssr: false }` |
| 7.4 | Add `not-found.tsx` | Custom 404 page at `src/app/not-found.tsx` |
| 7.5 | Verify build output | `npm run build` — check page sizes, confirm static generation of topic pages |
| 7.6 | Test SSR output | `curl -s http://localhost:3000/dbms/roadmap-to-dbms | head -100` — confirm content in HTML source |

---

### Phase 8 — Testing & Validation

| Step | Action | Details |
|------|--------|---------|
| 8.1 | Functional test | Every route from the old app works in the new app |
| 8.2 | SSR verification | View source on topic pages — content appears in initial HTML |
| 8.3 | SEO verification | Meta tags (title, description, OG, Twitter, canonical) correct per page |
| 8.4 | Navigation test | Sidebar links, topic navigation, course switching all work |
| 8.5 | Mobile test | Responsive sidebar, mobile viewport, touch interactions |
| 8.6 | Performance test | Lighthouse score comparison (before/after) |
| 8.7 | Build test | `npm run build` completes, `npm start` serves correctly |
| 8.8 | Type check | `npx tsc --noEmit` passes |

---

### Phase 9 — Clean Up & Remove Old Dependencies

**Goal:** Remove all Vite / react-router artifacts.

| Step | Action | Details |
|------|--------|---------|
| 9.1 | Uninstall `react-router-dom` | `npm uninstall react-router-dom` |
| 9.2 | Uninstall Vite deps | `npm uninstall vite @vitejs/plugin-react @tailwindcss/vite` |
| 9.3 | Delete old files | `vite.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx` |
| 9.4 | Delete `src/components/MainLayout.tsx` | Replaced by `CourseLayout.tsx` + course-specific `layout.tsx` files |
| 9.5 | Remove course `index.tsx` lazy wrappers | `src/courses/dbms/index.tsx`, `dsa/index.tsx`, `python/index.ts` — replace with simple `config.ts` exports (no `React.lazy`, no `TopicPageComponent`) |
| 9.6 | Update `CourseConfig` type | Remove `TopicPageComponent` field — each course's page component is now referenced directly in its `[topicSlug]/page.tsx` |
| 9.7 | Global search for `react-router` | Ensure zero remaining imports from `react-router-dom` |
| 9.8 | Global search for `useSEO` | Ensure zero remaining calls |
| 9.9 | Verify | `npm run build` succeeds with zero errors |

---

## Component Migration Checklist

For each component, determine if it needs `"use client"`:

| Component | Needs `"use client"`? | Reason |
|---|---|---|
| `LandingPage.tsx` | **Yes** | Uses useState, useEffect, event handlers |
| `Navbar.tsx` | **Yes** | Uses useState (mobile menu), Link interactions |
| `Sidebar.tsx` | **Yes** | Uses useState, useParams, onClick handlers |
| `TopicHeadingBar.tsx` | Check | If it uses hooks/events → yes |
| `ConceptDefinitionSection.tsx` | Check | If pure render → no (server component) |
| `SketchyComponents.tsx` | Check | If uses framer-motion → yes |
| `ErrorBoundary.tsx` | **Yes** | Uses componentDidCatch (class component lifecycle) |
| `DBMS TopicPage.tsx` | **Yes** | Uses hooks, interactive animations |
| `DBMS TopicViewer.tsx` | **Yes** | Uses hooks, animations |
| `DBMS RevisionView.tsx` | **Yes** | Uses hooks |
| `DSA TopicPage.tsx` | **Yes** | Uses hooks, visualizations |
| `Python TopicPage.tsx` | **Yes** | Uses hooks, editor |
| All AnimationEngine/* | **Yes** | Uses framer-motion, event handlers |
| All Visualization/* | **Yes** | Uses hooks, canvas/SVG interactions |
| `PyodideMonacoEditor.tsx` | **Yes** | Uses browser APIs, Monaco, Pyodide |
| Data modules (data_module*.ts) | **No** | Pure data, can be imported in server components |
| `sidebarMeta.ts` | **No** | Pure data |
| `registry.ts` | **No** (needs refactor) | Currently references JSX and React.lazy — split into `config.ts` |
| Types (`types/index.ts`) | **No** | Pure type definitions |

---

## Key API Replacements Summary

```
react-router-dom          →  next/navigation + next/link
─────────────────────────────────────────────────────────
<BrowserRouter>           →  (removed — App Router is automatic)
<Routes> / <Route>        →  File-based routing (folders)
<Link to="...">           →  <Link href="...">      (next/link)
<Navigate to="..." replace/>  →  redirect("...")     (next/navigation)
<Outlet>                  →  {children}              (layout.tsx)
<Outlet context={...}>    →  React.createContext      (or props)
useLocation()             →  usePathname()            (next/navigation)
useParams()               →  useParams()              (next/navigation)
useNavigate()             →  useRouter()              (next/navigation)

React.lazy()              →  next/dynamic             (for client-only)
<Suspense>                →  loading.tsx              (or dynamic loading)

useSEO() hook             →  export metadata / generateMetadata
document.title = ...      →  (handled by metadata)
```

---

## Risk Assessment

| Risk | Impact | Mitigation |
|---|---|---|
| `framer-motion` SSR compatibility | Medium | Mark all framer-motion components as `"use client"` — they'll hydrate on client |
| Monaco editor SSR | High | Use `next/dynamic` with `{ ssr: false }` — Monaco cannot run on server |
| Pyodide WASM SSR | High | Use `next/dynamic` with `{ ssr: false }` — Pyodide requires browser APIs |
| Tailwind v4 + PostCSS | Low | Tailwind v4 supports PostCSS via `@tailwindcss/postcss` — minimal config change |
| `@xyflow/react` SSR | Medium | Mark as `"use client"` — uses DOM APIs |
| Recharts SSR | Low | Generally SSR-compatible, but if issues arise, use `next/dynamic` with `{ ssr: false }` |
| `useOutletContext` removal | Low | Replace with React Context or direct props through layout → children |
| Large DSA chunk | Low | Next.js automatic code splitting handles this; further split with `next/dynamic` if needed |
| Google Fonts loading | Low | `next/font` handles this better than manual `<link>` tags — auto self-hosted |
| Course registry refactor | Low | The `TopicPageComponent` field + `React.lazy` pattern is replaced by file-based routing — just remove that field |

---

## Estimated Effort per Phase

| Phase | Effort | Notes |
|---|---|---|
| Phase 0 — Preparation | ~30 min | Config file changes, dependency swap |
| Phase 1 — Root Layout | ~30 min | Straightforward, mostly copy from index.html |
| Phase 2 — Landing Page | ~20 min | Simple move + remove useSEO |
| Phase 3 — Shared Layout | ~1 hour | Most complex — Navbar/Sidebar routing migration |
| Phase 4 — Course Redirects | ~15 min | Three small files |
| Phase 5 — Topic Pages | ~2 hours | Three courses × (page wrapper + component migration) |
| Phase 6 — SEO Upgrades | ~30 min | Metadata exports, sitemap, robots |
| Phase 7 — Optimizations | ~45 min | next/dynamic, next/image, loading states |
| Phase 8 — Testing | ~1 hour | Thorough functional + SSR + SEO verification |
| Phase 9 — Cleanup | ~30 min | Remove all old code and Vite dependencies |
| **Total** | **~7-8 hours** | |

---

## Execution Order

The phases are designed to be executed sequentially. Each phase builds on the previous one.

```
Phase 0 (Preparation)
    │
    ▼
Phase 1 (Root Layout)        ← app boots, blank page loads
    │
    ▼
Phase 2 (Landing Page)       ← "/" works
    │
    ▼
Phase 3 (Shared Layout)      ← course layouts render Navbar + Sidebar
    │
    ▼
Phase 4 (Redirects)          ← "/dbms" → "/dbms/first-topic"
    │
    ▼
Phase 5 (Topic Pages)        ← all content pages work with SSR
    │
    ▼
Phase 6 (SEO)                ← metadata, sitemap, robots
    │
    ▼
Phase 7 (Optimizations)      ← polish
    │
    ▼
Phase 8 (Testing)            ← verify everything
    │
    ▼
Phase 9 (Cleanup)            ← remove all old code and Vite dependencies
```

---

## Notes

- **No data layer changes needed.** All course data is static TypeScript — it works identically in Next.js server and client components.
- **The `sidebarTitle` field uses JSX** (`<>DBMS<br/>MASTER</>`) — the registry/config file that exports this must either be a `.tsx` file or the JSX must be handled in a client component.
- **`process.env.API_KEY` / `GEMINI_API_KEY`** is defined in `vite.config.ts` but never used in source code — safe to drop entirely.
- **The static hero shell** in `index.html` (`#static-hero`) exists only to show content before React hydrates — SSR eliminates this need entirely.
- **No backend changes needed** — this is a purely client-side app with embedded data. Next.js will serve it as a static/SSR frontend.
