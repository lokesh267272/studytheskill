# Phase 5 — Detailed Topic Pages Migration Plan

Phase 5 is the largest phase. This plan breaks it into **6 sub-phases** so each step is manageable and independently testable.

---

## File Count Summary

| Course | Pages | Components | Data | Animations/SVGs | Total |
|--------|-------|------------|------|-----------------|-------|
| Shared | — | 4 | — | — | 4 |
| DBMS | 3 | 22 (AnimationCanvas + 21 diagrams) | ~25 | 2 SVGs | ~52 |
| DSA | 1 | 13 (Quiz, SketchyUI, 10 Visualizations, CodeSnippet, AlgorithmStepWalker) | ~21 | 3 SVGs | ~38 |
| Python | 1 | 2 (editor) | already copied | ~50 animations | ~53 |
| **Total** | **5** | **41** | **~46** | **~55** | **~147** |

---

## Sub-Phase 5A — Shared Components (~10 min)

**Goal:** Copy the 4 shared components that all courses depend on.

| File | Source | Changes |
|------|--------|---------|
| `src/components/Controls/SketchyComponents.tsx` | Copy as-is | None (no hooks, no router) |
| `src/components/TopicHeadingBar.tsx` | Copy as-is | None |
| `src/components/ConceptDefinitionSection.tsx` | Copy as-is | None |
| `src/components/ErrorBoundary.tsx` | Copy | Add `"use client"` (class component) |

**Verify:** `npx tsc --noEmit` passes.

---

## Sub-Phase 5B — DBMS Course (~45 min)

**Goal:** Migrate all DBMS topic page components, data, and diagrams.

### Step 5B.1 — Data Layer (copy as-is)
- `src/courses/dbms/data/index.ts`
- `src/courses/dbms/data/flashcards.ts`
- `src/courses/dbms/data/data_module_roadmap.tsx`
- `src/courses/dbms/data/data_module1.ts` … `data_module10.ts`
- `src/courses/dbms/data/data_module*_telugu.ts` (all Telugu files)

No changes needed — pure data.

### Step 5B.2 — SVGs (copy as-is)
- `src/courses/dbms/svgs/DBMSRoadmapSVG.tsx`
- `src/courses/dbms/svgs/dbmsroadmap.tsx`

### Step 5B.3 — Diagram Components
Copy all 21 diagram files from `src/courses/dbms/components/AnimationEngine/`.

Add `"use client"` to these 5 (they use hooks or framer-motion):
- `AcidDiagram.tsx` (useState, useEffect, framer-motion)
- `DbmsVsFilesDiagram.tsx` (useState, useEffect, framer-motion)
- `TypesOfDbDiagram.tsx` (framer-motion)
- `DbmsArchitectureDiagram.tsx` (framer-motion)
- `DatabaseUsersDiagram.tsx` (framer-motion)

The other 16 diagrams are pure presentational — copy as-is.

### Step 5B.4 — AnimationCanvas
Copy `AnimationCanvas.tsx`. Add `"use client"` (uses useState, useEffect).

### Step 5B.5 — Pages
| File | Changes |
|------|---------|
| `RevisionView.tsx` | Add `"use client"` |
| `TopicViewer.tsx` | Add `"use client"`, replace `useOutletContext` → `useLayoutContext`, replace `useNavigate` → `useRouter` |
| `TopicPage.tsx` | Add `"use client"`, replace `useParams`/`Navigate` → Next.js, remove `useSEO` |

### Step 5B.6 — Wire into Route
Update `src/app/dbms/[topicSlug]/page.tsx`:
- Import DBMS `TopicPage`
- Add `generateMetadata` for SSR SEO
- Add `generateStaticParams` for SSG

**Verify:** Navigate to `/dbms/what-is-dbms` — full content renders with animations.

---

## Sub-Phase 5C — DSA Course (~60 min)

**Goal:** Migrate DSA topic page, all visualizations, quiz, and data.

### Step 5C.1 — DSA Types & SVGs
- `src/courses/dsa/types.ts` (already have partial — verify complete)
- `src/courses/dsa/svg/DSARoadmapSVG.tsx`
- `src/courses/dsa/svg/StackSVGVisualization.tsx`
- `src/courses/dsa/svg/dsaroadmap.tsx`

### Step 5C.2 — DSA Components
Copy all 13 component files. Add `"use client"` to all except `CodeSnippet.tsx`:

| Component | `"use client"` reason |
|-----------|----------------------|
| `Quiz.tsx` | useState, framer-motion |
| `SketchyUI.tsx` | framer-motion |
| `Visualizations.tsx` | useState, useEffect, useRef, framer-motion, recharts |
| `ArrayVisualizations.tsx` | useState, framer-motion |
| `LinkedListVisualizations.tsx` | useState, useEffect, framer-motion |
| `StackVisualizations.tsx` | useState, framer-motion |
| `QueueVisualizations.tsx` | useState, framer-motion |
| `TreeVisualizations.tsx` | useState, useEffect, framer-motion |
| `StringVisualizations.tsx` | useState, framer-motion |
| `HashingVisualizations.tsx` | useState, framer-motion |
| `SearchingVisualizations.tsx` | useState, useEffect, framer-motion |
| `AlgorithmStepWalker.tsx` | framer-motion |
| `CodeSnippet.tsx` | None (pure JSX) |

### Step 5C.3 — DSA Data
Copy all ~21 data files:
- `data/data.tsx` (aggregator)
- `data/data_module1.tsx` … `data_module9.tsx`
- `data/data_module_roadmap.tsx`
- `data/data_module*_telugu.ts`
- `data/dsaMeta.ts`

Note: `data_module2.tsx`, `data_module8.tsx`, `data_module9.tsx` use `framer-motion` — they'll be client-imported.

### Step 5C.4 — DSA TopicPage
Copy `TopicPage.tsx`:
- Add `"use client"`
- Replace `useParams`, `Navigate`, `useNavigate`, `useOutletContext` → Next.js equivalents
- Remove `useSEO`

### Step 5C.5 — Wire into Route
Update `src/app/dsa/[topicSlug]/page.tsx`:
- Import DSA `TopicPage`
- Add `generateMetadata`
- Add `generateStaticParams`

**Verify:** Navigate to `/dsa/module-5-stacks-1-intro-terms` — stack visualizations work.

---

## Sub-Phase 5D — Python Course (~60 min)

**Goal:** Migrate Python topic page, all 50 animations, and the Monaco/Pyodide editor.

### Step 5D.1 — Python Data (already done)
Data modules + Telugu files were copied in Phase 2. Need to copy `data/index.ts` if not already present.

### Step 5D.2 — Animation Types & Shared
- `animations/types.ts` (already copied in Phase 2)
- `animations/shared/MemoryAllocationGrid.tsx` — add `"use client"` (framer-motion)

### Step 5D.3 — Animation Components (~50 files)
Copy all animation files from `animations/module1/` through `animations/module9/` plus `animations/module8/shared/`.

Add `"use client"` to all (they all use hooks and/or framer-motion and/or window APIs).

### Step 5D.4 — AnimationRenderer
Copy `animations/AnimationRenderer.tsx`. Add `"use client"`.

### Step 5D.5 — Editor
- Copy `editor/pyodideLoader.ts` (no changes — browser-only utility)
- Copy `editor/PyodideMonacoEditor.tsx` — add `"use client"`
- In TopicPage, load via `next/dynamic` with `{ ssr: false }` (Monaco/Pyodide can't run on server)

### Step 5D.6 — Python TopicPage
Copy `pages/TopicPage.tsx`:
- Add `"use client"`
- Replace `useParams`, `Navigate`, `useNavigate`, `useOutletContext`, `Link` → Next.js equivalents
- Remove `useSEO`
- Replace `React.lazy(() => import('../editor/PyodideMonacoEditor'))` with `next/dynamic`

### Step 5D.7 — Wire into Route
Update `src/app/python-visual-series/[topicSlug]/page.tsx`:
- Import Python `TopicPage`
- Add `generateMetadata`
- Add `generateStaticParams`

**Verify:** Navigate to `/python-visual-series/what-is-programming` — animations + editor work.

---

## Sub-Phase 5E — SEO Metadata (~15 min)

**Goal:** Add `generateMetadata` + `generateStaticParams` to all three `[topicSlug]/page.tsx` files.

Each file gets:
```tsx
export async function generateMetadata({ params }) {
  // Look up topic title from sidebarMeta
  return { title: topic.title, description: `Learn ${topic.title}...` };
}

export function generateStaticParams() {
  // Return all topic slugs for SSG
  return modules.flatMap(m => m.topics.map(t => ({ topicSlug: t.slug })));
}
```

**Verify:** `curl` page source — title/description in HTML for topic pages.

---

## Sub-Phase 5F — Full Verification (~15 min)

| Test | Route | What to check |
|------|-------|---------------|
| DBMS content | `/dbms/what-is-dbms` | Definitions, breakdown, animation, quiz |
| DBMS revision | `/dbms/revision` | Flashcards render |
| DBMS roadmap | `/dbms/dbms-learning-roadmap` | Roadmap SVG |
| DSA content | `/dsa/module-5-stacks-1-intro-terms` | Stack visualization, quiz |
| DSA Telugu | Toggle Telugu mode on any topic | Telugu text appears |
| Python content | `/python-visual-series/what-is-programming` | Animation renders |
| Python editor | `/python-visual-series/first-program-print-hello` | Monaco editor loads |
| Navigation | Click sidebar topics | Content updates, scroll resets |
| Type check | `npx tsc --noEmit` | Zero errors |
| Build | `npm run build` | All pages pre-render |

---

## Execution Order

```
5A (Shared Components)     ← 10 min
  │
  ▼
5B (DBMS Course)           ← 45 min, test DBMS
  │
  ▼
5C (DSA Course)            ← 60 min, test DSA
  │
  ▼
5D (Python Course)         ← 60 min, test Python
  │
  ▼
5E (SEO Metadata)          ← 15 min
  │
  ▼
5F (Full Verification)     ← 15 min
```

**Total estimated: ~3.5 hours**

Each sub-phase is independently committable and testable. If anything breaks, you only need to debug that one course.

---

## Key Gotchas to Watch For

1. **DSA Quiz is cross-referenced by DBMS** — `TopicViewer.tsx` imports `QuizComponent` from `../../dsa/components/Quiz`. Copy DSA Quiz in 5B or 5C — just make sure it exists before DBMS TopicViewer is tested.
2. **Data modules with JSX** — DSA data modules (`.tsx`) contain React JSX for inline content sections. They import visualization components. These must all be client-compatible.
3. **`useOutletContext` → `useLayoutContext`** — Already created the context in Phase 3's `CourseLayout.tsx`. Import `useLayoutContext` from `@/components/CourseLayout`.
4. **`data_module_roadmap.tsx` (DBMS)** — Uses `useState`/`useEffect` for the roadmap interactive component. Needs `"use client"`.
5. **Python `React.lazy`** — Replace with `next/dynamic({ ssr: false })` for PyodideMonacoEditor.
6. **`recharts` in DSA** — Used by `Visualizations.tsx`. Client-only library, covered by `"use client"`.
