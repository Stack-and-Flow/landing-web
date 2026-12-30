# Contributing

Anyone in the community can propose a change. It enters with the owner's approval ([@egdev6](https://github.com/egdev6)).
Write issues and pull requests in Spanish or English, whichever you prefer.

1. **Propose.** Open an issue. It starts as `status:needs-review`.
2. **Wait for `status:approved`.** It means the change is wanted. Comment that you take it, and it moves to `status:in-progress`.
3. **Design, if it is a new section.** With `status:needs-design`, first share two or three proposals in `design/<slug>/`.
   The owner picks one. Small changes skip this step.
4. **Build.** Create a branch such as `feat/community-section`. Use only what the design system MCP publishes.
5. **Check.** Run `pnpm check`. GitHub runs it again on your pull request.
6. **Open the pull request.** Link the issue with `Closes #N` and add a screenshot on desktop and mobile when something is visible.

## Labels

| Label | Meaning |
| --- | --- |
| `status:needs-review` | Waiting for the owner's decision |
| `status:approved` | Wanted: anyone can start |
| `status:in-progress` | Someone is working on it |
| `status:needs-design` | Needs proposals first |
| `type:bug`, `type:feature`, `type:content` | What kind of change it is |
| `design-system-gap` | A temporary solution or finding linked to a design-system issue |
| `good first issue` | Small, explained and with someone to ask |

## When the design system falls short

Write it in [`docs/mcp-findings.md`](docs/mcp-findings.md): what you asked, what came back and what was missing.
If you cannot wait for the fix, a temporary solution is fine as long as the line above it links the issue:

```tsx
{/* ds-gap: Stack-and-Flow/design-system#123 Select has no search */}
```

`pnpm check` accepts the next line only with that link.

## Using an agent

The MCP and the skills come with the repository: open the folder with Claude Code, Pi or another agent that reads
`AGENTS.md`. You decide what stays: be ready to explain every line you send.
