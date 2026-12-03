# Design Rules — nicolasgentilucci

> **Status: VALIDATED 2026-12-02 (oracle review of the profiler draft) — pending user approval.**
> Supersedes the profiler bootstrap draft of 2026-12-02. Written for the END STATE of the planned
> migration (glassfolio TanStack Start app becomes the only site; legacy static root and all
> Lovable tooling removed), so every rule here holds after the migration, not for the half-state.
> Scope tags: `[migration]` = enforced while migrating; `[always]` = holds permanently afterwards.
> MUST = blocking; SHOULD = follow unless the user overrides and the reason is recorded here.
> The `UI & Delivery` (DR-UI-*) section is intentionally omitted: this portfolio does not follow
> the web-theme `--ui-*` contract; the design system is pinned in `src/styles.css` (see DR-DGN-1).

## Purpose

One artifact, one audience: a personal developer portfolio delivered as a **client-rendered,
static-hostable web app** (TanStack Start + React 19 + TypeScript, in
`nicolas-gentilucci-glassfolio/`) presenting projects (`Portfolio.tsx` sections) and contact
links, published on GitHub Pages. The repo contains no other deliverable: no backend, no CMS,
no secondary site. Legacy static files (root `index.html`, `assets/`) and every Lovable artifact
(`.lovable/`, `src/lib/lovable-error-reporting.ts`, `@lovable.dev/vite-tanstack-config`, the
LOVABLE block in `AGENTS.md`) exist only in git history, never in the working tree.

- DR-PUR-1 `[always]` MUST: the repository's single user-facing deliverable is the TanStack Start
  portfolio app; any new feature or file must serve that app/its delivery or the repo's own
  governance (`.context/`, `.opencode/`, `plan/`, `AGENTS.md`, `README.md`). Nothing else.
- DR-PUR-2 `[migration]` MUST: at migration completion, the checklist is objective:
  `grep -ri lovable` over tracked files (excluding `.git/`, `node_modules/`) → 0 hits;
  root `index.html` and `assets/` absent; `bun run build`, `bun run test`, `bun run lint` all
  pass; the static build output directory (e.g. `.output/public` under nitro) exists and the
  site loads under the GitHub Pages base path (DR-NFR-1).

## Users and Use Cases

- **U-1 — Public visitor (recruiter/collaborator)** `[confirmed]`: views one page — intro,
  Technical Expertise (4 cards), Projects (4 projects + "More Open-Source Work" link),
  Get in Touch (location, email, GitHub/LinkedIn/X) — and follows outbound links to GitHub,
  GitHub Pages project sites, or email. No accounts, no forms that submit anywhere, no first-party
  data collection at all.
- **U-2 — Owner / coding-agent maintenance** `[corrected: Lovable → local toolchain]`: the owner
  and OpenCode-driven agents edit content, tokens and routes locally with Bun/Vite
  (`bun dev`, `bun run build|lint|test|format`) and publish to GitHub Pages. There is no hosted
  AI editor: all changes happen through these tools only.
- **U-3 — Agent onboarding** `[new]`: `AGENTS.md` (Lovable block removed) is the entry point for
  future agents; it states the Bun command set, the no-Lovable rule, and pointers to
  `src/routes` / `src/components/portfolio` / `src/styles.css`.

## Constraints

- DR-CNS-1 `[always]` MUST: **static-only deliverable**. The build output is fully static files
  servable by GitHub Pages (`https://nicogenti.github.io/nicolasgentilucci/`). No request-time
  server, no server functions, no SSR runtime entry (`src/server.ts`, `src/start.ts` deleted),
  no server-side state. Anything requiring a backend is out of scope for this repo.
- DR-CNS-2 `[always]` MUST: **Bun is the only package manager**; `bun.lock` is authoritative.
  No extra lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`).
- DR-CNS-3 `[always]` MUST: **quality gate**: `bun run test` (Vitest) and `bun run lint`
  (ESLint 9, Prettier-compatible config) pass before any commit to the main branch or publish.
- DR-CNS-4 `[migration]` MUST: **Lovable-free maintenance contract** (replaces the drafted
  LOVABLE boundary rules, which are deleted with the tooling):
  - No Lovable package, config, `.lovable/` directory, or `lovable-*` file in tracked paths.
  - Error reporting after migration: the root error component logs to `console.error` only
    (or a self-owned reporter); no global `window.__lovable*` hooks.
  - Git hygiene kept from the old block because it is good practice, not because of Lovable:
    do not force-push or rebase already-published history; never store secret values in the repo
    (this repo has none and must never gain them — DR-DATA-1).
- DR-CNS-5 `[migration]` MUST: **legacy root removed outright** — root `index.html` + `assets/`
  deleted (not copied to `legacy/`; git history preserves them at every commit). No tracked
  Hyperspace/jQuery/webfont files remain after migration.
- DR-CNS-6 `[migration]` MUST: **content parity** — the migrated page preserves titles, target
  URLs and factual claims of: the 4 expertise items (Backend & .NET Systems, Multi-Agent AI
  Orchestration, Automation & Scripting, Cloud & DevOps); 4 projects (OpenCode Orchestrator Kit →
  github.com/NicoGenti/opencode-orchestrator-kit; Azure DevOps Smart Backup →
  nicogenti.github.io/Smartbackup/; SharePoint Online Backup Suite →
  nicogenti.github.io/SharePointBackup/; R Automation & Batch Runtime →
  nicogenti.github.io/AutomationRForCentOs7/) plus a "more open-source work" link
  (github.com/NicoGenti?tab=repositories); contacts (Ancona, Marche, Italy;
  nicolas.gentilucci@live.it; GitHub NicoGenti; LinkedIn profile URL; X/Twitter @NicoGentilucci).
  Copy may be reworded to glass-style prose; facts, titles and URLs must not drift.
  Verified smoke test: DR-NFR-6.
- DR-CNS-7 `[deferred]`: CI/CD is explicitly out of scope (user decision, migration spec
  2026-12-02). Publishing stays manual/branch-based GitHub Pages.

## Architectural Style

- DR-ARC-1 `[always]` MUST: **SPA delivered as static output**. TanStack Start is configured for
  one of its two officially supported static modes — SPA mode (static shell, client-rendered) or
  static prerendering (per-route prerendered HTML) — with no SSR runtime: no server entry
  (`src/server.ts`, `src/start.ts` are deleted), no Cloudflare/Worker/nitro server preset, and the
  `@lovable.dev/vite-tanstack-config` wrapper replaced by a plain Vite + TanStack Start plugin
  config.
- DR-ARC-2 `[always]` MUST: **file-based routing** in `src/routes/` (`__root.tsx` + one content
  route `/` while the site is single-page). `src/routeTree.gen.ts` is generated by
  `@tanstack/router-plugin` and MUST NOT be hand-edited; generation is part of dev/build.
- DR-ARC-3 `[always]` MUST: **shadcn/Radix + Tailwind 4 CSS-first + framer-motion** are the only
  UI stacks. Radix primitives via `src/components/ui/`, Tailwind configured entirely inside
  `src/styles.css` (no `tailwind.config.js`, no PostCSS plugin), animation via framer-motion
  only (no ad-hoc CSS keyframe systems for scroll/spring effects).
- DR-ARC-4 `[always]` SHOULD: state stays client-side and minimal. TanStack Query exists but
  there is no remote data (DR-DATA-1): do not add loaders, server functions, or queries until a
  real need exists (YAGNI).

## Module Boundaries

- DR-MOD-1 `[always]` MUST: `src/routes/` = routing and `head()` metadata only; it delegates all
  rendering to components and holds no content data.
- DR-MOD-2 `[always]` MUST: `src/components/portfolio/` = page sections and the content truth
  (skills/projects/contacts as typed TS arrays — as in `Portfolio.tsx` today). New sections are
  components here, not inline JSX in route files.
- DR-MOD-3 `[always]` MUST: `src/components/ui/` = vendored shadcn primitives (new-york style,
  per `components.json`: aliases `@/components`, `@/lib/utils`, `@/hooks`); their internals are
  not hand-modified — compose or wrap instead. Unused vendored primitives staying is acceptable
  (tree-shaken); pruning is optional cleanup, never blocking.
- DR-MOD-4 `[always]` MUST: `src/styles.css` = the single design-system source: color/font/glow
  tokens, radius scale, `.glass` utility, custom variants. Components consume tokens via Tailwind
  classes; they do not define their own color literals (exception: inline SVG brand icons using
  `fill="currentColor"`).
- DR-MOD-5 `[always]` MUST: `src/lib/` = shared helpers (`utils.ts` `cn()` and self-owned
  utilities only); `src/hooks/` = shared React hooks; `src/test/` = Vitest specs;
  `public/` = favicon/robots only. No other top-level source directories without a rule change.

## Data and Integrations

- DR-DATA-1 `[always]` MUST: **no backend, no persistence, no secrets**. No database, no APIs,
  no `fetch()` to first-party servers, no analytics, no env vars carrying secrets. The only
  build-time env is Vite's public `import.meta.env.BASE_URL` (base path, DR-NFR-1).
- DR-DATA-2 `[always]` MUST: **integrations are outbound hyperlinks only**, and every external
  anchor uses `target="_blank" rel="noopener"` (GitHub profile/repos, three GitHub Pages project
  sites, mailto, LinkedIn, X).
- DR-DATA-3 `[always]` MUST: **fonts load via `<link>`** (preconnect + stylesheet) in the
  `__root.tsx` `head()`, families named as `--font-*` tokens in `@theme inline`. Never `@import`
  a remote URL into `src/styles.css` (build resolves only filesystem imports — existing file
  contract, kept verbatim in intent).
- DR-DATA-4 `[migration]` MUST: content is authored in code (typed arrays in portfolio
  components), not in JSON/CMS files; a future CMS would require a new design-rules revision.

## Non-Functional Requirements

- DR-NFR-1 `[migration]` MUST: **base-path correctness**. The app is fully functional under the
  GitHub Pages project base `https://nicogenti.github.io/nicolasgentilucci/`: Vite `base` /
  router `basepath` set to match, and no root-absolute asset references (`href="/favicon.ico"` —
  present today in `__root.tsx` — must resolve against the base). Routing must survive static
  hosting: either every route is prerendered to its own HTML path, or a Pages SPA fallback is
  deployed (`404.html` = `index.html`) so client-side routing never 404s. Checkable: open the
  published page; no asset 404s; all in-app links work from the subpath.
- DR-NFR-2 `[migration]` MUST: **one language, everywhere**. `lang` attribute, `<title>`, meta
  description and visible copy share a language: English (matches the portfolio copy and the
  legacy site's `lang="en"`; fixes today's `lang="it"` + Italian meta + English content mix).
  If a real second language is ever wanted, that is i18n work → deferred (DR-NFR-7).
- DR-NFR-3 `[always]` MUST: **accessibility floor**: `prefers-reduced-motion` is honored for all
  framer-motion effects (e.g. `useReducedMotion()` gating the `Reveal`/tilt animations, or CSS
  media fallback); icon-only links carry `aria-label`s; heading hierarchy h1→h2→h3 is kept;
  focus states remain visible.
- DR-NFR-4 `[always]` SHOULD: **performance sanity, measured not gated**: initial route JS
  ≤ 400 KB gzip, total transfer ≤ 1.5 MB, fonts `display=swap`, only font weights in use loaded.
  A Lighthouse run before publish
  suffices; CI gating would be new tooling (deferred).
- DR-NFR-5 `[always]` MUST: **responsive from 360px up**. Layout verified at ~360px, 768px,
  1280px and 1920px before publish (Tailwind `md:` layout of `Portfolio.tsx` is the baseline).
- DR-NFR-6 `[migration]` MUST: **tests encode the contract**: keep the routing smoke test
  (`src/test/app-routing.test.tsx` — `/` matches instead of 404) and add one content-parity
  regression test asserting the DR-CNS-6 items (expertise count, 4 project titles, contact
  links) so future edits cannot silently drop them.
- DR-NFR-7 `[deferred]`: CI/CD, analytics, custom domain, i18n/l10n, SEO beyond per-route
  meta (`og:image`, sitemaps for a single route) — all explicitly deferred; revisit only on a
  user decision.

## Design Rules

- DR-DGN-1 `[always]` MUST: **tokens over literals**. All colors are defined in `:root`/`.dark`
  in oklch and surfaced through `@theme inline` (`--color-*`, `--font-*`, `--radius-*`,
  `--glass`, `--glow-1..3`); components use semantic Tailwind classes only. The dark-theme
  `.dark` block stays maintained even though the site currently defaults dark.
- DR-DGN-2 `[always]` MUST: **the glass look is the `.glass` utility + glow gradients**, not
  per-component ad-hoc glass styling; look variants evolve the utility/token set, never
  component-local boxes/shadows.
- DR-DGN-3 `[always]` MUST: **icon and motion conventions**: brand icons (GitHub, LinkedIn, X)
  are inline SVG components inside `Portfolio.tsx` (lucide-react lacks them); other icons use
  `lucide-react`; the shared easing constant (`ease`) and `Reveal`/`GlassCard` primitives are the
  only animation entry points for new sections.
- DR-DGN-4 `[always]` SHOULD: keep page content in one `Portfolio.tsx` while it stays small
  (< ~400 lines); split into `src/components/portfolio/` subcomponents when it grows beyond that
  (section per file), keeping the typed content arrays in one place.
- DR-DGN-5 `[migration]` MUST: **attribution settlement**: the new design reuses no Hyperspace
  assets, so no HTML5 UP/CCA 3.0 credit is required in the new page; the credit line
  ("Design based on HTML5 UP") lives with the removed legacy files in git history. If any
  Hyperspace CSS/JS/font/image were ever reintroduced into the deployed site, the attribution
  footer MUST be restored in the same change.

## Decision Log

| Date | Decision | Reason | Source | Retrieved |
|---|---|---|---|---|
| 2026-12-02 | Deliverable pinned to static-only output for GitHub Pages; SSR/server entries must not survive | Pages serves files only; current config targets a Cloudflare Worker SSR via `@lovable.dev/vite-tanstack-config`, incompatible with the target | `.opencode/PROJECT-PROFILE.md`, `nicolas-gentilucci-glassfolio/vite.config.ts`, `src/server.ts`, `src/start.ts` | 2026-12-02 |
| 2026-12-02 | Profiler's Lovable boundary constraints replaced by a Lovable-free maintenance contract (DR-CNS-4) | Migration deletes all Lovable tooling; DB/generated-file/connector clauses reference nonexistent subsystems; good-practice clauses (no force-push, no secrets) re-anchored | `nicolas-gentilucci-glassfolio/AGENTS.md`, `src/lib/lovable-error-reporting.ts`, migration spec (user-issued, 2026-12-02) | 2026-12-02 |
| 2026-12-02 | Legacy root site removed outright, not kept in `legacy/` | Git history preserves every removed file; a tracked copy would resurrect dead webfonts/scripts and confuse future agents | root `index.html`, `assets/`, `.opencode/PROJECT-PROFILE.md` | 2026-12-02 |
| 2026-12-02 | App stays at `nicolas-gentilucci-glassfolio/` (no flattening into repo root) | Minimal-diff migration, lower risk; revisit only if branch-based Pages publishing from the subdir proves painful | repo layout, migration spec | 2026-12-02 |
| 2026-12-02 | Copy language pinned to English (`lang="en"`, English meta) | Portfolio content and legacy site are English; current `lang="it"` + Italian meta is inconsistent | root `index.html`, `src/routes/__root.tsx`, `src/components/portfolio/Portfolio.tsx` | 2026-12-02 |
| 2026-12-02 | `twitter:site` meta removed (no replacement handle) | Current value `@Lovable` is a placeholder removed by the de-Lovable rule; no owner handle confirmed — contact links already surface the X profile | `src/routes/__root.tsx` | 2026-12-02 |
| 2026-12-02 | DR-ARC-1 names TanStack Start SPA mode / static prerendering as the only valid static delivery modes | Both are the officially supported ways to ship a Start app with no SSR runtime to a static host | https://tanstack.com/start/latest/docs/framework/react/guide/spa-mode ; https://tanstack.com/start/latest/docs/framework/react/guide/static-prerendering | 2026-12-02 |
| 2026-12-02 | DR-NFR-1 requires per-route prerender or a Pages SPA fallback (`404.html` = `index.html`) | TanStack Router deploy docs: static hosts must serve index.html for unknown routes or client-side routing 404s | https://tanstack.com/router/latest/docs/framework/react/how-to/deploy-to-production | 2026-12-02 |
