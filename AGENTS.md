# landing-web

The Stack and Flow community site: a static Next.js export in Spanish (`/`) and English (`/en/`).
It is also the first real consumer of the design system, so it must prove that the MCP is enough to build with.
How people collaborate is in [CONTRIBUTING.md](CONTRIBUTING.md). Agents follow the same rules.

## Rules

- **Ask the MCP first.** Before writing interface code, use the `stack-and-flow` server: `find_capability` for a need,
  `get_component` for the props, `get_tokens` for values and `get_design_system_md` for composition rules.
  Do not read the design system source or guess props.
- **Only published pieces.** No local colors, inline styles, native controls or `.sf-*` overrides. App CSS is layout only.
- **New sections are designed first.** Proposals go in `design/<slug>/`, the owner picks one, and only then it is built.
- **A gap is written down, then solved.** Record it in `docs/mcp-findings.md`. A temporary solution is allowed only next
  to a comment that links its design-system issue: `ds-gap: Stack-and-Flow/design-system#123 why`. It is removed when the
  issue is released. Agents prepare the issue text; the owner approves it before it is opened.
- **Both languages, same change.** Copy lives in `content/`. Spanish is written first and then adapted to English.
- **Quiet at rest, wild in motion.** Straight edges, the logo's diagonal, one main action per view, reduced motion respected.
- **Language.** Code, comments and docs in English. Issues and pull requests in Spanish or English.
- **Commits.** Conventional Commits. Nothing is merged, published or deployed without the owner's approval.

## Skills

They live in `.agents/skills/`. Read the one that matches before you start.

| When | Skill |
| --- | --- |
| Design or build a section, page or interface change | [`build-section`](.agents/skills/build-section/SKILL.md) |
| Write or change any visible text | [`write-copy`](.agents/skills/write-copy/SKILL.md) |
| Finish a change, before the pull request | [`review-change`](.agents/skills/review-change/SKILL.md) |
| Help someone make their first contribution | [`first-contribution`](.agents/skills/first-contribution/SKILL.md) |

## Commands

`pnpm dev` (http://localhost:4820), `pnpm check` (design system use, types and build).

## Design system version

`vendor/` holds the packages built from a design-system commit, named `sf-<package>-<version>-<commit>.tgz`.
To update them, replace the four files, the references in `package.json` and `pnpm-workspace.yaml`,
then run `pnpm install` and `pnpm ds:system`.
