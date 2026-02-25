# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

StudyTheSkill is a purely client-side React SPA for learning CS concepts (DBMS and DSA courses). There is no backend, no database, and no external API dependencies. All course content is embedded as static TypeScript data modules.

### Development commands

See `package.json` scripts:
- `npm run dev` — starts Vite dev server on port 3000 (host `0.0.0.0`)
- `npm run build` — production build (outputs to `dist/`)
- `npm run preview` — preview the production build

### Type checking

No ESLint is configured. Use TypeScript directly for static analysis:
- `npx tsc --noEmit` — runs full type checking

### Notes

- The `GEMINI_API_KEY` env var referenced in `vite.config.ts` is not used by any source code; it is safe to leave unset.
- Path alias `@/` maps to `./src/` (configured in both `tsconfig.json` and `vite.config.ts`).
- Route-level code splitting is in place via `React.lazy()` — each course (DBMS/DSA) is a separate lazy chunk. The lightweight sidebar metadata files (`sidebarMeta.ts`) are loaded eagerly for navigation; heavy content + page components load on demand.
- The DSA chunk (~1 MB production) is the largest due to 9 data modules + 9 Telugu translations + visualization components. Further splitting (per-module lazy loading) would require restructuring the DSA data layer.
