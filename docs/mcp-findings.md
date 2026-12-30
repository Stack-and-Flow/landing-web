# MCP findings

Rows are never deleted: when a gap is fixed, say in which design-system version.

What building this site teaches us about the design system MCP. One entry per gap: what we asked, what came back, what was missing.

| # | Asked | Came back | Missing |
| --- | --- | --- | --- |
| 1 | `list_components` for the parts of TopBar | `TopBar` only | `TopBarBrand` and `TopBarEnd` exist and `get_component` describes them, but the list never names them |
| 2 | `get_component` for LanguageSwitcher | `items: readonly [LanguageSwitcherItem, LanguageSwitcherItem]` | The fields of `LanguageSwitcherItem`; only TypeScript revealed that `aria-current` takes `'true'`, not `'page'` |
| 3 | `get_component` for TopBar, used from a server component | The parts to compose, with no warning | TopBar recognizes its parts by component type, so from a Next.js server component it renders empty and without an error. It must work there, or the MCP must say that it needs a client component |
