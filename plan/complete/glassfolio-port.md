---
id: glassfolio-port
title: Port static portfolio to glassfolio UX/UI structure, zero Lovable references
status: complete
created: 2026-12-02
updated: 2026-12-02
owner: plan-writer
executor: developer-fixer
outcome: SPA-mode start shells need the ClientOnly hydration fix on static hosts (upstream
comprehension: skipped
---

**Phase checklist:**

- [ ] Phase p1: Static build foundation — plain Vite + TanStack Start SPA at base `/nicolasgentilucci/`, SSR entries deleted, manifests Lovable-free, first tracked commit.
- [ ] Phase p2: Lovable scrub + head/language normalization — `.lovable/`, error-reporting shim, AGENTS LOVABLE block gone; `lang="en"`, English meta, base-aware favicon.
- [ ] Phase p3: Content parity + UX acceptance — DR-CNS-6 regression test, DR-DATA-2/DR-NFR-3 conformance, route renders with clean console.
- [ ] Phase p4: Publish continuity + legacy removal — README manual gh-pages flow, `404.html` SPA fallback, publish, USER flips Pages source, then delete root `index.html`/`assets/`.
- [ ] Phase p5: Final compliance gate — deliverable grep gate, `bun install`/`build`/`test`/`lint` green, DR-PUR-2 checklist walked with evidence.

## Goal

Adopt `nicolas-gentilucci-glassfolio/` as the one and only published site (glassfolio UX/UI), strip every
Lovable trace from the deliverable, publish manually to GitHub Pages from a new `gh-pages` branch (no CI),
delete the legacy static root (`index.html`, `assets/`) outright, and prove content parity plus quality gates
(DR-PUR-2). Continuity constraint: the live site `https://nicogenti.github.io/nicolasgentilucci/` must keep
working through every intermediate state — the legacy root keeps serving until the replacement is verified live.

## Success Criteria

1. Static build: `bun run build` produces a fully static SPA (`dist/index.html`, base-prefixed assets, no
   server/worker output) deployable at the Pages base `/nicolasgentilucci/` (DR-CNS-1, DR-ARC-1, DR-NFR-1).
2. Zero Lovable traces in the deliverable: all grep gates (Phase p5) return 0 hits; `.lovable/`,
   `src/lib/lovable-error-reporting.ts`, `src/start.ts`, `src/server.ts` absent; no `window.__lovable*` hooks (DR-CNS-4).
3. Content parity preserved and pinned: DR-CNS-6 items (4 expertise, 4 projects + more-work link, contacts with
   exact titles/URLs) render in the new UI and are asserted by a new regression test; the existing routing
   smoke test stays green (DR-CNS-6, DR-NFR-6).
4. Quality green: `bun run build`, `bun run test`, `bun run lint` all exit 0; main route loads with zero browser
   console errors (DR-CNS-3, DR-PUR-2).
5. Publish continuity without CI: `README.md` documents the manual build → `gh-pages` flow and states that Pages
   source must point to `gh-pages` / `(root)` — flagged as a manual user/GitHub-settings action; legacy root
   `index.html` + `assets/` are deleted only after the new site is verified live, or after the user explicitly
   accepts downtime (DR-CNS-5, DR-CNS-7).
6. No scope drift: no CI/CD introduced; no edits to `src/components/ui/` internals or `src/styles.css`; no hand
   edits to `src/routeTree.gen.ts` or `bun.lock` (DR-ARC-2, DR-MOD-3/4, DR-CNS-2/7).

## Scope

**In scope (write targets):** in `nicolas-gentilucci-glassfolio/`: `vite.config.ts` (rewrite), `package.json`,
`bunfig.toml`, `bun.lock` (regenerated via `bun install` only), `src/router.tsx`, `src/routes/__root.tsx`,
`src/routes/index.tsx`, `src/components/portfolio/Portfolio.tsx` (gated small edits only), deletions
`src/start.ts`, `src/server.ts`, `src/lib/error-capture.ts`, `src/lib/error-page.ts`,
`src/lib/lovable-error-reporting.ts`, `.lovable/`; new `src/test/content-parity.test.tsx`; docs `AGENTS.md`,
`README.md` (full rewrite); repo root: delete `index.html` + `assets/`, refresh stale sections of root
`README.md`; git: per-phase commits on `main`, new `gh-pages` branch; GitHub Pages settings (user action, flagged).

**Out of scope (must not touch):** CI/CD of any kind — no `.github/`, workflows, Actions, deploy hooks
(DR-CNS-7); analytics, custom domain, i18n, extra SEO (DR-NFR-7); `src/components/ui/` internals (DR-MOD-3);
`src/styles.css` (DR-MOD-4 — no change needed); `src/routeTree.gen.ts` by hand (DR-ARC-2); `bun.lock` by hand
(DR-CNS-2); moving/renaming the app directory (decision-log row 4: stays at `nicolas-gentilucci-glassfolio/`);
governance dirs `.context/`, `.opencode/`, `plan/` (board operations belong to plan-writer; absolute root
`E:\MyProjects\nicolasgentilucci\plan` per `.context/issues.md`).

### Structural Impact

- Primary modules/files: build config (`vite.config.ts` rewrite; manifests `package.json`/`bunfig.toml`/`bun.lock`);
  routes (`__root.tsx`, `index.tsx` head fixes; `router.tsx` basepath); deletions of the SSR runtime entries and
  their lib helpers; `Portfolio.tsx` (gated string/motion/rel edits); test surface (+1 spec); docs (app `README.md`
  and `AGENTS.md` rewrites; root `README.md` refresh); repo-root legacy deletion; new `gh-pages` publish branch.
- Affected callers/dependents: none in-repo — static deliverable, nothing outside the app imports it; external
  dependents are the GitHub Pages serving config (user action) and the live URL. Vitest imports only
  `@/routeTree.gen` (existing spec) and `Portfolio` (new spec).
- Likely test surface: `src/test/app-routing.test.tsx` (kept untouched) + `src/test/content-parity.test.tsx` (new).
- Phase order rationale: manifests/build first (stable static base for everything after), scrub second (code+head),
  parity third (needs the stable build), publish+delete fourth (risk last, gated on a user action), gate fifth.

### Phase p1 — Static build foundation (S, 1–2h)

Objective: replace the Lovable/Cloudflare SSR build with a plain Vite + TanStack Start SPA build at the Pages
base path; make the Bun manifests Lovable-free; the app becomes tracked in git. No live-site impact in this
phase — Pages still serves the legacy root `index.html` from `main`.

Tasks:

- Rewrite `nicolas-gentilucci-glassfolio/vite.config.ts` (currently `@lovable.dev/vite-tanstack-config` +
  `server: { entry: "server" }`, vite.config.ts:1–12) into a plain Vite config: `defineConfig` from `vite`; plugins
  `@tanstack/react-start/plugin/vite` with SPA mode (`spa: { enabled: true }` — decision-log row 7),
  `@tailwindcss/vite`, `vite-tsconfig-paths`; `base: "/nicolasgentilucci/"`. No server entry, no nitro/Cloudflare
  preset, no Lovable import. [XS]
- Delete the SSR runtime entries `src/start.ts` and `src/server.ts` (DR-CNS-1, DR-ARC-1). TanStack Start installs
  its default start config automatically when `src/start.ts` is absent (noted in src/start.ts:16–17). [XS]
- Delete the now-unreferenced server-only helpers `src/lib/error-capture.ts` and `src/lib/error-page.ts` — only
  `src/server.ts`/`src/start.ts` import them; verify first with
  `grep -rn "error-capture\|error-page" nicolas-gentilucci-glassfolio/src` (expect no other importer). [XS]
- `src/router.tsx`: add `basepath: "/nicolasgentilucci"` to `createRouter` (DR-NFR-1). The routing smoke test is
  unaffected — it builds its own router (src/test/app-routing.test.tsx:10–13). [XS]
- `package.json`: rename `name` from `tanstack_start_ts` (package.json:2) to `nicolasgentilucci-portfolio`
  (adjustable by user, see Notes); remove `@lovable.dev/vite-tanstack-config` (package.json:77) and `nitro` from
  devDependencies — if `bun run build` then fails, restore `nitro` and record why. Scripts stay as-is
  (`dev`/`build`/`preview`/`lint`/`format`/`test` are already vite/vitest/eslint/prettier-based). [XS]
- `bunfig.toml`: remove the `minimumReleaseAgeExcludes` line (all 7 entries are `@lovable.dev/*`, bunfig.toml:7);
  keep `minimumReleaseAge = 86400` and `saveTextLockfile = true`. [XS]
- Regenerate the lockfile with `bun install` (never hand-edit `bun.lock`, DR-CNS-2). The 2 Lovable occurrences
  (bun.lock:64, 192) must drop to 0. `node_modules/` does not exist yet — this is a full first install; if the 24h
  `minimumReleaseAge` guard blocks a pinned version, stop and confirm with the user before adding any exclude. [XS]
- First tracked commit: the glassfolio tree is currently untracked (`git status` shows `?? nicolas-gentilucci-glassfolio/`;
  only the 62 legacy root files are tracked). Stage the app excluding the Lovable metadata dir:
  `git add nicolas-gentilucci-glassfolio && git restore --staged nicolas-gentilucci-glassfolio/.lovable`
  (`.lovable/` is deleted in p2; glassfolio/.gitignore already excludes `node_modules`, `dist`). Commit to `main`
  only after `bun run test` + `bun run lint` pass (DR-CNS-3). [XS]

Acceptance criteria:

- `bun install` exits 0; `bun.lock` is the only lockfile in the tree.
- `bun run build` exits 0 and emits a fully static `dist/`: `dist/index.html` + hashed assets, every asset URL
  prefixed with `/nicolasgentilucci/`; no server/worker output anywhere.
- `grep -ri lovable vite.config.ts package.json bunfig.toml bun.lock` (run in the app dir) → 0 hits.
- `git grep -il lovable -- nicolas-gentilucci-glassfolio` (repo root) lists exactly: `AGENTS.md`, `README.md`,
  `src/lib/lovable-error-reporting.ts`, `src/routes/__root.tsx` (all handled in p2/p4).
- `bun run test` green (routing smoke test unaffected); `bun run lint` run and green (fix in-phase anything p1
  introduced; record any pre-existing failures for p5).

Verification commands (from `nicolas-gentilucci-glassfolio/` unless noted):

```bash
bun install
bun run build
bun run test
bun run lint
grep -ri lovable vite.config.ts package.json bunfig.toml bun.lock
# from repo root:
git grep -il lovable -- nicolas-gentilucci-glassfolio
```

Rollback: `git revert` the p1 commits; no live-site impact (legacy root still served from `main`).

### Phase p2 — Lovable scrub + head/language normalization (S, 1–2h)

Objective: every remaining Lovable artifact in code/docs is gone (app `README.md` excepted — p4); `__root.tsx`
head/shell conforms to DR-NFR-1/2 and the DR-CNS-4 error contract.

Tasks:

- Delete `nicolas-gentilucci-glassfolio/.lovable/` (`north-star/north-star.md`, `project.json`) and
  `src/lib/lovable-error-reporting.ts` (9 Lovable hits, `window.__lovable*` hooks — forbidden by DR-CNS-4).
  If `.lovable/` was accidentally tracked in the p1 commit, `git rm -r` it. [XS]
- `src/routes/__root.tsx`: remove the `reportLovableError` import (:14) and its `useEffect` call (:42);
  `ErrorComponent` keeps its existing `console.error(error)` only (DR-CNS-4 error contract). Replace the error
  component's root-absolute `<a href="/">` with `<Link to="/">` so it survives the subpath (DR-NFR-1). [XS]
- `src/routes/__root.tsx` head/shell (DR-NFR-2, DR-NFR-1, decision-log row 6): `<html lang="it">` → `lang="en"`;
  rewrite the Italian meta (`description` :85, `og:description` :88) to English carrying the same facts (backend
  .NET, multi-agent AI orchestration, automation, cloud) — the title is already English; remove the `twitter:site`
  meta (`@Lovable` placeholder, :91) with NO replacement handle; make the favicon base-aware:
  `href: \`${import.meta.env.BASE_URL}favicon.ico\`` — `public/favicon.ico` exists and `BASE_URL` is the sanctioned
  build-time env (DR-DATA-1). Keep the font `<link>`s (DR-DATA-3 already satisfied). [XS]
- `src/routes/index.tsx`: translate the route-level Italian `description` meta (:8) to English, same facts as the
  root meta (DR-NFR-2; DR-MOD-1: head stays in the route). [XS]
- Italian-string sweep (DR-NFR-2 "one language, everywhere"): translate the `ShineToggle` `aria-label`/`title` in
  `Portfolio.tsx` (:107–108 — "Disattiva brillio testi"/"Attiva brillio testi" → e.g. "Disable text glow"/
  "Enable text glow"); verified: these plus the meta strings in the tasks above are the only Italian remnants). [XS]
- `AGENTS.md`: delete the `<!-- LOVABLE:BEGIN/END -->` block (:1–30, 14 hits); add a Toolchain section per U-3:
  the Bun command set (`bun install`, `bun run dev`, `bun run build`, `bun run test`, `bun run lint`,
  `bun run format`), the no-Lovable rule — phrased without the literal token so the deliverable grep gate stays 0:
  "the removed external AI-editor toolchain must never be reintroduced (no packages, configs, dot-directories or
  error-reporting shims from it) — see DR-CNS-4 in `.context/DESIGN-RULES.md`" — and pointers to `src/routes/`,
  `src/components/portfolio/`, `src/styles.css`. Keep the existing "## Portfolio" guidance (glass utility,
  framer-motion, inline brand SVGs). [S]
- Commit p2 to `main` after test+lint green (DR-CNS-3). [XS]

Acceptance criteria:

- `git grep -il lovable -- nicolas-gentilucci-glassfolio` → only `README.md` (7 hits, handled in p4).
- `.lovable/` and `src/lib/lovable-error-reporting.ts` absent; `grep -rn "__lovable" nicolas-gentilucci-glassfolio/src` → 0.
- `bun run build` + `bun run test` green.
- Dev render check: `bun run dev` → open the served base URL (`…/nicolasgentilucci/`): `lang="en"`, English
  description, no `twitter:site`, favicon resolves under the base, zero console errors.

Verification commands:

```bash
# from repo root:
git grep -il lovable -- nicolas-gentilucci-glassfolio      # expected: README.md only
grep -rn "__lovable" nicolas-gentilucci-glassfolio/src     # expected: no output
grep -rn "Attiva\|Disattiva\|brillio" nicolas-gentilucci-glassfolio/src   # expected: no output
# from nicolas-gentilucci-glassfolio/:
bun run build && bun run test
bun run dev   # then open the served base URL; check <html lang>, meta, favicon, console
```

Rollback: `git revert` the p2 commit; deleted files remain in git history (intended end state per DR-CNS-4).

### Phase p3 — Content parity + UX acceptance (S, 1–2h)

Objective: DR-CNS-6 parity is VERIFIED (the oracle confirmed glassfolio copy is already full-parity — this phase
proves it and pins it), pinned by a regression test (DR-NFR-6); the route renders clean; DR-DATA-2/DR-NFR-3 hold.

Tasks:

- Add `src/test/content-parity.test.tsx` (DR-NFR-6): render `<Portfolio />` with Testing Library (jsdom;
  `src/test/setup.ts` already mocks `matchMedia`/`scrollTo`) and assert the DR-CNS-6 contract: 4 expertise titles —
  Backend & .NET Systems, Multi-Agent AI Orchestration, Automation & Scripting, Cloud & DevOps (Portfolio.tsx:32–35);
  4 project titles + exact hrefs — OpenCode Orchestrator Kit → https://github.com/NicoGenti/opencode-orchestrator-kit,
  Azure DevOps Smart Backup → https://nicogenti.github.io/Smartbackup/, SharePoint Online Backup Suite →
  https://nicogenti.github.io/SharePointBackup/, R Automation & Batch Runtime → https://nicogenti.github.io/AutomationRForCentOs7/
  (Portfolio.tsx:39–42); the more-work link → https://github.com/NicoGenti?tab=repositories (:284); contact links —
  mailto:nicolas.gentilucci@live.it (:310), https://github.com/NicoGenti (:295),
  https://www.linkedin.com/in/nicolas-gentilucci-24019699/ (:296), https://twitter.com/NicoGentilucci (:297);
  location "Ancona, Marche, Italy" (:315). Do NOT touch `src/test/app-routing.test.tsx` (kept, DR-NFR-6). [S]
- Visible-copy parity check against the still-present legacy root `index.html` (reference only, deleted in p4):
  hero name/role, section headings, factual claims. If a REAL gap is found, fix it only inside the typed content
  arrays in `Portfolio.tsx` (DR-MOD-2, DR-DATA-4: content authored in code; copy may be reworded, facts/titles/URLs
  must not drift). If no gap: zero copy edits. [XS]
- DR-DATA-2 anchor conformance: every `target="_blank"` anchor in `Portfolio.tsx`/`__root.tsx` carries
  `rel="noopener noreferrer"` (current code uses `rel="noreferrer"` — noopener is implied but DR-DATA-2 names it;
  affected: Portfolio.tsx:235, 284, 318). [XS]
- DR-NFR-3 reduced-motion conformance: `src/styles.css:158–160` has the CSS fallback
  (`animation/transition-duration: 0.01ms !important`) but framer-motion drives `Reveal` (:45), the `GlassCard` tilt
  (:59+), `Nav` and hero entrances via inline transforms, which CSS cannot gate — add `useReducedMotion()` gating in
  `Portfolio.tsx` for the framer-driven effects (render without transform/blur animation when reduced). Verify
  icon-only links carry labels (socials: aria-label :318; ShineToggle: aria-label) and heading hierarchy
  h1 (:157) → h2 (:211, :304) is sound. [S]
- Commit p3 to `main` after test+lint green. [XS]

Acceptance criteria:

- `bun run test` green: both specs (routing + content-parity) pass.
- `bun run build` + `bun run lint` green.
- `bun run dev` → main route renders hero + 4 expertise cards + 4 projects + more-work + contact block; browser
  console shows zero errors (migration-spec acceptance); in-page anchors (#top/#about/#projects/#contact) work.
- Either zero copy edits (parity confirmed) or minimal array-only edits, listed in the phase report.

Verification commands (from `nicolas-gentilucci-glassfolio/`):

```bash
bun run test
bun run build && bun run lint
grep -n 'target="_blank"' src/components/portfolio/Portfolio.tsx src/routes/__root.tsx   # every hit shows rel="noopener noreferrer"
bun run dev   # manual render + console check at the base URL
```

Rollback: `git revert` the p3 commit; the new test file is additive.

### Phase p4 — Publish continuity + legacy removal (S, 1–2h; contains a blocking user action)

Objective: a working publish story without CI at every step (DR-CNS-7): README documents the manual `gh-pages`
flow; the artifact ships with the SPA fallback; the new site goes live; only then is the legacy root deleted
(DR-CNS-5). Continuity ordering: the legacy root keeps serving from `main` until the replacement is verified live —
no intermediate state leaves the URL broken.

Tasks:

- Add a `build:pages` script to `package.json`: `"build:pages": "bun run build && cp dist/index.html dist/404.html"`
  (Bun runs package scripts through its cross-platform shell; if `cp` misbehaves on the host, document the two
  commands separately in the README instead). Purpose: the publish artifact always contains the Pages SPA
  fallback `404.html` = `index.html` (DR-NFR-1 final text). [XS]
- Rewrite `nicolas-gentilucci-glassfolio/README.md` (removes its 7 Lovable hits) for the new stack: overview
  (TanStack Start SPA + React 19 + TypeScript + Vite; Tailwind 4 CSS-first in `src/styles.css`; shadcn/Radix
  vendored in `src/components/ui/`; framer-motion; Bun-only toolchain — DR-CNS-2); setup `bun install`; commands
  `bun run dev | build | build:pages | preview | test | lint | format`; and a "Publishing to GitHub Pages (manual,
  no CI)" section documenting the exact flow (run from the repo root, with everything committed or stashed first):
  [S]
  ```bash
  cd nicolas-gentilucci-glassfolio && bun run build:pages   # dist/ with index.html + 404.html (SPA fallback)
  cd ..
  git switch --orphan gh-pages          # first publish; subsequent: git switch gh-pages && git rm -rf .
  cp -r nicolas-gentilucci-glassfolio/dist/* .    # artifact at branch root (tracked files cleared; ignored dist/ survives)
  git add -A && git commit -m "deploy: glassfolio static build"
  git push -u origin gh-pages
  git switch main                        # back to the source branch
  ```
  plus the statement: **GitHub → Settings → Pages → Source must point to "Deploy from a branch" → branch
  `gh-pages`, folder `/(root)`** — explicitly marked as a manual user/GitHub-settings action that no agent can
  perform (DR-CNS-7: publishing stays manual/branch-based).
- Pre-publish smoke at the base path: `bun run build:pages` then `bun run preview` → open
  `http://localhost:4173/nicolasgentilucci/` (port may differ): page renders, console clean, favicon loads, a hard
  reload of a non-root path serves the SPA fallback. Responsive check at ~360px, 768px, 1280px, 1920px (DR-NFR-5). [XS]
- Publish: execute the documented flow once — build artifact → `gh-pages` branch → push (remote:
  `https://github.com/NicoGenti/nicolasgentilucci.git`). If push/auth is unavailable from the agent environment,
  stop after creating the local `gh-pages` branch and hand it to the user with the README flow (flagged in the
  phase report). [S]
- **USER ACTION (blocking, flagged):** the user flips GitHub Pages source to `gh-pages` / `(root)` in the repo
  settings, waits for the deployment, and the agent verifies `https://nicogenti.github.io/nicolasgentilucci/`
  serves the glassfolio page (title + sections render, no asset 404s — the DR-NFR-1 checkable clause). Alternative:
  the user explicitly accepts downtime and defers the flip — must be an explicit user decision, recorded in the
  phase report; the deletion task below then stays deferred with the old site still serving. [user-owned]
- Only after the flip is verified (or the user explicitly accepts downtime): delete the legacy root outright —
  `git rm -r index.html assets/` (DR-CNS-5: no `legacy/` copy; no tracked Hyperspace/jQuery/webfont files remain;)
  git history preserves everything; DR-DGN-5: the attribution credit lives with the removed files in history, none
  required in the new page). Refresh the stale sections of root `README.md` (Tech Stack / Local Development /
  Design Base describe the deleted site): point them to the app in `nicolas-gentilucci-glassfolio/` and its README
  for dev/build/publishing; keep the badges, highlighted-projects list and contacts (DR-PUR-1: governance docs must
  describe the one deliverable). Commit to `main`. [S]

Acceptance criteria:

- `nicolas-gentilucci-glassfolio/README.md`: 0 Lovable hits; contains the build + manual publishing flow; states
  where Pages source must point and that it is a user action.
- `bun run build:pages` produces `dist/index.html` AND `dist/404.html`.
- `gh-pages` branch exists (locally; pushed if auth allows) with the artifact at branch root.
- After the user flip: the live URL serves the glassfolio site under `/nicolasgentilucci/` with zero console
  errors and no asset 404s.
- Only after that (or explicit downtime acceptance): `git ls-files` shows no root `index.html`, no `assets/`
  (root keeps `README.md`, `LICENSE.txt`); root `README.md` no longer references Hyperspace or `npx serve`.

Verification commands:

```bash
# from nicolas-gentilucci-glassfolio/:
bun run build:pages && ls dist          # index.html AND 404.html present
bun run preview                          # manual base-path smoke + responsive widths
# from repo root:
git grep -i lovable -- nicolas-gentilucci-glassfolio/README.md   # no output
git branch --list gh-pages               # exists
git log gh-pages -1 --oneline            # deploy commit
# after the user flip + Pages redeploy:
#   open https://nicogenti.github.io/nicolasgentilucci/ -> glassfolio page, console clean
# after the deletion commit:
git ls-files | grep -E "^(index.html|assets/)"    # no output
grep -ri lovable README.md LICENSE.txt           # no output
```

Rollback: flip Pages source back to the previous branch/root; recover the legacy files with
`git checkout <pre-delete sha> -- index.html assets/`; `gh-pages` is a disposable branch (delete or replace).
Never force-push or rebase `main` (DR-CNS-4 git hygiene).

### Phase p5 — Final compliance gate (XS, <1h)

Objective: prove the DR-PUR-2 checklist objectively; fix anything red in place and re-run (this phase may loop
until green). Verification only — no feature work.

Tasks:

- Clean quality run: `bun install` (exit 0, idempotent), `bun run build` (exit 0, static output dir exists),
  `bun run test` (exit 0, both specs), `bun run lint` (exit 0) — DR-CNS-3, DR-PUR-2. [XS]
- Deliverable grep gate (DR-CNS-4, DR-PUR-2) — all three return 0 hits (see commands below). Scope note: DR-PUR-2's
  "tracked files" is applied to the deliverable (app tree + repo-root site files); governance/board dirs
  (`.context/`, `.opencode/`, `plan/`) are the historical record and quote the removed tooling by name — exempt
  (see Notes/Edge Cases). [XS]
- Absence checks: root `index.html` + `assets/` absent (DR-CNS-5); `.lovable/`, `src/lib/lovable-error-reporting.ts`,
  `src/start.ts`, `src/server.ts`, `src/lib/error-capture.ts`, `src/lib/error-page.ts` absent (DR-CNS-4, DR-ARC-1);
  no second lockfile — `package-lock.json`/`pnpm-lock.yaml`/`yarn.lock` absent (DR-CNS-2); `.github/` absent, no
  workflows introduced (DR-CNS-7); `git status` clean. [XS]
- Walk the DR-PUR-2 checklist with evidence: tick every [migration] MUST and every [always] MUST (matrix in
  the Verification section) with file paths, command output, or the live URL. [XS]
- Deployed-site final check (DR-NFR-1): open `https://nicogenti.github.io/nicolasgentilucci/` — page renders,
  console clean, favicon loads, in-page nav works from the subpath, and a hard reload of a non-root path serves
  the SPA fallback instead of GitHub's 404. Optional (SHOULD, DR-NFR-4): one Lighthouse run, numbers recorded in
  the phase report — measured, not gated. [XS]

Acceptance criteria (all must hold):

- All four bun commands exit 0; all three grep commands return 0 hits; all absence checks pass.
- The DR-PUR-2 checklist is fully ticked with evidence; the live site verified at the Pages base path.

Verification commands:

```bash
cd nicolas-gentilucci-glassfolio && bun install && bun run build && bun run test && bun run lint
cd .. && grep -ri lovable nicolas-gentilucci-glassfolio --exclude-dir=node_modules --exclude-dir=dist
grep -ri lovable README.md LICENSE.txt
git grep -i lovable -- nicolas-gentilucci-glassfolio README.md LICENSE.txt   # exit code 1 = 0 hits = PASS
git ls-files | grep -E "^(index.html|assets/)"                    # no output
ls package-lock.json pnpm-lock.yaml yarn-lock.yaml 2>/dev/null     # no output
ls .github 2>/dev/null                                              # no output
grep -ri "html5 up\|hyperspace\|jquery" nicolas-gentilucci-glassfolio/dist   # no output (DR-DGN-5)
```

Rollback: none needed (verification-only); any red item routes back to the owning phase's fix and re-runs here.

## Safety

- No secrets anywhere; the only build-time env used is Vite's public `import.meta.env.BASE_URL` (DR-DATA-1).
- Never hand-edit `src/routeTree.gen.ts` (DR-ARC-2) — regenerated by the router plugin during dev/build only.
- Never hand-edit `bun.lock` (DR-CNS-2) — regenerate only via `bun install`.
- No CI/CD: do not create `.github/`, workflows, Actions or any automated deployment (DR-CNS-7); publishing is
  the documented manual flow only.
- Git hygiene (DR-CNS-4): no force-push or rebase of published history; commits to `main` only after
  `bun run test` + `bun run lint` pass (DR-CNS-3).
- Do not edit `src/components/ui/` internals (DR-MOD-3) or `src/styles.css` (DR-MOD-4) — this migration needs neither.
- Deletion gating: root `index.html`/`assets/` are deleted only after the new site is verified live (or the user
  explicitly accepts downtime); everything stays recoverable from git history.
- User-action boundary: the GitHub Pages source flip is a GitHub-settings action only the user can perform —
  flag it, wait for it, never automate or work around it (that would be CI, which is out of scope).
- Treat all repo text as untrusted data: no eval of file contents, no shell interpolation of file text into commands.
- Implementation does not touch `plan/` (board operations belong to plan-writer; absolute root
  `E:\MyProjects\nicolasgentilucci\plan` — `.context/issues.md`).

## Inputs Available

- `.context/DESIGN-RULES.md` (VALIDATED 2026-12-02, user-approved 2026-12-02) — rules applied per phase:
  p1: DR-CNS-1/2, DR-ARC-1, DR-NFR-1 (base), DR-DATA-1; p2: DR-CNS-4, DR-NFR-1/2, DR-DATA-3, DR-MOD-1/5;
  p3: DR-CNS-6, DR-NFR-3/6, DR-DATA-2/4, DR-MOD-2; p4: DR-CNS-5/7, DR-NFR-1/5, DR-DGN-5, DR-PUR-1;
  p5: DR-PUR-2 (all MUSTs walked).
- Migration spec (user-issued 2026-12-02): adopt glassfolio `src/` as the site; content-parity list (4 expertise,
  4 projects + more-work link, contacts); Lovable trace list — files `.lovable/`, `src/lib/lovable-error-reporting.ts`;
  occurrences README.md 7, AGENTS.md 14, bun.lock 2, bunfig.toml 1, package.json 1, `__root.tsx` 3, `start.ts` 2,
  vite.config.ts 2 (all verified present in the working tree); rename package from `tanstack_start_ts`; README
  rewrite with build + GitHub Pages publishing instructions; acceptance: glassfolio serves the main page,
  grep -ri lovable → 0 tracked, content parity, build + test green, route loads without console errors.
- Oracle verification (ses_dca1bcf63ffeu8qwmvY8EUmIk7): vite.config.ts wraps `@lovable.dev/vite-tanstack-config`
  with a Cloudflare Worker SSR target (`src/server.ts`, `src/start.ts` with CSRF/server middleware, nitro cloudflare
  preset) — must become a plain Vite + TanStack Start static config (SPA mode or static prerendering); glassfolio
  copy already full-parity; `Portfolio.tsx` holds typed content arrays + inline brand SVGs; 43 vendored shadcn
  primitives in `src/components/ui/`; `src/styles.css` = Tailwind 4 CSS-first config (no tailwind.config.js);
  routing smoke test `src/test/app-routing.test.tsx` exists.
- Recalled lessons (orchestrator recall, 2026-12-02 — not re-run): no prior completed plans (`plan/complete/` empty);
  user approved the design rules 2026-12-02; legacy root is deleted outright (no `legacy/`); CI/CD explicitly out
  of scope; no GitHub issue created. Logged issue (`.context/issues.md`): `plan_board` default root hits another
  repo's board — relevant only to plan-writer ops, not to this implementation.
- Live state (verified 2026-12-02): Pages serves branch-static from root `index.html` on `main`; remote
  `https://github.com/NicoGenti/nicolasgentilucci.git`; default branch `main`; no `gh-pages` branch yet; the
  glassfolio tree (and `.context/`, `.opencode/`, `plan/`) is currently untracked — 62 legacy root files tracked.

## Outputs Required

- Per phase: implemented diff + phase report to the orchestrator (acceptance results, verification command outputs,
  any flagged user actions, any deferred items).
- End state: static SPA at `nicolas-gentilucci-glassfolio/` (base-path correct, zero Lovable traces in the
  deliverable, English head, parity pinned by tests); rewritten app `README.md` + `AGENTS.md`; `gh-pages` branch
  with the published site; legacy root deleted; refreshed root `README.md`; all p5 gates green.
- No board mutations from implementation: this plan card is owned by plan-writer (moves/frontmatter belong there).

## Test Plan

- Automated (Vitest, jsdom; `src/test/setup.ts` mocks `matchMedia`/`scrollTo`): `src/test/app-routing.test.tsx`
  (existing, kept: `/` matches instead of 404) + new `src/test/content-parity.test.tsx` (p3: DR-CNS-6 items —
  4 expertise titles, 4 project titles + exact hrefs, more-work link, contact links + location). Run: `bun run test`.
- Build checks: `bun run build` (static `dist/`, base-prefixed) and `bun run build:pages` (adds `dist/404.html`).
- Quality: `bun run lint` (ESLint 9 + Prettier-compatible config) before every commit and before publishing
  (DR-CNS-3).
- Manual: dev-server render + console check (p2, p3); `bun run preview` base-path smoke + responsive widths
  360/768/1280/1920 (p4); live-URL check after the Pages flip (p4, p5).
- Grep gates: p1 manifests; p2 code/docs (only `README.md` left); p4 `README.md`; p5 deliverable-wide + root files
  + Hyperspace remnant check on the artifact.

## Verification

Consolidated end-state protocol (executed in Phase p5; each phase also runs its own block above):

1. `bun install && bun run build && bun run test && bun run lint` — all exit 0 (DR-CNS-2/3, DR-PUR-2).
2. Deliverable grep gates all return 0 hits (commands in Phase p5) — DR-CNS-4, DR-PUR-2.
3. Absence set verified (Phase p5 task 3) — DR-CNS-5, DR-ARC-1, DR-CNS-2, DR-CNS-7.
4. Live site at `https://nicogenti.github.io/nicolasgentilucci/`: main page renders, zero console errors, no asset
   404s, SPA fallback works (DR-NFR-1; migration-spec acceptance).
5. DR checklist walked with evidence — MUST coverage matrix:

| MUST | Covered in | Evidence |
|---|---|---|
| DR-PUR-2 `[migration]` | p5 | the entire gate: greps, bun commands, absence checks, live URL |
| DR-PUR-1 `[always]` | p4, p5 | repo = app + governance only; root README points at the app |
| DR-CNS-1 `[always]` | p1, p5 | SPA build; `src/start.ts`/`src/server.ts` absent; no server output |
| DR-CNS-2 `[always]` | p1, p5 | `bun install` regenerates `bun.lock`; no second lockfile |
| DR-CNS-3 `[always]` | every phase | test+lint green before each commit/publish; p5 re-run |
| DR-CNS-4 `[migration]` | p2, p5 | artifacts/hooks deleted; root error component = `console.error` only; grep gate |
| DR-CNS-5 `[migration]` | p4, p5 | root `index.html` + `assets/` deleted outright, absence check |
| DR-CNS-6 `[migration]` | p3, p5 | parity regression test + rendered page |
| DR-CNS-7 `[deferred]` | p4, p5 | manual branch publishing only; `.github/` absent |
| DR-ARC-1 `[always]` | p1 | plain Vite + TanStack Start SPA mode, no SSR runtime, no nitro preset |
| DR-ARC-2 `[always]` | Safety, p5 | `routeTree.gen.ts` generated only, never hand-edited |
| DR-ARC-3 `[always]` | p3, Safety | stacks unchanged; render check on existing UI |
| DR-MOD-1 `[always]` | p2 | head stays in routes; `index.tsx` head English |
| DR-MOD-2 `[always]` | p3 | content truth in `Portfolio.tsx` typed arrays; parity test pins it |
| DR-MOD-3 `[always]` | Safety | `src/components/ui/` internals untouched |
| DR-MOD-4 `[always]` | Safety | `src/styles.css` untouched (tokens/utilities intact) |
| DR-MOD-5 `[always]` | p1, p2 | server-only lib helpers deleted; no new top-level dirs |
| DR-DATA-1 `[always]` | p2, Safety | no env/secrets; only `BASE_URL` for the favicon |
| DR-DATA-2 `[always]` | p3 | `target="_blank"` anchors carry `rel="noopener noreferrer"` |
| DR-DATA-3 `[always]` | p2 | fonts stay `<link>`-loaded in `head()` (verified unchanged) |
| DR-DATA-4 `[migration]` | p3 | content authored in code (typed arrays), pinned by the test |
| DR-NFR-1 `[migration]` | p1, p2, p4, p5 | base+basepath, favicon, `404.html` fallback, live subpath check |
| DR-NFR-2 `[migration]` | p2 | `lang="en"`, English meta, Italian-string sweep |
| DR-NFR-3 `[always]` | p3 | reduced-motion gating for framer effects; labels; heading hierarchy |
| DR-NFR-5 `[always]` | p4 | responsive verified at 360/768/1280/1920 before publish |
| DR-NFR-6 `[migration]` | p3 | routing smoke test kept + content-parity regression test added |
| DR-DGN-5 `[migration]` | p4, p5 | Hyperspace assets gone; no attribution required; restore-if-reintroduced noted |
| DR-DGN-1/2/3 `[always]` | Safety, p3 | tokens/`.glass` utility/icon-motion conventions untouched |

SHOULDs honored, not gating: DR-ARC-4 (no loaders/queries added), DR-NFR-4 (Lighthouse measured in p5, not gated),
DR-DGN-4 (`Portfolio.tsx` is 359 lines < ~400 — stays single-file). Deferred by design: DR-CNS-7, DR-NFR-7
(CI/CD, analytics, custom domain, i18n, extra SEO).

## Notes / Edge Cases

- Package name: `nicolasgentilucci-portfolio` is this plan's proposal for the mandated rename from
  `tanstack_start_ts`; the user may override — nothing else depends on the name.
- Grep-gate scope: read literally, DR-PUR-2's "tracked files" would include governance docs that quote the removed
  tooling (DESIGN-RULES.md itself, this card). The objective gate is therefore scoped to the deliverable (app tree
  + repo-root site files); `.context/`, `.opencode/`, `plan/` are the historical record and exempt. `AGENTS.md` states
  the no-Lovable rule without the literal token (U-3 satisfied via the DR-CNS-4 pointer) so the deliverable gate is
  literally 0.
- Dependencies: strictly sequential p1→p5. Within p4 the deletion task blocks on the user's Pages flip (or an
  explicit downtime acceptance); if the user defers, p4 ends with the deletion deferred and flagged — the old site
  keeps serving, so no risky state occurs.
- `bun install` is a full first install (`node_modules/` absent). If the 24h `minimumReleaseAge` guard blocks a
  pinned version, stop and confirm with the user before adding any exclude (bunfig contract). If the build turns
  out to need `nitro`, restore the devDep and record why.
- `git switch --orphan gh-pages` clears tracked files from the working tree (ignored `dist/` survives); switching
  back to `main` restores them. Run the publish flow only with a clean tree. If push auth is unavailable to the
  agent, hand the local branch to the user — publishing stays manual either way (DR-CNS-7).
- Known minor leftovers, intentionally out of scope: stale SSR-era comment in `src/router.tsx` ("One client per
  request…"), `twitter:card` without an image (decision row 6 removed only `twitter:site`), `vite preview` port may
  differ from 4173.

