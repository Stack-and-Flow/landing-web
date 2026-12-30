---
name: build-section
description: "Trigger: design or build a section, page, layout or interface change of the landing; crear una sección, diseñar, maquetar. Asks the design system MCP, proposes on the canvas, builds and checks."
---

# Build a section

Outcome: a section made only of published design system pieces, in both languages, with every gap written down.

## 1. Understand

State in one sentence what the visitor can do after this section. If it needs content that does not exist (events, people,
figures), ask for it. Never invent it.

## 2. Ask the MCP

1. `find_capability` once per need, in the visitor's words: "announce the next live session", not "banner".
2. `get_component` for each candidate. Read the summary and every prop description, not only the names.
3. `get_design_system_md` for composition rules and recipes; `get_tokens` when layout needs a value.
4. No good match: ask again with other words. If it still fails, it is a gap (step 5).

Do not open the design system source, guess props or copy code from another project. If the MCP is not connected, stop and say so.

## 3. Propose, if the section is new

Write two or three real alternatives as HTML artboards in `design/<slug>/`, with different rhythm or hierarchy, not just
different colors. Mark each piece with `data-component="Name"`. Run `pnpm exec sf-artboard-check <file> --artifact`.
Show them and wait: the owner picks one. A small change to an existing section skips this step.

## 4. Build

- Sections go in `components/`, copy in `content/`, layout rules in `app/styles.css`.
- Keep pages as server components. Add `'use client'` only for state, effects or handlers, and say why in a comment.
- Alternate the section backgrounds (dark, light, red). Red is for one section, not for several in a row.
- One main button per view. The rest are secondary, sweep or links.
- Use the write-copy skill for the text.

## 5. Record gaps

Add a row to `docs/mcp-findings.md`: what you asked, what came back, what was missing. If you need a temporary solution,
prepare the issue for `Stack-and-Flow/design-system`, ask the owner to approve it, and put
`ds-gap: Stack-and-Flow/design-system#N why` on the line above. Without an issue number there is no temporary solution.

## 6. Finish

Run `pnpm check`, then the review-change skill. Report the pieces used, the gaps found and what you did not check.
