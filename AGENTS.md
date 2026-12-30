# landing-web

The Stack and Flow community site: a static Next.js export in Spanish (`/`) and English (`/en/`).
It is also the first real consumer of the design system, so it must prove that the MCP is enough to build with.

## Rules

- **Ask the MCP first.** Before writing interface code, use the `stack-and-flow` server: `find_capability` for a need,
  `get_component` for the props, `get_tokens` for values and `get_design_system_md` for composition rules.
  Do not read the design system source or guess props.
- **Only published pieces.** No local colors, inline styles, native controls or `.sf-*` overrides. App CSS is layout only.
- **A gap is feedback, not a workaround.** If the MCP does not answer, or its answer is wrong, write it down in
  `docs/mcp-findings.md` with the question asked and what was missing. Open an issue only with the owner's approval.
- **Both languages.** All copy lives in `content/`, with Spanish and English in the same change.
- **Quiet at rest, wild in motion.** Straight edges, the logo's diagonal, one main action per view, reduced motion respected.
- Code and docs in English. Conventional commits. Nothing is published or deployed without the owner's approval.

## Commands

`pnpm dev` (http://localhost:4820), `pnpm check` (design system use, types and build).

## Design system version

`vendor/` holds the packages built from a design-system commit, named `sf-<package>-<version>-<commit>.tgz`.
To update them, replace the four files, the references in `package.json` and `pnpm-workspace.yaml`,
then run `pnpm install` and `pnpm ds:system`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
