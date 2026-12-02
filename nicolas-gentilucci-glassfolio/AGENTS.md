## Toolchain
- Package manager and task runner: Bun. Use `bun install`, `bun run dev`, `bun run build`, `bun run test`, `bun run lint`, `bun run format`.
- Build output is a static single-page app under `dist/`, published under the `/nicolasgentilucci/` base path (see `vite.config.ts` and `src/router.tsx`).
- The removed external AI-editor toolchain must never be reintroduced (no packages, configs, dot-directories or error-reporting shims from it) — see DR-CNS-4 in `.context/DESIGN-RULES.md`.
- Key locations: routes and head metadata in `src/routes/`, portfolio UI in `src/components/portfolio/`, theme tokens and the `glass` utility in `src/styles.css`.

## Portfolio
- Single-page portfolio lives in src/components/portfolio/Portfolio.tsx; animations use framer-motion (why: scroll-linked and spring effects).
- Glass look comes from the `glass` utility in src/styles.css; brand icons are inline SVGs because lucide-react no longer ships them.
