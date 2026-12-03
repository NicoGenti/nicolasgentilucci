# Plan Board — `./plan`

This directory is the project's **plan board**: a column-based lifecycle for tracked plans,
operated exclusively by the `plan-writer` subagent. Column folders: `draft/`, `in-progress/`,
`qa/`, `complete/`.

## Columns and semantics

| Column | Meaning |
|---|---|
| `draft/` | Approved plan materialized but not yet started. |
| `in-progress/` | Plan is actively being implemented. |
| `qa/` | Implementation complete; awaiting verification / acceptance. |
| `complete/` | Verification accepted by the user; comprehension outcome recorded. |

A plan changes column **only** by being moved (never renamed or recreated). The board folder must
contain exactly these four columns; each holds zero or more plan cards plus a `.gitkeep`.

## File naming

- Filename: `<id>-<slug>.md` (the `<slug>` may be omitted: `<id>.md`).
- `<id>` is the leading filename-stem segment and must be unique across the whole board.
- Exactly **one canonical file per plan** — duplicate ids are a blocking error.

## Required frontmatter

YAML frontmatter at the top of every card:

```yaml
---
id: <id>              # leading filename-stem segment
title: <title>
status: <column>       # must match the containing folder
created: <ISO date>
updated: <ISO date>    # refreshed by every move
owner: <owner>         # accountable writer/agent
executor: <executor>   # agent that implements the plan
tags: [...]            # flat scalar board key
outcome: <text>        # optional, only on complete
---
```

- `status` MUST match the containing folder, otherwise the card is flagged `status-folder-mismatch`.
- A file with no frontmatter is **legacy** and must be normalized via `adopt` (never hand-edited).

## Nine-section body contract

Every card body must contain, in order:

1. `## Goal`
2. `## Success Criteria`
3. `## Scope`
4. `## Safety`
5. `## Inputs Available`
6. `## Outputs Required`
7. `## Test Plan`
8. `## Verification`
9. `## Notes/Edge Cases`

A body missing a section blocks the move (`body-incomplete`).

## Single-writer ownership

**Only the `plan-writer` subagent touches board files.** The orchestrator and planner never
write, move, rename, adopt, or delete plan cards or board-support files here; they hand content
to `plan-writer` instead. Direct edits to frontmatter or columns are a contract violation.

## Board mutation rules

Standing approval (`## Approved Mutation Summary — plan-board-standing-v1`) covers, on an
already-conforming board:

- `check` (read-only audit).
- `move` between columns, including the `status`/`updated` refresh.

Requiring a **per-dispatch approved Mutation Summary**:

- `new` — creating a plan card.
- `adopt` — normalising a legacy file.
- Any body edit.
- Deleting or renaming any file.

Never permitted, even with approval: writes outside the board root, edits to
`plan/README.md`'s contract text beyond documentation tasks, and edits to the board tool/script.

## CLI entry points

- **OpenCode 2.0.x (preferred):** native `plan_board` tool.
  `plan_board({ command: "check", root: "E:\\MyProjects\\nicolasgentilucci\\plan" })`
  Commands: `check`, `move`, `new`, `adopt`.
- **V1 (copy-based installer / no registered tool):**
  `python3 scripts/plan-board.py <check|move|new|adopt> [options] --root "<board root>" --json`

Always pass the **absolute** board root (`E:\MyProjects\nicolasgentilucci\plan`); the default
root resolves to a different repository's board.

## Refusal / error codes

The tool returns codes such as `legacy-requires-adopt`, `already-has-frontmatter`,
`status-folder-mismatch`, `duplicate-id`, `plan-ambiguous`, `already-in-column`,
`comprehension-unrecorded`, `body-incomplete`, `bad-column`, `bad-id`, `plan-not-found`,
`target-exists`, `missing-root`, `plan-board-missing`. Relay them verbatim; never improvise
repairs. On a board whose `check` reports blocking errors, do not move anything.
