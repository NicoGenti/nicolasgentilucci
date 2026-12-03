# Session progress

Stack: static portfolio root (HTML5 UP base — legacy, deleted) + `nicolas-gentilucci-glassfolio/` TanStack Start + React 19 + TypeScript, Vite/Bun, Tailwind 4 (CSS-first `src/styles.css`), TanStack Router/Query, shadcn/Radix vendored, framer-motion, Vitest; no CI; GitHub Pages branch publishing (source = `gh-pages`/(root), flipped by user 2026-12-02).

Current state: NONE active — glassfolio-port migration CLOSED AND ACCEPTED (2026-12-02). No plan in progress; awaiting next user instruction.

Done (2026-12-02, single session):
- Bootstrap: `.opencode/PROJECT-PROFILE.md`, `.context/DESIGN-RULES.md` (oracle-validated + user-approved, 34 rules), `.context/{decisions,issues,repo-map}.md`, plan board (4 columns + README), session memory.
- Plan glassfolio-port: authored (planner), approved, executed p1–p5 + favicon + hydration fix + review docfix. Commits on main: 1230f9d9 (p1 static SPA) → bef5c1b (p2 de-Lovable+head en) → 60396d8 (p3 parity+reduced-motion) → f3c7690 (p4 build:pages+README) → 6485ac4 (legacy root removed) → 337d175 (NG favicon svg) → 752a856 (ClientOnly #418 fix) → b6f4e6c (review docfix). gh-pages deployed (45b9a5f) and live: https://nicogenti.github.io/nicolasgentilucci/ — Lovable 0 tracked, console clean, SPA fallback, parity pinned (2 test files / 5 tests green).
- Gate chain: p5 PASS (29 MUSTs, raw evidence) → code-reviewer READY-WITH-FINDINGS 0 blockers → comprehension SKIPPED (record ev-20261202-121530-6c051cfbd633eb39f084be59a6ff1f7f; telemetry row 1) → user acceptance → plan/complete/glassfolio-port.md (board check ok:true, 0 errors). No active plan pointer: permanent record lives at plan/complete/glassfolio-port.md.

Next steps (no plan card yet — candidates from .context/issues.md follow-ups):
- MINOR-2: `src/test/base-path.test.tsx` to couple `vite.config.ts` base + `router.tsx` basepath (currently two unguarded literals).
- MINOR-3: parity test counts + root-route/head pinning (favicon href, lang, Outlet presence).
- MINOR-5: `<noscript>` notice while upstream TanStack #8473 stays open; drop ClientOnly when a fixed release ships.
- NIT-6/7/8: `.dark` block in styles.css, tokenize `--glass-sheen`, trim unused font weights.
- Optional board cosmetic: quoted-YAML refill of the truncated `outcome` on plan/complete/glassfolio-port.md.

Standing cautions: `plan_board` ops MUST pass absolute root `E:\MyProjects\nicolasgentilucci\plan`; push authorized ONLY to `origin gh-pages` (main pushes need explicit user authorization); `core.autocrlf=false` set repo-locally; archive write of plan-body was DENIED by the permission layer (see issues.md).
