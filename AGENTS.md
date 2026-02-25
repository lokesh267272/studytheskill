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
- The large chunk warning during `npm run build` (~1.6 MB JS bundle) is expected and does not indicate an error.
- Path alias `@/` maps to `./src/` (configured in both `tsconfig.json` and `vite.config.ts`).
