# Nicolas Gentilucci — Portfolio (Glassfolio)

Single-page portfolio for Nicolas Gentilucci, shipped as a static SPA under the GitHub Pages
base path `/nicolasgentilucci/`.

## Overview

- **Framework**: TanStack Start (static SPA mode) + TanStack Router, React 19, TypeScript, Vite.
- **Styling**: Tailwind CSS 4, CSS-first — theme tokens and the `glass` utility live in
  `src/styles.css`; there is no `tailwind.config.js`.
- **UI**: shadcn/Radix primitives are vendored in `src/components/ui/` (owned source, not a
  runtime dependency).
- **Animation**: `framer-motion` for scroll-linked and spring effects.
- **Toolchain**: Bun only — `bun.lock` is authoritative (DR-CNS-2). No npm/yarn/pnpm commands;
  `node_modules` is never committed.
- **Layout**: routes and head metadata in `src/routes/`, portfolio UI in
  `src/components/portfolio/`.
- **Build output**: a static single-page app in `dist/`, pre-rendered shell plus base-prefixed
  assets, ready for a static host.

## Setup

```sh
bun install
```

## Commands

Run from this directory (`nicolas-gentilucci-glassfolio/`):

| Command              | What it does                                                        |
| -------------------- | ------------------------------------------------------------------- |
| `bun run dev`        | Start the Vite dev server with HMR.                                 |
| `bun run build`      | Build the static SPA into `dist/`.                                  |
| `bun run build:pages`| Build, then copy `dist/index.html` to `dist/404.html` (SPA fallback).|
| `bun run preview`    | Serve the built `dist/` locally (check under `/nicolasgentilucci/`). |
| `bun run test`       | Run the Vitest suite once.                                          |
| `bun run lint`       | Run ESLint.                                                         |
| `bun run format`     | Format with Prettier.                                               |

Static hosts must serve `index.html` for unknown routes, otherwise client-side routing 404s.
The publish artifact therefore always carries `404.html` identical to `index.html`
(DR-NFR-1) — that is what `build:pages` guarantees.

## Publishing to GitHub Pages (manual, no CI)

Publishing is a manual, branch-based flow: no CI pipeline and no deploy action (DR-CNS-7).
Run every command from the **repository root** (the folder that contains
`nicolas-gentilucci-glassfolio/`), with everything committed or stashed first.

```bash
cd nicolas-gentilucci-glassfolio && bun run build:pages   # dist/ with index.html + 404.html (SPA fallback)
cd ..
git switch --orphan gh-pages          # first publish; subsequent: git switch gh-pages
# then empty the branch worktree if it has tracked files: git rm -rf .
cp -r nicolas-gentilucci-glassfolio/dist/* .    # artifact at branch root
git add -A && git commit -m "deploy: glassfolio static build"
git push -u origin gh-pages
git switch main                        # back to the source branch
```

The artifact must sit at the branch root (`index.html`, `404.html`, `assets/`). The orphan
branch starts without the source branch's `.gitignore`, so if `git status` shows anything
besides the copied artifact (for example `nicolas-gentilucci-glassfolio/`), stage only the
artifact paths before committing.

**Manual user action (GitHub settings, no agent can perform it):**
GitHub → Settings → Pages → Source must point to **"Deploy from a branch"** → branch
**`gh-pages`**, folder **`/(root)`**.

Only flip the Pages source once the `gh-pages` branch is pushed; the site then serves at
`https://nicogenti.github.io/nicolasgentilucci/`.
