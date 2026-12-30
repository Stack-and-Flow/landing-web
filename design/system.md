<!-- Generated from Stack and Flow design system c7f2dab; regenerate: `sf-system-md --write --surface web`. -->

## Composition guide

Start with an existing organism; otherwise use a molecule; otherwise compose molecules and atoms and propose a new organism.
Propose a new atom for anything that could be an atom or repeats across pieces. Follow docs/CATALOGACION.md: reuse → variant → compose → extract → new; record what was inspected and why earlier choices do not suffice. The agent proposes; the owner decides.
Map each template, section, organism and molecule approximation in the artboard with `data-component="Name"` (for example `data-component="AppShell"` and `data-component="SectionShell"`). These markers do not render React.
Mark missing pieces with `data-proposal="organism:Name"` or `data-proposal="atom:Name"` and add an artboard note describing the need, reused pieces and cataloging rationale. Proposals are not approved components.
Use the catalog descriptions, source-derived Composes lists, parts and documented props/children as slots. These are static source facts, not an exhaustive runtime composition or permission to invent slots.
See Typography roles for source-derived font families and sizes; display headings and body copy have different recipes, and component overrides may differ.
- Session preview: When no existing organism or molecule fits, compose a Surface containing Badge, TerminalCard and Countdown for a session preview. Surface supplies Material paint; respect each child's own treatment. (compositionRecipes[] · packages/ui/src/molecules/terminal-card/types.ts · docs/MATERIAL.md · packages/ui/src/primitives/surface/types.ts)
- List row: Reuse ListItem with its Body, Leading, Content and Meta parts for an agenda row; its own Surface recipe supplies the frame. Use a surrounding Surface only when a separate group frame is needed, not as a replacement for ListItem's treatment. (compositionRecipes[] · docs/MATERIAL.md · packages/ui/src/molecules/list-item/types.ts · packages/ui/src/molecules/list-item/useListItem.ts)
- Media card: For a featured article link, reuse ArticleFeature and ArticleFeatureCover with PhotoFrame ratio=auto; ArticleFeature already uses the Surface raised frame. For a different passive media grouping, compose PhotoFrame and suitable content inside Surface rather than inventing a general card API. (compositionRecipes[] · packages/ui/src/molecules/article-feature/types.ts · docs/MATERIAL.md)
- Hero supplementary content: Place a registration count as sibling content beside or after Hero in the host section, for example a labelled Stat; do not put it in Hero children, which accept zero to two independent named actions, or decorative media. Stat owns its own Material treatment and the consumer formats the value. (compositionRecipes[] · packages/ui/src/organisms/hero/types.ts · packages/ui/src/atoms/stat/types.ts · packages/ui/src/templates/section-shell/types.ts)
- Home page: Compose a TopBar and Hero with LogoBurst, a three-turn BorderTrace event notice, the cover sweep, a light Card grid, the task rail and a brand Closing with a Flow illustration. Keep slide content read-only and use the existing section and action slots. (compositionRecipes[] · docs/components/carousel/presentations.md · packages/ui/src/recipes/home-page.stories.tsx · packages/ui/src/recipes/home-scenes.tsx)

## Header

# stack-and-flow-design-system
<!-- Generated from design-system.json. Do not edit. -->
Schema: 1.0.0 (schemaVersion)
| Package | Version | Source |
| --- | --- | --- |
| @stack-and-flow/tokens | 0.16.1 | packages[] · packages/tokens/package.json |
| @stack-and-flow/ui | 0.31.2 | packages[] · packages/ui/package.json |
Re-run: `pnpm exec sf-system-md --write --surface web`

## Typography roles

Representative source recipes, not a computed cascade; unresolved means no token was statically identified.
| Role | Font family | Size | Line height | Weight | Tracking | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Eyebrow | --font-display | --text-label-eyebrow | --text-label-eyebrow--line-height | --text-label-eyebrow--font-weight | --text-label-eyebrow--letter-spacing | typographyRoles[] · packages/ui/src/primitives/text/types.ts · packages/tokens/src/theme.css |
| Heading compact | --font-display | --text-heading-small | --text-heading-small--line-height | --text-heading-small--font-weight | --text-heading-small--letter-spacing | typographyRoles[] · packages/ui/src/primitives/text/types.ts · packages/tokens/src/theme.css |
| Heading display | --font-display | --text-title-display | --text-title-display--line-height | --text-title-display--font-weight | --text-title-display--letter-spacing | typographyRoles[] · packages/ui/src/primitives/text/types.ts · packages/tokens/src/theme.css |
| Heading hero | --font-display | --text-title-hero | --text-title-hero--line-height | --text-title-hero--font-weight | --text-title-hero--letter-spacing | typographyRoles[] · packages/ui/src/primitives/text/types.ts · packages/tokens/src/theme.css |
| Heading section | --font-display | --text-title-section | --text-title-section--line-height | --text-title-section--font-weight | --text-title-section--letter-spacing | typographyRoles[] · packages/ui/src/primitives/text/types.ts · packages/tokens/src/theme.css |
| Heading show | --font-display | --text-title-show | --text-title-show--line-height | --text-title-show--font-weight | --text-title-show--letter-spacing | typographyRoles[] · packages/ui/src/primitives/text/types.ts · packages/tokens/src/theme.css |
| Hero lede | --font-sans | --text-body-large | --text-body-large--line-height | --text-body-large--font-weight | --text-body-large--letter-spacing | typographyRoles[] · packages/ui/src/organisms/hero/types.ts · packages/tokens/src/theme.css |
| ProjectCard code | --font-mono | --text-code | --text-code--line-height | --text-code--font-weight | --text-code--letter-spacing | typographyRoles[] · packages/ui/src/molecules/project-card/types.ts · packages/tokens/src/theme.css |
| SectionHeader lede | --font-sans | --text-body-muted | --text-body-muted--line-height | --text-body-muted--font-weight | --text-body-muted--letter-spacing | typographyRoles[] · packages/ui/src/primitives/text/types.ts · packages/tokens/src/theme.css |

## Colours

| Name | Value | Group | Usage | Source |
| --- | --- | --- | --- | --- |
| --color-action-primary-bg-default | var(--color-alpha-red-12) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-action-primary-bg-hover | var(--color-alpha-red-18) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-action-primary-fg | var(--color-primitive-white) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-action-primary-solid-bg | var(--color-primitive-red-dark) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-action-primary-solid-bg-hover | var(--color-primitive-red-deep) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-action-primary-solid-fg | var(--color-primitive-white) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-black-25 | rgba(0, 0, 0, 0.25) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-black-42 | rgba(0, 0, 0, 0.42) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-red-07 | rgba(255, 0, 54, 0.07) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-red-10 | rgba(255, 0, 54, 0.10) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-red-12 | rgba(255, 0, 54, 0.12) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-red-15 | rgba(255, 0, 54, 0.15) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-red-18 | rgba(255, 0, 54, 0.18) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-red-22 | rgba(255, 0, 54, 0.22) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-red-45 | rgba(255, 0, 54, 0.45) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-white-07 | rgba(255, 255, 255, 0.07) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-alpha-white-08 | rgba(255, 255, 255, 0.08) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-ambient-bg | #060103 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-ambient-glow | #b40a1e | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-ambient-line | #950e20 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-ambient-line-glow | #4d000d | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-ambient-square | #e6001a | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-ambient-square-glow | #ff2244 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-app-card | var(--color-surface-1) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-app-card-header | var(--color-surface-2) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-app-inset | var(--color-surface-0) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-app-page | var(--color-surface-0) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-bg-brand-hover | var(--color-alpha-red-18) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-bg-brand-subtle | var(--color-alpha-red-10) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-bg-canvas | var(--color-primitive-graphite-950) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-bg-deep | var(--logo-red-shade) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-bg-flood | var(--color-primitive-red-dark) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-bg-glass | var(--color-alpha-white-08) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-bg-scrim | var(--color-primitive-black) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-bg-surface | var(--color-surface-1) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-border-brand | var(--color-alpha-red-45) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-border-brand-strong | var(--color-primitive-red-dark) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-border-control | var(--color-primitive-graphite-500) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-border-default | var(--color-primitive-graphite-800) | theme | Elevated surface, Well | tokens[] · packages/tokens/src/theme.css |
| --color-border-hairline | rgba(255, 255, 255, 0.08) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-border-hairline-strong | rgba(255, 255, 255, 0.14) | theme | Overlay | tokens[] · packages/tokens/src/theme.css |
| --color-border-subtle | var(--color-alpha-white-07) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-control-boundary | var(--color-border-control) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-control-well | var(--color-surface-0) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-fg-brand-default | var(--color-primitive-red-neon) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-fg-brand-hover | var(--color-primitive-red-light) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-fg-brand-raised | var(--color-primitive-red-neon) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-fg-default | var(--color-primitive-white) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-fg-muted | var(--color-primitive-graphite-400) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-fg-on-flood | var(--color-primitive-white) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-fg-on-status | var(--color-primitive-black) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-fg-secondary | var(--color-primitive-neutral-200) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-focus-ring | var(--color-primitive-red-neon) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-focus-ring-inverse | var(--color-primitive-white) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-link-default | var(--color-fg-default) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-link-hover | var(--color-fg-default) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-on-selected | var(--color-action-primary-solid-fg) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-black | #000000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-graphite-400 | #A9B7C3 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-graphite-500 | #768894 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-graphite-750 | #203240 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-graphite-800 | #2F4150 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-graphite-850 | #1B2B36 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-graphite-900 | #132029 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-graphite-950 | #0B141D | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-neutral-200 | #CCCCCC | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-neutral-500 | #888888 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-neutral-600 | #6B6B6B | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-neutral-900 | #1A1A1A | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-neutral-950 | #0A0A0A | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-red-200 | #FF8FA6 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-red-250 | #FF7A93 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-red-300 | #FF6680 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-red-950 | #1F0006 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-red-dark | #DB143C | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-red-deep | #B80F31 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-red-light | #FF335E | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-red-neon | #FF0036 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-primitive-white | #FFFFFF | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-state-selected | var(--color-action-primary-solid-bg) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-state-selected-boundary | var(--color-primitive-red-neon) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-state-selected-surface | var(--color-surface-3) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-status-danger | var(--color-primitive-red-300) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-status-danger-bg | color-mix(in srgb, var(--color-status-danger) 12%, transparent) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-status-info | #8AB4FF | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-status-success | #2DE2C4 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-status-warning | #FFB224 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-surface-0 | var(--color-primitive-graphite-950) | theme | Well | tokens[] · packages/tokens/src/theme.css |
| --color-surface-1 | var(--color-primitive-graphite-900) | theme | Elevated surface | tokens[] · packages/tokens/src/theme.css |
| --color-surface-2 | var(--color-primitive-graphite-850) | theme | Overlay | tokens[] · packages/tokens/src/theme.css |
| --color-surface-3 | var(--color-primitive-graphite-750) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --color-surface-overlay | var(--color-surface-2) | theme | Overlay | tokens[] · packages/tokens/src/theme.css |

## Typography

| Name | Value | Group | Usage | Source |
| --- | --- | --- | --- | --- |
| --font-display | "Space Grotesk", system-ui, sans-serif | theme |  | tokens[] · packages/tokens/src/theme.css |
| --font-mono | "JetBrains Mono", ui-monospace, monospace | theme |  | tokens[] · packages/tokens/src/theme.css |
| --font-sans | "Space Grotesk", system-ui, sans-serif | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-default | 12.8px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-default--font-weight | 500 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-default--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-default--line-height | 1.6 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-large | 16px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-large--font-weight | 500 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-large--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-large--line-height | 1.6 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-muted | 16px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-muted--font-weight | 400 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-muted--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-body-muted--line-height | 1.6 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-code | 11.2px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-code--font-weight | 400 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-code--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-code--line-height | 1.6 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-countdown-md | clamp(41.6px, 4.8vw, 76.8px) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-countdown-md--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-countdown-md--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-countdown-md--line-height | 0.85 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-countdown-sm | clamp(28.8px, 3.2vw, 44.8px) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-countdown-sm--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-countdown-sm--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-countdown-sm--line-height | 0.85 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-cta-label | 12.8px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-cta-label--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-cta-label--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-cta-label--line-height | 1.2 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-hero | 44.8px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-hero--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-hero--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-hero--line-height | 1.1 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-pro | 51.2px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-pro--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-pro--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-pro--line-height | 0.95 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-show | 76.8px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-show--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-show--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-show--line-height | 0.9 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-stat | 28.8px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-stat--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-stat--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-stat--line-height | 1 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-stat-sm | 22.4px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-stat-sm--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-stat-sm--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-display-stat-sm--line-height | 1 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-heading-section | 32px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-heading-section--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-heading-section--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-heading-section--line-height | 1.2 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-heading-small | 19.2px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-heading-small--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-heading-small--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-heading-small--line-height | 1.2 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-label-default | 11.2px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-label-default--font-weight | 600 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-label-default--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-label-default--line-height | 1.2 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-label-eyebrow | 11.2px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-label-eyebrow--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-label-eyebrow--letter-spacing | 0.12em | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-label-eyebrow--line-height | 1.2 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-meta | 11.2px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-meta--font-weight | 600 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-meta--letter-spacing | 0.08em | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-meta--line-height | 1.3 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-micro | 10px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-micro--font-weight | 600 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-micro--letter-spacing | -0.08em | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-micro--line-height | 1.2 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-nav-count | 11.5px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-nav-group | 14px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-nav-group--letter-spacing | 0.14em | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-nav-group--line-height | 1 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-nav-row | 13.5px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-quote-display | clamp(38.4px, 4.96vw, 80px) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-quote-display--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-quote-display--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-quote-display--line-height | 0.86 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-quote-pull | clamp(15.2px, 1.36vw, 18.4px) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-quote-pull--font-weight | 500 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-quote-pull--letter-spacing | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-quote-pull--line-height | 1.4 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-row-description | 13px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-row-description--font-weight | 400 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-row-description--line-height | 1.45 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-row-label | 15px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-row-label--font-weight | 500 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-row-label--line-height | 1.35 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-shadow-title-hero | none | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-display | clamp(51.2px, 7.68vw, 131.2px) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-display--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-display--letter-spacing | -0.04em | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-display--line-height | 1.05 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-hero | clamp(48px, 7.2vw, 112px) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-hero--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-hero--letter-spacing | -0.04em | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-hero--line-height | 1.05 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-section | clamp(32px, 4.48vw, 51.2px) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-section--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-section--letter-spacing | -0.035em | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-section--line-height | 1.05 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-show | clamp(44.8px, 6.56vw, 105.6px) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-show--font-weight | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-show--letter-spacing | -0.04em | theme |  | tokens[] · packages/tokens/src/theme.css |
| --text-title-show--line-height | 1.05 | theme |  | tokens[] · packages/tokens/src/theme.css |

## Spacing

| Name | Value | Group | Usage | Source |
| --- | --- | --- | --- | --- |
| --spacing-0 | var(--space-0) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-1 | var(--space-1) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-10 | var(--space-10) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-12 | var(--space-12) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-14 | var(--space-14) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-16 | var(--space-16) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-2 | var(--space-2) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-20 | var(--space-20) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-24 | var(--space-24) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-3 | var(--space-3) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-4 | var(--space-4) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-5 | var(--space-5) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-6 | var(--space-6) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-7 | var(--space-7) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-8 | var(--space-8) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-countdown-column | clamp(11.2px, 1.76vw, 25.6px) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --spacing-countdown-unit | 1.9ch | theme |  | tokens[] · packages/tokens/src/theme.css |

## Radius

| Name | Value | Group | Usage | Source |
| --- | --- | --- | --- | --- |
| --radius-2xl | 0px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --radius-full | 9999px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --radius-lg | 0px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --radius-md | 0px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --radius-none | 0px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --radius-sm | 0px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --radius-xl | 0px | theme |  | tokens[] · packages/tokens/src/theme.css |

## Shadows and effects

| Name | Value | Group | Usage | Source |
| --- | --- | --- | --- | --- |
| --shadow-btn-pressed | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-btn-primary | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-btn-primary-hover | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-card | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-cta-hover | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-edge | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-edge-strong | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-elev-1 | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-elev-2 | 0 12px 32px -14px rgba(0, 0, 0, 0.7) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-elev-3 | 0 28px 70px -16px rgba(0, 0, 0, 0.85) | theme | Overlay | tokens[] · packages/tokens/src/theme.css |
| --shadow-focus | 0 0 0 2px var(--color-bg-canvas), 0 0 0 4px var(--color-focus-ring) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-glow-active | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-glow-base | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-glow-hot | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-glow-intense | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-hot | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-ring-brand | 0 0 0 3px rgba(255, 0, 54, 0.22) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-state-indicator | var(--shadow-glow-base) | root |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-state-selected | var(--shadow-btn-primary) | root |  | tokens[] · packages/tokens/src/theme.css |
| --shadow-well | 0 0 #0000 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-btn-primary | linear-gradient(#DB143C, #DB143C) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-btn-primary-hover | linear-gradient(#B80F31, #B80F31) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-btn-secondary | linear-gradient(transparent, transparent) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-btn-secondary-hover | linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle)) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-chip-active | linear-gradient(var(--color-bg-brand-hover), var(--color-bg-brand-hover)) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-glass-card | linear-gradient(transparent, transparent) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-hot | linear-gradient(var(--color-surface-2), var(--color-surface-2)) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-post-new | linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle)) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-progress | linear-gradient(var(--color-state-selected-boundary), var(--color-state-selected-boundary)) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-section-show | linear-gradient(transparent, transparent) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-sheen | linear-gradient(transparent, transparent) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-spectrum | conic-gradient(#FF0000, #FFFF00, #00FF00, #00FFFF, #0000FF, #FF00FF, #FF0000) | root |  | tokens[] · packages/tokens/src/theme.css |
| --gradient-state-selected | var(--gradient-btn-primary) | root |  | tokens[] · packages/tokens/src/theme.css |
| --blur-glass | 16px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --blur-overlay | 20px | theme | Overlay | tokens[] · packages/tokens/src/theme.css |
| --ease-out | cubic-bezier(0.2, 0.8, 0.2, 1) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --ease-overshoot | cubic-bezier(0.34, 1.56, 0.64, 1) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --ease-snappy | cubic-bezier(0.4, 0, 0.2, 1) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --ease-spring | cubic-bezier(0.34, 1.56, 0.64, 1) | theme |  | tokens[] · packages/tokens/src/theme.css |
| --duration-base | 300ms | root |  | tokens[] · packages/tokens/src/theme.css |
| --duration-fast | 200ms | root |  | tokens[] · packages/tokens/src/theme.css |
| --duration-press | 90ms | root |  | tokens[] · packages/tokens/src/theme.css |
| --duration-reveal | 560ms | root |  | tokens[] · packages/tokens/src/theme.css |
| --duration-wipe | 800ms | root |  | tokens[] · packages/tokens/src/theme.css |

## Stacking layers

| Name | Value | Group | Usage | Source |
| --- | --- | --- | --- | --- |
| --z-index-base | 0 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --z-index-fixed | 200 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --z-index-modal | 400 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --z-index-popover | 500 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --z-index-raised | 10 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --z-index-skip-link | 300 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --z-index-sticky | 100 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --z-index-toast | 600 | theme |  | tokens[] · packages/tokens/src/theme.css |
| --z-index-tooltip | 700 | theme |  | tokens[] · packages/tokens/src/theme.css |

## Brand tone token scope

Selector: `:where([data-sf-tone="brand"])`. These authored declarations do not replace the default token tables.
Set the tone on a section to scope semantic colors to that section and its descendants. See docs/MATERIAL.md.
| Scope token | Scoped declaration | Default counterpart | Source |
| --- | --- | --- | --- |
| `--color-action-primary-solid-bg` | `var(--color-primitive-graphite-950)` | `var(--color-primitive-red-dark)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-action-primary-solid-bg-hover` | `var(--color-primitive-graphite-850)` | `var(--color-primitive-red-deep)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-action-primary-solid-fg` | `var(--color-primitive-white)` | `var(--color-primitive-white)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-card` | `var(--color-surface-1)` | `var(--color-surface-1)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-card-header` | `var(--color-surface-2)` | `var(--color-surface-2)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-inset` | `var(--color-surface-0)` | `var(--color-surface-0)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-page` | `var(--color-surface-0)` | `var(--color-surface-0)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-brand-hover` | `color-mix(in srgb, var(--color-primitive-graphite-950) 18%, transparent)` | `var(--color-alpha-red-18)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-brand-subtle` | `color-mix(in srgb, var(--color-primitive-graphite-950) 10%, transparent)` | `var(--color-alpha-red-10)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-canvas` | `var(--color-surface-0)` | `var(--color-primitive-graphite-950)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-surface` | `var(--color-surface-1)` | `var(--color-surface-1)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-brand` | `color-mix(in srgb, var(--color-primitive-white) 45%, transparent)` | `var(--color-alpha-red-45)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-control` | `#FFC4CF` | `var(--color-primitive-graphite-500)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-default` | `#FF8BA0` | `var(--color-primitive-graphite-800)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-hairline` | `rgba(255, 255, 255, 0.28)` | `rgba(255, 255, 255, 0.08)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-hairline-strong` | `rgba(255, 255, 255, 0.5)` | `rgba(255, 255, 255, 0.14)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-subtle` | `rgba(255, 255, 255, 0.28)` | `var(--color-alpha-white-07)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-control-boundary` | `var(--color-border-control)` | `var(--color-border-control)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-control-well` | `var(--color-surface-1)` | `var(--color-surface-0)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-brand-default` | `var(--color-primitive-white)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-brand-hover` | `var(--color-primitive-white)` | `var(--color-primitive-red-light)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-brand-raised` | `var(--color-primitive-white)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-default` | `var(--color-primitive-white)` | `var(--color-primitive-white)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-muted` | `var(--color-primitive-white)` | `var(--color-primitive-graphite-400)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-on-status` | `var(--color-primitive-graphite-950)` | `var(--color-primitive-black)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-secondary` | `var(--color-primitive-white)` | `var(--color-primitive-neutral-200)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-focus-ring` | `var(--color-primitive-white)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-link-default` | `var(--color-fg-default)` | `var(--color-fg-default)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-link-hover` | `var(--color-fg-default)` | `var(--color-fg-default)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-on-selected` | `var(--color-primitive-graphite-950)` | `var(--color-action-primary-solid-fg)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-state-selected` | `var(--color-primitive-white)` | `var(--color-action-primary-solid-bg)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-state-selected-boundary` | `var(--color-primitive-white)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-state-selected-surface` | `var(--color-surface-3)` | `var(--color-surface-3)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-danger` | `var(--color-primitive-white)` | `var(--color-primitive-red-300)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-danger-bg` | `rgba(255, 255, 255, 0.12)` | `color-mix(in srgb, var(--color-status-danger) 12%, transparent)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-info` | `var(--color-primitive-white)` | `#8AB4FF` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-success` | `var(--color-primitive-white)` | `#2DE2C4` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-warning` | `var(--color-primitive-white)` | `#FFB224` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-0` | `var(--color-primitive-red-dark)` | `var(--color-primitive-graphite-950)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-1` | `#C10F33` | `var(--color-primitive-graphite-900)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-2` | `#B30D2F` | `var(--color-primitive-graphite-850)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-3` | `#A00B29` | `var(--color-primitive-graphite-750)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-overlay` | `var(--color-surface-1)` | `var(--color-surface-2)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-btn-primary` | `linear-gradient(var(--color-primitive-graphite-950), var(--color-primitive-graphite-950))` | `linear-gradient(#DB143C, #DB143C)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-btn-primary-hover` | `linear-gradient(var(--color-primitive-graphite-850), var(--color-primitive-graphite-850))` | `linear-gradient(#B80F31, #B80F31)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-btn-secondary-hover` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-chip-active` | `linear-gradient(var(--color-bg-brand-hover), var(--color-bg-brand-hover))` | `linear-gradient(var(--color-bg-brand-hover), var(--color-bg-brand-hover))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-hot` | `linear-gradient(var(--color-surface-2), var(--color-surface-2))` | `linear-gradient(var(--color-surface-2), var(--color-surface-2))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-post-new` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-progress` | `linear-gradient(var(--color-state-selected-boundary), var(--color-state-selected-boundary))` | `linear-gradient(var(--color-state-selected-boundary), var(--color-state-selected-boundary))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-state-selected` | `linear-gradient(var(--color-primitive-white), var(--color-primitive-white))` | `var(--gradient-btn-primary)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-elev-1` | `0 0 #0000` | `0 0 #0000` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-elev-2` | `0 12px 32px -14px rgba(0, 0, 0, 0.7)` | `0 12px 32px -14px rgba(0, 0, 0, 0.7)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-elev-3` | `0 28px 70px -16px rgba(0, 0, 0, 0.85)` | `0 28px 70px -16px rgba(0, 0, 0, 0.85)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-focus` | `0 0 0 var(--focus-offset) var(--color-bg-canvas), 0 0 0 calc(var(--focus-offset) + var(--focus-width)) var(--color-focus-ring)` | `0 0 0 2px var(--color-bg-canvas), 0 0 0 4px var(--color-focus-ring)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-well` | `0 0 #0000` | `0 0 #0000` | tokenScopes[] · packages/tokens/src/theme.css |

## Opt-in token scope

Selector: `:where([data-sf-tone="dark"])`. These authored declarations do not replace the default token tables.
| Scope token | Scoped declaration | Default counterpart | Source |
| --- | --- | --- | --- |
| `--color-action-primary-solid-bg` | `var(--color-primitive-red-dark)` | `var(--color-primitive-red-dark)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-action-primary-solid-bg-hover` | `var(--color-primitive-red-deep)` | `var(--color-primitive-red-deep)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-action-primary-solid-fg` | `var(--color-primitive-white)` | `var(--color-primitive-white)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-card` | `var(--color-surface-1)` | `var(--color-surface-1)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-card-header` | `var(--color-surface-2)` | `var(--color-surface-2)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-inset` | `var(--color-surface-0)` | `var(--color-surface-0)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-page` | `var(--color-surface-0)` | `var(--color-surface-0)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-brand-hover` | `var(--color-alpha-red-18)` | `var(--color-alpha-red-18)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-brand-subtle` | `var(--color-alpha-red-10)` | `var(--color-alpha-red-10)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-canvas` | `var(--color-primitive-graphite-950)` | `var(--color-primitive-graphite-950)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-surface` | `var(--color-surface-1)` | `var(--color-surface-1)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-brand` | `var(--color-alpha-red-45)` | `var(--color-alpha-red-45)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-control` | `var(--color-primitive-graphite-500)` | `var(--color-primitive-graphite-500)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-default` | `var(--color-primitive-graphite-800)` | `var(--color-primitive-graphite-800)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-hairline` | `rgba(255, 255, 255, 0.08)` | `rgba(255, 255, 255, 0.08)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-hairline-strong` | `rgba(255, 255, 255, 0.14)` | `rgba(255, 255, 255, 0.14)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-subtle` | `var(--color-alpha-white-07)` | `var(--color-alpha-white-07)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-control-boundary` | `var(--color-border-control)` | `var(--color-border-control)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-control-well` | `var(--color-surface-0)` | `var(--color-surface-0)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-brand-default` | `var(--color-primitive-red-neon)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-brand-hover` | `var(--color-primitive-red-light)` | `var(--color-primitive-red-light)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-brand-raised` | `var(--color-primitive-red-neon)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-default` | `var(--color-primitive-white)` | `var(--color-primitive-white)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-muted` | `var(--color-primitive-graphite-400)` | `var(--color-primitive-graphite-400)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-on-status` | `var(--color-primitive-black)` | `var(--color-primitive-black)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-secondary` | `var(--color-primitive-neutral-200)` | `var(--color-primitive-neutral-200)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-focus-ring` | `var(--color-primitive-red-neon)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-link-default` | `var(--color-fg-default)` | `var(--color-fg-default)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-link-hover` | `var(--color-fg-default)` | `var(--color-fg-default)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-on-selected` | `var(--color-action-primary-solid-fg)` | `var(--color-action-primary-solid-fg)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-state-selected` | `var(--color-action-primary-solid-bg)` | `var(--color-action-primary-solid-bg)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-state-selected-boundary` | `var(--color-primitive-red-neon)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-state-selected-surface` | `var(--color-surface-3)` | `var(--color-surface-3)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-danger` | `var(--color-primitive-red-300)` | `var(--color-primitive-red-300)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-danger-bg` | `color-mix(in srgb, var(--color-status-danger) 12%, transparent)` | `color-mix(in srgb, var(--color-status-danger) 12%, transparent)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-info` | `#8AB4FF` | `#8AB4FF` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-success` | `#2DE2C4` | `#2DE2C4` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-warning` | `#FFB224` | `#FFB224` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-0` | `var(--color-primitive-graphite-950)` | `var(--color-primitive-graphite-950)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-1` | `var(--color-primitive-graphite-900)` | `var(--color-primitive-graphite-900)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-2` | `var(--color-primitive-graphite-850)` | `var(--color-primitive-graphite-850)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-3` | `var(--color-primitive-graphite-750)` | `var(--color-primitive-graphite-750)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-overlay` | `var(--color-surface-2)` | `var(--color-surface-2)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-overlay` | `color-mix(in srgb, var(--color-surface-2) 93%, transparent)` | `var(--color-surface-2)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-btn-primary` | `linear-gradient(#DB143C, #DB143C)` | `linear-gradient(#DB143C, #DB143C)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-btn-primary-hover` | `linear-gradient(#B80F31, #B80F31)` | `linear-gradient(#B80F31, #B80F31)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-btn-secondary-hover` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-chip-active` | `linear-gradient(var(--color-bg-brand-hover), var(--color-bg-brand-hover))` | `linear-gradient(var(--color-bg-brand-hover), var(--color-bg-brand-hover))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-hot` | `linear-gradient(var(--color-surface-2), var(--color-surface-2))` | `linear-gradient(var(--color-surface-2), var(--color-surface-2))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-post-new` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-progress` | `linear-gradient(var(--color-state-selected-boundary), var(--color-state-selected-boundary))` | `linear-gradient(var(--color-state-selected-boundary), var(--color-state-selected-boundary))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-state-selected` | `var(--gradient-btn-primary)` | `var(--gradient-btn-primary)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-elev-1` | `0 0 #0000` | `0 0 #0000` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-elev-2` | `0 12px 32px -14px rgba(0, 0, 0, 0.7)` | `0 12px 32px -14px rgba(0, 0, 0, 0.7)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-elev-3` | `0 28px 70px -16px rgba(0, 0, 0, 0.85)` | `0 28px 70px -16px rgba(0, 0, 0, 0.85)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-focus` | `0 0 0 2px var(--color-bg-canvas), 0 0 0 4px var(--color-focus-ring)` | `0 0 0 2px var(--color-bg-canvas), 0 0 0 4px var(--color-focus-ring)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-well` | `0 0 #0000` | `0 0 #0000` | tokenScopes[] · packages/tokens/src/theme.css |

## Light tone token scope

Selector: `:where([data-sf-tone="light"])`. These authored declarations do not replace the default token tables.
Set the tone on a section to scope semantic colors to that section and its descendants. See docs/MATERIAL.md.
| Scope token | Scoped declaration | Default counterpart | Source |
| --- | --- | --- | --- |
| `--color-action-primary-solid-bg` | `var(--color-primitive-red-dark)` | `var(--color-primitive-red-dark)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-action-primary-solid-bg-hover` | `var(--color-primitive-red-deep)` | `var(--color-primitive-red-deep)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-action-primary-solid-fg` | `var(--color-primitive-white)` | `var(--color-primitive-white)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-card` | `var(--color-surface-1)` | `var(--color-surface-1)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-card-header` | `var(--color-surface-2)` | `var(--color-surface-2)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-inset` | `var(--color-surface-0)` | `var(--color-surface-0)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-app-page` | `var(--color-surface-0)` | `var(--color-surface-0)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-brand-hover` | `color-mix(in srgb, var(--color-primitive-red-dark) 18%, transparent)` | `var(--color-alpha-red-18)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-brand-subtle` | `color-mix(in srgb, var(--color-primitive-red-dark) 10%, transparent)` | `var(--color-alpha-red-10)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-canvas` | `var(--color-surface-0)` | `var(--color-primitive-graphite-950)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-bg-surface` | `var(--color-surface-1)` | `var(--color-surface-1)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-brand` | `color-mix(in srgb, var(--color-primitive-red-dark) 45%, transparent)` | `var(--color-alpha-red-45)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-control` | `#6D7D8A` | `var(--color-primitive-graphite-500)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-default` | `#C3CCD4` | `var(--color-primitive-graphite-800)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-hairline` | `rgba(11, 20, 29, 0.12)` | `rgba(255, 255, 255, 0.08)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-hairline-strong` | `rgba(11, 20, 29, 0.24)` | `rgba(255, 255, 255, 0.14)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-border-subtle` | `rgba(11, 20, 29, 0.12)` | `var(--color-alpha-white-07)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-control-boundary` | `var(--color-border-control)` | `var(--color-border-control)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-control-well` | `var(--color-surface-1)` | `var(--color-surface-0)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-brand-default` | `var(--color-primitive-red-dark)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-brand-hover` | `var(--color-primitive-red-deep)` | `var(--color-primitive-red-light)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-brand-raised` | `var(--color-primitive-red-dark)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-default` | `var(--color-primitive-graphite-950)` | `var(--color-primitive-white)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-muted` | `#42525F` | `var(--color-primitive-graphite-400)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-on-status` | `var(--color-primitive-white)` | `var(--color-primitive-black)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-fg-secondary` | `#42525F` | `var(--color-primitive-neutral-200)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-focus-ring` | `var(--color-primitive-red-dark)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-link-default` | `var(--color-fg-default)` | `var(--color-fg-default)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-link-hover` | `var(--color-fg-default)` | `var(--color-fg-default)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-on-selected` | `var(--color-primitive-white)` | `var(--color-action-primary-solid-fg)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-state-selected` | `var(--color-primitive-red-dark)` | `var(--color-action-primary-solid-bg)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-state-selected-boundary` | `var(--color-primitive-red-dark)` | `var(--color-primitive-red-neon)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-state-selected-surface` | `var(--color-surface-3)` | `var(--color-surface-3)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-danger` | `#A80D2C` | `var(--color-primitive-red-300)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-danger-bg` | `color-mix(in srgb, var(--color-status-danger) 8%, transparent)` | `color-mix(in srgb, var(--color-status-danger) 12%, transparent)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-info` | `#1F4FA3` | `#8AB4FF` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-success` | `#0B5E50` | `#2DE2C4` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-status-warning` | `#7A4B00` | `#FFB224` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-0` | `#F2F4F6` | `var(--color-primitive-graphite-950)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-1` | `#FFFFFF` | `var(--color-primitive-graphite-900)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-2` | `#E7EBEF` | `var(--color-primitive-graphite-850)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-3` | `#DCE2E7` | `var(--color-primitive-graphite-750)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--color-surface-overlay` | `var(--color-surface-1)` | `var(--color-surface-2)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-btn-primary` | `linear-gradient(var(--color-primitive-red-dark), var(--color-primitive-red-dark))` | `linear-gradient(#DB143C, #DB143C)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-btn-primary-hover` | `linear-gradient(var(--color-primitive-red-deep), var(--color-primitive-red-deep))` | `linear-gradient(#B80F31, #B80F31)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-btn-secondary-hover` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-chip-active` | `linear-gradient(var(--color-bg-brand-hover), var(--color-bg-brand-hover))` | `linear-gradient(var(--color-bg-brand-hover), var(--color-bg-brand-hover))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-hot` | `linear-gradient(var(--color-surface-2), var(--color-surface-2))` | `linear-gradient(var(--color-surface-2), var(--color-surface-2))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-post-new` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | `linear-gradient(var(--color-bg-brand-subtle), var(--color-bg-brand-subtle))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-progress` | `linear-gradient(var(--color-state-selected-boundary), var(--color-state-selected-boundary))` | `linear-gradient(var(--color-state-selected-boundary), var(--color-state-selected-boundary))` | tokenScopes[] · packages/tokens/src/theme.css |
| `--gradient-state-selected` | `linear-gradient(var(--color-primitive-red-dark), var(--color-primitive-red-dark))` | `var(--gradient-btn-primary)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-elev-1` | `0 0 #0000` | `0 0 #0000` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-elev-2` | `0 10px 28px -12px rgba(11, 20, 29, 0.28)` | `0 12px 32px -14px rgba(0, 0, 0, 0.7)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-elev-3` | `0 24px 60px -16px rgba(11, 20, 29, 0.4)` | `0 28px 70px -16px rgba(0, 0, 0, 0.85)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-focus` | `0 0 0 var(--focus-offset) var(--color-bg-canvas), 0 0 0 calc(var(--focus-offset) + var(--focus-width)) var(--color-focus-ring)` | `0 0 0 2px var(--color-bg-canvas), 0 0 0 4px var(--color-focus-ring)` | tokenScopes[] · packages/tokens/src/theme.css |
| `--shadow-well` | `0 0 #0000` | `0 0 #0000` | tokenScopes[] · packages/tokens/src/theme.css |

## Material rules

- Elevated surface: Flat tonal surface with a visible border, without sheen or shadow. --color-surface-1: var(--color-primitive-graphite-900), --color-border-default: var(--color-primitive-graphite-800) (materialRecipes[] · docs/MATERIAL.md; tokens[] · packages/tokens/src/theme.css)
- Overlay: Translucent floating surface with a soft shadow and a solid reduced-transparency fallback. --color-surface-overlay: var(--color-surface-2), --blur-overlay: 20px, --color-border-hairline-strong: rgba(255, 255, 255, 0.14), --shadow-elev-3: 0 28px 70px -16px rgba(0, 0, 0, 0.85), --color-surface-2: var(--color-primitive-graphite-850) (materialRecipes[] · docs/MATERIAL.md; tokens[] · packages/tokens/src/theme.css)
- Well: Flat lower tone with a visible border. --color-surface-0: var(--color-primitive-graphite-950), --color-border-default: var(--color-primitive-graphite-800) (materialRecipes[] · docs/MATERIAL.md; tokens[] · packages/tokens/src/theme.css)

## Components

### SectionShell
catalog[] · docs/catalog.json · @stack-and-flow/ui · template · —
- SectionShell (components[] · packages/ui/src/templates/section-shell/types.ts): Passive named section frame for host-supplied content.
  - Catalog composition / slots: Host-supplied children; host-composed group fades (catalog[] · docs/catalog.json)
  - Composes: No public JSX composition statically extracted.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - sectionShellVariants base: box-border →
    - sectionShellVariants base: relative →
    - sectionShellVariants base: isolate →
    - sectionShellVariants base: flex →
    - sectionShellVariants base: flex-col →
    - sectionShellVariants base: justify-center →
    - sectionShellVariants base: pb-8 → --spacing-8
    - sectionShellVariants base: shadow-none → unresolved
    - sectionShellVariants height=viewport: min-h-[var(--section-min-height)] → --section-min-height
    - sectionShellVariants height=viewport: pt-[calc(var(--nav-height)+var(--space-8))] → --nav-height, --space-8
    - sectionShellVariants height=content: min-h-0 →
    - sectionShellVariants height=content: pt-8 → --spacing-8
    - sectionShellVariants register=pro: bg-transparent →
    - sectionShellVariants register=pro: bg-none →
    - sectionShellVariants register=show: bg-transparent →
    - sectionShellVariants register=show: bg-[image:var(--gradient-section-show)] → --gradient-section-show
    - sectionShellVariants register=light: bg-bg-canvas → --color-bg-canvas
    - sectionShellVariants register=light: bg-none →
    - sectionShellVariants register=flood: bg-bg-flood → --color-bg-flood
    - sectionShellVariants register=flood: bg-none →
    - sectionShellVariants register=deep: bg-bg-deep → --color-bg-deep
    - sectionShellVariants register=deep: bg-none →
    - sectionShellVariants register=grafito: bg-surface-0/50 → --color-surface-0
    - sectionShellVariants register=grafito: bg-none →
    - sectionShellVariants register=grafito: [@media(prefers-reduced-transparency:reduce)]:bg-surface-0 → --color-surface-0
    - sectionShellVariants wrap=false: [&>*]:w-auto →
    - sectionShellWrapVariants base: box-border →
    - sectionShellWrapVariants base: w-full →
    - sectionShellWrapVariants base: max-w-[var(--content-max)] → --content-max
    - sectionShellWrapVariants base: mx-auto →
    - sectionShellWrapVariants base: px-[var(--gutter)] → --gutter
    - Layout source: `cn(sectionShellVariants({ height: sizing, register, wrap }), className)` · packages/ui/src/templates/section-shell/useSectionShell.ts
    - Layout packages/ui/src/templates/section-shell/useSectionShell.ts: sectionShellVariants({ height: sizing, register, wrap }) → unresolved
    - Layout packages/ui/src/templates/section-shell/useSectionShell.ts: className → unresolved
    - Layout source: `cn(sectionShellWrapVariants())` · packages/ui/src/templates/section-shell/useSectionShell.ts
    - Layout packages/ui/src/templates/section-shell/useSectionShell.ts: sectionShellWrapVariants() → unresolved
    - Layout source: `{s.wrap ? <div className={s.wrapClass}>{s.children}</div> : s.children}` · packages/ui/src/templates/section-shell/SectionShell.tsx
    - Layout source: `className={s.wrapClass}` · packages/ui/src/templates/section-shell/SectionShell.tsx
    - Layout packages/ui/src/templates/section-shell/SectionShell.tsx: s.wrapClass → unresolved
    - Layout source: `{s.children}` · packages/ui/src/templates/section-shell/SectionShell.tsx
  - children: ReactNode; Host-supplied content in reading order. (components[] · packages/ui/src/templates/section-shell/types.ts)
  - height: enum (content, viewport); Select the viewport minimum with its nav reserve, or fit the content with ordinary section padding. Unrecognized runtime values use the viewport layout. (components[] · packages/ui/src/templates/section-shell/types.ts)
  - register: enum (deep, flood, grafito, light, pro, show); Coordinated visual register for this section. `light` and `flood` also scope the color roles of everything inside, through `data-sf-tone`. (components[] · packages/ui/src/templates/section-shell/types.ts)
  - wrap: boolean; Supply a centered content wrapper with page gutters; disable for self-wrapped content. (components[] · packages/ui/src/templates/section-shell/types.ts)
### Closing
catalog[] · docs/catalog.json · @stack-and-flow/ui · organism · —
- Closing (components[] · packages/ui/src/organisms/closing/types.ts): A passive concluding scene inside a consumer-named section.
  - Catalog composition / slots: Heading, Text; consumer Button, Link and SectionShell (catalog[] · docs/catalog.json)
  - Composes: Heading (packages/ui/src/organisms/closing/Closing.tsx), Text (packages/ui/src/organisms/closing/Closing.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - closingActionsVariants base: gap-3 → --spacing-3
    - closingGridVariants base: gap-10 → --spacing-10
    - closingGridVariants media=true: [@media(width<=860px)]:gap-2 → --spacing-2
    - closingLedeVariants base: font-sans → --font-sans
    - closingLedeVariants base: text-body-large → --text-body-large
    - closingVariants base: font-sans → --font-sans
  - accent: string; Optional trailing highlighted heading text. (components[] · packages/ui/src/organisms/closing/types.ts)
  - children: ReactNode; One to three independent, named CTA controls, wrapped in the order supplied. Consumers own targets and accessibility. (components[] · packages/ui/src/organisms/closing/types.ts)
  - eyebrow: string; Optional context above the heading. (components[] · packages/ui/src/organisms/closing/types.ts)
  - id: string; Native heading ID, supplied uniquely by the host for its section label. (components[] · packages/ui/src/organisms/closing/types.ts)
  - lede: string; Optional introductory paragraph. (components[] · packages/ui/src/organisms/closing/types.ts)
  - level: enum (1, 2, 3, 4, 5, 6); Heading rank chosen by the host. (components[] · packages/ui/src/organisms/closing/types.ts)
  - media: ReactNode; Optional decorative, non-focusable media; never interactive or the sole source of meaning. (components[] · packages/ui/src/organisms/closing/types.ts)
  - title: string; Main heading text. Supply trailing whitespace when the accent needs a separator. (components[] · packages/ui/src/organisms/closing/types.ts)
  - titleVariant: enum (hero, show); Display recipe of the scene's own heading: `hero` (default) or the smaller `show` step, so a long title can fit its column. Independent of `level`; the accent glows only with `hero`. (components[] · packages/ui/src/organisms/closing/types.ts)
### Footer
catalog[] · docs/catalog.json · @stack-and-flow/ui · organism · — (native footer and navigation)
- Footer (components[] · packages/ui/src/organisms/footer/types.ts): Passive site footer; the host owns its placement and, unless the Grafito register is selected, its background.
  - Catalog composition / slots: Link; consumer Logo and SocialLinks (catalog[] · docs/catalog.json)
  - Composes: Link (packages/ui/src/organisms/footer/Footer.tsx)
  - FooterBrand: Consumer-owned brand and optional tagline. Children: Brand identity and optional tagline. Named brand element and optional descriptive copy, without nested anchors. The consumer owns link contrast and target size (44px recommended); Footer sizes its own navigation links to 44px. (components[].parts · packages/ui/src/organisms/footer/Footer.tsx)
  - FooterLegal: Consumer legal and credit row. Children: Consumer legal and credit content in reading order. Legal text and optional links supplied by the host. The consumer owns link contrast and target size (44px recommended); Footer sizes its own navigation links to 44px. (components[].parts · packages/ui/src/organisms/footer/Footer.tsx)
  - FooterMotto: Non-interactive motto stage. Children: Motto stage containing one non-interactive consumer Text element. One non-interactive Text element, including any consumer-owned accent. (components[].parts · packages/ui/src/organisms/footer/Footer.tsx)
  - FooterNavigation: Named section navigation with the Footer-local link target exception. Children: Section navigation with a visible heading and ordered destinations. (components[].parts · packages/ui/src/organisms/footer/Footer.tsx)
  - FooterSocial: Social heading and separately named list supplied by the consumer. Children: Consumer social heading and named SocialLinks list. Consumer heading and configured SocialLinks; use a list label and caption={null}. The consumer owns link contrast and target size (44px recommended); Footer sizes its own navigation links to 44px. (components[].parts · packages/ui/src/organisms/footer/Footer.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - footerGridVariants base: gap-x-10 → --spacing-10
    - footerGridVariants base: gap-y-8 → --spacing-8
    - footerGridVariants base: pt-10 → --spacing-10
    - footerVariants base: p-0 → --spacing-0
    - footerVariants base: pb-8 → --spacing-8
    - footerVariants base: font-sans → --font-sans
    - footerWrapVariants base: px-[var(--gutter)] → --gutter
  - children: ReactNode; Optional named parts, each at most once in the documented order. (components[] · packages/ui/src/organisms/footer/types.ts)
  - register: enum (grafito, none); Material register of the footer root. none paints no background and the host owns it; grafito paints the Grafito reading wash and keeps the footer in normal flow at its natural height. (components[] · packages/ui/src/organisms/footer/types.ts)
  - wrap: boolean; Supply a centered content wrapper with the page gutters and content max-width around the motto, grid and legal parts; the root hairlines and bottom padding stay full width. Leave off when the host already constrains the footer. (components[] · packages/ui/src/organisms/footer/types.ts)
### Hero
catalog[] · docs/catalog.json · @stack-and-flow/ui · organism · —
- Hero (components[] · packages/ui/src/organisms/hero/types.ts): Introductory scene; the host supplies section semantics and decorative media.
  - Catalog composition / slots: Heading, Text, Button, SocialLinks; host SectionShell; consumer media (catalog[] · docs/catalog.json)
  - Composes: Heading (packages/ui/src/organisms/hero/Hero.tsx), Text (packages/ui/src/organisms/hero/Hero.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - heroActionsVariants base: gap-3 → --spacing-3
    - heroLedeVariants base: font-sans → --font-sans
    - heroLedeVariants base: text-body-large → --text-body-large
    - heroVariants base: px-0 → --spacing-0
    - heroVariants base: gap-8 → --spacing-8
    - heroVariants base: font-sans → --font-sans
    - heroVariants media=true: [@media(width<=860px)]:gap-4 → --spacing-4
  - accent: string; Optional trailing heading accent. (components[] · packages/ui/src/organisms/hero/types.ts)
  - children: ReactNode; Zero to two independent named actions; at most one primary. (components[] · packages/ui/src/organisms/hero/types.ts)
  - eyebrow: string; Optional context above the heading. (components[] · packages/ui/src/organisms/hero/types.ts)
  - id: string; Unique heading ID for the host section's aria-labelledby. (components[] · packages/ui/src/organisms/hero/types.ts)
  - lede: string; Optional introductory paragraph. (components[] · packages/ui/src/organisms/hero/types.ts)
  - level: enum (1, 2, 3, 4, 5, 6); Heading rank selected by the host. (components[] · packages/ui/src/organisms/hero/types.ts)
  - media: ReactNode; Decorative nonfocusable media, never the sole source of meaning. (components[] · packages/ui/src/organisms/hero/types.ts)
  - social: ReactNode; Consumer-named social profile links. (components[] · packages/ui/src/organisms/hero/types.ts)
  - title: string; Main heading text. Supply trailing whitespace before an accent when needed. (components[] · packages/ui/src/organisms/hero/types.ts)
  - titleVariant: enum (hero, show); Display recipe of the scene's own heading: `hero` (default) or the smaller `show` step, so a long title can fit its column. Independent of `level`; the accent glows only with `hero`. (components[] · packages/ui/src/organisms/hero/types.ts)
### TopBar
catalog[] · docs/catalog.json · @stack-and-flow/ui · organism · Dialog (opt-in sheet); native navigation links
- TopBar (components[] · packages/ui/src/organisms/top-bar/types.ts): Fixed site navigation; the host owns routing, clearance and supplied controls.
  - Catalog composition / slots: Dialog, DialogContent, DialogTrigger, IconButton, Icon; consumer-supplied parts; Surface recipe (catalog[] · docs/catalog.json)
  - Composes: Dialog (packages/ui/src/organisms/top-bar/TopBar.tsx), DialogContent (packages/ui/src/organisms/top-bar/TopBar.tsx), DialogTrigger (packages/ui/src/organisms/top-bar/TopBar.tsx), Icon (packages/ui/src/organisms/top-bar/TopBar.tsx), IconButton (packages/ui/src/organisms/top-bar/TopBar.tsx)
  - TopBarBrand: Consumer-supplied leading identity; a home link is customary but not required. Children: Consumer-owned part content; End accepts arbitrary nodes, while controls retain their own semantics. Adjacent md IconButtons need consumer-provided spacing of at least gap-5 under default tokens, including between parts: leave one spacing token beyond their combined target outsets. See IconButton size in packages/ui/src/atoms/icon-button/types.ts. Consumer-supplied content. (components[].parts · packages/ui/src/organisms/top-bar/TopBar.tsx)
  - TopBarEnd: Consumer-supplied trailing content, visible in both layouts by default or moved into the compact sheet. Children: Consumer-owned part content; End accepts arbitrary nodes, while controls retain their own semantics. Adjacent md IconButtons need consumer-provided spacing of at least gap-5 under default tokens, including between parts: leave one spacing token beyond their combined target outsets. See IconButton size in packages/ui/src/atoms/icon-button/types.ts. Consumer-supplied content. (components[].parts · packages/ui/src/organisms/top-bar/TopBar.tsx)
  - TopBarMobileTrigger: Consumer-supplied mobile dialog trigger. Children: Consumer-owned part content; End accepts arbitrary nodes, while controls retain their own semantics. Adjacent md IconButtons need consumer-provided spacing of at least gap-5 under default tokens, including between parts: leave one spacing token beyond their combined target outsets. See IconButton size in packages/ui/src/atoms/icon-button/types.ts. Consumer-supplied content. (components[].parts · packages/ui/src/organisms/top-bar/TopBar.tsx)
  - TopBarSearchCompact: Compact search launcher. Children: Consumer-owned part content; End accepts arbitrary nodes, while controls retain their own semantics. Adjacent md IconButtons need consumer-provided spacing of at least gap-5 under default tokens, including between parts: leave one spacing token beyond their combined target outsets. See IconButton size in packages/ui/src/atoms/icon-button/types.ts. Consumer-supplied content. (components[].parts · packages/ui/src/organisms/top-bar/TopBar.tsx)
  - TopBarSearchFull: Full-width search launcher. Children: Consumer-owned part content; End accepts arbitrary nodes, while controls retain their own semantics. Adjacent md IconButtons need consumer-provided spacing of at least gap-5 under default tokens, including between parts: leave one spacing token beyond their combined target outsets. See IconButton size in packages/ui/src/atoms/icon-button/types.ts. Consumer-supplied content. (components[].parts · packages/ui/src/organisms/top-bar/TopBar.tsx)
  - TopBarUserMenu: Consumer-supplied account control. Children: Consumer-owned part content; End accepts arbitrary nodes, while controls retain their own semantics. Adjacent md IconButtons need consumer-provided spacing of at least gap-5 under default tokens, including between parts: leave one spacing token beyond their combined target outsets. See IconButton size in packages/ui/src/atoms/icon-button/types.ts. Consumer-supplied content. (components[].parts · packages/ui/src/organisms/top-bar/TopBar.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - topBarLinkVariants base: font-sans → --font-sans
    - topBarLinkVariants base: text-body-large → --text-body-large
    - topBarLinkVariants base: aria-[current=page]:font-[var(--text-label-default--font-weight)] → --text-label-default--font-weight
    - topBarListVariants base: gap-8 → --spacing-8
    - topBarListVariants base: p-0 → --spacing-0
    - topBarRowVariants base: gap-4 → --spacing-4
    - topBarRowVariants base: px-[var(--gutter)] → --gutter
    - topBarSheetLinkVariants base: px-3 → --spacing-3
    - topBarSheetLinkVariants base: py-2 → --spacing-2
    - topBarSheetLinkVariants base: font-sans → --font-sans
    - topBarSheetLinkVariants base: text-body-large → --text-body-large
    - topBarSheetListVariants base: gap-2 → --spacing-2
    - topBarSheetListVariants base: p-0 → --spacing-0
    - topBarVariants base: data-[state=transparent]:shadow-none → unresolved
    - topBarVariants base: data-[state=glass]:shadow-[var(--shadow-edge-strong),var(--shadow-elev-3)] → --shadow-edge-strong, --shadow-elev-3
    - topBarVariants initialBackground=transparent: shadow-none → unresolved
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/top-bar/useTopBar.ts; see Surface anatomy
  - children: ReactNode; Direct TopBar parts, optionally wrapped in fragments; one brand is required. (components[] · packages/ui/src/organisms/top-bar/types.ts)
  - contentWidth: enum (content, full); Width of the inner row; the background remains full width in both modes. (components[] · packages/ui/src/organisms/top-bar/types.ts)
  - data-state: enum (glass, transparent); Host-selected presentation; when absent, scroll selects glass over the initial background. (components[] · packages/ui/src/organisms/top-bar/types.ts)
  - initialBackground: enum (solid, transparent); Unscrolled backing; glass or an explicit data-state takes precedence. (components[] · packages/ui/src/organisms/top-bar/types.ts)
  - items: TopBarItem[]; Ordered destinations, including an empty list when appropriate. (components[] · packages/ui/src/organisms/top-bar/types.ts)
  - label: string; Non-empty localized page navigation landmark name. (components[] · packages/ui/src/organisms/top-bar/types.ts)
  - mobileNavigation: TopBarMobileNavigation; Opt-in compact navigation at container widths of 900px or less. Requires non-empty items and all three localized names. A supplied TopBarMobileTrigger takes precedence. (components[] · packages/ui/src/organisms/top-bar/types.ts)
  - onNavigate: ((item: TopBarItem, event: MouseEvent<HTMLAnchorElement, MouseEvent>) => void); Notifies a native link click; the host may prevent default. (components[] · packages/ui/src/organisms/top-bar/types.ts)
### AlertDialog
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · AlertDialog
- AlertDialog (components[] · packages/ui/src/molecules/alert-dialog/types.ts): Decision-required modal root.
  - AlertDialogAction: Decision action. (components[].parts · packages/ui/src/molecules/alert-dialog/AlertDialog.tsx)
  - AlertDialogCancel: Least-destructive decision; receives initial focus. (components[].parts · packages/ui/src/molecules/alert-dialog/AlertDialog.tsx)
  - AlertDialogContent: Labelled modal with required consequence and actions. A connected, positioned, non-scrolling host bounds container-scoped paint, not document-wide Radix modality. Render after the host is ready and close before removing or replacing it. Viewport scope beneath a host can still be constrained by clipping or containing blocks. (components[].parts · packages/ui/src/molecules/alert-dialog/AlertDialog.tsx)
  - AlertDialogTrigger: Optional disclosure control. (components[].parts · packages/ui/src/molecules/alert-dialog/AlertDialog.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - children: ReactNode; Trigger and Content. (components[] · packages/ui/src/molecules/alert-dialog/types.ts)
  - defaultOpen: boolean; Initial uncontrolled visibility. (components[] · packages/ui/src/molecules/alert-dialog/types.ts)
  - onOpenChange: ((open: boolean) => void); Requested visibility changes. (components[] · packages/ui/src/molecules/alert-dialog/types.ts)
  - open: boolean; Controlled visibility. (components[] · packages/ui/src/molecules/alert-dialog/types.ts)
  - pending: boolean; Locks this alert's owned dismissal controls and marks its content busy while an action is in flight. Consumers synchronously prevent the initiating action's close and provide progress and error messages; aria-busy does not guarantee an announcement. An outside-host pointer press can move focus to body without closing; Tab re-enters through Radix's active trap. Controlled close and unmount remain possible. (components[] · packages/ui/src/molecules/alert-dialog/types.ts)
### ArticleFeature
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- ArticleFeature (components[] · packages/ui/src/molecules/article-feature/types.ts): Whole-card featured-article link: one anchor (native or the consumer's through asChild) around the reserved cover, the context row, the generated heading and the paint-only action label.
  - ArticleFeatureCover: Reserved 16:8 cover region: the recessed plate with the aria-hidden word and optional mark, or the supplied `PhotoFrame ratio="auto"` filling the reservation. The overlay badge is independent. Children: Cover region props: one generative plate or exactly one `PhotoFrame ratio="auto"`. Exactly one PhotoFrame composed with ratio="auto": the cover region reserves the 16:8 proportion and the auto media fills the reserved height. A child with its own ratio breaks the reservation; that composition error is documented and warned about in development, not rejected by the type. (components[].parts · packages/ui/src/molecules/article-feature/ArticleFeature.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - articleFeatureActionVariants base: gap-1.5 → --spacing
    - articleFeatureActionVariants base: text-label-default → --text-label-default
    - articleFeatureDescriptionVariants base: text-body-default → --text-body-default
    - articleFeatureMetaVariants base: gap-2 → --spacing-2
    - articleFeatureMetaVariants base: font-display → --font-display
    - articleFeatureMetaVariants base: text-meta → --text-meta
    - articleFeatureTitleVariants base: text-heading-small → --text-heading-small
    - articleFeatureVariants base: gap-4 → --spacing-4
    - articleFeatureVariants base: focus-visible:shadow-focus → --shadow-focus
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/article-feature/useArticleFeature.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'none' }) · packages/ui/src/molecules/article-feature/useArticleFeature.ts; see Surface anatomy
  - actionLabel: string; Visible text of the card's action affordance. Paint and text only: it never becomes a nested link. Whitespace-only renders nothing. (components[] · packages/ui/src/molecules/article-feature/types.ts)
  - asChild: boolean; Merge the card onto one consumer anchor through Radix Slot; the child keeps anchor semantics. Render the native anchor that wraps the whole card. (components[] · packages/ui/src/molecules/article-feature/types.ts)
  - children: ReactNode; At most one ArticleFeatureCover, rendered before the context row. (components[] · packages/ui/src/molecules/article-feature/types.ts)
  - className: string; Outer layout only (grid placement, margin, width); appearance stays with the recipes. (components[] · packages/ui/src/molecules/article-feature/types.ts)
  - description: string; Optional descriptive paragraph; whitespace-only is omitted. Included in the link's name. (components[] · packages/ui/src/molecules/article-feature/types.ts)
  - detail: string; Reading time, date or other short fact of the context row, rendered in the secondary ink. Formatting is the consumer's. Whitespace-only renders nothing. (components[] · packages/ui/src/molecules/article-feature/types.ts)
  - eyebrow: string; Category line of the context row, rendered in the brand raised ink. Whitespace-only renders nothing. (components[] · packages/ui/src/molecules/article-feature/types.ts)
  - href: string; The consumer anchor owns the destination; the slotted branch accepts no href of its own. Destination of the card's single whole-card link. (components[] · packages/ui/src/molecules/article-feature/types.ts)
  - level: enum (2, 3, 4, 5, 6); Native heading rank only; the title typography never follows the rank. (components[] · packages/ui/src/molecules/article-feature/types.ts)
  - title: string; Visible article title and the card link's name. Blank or whitespace-only warns in development and renders nothing, because an unnamed link is never promised. (components[] · packages/ui/src/molecules/article-feature/types.ts)
### Breadcrumb
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · — (native nav, ordered list and links)
- Breadcrumb (components[] · packages/ui/src/molecules/breadcrumb/types.ts): A named trail from the root to the current page: ancestor links, the current page as text, decorative separators.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - breadcrumbCurrentVariants base: font-sans → --font-sans
    - breadcrumbCurrentVariants base: text-label-default → --text-label-default
    - breadcrumbListVariants base: p-0 → --spacing-0
    - breadcrumbListVariants base: gap-x-2 → --spacing-2
    - breadcrumbListVariants base: gap-y-1 → --spacing-1
    - breadcrumbStepVariants base: gap-2 → --spacing-2
  - items: BreadcrumbItem[]; The trail, ordered from the root to the current page: the last supplied entry is the current page, rendered as text that is never a link, and every earlier entry is an ancestor link. Entries with a blank label, and ancestors without a non-empty href, are omitted with a development warning and nobody is promoted to current. A value that is not an array, an empty array or an array without a valid entry renders nothing. (components[] · packages/ui/src/molecules/breadcrumb/types.ts)
  - label: string; Accessible name of the navigation landmark, never rendered visibly. Consumer-owned and localized: the component has no built-in text. A short noun such as "Breadcrumb" is enough because the navigation role is announced by itself, and the name must differ from every other landmark on the page. A blank, whitespace-only or non-string label warns in development and renders nothing, so a landmark is never left unnamed. (components[] · packages/ui/src/molecules/breadcrumb/types.ts)
  - onNavigate: ((item: BreadcrumbItem, event: MouseEvent<HTMLAnchorElement, MouseEvent>) => void); Click notification of an ancestor link, with the original entry object and the React event; never called for the current page. For client routing, call preventDefault only on unmodified primary activations; modified clicks stay native. Absent means native navigation only. (components[] · packages/ui/src/molecules/breadcrumb/types.ts)
### ButtonGroup
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- ButtonGroup (components[] · packages/ui/src/molecules/button-group/types.ts): Groups related actions without taking ownership of their interaction or Material.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - buttonGroupVariants variant=spaced: gap-3 → --spacing-3
    - buttonGroupVariants variant=attached: gap-0.5 → --spacing
    - buttonGroupVariants variant=attached: *:not-first:rounded-s-sm → --radius-sm
    - buttonGroupVariants variant=attached: *:not-last:rounded-e-sm → --radius-sm
  - children: ReactNode; Direct Button and IconButton elements in visual order; two or three recommended. A consumer-owned popup trigger must keep its button as a direct DOM child. (components[] · packages/ui/src/molecules/button-group/types.ts)
  - label: string; Accessible group name, recommended for split actions. Absent or empty means unnamed; aria-labelledby is also supported through native attributes. (components[] · packages/ui/src/molecules/button-group/types.ts)
  - variant: enum (attached, spaced); Spaced wrapping actions or attached non-wrapping items with logical inner corners. (components[] · packages/ui/src/molecules/button-group/types.ts)
### Card
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- Card (components[] · packages/ui/src/molecules/card/types.ts): Shared content family with an optional native whole-card link.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - cardBodyVariants base: p-8 → --spacing-8
    - cardVariants base: font-sans → --font-sans
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/card/useCard.ts; see Surface anatomy
  - actions: ReactNode; Independent controls belong here or in the footer of an article, never inside a whole-card link. Independent actions are not supported inside a whole-card link. (components[] · packages/ui/src/molecules/card/types.ts)
  - active: boolean; When supplied, controls the active card's orbit. Omit for a three-turn viewport run. (components[] · packages/ui/src/molecules/card/types.ts)
  - description: string; Supporting text below the heading. (components[] · packages/ui/src/molecules/card/types.ts)
  - eyebrow: string; Context above the heading. A supplied status badge takes precedence. (components[] · packages/ui/src/molecules/card/types.ts)
  - footer: ReactNode; Supplementary content below the description. For linked cards this must be non-interactive. (components[] · packages/ui/src/molecules/card/types.ts)
  - href: string; Omit for an article, including every card that contains independent actions. Link destination. Every slot must be non-interactive in this branch. (components[] · packages/ui/src/molecules/card/types.ts)
  - level: enum (1, 2, 3, 4, 5, 6); Native heading rank, independent of typography. (components[] · packages/ui/src/molecules/card/types.ts)
  - media: ReactNode; Image or illustration, with its own alternative text when informative. For inline media, images and native SVGs fill and crop by default. Illustration stack and cubes show the full drawing with a margin; the other Illustration kinds fill by default. (components[] · packages/ui/src/molecules/card/types.ts)
  - particles: boolean; Allow decorative particles on motion and activation. (components[] · packages/ui/src/molecules/card/types.ts)
  - statusBadge: ReactNode; Non-interactive status badge above the heading. (components[] · packages/ui/src/molecules/card/types.ts)
  - title: string; Non-blank visible heading. It names the whole-card link. A blank heading renders no card. (components[] · packages/ui/src/molecules/card/types.ts)
  - tone: enum (brand, dark, light); Palette for the card surface and its content. Omit to inherit the surrounding tone. (components[] · packages/ui/src/molecules/card/types.ts)
  - variant: enum (action, active, media, notch, stacked-media); Card family: action, active activity, corner cut, inline media or stacked media. (components[] · packages/ui/src/molecules/card/types.ts)
### Carousel
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · — (native scroll and bounded roving focus)
- Carousel (components[] · packages/ui/src/molecules/carousel/types.ts): Manually navigated read-only slides; no autoplay or selection-widget semantics.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - carouselControlsVariants base: gap-3 → --spacing-3
    - carouselCounterVariants base: font-display → --font-display
    - carouselCounterVariants base: text-meta → --text-meta
    - carouselHeaderVariants base: gap-4 → --spacing-4
    - carouselLabelVariants base: font-display → --font-display
    - carouselLabelVariants base: text-label-eyebrow → --text-label-eyebrow
    - carouselLabelVariants presentation=rail: text-heading-section → --text-heading-section
    - carouselLabelVariants presentation=deck: text-heading-section → --text-heading-section
    - carouselPresentationButtonVariants base: rounded-none → --radius-none
    - carouselPresentationVariants presentation=sweep: gap-0 → --spacing-0
    - carouselSlideVariants base: rounded-lg → --radius-lg
    - carouselSlideVariants trackLayout=default: focus-visible:shadow-[var(--shadow-focus)] → --shadow-focus
    - carouselSlideVariants trackLayout=rail: focus-visible:shadow-[var(--shadow-focus)] → --shadow-focus
    - carouselSlideVariants {"trackLayout":"['default', 'rail']","variant":"current-emphasis"}: rounded-xl → --radius-xl
    - carouselSlideVariants {"trackLayout":"['default', 'rail']","variant":"current-emphasis"}: aria-[current=true]:shadow-[var(--shadow-glow-base)] → --shadow-glow-base
    - carouselSlideVariants {"trackLayout":"['default', 'rail']","variant":"current-emphasis"}: aria-[current=true]:focus-visible:shadow-[var(--shadow-focus),var(--shadow-glow-base)] → --shadow-focus, --shadow-glow-base
    - carouselTrackVariants trackLayout=default: gap-7 → --spacing-7
    - carouselTrackVariants trackLayout=full-width: gap-0 → --spacing-0
    - carouselTrackVariants trackLayout=full-width: p-0 → --spacing-0
    - carouselTrackVariants {"trackLayout":"default","variant":"default"}: p-2 → --spacing-2
    - carouselTrackVariants {"trackLayout":"default","variant":"current-emphasis"}: px-6 → --spacing-6
    - carouselTrackVariants {"trackLayout":"default","variant":"current-emphasis"}: pt-5 → --spacing-5
    - carouselTrackVariants {"trackLayout":"default","variant":"current-emphasis"}: pb-7 → --spacing-7
    - carouselTrackVariants {"trackLayout":"rail","variant":"default"}: py-4 → --spacing-4
    - carouselTrackVariants {"trackLayout":"rail","variant":"current-emphasis"}: pt-6 → --spacing-6
    - carouselTrackVariants {"trackLayout":"rail","variant":"current-emphasis"}: pb-8 → --spacing-8
    - carouselVariants base: gap-4 → --spacing-4
    - carouselVariants base: font-sans → --font-sans
  - actions: false \| ReactElement<unknown, string \| JSXElementConstructor<any>> \| null; One named Link or Button after the controls, available with any layout even when empty. Omit it or pass `null` or `false` for no slot. The consumer owns activation and focus if it disappears or becomes disabled. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - coverflow: boolean; Recede and turn non-current, unfocused posters in a 3D rail. Flat in reduced motion and forced colors. Independent of the current-emphasis frame. Ignored on other layouts. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - defaultValue: string; Initial uncontrolled identity; absence or an unknown identity resolves to the first item. Later changes do not reset the current item. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - fadeEdges: boolean; Fade both horizontal edges of the rail. The fade clears when the viewport contains focus, in forced colors or when reduced transparency is requested. Ignored on other layouts. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - hideScrollbar: boolean; Hide the rail's native scrollbar without disabling scrolling or navigation. Ignored on other layouts. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - items: CarouselItem[]; Ordered slides with non-empty unique values and names. Invalid collections render safely empty. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - label: string; Non-empty visible and accessible collection name, without repeating its role description. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - messages: Partial<CarouselMessages>; Partial localizable dictionary. Each omitted or blank text falls back independently to English. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - onValueChange: ((value: string) => void); One request for a changed identity per user navigation or settled scroll; never for prop updates. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - presentation: enum (deck, rail, sweep); Opt into the velocity-tilted `rail`, diagonal `deck`, or full-width lateral `sweep`. When omitted, the existing track and treatment props apply unchanged. When provided, it owns track layout, scrollbar, edge fade, coverflow and current-slide treatment. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - trackLayout: enum (default, full-width, rail); Track spacing and scrollbar presentation. `rail` centers the current item, can reveal neighbors and keeps the platform scrollbar unless `hideScrollbar` is enabled. `full-width` always hides the scrollbar with native scrolling and inset focus. Only accepted rail navigation from previous/next or Arrow/Home/End keys scrolls smoothly; it stays instant under reduced motion. Initial positioning and resize corrections stay instant. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - value: string; Controlled accepted identity. Missing or unknown identities resolve to the first available item. (components[] · packages/ui/src/molecules/carousel/types.ts)
  - variant: enum (current-emphasis, default); Visual treatment of the slides. `current-emphasis` reserves a border and frames the current slide with a brand border and glow. `full-width` resolves to `default`. (components[] · packages/ui/src/molecules/carousel/types.ts)
### ChipGroup
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · ToggleGroup
- ChipGroup (components[] · packages/ui/src/molecules/chip-group/types.ts): Named single- or multiple-selection filters, not mandatory form radios.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - chipGroupVariants base: gap-2 → --spacing-2
  - defaultValue: string \| string[]; Initial uncontrolled selection; omission starts empty. Later changes do not reset it. Initial uncontrolled selections; omission starts empty. Later changes do not reset them. (components[] · packages/ui/src/molecules/chip-group/types.ts)
  - dir: enum (ltr, rtl); Text direction and logical horizontal arrow direction. (components[] · packages/ui/src/molecules/chip-group/types.ts)
  - disabled: boolean; Disables every item, preserving selection and dimming each item once, never the root. (components[] · packages/ui/src/molecules/chip-group/types.ts)
  - label: string; Required non-empty accessible group name; no visible heading is added. (components[] · packages/ui/src/molecules/chip-group/types.ts)
  - onValueChange: ((value: string) => void) \| ((value: string[]) => void); Next selection after activation, including an empty string when cleared; not prop updates. Next selections in activation order after user interaction only, including an empty array. (components[] · packages/ui/src/molecules/chip-group/types.ts)
  - options: ChipGroupOption[]; Choices in DOM and keyboard order. Empty arrays render an empty named group. Consumers own valid labels, unique values and selection validity; no repair is performed. (components[] · packages/ui/src/molecules/chip-group/types.ts)
  - type: enum (multiple, single); At most one selected filter; selecting it again clears the group. Independent filters; no selection is required. (components[] · packages/ui/src/molecules/chip-group/types.ts)
  - value: string \| string[]; Controlled selection; an empty string clears it. Omission leaves Radix uncontrolled. Controlled selections; an empty array clears them. Omission leaves Radix uncontrolled. (components[] · packages/ui/src/molecules/chip-group/types.ts)
### Collapsible
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · Collapsible
- Collapsible (components[] · packages/ui/src/molecules/collapsible/types.ts): One independent in-flow disclosure, composed on the fixed Material Surface frame.
  - CollapsibleContent: Native presence boundary with an optional retained, closed-hidden subtree. Children: In-flow body; by default its native hidden shell/id remains while children unmount. Retained closed controls still participate in forms. Move focus before externally closing. className supports outer margin/self-alignment only, merged last; no id, hidden, ref, forceMount or asChild API. Opt-in regions need a name. Meaningful flow content; unmounted children remount on reopening and local state may reset. (components[].parts · packages/ui/src/molecules/collapsible/Collapsible.tsx)
  - CollapsibleHeader: Optional row placing independently owned actions outside the Trigger. Children: Optional unpainted row. className supports outer margin, width and parent placement only, merged last; no ref, role, tabIndex, inline appearance or asChild API. One Trigger or a native heading containing one Trigger. (components[].parts · packages/ui/src/molecules/collapsible/Collapsible.tsx)
  - CollapsibleTrigger: Native button; the React 18-compatible bridge connects only this public part's ref. (components[].parts · packages/ui/src/molecules/collapsible/Collapsible.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - children: ReactNode; One named Trigger/Content pair; nested Roots are independent. (components[] · packages/ui/src/molecules/collapsible/types.ts)
  - defaultOpen: boolean; Initial visibility only; unavailable in controlled mode, where open is authoritative. Initial visibility only; later changes do not reset the native state. (components[] · packages/ui/src/molecules/collapsible/types.ts)
  - disabled: boolean; Disable only Trigger activation, retaining visibility and enabled body controls. (components[] · packages/ui/src/molecules/collapsible/types.ts)
  - onOpenChange: ((open: boolean) => void) \| ((open: boolean) => void); Requests the next visibility without echoing mount or incoming prop updates. (components[] · packages/ui/src/molecules/collapsible/types.ts)
  - open: boolean; Owner-supplied visibility; do not switch control mode while mounted. Owner-supplied visibility; omit in uncontrolled mode and do not switch mode while mounted. (components[] · packages/ui/src/molecules/collapsible/types.ts)
### CommandPalette
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · Dialog (native D4 combobox)
- CommandPalette (components[] · packages/ui/src/molecules/command-palette/types.ts): Modal command search; the consumer owns any global shortcut.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - paletteCategory base: font-display → --font-display
    - paletteCategory base: text-label-eyebrow → --text-label-eyebrow
    - paletteField base: gap-2.5 → --spacing
    - paletteField base: px-3 → --spacing-3
    - paletteField base: py-1.5 → --spacing
    - paletteInput base: font-sans → --font-sans
    - paletteInput base: text-body-default → --text-body-default
    - paletteInput base: forced-colors:focus-visible:outline-solid →
    - paletteInput base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - paletteInput base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - paletteInput base: forced-colors:focus-visible:outline-[color:Highlight] →
    - paletteList base: py-1.5 → --spacing
    - paletteMessage base: p-3 → --spacing-3
    - paletteMessage base: text-body-default → --text-body-default
    - paletteOverlay base: px-(--gutter) → --gutter
    - paletteOverlay base: pt-[12vh] → unresolved
    - palettePanel base: p-2 → --spacing-2
    - paletteRow base: gap-3 → --spacing-3
    - paletteRow base: p-3 → --spacing-3
    - paletteRow base: rounded-md → --radius-md
    - paletteRow base: font-sans → --font-sans
    - paletteRow base: text-body-default → --text-body-default
  - busy: boolean; Results are loading. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - children: ReactElement<unknown, string \| JSXElementConstructor<any>>; Optional focusable launcher. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - className: string; Panel width and max-width only; appearance overrides are unsupported. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - defaultOpen: boolean; Initial visibility. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - dismissLabel: string; Close button name. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - filtering: enum (builtin, none); Filtering mode. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - items: CommandPaletteItem[]; Ordered commands. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - label: string; Input and dialog name. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - messages: Partial<CommandPaletteMessages>; Localized messages. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - onOpenChange: ((open: boolean) => void); Requested visibility changes. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - onQueryChange: ((query: string) => void); User query changes. (components[] · packages/ui/src/molecules/command-palette/types.ts)
  - open: boolean; Controlled visibility. (components[] · packages/ui/src/molecules/command-palette/types.ts)
### CommunityCard
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- CommunityCard (components[] · packages/ui/src/molecules/community-card/types.ts): Passive named community card: a Material header band with the role line and the consumer mark, then the generated heading, free copy and the pinned action.
  - CommunityCardAction: Bottom-edge zone for the card's single supplied action; the card itself stays passive. Children: Bottom-edge zone for the card's single supplied action; the card itself stays passive. Exactly one consumer `Button` (optionally `asChild` with an anchor) or `Link`. Two competing actions are outside the contract; the action keeps its own events, focus ring and target. (components[].parts · packages/ui/src/molecules/community-card/CommunityCard.tsx)
  - CommunityCardMark: Decorative consumer mark slot on the trailing edge of the header band's top row. Children: Decorative consumer mark slot on the trailing edge of the header band's top row. Exactly one consumer-supplied, non-interactive mark element: a `CommunityCardMarkImage`, native image or custom wordmark, never an anchor, button or tab stop. Either named — `role="img"` with `aria-label`, or `img` with `alt` — so it joins the card content, or decorative — `img` with `alt=""` or `aria-hidden` — when the mark repeats the visible name, so the card is not announced twice. Non-image marks must fit within 153.6 × 51.2 CSS pixels without distortion; consumers own this constraint and the slot does not clip. Not type-enforced; rendered untouched. (components[].parts · packages/ui/src/molecules/community-card/CommunityCard.tsx)
  - CommunityCardMarkImage: Fits a native image inside `CommunityCardMark` using `object-contain`, the existing token-backed height and width caps, and the space available in the row. Supply a non-blank `src`, an explicit `alt` (empty for decoration), and positive safe integer intrinsic `width` and `height`. Invalid input renders no image. The part adds no paint of its own. Children: The sole, passive image inside CommunityCardMark. No children, native passthrough, ref or style overrides. (components[].parts · packages/ui/src/molecules/community-card/CommunityCard.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - communityCardBandVariants base: rounded-t-xl → --radius-xl
    - communityCardBodyVariants base: gap-4 → --spacing-4
    - communityCardBodyVariants base: p-6 → --spacing-6
    - communityCardBodyVariants base: text-body-default → --text-body-default
    - communityCardBodyVariants base: min-[48rem]:p-8 → --spacing-8
    - communityCardEyebrowVariants base: gap-2.5 → --spacing
    - communityCardEyebrowVariants base: font-display → --font-display
    - communityCardEyebrowVariants base: text-body-default → --text-body-default
    - communityCardEyebrowVariants base: font-(weight:--text-label-eyebrow--font-weight) → --text-label-eyebrow--font-weight
    - communityCardTitleVariants base: font-display → --font-display
    - communityCardTitleVariants base: text-title-section → --text-title-section
    - communityCardTopRowVariants base: gap-3 → --spacing-3
    - communityCardTopRowVariants base: px-6 → --spacing-6
    - communityCardTopRowVariants base: py-4 → --spacing-4
    - communityCardTopRowVariants base: min-[48rem]:px-8 → --spacing-8
    - communityCardTopRowVariants base: min-[48rem]:py-5 → --spacing-5
    - communityCardVariants base: gap-0 → --spacing-0
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
  - children: ReactNode; Free descriptive copy in reading order: paragraphs and phrasing content, never headings or interactive content. Direct CommunityCardMark children are hoisted into the header band's top row; a CommunityCardAction child stays in the body flow where it is placed. (components[] · packages/ui/src/molecules/community-card/types.ts)
  - className: string; Outer layout only (grid placement, margin, width); appearance stays with the recipes. (components[] · packages/ui/src/molecules/community-card/types.ts)
  - eyebrow: string; Optional relationship line above the name. Visually limited to two lines; the full text remains in the DOM. Whitespace-only renders nothing and the top row collapses to the mark when supplied. (components[] · packages/ui/src/molecules/community-card/types.ts)
  - level: enum (2, 3, 4, 5, 6); Native heading rank only; the display typography never follows the rank. (components[] · packages/ui/src/molecules/community-card/types.ts)
  - title: string; Visible community name and the complete article name. Blank or whitespace-only titles warn in development and render nothing, because an unnamed article is never promised. (components[] · packages/ui/src/molecules/community-card/types.ts)
### DetailHeader
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- DetailHeader (components[] · packages/ui/src/molecules/detail-header/types.ts): Opening block of a detail page: the heading block, then its facts, tags and external links.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - detailHeaderLinksVariants base: gap-x-6 → --spacing-6
    - detailHeaderLinksVariants base: gap-y-3 → --spacing-3
    - detailHeaderLinksVariants base: p-0 → --spacing-0
    - detailHeaderMetaEntryVariants base: gap-1 → --spacing-1
    - detailHeaderMetaVariants base: gap-x-8 → --spacing-8
    - detailHeaderMetaVariants base: gap-y-4 → --spacing-4
    - detailHeaderTagsVariants base: gap-1.5 → --spacing
    - detailHeaderTagsVariants base: p-0 → --spacing-0
    - detailHeaderTermVariants base: font-display → --font-display
    - detailHeaderTermVariants base: text-label-eyebrow → --text-label-eyebrow
    - detailHeaderValueVariants base: font-sans → --font-sans
    - detailHeaderValueVariants base: text-body-default → --text-body-default
    - detailHeaderVariants base: gap-6 → --spacing-6
  - eyebrow: SectionHeaderText; Optional context line before the title, typically the kind of content such as post, article or event. A blank or decorative-only value is omitted. (components[] · packages/ui/src/molecules/detail-header/types.ts)
  - lede: SectionHeaderText; Optional introductory paragraph after the title. A blank or decorative-only value is omitted, never a placeholder. (components[] · packages/ui/src/molecules/detail-header/types.ts)
  - level: enum (1, 2, 3, 4, 5, 6); Native heading rank of the page title, never a typography selector: the title keeps its section-scale look at every rank. A runtime value outside 1 to 6 resolves to 1. (components[] · packages/ui/src/molecules/detail-header/types.ts)
  - links: DetailHeaderLink[]; Ordered external destinations, rendered as a named list of links that open in a new tab. Entries with a blank label or an unsafe destination are omitted with a development warning; absent, empty and all-invalid input renders no list. (components[] · packages/ui/src/molecules/detail-header/types.ts)
  - messages: Partial<DetailHeaderMessages>; Localized accessible names of the two lists: tags falls back to Tags and links to Links. A missing key keeps its default, and a blank key warns in development and uses its default. (components[] · packages/ui/src/molecules/detail-header/types.ts)
  - metadata: DetailHeaderMetadataItem[]; Ordered facts about the content, rendered as a description list after the heading block. Entries with a blank label or value are omitted with a development warning; absent, empty and all-invalid input renders no list. (components[] · packages/ui/src/molecules/detail-header/types.ts)
  - newTabText: string; Localized notice appended, after one space, to the accessible name of every link, for example "Repository (opens in a new tab)". Blank input warns in development and uses the default. (components[] · packages/ui/src/molecules/detail-header/types.ts)
  - tags: string[]; Ordered short labels, rendered as a named list of non-interactive pills. Blank entries are omitted with a development warning and duplicates both render; absent, empty and all-invalid input renders no list. (components[] · packages/ui/src/molecules/detail-header/types.ts)
  - title: SectionHeaderText; Required page title, rendered by SectionHeader as the page heading. Plain text or ordered language-tagged runs that keep their own lang and decorative separators. A blank or decorative-only title warns in development and renders nothing: no heading, facts, tags or links. (components[] · packages/ui/src/molecules/detail-header/types.ts)
### Dialog
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · Dialog
- Dialog (components[] · packages/ui/src/molecules/dialog/types.ts): Modal root; Radix owns visibility and focus.
  - DialogClose: Explicit close action. (components[].parts · packages/ui/src/molecules/dialog/Dialog.tsx)
  - DialogContent: Modal panel with an owned title and optional description. A connected, positioned, non-scrolling host bounds container-scoped paint; without one the portal uses body. A custom host does not localize Radix modality, which remains document-wide. Render after the host ref is ready and close before replacing or removing it. Viewport scope under a host is subject to ancestor clipping and fixed-position containing blocks. Sheets may fill that boundary, clamp the title and move actions to the header independently. For a clamped title, supply a visible, keyboard-, pointer- and touch-accessible route to its full text. A sufficiently sized host keeps the header fixed while the body scrolls; otherwise an opted-in clamp or header actions may make the overlay scroll. Supply manageable actions and enough space for the complete targets and focus rings, including between wrapped controls. (components[].parts · packages/ui/src/molecules/dialog/Dialog.tsx)
  - DialogTrigger: Optional native or slotted disclosure button. (components[].parts · packages/ui/src/molecules/dialog/Dialog.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - children: ReactNode; Composed Trigger and Content. (components[] · packages/ui/src/molecules/dialog/types.ts)
  - defaultOpen: boolean; Initial uncontrolled visibility. (components[] · packages/ui/src/molecules/dialog/types.ts)
  - onOpenChange: ((open: boolean) => void); Requested visibility changes. (components[] · packages/ui/src/molecules/dialog/types.ts)
  - open: boolean; Controlled visibility. (components[] · packages/ui/src/molecules/dialog/types.ts)
  - pending: boolean; Locks this dialog's owned dismissal controls and marks its content busy while an action is in flight. Consumers synchronously prevent the initiating close, guard duplicate starts, and provide visible progress, recovery and any needed announcement outside the busy subtree; aria-busy is not an announcement. An outside-host pointer press can move focus to body without closing; Tab re-enters through Radix's active trap. Controlled close and unmount remain possible. (components[] · packages/ui/src/molecules/dialog/types.ts)
### EmptyState
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- EmptyState (components[] · packages/ui/src/molecules/empty-state/types.ts): A passive empty state: a native heading, an optional explanation and pictogram, and one supplied action.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - emptyStateActionsVariants base: gap-2 → --spacing-2
    - emptyStateDescriptionVariants base: font-sans → --font-sans
    - emptyStateDescriptionVariants base: text-body-default → --text-body-default
    - emptyStateTitleVariants base: font-sans → --font-sans
    - emptyStateTitleVariants base: text-heading-small → --text-heading-small
    - emptyStateVariants base: gap-3 → --spacing-3
    - emptyStateVariants base: px-4 → --spacing-4
    - emptyStateVariants base: py-8 → --spacing-8
    - emptyStateVariants base: text-center → unresolved
    - emptyStateVariants base: font-sans → --font-sans
  - actions: boolean \| EmptyStateActions \| null; One recovery action: a single Button (including asChild) or Link, rendered unchanged and never cloned. Undefined, null and booleans omit the actions area. Arrays, fragments, wrappers, groups and a second action are unsupported, and JSX type erasure cannot enforce component identity. Prefer a Button, or a Button asChild around an anchor, where a 44px touch target matters: a bare Link's hit area is only its text line. (components[] · packages/ui/src/molecules/empty-state/types.ts)
  - description: string; Short plain-text explanation after the title, never rich or interactive content. Omitted when absent, empty, whitespace-only or not a string. (components[] · packages/ui/src/molecules/empty-state/types.ts)
  - icon: enum (alert, arrow-down, arrow-left, arrow-right, arrow-up-right, bell, bookmark, bot, calendar, check, chevron-down, circle-alert, circle-check, close, compass, copy, discord, download, external-link, flask, github, grip, hammer, inbox, info, instagram, keyboard, layout-grid, lightbulb, linkedin, log-out, menu, minus, palette, panel-left-close, panel-left-open, pause, pencil, play, plug, plus, radio, refresh-cw, search, send, settings, shuffle, terminal, tiktok, trash, twitch, upload, user, users, x, youtube); Decorative pictogram from the closed system icon set, rendered by the component before the title at the lg preset and hidden from assistive technology. No wrapper renders when absent. It never carries meaning alone: the title does. (components[] · packages/ui/src/molecules/empty-state/types.ts)
  - level: enum (2, 3, 4, 5, 6); Native heading rank only, from 2 to 6 and never h1, which belongs to the page header; the heading typography never follows the rank. Any other value falls back to 3 without a warning. (components[] · packages/ui/src/molecules/empty-state/types.ts)
  - title: string; Visible plain-text heading naming the state, never a native tooltip. Consumer-owned copy and language: there is no built-in text. A blank, whitespace-only or non-string title warns in development and renders nothing, so a state is never left unnamed. (components[] · packages/ui/src/molecules/empty-state/types.ts)
### Field
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · Label + Slot
- Field (components[] · packages/ui/src/molecules/field/types.ts): Label and descriptions for one consumer-owned control, independent of any form library.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - fieldCounterVariants base: text-label-default → --text-label-default
    - fieldFooterRowVariants base: gap-2 → --spacing-2
    - fieldLabelRowVariants base: gap-2 → --spacing-2
    - fieldReadoutVariants base: text-label-default → --text-label-default
    - fieldVariants base: font-sans → --font-sans
    - fieldVariants layout=stacked: gap-1.5 → --spacing
    - fieldVariants layout=choice: gap-x-2 → --spacing-2
    - fieldVariants layout=choice: gap-y-1 → --spacing-1
    - fieldVariants layout=choice-trailing: gap-x-4 → --spacing-4
    - fieldVariants layout=choice-trailing: gap-y-1 → --spacing-1
  - aside: ReactNode; Secondary description content, visible even with an error. Interactive content stays separately focusable after the control; never put the only route to an action here. (components[] · packages/ui/src/molecules/field/types.ts)
  - children: ReactElement<unknown, string \| JSXElementConstructor<any>>; Exactly one compatible control element; no Fragment. Stacked supports Input, Textarea, Select, Slider, Checkbox and Switch. Choice layouts are for Checkbox or Switch. Slot preserves child-first description ids and explicit child aria-invalid precedence. With an error, omit aria-invalid entirely or supply true/'true'; explicit undefined, null, false and other conflicting values are unsupported. Slider also needs its own label. (components[] · packages/ui/src/molecules/field/types.ts)
  - counter: FieldCounter; Consumer-derived length and limit, shown alone on the stacked bottom row; never invents an error. (components[] · packages/ui/src/molecules/field/types.ts)
  - error: string; Consumer validation message; a non-empty string marks the compatible control invalid. No live announcement or validation logic; an empty string is treated as absent. (components[] · packages/ui/src/molecules/field/types.ts)
  - hideLabel: boolean; Keep the required label accessible while removing it from visual layout. (components[] · packages/ui/src/molecules/field/types.ts)
  - hint: string; Help text; replaced by a non-empty error. Omitted when absent or empty. (components[] · packages/ui/src/molecules/field/types.ts)
  - hintTone: enum (description, info, success, warning); Presentation of the hint only; a non-empty error always takes precedence. No tone changes control validity or creates a live region. (components[] · packages/ui/src/molecules/field/types.ts)
  - label: string; Required control name, even when visually hidden. (components[] · packages/ui/src/molecules/field/types.ts)
  - layout: enum (choice, choice-trailing, stacked); Label above the control, or beside a Checkbox/Switch. Choice omits readout and counter. Choice-trailing places the label and message before the control. (components[] · packages/ui/src/molecules/field/types.ts)
  - readout: string; Visible current value in a linked output; omitted in either choice layout or when absent. (components[] · packages/ui/src/molecules/field/types.ts)
### LanguageSwitcher
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · None (native anchors; Cluster uses Slot)
- LanguageSwitcher (components[] · packages/ui/src/molecules/language-switcher/types.ts): A named pair of localized native destinations; the host owns the active locale and the URLs.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - languageSwitcherLabelVariants base: gap-1 → --spacing-1
    - languageSwitcherListVariants base: p-1 → --spacing-1
  - hideLabel: boolean; Visually hides both locale names without changing the links' accessible names, and omits the current check. Supply decorative artwork for both destinations in this mode. (components[] · packages/ui/src/molecules/language-switcher/types.ts)
  - items: readonly [LanguageSwitcherItem, LanguageSwitcherItem]; Ordered pair of distinct destinations. Invalid or ambiguous destination data renders no group. (components[] · packages/ui/src/molecules/language-switcher/types.ts)
  - label: string; Localized, nonblank accessible name of the group. (components[] · packages/ui/src/molecules/language-switcher/types.ts)
### ListItem
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · Slot
- ListItem (components[] · packages/ui/src/molecules/list-item/types.ts): Generic content item; the host supplies visible status text and independent actions.
  - ListItemActions: Independent trailing controls; no item-wide activation or primary navigation region. At default tokens, adjacent sm/md IconButtons need gap-6 and sm/sm need gap-7 from the consumer. Children: Compound div attributes. className supports local alignment, placement and width constraints, not appearance, hidden content or reordering. No ref, own role or tab stop is exposed. (components[].parts · packages/ui/src/molecules/list-item/ListItem.tsx)
  - ListItemBody: Leading content, optional host handle and passive media grouping. Children: Compound div attributes. className supports local alignment, placement and width constraints, not appearance, hidden content or reordering. No ref, own role or tab stop is exposed. (components[].parts · packages/ui/src/molecules/list-item/ListItem.tsx)
  - ListItemContent: Flexible readable content; never automatically clamped or hidden. Children: Compound div attributes. className supports local alignment, placement and width constraints, not appearance, hidden content or reordering. No ref, own role or tab stop is exposed. (components[].parts · packages/ui/src/molecules/list-item/ListItem.tsx)
  - ListItemFooter: Wrapping metadata/action band for card and compact compositions. Children: Compound div attributes. className supports local alignment, placement and width constraints, not appearance, hidden content or reordering. No ref, own role or tab stop is exposed. (components[].parts · packages/ui/src/molecules/list-item/ListItem.tsx)
  - ListItemLeading: Optional editorial leading zone: a dated time stamp, index or short label; no controls. Children: Compound div attributes. className supports local alignment, placement and width constraints, not appearance, hidden content or reordering. No ref, own role or tab stop is exposed. (components[].parts · packages/ui/src/molecules/list-item/ListItem.tsx)
  - ListItemMedia: Passive square thumbnail well; consumers own image alt and poster content. Children: Compound div attributes. className supports local alignment, placement and width constraints, not appearance, hidden content or reordering. No ref, own role or tab stop is exposed. (components[].parts · packages/ui/src/molecules/list-item/ListItem.tsx)
  - ListItemMeta: Non-interactive context and visible status text. Children: Compound div attributes. className supports local alignment, placement and width constraints, not appearance, hidden content or reordering. No ref, own role or tab stop is exposed. (components[].parts · packages/ui/src/molecules/list-item/ListItem.tsx)
  - ListItemTitle: Editorial row title; level picks the native heading rank h2–h6 independently of typography. Children: Editorial title zone: renders a real h2–h6 chosen by level, forwards native heading attributes for that element and merges className last for local placement. No ref, own role or tab stop. One heading text node; the consumer supplies a rank that fits the surrounding outline. (components[].parts · packages/ui/src/molecules/list-item/ListItem.tsx)
  - ListItemTrailing: Optional editorial trailing zone: a decorative icon or readable text such as a duration. Children: Compound div attributes. className supports local alignment, placement and width constraints, not appearance, hidden content or reordering. No ref, own role or tab stop is exposed. (components[].parts · packages/ui/src/molecules/list-item/ListItem.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - listItemVariants base: gap-3 → --spacing-3
    - listItemVariants base: p-4 → --spacing-4
    - listItemVariants base: rounded-lg → --radius-lg
    - listItemVariants base: font-sans → --font-sans
    - listItemVariants base: data-[variant=compact]:p-3 → --spacing-3
    - listItemVariants base: data-[variant=compact]:gap-2 → --spacing-2
    - listItemVariants base: data-[variant=compact]:rounded-md → --radius-md
    - listItemVariants base: data-[variant=row]:p-3 → --spacing-3
    - listItemVariants base: data-[variant=row]:rounded-md → --radius-md
    - listItemVariants base: data-[variant=editorial-divided]:data-[state=default]:shadow-none → unresolved
    - listItemVariants base: data-[variant=editorial-divided]:data-[state=default]:rounded-none → --radius-none
    - listItemVariants base: data-[state=default]:data-[variant=editorial-divided]:[&:is(a)]:hover:ps-[calc(var(--space-4)+var(--space-2))] → --space-4, --space-2
    - listItemVariants base: data-[state=default]:data-[variant=editorial-divided]:[&:is(a)]:hover:pe-[calc(var(--space-4)-var(--space-2))] → --space-4, --space-2
    - listItemVariants base: data-[variant=editorial]:[&:is(a)]:focus-visible:shadow-focus → --shadow-focus
    - listItemVariants base: data-[variant=editorial-divided]:[&:is(a)]:focus-visible:shadow-focus → --shadow-focus
    - listItemVariants base: data-[state=new]:shadow-none → unresolved
    - listItemVariants base: data-[state=done]:shadow-none → unresolved
    - listItemVariants base: data-[state=off]:shadow-none → unresolved
    - listItemVariants base: data-[state=empty]:shadow-none → unresolved
    - listItemVariants base: data-[state=empty]:text-label-default → --text-label-default
    - listItemVariants base: data-[state=empty]:focus-visible:shadow-focus → --shadow-focus
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
  - asChild: boolean; Merge onto one child through Radix Slot. Populated children remain non-focusable containers; editorial values additionally accept one anchor child for a whole-row link. Merge onto one child through Radix Slot. Editorial values accept one anchor child so the whole row is a single link; keep ListItemActions out of that anchor. Merge onto one native button or anchor; its child owns type, disabled, href and activation. (components[] · packages/ui/src/molecules/list-item/types.ts)
  - children: ReactNode \| ReactElement<unknown, string \| JSXElementConstructor<any>>; Populated item composition; use compound parts for readable content and independent controls. One non-focusable li, article or div containing the entire populated composition. One native action with phrasing content only; no compound div parts or nested controls. (components[] · packages/ui/src/molecules/list-item/types.ts)
  - size: enum (md, sm); Editorial row density only; card, compact, row and empty ignore it. Inert for the empty presentation, which normalizes to card. (components[] · packages/ui/src/molecules/list-item/types.ts)
  - status: enum (default, done, dragging, empty, failed, new, off); Host-selected condition, never selection or disabled semantics. Empty presentation requires a single native action and visible creation text. (components[] · packages/ui/src/molecules/list-item/types.ts)
  - variant: enum (card, compact, editorial, editorial-divided, row); Arrangement and density; content preserves DOM order and wraps. Empty actions support card only; invalid runtime combinations normalize to card. (components[] · packages/ui/src/molecules/list-item/types.ts)
### Menu
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · DropdownMenu
- Menu (components[] · packages/ui/src/molecules/menu/types.ts): Data-driven dropdown action menu with Radix-owned state, keyboard, focus, ARIA and portals.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - menuHeaderVariants base: gap-3 → --spacing-3
    - menuHeaderVariants base: p-2.5 → --spacing
    - menuHeaderVariants base: pb-3 → --spacing-3
    - menuItemVariants base: gap-3 → --spacing-3
    - menuItemVariants base: px-3 → --spacing-3
    - menuItemVariants base: py-2.25 → --spacing
    - menuItemVariants base: rounded-md → --radius-md
    - menuItemVariants base: text-label-default → --text-label-default
    - menuItemVariants base: forced-colors:focus-visible:outline-solid →
    - menuItemVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - menuItemVariants base: forced-colors:focus-visible:-outline-offset-(--focus-width) → --focus-width
    - menuItemVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - menuLabelVariants base: px-3 → --spacing-3
    - menuLabelVariants base: pt-2 → --spacing-2
    - menuLabelVariants base: pb-1 → --spacing-1
    - menuLabelVariants base: font-display → --font-display
    - menuLabelVariants base: text-meta → --text-meta
    - menuShortcutVariants base: pl-3 → --spacing-3
    - menuVariants base: p-2 → --spacing-2
    - menuVariants base: font-sans → --font-sans
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/menu/types.ts; see Surface anatomy
    - surfaceVariants({ tone: 'overlay', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/menu/useMenu.ts; see Surface anatomy
  - align: enum (center, end, start); Alignment along the preferred side. (components[] · packages/ui/src/molecules/menu/types.ts)
  - children: ReactElement<unknown, string \| JSXElementConstructor<any>>; One named focusable element that spreads props and forwards its ref. (components[] · packages/ui/src/molecules/menu/types.ts)
  - className: string; Layout-safe Content additions, such as a larger min-width; appearance overrides are unsupported. (components[] · packages/ui/src/molecules/menu/types.ts)
  - defaultOpen: boolean; Initial uncontrolled visibility; subsequent updates do not control it. (components[] · packages/ui/src/molecules/menu/types.ts)
  - header: ReactNode; Non-interactive context before the entries; absent means no header. (components[] · packages/ui/src/molecules/menu/types.ts)
  - items: MenuEntry[]; Ordered entries with unique ids and non-empty labels where applicable. (components[] · packages/ui/src/molecules/menu/types.ts)
  - onNavigate: ((item: MenuLinkItem, event: MouseEvent<HTMLAnchorElement, MouseEvent>) => void); Link activation before native navigation; preventDefault supports client-side routing. (components[] · packages/ui/src/molecules/menu/types.ts)
  - onOpenChange: ((open: boolean) => void); Visibility request caused by user interaction, not mounting or incoming props. (components[] · packages/ui/src/molecules/menu/types.ts)
  - open: boolean; Controlled visibility; omission leaves Radix in control. (components[] · packages/ui/src/molecules/menu/types.ts)
  - side: enum (bottom, left, right, top); Preferred side, adjusted by Radix collision handling. (components[] · packages/ui/src/molecules/menu/types.ts)
### NavList
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · Collapsible
- NavList (components[] · packages/ui/src/molecules/nav-list/types.ts): In-flow native links and actions, with an icon-only presentation inside a collapsed Sidebar.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - navListActionVariants base: text-start → unresolved
    - navListActionVariants base: font-[family-name:inherit] → unresolved
    - navListCaptionVariants base: gap-2 → --spacing-2
    - navListCaptionVariants base: px-[calc(var(--space-1)*2.5)] → --space-1
    - navListCaptionVariants base: font-display → --font-display
    - navListCaptionVariants base: text-nav-group → --text-nav-group
    - navListCaptionVariants base: font-[var(--text-label-eyebrow--font-weight)] → --text-label-eyebrow--font-weight
    - navListCompactDotVariants base: rounded-none → --radius-none
    - navListCompactRowVariants base: gap-0 → --spacing-0
    - navListCountVariants base: font-mono → --font-mono
    - navListCountVariants base: text-nav-count → --text-nav-count
    - navListCountVariants base: font-[var(--text-label-default--font-weight)] → --text-label-default--font-weight
    - navListDividerVariants kind=group: py-[calc((var(--text-nav-group)*var(--text-nav-group--line-height)_-_var(--border-width))_/_2)] → --text-nav-group, --text-nav-group--line-height, --border-width
    - navListDividerVariants kind=collapsible-group: py-[calc((var(--text-nav-group)*var(--text-nav-group--line-height)_+_var(--space-1)*3.125_-_var(--border-width))_/_2)] → --text-nav-group, --text-nav-group--line-height, --space-1, --border-width
    - navListLinkVariants base: rounded-md → --radius-md
    - navListLinkVariants base: gap-[calc(var(--space-1)*3.125)] → --space-1
    - navListLinkVariants base: px-[calc(var(--space-1)*2.5)] → --space-1
    - navListLinkVariants base: py-[calc(var(--space-1)*2.1875)] → --space-1
    - navListLinkVariants base: font-sans → --font-sans
    - navListLinkVariants base: text-nav-row → --text-nav-row
    - navListLinkVariants base: font-[var(--text-body-muted--font-weight)] → --text-body-muted--font-weight
    - navListListVariants base: p-0 → --spacing-0
    - navListListVariants base: gap-1 → --spacing-1
    - navListMarkerVariants base: rounded-md → --radius-md
    - navListMetadataVariants base: gap-2 → --spacing-2
    - navListTriggerVariants base: gap-2 → --spacing-2
    - navListTriggerVariants base: px-[calc(var(--space-1)*2.5)] → --space-1
    - navListTriggerVariants base: py-[calc(var(--space-1)*1.5625)] → --space-1
    - navListTriggerVariants base: rounded-md → --radius-md
    - navListTriggerVariants base: text-left → unresolved
    - navListTriggerVariants base: font-display → --font-display
    - navListTriggerVariants base: text-nav-group → --text-nav-group
    - navListTriggerVariants base: font-[var(--text-label-eyebrow--font-weight)] → --text-label-eyebrow--font-weight
    - navListTriggerVariants base: focus-visible:shadow-focus → --shadow-focus
    - navListVariants base: font-sans → --font-sans
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'md' }) · packages/ui/src/molecules/nav-list/useNavList.ts; see Surface anatomy
  - items: NavListEntry[]; Ordered destination links, in-view action buttons and one-level groups that can contain both. Empty data renders an empty list. Mark at most one entry current: page for links, true for actions. Link entries accept independent optional native lang and hrefLang with no defaults. A collapsed Sidebar supplies compact presentation: icon rows with a tooltip and readable metadata, and named groups separated by decorative rules. (components[] · packages/ui/src/molecules/nav-list/types.ts)
  - label: string; Required non-empty accessible name of the navigation landmark. (components[] · packages/ui/src/molecules/nav-list/types.ts)
  - onNavigate: ((item: NavListLink, event: MouseEvent<HTMLAnchorElement, MouseEvent>) => void); Native click notification with the original entry and React event. For client routing, preventDefault only on unmodified primary activations; modifiers and auxclick remain native. (components[] · packages/ui/src/molecules/nav-list/types.ts)
### Notice
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- Notice (components[] · packages/ui/src/molecules/notice/types.ts): Persistent view-level message whose root is its sole live-region owner.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - noticeActionsVariants base: gap-2 → --spacing-2
    - noticeAppearanceVariants base: gap-3 → --spacing-3
    - noticeAppearanceVariants base: px-4 → --spacing-4
    - noticeAppearanceVariants base: py-3 → --spacing-3
    - noticeAppearanceVariants base: font-sans → --font-sans
    - noticeAppearanceVariants size=md: text-body-default → --text-body-default
    - noticeAppearanceVariants size=sm: gap-2 → --spacing-2
    - noticeAppearanceVariants size=sm: px-3 → --spacing-3
    - noticeAppearanceVariants size=sm: py-2 → --spacing-2
    - noticeAppearanceVariants size=sm: rounded-md → --radius-md
    - noticeAppearanceVariants size=sm: text-label-default → --text-label-default
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/notice/types.ts; see Surface anatomy
  - actions: ReactNode; Optional trailing one or two system Button (sm, secondary/neutral) or Link elements. Their handlers, routing and keyboard behavior stay consumer-owned. No dismissal API. (components[] · packages/ui/src/molecules/notice/types.ts)
  - children: ReactNode; Optional detail following the summary. Do not supply nested live regions. (components[] · packages/ui/src/molecules/notice/types.ts)
  - icon: ReactNode; Decorative leading glyph replacing bell, alert or check derived from tone. Null is unsupported: every notice needs its non-color icon cue. (components[] · packages/ui/src/molecules/notice/types.ts)
  - role: enum (alert, status); Native live-region role override. Derived from tone when omitted; do not add a second announcement owner or contradict its implicit live behavior with native ARIA overrides. (components[] · packages/ui/src/molecules/notice/types.ts)
  - size: enum (md, sm); Compact preset for narrow panels or the standard inline message. (components[] · packages/ui/src/molecules/notice/types.ts)
  - summary: string; Required non-empty lead sentence, rendered first in strong; carries meaning without color. Blank input warns in development and omits the strong element, not the whole notice. (components[] · packages/ui/src/molecules/notice/types.ts)
  - tone: enum (danger, info, neutral, success, warning); Status tint and default icon; danger derives alert, all other tones derive status. (components[] · packages/ui/src/molecules/notice/types.ts)
### Pagination
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · — (native nav, list and anchors)
- Pagination (components[] · packages/ui/src/molecules/pagination/types.ts): A named navigation landmark of crawlable links to the pages of a long listing.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - paginationItemVariants base: gap-2 → --spacing-2
    - paginationItemVariants base: rounded-md → --radius-md
    - paginationItemVariants base: px-2 → --spacing-2
    - paginationItemVariants base: font-display → --font-display
    - paginationItemVariants base: text-meta → --text-meta
    - paginationLinkVariants base: aria-[current=page]:shadow-[var(--shadow-edge-strong)] → --shadow-edge-strong
    - paginationLinkVariants base: focus-visible:shadow-focus → --shadow-focus
    - paginationLinkVariants base: aria-[current=page]:focus-visible:shadow-focus → --shadow-focus
    - paginationListVariants base: p-0 → --spacing-0
    - paginationListVariants base: gap-1 → --spacing-1
  - getHref: (page: number) => string; Native destination of one page, so every control is a crawlable link and the consumer encodes the route and the active filters in the URL. Called synchronously during render with an integer from 1 to pageCount for each rendered control. It must be pure, may run more than once per render and must return a non-empty string: a non-function, or a blank or non-string return for any rendered control, warns in development and renders nothing. (components[] · packages/ui/src/molecules/pagination/types.ts)
  - label: string; Accessible name of the navigation landmark, never rendered visibly. Consumer-owned copy and language, so the component has no default: a short noun such as "Editorial pages" is enough because the navigation role is announced by itself, and the name must differ from every other landmark and every other Pagination on the page. A blank, whitespace-only or non-string label warns in development and renders nothing, so a landmark is never left unnamed. (components[] · packages/ui/src/molecules/pagination/types.ts)
  - messages: Partial<PaginationMessages>; Partial localizable dictionary of the built-in text. Previous and next are the visible and accessible link texts (English fallbacks Previous and Next) and page names a numbered link from its page number (English fallback such as Page 3). Each omitted, blank or non-string entry falls back independently, and a page formatter that throws or returns blank text falls back for that link. The visible digits are never replaced or locale-formatted. (components[] · packages/ui/src/molecules/pagination/types.ts)
  - onNavigate: ((page: number, event: MouseEvent<HTMLAnchorElement, MouseEvent>) => void); Native click notification of a rendered link, with its target page and the React event, called once before the default action. For client routing, call preventDefault only on unmodified primary activations: modified clicks stay native, and a middle click raises auxclick, which is not reported. The component never prevents the default itself. Unavailable placeholders, ellipses and prop updates never call it. Absent means native navigation only. (components[] · packages/ui/src/molecules/pagination/types.ts)
  - pageCount: number; Total number of pages of the listing, supplied by the consumer. A finite number is floored; a result below 2 renders nothing and warns nothing, because there is nothing to paginate. NaN, an infinite value or a non-number warns in development and renders nothing. (components[] · packages/ui/src/molecules/pagination/types.ts)
  - value: number; The current page, 1-based and equal to the page the route shows. A finite number is floored and then clamped to 1..pageCount, so an unvalidated page parameter never throws (the consumer still owns the 404 or redirect). NaN, an infinite value or a non-number warns in development and renders nothing. There is no uncontrolled value: a navigation changes the route and the consumer rerenders with the new value. (components[] · packages/ui/src/molecules/pagination/types.ts)
### Panel
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- Panel (components[] · packages/ui/src/molecules/panel/types.ts): Passive compound content with explicit frame ownership, never a landmark or control.
  - PanelBody: Transparent main-content zone; controls retain their native or Radix behavior. Children: Required transparent main-content zone; child controls own their behavior. Free flow content and independently labelled consumer controls. (components[].parts · packages/ui/src/molecules/panel/Panel.tsx)
  - PanelFooter: Supplied supplementary metadata/utility zone, not a footer landmark. Children: Supplementary metadata/utility zone, not a page-footer landmark. Adjacent md IconButtons need consumer-provided spacing of at least gap-5 under default tokens, in both axes: leave one spacing token beyond their combined target outsets. See IconButton size in packages/ui/src/atoms/icon-button/types.ts. Supplied metadata and related utility controls. Omit the part when absent. (components[].parts · packages/ui/src/molecules/panel/Panel.tsx)
  - PanelHeader: Supplied identity/context, without generated heading semantics. Children: Supplied identity/context zone; no generated heading or landmark. Adjacent md IconButtons need consumer-provided spacing of at least gap-5 under default tokens, in both axes: leave one spacing token beyond their combined target outsets. See IconButton size in packages/ui/src/atoms/icon-button/types.ts. Meaningful supplied header content. Omit the part itself when it is not needed. (components[].parts · packages/ui/src/molecules/panel/Panel.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - panelVariants base: gap-0 → --spacing-0
    - panelVariants base: p-0 → --spacing-0
    - panelVariants base: font-sans → --font-sans
    - panelVariants base: text-body-default → --text-body-default
    - panelVariants tone=inherit: shadow-none → unresolved
    - panelVariants {"tone":"['surface-1', 'overlay']","accentEdge":"start"}: before:rounded-ss-[calc(var(--radius-xl)-var(--border-width))] → --radius-xl, --border-width
    - panelVariants {"tone":"['surface-1', 'overlay']","accentEdge":"start"}: before:rounded-es-[calc(var(--radius-xl)-var(--border-width))] → --radius-xl, --border-width
    - panelVariants {"tone":"inherit","accentEdge":"start"}: before:rounded-ss-xl → --radius-xl
    - panelVariants {"tone":"inherit","accentEdge":"start"}: before:rounded-es-xl → --radius-xl
    - surfaceVariants({ tone: bandTone, elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/panel/usePanel.ts; see Surface anatomy
  - accentEdge: enum (start); Opt in to a passive inherited-color edge at logical inline-start. Omission draws no edge. (components[] · packages/ui/src/molecules/panel/types.ts)
  - children: ReactNode; Optional Header, exactly one Body and optional Footer, in direct DOM sibling order. Fragments without wrappers are supported; Panel never parses or repairs the child tree. (components[] · packages/ui/src/molecules/panel/types.ts)
  - fill: boolean; Opt in to filling the host's block size: Header and Footer stay fixed and only Body scrolls natively. The host owns a definite height; without one Panel stays content-sized. Absence keeps content-sized height. (components[] · packages/ui/src/molecules/panel/types.ts)
  - tone: enum (inherit, overlay, surface-1); Explicit Material ownership. Inherit exposes an existing raised host, never infers one. (components[] · packages/ui/src/molecules/panel/types.ts)
  - variant: enum (banded, default); Shared presentation of the supplied zones, without changing their behavior. (components[] · packages/ui/src/molecules/panel/types.ts)
### Popover
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · Popover
- Popover (components[] · packages/ui/src/molecules/popover/types.ts): State root with no DOM; Radix owns controlled and uncontrolled visibility.
  - PopoverClose: Explicit named dismissal action; optionally compose a button-compatible child. (components[].parts · packages/ui/src/molecules/popover/Popover.tsx)
  - PopoverContent: Internally portalled named dialog on the existing Surface overlay treatment. Children: Named dialog. className supports outer dimensions, margins and alignment only, not Material paint. Consumer-owned body, field labels and visible Close action; no generated heading or form. (components[].parts · packages/ui/src/molecules/popover/Popover.tsx)
  - PopoverTrigger: Named button that toggles the associated dialog; optionally compose an existing Button. (components[].parts · packages/ui/src/molecules/popover/Popover.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - children: ReactNode; One Trigger and one Content; use Close for explicit dismissal. (components[] · packages/ui/src/molecules/popover/types.ts)
  - defaultOpen: boolean; Initial uncontrolled visibility, read once. (components[] · packages/ui/src/molecules/popover/types.ts)
  - modal: boolean; Contain focus, pointer interaction and assistive-technology access while open. Do not change modality while open. Non-modal Tab still cycles within Content. (components[] · packages/ui/src/molecules/popover/types.ts)
  - onOpenChange: ((open: boolean) => void); Requested next visibility; incoming prop updates never echo this notification. (components[] · packages/ui/src/molecules/popover/types.ts)
  - open: boolean; Controlled visibility; the owner must acknowledge close requests. (components[] · packages/ui/src/molecules/popover/types.ts)
### ProjectCard
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- ProjectCard (components[] · packages/ui/src/molecules/project-card/types.ts): Passive named project card: decorative index, eyebrow, generated heading and free body flow.
  - ProjectCardBackdrop: Decorative backdrop; supply a single image with empty alt. Children: Decorative backdrop: supply one non-interactive image with empty alt. Layout classes only. Consumers own legibility: the single 42% scrim guarantees contrast only for dark or low-contrast images, so choose a backdrop that keeps the heading and eyebrow readable. (components[].parts · packages/ui/src/molecules/project-card/ProjectCard.tsx)
  - ProjectCardCode: Sample command block in a labelled mono well; passive text, never executable or focusable. Children: Sample command block in a labelled mono well; passive text, never executable or focusable. (components[].parts · packages/ui/src/molecules/project-card/ProjectCard.tsx)
  - ProjectCardFooter: Footer zone for one to three supplied Button or Link actions; the card itself stays passive. Children: Footer zone for one to three supplied Button or Link actions; the card itself stays passive. The consumer owns the cap of three and keeps each action's accessible name unique within the card; neither is enforced at runtime. No whole-card link, no nested interactive controls, not a list. One to three supplied Button or Link actions in importance order; the row wraps onto further lines in a narrow card. The card adds no tab stop, role or semantics of its own. (components[].parts · packages/ui/src/molecules/project-card/ProjectCard.tsx)
  - ProjectCardMark: Trailing non-interactive mark. Children: Trailing non-interactive mark: supply a named image or a decorative repeated mark. Layout classes only. (components[].parts · packages/ui/src/molecules/project-card/ProjectCard.tsx)
  - ProjectCardTags: Ordered technology labels rendered as one static Chip per list item. Children: Ordered technology labels rendered as one static Chip per list item. (components[].parts · packages/ui/src/molecules/project-card/ProjectCard.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - projectCardBodyVariants base: text-body-large → --text-body-large
    - projectCardEyebrowVariants base: text-label-eyebrow → --text-label-eyebrow
    - projectCardHeaderVariants base: gap-3 → --spacing-3
    - projectCardHeadingVariants size=md: text-heading-small → --text-heading-small
    - projectCardHeadingVariants size=sm: text-body-large → --text-body-large
    - projectCardIndexVariants base: text-transparent → unresolved
    - projectCardIndexVariants size=md: text-title-display → --text-title-display
    - projectCardIndexVariants size=sm: text-title-section → --text-title-section
    - projectCardLeadVariants density=md: gap-4 → --spacing-4
    - projectCardLeadVariants density=sm: gap-3 → --spacing-3
    - projectCardUpperContentVariants base: gap-4 → --spacing-4
    - projectCardUpperVariants base: rounded-xl → --radius-xl
    - projectCardUpperVariants base: gap-4 → --spacing-4
    - projectCardVariants base: gap-4 → --spacing-4
    - projectCardVariants variant=featured: shadow-[var(--shadow-hot)] → --shadow-hot
    - projectCardVariants size=sm: gap-3 → --spacing-3
    - projectCardVariants size=sm: p-3 → --spacing-3
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'sm', radius: 'md' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
  - children: ReactNode; Free body flow in reading order: paragraphs, then ProjectCardTags, ProjectCardCode and ProjectCardFooter. (components[] · packages/ui/src/molecules/project-card/types.ts)
  - className: string; Outer layout only (grid placement, margin, width); appearance stays with the recipes. (components[] · packages/ui/src/molecules/project-card/types.ts)
  - eyebrow: string; Optional uppercase context line above the heading; whitespace-only renders nothing. (components[] · packages/ui/src/molecules/project-card/types.ts)
  - index: string; Optional decorative outline number such as 01; aria-hidden and never part of the accessible name. Whitespace-only renders nothing. (components[] · packages/ui/src/molecules/project-card/types.ts)
  - level: enum (2, 3, 4, 5, 6); Native heading rank only; the visual step follows the size, never the rank. (components[] · packages/ui/src/molecules/project-card/types.ts)
  - size: enum (md, sm); Density preset; every supplied part still renders, including the code block. (components[] · packages/ui/src/molecules/project-card/types.ts)
  - statusBadge: ReactNode; Optional consumer-supplied non-interactive status node, typically a Badge composition, rendered in the card's header row at the inline end, after the index and eyebrow and before the heading. Absent, null or boolean renders nothing and creates no row. No interactive descendants, no baked-in status word, no tone ownership. (components[] · packages/ui/src/molecules/project-card/types.ts)
  - title: string; Visible heading text and the complete article name. Blank titles warn in development and render nothing. (components[] · packages/ui/src/molecules/project-card/types.ts)
  - variant: enum (default, featured); Visual treatment: a raised default frame or a featured brand edge, halo and index ink. (components[] · packages/ui/src/molecules/project-card/types.ts)
### SectionHeader
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- SectionHeader (components[] · packages/ui/src/molecules/section-header/types.ts): Passive editorial section introduction; the enclosing section owns its region name and Material.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - sectionHeaderVariants variant=stack: gap-5 → --spacing-5
    - sectionHeaderVariants variant=split: gap-y-6 → --spacing-6
    - sectionHeaderVariants variant=split: gap-x-12 → --spacing-12
    - sectionHeaderVariants variant=inline: gap-6 → --spacing-6
  - accent: string; Optional trailing highlighted run in the same heading; blank text is omitted. No separator is inserted. (components[] · packages/ui/src/molecules/section-header/types.ts)
  - accentBreak: boolean; Start the accent on a separate visual line. No effect without an accent. (components[] · packages/ui/src/molecules/section-header/types.ts)
  - eyebrow: SectionHeaderText; Optional context before the heading, rendered by Text's decorative diamond eyebrow recipe. Blank or decorative-only text is omitted. (components[] · packages/ui/src/molecules/section-header/types.ts)
  - lede: SectionHeaderText; Optional introductory paragraph; blank or decorative-only text is omitted, never a placeholder. (components[] · packages/ui/src/molecules/section-header/types.ts)
  - level: enum (1, 2, 3, 4, 5, 6); Native heading rank only, not a font-size selector. (components[] · packages/ui/src/molecules/section-header/types.ts)
  - title: SectionHeaderText; Required readable heading copy, preserved verbatim. Include any separating space before accent. Blank or decorative-only titles warn in development and render no header. (components[] · packages/ui/src/molecules/section-header/types.ts)
  - titleId: string; Consumer-supplied document-unique heading ID for external relationships, distinct from root id. Blank IDs are omitted; no ID is generated. (components[] · packages/ui/src/molecules/section-header/types.ts)
  - tone: enum (canvas, raised); Accent context: canvas neon or raised brand on surface-1 through surface-3 and overlays. (components[] · packages/ui/src/molecules/section-header/types.ts)
  - variant: enum (inline, split, stack); Editorial arrangement. Split without a lede and inline without an eyebrow resolve to stack. (components[] · packages/ui/src/molecules/section-header/types.ts)
### SocialLinks
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · — (native anchors; atom-owned Slot + AccessibleIcon)
- SocialLinks (components[] · packages/ui/src/molecules/social-links/types.ts): Ordered social profile destinations with optional visible contextual copy.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - socialLinksCaptionVariants base: font-display → --font-display
    - socialLinksCaptionVariants base: text-label-eyebrow → --text-label-eyebrow
    - socialLinksListVariants base: p-0 → --spacing-0
  - caption: string \| null; Visible contextual copy; null or whitespace-only omits the caption without losing the list name. (components[] · packages/ui/src/molecules/social-links/types.ts)
  - gap: enum (1, 2); Requested token-key minimum list spacing, including wrapped rows. Effective spacing is at least gap-5 (16px) for md and gap-3 (9.6px) for lg under default tokens; 1 and 2 keep those minima. (components[] · packages/ui/src/molecules/social-links/types.ts)
  - inline: boolean; Arrange caption and list in a wrapping row rather than a stack; DOM order stays unchanged. (components[] · packages/ui/src/molecules/social-links/types.ts)
  - items: SocialLinkItem[]; Ordered profile entries. Empty or all-invalid entries render nothing; invalid entries warn in development. (components[] · packages/ui/src/molecules/social-links/types.ts)
  - label: string; Accessible list name, separate from the caption. Blank input warns and uses Social profiles. (components[] · packages/ui/src/molecules/social-links/types.ts)
  - newTabText: string; Localized notice appended once to external link names. Blank input warns and uses the default notice. (components[] · packages/ui/src/molecules/social-links/types.ts)
  - size: enum (lg, md); Delegated visible IconButton size: lg is 38.4px and md is 32px under default tokens. (components[] · packages/ui/src/molecules/social-links/types.ts)
  - variant: enum (ghost, outline); Delegated IconButton treatment; the collection paints no surface of its own. (components[] · packages/ui/src/molecules/social-links/types.ts)
### Table
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · ScrollArea
- Table (components[] · packages/ui/src/molecules/table/types.ts): Generic native table with optional local sorting and multiple selection.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - captionVariants hideLabel=false: text-label-default → --text-label-default
    - captionVariants hideLabel=false: text-start → unresolved
    - captionVariants hideLabel=false: px-4 → --spacing-4
    - captionVariants hideLabel=false: py-3 → --spacing-3
    - cellVariants base: text-label-default → --text-label-default
    - cellVariants base: [font-weight:var(--text-body-default--font-weight)] → --text-body-default--font-weight
    - cellVariants size=md: py-3 → --spacing-3
    - cellVariants size=md: px-4 → --spacing-4
    - cellVariants size=sm: py-2 → --spacing-2
    - cellVariants size=sm: px-3 → --spacing-3
    - cellVariants format=number: text-end → unresolved
    - cellVariants format=actions: text-end → unresolved
    - codeVariants base: font-mono → --font-mono
    - codeVariants base: text-code → --text-code
    - emptyVariants base: py-6 → --spacing-6
    - emptyVariants base: px-4 → --spacing-4
    - emptyVariants base: text-center → unresolved
    - headerVariants base: font-display → --font-display
    - headerVariants base: text-label-eyebrow → --text-label-eyebrow
    - headerVariants base: text-start → unresolved
    - headerVariants size=md: py-2.5 → --spacing
    - headerVariants size=md: px-4 → --spacing-4
    - headerVariants size=sm: py-2 → --spacing-2
    - headerVariants size=sm: px-3 → --spacing-3
    - sortVariants base: gap-1 → --spacing-1
    - sortVariants base: p-0 → --spacing-0
    - sortVariants base: font-inherit → unresolved
    - sortVariants base: text-inherit → unresolved
    - sortVariants base: focus-visible:shadow-focus → --shadow-focus
    - thumbVariants base: rounded-none → --radius-none
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/table/useTable.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'none' }) · packages/ui/src/molecules/table/useTable.ts; see Surface anatomy
  - activeRowId: string; Current row, independent of selection. (components[] · packages/ui/src/molecules/table/types.ts)
  - className: string; Outer layout only. Native style is forwarded, but appearance overrides are unsupported. (components[] · packages/ui/src/molecules/table/types.ts)
  - columns: TableColumn<TableRow>[]; Ordered column definitions. (components[] · packages/ui/src/molecules/table/types.ts)
  - defaultSort: TableSort \| null; Initial sort. (components[] · packages/ui/src/molecules/table/types.ts)
  - defaultValue: string[]; Initial selected IDs. (components[] · packages/ui/src/molecules/table/types.ts)
  - hideLabel: boolean; Remove the caption from visual layout while keeping it available to assistive technology. (components[] · packages/ui/src/molecules/table/types.ts)
  - label: string; Caption and accessible name. (components[] · packages/ui/src/molecules/table/types.ts)
  - maxHeight: enum (lg, md, sm); Optional scroll viewport cap. (components[] · packages/ui/src/molecules/table/types.ts)
  - messages: Partial<TableMessages>; Localized labels. (components[] · packages/ui/src/molecules/table/types.ts)
  - onSortChange: ((sort: TableSort) => void); Sort request. (components[] · packages/ui/src/molecules/table/types.ts)
  - onValueChange: ((value: string[]) => void); Selection request. (components[] · packages/ui/src/molecules/table/types.ts)
  - rows: TableRow[]; Consumer-defined rows. (components[] · packages/ui/src/molecules/table/types.ts)
  - selectable: boolean; Enable row selection. (components[] · packages/ui/src/molecules/table/types.ts)
  - size: enum (md, sm); Cell density. (components[] · packages/ui/src/molecules/table/types.ts)
  - sort: TableSort \| null; Controlled sort. (components[] · packages/ui/src/molecules/table/types.ts)
  - value: string[]; Controlled selected IDs. (components[] · packages/ui/src/molecules/table/types.ts)
  - variant: enum (data, details); Presentation. (components[] · packages/ui/src/molecules/table/types.ts)
  - verticalAlign: enum (center, top); Vertical alignment of populated body cells. A column can override it for its own cells. (components[] · packages/ui/src/molecules/table/types.ts)
### Tabs
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · Tabs
- Tabs (components[] · packages/ui/src/molecules/tabs/types.ts): Data-driven horizontal sibling views with Radix-owned selection, focus and panel relationships.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - tabsActionsRowVariants base: gap-2 → --spacing-2
    - tabsCountVariants base: px-1.5 → --spacing
    - tabsCountVariants base: rounded-none → --radius-none
    - tabsCountVariants base: shadow-edge → --shadow-edge
    - tabsCountVariants base: text-label-default → --text-label-default
    - tabsListVariants variant=underline: gap-1 → --spacing-1
    - tabsListVariants variant=segmented: gap-0.5 → --spacing
    - tabsListVariants variant=segmented: p-0.75 → --spacing
    - tabsListVariants variant=outline: gap-0.5 → --spacing
    - tabsListVariants variant=outline: p-0.75 → --spacing
    - tabsListVariants {"variant":"['segmented', 'outline']","fullWidth":"true"}: p-1.5 → --spacing
    - tabsListVariants {"variant":"['segmented', 'outline']","fullWidth":"true"}: [&::-webkit-scrollbar-thumb]:rounded-none → --radius-none
    - tabsPanelVariants base: pt-4 → --spacing-4
    - tabsTriggerVariants base: gap-2 → --spacing-2
    - tabsTriggerVariants base: font-sans → --font-sans
    - tabsTriggerVariants base: text-label-default → --text-label-default
    - tabsTriggerVariants variant=underline: after:rounded-none → --radius-none
    - tabsTriggerVariants variant=underline: data-[state=active]:after:shadow-[var(--shadow-state-indicator)] → --shadow-state-indicator
    - tabsTriggerVariants variant=underline: forced-colors:focus-visible:outline-solid →
    - tabsTriggerVariants variant=underline: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - tabsTriggerVariants variant=underline: forced-colors:focus-visible:-outline-offset-(--focus-width) → --focus-width
    - tabsTriggerVariants variant=underline: forced-colors:focus-visible:outline-[color:Highlight] →
    - tabsTriggerVariants variant=segmented: px-3 → --spacing-3
    - tabsTriggerVariants variant=segmented: rounded-none → --radius-none
    - tabsTriggerVariants variant=segmented: data-[state=active]:shadow-[var(--shadow-edge-strong),var(--shadow-elev-1)] → --shadow-edge-strong, --shadow-elev-1
    - tabsTriggerVariants variant=segmented: data-[state=active]:before:rounded-[inherit] → unresolved
    - tabsTriggerVariants variant=segmented: focus-visible:shadow-focus → --shadow-focus
    - tabsTriggerVariants variant=segmented: data-[state=active]:focus-visible:shadow-focus → --shadow-focus
    - tabsTriggerVariants variant=segmented: forced-colors:focus-visible:outline-solid →
    - tabsTriggerVariants variant=segmented: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - tabsTriggerVariants variant=segmented: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - tabsTriggerVariants variant=segmented: forced-colors:focus-visible:outline-[color:Highlight] →
    - tabsTriggerVariants variant=outline: px-3 → --spacing-3
    - tabsTriggerVariants variant=outline: rounded-none → --radius-none
    - tabsTriggerVariants variant=outline: data-[state=active]:shadow-[var(--shadow-edge-strong)] → --shadow-edge-strong
    - tabsTriggerVariants variant=outline: focus-visible:shadow-focus → --shadow-focus
    - tabsTriggerVariants variant=outline: data-[state=active]:focus-visible:shadow-focus → --shadow-focus
    - tabsTriggerVariants variant=outline: forced-colors:focus-visible:outline-solid →
    - tabsTriggerVariants variant=outline: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - tabsTriggerVariants variant=outline: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - tabsTriggerVariants variant=outline: forced-colors:focus-visible:outline-[color:Highlight] →
    - tabsTriggerVariants {"variant":"underline","size":"md"}: px-3 → --spacing-3
    - tabsTriggerVariants {"variant":"underline","size":"sm"}: px-2 → --spacing-2
    - tabsTriggerVariants {"variant":"['segmented', 'outline']","labelWrap":"true"}: text-start → unresolved
    - tabsTriggerVariants {"variant":"['segmented', 'outline']","labelWrap":"true"}: py-1 → --spacing-1
    - tabsVariants base: gap-0 → --spacing-0
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/tabs/useTabs.ts; see Surface anatomy
  - actions: ReactNode; Actions after the tab strip and its scroll buttons, outside the tablist and before the panels. The slot does not scroll with the tabs or reduce panel width. Omit it to keep the original row. (components[] · packages/ui/src/molecules/tabs/types.ts)
  - defaultValue: string; Initial uncontrolled selection; when absent, selects the first enabled item. (components[] · packages/ui/src/molecules/tabs/types.ts)
  - fill: boolean; Fill the host's block size with a fixed tab list and a natively scrolling active panel. The host must have a definite height; otherwise Tabs stays content-sized and nothing scrolls. The root also carries a bare data-fill attribute in this mode. Inactive panels unmount, so scroll position is not preserved. (components[] · packages/ui/src/molecules/tabs/types.ts)
  - fullWidth: boolean; Fill the available width with equal segmented or outline tabs when they fit; overflowing tabs may be unequal. Has no effect on underline. (components[] · packages/ui/src/molecules/tabs/types.ts)
  - items: TabsItem[]; Ordered views: unique, non-empty values and at least one enabled item are required. (components[] · packages/ui/src/molecules/tabs/types.ts)
  - label: string; Accessible name of the tablist. (components[] · packages/ui/src/molecules/tabs/types.ts)
  - labelWrap: boolean; Wrap and start-align segmented or outline labels, including long words; has no effect on underline. (components[] · packages/ui/src/molecules/tabs/types.ts)
  - onValueChange: ((value: string) => void); Notifies a user-driven selection change; incoming prop updates do not emit it. (components[] · packages/ui/src/molecules/tabs/types.ts)
  - size: enum (md, sm); Underline height and horizontal padding only; segmented and outline always use their single height. (components[] · packages/ui/src/molecules/tabs/types.ts)
  - value: string; Controlled selection. When absent, Radix manages selection internally. (components[] · packages/ui/src/molecules/tabs/types.ts)
  - variant: enum (outline, segmented, underline); Underline row, recessed segmented well, or outline well whose selected tab shows an accent border and chip sheen over surface-1. (components[] · packages/ui/src/molecules/tabs/types.ts)
### TerminalCard
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · —
- TerminalCard (components[] · packages/ui/src/molecules/terminal-card/types.ts): Passive named key/value terminal card; renders nothing without a non-empty label.
  - TerminalCardBar: Title bar with the decorative terminal glyph, the supplied path and an optional shell. Children: Title bar showing the current path and, optionally, the shell name on the trailing edge. No ref or asChild API; className supports local layout only. The path text shown after the decorative glyph; plain text, `span` or `code`. Controls are not acceptable bar content. (components[].parts · packages/ui/src/molecules/terminal-card/TerminalCard.tsx)
  - TerminalCardList: Ordered definition pairs as a two-column `dl`; carets stay decorative and unannounced. Children: Ordered definition pairs rendered as `dl` > `dt`/`dd`. No controls, no links and no nested lists. No ref or asChild API; className supports local layout only. (components[].parts · packages/ui/src/molecules/terminal-card/TerminalCard.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/terminal-card/useTerminalCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/terminal-card/useTerminalCard.ts; see Surface anatomy
  - children: ReactNode; `TerminalCardBar` and `TerminalCardList` in that order, as direct children. (components[] · packages/ui/src/molecules/terminal-card/types.ts)
  - className: string; Outer layout only (width, margin, grid placement). The host sets the width. (components[] · packages/ui/src/molecules/terminal-card/types.ts)
  - label: string; Accessible name of the `role="group"` region. Required and non-empty; a blank or whitespace-only label renders nothing, because an unnamed group is never promised. (components[] · packages/ui/src/molecules/terminal-card/types.ts)
### Timeline
catalog[] · docs/catalog.json · @stack-and-flow/ui · molecule · ScrollArea
- Timeline (components[] · packages/ui/src/molecules/timeline/types.ts): Read-only chronological events or chat, with Radix-owned native scrolling.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - timelineAuthorVariants base: font-(weight:--text-cta-label--font-weight) → --text-cta-label--font-weight
    - timelineBodyVariants base: [&_b]:font-(weight:--text-cta-label--font-weight) → --text-cta-label--font-weight
    - timelineBodyVariants base: [&_strong]:font-(weight:--text-cta-label--font-weight) → --text-cta-label--font-weight
    - timelineCategoryVariants base: gap-1.5 → --spacing
    - timelineCategoryVariants base: font-display → --font-display
    - timelineCategoryVariants base: text-label-eyebrow → --text-label-eyebrow
    - timelineCategoryVariants base: [&_.sf-icon]:text-inherit → unresolved
    - timelineEmptyVariants base: p-2 → --spacing-2
    - timelineEmptyVariants base: font-sans → --font-sans
    - timelineEmptyVariants base: text-body-default → --text-body-default
    - timelineIdentityVariants base: gap-1.5 → --spacing
    - timelineItemVariants base: gap-3 → --spacing-3
    - timelineItemVariants base: px-2 → --spacing-2
    - timelineItemVariants base: font-sans → --font-sans
    - timelineItemVariants variant=events: py-2 → --spacing-2
    - timelineItemVariants variant=events: text-body-default → --text-body-default
    - timelineItemVariants variant=chat: py-1.5 → --spacing
    - timelineItemVariants variant=chat: text-label-default → --text-label-default
    - timelineItemVariants variant=chat: data-[kind=command]:rounded-sm → --radius-sm
    - timelineListVariants base: p-0 → --spacing-0
    - timelineMessageVariants command=true: font-mono → --font-mono
    - timelineMessageVariants command=true: text-code → --text-code
    - timelinePlatformVariants base: rounded-sm → --radius-sm
    - timelineScrollbarVariants base: p-0.5 → --spacing
    - timelineThumbVariants base: rounded-none → --radius-none
    - timelineTimeVariants base: font-mono → --font-mono
    - timelineTimeVariants base: text-code → --text-code
    - timelineVariants base: p-0 → --spacing-0
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'none' }) · packages/ui/src/molecules/timeline/useTimeline.ts; see Surface anatomy
  - aria-live: enum (off, polite); Events never request live announcements. Native log speech request. Use off for history/backfill, commit, then restore polite. Initial-mount speech and exact delivery depend on browser/AT. (components[] · packages/ui/src/molecules/timeline/types.ts)
  - dir: enum (ltr, rtl); Radix layout direction; inherits the document when omitted. (components[] · packages/ui/src/molecules/timeline/types.ts)
  - items: TimelineEvent[] \| TimelineChatItem[]; Events in display order, with unique stable ids; may be empty. Chat in chronological oldest-first order, with unique stable ids; may be empty. (components[] · packages/ui/src/molecules/timeline/types.ts)
  - label: string; Required non-empty accessible name, including ordering context. (components[] · packages/ui/src/molecules/timeline/types.ts)
  - messages: Partial<TimelineMessages>; Omitted keys use the documented English messages, never content translations. (components[] · packages/ui/src/molecules/timeline/types.ts)
  - size: enum (lg, md, sm); Viewport maximum height: sm 192px, md 288px, lg 384px; short content stays short. (components[] · packages/ui/src/molecules/timeline/types.ts)
  - variant: enum (chat, events); Events region or passive chat log. (components[] · packages/ui/src/molecules/timeline/types.ts)
### Avatar
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Avatar
- Avatar (components[] · packages/ui/src/atoms/avatar/types.ts): A passive user or channel identity with Radix-managed photo fallback.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - avatarImageVariants base: rounded-none → --radius-none
    - avatarVariants base: rounded-none → --radius-none
  - label: string; Person or channel name. Without a label the whole avatar is decorative. Include network and paused meaning here or in adjacent text when applicable. (components[] · packages/ui/src/atoms/avatar/types.ts)
  - paused: boolean; De-emphasizes a paused entity; also communicate the meaning in label or adjacent text. (components[] · packages/ui/src/atoms/avatar/types.ts)
  - size: enum (lg, md, sm, xl); Tile side: sm 24px, md 30px, lg 40px, xl 48px. (components[] · packages/ui/src/atoms/avatar/types.ts)
  - src: string; Photo URL. When absent or unavailable, Radix shows the user glyph. (components[] · packages/ui/src/atoms/avatar/types.ts)
### Badge
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- Badge (components[] · packages/ui/src/atoms/badge/types.ts): Passive classification or condition label; announcements belong to the host.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - badgeVariants base: gap-1.5 → --spacing
    - badgeVariants base: py-1.5 → --spacing
    - badgeVariants base: px-2.5 → --spacing
    - badgeVariants base: rounded-none → --radius-none
    - badgeVariants base: font-sans → --font-sans
    - badgeVariants base: text-label-default → --text-label-default
    - badgeVariants variant=soft: shadow-edge → --shadow-edge
    - badgeVariants variant=solid: shadow-none → unresolved
  - children: ReactNode; Visible non-empty word or short phrase. Do not supply interactive descendants. (components[] · packages/ui/src/atoms/badge/types.ts)
  - icon: ReactNode; Optional decorative leading visual, hidden from assistive technology. Omitted when absent. Size supplied content to the 14px wrapper; never supply focusable content. (components[] · packages/ui/src/atoms/badge/types.ts)
  - tone: enum (brand, danger, info, neutral, success, warning); Supplementary color family; the visible label carries the meaning. (components[] · packages/ui/src/atoms/badge/types.ts)
  - variant: enum (soft, solid); Soft tinted fill and border or solid tone fill with on-status text. (components[] · packages/ui/src/atoms/badge/types.ts)
### Button
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Slot
- Button (components[] · packages/ui/src/atoms/button/types.ts): Labelled flat action; Slot preserves the semantics and DOM ref of a composed child.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - buttonVariants base: rounded-md → --radius-md
    - buttonVariants base: font-sans → --font-sans
    - buttonVariants base: focus-visible:[box-shadow:var(--shadow-focus)] → --shadow-focus
    - buttonVariants base: forced-colors:focus-visible:outline-solid →
    - buttonVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - buttonVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - buttonVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - buttonVariants base: data-disabled:shadow-none → unresolved
    - buttonVariants variant=sweep: text-[color:var(--sf-button-sweep-text,var(--color-action-primary-solid-fg))] → --color-action-primary-solid-fg, unresolved
    - buttonVariants size=lg: py-3 → --spacing-3
    - buttonVariants size=lg: px-5.5 → --spacing
    - buttonVariants size=lg: gap-2.5 → --spacing
    - buttonVariants size=lg: text-cta-label → --text-cta-label
    - buttonVariants size=md: py-3 → --spacing-3
    - buttonVariants size=md: px-5.5 → --spacing
    - buttonVariants size=md: gap-2.5 → --spacing
    - buttonVariants size=md: text-cta-label → --text-cta-label
    - buttonVariants size=sm: py-2 → --spacing-2
    - buttonVariants size=sm: px-4 → --spacing-4
    - buttonVariants size=sm: gap-2 → --spacing-2
    - buttonVariants size=sm: text-label-default → --text-label-default
    - buttonVariants size=sm: [font-weight:var(--text-cta-label--font-weight)] → --text-cta-label--font-weight
    - buttonVariants cell=true: pe-0 → --spacing-0
    - buttonVariants cell=true: forced-colors:pe-(--sf-button-inline-padding) → unresolved
    - buttonVariants labelWrap=true: text-center → unresolved
  - arrow: boolean; Show the decorative end cell on primary actions. Set false for confirmations such as Save or Apply. Other variants and start-positioned icons do not use a cell. (components[] · packages/ui/src/atoms/button/types.ts)
  - asChild: boolean; Compose onto one compatible child through Radix Slot. Native type is not forwarded. Disabled children leave tab order; loading children remain focusable. (components[] · packages/ui/src/atoms/button/types.ts)
  - children: ReactNode; Non-empty visible action label; one compatible element when asChild is true. (components[] · packages/ui/src/atoms/button/types.ts)
  - icon: ReactNode; Optional decorative glyph, hidden from assistive technology. Button alone permits start/end placement under its scoped leading-icon amendment. At the end of a primary action with a cell, this glyph replaces the built-in arrow. (components[] · packages/ui/src/atoms/button/types.ts)
  - iconPosition: enum (end, start); Side of the decorative icon slot, also used by the loading spinner. (components[] · packages/ui/src/atoms/button/types.ts)
  - labelWrap: boolean; Wrap the visible label, including long unbroken words; the entire control grows and remains clickable. Guaranteed for plain text and a compatible asChild link with plain text; other children are best effort. Avoid labelWrap in attached ButtonGroups. (components[] · packages/ui/src/atoms/button/types.ts)
  - loading: boolean; Pending operation: keeps focus, suppresses activation, and shows a stationary Spinner in place of the arrow or icon. The consumer owns announcements. Explicit disabled takes precedence over focus retention. (components[] · packages/ui/src/atoms/button/types.ts)
  - size: enum (lg, md, sm); Minimum height uses spacing tokens: lg 44.8px, md 38.4px and sm 32px. Use lg when the action must meet a 44px touch target. (components[] · packages/ui/src/atoms/button/types.ts)
  - variant: enum (dark, neutral, primary, secondary, sweep); Flat treatment: primary (Disparo) for a main action, secondary (Cierre) for a supporting action, sweep (Barrido) for an in-page action, or neutral/dark for a quiet action. (components[] · packages/ui/src/atoms/button/types.ts)
### Checkbox
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Checkbox
- Checkbox (components[] · packages/ui/src/atoms/checkbox/types.ts): Bare form checkbox with Radix-owned semantics, interaction and form integration.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - checkboxBoxVariants base: group-focus-visible/checkbox:shadow-[var(--shadow-focus)] → --shadow-focus
    - checkboxBoxVariants base: forced-colors:group-focus-visible/checkbox:shadow-none → unresolved
    - checkboxVariants base: p-0 → --spacing-0
  - checked: CheckboxCheckedState; Controlled state. When omitted, Radix manages state internally. (components[] · packages/ui/src/atoms/checkbox/types.ts)
  - defaultChecked: CheckboxCheckedState; Initial state for an uncontrolled checkbox. (components[] · packages/ui/src/atoms/checkbox/types.ts)
  - disabled: boolean; Prevents focus and activation without replacing the checked state. (components[] · packages/ui/src/atoms/checkbox/types.ts)
  - name: string; Form field name; omitted fields are not included in submission. (components[] · packages/ui/src/atoms/checkbox/types.ts)
  - onCheckedChange: ((checked: CheckboxCheckedState) => void); Notifies a user-driven toggle with the next checked state, never incoming prop changes. From indeterminate the next state is true. (components[] · packages/ui/src/atoms/checkbox/types.ts)
  - required: boolean; Requires a checked value for native form validation through Radix's hidden input. (components[] · packages/ui/src/atoms/checkbox/types.ts)
  - value: string; Value submitted when checked. (components[] · packages/ui/src/atoms/checkbox/types.ts)
### Chip
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Toggle
- Chip (components[] · packages/ui/src/atoms/chip/types.ts): One pill in three modes: a pressable toggle (default), a static label or a navigation link.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - chipVariants base: gap-1.5 → --spacing
    - chipVariants base: px-2.5 → --spacing
    - chipVariants base: py-1.5 → --spacing
    - chipVariants base: rounded-none → --radius-none
    - chipVariants base: shadow-edge → --shadow-edge
    - chipVariants base: font-sans → --font-sans
    - chipVariants base: text-label-default → --text-label-default
    - chipVariants mode=toggle: data-[state=on]:shadow-[var(--shadow-edge-strong),var(--shadow-glow-base)] → --shadow-edge-strong, --shadow-glow-base
    - chipVariants mode=toggle: focus-visible:shadow-focus → --shadow-focus
    - chipVariants mode=toggle: data-[state=on]:focus-visible:shadow-focus → --shadow-focus
    - chipVariants mode=link: focus-visible:shadow-focus → --shadow-focus
    - chipVariants mode=link: aria-[current=page]:shadow-[var(--shadow-edge-strong)] → --shadow-edge-strong
    - chipVariants mode=link: aria-[current=true]:shadow-[var(--shadow-edge-strong)] → --shadow-edge-strong
    - chipVariants mode=link: aria-[current=page]:focus-visible:shadow-focus → --shadow-focus
    - chipVariants mode=link: aria-[current=true]:focus-visible:shadow-focus → --shadow-focus
  - children: ReactNode; Visible short label and accessible name in every mode. (components[] · packages/ui/src/atoms/chip/types.ts)
  - defaultPressed: boolean; Initial pressed state when uncontrolled. (components[] · packages/ui/src/atoms/chip/types.ts)
  - disabled: boolean; Removes the chip from the Tab order and blocks toggling; dims it to 45% opacity. (components[] · packages/ui/src/atoms/chip/types.ts)
  - external: boolean; Opens the destination in a new browsing context with safe rel values and a hidden notice. (components[] · packages/ui/src/atoms/chip/types.ts)
  - href: string; Destination of the anchor; required in link mode and rejected in every other mode. (components[] · packages/ui/src/atoms/chip/types.ts)
  - icon: ReactNode; Optional decorative leading visual, hidden from assistive technology. Omitted when absent. Size supplied content to the 14px wrapper; never supply focusable content. (components[] · packages/ui/src/atoms/chip/types.ts)
  - mode: enum (link, static, toggle); Selects the semantic role and rendered element. Toggle is the pressable default; static renders a plain span and link renders a native anchor. Selects the static role: a non-interactive label pill with no pressed state. Selects the link role: the same pill rendered as a native anchor for a real destination. (components[] · packages/ui/src/atoms/chip/types.ts)
  - newTabText: string; Localized notice appended for assistive technology when external is true. (components[] · packages/ui/src/atoms/chip/types.ts)
  - onPressedChange: ((pressed: boolean) => void); Called with the next pressed state after user interaction only. (components[] · packages/ui/src/atoms/chip/types.ts)
  - pressed: boolean; Controlled pressed state; the chip is uncontrolled when omitted. Incoming updates emit no event. (components[] · packages/ui/src/atoms/chip/types.ts)
### Countdown
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- Countdown (components[] · packages/ui/src/atoms/countdown/types.ts): Passive remaining-time readout to one absolute deadline, named and quiet for assistive technology.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - countdownDateVariants base: font-sans → --font-sans
    - countdownDateVariants base: text-body-default → --text-body-default
    - countdownFooterDateVariants base: text-end → unresolved
    - countdownFooterVariants base: gap-x-3 → --spacing-3
    - countdownFooterVariants base: gap-y-2 → --spacing-2
    - countdownLabelVariants base: font-display → --font-display
    - countdownLabelVariants base: text-label-eyebrow → --text-label-eyebrow
    - countdownNameVariants base: font-display → --font-display
    - countdownNameVariants base: text-label-eyebrow → --text-label-eyebrow
    - countdownRootVariants tone=inherit: text-inherit → unresolved
    - countdownRowVariants base: gap-y-2 → --spacing-2
    - countdownRowVariants base: gap-x-countdown-column → --spacing-countdown-column
    - countdownStatusVariants base: font-sans → --font-sans
    - countdownStatusVariants base: text-body-default → --text-body-default
    - countdownValueVariants base: font-display → --font-display
    - countdownValueVariants size=md: text-countdown-md → --text-countdown-md
    - countdownValueVariants size=sm: text-countdown-sm → --text-countdown-sm
    - countdownValueVariants tone=inherit: text-inherit → unresolved
  - actions: ReactElement<unknown, string \| JSXElementConstructor<any>> \| null; One caller-owned Button or Link beside the date, outside the timer. Countdown still owns the date. Omit or pass null to keep the original layout. Non-element values are ignored. (components[] · packages/ui/src/atoms/countdown/types.ts)
  - deadline: number; Target instant in Unix epoch milliseconds: a safe integer whose UTC year is 1–9999. Zero and negative values are valid past instants. Strings, Date objects, fractions and non-finite or out-of-range numbers are never coerced: the timer shows unavailableText and runs no clock. (components[] · packages/ui/src/atoms/countdown/types.ts)
  - deadlineText: string; Human-readable date, time and timezone of the deadline, rendered in a native time element. The caller owns its localization and accuracy. A blank value warns and falls back to the deterministic UTC ISO string of the deadline. Omitted for an invalid deadline. (components[] · packages/ui/src/atoms/countdown/types.ts)
  - expiredText: string; Non-live explanation shown beside the zero readout once the deadline is reached. A blank value warns and uses the default. (components[] · packages/ui/src/atoms/countdown/types.ts)
  - initializingText: string; Placeholder shown before the first client clock sample, without digits. A blank value warns and uses the default. (components[] · packages/ui/src/atoms/countdown/types.ts)
  - label: string; Visible label that also names the timer. A blank value warns and uses the default. (components[] · packages/ui/src/atoms/countdown/types.ts)
  - onExpire: ((deadline: number) => void); Called once per deadline episode when the client first observes the deadline reached, including an already-past deadline at mount, with the normalized deadline. Never per tick, render or server render. Absent by default. (components[] · packages/ui/src/atoms/countdown/types.ts)
  - size: enum (md, sm); Digit scale preset. (components[] · packages/ui/src/atoms/countdown/types.ts)
  - tone: enum (canvas, inherit); Foreground treatment. `inherit` keeps the host foreground on every part (for example black on a flood field); `canvas` uses white digits with secondary labels and text. (components[] · packages/ui/src/atoms/countdown/types.ts)
  - unavailableText: string; Fallback shown for an invalid deadline, without digits or date metadata. A blank value warns and uses the default. (components[] · packages/ui/src/atoms/countdown/types.ts)
  - units: CountdownUnits; Column labels for days, hours, minutes and seconds, in that fixed order; English `days`, `hours`, `minutes`, `seconds` when omitted. No plural inflection is applied. A tuple with the wrong length or a blank entry warns and uses the complete default tuple. (components[] · packages/ui/src/atoms/countdown/types.ts)
### Embed
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · AspectRatio
- Embed (components[] · packages/ui/src/atoms/embed/types.ts): Named, reserved frame for external content: a native iframe or consumer children in a recessed well.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - embedFallbackVariants base: p-6 → --spacing-6
    - embedFallbackVariants base: text-center → unresolved
    - embedFallbackVariants base: font-sans → --font-sans
    - embedFallbackVariants base: text-body-default → --text-body-default
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/atoms/embed/useEmbed.ts; see Surface anatomy
  - children: ReactNode; Consumer-owned content that a script or the app fills, for example a post blockquote that a provider script upgrades. It is rendered inside the reserved box with data-state ready and the root becomes a group named by label; the component never loads a script. Exclusive with src and the frame attributes. (components[] · packages/ui/src/atoms/embed/types.ts)
  - fallback: ReactNode; Consumer-supplied alternative rendered in place of the frame or the children in the fallback state, inside the reserved box. Expected content is a short, localized explanation plus a link to the original. It must fit the box, because overflow is clipped. There is no built-in text: without a renderable fallback an empty reserved box is rendered and a development warning is raised. (components[] · packages/ui/src/atoms/embed/types.ts)
  - label: string; Accessible name of the embedded content, never rendered visibly: the iframe title in the frame branch and the name of the root group when no iframe is rendered. Describe the content (for example "Keynote recording" or "Post by (components[] · packages/ui/src/atoms/embed/types.ts)
  - loading: enum (eager, lazy); Native deferral of the frame request until it nears the viewport; use eager for embeds above the fold. Only available with src. (components[] · packages/ui/src/atoms/embed/types.ts)
  - ratio: number; Width divided by height of the reserved box. Every state keeps the box, so a state change never moves the layout; the parent owns the width. A positive finite number whose reciprocal percentage is finite is used as given, and anything else silently falls back to the default. (components[] · packages/ui/src/atoms/embed/types.ts)
  - src: string; Document URL of the external content, rendered in a native iframe that mounts after the first client render, so a server render never starts the request. Only http: and https: URLs are accepted, absolute, scheme-relative or relative, as resolved by the WHATWG URL parser. An absent, empty or whitespace-only value renders the fallback state; any other scheme (javascript:, data:, blob:, vbscript:, file:) or an unparsable value renders the fallback state and warns in development. A different value mounts a fresh frame and restarts loading. Exclusive with children. (components[] · packages/ui/src/atoms/embed/types.ts)
### FieldMessage
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- FieldMessage (components[] · packages/ui/src/atoms/field-message/types.ts): A form annotation; tone alone never validates or announces.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - fieldMessageVariants base: gap-1.5 → --spacing
    - fieldMessageVariants base: font-sans → --font-sans
    - fieldMessageVariants base: text-label-default → --text-label-default
    - fieldMessageVariants base: font-[var(--text-body-muted--font-weight)] → --text-body-muted--font-weight
  - children: ReactNode; Plain text works with every tone. An empty string renders nothing. Rich description, such as code, a link or a supplemental button. Null, undefined, booleans and the empty string render nothing. (components[] · packages/ui/src/atoms/field-message/types.ts)
  - icon: enum (alert, arrow-down, arrow-left, arrow-right, arrow-up-right, bell, bookmark, bot, calendar, check, chevron-down, circle-alert, circle-check, close, compass, copy, discord, download, external-link, flask, github, grip, hammer, inbox, info, instagram, keyboard, layout-grid, lightbulb, linkedin, log-out, menu, minus, palette, panel-left-close, panel-left-open, pause, pencil, play, plug, plus, radio, refresh-cw, search, send, settings, shuffle, terminal, tiktok, trash, twitch, upload, user, users, x, youtube); Optional decorative glyph override. When omitted, semantic tones derive their status glyph; description has no glyph. No accessible label is added to the icon. (components[] · packages/ui/src/atoms/field-message/types.ts)
  - tone: enum (description, error, info, success, warning); Semantic text treatment; does not set control validity or a live-region role. Rich content is available only in the description tone, including when tone is omitted. (components[] · packages/ui/src/atoms/field-message/types.ts)
### Icon
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · AccessibleIcon
- Icon (components[] · packages/ui/src/atoms/icon/types.ts): One inline glyph from the closed system set; decorative unless a label names it.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - filled: boolean; Fills the glyph with currentColor in addition to its stroke, e.g. a solid play triangle. (components[] · packages/ui/src/atoms/icon/types.ts)
  - label: string; Accessible name for an informative icon, exposed through Radix AccessibleIcon. When omitted or empty, the icon is decorative and hidden from assistive technology. (components[] · packages/ui/src/atoms/icon/types.ts)
  - name: enum (alert, arrow-down, arrow-left, arrow-right, arrow-up-right, bell, bookmark, bot, calendar, check, chevron-down, circle-alert, circle-check, close, compass, copy, discord, download, external-link, flask, github, grip, hammer, inbox, info, instagram, keyboard, layout-grid, lightbulb, linkedin, log-out, menu, minus, palette, panel-left-close, panel-left-open, pause, pencil, play, plug, plus, radio, refresh-cw, search, send, settings, shuffle, terminal, tiktok, trash, twitch, upload, user, users, x, youtube); Glyph to draw from the closed 56-name system icon set. (components[] · packages/ui/src/atoms/icon/types.ts)
  - size: enum (lg, md, sm); Preset square size: sm 12.8px (size-4), md 16px (--icon-size), lg 22.4px (size-7). Containers needing other sizes pass a spacing-scale size-* utility in className, which wins over the preset. (components[] · packages/ui/src/atoms/icon/types.ts)
### IconButton
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Slot + AccessibleIcon
- IconButton (components[] · packages/ui/src/atoms/icon-button/types.ts): Icon-only native action or slotted link with a required, visually hidden accessible name.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - iconButtonVariants base: p-0 → --spacing-0
    - iconButtonVariants base: focus-visible:shadow-focus → --shadow-focus
    - iconButtonVariants base: forced-colors:focus-visible:outline-solid →
    - iconButtonVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - iconButtonVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - iconButtonVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - iconButtonVariants variant=ghost: rounded-md → --radius-md
    - iconButtonVariants variant=ghost: shadow-none → unresolved
    - iconButtonVariants variant=ghost: [&:not([data-disabled]):active:not(:focus-visible)]:shadow-btn-pressed → --shadow-btn-pressed
    - iconButtonVariants variant=outline: rounded-none → --radius-none
    - iconButtonVariants variant=outline: shadow-[var(--shadow-edge),var(--shadow-elev-1)] → --shadow-edge, --shadow-elev-1
    - iconButtonVariants variant=outline: [&:not([data-disabled]):hover:not(:focus-visible):not(:active)]:shadow-[var(--shadow-edge-strong),var(--shadow-elev-1),var(--shadow-glow-base)] → --shadow-edge-strong, --shadow-elev-1, --shadow-glow-base
    - iconButtonVariants variant=outline: [&:not([data-disabled]):active:not(:focus-visible)]:shadow-btn-pressed → --shadow-btn-pressed
    - iconButtonVariants variant=primary: rounded-md → --radius-md
    - iconButtonVariants variant=primary: shadow-btn-primary → --shadow-btn-primary
    - iconButtonVariants variant=primary: [&:not([data-disabled]):hover:not(:focus-visible):not(:active)]:shadow-btn-primary-hover → --shadow-btn-primary-hover
    - iconButtonVariants variant=primary: [&:not([data-disabled]):active:not(:focus-visible)]:shadow-btn-pressed → --shadow-btn-pressed
    - iconButtonVariants variant=secondary: rounded-md → --radius-md
    - iconButtonVariants variant=secondary: shadow-[var(--shadow-edge-strong),var(--shadow-elev-1)] → --shadow-edge-strong, --shadow-elev-1
    - iconButtonVariants variant=secondary: [&:not([data-disabled]):hover:not(:focus-visible):not(:active)]:shadow-[var(--shadow-edge-strong),var(--shadow-elev-1),var(--shadow-glow-base)] → --shadow-edge-strong, --shadow-elev-1, --shadow-glow-base
    - iconButtonVariants variant=secondary: [&:not([data-disabled]):active:not(:focus-visible)]:shadow-btn-pressed → --shadow-btn-pressed
  - asChild: boolean; Apply the control to one child through Radix Slot. Supply one empty anchor/router host that spreads props and forwards refs. The host must provide an unclipped positioning context, no competing ::after, overlay or stacking conflict, and no ancestor scaling. IconButton inserts its icon and hidden name. (components[] · packages/ui/src/atoms/icon-button/types.ts)
  - children: ReactElement<unknown, string \| JSXElementConstructor<any>>; Single host element when asChild is true; not visible label content. Omitted in native mode. (components[] · packages/ui/src/atoms/icon-button/types.ts)
  - icon: ReactElement<unknown, string \| JSXElementConstructor<any>>; One decorative Icon (without its own label) or SVG element, hidden from assistive technology. (components[] · packages/ui/src/atoms/icon-button/types.ts)
  - label: string; Clear, non-empty accessible name rendered as Radix visually hidden text, not aria-label. (components[] · packages/ui/src/atoms/icon-button/types.ts)
  - size: enum (lg, md, sm); Visible square: sm 25.6px, md 32px, lg 38.4px; glyph: sm 12.8px, otherwise 16px. Enabled controls have a centered 44.8px invisible square under default tokens for all pointers. Reserve an unclipped visible gap at least one spacing token above the sum of adjacent target outsets. Under default tokens use gap-7 for sm/sm, gap-6 for sm/md, gap-5 for sm/lg or md/md, gap-4 for md/lg and gap-3 for lg/lg. Local token overrides and ancestor transforms may reduce targets. ButtonGroup and Tabs scroll controls deliberately disable the extension. (components[] · packages/ui/src/atoms/icon-button/types.ts)
  - variant: enum (ghost, outline, primary, secondary); Visual treatment. Outline is the round treatment; it is the web social-row treatment used at lg. Every other treatment uses radius-md. Secondary alone retains the approved alpha-red-15 pressed background. (components[] · packages/ui/src/atoms/icon-button/types.ts)
### Illustration
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- Illustration (components[] · packages/ui/src/atoms/illustration/types.ts): Deterministic inline artwork based on the straight edges of the Stack and Flow mark.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - fit: enum (contain, cover); Show the full composition (contain) or crop it to fill (cover). When omitted, stack and cubes contain; frames, wall and flow cover. In Card media, stack and cubes always fit their drawing bounds with a small margin. (components[] · packages/ui/src/atoms/illustration/types.ts)
  - kind: enum (cubes, flow, frames, stack, wall); Geometry to draw: layered stack, stepped cubes, outlined frames, diagonal tile wall or flowing slashes. (components[] · packages/ui/src/atoms/illustration/types.ts)
  - label: string; Accessible name of meaningful artwork. Omit it or use whitespace for decorative artwork. (components[] · packages/ui/src/atoms/illustration/types.ts)
  - seed: number; Layout seed for cubes, wall and flow. Stack and frames ignore it. Non-finite values use the default. (components[] · packages/ui/src/atoms/illustration/types.ts)
### Input
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- Input (components[] · packages/ui/src/atoms/input/types.ts): Native text control with optional decorative slots; loading stays editable and announcements are consumer-owned.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - inputControlVariants base: rounded-md → --radius-md
    - inputControlVariants base: shadow-[var(--shadow-well)] → --shadow-well
    - inputControlVariants base: font-sans → --font-sans
    - inputControlVariants base: focus-visible:shadow-[var(--shadow-well),var(--shadow-focus)] → --shadow-well, --shadow-focus
    - inputControlVariants base: forced-colors:focus-visible:outline-solid →
    - inputControlVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - inputControlVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - inputControlVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - inputControlVariants size=md: px-3 → --spacing-3
    - inputControlVariants size=md: py-2 → --spacing-2
    - inputControlVariants size=md: text-body-default → --text-body-default
    - inputControlVariants size=sm: px-3 → --spacing-3
    - inputControlVariants size=sm: py-1.5 → --spacing
    - inputControlVariants size=sm: text-label-default → --text-label-default
    - inputControlVariants variant=code: font-mono → --font-mono
    - inputControlVariants variant=code: text-code → --text-code
    - inputControlVariants icon=true: pl-9 → --spacing
    - inputControlVariants loading=true: pr-9 → --spacing
    - inputControlVariants {"size":"sm","variant":"default"}: font-[var(--text-body-default--font-weight)] → --text-body-default--font-weight
  - icon: ReactNode; Optional decorative leading icon inside the well, hidden from assistive technology; its meaning must also exist in the accessible name. No icon is rendered when omitted. (components[] · packages/ui/src/atoms/input/types.ts)
  - loading: boolean; Show a decorative trailing Spinner and set aria-busy on the native input. The input stays editable unless disabled or readOnly; the consumer owns status announcements. (components[] · packages/ui/src/atoms/input/types.ts)
  - size: enum (md, sm); Control height preset: `md` 44px, `sm` 36px for toolbars and dialog footers. (components[] · packages/ui/src/atoms/input/types.ts)
  - type: enum (email, number, password, search, tel, text, url); Text-entry input type, narrowed from the native attribute. (components[] · packages/ui/src/atoms/input/types.ts)
  - variant: enum (code, default); Visual treatment; `code` uses the mono font on the darker well for code, URLs and commands. (components[] · packages/ui/src/atoms/input/types.ts)
### Kbd
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- Kbd (components[] · packages/ui/src/atoms/kbd/types.ts): One keyboard key or shortcut glyph; symbol keys may carry a spoken label.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - kbdVariants base: rounded-sm → --radius-sm
    - kbdVariants size=sm: px-1 → --spacing-1
    - kbdVariants size=sm: py-0 → --spacing-0
    - kbdVariants size=sm: font-sans → --font-sans
    - kbdVariants size=sm: text-label-default → --text-label-default
    - kbdVariants size=md: px-1.5 → --spacing
    - kbdVariants size=md: py-0.5 → --spacing
    - kbdVariants size=md: font-sans → --font-sans
    - kbdVariants size=md: text-label-default → --text-label-default
  - children: string; Short key text, for example `⌘K`, `Ctrl` or `Esc`. Plain text only; it never wraps. (components[] · packages/ui/src/atoms/kbd/types.ts)
  - label: string; Spoken key name for symbol keys, for example `Command K`. When set, the visible glyph is hidden from assistive technology and this name is read instead. When omitted or empty, the children are read as-is. (components[] · packages/ui/src/atoms/kbd/types.ts)
  - size: enum (md, sm); Keycap density. Use sm for tighter padding without shrinking the key text. (components[] · packages/ui/src/atoms/kbd/types.ts)
### Link
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Slot + VisuallyHidden
- Link (components[] · packages/ui/src/atoms/link/types.ts): Standalone navigation link with an optional decorative arrow and new-tab notice.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - linkVariants base: gap-2 → --spacing-2
    - linkVariants base: font-sans → --font-sans
    - linkVariants base: text-label-default → --text-label-default
    - linkVariants base: focus-visible:[box-shadow:var(--shadow-focus)] → --shadow-focus
    - linkVariants base: focus-visible:rounded-sm → --radius-sm
    - linkVariants base: forced-colors:focus-visible:outline-solid →
    - linkVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - linkVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - linkVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - linkVariants variant=plain: pb-0 → --spacing-0
    - linkVariants variant=underlined: pb-0 → --spacing-0
    - linkVariants variant=quiet: pb-0 → --spacing-0
  - arrow: boolean; Show the trailing decorative right arrow, independent of external. (components[] · packages/ui/src/atoms/link/types.ts)
  - asChild: boolean; Use the native anchor; href supplies its destination. Render onto one prop-spreading, ref-forwarding anchor child through Radix Slot. The child owns href and must preserve anchor navigation semantics. (components[] · packages/ui/src/atoms/link/types.ts)
  - children: ReactNode; Descriptive visible link text; exactly one anchor element when asChild is true. (components[] · packages/ui/src/atoms/link/types.ts)
  - external: boolean; Open in a new tab with safe rel tokens and a hidden notice; the arrow still points right. (components[] · packages/ui/src/atoms/link/types.ts)
  - href: string; Native destination, required unless asChild is true. Not available with asChild: the child supplies its destination. (components[] · packages/ui/src/atoms/link/types.ts)
  - newTabText: string; Localized screen-reader notice appended only when external is true. (components[] · packages/ui/src/atoms/link/types.ts)
  - variant: enum (plain, quiet, underlined); Appearance axis. plain is the default treatment: text in the link ink with a brand-coloured underline at rest that is removed on hover, where the arrow still moves. quiet is for links inside cards and footer navigation: neutral text with a brand-coloured underline at rest, removed on hover the same way; not for inline prose. `underlined` is deprecated: it is an alias that renders exactly like plain, kept so existing consumers do not break, and it will be removed in a later major. Omit the prop instead of requesting underlined. (components[] · packages/ui/src/atoms/link/types.ts)
### Logo
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- Logo (components[] · packages/ui/src/atoms/logo/types.ts): The Stack and Flow logo: the mark or the wordmark, as a named image or a named native link.
  - Copyable inline SVG (mark) · assets[] · packages/ui/src/atoms/logo/Logo.tsx, packages/ui/src/atoms/logo/useLogo.ts, packages/ui/src/atoms/logo/logo-artwork.ts, packages/ui/src/atoms/logo/types.ts · tokens: --logo-red
    Define these CSS custom properties from the token tables in the artboard. Wordmark is for canvas or surface backgrounds; use an appropriate accessible name or link.

```html
<svg role="img" aria-label="Stack and Flow" viewBox="0 0 255 358"><path fill="var(--logo-red)" d="M112.204 161L0 227.664V358L112.204 291.336V161Z"></path><path fill="var(--logo-red)" d="M125.669 0L56.5508 42.6435V126L125.669 83.3565V0Z"></path><path fill="var(--logo-red)" d="M254.927 41L157.982 98.5288V211L254.927 153.471V41Z"></path></svg>
```
  - Copyable inline SVG (wordmark) · assets[] · packages/ui/src/atoms/logo/Logo.tsx, packages/ui/src/atoms/logo/useLogo.ts, packages/ui/src/atoms/logo/logo-artwork.ts, packages/ui/src/atoms/logo/types.ts · tokens: --color-primitive-white, --logo-red
    Define these CSS custom properties from the token tables in the artboard. Wordmark is for canvas or surface backgrounds; use an appropriate accessible name or link.

```html
<svg role="img" aria-label="Stack and Flow" viewBox="0 0 2107 358"><path fill="var(--logo-red)" d="M112.204 161L0 227.664V358L112.204 291.336V161Z"></path><path fill="var(--logo-red)" d="M125.669 0L56.5508 42.6435V126L125.669 83.3565V0Z"></path><path fill="var(--logo-red)" d="M254.927 41L157.982 98.5288V211L254.927 153.471V41Z"></path><path fill="var(--color-primitive-white)" d="M435.788 272.64C422.094 272.64 409.961 270.213 399.388 265.36C388.814 260.507 380.494 253.4 374.428 244.04C368.534 234.507 365.588 222.98 365.588 209.46V202.96H393.408V209.46C393.408 222.287 397.221 231.907 404.848 238.32C412.648 244.733 422.961 247.94 435.788 247.94C448.788 247.94 458.581 245.253 465.168 239.88C471.754 234.333 475.048 227.227 475.048 218.56C475.048 212.84 473.488 208.16 470.368 204.52C467.248 200.88 462.828 198.02 457.108 195.94C451.388 193.687 444.541 191.607 436.568 189.7L426.948 187.36C415.334 184.587 405.194 181.207 396.528 177.22C388.034 173.06 381.448 167.6 376.768 160.84C372.088 154.08 369.748 145.413 369.748 134.84C369.748 124.093 372.348 114.907 377.548 107.28C382.921 99.6533 390.288 93.76 399.648 89.6C409.008 85.44 420.014 83.36 432.668 83.36C445.321 83.36 456.588 85.5267 466.468 89.86C476.521 94.1933 484.408 100.607 490.128 109.1C495.848 117.593 498.708 128.253 498.708 141.08V150.44H470.888V141.08C470.888 133.28 469.241 126.953 465.948 122.1C462.828 117.247 458.408 113.693 452.688 111.44C446.968 109.187 440.294 108.06 432.668 108.06C421.574 108.06 412.908 110.4 406.668 115.08C400.601 119.587 397.568 125.913 397.568 134.06C397.568 139.607 398.868 144.2 401.468 147.84C404.241 151.307 408.228 154.167 413.428 156.42C418.628 158.673 425.128 160.667 432.928 162.4L442.548 164.74C454.334 167.34 464.734 170.72 473.748 174.88C482.761 178.867 489.868 184.327 495.068 191.26C500.268 198.193 502.868 207.12 502.868 218.04C502.868 228.96 500.094 238.493 494.548 246.64C489.174 254.787 481.461 261.2 471.408 265.88C461.354 270.387 449.481 272.64 435.788 272.64ZM568.91 269V112.48H513.01V87H652.89V112.48H596.99V269H568.91ZM646.794 269L698.794 87H748.194L799.934 269H771.074L759.114 226.1H687.874L675.914 269H646.794ZM694.894 200.1H752.094L725.574 104.42H721.414L694.894 200.1ZM890.16 272.64C867.973 272.64 850.38 266.4 837.38 253.92C824.38 241.267 817.88 223.067 817.88 199.32V156.68C817.88 132.933 824.38 114.82 837.38 102.34C850.38 89.6867 867.973 83.36 890.16 83.36C912 83.36 928.813 89.4267 940.6 101.56C952.56 113.693 958.54 130.247 958.54 151.22V152.78H930.72V150.44C930.72 138.133 927.34 128.08 920.58 120.28C913.993 112.48 903.853 108.58 890.16 108.58C876.293 108.58 865.46 112.827 857.66 121.32C849.86 129.64 845.96 141.253 845.96 156.16V199.84C845.96 214.573 849.86 226.187 857.66 234.68C865.46 243.173 876.293 247.42 890.16 247.42C903.853 247.42 913.993 243.52 920.58 235.72C927.34 227.747 930.72 217.693 930.72 205.56V201.14H958.54V204.78C958.54 225.753 952.56 242.307 940.6 254.44C928.813 266.573 912 272.64 890.16 272.64ZM989.63 269V87H1017.71V162.66H1021.87L1089.73 87H1126.39L1044.23 176.7L1129.25 269H1091.55L1021.87 191.78H1017.71V269H989.63ZM1436.25 269V87H1548.57V112.48H1464.33V165H1541.81V190.48H1464.33V269H1436.25ZM1575.9 269V87H1603.98V243.52H1691.6V269H1575.9ZM1780.12 272.64C1757.76 272.64 1739.99 266.4 1726.82 253.92C1713.65 241.267 1707.06 223.067 1707.06 199.32V156.68C1707.06 132.933 1713.65 114.82 1726.82 102.34C1739.99 89.6867 1757.76 83.36 1780.12 83.36C1802.48 83.36 1820.25 89.6867 1833.42 102.34C1846.77 114.82 1853.44 132.933 1853.44 156.68V199.32C1853.44 223.067 1846.77 241.267 1833.42 253.92C1820.25 266.4 1802.48 272.64 1780.12 272.64ZM1780.12 247.42C1794.51 247.42 1805.6 243.26 1813.4 234.94C1821.2 226.447 1825.1 214.92 1825.1 200.36V155.64C1825.1 141.08 1821.2 129.64 1813.4 121.32C1805.6 112.827 1794.51 108.58 1780.12 108.58C1766.08 108.58 1755.07 112.827 1747.1 121.32C1739.13 129.64 1735.14 141.08 1735.14 155.64V200.36C1735.14 214.92 1739.13 226.447 1747.1 234.94C1755.07 243.26 1766.08 247.42 1780.12 247.42ZM1901.28 269L1874.5 87H1902.58L1924.42 250.02H1928.58L1956.66 87H2005.8L2033.88 250.02H2038.04L2059.62 87H2087.7L2060.92 269H2011.78L1983.18 103.64H1979.02L1950.68 269H1901.28Z"></path><path fill="var(--logo-red)" d="M1258.49 269C1247.74 269 1238.3 267.093 1230.15 263.28C1222.18 259.293 1215.94 253.66 1211.43 246.38C1206.92 238.927 1204.67 230.087 1204.67 219.86C1204.67 212.407 1205.97 205.907 1208.57 200.36C1211.34 194.813 1215.07 190.22 1219.75 186.58C1224.43 182.94 1229.63 180.253 1235.35 178.52V174.88C1226.68 172.28 1219.58 167.773 1214.03 161.36C1208.48 154.947 1205.71 146.453 1205.71 135.88C1205.71 125.307 1208.05 116.38 1212.73 109.1C1217.41 101.82 1223.74 96.36 1231.71 92.72C1239.86 88.9067 1249.13 87 1259.53 87H1287.87V114.04H1265.51C1257.71 114.04 1251.21 116.12 1246.01 120.28C1240.98 124.44 1238.47 130.593 1238.47 138.74C1238.47 144.46 1239.68 149.14 1242.11 152.78C1244.71 156.42 1248 159.107 1251.99 160.84C1256.15 162.573 1260.66 163.44 1265.51 163.44H1290.73V140.04H1323.49V163.44H1347.41V190.48H1323.49V269H1258.49ZM1264.47 241.96H1290.73V190.48H1264.47C1256.84 190.48 1250.43 192.647 1245.23 196.98C1240.03 201.313 1237.43 207.727 1237.43 216.22C1237.43 224.887 1240.12 231.387 1245.49 235.72C1251.04 239.88 1257.36 241.96 1264.47 241.96Z"></path></svg>
```
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - logoVariants base: rounded-sm → --radius-sm
    - logoVariants link=true: focus-visible:shadow-focus → --shadow-focus
  - href: string; Link destination. Renders a native `a` that forwards anchor attributes and events; client-router navigation is the consumer's (wrap an unlinked Logo instead). Absent in image mode: the root is a named `span` image, not focusable. Docgen merges this branch with the link branch, so both share the text directive (setting it selects link mode). (components[] · packages/ui/src/atoms/logo/types.ts)
  - label: string; Accessible name of the image or link, for example `Stack and Flow, home` for a home link. An empty or whitespace-only label also falls back to the default name. (components[] · packages/ui/src/atoms/logo/types.ts)
  - size: enum (lg, md, sm); Height preset on the spacing scale: sm 28.8px, md 32px, lg 35.2px. The width follows the artwork ratio. (components[] · packages/ui/src/atoms/logo/types.ts)
  - variant: enum (mark, wordmark); Artwork: the mark alone (`mark`) or the mark with the brand name (`wordmark`). Use the wordmark only on the canvas or surface backgrounds. (components[] · packages/ui/src/atoms/logo/types.ts)
### LogoBurst
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- LogoBurst (components[] · packages/ui/src/atoms/logo-burst/types.ts): The Stack and Flow mark springs into view and scatters as a decorative effect.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - burstRef: Ref<LogoBurstHandle>; Optional ref exposing burst() to a sibling control. The artwork does not take focus. (components[] · packages/ui/src/atoms/logo-burst/types.ts)
  - label: string; Accessible name of the mark. Omit it or use whitespace for a decorative mark. (components[] · packages/ui/src/atoms/logo-burst/types.ts)
### PhotoFrame
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · AspectRatio
- PhotoFrame (components[] · packages/ui/src/atoms/photo-frame/types.ts): Passive native figure with a reserved or host-sized image and one optional plain-text caption.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - photoFrameCaptionVariants placement=overlay: px-3 → --spacing-3
    - photoFrameLabelVariants base: font-display → --font-display
    - photoFrameLabelVariants base: text-label-eyebrow → --text-label-eyebrow
    - photoFrameLabelVariants placement=below: text-inherit → unresolved
    - photoFrameLabelVariants placement=overlay: px-3 → --spacing-3
    - photoFrameLabelVariants placement=overlay: py-1.5 → --spacing
    - photoFrameMediaVariants variant=framed: p-1.5 → --spacing
    - photoFrameRootVariants base: rounded-none → --radius-none
    - photoFrameRootVariants base: shadow-none → unresolved
    - photoFrameRootVariants caption=none: gap-0 → --spacing-0
    - photoFrameRootVariants caption=default: gap-3 → --spacing-3
    - photoFrameRootVariants caption=framed: gap-10 → --spacing-10
    - photoFrameViewportVariants variant=default: rounded-xl → --radius-xl
    - photoFrameViewportVariants variant=framed: rounded-lg → --radius-lg
    - surfaceVariants({         tone: frame === 'framed' ? 'surface-0' : 'surface-1',         elevation: 1,         padding: 'none',         radius: 'xl'       }) · packages/ui/src/atoms/photo-frame/usePhotoFrame.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'md' }) · packages/ui/src/atoms/photo-frame/usePhotoFrame.ts; see Surface anatomy
  - alt: string; Image alternative; use an explicit empty string for decorative media. (components[] · packages/ui/src/atoms/photo-frame/types.ts)
  - captionPlacement: enum (below, overlay); Place a nonblank caption below the media or over its logical lower edge on a readable backing. Long text wraps and can flow below the image. `auto`, reservations wider than 2:1, and unrecognised values keep the below layout. (components[] · packages/ui/src/atoms/photo-frame/types.ts)
  - fit: enum (contain, cover); Static image scaling inside the reserved viewport. `cover` fills and crops; `contain` shows the whole image and letterboxes the spare axis over the media Surface, without changing the reserved size. `focalPoint` still aligns the letterboxed image. Unrecognised values fall back to cover. (components[] · packages/ui/src/atoms/photo-frame/types.ts)
  - focalPoint: enum (bottom, center, left, left-bottom, left-top, right, right-bottom, right-top, top); Static cover alignment inside the viewport. Corners combine a horizontal and a vertical physical keyword, so the crop never mirrors. Unrecognised values fall back to center. (components[] · packages/ui/src/atoms/photo-frame/types.ts)
  - imageCaption: string; Optional plain caption; blank text omits the caption and its gap. (components[] · packages/ui/src/atoms/photo-frame/types.ts)
  - ratio: number \| PhotoFrameRatio; Reserved viewport proportion. `square` is 1, `portrait` is 4/5 and `landscape` is 4/3; `auto` reserves nothing, so the media fills the height the host layout gives the figure and the host owns that definite height. `auto` also stretches the figure itself (`h-full min-h-0`) so a grid, flex or block host can size it instead of the image's natural height. A number is the width divided by the height and is normalised by AspectRatio; unrepresentable numbers (zero, negative, NaN, infinite) fall back to a square. Unrecognised strings fall back to landscape. (components[] · packages/ui/src/atoms/photo-frame/types.ts)
  - src: string; Image resource; the caller supplies a non-empty source. (components[] · packages/ui/src/atoms/photo-frame/types.ts)
  - variant: enum (accented, default, framed); Material framing treatment. `framed` leans unless reduced motion is requested. `accented` stays level and adds a 2px closing line at rest. Unrecognised values fall back to default. (components[] · packages/ui/src/atoms/photo-frame/types.ts)
### ProgressBar
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Progress
- ProgressBar (components[] · packages/ui/src/atoms/progress-bar/types.ts): Passive horizontal progress in percent: a Radix Progress track with a scaled fill.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - progressBarFillVariants size=lg: rounded-none → --radius-none
    - progressBarFillVariants size=lg: shadow-edge-strong → --shadow-edge-strong
    - progressBarFillVariants customColor=true: forced-colors:shadow-none → unresolved
    - progressBarVariants size=lg: rounded-none → --radius-none
    - progressBarVariants size=lg: shadow-well → --shadow-well
    - progressBarVariants edge=true: rounded-none → --radius-none
    - progressBarVariants {"size":"sm","edge":"false"}: rounded-none → --radius-none
  - color: string; Opaque six-digit sRGB hex (#rrggbb, case-insensitive) for a flat fill in the default variant, in either size. Omitted or invalid colors preserve preset paint without a warning. Muted ignores color; forced colors use system paint for the custom fill. (components[] · packages/ui/src/atoms/progress-bar/types.ts)
  - edge: boolean; Pins the bar to the bottom edge of the nearest positioned, overflow-clipping ancestor, full width and without radius. Only available with the sm size. (components[] · packages/ui/src/atoms/progress-bar/types.ts)
  - label: string; Accessible name of the progressbar; never rendered visibly. When omitted, empty or whitespace-only, the bar is decorative and hidden from assistive technology, so the consumer must expose the progress as text. (components[] · packages/ui/src/atoms/progress-bar/types.ts)
  - size: enum (lg, sm); sm is a 2px hairline bar; lg is a 10px goal bar in a Material well. (components[] · packages/ui/src/atoms/progress-bar/types.ts)
  - value: number; Progress in percent. Finite values clamp to 0–100; non-finite values are indeterminate: no aria-valuenow, data-state="indeterminate" and an empty fill. (components[] · packages/ui/src/atoms/progress-bar/types.ts)
  - valueText: string; Text equivalent announced as aria-valuetext for finite values. When omitted, the Radix rounded percentage ("45%") is announced. (components[] · packages/ui/src/atoms/progress-bar/types.ts)
  - variant: enum (default, muted); Default paints the flat brand fill unless color is valid. Muted always paints a comparison series in fg-muted, ignoring color. (components[] · packages/ui/src/atoms/progress-bar/types.ts)
### PullQuote
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- PullQuote (components[] · packages/ui/src/atoms/pull-quote/types.ts): One editorial quotation with an optional source caption outside the quoted passage.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - pullQuoteSourceVariants base: font-sans → --font-sans
    - pullQuoteSourceVariants base: text-body-default → --text-body-default
    - pullQuoteVariants base: p-0 → --spacing-0
  - accent: string; Optional trailing emphasized run of the same quotation, inline for pull and block for display. Blank text renders no accent. No separator is inserted: supply the space in text. (components[] · packages/ui/src/atoms/pull-quote/types.ts)
  - source: string; Optional visible attribution or contextual caption rendered in a figcaption outside the quoted passage. Plain text only: never parsed into an author, work title or link. Blank text renders no caption. (components[] · packages/ui/src/atoms/pull-quote/types.ts)
  - text: string; Main quoted passage as plain text. Must contain non-whitespace content: blank text warns in development and renders nothing. Punctuation and whitespace are preserved; no quotation marks are inserted. (components[] · packages/ui/src/atoms/pull-quote/types.ts)
  - tone: enum (canvas, raised); Accent context: raised on surface-1…3 or overlay hosts. Only the accent color changes. (components[] · packages/ui/src/atoms/pull-quote/types.ts)
  - variant: enum (display, pull); Quote presentation. Both variants keep blockquote semantics; display never creates a heading. (components[] · packages/ui/src/atoms/pull-quote/types.ts)
### RadioGroup
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · RadioGroup
- RadioGroup (components[] · packages/ui/src/atoms/radio-group/types.ts): Exclusive choice among a short list of text options over Radix RadioGroup.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - radioGroupIndicatorVariants base: rounded-full → --radius-full
    - radioGroupItemVariants base: p-0 → --spacing-0
    - radioGroupItemVariants base: rounded-full → --radius-full
    - radioGroupItemVariants base: focus-visible:shadow-[var(--shadow-focus)] → --shadow-focus
    - radioGroupItemVariants base: forced-colors:focus-visible:shadow-none → unresolved
    - radioGroupItemVariants base: forced-colors:focus-visible:outline-solid →
    - radioGroupItemVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - radioGroupItemVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - radioGroupItemVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - radioGroupRootVariants orientation=vertical: gap-1 → --spacing-1
    - radioGroupRootVariants orientation=horizontal: gap-x-6 → --spacing-6
    - radioGroupRootVariants orientation=horizontal: gap-y-1 → --spacing-1
    - radioGroupRowVariants base: gap-2 → --spacing-2
    - radioGroupRowVariants base: font-sans → --font-sans
    - radioGroupRowVariants base: text-label-default → --text-label-default
  - defaultValue: string; Initial selected value when uncontrolled. Nothing is selected when omitted. (components[] · packages/ui/src/atoms/radio-group/types.ts)
  - disabled: boolean; Disables every option: none can be focused or selected and every row dims to 45% opacity. (components[] · packages/ui/src/atoms/radio-group/types.ts)
  - label: string; Accessible name of the group, applied as its aria-label. A consumer aria-labelledby, for example a Field legend, takes precedence. (components[] · packages/ui/src/atoms/radio-group/types.ts)
  - name: string; Form field name submitted with the checked value through hidden radio inputs. No field is submitted when omitted. (components[] · packages/ui/src/atoms/radio-group/types.ts)
  - onValueChange: ((value: string) => void); Called with the newly selected value after user interaction only. (components[] · packages/ui/src/atoms/radio-group/types.ts)
  - options: RadioGroupOption[]; Options rendered in order as a radio and its visible label. Values must be unique. (components[] · packages/ui/src/atoms/radio-group/types.ts)
  - orientation: enum (horizontal, vertical); Layout and arrow-key axis: a column navigated with Up/Down or a wrapping row navigated with Left/Right. (components[] · packages/ui/src/atoms/radio-group/types.ts)
  - required: boolean; Requires a selection for form validity and sets aria-required on the group. (components[] · packages/ui/src/atoms/radio-group/types.ts)
  - value: string; Controlled selected value. When omitted the group is uncontrolled; a value that matches no option checks nothing. (components[] · packages/ui/src/atoms/radio-group/types.ts)
### SearchTrigger
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- SearchTrigger (components[] · packages/ui/src/atoms/search-trigger/types.ts): Native search launcher: decorative icon, visible label and an optional passive shortcut hint.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - searchTriggerVariants base: gap-3 → --spacing-3
    - searchTriggerVariants base: ps-3 → --spacing-3
    - searchTriggerVariants base: pe-2 → --spacing-2
    - searchTriggerVariants base: py-0 → --spacing-0
    - searchTriggerVariants base: font-sans → --font-sans
    - searchTriggerVariants base: text-label-default → --text-label-default
    - searchTriggerVariants base: font-[var(--text-body-default--font-weight)] → --text-body-default--font-weight
    - searchTriggerVariants base: focus-visible:shadow-focus → --shadow-focus
    - searchTriggerVariants base: forced-colors:focus-visible:outline-solid →
    - searchTriggerVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - searchTriggerVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - searchTriggerVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - searchTriggerVariants compact=true: p-0 → --spacing-0
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/atoms/search-trigger/useSearchTrigger.ts; see Surface anatomy
  - compact: boolean; Show only the search icon without changing the accessible name. (components[] · packages/ui/src/atoms/search-trigger/types.ts)
  - label: string; Visible search label and accessible button name, also used in compact mode. A supplied value must be non-empty. (components[] · packages/ui/src/atoms/search-trigger/types.ts)
  - shortcut: string; Display-only keyboard hint shown in a decorative Kbd. Omitted unless the host supplies a real binding; whitespace-only text is omitted too. It never registers a shortcut. (components[] · packages/ui/src/atoms/search-trigger/types.ts)
### Select
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Select
- Select (components[] · packages/ui/src/atoms/select/types.ts): A data-driven single-choice control; Radix owns keyboard, focus, ARIA and form wiring.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - selectContentVariants base: p-2 → --spacing-2
    - selectContentVariants base: rounded-lg → --radius-lg
    - selectContentVariants base: shadow-[var(--shadow-edge-strong),var(--shadow-elev-3)] → --shadow-edge-strong, --shadow-elev-3
    - selectItemVariants base: gap-3 → --spacing-3
    - selectItemVariants base: rounded-md → --radius-md
    - selectItemVariants base: px-3 → --spacing-3
    - selectItemVariants base: py-2 → --spacing-2
    - selectItemVariants base: pr-8 → --spacing-8
    - selectItemVariants base: font-sans → --font-sans
    - selectItemVariants base: text-body-default → --text-body-default
    - selectItemVariants base: forced-colors:focus-visible:outline-solid →
    - selectItemVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - selectItemVariants base: forced-colors:focus-visible:-outline-offset-(--focus-width) → --focus-width
    - selectItemVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - selectTriggerVariants base: shadow-[var(--shadow-well)] → --shadow-well
    - selectTriggerVariants base: rounded-md → --radius-md
    - selectTriggerVariants base: font-sans → --font-sans
    - selectTriggerVariants base: text-left → unresolved
    - selectTriggerVariants base: focus-visible:shadow-[var(--shadow-well),var(--shadow-focus)] → --shadow-well, --shadow-focus
    - selectTriggerVariants base: data-[state=open]:shadow-[var(--shadow-well),var(--shadow-focus)] → --shadow-well, --shadow-focus
    - selectTriggerVariants base: forced-colors:focus-visible:outline-solid →
    - selectTriggerVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - selectTriggerVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - selectTriggerVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - selectTriggerVariants size=md: pl-3 → --spacing-3
    - selectTriggerVariants size=md: pr-10 → --spacing-10
    - selectTriggerVariants size=md: py-2 → --spacing-2
    - selectTriggerVariants size=md: text-body-default → --text-body-default
    - selectTriggerVariants size=sm: pl-3 → --spacing-3
    - selectTriggerVariants size=sm: pr-10 → --spacing-10
    - selectTriggerVariants size=sm: py-1.5 → --spacing
    - selectTriggerVariants size=sm: text-label-default → --text-label-default
    - selectTriggerVariants size=sm: font-(weight:--text-body-default--font-weight) → --text-body-default--font-weight
  - defaultValue: string; Initial uncontrolled value; omitted means no selection. (components[] · packages/ui/src/atoms/select/types.ts)
  - disabled: boolean; Native-equivalent disabled state for the trigger and hidden select. (components[] · packages/ui/src/atoms/select/types.ts)
  - name: string; Native-equivalent form field name, routed to the Radix hidden select. (components[] · packages/ui/src/atoms/select/types.ts)
  - onValueChange: ((value: string) => void); Called on user selection, not incoming prop updates. (components[] · packages/ui/src/atoms/select/types.ts)
  - options: SelectOption[]; Options in display order; each value must be a non-empty unique string. (components[] · packages/ui/src/atoms/select/types.ts)
  - placeholder: string; Text shown without a selection; never the accessible name. Omitted means an empty value area. (components[] · packages/ui/src/atoms/select/types.ts)
  - required: boolean; Native-equivalent required selection for form participation. (components[] · packages/ui/src/atoms/select/types.ts)
  - size: enum (md, sm); Trigger height: md 44px or sm 36px. Content sizing is unchanged. (components[] · packages/ui/src/atoms/select/types.ts)
  - value: string; Controlled selected value; omitted for uncontrolled use. (components[] · packages/ui/src/atoms/select/types.ts)
### Slider
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Slider
- Slider (components[] · packages/ui/src/atoms/slider/types.ts): Single-value horizontal range control over Radix Slider: flat track, selected range, rhombus thumb.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - sliderThumbVariants base: focus-visible:shadow-[var(--shadow-focus)] → --shadow-focus
    - sliderThumbVariants base: forced-colors:focus-visible:shadow-none → unresolved
    - sliderThumbVariants base: forced-colors:focus-visible:outline-solid →
    - sliderThumbVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - sliderThumbVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - sliderThumbVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
  - defaultValue: number; Initial value when uncontrolled, clamped to [min, max]. Falls back to min when omitted. (components[] · packages/ui/src/atoms/slider/types.ts)
  - disabled: boolean; Blocks keyboard and pointer changes, removes the thumb from the Tab order and dims the slider. (components[] · packages/ui/src/atoms/slider/types.ts)
  - label: string; Accessible name of the thumb. When a Field renders a visible label it passes the same text. (components[] · packages/ui/src/atoms/slider/types.ts)
  - max: number; Upper bound. (components[] · packages/ui/src/atoms/slider/types.ts)
  - min: number; Lower bound. (components[] · packages/ui/src/atoms/slider/types.ts)
  - name: string; Form field name; inside a form a hidden input submits the current value. Nothing is submitted when omitted. (components[] · packages/ui/src/atoms/slider/types.ts)
  - onValueChange: ((value: number) => void); Called with the new value while the user changes it; never for incoming prop updates. (components[] · packages/ui/src/atoms/slider/types.ts)
  - onValueCommit: ((value: number) => void); Called with the final value when the user ends an interaction: pointer release or each keyboard step. (components[] · packages/ui/src/atoms/slider/types.ts)
  - step: number; Step between values; Page keys and Shift+arrows move ten steps. (components[] · packages/ui/src/atoms/slider/types.ts)
  - value: number; Controlled value, rendered clamped to [min, max]. When omitted the slider is uncontrolled. (components[] · packages/ui/src/atoms/slider/types.ts)
  - valueText: ((value: number) => string); Formats the current value as the thumb's aria-valuetext. When omitted, or when it returns an empty string, assistive technology announces the number. (components[] · packages/ui/src/atoms/slider/types.ts)
### Spinner
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- Spinner (components[] · packages/ui/src/atoms/spinner/types.ts): Indeterminate activity indicator: a rotating open arc with an optional status label.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - label: string; Non-empty status text read by assistive technology; makes the root a polite status region. When omitted, empty or whitespace-only, the spinner is decorative and hidden from assistive technology, for hosts that own their busy state (for example a loading Button). (components[] · packages/ui/src/atoms/spinner/types.ts)
  - size: enum (lg, md, sm); Icon-scale square: sm 12.8px (size-4), md 16px (--icon-size), lg 22.4px (size-7). (components[] · packages/ui/src/atoms/spinner/types.ts)
### Stat
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- Stat (components[] · packages/ui/src/atoms/stat/types.ts): One live figure with its visible label and optional context line, named as a group.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - statDeltaVariants base: font-sans → --font-sans
    - statDeltaVariants base: text-label-default → --text-label-default
    - statLabelVariants base: font-display → --font-display
    - statLabelVariants base: text-meta → --text-meta
    - statValueVariants base: font-display → --font-display
    - statValueVariants size=md: text-display-stat → --text-display-stat
    - statValueVariants size=sm: text-display-stat-sm → --text-display-stat-sm
    - statVariants base: rounded-lg → --radius-lg
    - statVariants base: shadow-[var(--shadow-edge),var(--shadow-elev-1)] → --shadow-edge, --shadow-elev-1
    - statVariants base: data-[state=highlighted]:shadow-[var(--shadow-edge),var(--shadow-glow-base)] → --shadow-edge, --shadow-glow-base
    - statVariants size=md: gap-1.5 → --spacing
    - statVariants size=md: px-4 → --spacing-4
    - statVariants size=md: py-3 → --spacing-3
    - statVariants size=sm: gap-1 → --spacing-1
    - statVariants size=sm: px-3 → --spacing-3
    - statVariants size=sm: py-2.5 → --spacing
  - delta: string; Short context under the figure, such as the latest change or why there is no data. When omitted, no delta element is rendered. (components[] · packages/ui/src/atoms/stat/types.ts)
  - highlighted: boolean; Brief emphasis after a change: brand border and glow. The consumer starts and ends it and keeps one highlighted Stat at a time; the component never starts timers. (components[] · packages/ui/src/atoms/stat/types.ts)
  - label: string; Visible label of what is counted; it is also the accessible name of the group. (components[] · packages/ui/src/atoms/stat/types.ts)
  - size: enum (md, sm); Figure scale: `md` 36px, `sm` 28px with tighter padding and gap. (components[] · packages/ui/src/atoms/stat/types.ts)
  - unavailableText: string; Accessible replacement for the em dash, used only when `value` is `null`. (components[] · packages/ui/src/atoms/stat/types.ts)
  - value: string \| number \| null; The figure. Numbers render as `String(value)` and strings render as given, so the consumer owns locale formatting. `null` means no data: a muted em dash hidden from assistive technology plus the readable `unavailableText`; it never renders 0. (components[] · packages/ui/src/atoms/stat/types.ts)
### StatusDot
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- StatusDot (components[] · packages/ui/src/atoms/status-dot/types.ts): Decorative dot that reinforces a module/service condition or a live signal beside its text.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - statusDotVariants base: rounded-none → --radius-none
    - statusDotVariants state=live: shadow-glow-hot → --shadow-glow-hot
    - statusDotVariants state=standby: shadow-glow-hot → --shadow-glow-hot
  - pulse: boolean; Animates the live/standby pulse. It has no effect on status states, and reduced-motion preferences always render the dot static. (components[] · packages/ui/src/atoms/status-dot/types.ts)
  - state: enum (error, idle, live, running, standby, stopped, warning); Condition the dot represents, selected by the consumer. Status states (running, idle, warning, error, stopped) are 8px ringed dots; signal states (live, standby) are 10px flat markers. (components[] · packages/ui/src/atoms/status-dot/types.ts)
### StepMeter
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- StepMeter (components[] · packages/ui/src/atoms/step-meter/types.ts): Passive named image of a coarse stepped level; the consumer owns the level and its wording.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - stepMeterVariants base: gap-1 → --spacing-1
  - label: string; Accessible name of the image, never rendered visibly. State the level in words (for example "High progress") so it stands alone when a screen reader reaches it. The wording and language are the consumer's: there is no built-in text and no default. A blank or non-string label warns in development and renders nothing. (components[] · packages/ui/src/atoms/step-meter/types.ts)
  - steps: number; Total number of steps, an integer from 1 to 10. Anything else (non-integer, below 1, above 10, non-finite or non-numeric) falls back to 4 without a warning. (components[] · packages/ui/src/atoms/step-meter/types.ts)
  - value: number; Number of filled steps, counted from the inline start. A finite number is floored to an integer and clamped to 0 through steps, so the level is never overstated. NaN, an infinite or a non-numeric value warns in development and renders nothing. (components[] · packages/ui/src/atoms/step-meter/types.ts)
### Switch
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Switch
- Switch (components[] · packages/ui/src/atoms/switch/types.ts): On/off setting with immediate effect over Radix Switch; the ref targets the root button.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - switchThumbVariants base: rounded-full → --radius-full
    - switchVariants base: p-0 → --spacing-0
    - switchVariants base: rounded-full → --radius-full
    - switchVariants base: focus-visible:shadow-[var(--shadow-focus)] → --shadow-focus
    - switchVariants base: forced-colors:focus-visible:shadow-none → unresolved
    - switchVariants base: forced-colors:focus-visible:outline-solid →
    - switchVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - switchVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - switchVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
  - checked: boolean; Controlled on/off state. When omitted the switch is uncontrolled and starts from defaultChecked. (components[] · packages/ui/src/atoms/switch/types.ts)
  - defaultChecked: boolean; Initial on/off state when uncontrolled. (components[] · packages/ui/src/atoms/switch/types.ts)
  - disabled: boolean; Removes the switch from the Tab order and blocks toggling; dims it to 45% opacity. (components[] · packages/ui/src/atoms/switch/types.ts)
  - name: string; Form field name submitted with the value while the switch is on. No field is submitted when omitted. (components[] · packages/ui/src/atoms/switch/types.ts)
  - onCheckedChange: ((checked: boolean) => void); Called with the next state when the user toggles the switch; apply the immediate effect here. (components[] · packages/ui/src/atoms/switch/types.ts)
  - required: boolean; Marks the switch as required for form validation. (components[] · packages/ui/src/atoms/switch/types.ts)
  - size: enum (lg, md, sm); Track and thumb size preset. Invalid values use md. The host owns the 44px touch target at every size. (components[] · packages/ui/src/atoms/switch/types.ts)
  - value: string; Value submitted with the form while the switch is on. (components[] · packages/ui/src/atoms/switch/types.ts)
### Textarea
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · —
- Textarea (components[] · packages/ui/src/atoms/textarea/types.ts): Bare multi-line plain-text control; the ref targets the native textarea.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - textareaVariants base: rounded-md → --radius-md
    - textareaVariants base: forced-colors:focus-visible:outline-solid →
    - textareaVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - textareaVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - textareaVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - textareaVariants variant=default: px-3 → --spacing-3
    - textareaVariants variant=default: py-2 → --spacing-2
    - textareaVariants variant=default: shadow-[var(--shadow-well)] → --shadow-well
    - textareaVariants variant=default: focus-visible:shadow-[var(--shadow-well),var(--shadow-focus)] → --shadow-well, --shadow-focus
    - textareaVariants variant=default: font-sans → --font-sans
    - textareaVariants variant=default: text-body-default → --text-body-default
    - textareaVariants variant=code: px-3 → --spacing-3
    - textareaVariants variant=code: py-2 → --spacing-2
    - textareaVariants variant=code: shadow-[var(--shadow-well)] → --shadow-well
    - textareaVariants variant=code: focus-visible:shadow-[var(--shadow-well),var(--shadow-focus)] → --shadow-well, --shadow-focus
    - textareaVariants variant=code: font-mono → --font-mono
    - textareaVariants variant=code: text-code → --text-code
    - textareaVariants variant=prose: p-5 → --spacing-5
    - textareaVariants variant=prose: font-sans → --font-sans
    - textareaVariants variant=prose: text-body-default → --text-body-default
    - textareaVariants variant=prose: shadow-[var(--shadow-edge),var(--shadow-elev-1)] → --shadow-edge, --shadow-elev-1
    - textareaVariants variant=prose: focus-visible:shadow-[var(--shadow-edge),var(--shadow-elev-1),var(--shadow-glow-base),var(--shadow-focus)] → --shadow-edge, --shadow-elev-1, --shadow-glow-base, --shadow-focus
  - variant: enum (code, default, prose); Visual treatment: `default` well for general text, `code` mono well for CSS, URLs and commands, `prose` raised sheet for long-form drafts. (components[] · packages/ui/src/atoms/textarea/types.ts)
### Toggle
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Toggle + AccessibleIcon
- Toggle (components[] · packages/ui/src/atoms/toggle/types.ts): A Radix pressed button with visible text or a separately named decorative icon.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - toggleVariants base: py-0 → --spacing-0
    - toggleVariants base: rounded-md → --radius-md
    - toggleVariants base: [box-shadow:none] → unresolved
    - toggleVariants base: font-sans → --font-sans
    - toggleVariants base: text-label-default → --text-label-default
    - toggleVariants base: text-center → unresolved
    - toggleVariants base: gap-2 → --spacing-2
    - toggleVariants base: data-[state=on]:[box-shadow:var(--shadow-edge-strong),var(--shadow-elev-1)] → --shadow-edge-strong, --shadow-elev-1
    - toggleVariants base: focus-visible:[box-shadow:var(--shadow-focus)] → --shadow-focus
    - toggleVariants base: data-[state=on]:focus-visible:[box-shadow:var(--shadow-focus)] → --shadow-focus
    - toggleVariants base: forced-colors:focus-visible:outline-solid →
    - toggleVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - toggleVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - toggleVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - toggleVariants size=sm: px-2 → --spacing-2
    - toggleVariants size=md: px-3 → --spacing-3
    - toggleVariants size=lg: px-3 → --spacing-3
    - toggleVariants iconOnly=true: p-0 → --spacing-0
  - children: ReactNode; Visible short text naming the condition; keep the name constant while toggling. No visible text in the icon-only form. (components[] · packages/ui/src/atoms/toggle/types.ts)
  - defaultPressed: boolean; Initial pressed state when uncontrolled. (components[] · packages/ui/src/atoms/toggle/types.ts)
  - icon: ReactElement<unknown, string \| JSXElementConstructor<any>>; Optional leading decorative glyph; omitted when absent. Required decorative glyph in the icon-only form, named separately by label. (components[] · packages/ui/src/atoms/toggle/types.ts)
  - label: string; Not used with visible text; the text supplies the accessible name. Required non-empty accessible name describing the condition, not its next action. (components[] · packages/ui/src/atoms/toggle/types.ts)
  - onPressedChange: ((pressed: boolean) => void); Called with the next boolean after user activation. (components[] · packages/ui/src/atoms/toggle/types.ts)
  - pressed: boolean; Controlled pressed state; uncontrolled when absent. Incoming updates emit no event. (components[] · packages/ui/src/atoms/toggle/types.ts)
  - size: enum (lg, md, sm); Control height: sm 32px, md 40px, lg 48px. Icon-only controls are square. (components[] · packages/ui/src/atoms/toggle/types.ts)
### Tooltip
catalog[] · docs/catalog.json · @stack-and-flow/ui · atom · Tooltip
- Tooltip (components[] · packages/ui/src/atoms/tooltip/types.ts): Supplementary hover/focus text for one trigger, with its own provider and a portaled overlay bubble.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - tooltipVariants base: px-2 → --spacing-2
    - tooltipVariants base: py-1 → --spacing-1
    - tooltipVariants base: rounded-sm → --radius-sm
    - tooltipVariants base: shadow-[var(--shadow-edge-strong),var(--shadow-elev-3)] → --shadow-edge-strong, --shadow-elev-3
    - tooltipVariants base: text-label-default → --text-label-default
    - tooltipVariants base: font-sans → --font-sans
  - children: ReactElement<unknown, string \| JSXElementConstructor<any>>; Exactly one focusable trigger element, rendered as the Radix trigger through `asChild`. It must forward refs, spread props and keep its own accessible name. (components[] · packages/ui/src/atoms/tooltip/types.ts)
  - className: string; Layout-safe classes merged last onto the bubble, for example `text-center` for multi-line text. Appearance overrides are unsupported. (components[] · packages/ui/src/atoms/tooltip/types.ts)
  - content: string; Supplementary plain text shown in the bubble and announced as the trigger's description. Not interactive, not rich content and never the trigger's accessible name. (components[] · packages/ui/src/atoms/tooltip/types.ts)
  - side: enum (bottom, left, right, top); Preferred side of the trigger; Radix flips to the opposite side when there is no room. (components[] · packages/ui/src/atoms/tooltip/types.ts)
### AspectRatio
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · AspectRatio
- AspectRatio (components[] · packages/ui/src/primitives/aspect-ratio/types.ts): Reserves responsive proportions without adding paint, clipping or media semantics.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - ratio: number; Width divided by height. Non-positive, non-finite or unrepresentable reciprocal percentages fall back to a square. The parent owns width. (components[] · packages/ui/src/primitives/aspect-ratio/types.ts)
### BorderTrace
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · Slot
- BorderTrace (components[] · packages/ui/src/primitives/border-trace/types.ts): Decorate a border without creating a tab stop or intercepting the target.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - active: boolean; Starts a bounded orbit on activation. Set false to stop early or to disable the automatic viewport run. Toggling back to true starts a fresh orbit. Ignored in close mode. (components[] · packages/ui/src/primitives/border-trace/types.ts)
  - asChild: boolean; Place the trace inside one prop-spreading, ref-forwarding child rather than a div. Place the trace inside one prop-spreading, ref-forwarding child that accepts children. (components[] · packages/ui/src/primitives/border-trace/types.ts)
  - children: ReactNode \| ReactElement<unknown, string \| JSXElementConstructor<any>>; Content of the default div. The element that receives the trace without any surrounding elements. (components[] · packages/ui/src/primitives/border-trace/types.ts)
  - mode: enum (close, orbit); Close draws two converging paths on hover or keyboard focus; orbit follows the edge. (components[] · packages/ui/src/primitives/border-trace/types.ts)
  - particles: boolean; Emit particles from the line heads and the close impact. (components[] · packages/ui/src/primitives/border-trace/types.ts)
  - ref: ((instance: HTMLDivElement \| null) => void \| (() => VoidOrUndefinedOnly)) \| RefObject<HTMLDivElement \| null> \| ((instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly)) \| RefObject<...> \| null; Ref to the default div. Ref to the decorated HTMLElement. (components[] · packages/ui/src/primitives/border-trace/types.ts)
  - turns: number; Turn count per orbit. Nonpositive values skip the run, positive values below three use two turns, and other values use three. (components[] · packages/ui/src/primitives/border-trace/types.ts)
### Divider
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · Separator
- Divider (components[] · packages/ui/src/primitives/divider/types.ts): A passive brand rule with explicit decorative or semantic separation.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - dividerVariants base: p-0 → --spacing-0
  - decorative: boolean; Whether the rule is decoration rather than a meaningful content boundary. Changes semantics only, never paint. Set false for a semantic separator. (components[] · packages/ui/src/primitives/divider/types.ts)
  - orientation: enum (horizontal, vertical); Rule axis, shared with Radix semantic orientation. Horizontal fades physically left to right, including in RTL. Parent layout supplies the available horizontal length. (components[] · packages/ui/src/primitives/divider/types.ts)
### Grid / GridItem
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · Slot
- Grid (components[] · packages/ui/src/primitives/grid/types.ts): Equal-width column grid with token gaps, an opt-in one-column collapse and no paint.
  - GridItem: Places one child of a Grid by column span and row span, with a zero minimum width so long content cannot widen its track. A passive layout with no public ref; an asChild child keeps its own ref through Slot. (components[].parts · packages/ui/src/primitives/grid/Grid.tsx)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - gridVariants gap=0: gap-0 → --spacing-0
    - gridVariants gap=1: gap-1 → --spacing-1
    - gridVariants gap=2: gap-2 → --spacing-2
    - gridVariants gap=3: gap-3 → --spacing-3
    - gridVariants gap=4: gap-4 → --spacing-4
    - gridVariants gap=5: gap-5 → --spacing-5
    - gridVariants gap=6: gap-6 → --spacing-6
    - gridVariants gap=7: gap-7 → --spacing-7
    - gridVariants gap=8: gap-8 → --spacing-8
    - gridVariants gap=10: gap-10 → --spacing-10
    - gridVariants gap=12: gap-12 → --spacing-12
    - gridVariants gap=14: gap-14 → --spacing-14
    - gridVariants gap=16: gap-16 → --spacing-16
    - gridVariants gap=20: gap-20 → --spacing-20
    - gridVariants gap=24: gap-24 → --spacing-24
  - alignItems: enum (baseline, center, end, start, stretch); Cross-axis alignment of each item inside its grid area. (components[] · packages/ui/src/primitives/grid/types.ts)
  - asChild: boolean; Merge the grid onto its single child element through Slot instead of rendering a div. (components[] · packages/ui/src/primitives/grid/types.ts)
  - collapseBelow: enum (860, 1080); Viewport width in CSS pixels at and below which, inclusive, the grid becomes one column and each direct child's column and row placement resets to automatic. Above it nothing changes. When omitted the grid never collapses. The threshold follows the viewport, not the width of the grid. (components[] · packages/ui/src/primitives/grid/types.ts)
  - columnCount: enum (1, 2, 3, 4, 12); Number of equal-width columns, drawn as `repeat(N, minmax(0, 1fr))`: a track may shrink below the minimum width of its content. (components[] · packages/ui/src/primitives/grid/types.ts)
  - gap: enum (0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24); Token-key gap between rows and between columns. (components[] · packages/ui/src/primitives/grid/types.ts)
- GridItem (components[] · packages/ui/src/primitives/grid/types.ts): Places one child of a Grid by column span and row span, with a zero minimum width so long content cannot widen its track.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - asChild: boolean; Merge the placement onto its single child element through Slot instead of rendering a div. (components[] · packages/ui/src/primitives/grid/types.ts)
  - rowSpan: enum (1, 2, 3, 4); Number of rows the item spans in the automatic flow. When omitted the item takes one row. (components[] · packages/ui/src/primitives/grid/types.ts)
  - span: enum (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12); Number of columns the item spans. Keep it at or below the grid's `columnCount`: a larger span adds implicit columns. When omitted the item takes one column. (components[] · packages/ui/src/primitives/grid/types.ts)
### Label
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · Label
- Label (components[] · packages/ui/src/primitives/label/types.ts): Native label with token-backed typography for field and choice pairings.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - labelVariants base: font-sans → --font-sans
    - labelVariants base: text-label-default → --text-label-default
    - labelVariants variant=choice: font-[var(--text-body-default--font-weight)] → --text-body-default--font-weight
  - children: ReactNode; Required visible label text. (components[] · packages/ui/src/primitives/label/types.ts)
  - variant: enum (choice, field); Visual treatment: field pairs with form controls, choice precedes checkbox-like controls. (components[] · packages/ui/src/primitives/label/types.ts)
### Particles
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · Slot
- Particles (components[] · packages/ui/src/primitives/particles/types.ts): Give an existing control a decorative perimeter burst without changing its semantics.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - asChild: boolean; Decorate one prop-spreading, ref-forwarding child instead of rendering a div. (components[] · packages/ui/src/primitives/particles/types.ts)
  - children: ReactNode \| ReactElement<unknown, string \| JSXElementConstructor<any>>; Content of the default div. The element that emits the burst on click. Give actionable children their native semantics. (components[] · packages/ui/src/primitives/particles/types.ts)
  - ref: ((instance: HTMLDivElement \| null) => void \| (() => VoidOrUndefinedOnly)) \| RefObject<HTMLDivElement \| null> \| ((instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly)) \| RefObject<...> \| null; Ref to the default div. Ref to the decorated HTMLElement. (components[] · packages/ui/src/primitives/particles/types.ts)
### Portal
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · Portal
- Portal (components[] · packages/ui/src/primitives/portal/types.ts): Renders an unstyled div outside the DOM tree without changing React context or events.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - children: ReactNode; Layered content to render out of tree. The property is required, but ReactNode may be empty. (components[] · packages/ui/src/primitives/portal/types.ts)
  - container: Element \| DocumentFragment \| null; Ready client-side mount node. Absent or null uses document.body after mounting. To wait for a node, render Portal conditionally; null does not defer mounting. Do not supply a DOM container during server rendering. (components[] · packages/ui/src/primitives/portal/types.ts)
### Pressable
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · native button / Slot
- Pressable (components[] · packages/ui/src/primitives/pressable/types.ts): Content-sized native action or slotted host with a required name and no surface paint.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - pressableVariants base: p-0 → --spacing-0
    - pressableVariants base: shadow-none → unresolved
    - pressableVariants base: text-inherit → unresolved
    - pressableVariants base: focus-visible:[box-shadow:var(--shadow-focus)] → --shadow-focus
    - pressableVariants base: forced-colors:focus-visible:outline-solid →
    - pressableVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - pressableVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - pressableVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - pressableVariants radius=md: rounded-md → --radius-md
    - pressableVariants radius=full: rounded-full → --radius-full
  - asChild: boolean; Merge onto one compatible host through Radix Slot instead of rendering a native button. (components[] · packages/ui/src/primitives/pressable/types.ts)
  - children: ReactNode \| ReactElement<unknown, string \| JSXElementConstructor<any>>; Phrasing content without nested controls or tab stops; sizes the button. One keyboard-operable host, such as a button or link, that spreads props and forwards its ref. (components[] · packages/ui/src/primitives/pressable/types.ts)
  - label: string; Meaningful, non-blank accessible name. A non-blank native aria-label overrides it; aria-labelledby keeps its standard precedence. (components[] · packages/ui/src/primitives/pressable/types.ts)
  - radius: enum (full, md); Corner radius only. Full gives a circle around square content and a pill otherwise. (components[] · packages/ui/src/primitives/pressable/types.ts)
### Prose
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · —
- Prose (components[] · packages/ui/src/primitives/prose/types.ts): Passive reading column for converted, sanitized long-form content: one div that gives bare semantic children a token-backed presentation with a built-in reading measure.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - proseVariants base: font-sans → --font-sans
    - proseVariants base: text-pretty → unresolved
    - proseVariants base: [&_h2]:font-display → --font-display
    - proseVariants base: [&_h2]:text-balance → unresolved
    - proseVariants base: [&_h2]:text-heading-section → --text-heading-section
    - proseVariants base: [&_h3]:font-sans → --font-sans
    - proseVariants base: [&_h3]:text-balance → unresolved
    - proseVariants base: [&_h3]:text-heading-small → --text-heading-small
    - proseVariants base: [&_h4]:font-sans → --font-sans
    - proseVariants base: [&_h4]:text-balance → unresolved
    - proseVariants base: [&_h4]:text-body-large → --text-body-large
    - proseVariants base: [&_h4]:[font-weight:var(--text-heading-small--font-weight)] → --text-heading-small--font-weight
    - proseVariants base: [&_a:focus-visible]:rounded-sm → --radius-sm
    - proseVariants base: [&_a:focus-visible]:[box-shadow:var(--shadow-focus)] → --shadow-focus
    - proseVariants base: [&_strong]:[font-weight:var(--text-heading-small--font-weight)] → --text-heading-small--font-weight
    - proseVariants base: [&_ul]:ps-7 → --spacing-7
    - proseVariants base: [&_ol]:ps-7 → --spacing-7
    - proseVariants base: [&_blockquote]:ps-4.5 → --spacing
    - proseVariants base: [&_code]:font-mono → --font-mono
    - proseVariants base: [&_code]:text-code → --text-code
    - proseVariants base: [&_pre]:rounded-md → --radius-md
    - proseVariants base: [&_pre]:p-4 → --spacing-4
    - proseVariants base: [&_pre]:shadow-[var(--shadow-well)] → --shadow-well
    - proseVariants base: [&_pre]:font-mono → --font-mono
    - proseVariants base: [&_pre]:text-code → --text-code
    - proseVariants base: [&_pre:focus-visible]:[box-shadow:var(--shadow-focus)] → --shadow-focus
    - proseVariants base: [&_img]:rounded-md → --radius-md
    - proseVariants base: [&_figcaption]:text-body-default → --text-body-default
    - proseVariants base: [&_th]:px-4 → --spacing-4
    - proseVariants base: [&_th]:py-2.5 → --spacing
    - proseVariants base: [&_th]:text-start → unresolved
    - proseVariants base: [&_th]:font-display → --font-display
    - proseVariants base: [&_th]:text-label-eyebrow → --text-label-eyebrow
    - proseVariants base: [&_td]:px-4 → --spacing-4
    - proseVariants base: [&_td]:py-3 → --spacing-3
    - proseVariants base: [&_td]:text-start → unresolved
    - proseVariants base: [&_td]:text-body-default → --text-body-default
    - proseVariants size=sm: text-body-default → --text-body-default
    - proseVariants size=md: text-body-large → --text-body-large
  - children: ReactNode; Converted and sanitized flow content as React nodes. Write links as bare `a` elements, which Prose styles at the body size; do not render `Link` inside it, because its label step is smaller. (components[] · packages/ui/src/primitives/prose/types.ts)
  - size: enum (md, sm); Root body step and unit of the ch measure: md is the 16px reading size, sm the compact 12.8px step. (components[] · packages/ui/src/primitives/prose/types.ts)
  - tone: enum (canvas, raised); Surface family hosting the prose: canvas for surface-0 and the grafito register, raised for surface-1 to surface-3 hosts. It only selects the brand colour of inline code and never paints a background. (components[] · packages/ui/src/primitives/prose/types.ts)
### Skeleton
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · —
- Skeleton (components[] · packages/ui/src/primitives/skeleton/types.ts): Renders only an empty decorative placeholder; unsupported decorative overrides are dropped.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - skeletonVariants base: p-0 → --spacing-0
    - skeletonVariants variant=line: rounded-sm → --radius-sm
    - skeletonVariants variant=block: rounded-md → --radius-md
    - skeletonVariants variant=circle: rounded-full → --radius-full
  - pulse: boolean; Plays a decorative opacity pulse while the placeholder is shown. Reduced-motion preferences always render it static. (components[] · packages/ui/src/primitives/skeleton/types.ts)
  - size: enum (lg, md, sm); Token-backed, variant-specific dimensions. Numeric sizes are not supported. (components[] · packages/ui/src/primitives/skeleton/types.ts)
  - variant: enum (block, circle, line); Presentation silhouette, not a loading state or semantic role. (components[] · packages/ui/src/primitives/skeleton/types.ts)
### Slot
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · Slot
- Slot (components[] · packages/ui/src/index.ts)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/atoms/embed/useEmbed.ts; see Surface anatomy
    - surfaceVariants({         tone: frame === 'framed' ? 'surface-0' : 'surface-1',         elevation: 1,         padding: 'none',         radius: 'xl'       }) · packages/ui/src/atoms/photo-frame/usePhotoFrame.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'md' }) · packages/ui/src/atoms/photo-frame/usePhotoFrame.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/atoms/search-trigger/useSearchTrigger.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/article-feature/useArticleFeature.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'none' }) · packages/ui/src/molecules/article-feature/useArticleFeature.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/card/useCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/menu/types.ts; see Surface anatomy
    - surfaceVariants({ tone: 'overlay', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/menu/useMenu.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'md' }) · packages/ui/src/molecules/nav-list/useNavList.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/notice/types.ts; see Surface anatomy
    - surfaceVariants({ tone: bandTone, elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/panel/usePanel.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'sm', radius: 'md' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/table/useTable.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'none' }) · packages/ui/src/molecules/table/useTable.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/tabs/useTabs.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/terminal-card/useTerminalCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/terminal-card/useTerminalCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'none' }) · packages/ui/src/molecules/timeline/useTimeline.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-0', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/sidebar/useSidebar.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/sidebar/useSidebar.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/top-bar/useTopBar.ts; see Surface anatomy
    - surfaceVariants({ tone, elevation: raised ? (elevation ?? 1) : null, padding, radius }) · packages/ui/src/primitives/surface/useSurface.ts; see Surface anatomy
### Stack / Cluster
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · Slot
- Cluster (components[] · packages/ui/src/primitives/stack/types.ts): Horizontal wrapping flex row with token gaps and no paint.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - alignItems: enum (baseline, center, end, start, stretch); Cross-axis alignment within each wrapping row. (components[] · packages/ui/src/primitives/stack/types.ts)
  - asChild: boolean; Merge the layout onto one child element through Slot instead of rendering a div. (components[] · packages/ui/src/primitives/stack/types.ts)
  - gap: enum (0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24); Token-key gap between children on both axes. (components[] · packages/ui/src/primitives/stack/types.ts)
  - justifyContent: enum (between, center, end, start); Main-axis distribution when free space is available. (components[] · packages/ui/src/primitives/stack/types.ts)
- Stack (components[] · packages/ui/src/primitives/stack/types.ts): Vertical flex flow with token gaps, no wrapping and no paint.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - alignItems: enum (baseline, center, end, start, stretch); Cross-axis alignment across the vertical stack. (components[] · packages/ui/src/primitives/stack/types.ts)
  - asChild: boolean; Merge the layout onto one child element through Slot instead of rendering a div. (components[] · packages/ui/src/primitives/stack/types.ts)
  - gap: enum (0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24); Token-key gap between children on both axes. (components[] · packages/ui/src/primitives/stack/types.ts)
  - justifyContent: enum (between, center, end, start); Main-axis distribution when free space is available. (components[] · packages/ui/src/primitives/stack/types.ts)
### Surface
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · Slot
- Surface (components[] · packages/ui/src/primitives/surface/types.ts): Static Material v2 box with tonal level, light edge, two-layer shadow and hairline border.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants tone=surface-1: `bg-surface-1 ${sheen}` → unresolved
    - surfaceVariants tone=surface-2: `bg-surface-2 ${sheen}` → unresolved
    - surfaceVariants tone=surface-3: `bg-surface-3 ${sheen}` → unresolved
    - surfaceVariants tone=well: shadow-[var(--shadow-well)] → --shadow-well
    - surfaceVariants tone=overlay: shadow-[var(--shadow-edge-strong),var(--shadow-elev-3)] → --shadow-edge-strong, --shadow-elev-3
    - surfaceVariants padding=none: p-0 → --spacing-0
    - surfaceVariants padding=sm: p-3 → --spacing-3
    - surfaceVariants padding=md: p-6 → --spacing-6
    - surfaceVariants padding=lg: p-8 → --spacing-8
    - surfaceVariants radius=none: rounded-none → --radius-none
    - surfaceVariants radius=md: rounded-md → --radius-md
    - surfaceVariants radius=lg: rounded-lg → --radius-lg
    - surfaceVariants radius=xl: rounded-xl → --radius-xl
    - surfaceVariants radius=full: rounded-full → --radius-full
    - surfaceVariants {"tone":"raisedTones","elevation":"0"}: shadow-edge → --shadow-edge
    - surfaceVariants {"tone":"raisedTones","elevation":"1"}: shadow-[var(--shadow-edge),var(--shadow-elev-1)] → --shadow-edge, --shadow-elev-1
    - surfaceVariants {"tone":"raisedTones","elevation":"2"}: shadow-[var(--shadow-edge-strong),var(--shadow-elev-2)] → --shadow-edge-strong, --shadow-elev-2
    - surfaceVariants {"tone":"raisedTones","elevation":"3"}: shadow-[var(--shadow-edge-strong),var(--shadow-elev-3)] → --shadow-edge-strong, --shadow-elev-3
    - surfaceVariants({ tone, elevation: raised ? (elevation ?? 1) : null, padding, radius }) · packages/ui/src/primitives/surface/useSurface.ts; see Surface anatomy
  - asChild: boolean; Merge the material onto one HTMLElement-backed child through Slot instead of a div. (components[] · packages/ui/src/primitives/surface/types.ts)
  - elevation: enum (0, 1, 2, 3); Flat (0–1) or floating (2–3) elevation of a raised tone; well and overlay reject it. (components[] · packages/ui/src/primitives/surface/types.ts)
  - padding: enum (lg, md, none, sm); Inner spacing between the edge and the content. (components[] · packages/ui/src/primitives/surface/types.ts)
  - radius: enum (full, lg, md, none, xl); Corner radius; none serves bands stacked inside a panel. (components[] · packages/ui/src/primitives/surface/types.ts)
  - tone: enum (overlay, surface-0, surface-1, surface-2, surface-3, well); Material level. Raised tones accept an elevation; well is recessed and overlay floats. (components[] · packages/ui/src/primitives/surface/types.ts)
### Text / Heading
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · Slot
- Heading (components[] · packages/ui/src/primitives/text/types.ts): Native h1–h6 display heading whose level is independent of its visual recipe, with an optional trailing accent.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - headingVariants base: font-display → --font-display
    - headingVariants variant=section: text-title-section → --text-title-section
    - headingVariants variant=hero: text-title-hero → --text-title-hero
    - headingVariants variant=show: text-title-show → --text-title-show
    - headingVariants variant=display: text-title-display → --text-title-display
    - headingVariants variant=inverse: text-title-display → --text-title-display
    - headingVariants variant=compact: text-heading-small → --text-heading-small
  - accent: string; One optional trailing highlighted run of the phrase. Empty or whitespace-only text renders no accent; non-empty text is preserved exactly. No separator is inserted: supply whitespace in children. Compact headings use their children rather than a trailing accent. (components[] · packages/ui/src/primitives/text/types.ts)
  - accentBreak: boolean; Whether the accent starts on its own line (block) or continues inline. No effect without an accent. Accent layout is unavailable on compact headings. (components[] · packages/ui/src/primitives/text/types.ts)
  - children: ReactNode; Heading text; its full visible copy, including the accent, is the accessible name. (components[] · packages/ui/src/primitives/text/types.ts)
  - foreground: enum (danger, default, inherit, muted, on-flood, secondary, warning); Semantic foreground is available only on the compact recipe. Semantic foreground for compact headings. Inherit follows the host. Explicit default, secondary, muted, warning and danger are for solid surface-0…3; on flood use inherit or on-flood, and on deep use inherit or default. Check actual pixels on translucent hosts. Supply meaningful words and a non-color cue for status colors. (components[] · packages/ui/src/primitives/text/types.ts)
  - level: enum (1, 2, 3, 4, 5, 6); Native heading rank for the document outline; does not change the typography. (components[] · packages/ui/src/primitives/text/types.ts)
  - tone: enum (canvas, raised); Accent Material context: canvas (surface-0) neon or raised brand on surface-1…3 and overlays. Consumers choose it; the host background is never inspected. The canvas hero accent glows. Not available on inverse: root and accent always use the on-flood foreground. Accent Material context is unavailable on compact headings. (components[] · packages/ui/src/primitives/text/types.ts)
  - variant: enum (compact, display, hero, inverse, section, show); Named visual recipe, independent of the heading level. Compact display-family heading, independent of native rank. (components[] · packages/ui/src/primitives/text/types.ts)
- Text (components[] · packages/ui/src/primitives/text/types.ts): Non-heading body copy, display copy or a diamond-prefixed eyebrow.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - textBodyVariants base: font-sans → --font-sans
    - textBodyVariants base: [&_strong]:[font-weight:var(--text-heading-small--font-weight)] → --text-heading-small--font-weight
    - textBodyVariants variant=body: text-body-default → --text-body-default
    - textBodyVariants variant=body-large: text-body-large → --text-body-large
    - textBodyVariants variant=lede: text-body-muted → --text-body-muted
    - textVariants base: font-display → --font-display
  - accent: string; Not available on the eyebrow: it is one short phrase with a decorative diamond. One optional trailing highlighted run of the phrase. Empty or whitespace-only text renders no accent; non-empty text is preserved exactly. No separator is inserted: supply whitespace in children. Use semantic strong content instead of a trailing accent on body recipes. (components[] · packages/ui/src/primitives/text/types.ts)
  - accentBreak: boolean; Not available on the eyebrow. Whether the accent starts on its own line (block) or continues inline. No effect without an accent. Accent layout is unavailable on body recipes. (components[] · packages/ui/src/primitives/text/types.ts)
  - asChild: boolean; Render onto one non-heading child element through Slot instead of a paragraph. (components[] · packages/ui/src/primitives/text/types.ts)
  - children: ReactNode; Main copy. With asChild, exactly one prop-spreading non-heading element with normal children. (components[] · packages/ui/src/primitives/text/types.ts)
  - foreground: enum (danger, default, inherit, muted, on-flood, secondary, warning); Semantic foreground is only available on body recipes. Foreground for body copy. Inherit follows the host; use on-flood or inherit on flood, and provide meaningful words and a non-color cue for status colors. (components[] · packages/ui/src/primitives/text/types.ts)
  - tone: enum (canvas, flood, raised); Use flood on an explicit or default eyebrow over a solid flood host. Both the label and its decorative diamond use on-flood ink. Omit tone to keep the secondary label and neon diamond. For these title recipes, the accent defaults to canvas (surface-0) neon, or use raised brand on surface-1…3 and overlays. The host background is never inspected. The canvas hero accent glows. Not available on inverse: root and accent always use the on-flood foreground. Accent Material context is unavailable on body recipes. (components[] · packages/ui/src/primitives/text/types.ts)
  - truncate: boolean; Visually elide overflowing copy to one line without removing its content. The host must bound the width, make every shrinking flex/grid ancestor and grid track shrinkable, and provide a visible keyboard- and touch-operable route to the complete text; title is supplementary only. A slotted child must be passive and block-compatible; it becomes block rather than inline. Do not place focusable descendants, hard breaks or nested block boxes in the clipping root. (components[] · packages/ui/src/primitives/text/types.ts)
  - variant: enum (body, body-large, display, eyebrow, hero, inverse, lede, section, show); Named visual recipe. Text excludes headings: use Heading for document hierarchy. Body or lede typography; use Heading for document hierarchy. (components[] · packages/ui/src/primitives/text/types.ts)
### VisuallyHidden
catalog[] · docs/catalog.json · @stack-and-flow/ui · primitive · VisuallyHidden
- VisuallyHidden (components[] · packages/ui/src/primitives/visually-hidden/types.ts): Hide content visually without removing it from the accessibility tree.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
  - asChild: boolean; Apply hiding geometry to one non-focusable HTML child instead of a span. A custom child must forward props and its ref to one HTML host. (components[] · packages/ui/src/primitives/visually-hidden/types.ts)
  - children: ReactNode; Content read by assistive technology. With asChild, supply one non-focusable HTML element or a component forwarding props/ref to that host; no SVG or Fragment. No focusable descendants, skip links, or automatic live announcements. (components[] · packages/ui/src/primitives/visually-hidden/types.ts)
### AlertDialogAction
- AlertDialogAction (components[] · packages/ui/src/molecules/alert-dialog/types.ts · @stack-and-flow/ui): Decision action.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
### AlertDialogCancel
- AlertDialogCancel (components[] · packages/ui/src/molecules/alert-dialog/types.ts · @stack-and-flow/ui): Least-destructive decision; receives initial focus.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
### AlertDialogContent
- AlertDialogContent (components[] · packages/ui/src/molecules/alert-dialog/types.ts · @stack-and-flow/ui): Labelled modal with required consequence and actions.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - alertDialogHeadVariants base: gap-[var(--space-2)] → --space-2
    - alertDialogHeadVariants base: px-[var(--space-6)] → --space-6
    - alertDialogHeadVariants base: pt-[var(--space-6)] → --space-6
    - alertDialogHeadVariants base: pb-[var(--space-4)] → --space-4
    - alertDialogIconVariants base: text-[var(--color-status-danger)] → --color-status-danger
    - alertDialogTitleRowVariants base: gap-[var(--space-3)] → --space-3
### AlertDialogTrigger
- AlertDialogTrigger (components[] · packages/ui/src/molecules/alert-dialog/types.ts · @stack-and-flow/ui): Optional disclosure control.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
### ArticleFeatureCover
- ArticleFeatureCover (components[] · packages/ui/src/molecules/article-feature/types.ts · @stack-and-flow/ui): Reserved 16:8 cover region: the recessed plate with the aria-hidden word and optional mark, or the supplied `PhotoFrame ratio="auto"` filling the reservation.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - articleFeaturePlateVariants marked=true: gap-2 → --spacing-2
    - articleFeaturePlateVariants marked=true: px-4 → --spacing-4
    - articleFeatureWordVariants base: px-4 → --spacing-4
    - articleFeatureWordVariants base: text-title-display → --text-title-display
    - articleFeatureWordVariants marked=true: px-0 → --spacing-0
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/article-feature/useArticleFeature.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'none' }) · packages/ui/src/molecules/article-feature/useArticleFeature.ts; see Surface anatomy
### CollapsibleContent
- CollapsibleContent (components[] · packages/ui/src/molecules/collapsible/types.ts · @stack-and-flow/ui): Native presence boundary with an optional retained, closed-hidden subtree.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - collapsibleContentVariants base: p-4 → --spacing-4
    - collapsibleContentVariants base: font-sans → --font-sans
    - collapsibleContentVariants base: text-body-default → --text-body-default
    - collapsibleContentVariants padding=sm: p-2 → --spacing-2
### CollapsibleHeader
- CollapsibleHeader (components[] · packages/ui/src/molecules/collapsible/types.ts · @stack-and-flow/ui): Optional row placing independently owned actions outside the Trigger.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - collapsibleActionsVariants base: gap-5 → --spacing-5
    - collapsibleHeaderVariants base: gap-3 → --spacing-3
### CollapsibleTrigger
- CollapsibleTrigger (components[] · packages/ui/src/molecules/collapsible/types.ts · @stack-and-flow/ui): Native button; the React 18-compatible bridge connects only this public part's ref.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - collapsibleTriggerVariants base: rounded-md → --radius-md
    - collapsibleTriggerVariants base: font-sans → --font-sans
    - collapsibleTriggerVariants base: focus-visible:[box-shadow:var(--shadow-focus)] → --shadow-focus
    - collapsibleTriggerVariants base: forced-colors:focus-visible:outline-solid →
    - collapsibleTriggerVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - collapsibleTriggerVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - collapsibleTriggerVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - collapsibleTriggerVariants base: data-disabled:shadow-none → unresolved
    - collapsibleTriggerVariants base: shadow-(--shadow-edge) → --shadow-edge
    - collapsibleTriggerVariants base: py-3 → --spacing-3
    - collapsibleTriggerVariants base: px-5.5 → --spacing
    - collapsibleTriggerVariants base: gap-2.5 → --spacing
    - collapsibleTriggerVariants base: text-cta-label → --text-cta-label
    - collapsibleTriggerVariants base: text-start → unresolved
    - collapsibleTriggerVariants base: data-[state=open]:rounded-b-none → --radius-none
### CommunityCardAction
- CommunityCardAction (components[] · packages/ui/src/molecules/community-card/types.ts · @stack-and-flow/ui): Bottom-edge zone for the card's single supplied action; the card itself stays passive.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
### CommunityCardMark
- CommunityCardMark (components[] · packages/ui/src/molecules/community-card/types.ts · @stack-and-flow/ui): Decorative consumer mark slot on the trailing edge of the header band's top row.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
### CommunityCardMarkImage
- CommunityCardMarkImage (components[] · packages/ui/src/molecules/community-card/types.ts · @stack-and-flow/ui): Fits a native image inside `CommunityCardMark` using `object-contain`, the existing token-backed height and width caps, and the space available in the row.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
### DialogClose
- DialogClose (components[] · packages/ui/src/molecules/dialog/types.ts · @stack-and-flow/ui): Explicit close action.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
### DialogContent
- DialogContent (components[] · packages/ui/src/molecules/dialog/types.ts · @stack-and-flow/ui): Modal panel with an owned title and optional description.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - dialogBodyVariants bodyPadding=default: p-[var(--space-6)] → --space-6
    - dialogBodyVariants bodyPadding=compact: p-[var(--space-3)] → --space-3
    - dialogDescriptionVariants base: text-body-default → --text-body-default
    - dialogFootVariants base: px-[var(--space-6)] → --space-6
    - dialogFootVariants base: py-[var(--space-4)] → --space-4
    - dialogFootVariants base: gap-[var(--space-3)] → --space-3
    - dialogHeadVariants base: py-[var(--space-4)] → --space-4
    - dialogHeadVariants base: ps-[var(--space-6)] → --space-6
    - dialogHeadVariants base: pe-[calc(var(--space-4)+var(--space-12))] → --space-4, --space-12
    - dialogHeadVariants base: gap-[var(--space-2)] → --space-2
    - dialogHeaderActionsVariants base: gap-[var(--space-7)] → --space-7
    - dialogOverlayLayout base: p-[var(--space-6)] → --space-6
    - dialogOverlayLayout flush=true: p-0 → --spacing-0
    - dialogSheetHeadVariants base: p-0 → --spacing-0
    - dialogSheetHeadVariants base: gap-0 → --spacing-0
    - dialogStatusVariants base: text-label-default → --text-label-default
    - dialogTitleRowVariants base: gap-[var(--space-3)] → --space-3
    - dialogTitleVariants base: font-display → --font-display
    - dialogTitleVariants base: text-heading-small → --text-heading-small
### DialogTrigger
- DialogTrigger (components[] · packages/ui/src/molecules/dialog/types.ts · @stack-and-flow/ui): Optional native or slotted disclosure button.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
### FooterBrand
- FooterBrand (components[] · packages/ui/src/organisms/footer/types.ts · @stack-and-flow/ui): Consumer-owned brand and optional tagline.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
### FooterLegal
- FooterLegal (components[] · packages/ui/src/organisms/footer/types.ts · @stack-and-flow/ui): Consumer legal and credit row.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - footerLegalVariants base: gap-4 → --spacing-4
    - footerLegalVariants base: pt-4 → --spacing-4
    - footerLegalVariants base: text-body-default → --text-body-default
### FooterMotto
- FooterMotto (components[] · packages/ui/src/organisms/footer/types.ts · @stack-and-flow/ui): Non-interactive motto stage.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - footerMottoVariants base: px-0 → --spacing-0
    - footerMottoVariants base: pt-10 → --spacing-10
    - footerMottoVariants base: pb-8 → --spacing-8
### FooterNavigation
- FooterNavigation (components[] · packages/ui/src/organisms/footer/types.ts · @stack-and-flow/ui): Named section navigation with the Footer-local link target exception.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - footerHeadingVariants base: font-display → --font-display
    - footerHeadingVariants base: text-label-eyebrow → --text-label-eyebrow
    - footerListVariants base: p-0 → --spacing-0
### FooterSocial
- FooterSocial (components[] · packages/ui/src/organisms/footer/types.ts · @stack-and-flow/ui): Social heading and separately named list supplied by the consumer.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
### ListItemActions
- ListItemActions (components[] · packages/ui/src/molecules/list-item/types.ts · @stack-and-flow/ui): Independent trailing controls; no item-wide activation or primary navigation region.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - listItemPartVariants part=body: gap-3 → --spacing-3
    - listItemPartVariants part=body: group-data-[variant=editorial]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=body: group-data-[variant=editorial-divided]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=leading: [&_time]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time]:text-display-stat → --text-display-stat
    - listItemPartVariants part=leading: group-data-[size=sm]/list-item:[&_time]:text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=leading: [&_time>small]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time>small]:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=title: font-sans → --font-sans
    - listItemPartVariants part=title: text-body-large → --text-body-large
    - listItemPartVariants part=title: group-data-[size=sm]/list-item:text-body-default → --text-body-default
    - listItemPartVariants part=trailing: gap-2 → --spacing-2
    - listItemPartVariants part=trailing: font-display → --font-display
    - listItemPartVariants part=trailing: text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=content: font-sans → --font-sans
    - listItemPartVariants part=content: text-body-default → --text-body-default
    - listItemPartVariants part=content: group-data-[variant=compact]/list-item:text-label-default → --text-label-default
    - listItemPartVariants part=footer: pt-3 → --spacing-3
    - listItemPartVariants part=footer: gap-2 → --spacing-2
    - listItemPartVariants part=meta: gap-2 → --spacing-2
    - listItemPartVariants part=meta: font-sans → --font-sans
    - listItemPartVariants part=meta: text-label-default → --text-label-default
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=actions: gap-5 → --spacing-5
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
### ListItemBody
- ListItemBody (components[] · packages/ui/src/molecules/list-item/types.ts · @stack-and-flow/ui): Leading content, optional host handle and passive media grouping.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - listItemPartVariants part=body: gap-3 → --spacing-3
    - listItemPartVariants part=body: group-data-[variant=editorial]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=body: group-data-[variant=editorial-divided]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=leading: [&_time]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time]:text-display-stat → --text-display-stat
    - listItemPartVariants part=leading: group-data-[size=sm]/list-item:[&_time]:text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=leading: [&_time>small]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time>small]:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=title: font-sans → --font-sans
    - listItemPartVariants part=title: text-body-large → --text-body-large
    - listItemPartVariants part=title: group-data-[size=sm]/list-item:text-body-default → --text-body-default
    - listItemPartVariants part=trailing: gap-2 → --spacing-2
    - listItemPartVariants part=trailing: font-display → --font-display
    - listItemPartVariants part=trailing: text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=content: font-sans → --font-sans
    - listItemPartVariants part=content: text-body-default → --text-body-default
    - listItemPartVariants part=content: group-data-[variant=compact]/list-item:text-label-default → --text-label-default
    - listItemPartVariants part=footer: pt-3 → --spacing-3
    - listItemPartVariants part=footer: gap-2 → --spacing-2
    - listItemPartVariants part=meta: gap-2 → --spacing-2
    - listItemPartVariants part=meta: font-sans → --font-sans
    - listItemPartVariants part=meta: text-label-default → --text-label-default
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=actions: gap-5 → --spacing-5
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
### ListItemContent
- ListItemContent (components[] · packages/ui/src/molecules/list-item/types.ts · @stack-and-flow/ui): Flexible readable content; never automatically clamped or hidden.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - listItemPartVariants part=body: gap-3 → --spacing-3
    - listItemPartVariants part=body: group-data-[variant=editorial]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=body: group-data-[variant=editorial-divided]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=leading: [&_time]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time]:text-display-stat → --text-display-stat
    - listItemPartVariants part=leading: group-data-[size=sm]/list-item:[&_time]:text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=leading: [&_time>small]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time>small]:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=title: font-sans → --font-sans
    - listItemPartVariants part=title: text-body-large → --text-body-large
    - listItemPartVariants part=title: group-data-[size=sm]/list-item:text-body-default → --text-body-default
    - listItemPartVariants part=trailing: gap-2 → --spacing-2
    - listItemPartVariants part=trailing: font-display → --font-display
    - listItemPartVariants part=trailing: text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=content: font-sans → --font-sans
    - listItemPartVariants part=content: text-body-default → --text-body-default
    - listItemPartVariants part=content: group-data-[variant=compact]/list-item:text-label-default → --text-label-default
    - listItemPartVariants part=footer: pt-3 → --spacing-3
    - listItemPartVariants part=footer: gap-2 → --spacing-2
    - listItemPartVariants part=meta: gap-2 → --spacing-2
    - listItemPartVariants part=meta: font-sans → --font-sans
    - listItemPartVariants part=meta: text-label-default → --text-label-default
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=actions: gap-5 → --spacing-5
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
### ListItemFooter
- ListItemFooter (components[] · packages/ui/src/molecules/list-item/types.ts · @stack-and-flow/ui): Wrapping metadata/action band for card and compact compositions.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - listItemPartVariants part=body: gap-3 → --spacing-3
    - listItemPartVariants part=body: group-data-[variant=editorial]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=body: group-data-[variant=editorial-divided]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=leading: [&_time]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time]:text-display-stat → --text-display-stat
    - listItemPartVariants part=leading: group-data-[size=sm]/list-item:[&_time]:text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=leading: [&_time>small]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time>small]:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=title: font-sans → --font-sans
    - listItemPartVariants part=title: text-body-large → --text-body-large
    - listItemPartVariants part=title: group-data-[size=sm]/list-item:text-body-default → --text-body-default
    - listItemPartVariants part=trailing: gap-2 → --spacing-2
    - listItemPartVariants part=trailing: font-display → --font-display
    - listItemPartVariants part=trailing: text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=content: font-sans → --font-sans
    - listItemPartVariants part=content: text-body-default → --text-body-default
    - listItemPartVariants part=content: group-data-[variant=compact]/list-item:text-label-default → --text-label-default
    - listItemPartVariants part=footer: pt-3 → --spacing-3
    - listItemPartVariants part=footer: gap-2 → --spacing-2
    - listItemPartVariants part=meta: gap-2 → --spacing-2
    - listItemPartVariants part=meta: font-sans → --font-sans
    - listItemPartVariants part=meta: text-label-default → --text-label-default
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=actions: gap-5 → --spacing-5
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
### ListItemLeading
- ListItemLeading (components[] · packages/ui/src/molecules/list-item/types.ts · @stack-and-flow/ui): Optional editorial leading zone: a dated time stamp, index or short label; no controls.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - listItemPartVariants part=body: gap-3 → --spacing-3
    - listItemPartVariants part=body: group-data-[variant=editorial]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=body: group-data-[variant=editorial-divided]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=leading: [&_time]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time]:text-display-stat → --text-display-stat
    - listItemPartVariants part=leading: group-data-[size=sm]/list-item:[&_time]:text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=leading: [&_time>small]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time>small]:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=title: font-sans → --font-sans
    - listItemPartVariants part=title: text-body-large → --text-body-large
    - listItemPartVariants part=title: group-data-[size=sm]/list-item:text-body-default → --text-body-default
    - listItemPartVariants part=trailing: gap-2 → --spacing-2
    - listItemPartVariants part=trailing: font-display → --font-display
    - listItemPartVariants part=trailing: text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=content: font-sans → --font-sans
    - listItemPartVariants part=content: text-body-default → --text-body-default
    - listItemPartVariants part=content: group-data-[variant=compact]/list-item:text-label-default → --text-label-default
    - listItemPartVariants part=footer: pt-3 → --spacing-3
    - listItemPartVariants part=footer: gap-2 → --spacing-2
    - listItemPartVariants part=meta: gap-2 → --spacing-2
    - listItemPartVariants part=meta: font-sans → --font-sans
    - listItemPartVariants part=meta: text-label-default → --text-label-default
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=actions: gap-5 → --spacing-5
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
### ListItemMedia
- ListItemMedia (components[] · packages/ui/src/molecules/list-item/types.ts · @stack-and-flow/ui): Passive square thumbnail well; consumers own image alt and poster content.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - listItemPartVariants part=body: gap-3 → --spacing-3
    - listItemPartVariants part=body: group-data-[variant=editorial]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=body: group-data-[variant=editorial-divided]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=leading: [&_time]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time]:text-display-stat → --text-display-stat
    - listItemPartVariants part=leading: group-data-[size=sm]/list-item:[&_time]:text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=leading: [&_time>small]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time>small]:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=title: font-sans → --font-sans
    - listItemPartVariants part=title: text-body-large → --text-body-large
    - listItemPartVariants part=title: group-data-[size=sm]/list-item:text-body-default → --text-body-default
    - listItemPartVariants part=trailing: gap-2 → --spacing-2
    - listItemPartVariants part=trailing: font-display → --font-display
    - listItemPartVariants part=trailing: text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=content: font-sans → --font-sans
    - listItemPartVariants part=content: text-body-default → --text-body-default
    - listItemPartVariants part=content: group-data-[variant=compact]/list-item:text-label-default → --text-label-default
    - listItemPartVariants part=footer: pt-3 → --spacing-3
    - listItemPartVariants part=footer: gap-2 → --spacing-2
    - listItemPartVariants part=meta: gap-2 → --spacing-2
    - listItemPartVariants part=meta: font-sans → --font-sans
    - listItemPartVariants part=meta: text-label-default → --text-label-default
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=actions: gap-5 → --spacing-5
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
### ListItemMeta
- ListItemMeta (components[] · packages/ui/src/molecules/list-item/types.ts · @stack-and-flow/ui): Non-interactive context and visible status text.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - listItemPartVariants part=body: gap-3 → --spacing-3
    - listItemPartVariants part=body: group-data-[variant=editorial]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=body: group-data-[variant=editorial-divided]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=leading: [&_time]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time]:text-display-stat → --text-display-stat
    - listItemPartVariants part=leading: group-data-[size=sm]/list-item:[&_time]:text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=leading: [&_time>small]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time>small]:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=title: font-sans → --font-sans
    - listItemPartVariants part=title: text-body-large → --text-body-large
    - listItemPartVariants part=title: group-data-[size=sm]/list-item:text-body-default → --text-body-default
    - listItemPartVariants part=trailing: gap-2 → --spacing-2
    - listItemPartVariants part=trailing: font-display → --font-display
    - listItemPartVariants part=trailing: text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=content: font-sans → --font-sans
    - listItemPartVariants part=content: text-body-default → --text-body-default
    - listItemPartVariants part=content: group-data-[variant=compact]/list-item:text-label-default → --text-label-default
    - listItemPartVariants part=footer: pt-3 → --spacing-3
    - listItemPartVariants part=footer: gap-2 → --spacing-2
    - listItemPartVariants part=meta: gap-2 → --spacing-2
    - listItemPartVariants part=meta: font-sans → --font-sans
    - listItemPartVariants part=meta: text-label-default → --text-label-default
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=actions: gap-5 → --spacing-5
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
### ListItemTitle
- ListItemTitle (components[] · packages/ui/src/molecules/list-item/types.ts · @stack-and-flow/ui): Editorial row title; level picks the native heading rank h2–h6 independently of typography.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - listItemPartVariants part=body: gap-3 → --spacing-3
    - listItemPartVariants part=body: group-data-[variant=editorial]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=body: group-data-[variant=editorial-divided]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=leading: [&_time]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time]:text-display-stat → --text-display-stat
    - listItemPartVariants part=leading: group-data-[size=sm]/list-item:[&_time]:text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=leading: [&_time>small]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time>small]:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=title: font-sans → --font-sans
    - listItemPartVariants part=title: text-body-large → --text-body-large
    - listItemPartVariants part=title: group-data-[size=sm]/list-item:text-body-default → --text-body-default
    - listItemPartVariants part=trailing: gap-2 → --spacing-2
    - listItemPartVariants part=trailing: font-display → --font-display
    - listItemPartVariants part=trailing: text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=content: font-sans → --font-sans
    - listItemPartVariants part=content: text-body-default → --text-body-default
    - listItemPartVariants part=content: group-data-[variant=compact]/list-item:text-label-default → --text-label-default
    - listItemPartVariants part=footer: pt-3 → --spacing-3
    - listItemPartVariants part=footer: gap-2 → --spacing-2
    - listItemPartVariants part=meta: gap-2 → --spacing-2
    - listItemPartVariants part=meta: font-sans → --font-sans
    - listItemPartVariants part=meta: text-label-default → --text-label-default
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=actions: gap-5 → --spacing-5
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
### ListItemTrailing
- ListItemTrailing (components[] · packages/ui/src/molecules/list-item/types.ts · @stack-and-flow/ui): Optional editorial trailing zone: a decorative icon or readable text such as a duration.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - listItemPartVariants part=body: gap-3 → --spacing-3
    - listItemPartVariants part=body: group-data-[variant=editorial]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=body: group-data-[variant=editorial-divided]/list-item:gap-2 → --spacing-2
    - listItemPartVariants part=leading: [&_time]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time]:text-display-stat → --text-display-stat
    - listItemPartVariants part=leading: group-data-[size=sm]/list-item:[&_time]:text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=leading: [&_time>small]:font-display → --font-display
    - listItemPartVariants part=leading: [&_time>small]:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=title: font-sans → --font-sans
    - listItemPartVariants part=title: text-body-large → --text-body-large
    - listItemPartVariants part=title: group-data-[size=sm]/list-item:text-body-default → --text-body-default
    - listItemPartVariants part=trailing: gap-2 → --spacing-2
    - listItemPartVariants part=trailing: font-display → --font-display
    - listItemPartVariants part=trailing: text-display-stat-sm → --text-display-stat-sm
    - listItemPartVariants part=content: font-sans → --font-sans
    - listItemPartVariants part=content: text-body-default → --text-body-default
    - listItemPartVariants part=content: group-data-[variant=compact]/list-item:text-label-default → --text-label-default
    - listItemPartVariants part=footer: pt-3 → --spacing-3
    - listItemPartVariants part=footer: gap-2 → --spacing-2
    - listItemPartVariants part=meta: gap-2 → --spacing-2
    - listItemPartVariants part=meta: font-sans → --font-sans
    - listItemPartVariants part=meta: text-label-default → --text-label-default
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:font-display → --font-display
    - listItemPartVariants part=meta: group-data-[variant=editorial-divided]/list-item:text-label-eyebrow → --text-label-eyebrow
    - listItemPartVariants part=actions: gap-5 → --spacing-5
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
### PanelBody
- PanelBody (components[] · packages/ui/src/molecules/panel/types.ts · @stack-and-flow/ui): Transparent main-content zone; controls retain their native or Radix behavior.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - panelBodyVariants base: gap-4 → --spacing-4
    - panelBodyVariants base: p-4 → --spacing-4
    - panelBodyVariants base: rounded-none → --radius-none
    - panelBodyVariants fill=true: forced-colors:focus-visible:outline-solid →
    - panelBodyVariants fill=true: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - panelBodyVariants fill=true: forced-colors:focus-visible:-outline-offset-(--focus-width) → --focus-width
    - panelBodyVariants fill=true: forced-colors:focus-visible:outline-[color:Highlight] →
    - surfaceVariants({ tone: bandTone, elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/panel/usePanel.ts; see Surface anatomy
### PanelFooter
- PanelFooter (components[] · packages/ui/src/molecules/panel/types.ts · @stack-and-flow/ui): Supplied supplementary metadata/utility zone, not a footer landmark.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - panelFooterVariants base: gap-3 → --spacing-3
    - panelFooterVariants base: p-4 → --spacing-4
    - panelFooterVariants base: rounded-none → --radius-none
    - panelFooterVariants variant=banded: shadow-none → unresolved
    - surfaceVariants({ tone: bandTone, elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/panel/usePanel.ts; see Surface anatomy
### PanelHeader
- PanelHeader (components[] · packages/ui/src/molecules/panel/types.ts · @stack-and-flow/ui): Supplied identity/context, without generated heading semantics.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - panelHeaderVariants base: gap-3 → --spacing-3
    - panelHeaderVariants base: p-4 → --spacing-4
    - panelHeaderVariants base: rounded-none → --radius-none
    - surfaceVariants({ tone: bandTone, elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/panel/usePanel.ts; see Surface anatomy
### PopoverClose
- PopoverClose (components[] · packages/ui/src/molecules/popover/types.ts · @stack-and-flow/ui): Explicit named dismissal action; optionally compose a button-compatible child.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - popoverButtonVariants base: rounded-md → --radius-md
    - popoverButtonVariants base: focus-visible:shadow-[var(--shadow-focus)] → --shadow-focus
    - popoverButtonVariants base: forced-colors:focus-visible:outline-solid →
    - popoverButtonVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - popoverButtonVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - popoverButtonVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
### PopoverContent
- PopoverContent (components[] · packages/ui/src/molecules/popover/types.ts · @stack-and-flow/ui): Internally portalled named dialog on the existing Surface overlay treatment.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - popoverContentVariants base: font-sans → --font-sans
    - popoverContentVariants base: text-body-default → --text-body-default
### PopoverTrigger
- PopoverTrigger (components[] · packages/ui/src/molecules/popover/types.ts · @stack-and-flow/ui): Named button that toggles the associated dialog; optionally compose an existing Button.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - popoverButtonVariants base: rounded-md → --radius-md
    - popoverButtonVariants base: focus-visible:shadow-[var(--shadow-focus)] → --shadow-focus
    - popoverButtonVariants base: forced-colors:focus-visible:outline-solid →
    - popoverButtonVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - popoverButtonVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - popoverButtonVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
### ProjectCardBackdrop
- ProjectCardBackdrop (components[] · packages/ui/src/molecules/project-card/types.ts · @stack-and-flow/ui): Decorative backdrop; supply a single image with empty alt.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'sm', radius: 'md' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
### ProjectCardCode
- ProjectCardCode (components[] · packages/ui/src/molecules/project-card/types.ts · @stack-and-flow/ui): Sample command block in a labelled mono well; passive text, never executable or focusable.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - projectCardCodeVariants base: font-mono → --font-mono
    - projectCardCodeVariants base: text-code → --text-code
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'sm', radius: 'md' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
### ProjectCardFooter
- ProjectCardFooter (components[] · packages/ui/src/molecules/project-card/types.ts · @stack-and-flow/ui): Footer zone for one to three supplied Button or Link actions; the card itself stays passive.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - projectCardFootVariants base: gap-3 → --spacing-3
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'sm', radius: 'md' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
### ProjectCardMark
- ProjectCardMark (components[] · packages/ui/src/molecules/project-card/types.ts · @stack-and-flow/ui): Trailing non-interactive mark.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'sm', radius: 'md' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
### ProjectCardTags
- ProjectCardTags (components[] · packages/ui/src/molecules/project-card/types.ts · @stack-and-flow/ui): Ordered technology labels rendered as one static Chip per list item.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - projectCardTagsVariants base: gap-1.5 → --spacing
    - projectCardTagsVariants base: p-0 → --spacing-0
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'sm', radius: 'md' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
### Slottable
- Slottable (components[] · packages/ui/src/index.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/atoms/embed/useEmbed.ts; see Surface anatomy
    - surfaceVariants({         tone: frame === 'framed' ? 'surface-0' : 'surface-1',         elevation: 1,         padding: 'none',         radius: 'xl'       }) · packages/ui/src/atoms/photo-frame/usePhotoFrame.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'md' }) · packages/ui/src/atoms/photo-frame/usePhotoFrame.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/atoms/search-trigger/useSearchTrigger.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/article-feature/useArticleFeature.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'none' }) · packages/ui/src/molecules/article-feature/useArticleFeature.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/card/useCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/community-card/useCommunityCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/list-item/useListItem.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/menu/types.ts; see Surface anatomy
    - surfaceVariants({ tone: 'overlay', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/menu/useMenu.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'md' }) · packages/ui/src/molecules/nav-list/useNavList.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/notice/types.ts; see Surface anatomy
    - surfaceVariants({ tone: bandTone, elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/panel/usePanel.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'md', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'sm', radius: 'md' }) · packages/ui/src/molecules/project-card/useProjectCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/table/useTable.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'none' }) · packages/ui/src/molecules/table/useTable.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/tabs/useTabs.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/terminal-card/useTerminalCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/terminal-card/useTerminalCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'none' }) · packages/ui/src/molecules/timeline/useTimeline.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-0', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/sidebar/useSidebar.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/sidebar/useSidebar.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/top-bar/useTopBar.ts; see Surface anatomy
    - surfaceVariants({ tone, elevation: raised ? (elevation ?? 1) : null, padding, radius }) · packages/ui/src/primitives/surface/useSurface.ts; see Surface anatomy
### TerminalCardBar
- TerminalCardBar (components[] · packages/ui/src/molecules/terminal-card/types.ts · @stack-and-flow/ui): Title bar with the decorative terminal glyph, the supplied path and an optional shell.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - terminalCardBarVariants base: rounded-t-xl → --radius-xl
    - terminalCardBarVariants base: gap-2 → --spacing-2
    - terminalCardBarVariants base: px-4 → --spacing-4
    - terminalCardBarVariants base: py-2.5 → --spacing
    - terminalCardShellVariants base: font-sans → --font-sans
    - terminalCardShellVariants base: text-label-default → --text-label-default
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/terminal-card/useTerminalCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/terminal-card/useTerminalCard.ts; see Surface anatomy
### TerminalCardList
- TerminalCardList (components[] · packages/ui/src/molecules/terminal-card/types.ts · @stack-and-flow/ui): Ordered definition pairs as a two-column `dl`; carets stay decorative and unannounced.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - terminalCardListVariants base: gap-x-4 → --spacing-4
    - terminalCardListVariants base: gap-y-1.5 → --spacing
    - terminalCardListVariants base: px-4 → --spacing-4
    - terminalCardListVariants base: py-3 → --spacing-3
    - terminalCardListVariants base: font-mono → --font-mono
    - terminalCardListVariants base: text-body-default → --text-body-default
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/terminal-card/useTerminalCard.ts; see Surface anatomy
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/terminal-card/useTerminalCard.ts; see Surface anatomy
### ToastProvider
- ToastProvider (components[] · packages/ui/src/molecules/toast/types.ts · @stack-and-flow/ui): Mount once near the application root; the system Portal hosts Radix's F8 viewport.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - toastRootVariants base: pe-2 → --spacing-2
    - toastRootVariants base: shadow-[var(--shadow-edge-strong),var(--shadow-elev-3)] → --shadow-edge-strong, --shadow-elev-3
    - toastRootVariants danger=true: before:rounded-[inherit] → unresolved
    - toastViewportVariants base: gap-2 → --spacing-2
    - toastViewportVariants base: p-0 → --spacing-0
    - toastViewportVariants base: focus-visible:shadow-[var(--shadow-focus)] → --shadow-focus
    - toastViewportVariants base: forced-colors:focus-visible:outline-solid →
    - toastViewportVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - toastViewportVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - toastViewportVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - toastViewportVariants base: rounded-lg → --radius-lg
### TopBarBrand
- TopBarBrand (components[] · packages/ui/src/organisms/top-bar/types.ts · @stack-and-flow/ui): Consumer-supplied leading identity; a home link is customary but not required.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/top-bar/useTopBar.ts; see Surface anatomy
### TopBarEnd
- TopBarEnd (components[] · packages/ui/src/organisms/top-bar/types.ts · @stack-and-flow/ui): Consumer-supplied trailing content, visible in both layouts by default or moved into the compact sheet.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/top-bar/useTopBar.ts; see Surface anatomy
### TopBarMobileTrigger
- TopBarMobileTrigger (components[] · packages/ui/src/organisms/top-bar/types.ts · @stack-and-flow/ui): Consumer-supplied mobile dialog trigger.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/top-bar/useTopBar.ts; see Surface anatomy
### TopBarSearchCompact
- TopBarSearchCompact (components[] · packages/ui/src/organisms/top-bar/types.ts · @stack-and-flow/ui): Compact search launcher.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/top-bar/useTopBar.ts; see Surface anatomy
### TopBarSearchFull
- TopBarSearchFull (components[] · packages/ui/src/organisms/top-bar/types.ts · @stack-and-flow/ui): Full-width search launcher.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/top-bar/useTopBar.ts; see Surface anatomy
### TopBarUserMenu
- TopBarUserMenu (components[] · packages/ui/src/organisms/top-bar/types.ts · @stack-and-flow/ui): Consumer-supplied account control.
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants({ tone: 'surface-1', elevation: 0, padding: 'none', radius: 'none' }) · packages/ui/src/organisms/top-bar/useTopBar.ts; see Surface anatomy
### badgeVariants
- badgeVariants (components[] · packages/ui/src/atoms/badge/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - badgeVariants base: gap-1.5 → --spacing
    - badgeVariants base: py-1.5 → --spacing
    - badgeVariants base: px-2.5 → --spacing
    - badgeVariants base: rounded-none → --radius-none
    - badgeVariants base: font-sans → --font-sans
    - badgeVariants base: text-label-default → --text-label-default
    - badgeVariants variant=soft: shadow-edge → --shadow-edge
    - badgeVariants variant=solid: shadow-none → unresolved
### burstParticles
- burstParticles (components[] · packages/ui/src/primitives/particles/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
### chipVariants
- chipVariants (components[] · packages/ui/src/atoms/chip/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - chipVariants base: gap-1.5 → --spacing
    - chipVariants base: px-2.5 → --spacing
    - chipVariants base: py-1.5 → --spacing
    - chipVariants base: rounded-none → --radius-none
    - chipVariants base: shadow-edge → --shadow-edge
    - chipVariants base: font-sans → --font-sans
    - chipVariants base: text-label-default → --text-label-default
    - chipVariants mode=toggle: data-[state=on]:shadow-[var(--shadow-edge-strong),var(--shadow-glow-base)] → --shadow-edge-strong, --shadow-glow-base
    - chipVariants mode=toggle: focus-visible:shadow-focus → --shadow-focus
    - chipVariants mode=toggle: data-[state=on]:focus-visible:shadow-focus → --shadow-focus
    - chipVariants mode=link: focus-visible:shadow-focus → --shadow-focus
    - chipVariants mode=link: aria-[current=page]:shadow-[var(--shadow-edge-strong)] → --shadow-edge-strong
    - chipVariants mode=link: aria-[current=true]:shadow-[var(--shadow-edge-strong)] → --shadow-edge-strong
    - chipVariants mode=link: aria-[current=page]:focus-visible:shadow-focus → --shadow-focus
    - chipVariants mode=link: aria-[current=true]:focus-visible:shadow-focus → --shadow-focus
### cn
- cn (components[] · packages/ui/src/lib/cn.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
### footerHeadingVariants
- footerHeadingVariants (components[] · packages/ui/src/organisms/footer/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - footerHeadingVariants base: font-display → --font-display
    - footerHeadingVariants base: text-label-eyebrow → --text-label-eyebrow
### labelVariants
- labelVariants (components[] · packages/ui/src/primitives/label/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - labelVariants base: font-sans → --font-sans
    - labelVariants base: text-label-default → --text-label-default
    - labelVariants variant=choice: font-[var(--text-body-default--font-weight)] → --text-body-default--font-weight
### menuVariants
- menuVariants (components[] · packages/ui/src/molecules/menu/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - menuVariants base: p-2 → --spacing-2
    - menuVariants base: font-sans → --font-sans
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'none' }) · packages/ui/src/molecules/menu/types.ts; see Surface anatomy
    - surfaceVariants({ tone: 'overlay', padding: 'none', radius: 'xl' }) · packages/ui/src/molecules/menu/useMenu.ts; see Surface anatomy
### navListVariants
- navListVariants (components[] · packages/ui/src/molecules/nav-list/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - navListVariants base: font-sans → --font-sans
    - surfaceVariants({ tone: 'surface-2', elevation: 0, padding: 'none', radius: 'md' }) · packages/ui/src/molecules/nav-list/useNavList.ts; see Surface anatomy
### noticeVariants
- noticeVariants (components[] · packages/ui/src/molecules/notice/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - noticeAppearanceVariants base: gap-3 → --spacing-3
    - noticeAppearanceVariants base: px-4 → --spacing-4
    - noticeAppearanceVariants base: py-3 → --spacing-3
    - noticeAppearanceVariants base: font-sans → --font-sans
    - noticeAppearanceVariants size=md: text-body-default → --text-body-default
    - noticeAppearanceVariants size=sm: gap-2 → --spacing-2
    - noticeAppearanceVariants size=sm: px-3 → --spacing-3
    - noticeAppearanceVariants size=sm: py-2 → --spacing-2
    - noticeAppearanceVariants size=sm: rounded-md → --radius-md
    - noticeAppearanceVariants size=sm: text-label-default → --text-label-default
    - surfaceVariants({ tone: 'surface-1', elevation: 1, padding: 'none', radius: 'lg' }) · packages/ui/src/molecules/notice/types.ts; see Surface anatomy
### progressBarVariants
- progressBarVariants (components[] · packages/ui/src/atoms/progress-bar/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - progressBarVariants size=lg: rounded-none → --radius-none
    - progressBarVariants size=lg: shadow-well → --shadow-well
    - progressBarVariants edge=true: rounded-none → --radius-none
    - progressBarVariants {"size":"sm","edge":"false"}: rounded-none → --radius-none
### radioGroupVariants
- radioGroupVariants (components[] · packages/ui/src/atoms/radio-group/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - radioGroupIndicatorVariants base: rounded-full → --radius-full
    - radioGroupItemVariants base: p-0 → --spacing-0
    - radioGroupItemVariants base: rounded-full → --radius-full
    - radioGroupItemVariants base: focus-visible:shadow-[var(--shadow-focus)] → --shadow-focus
    - radioGroupItemVariants base: forced-colors:focus-visible:shadow-none → unresolved
    - radioGroupItemVariants base: forced-colors:focus-visible:outline-solid →
    - radioGroupItemVariants base: forced-colors:focus-visible:outline-(length:--focus-width) → --focus-width
    - radioGroupItemVariants base: forced-colors:focus-visible:outline-offset-(--focus-offset) → --focus-offset
    - radioGroupItemVariants base: forced-colors:focus-visible:outline-[color:Highlight] →
    - radioGroupRootVariants orientation=vertical: gap-1 → --spacing-1
    - radioGroupRootVariants orientation=horizontal: gap-x-6 → --spacing-6
    - radioGroupRootVariants orientation=horizontal: gap-y-1 → --spacing-1
    - radioGroupRowVariants base: gap-2 → --spacing-2
    - radioGroupRowVariants base: font-sans → --font-sans
    - radioGroupRowVariants base: text-label-default → --text-label-default
### sliderVariants
- sliderVariants (components[] · packages/ui/src/atoms/slider/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
### statVariants
- statVariants (components[] · packages/ui/src/atoms/stat/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - statVariants base: rounded-lg → --radius-lg
    - statVariants base: shadow-[var(--shadow-edge),var(--shadow-elev-1)] → --shadow-edge, --shadow-elev-1
    - statVariants base: data-[state=highlighted]:shadow-[var(--shadow-edge),var(--shadow-glow-base)] → --shadow-edge, --shadow-glow-base
    - statVariants size=md: gap-1.5 → --spacing
    - statVariants size=md: px-4 → --spacing-4
    - statVariants size=md: py-3 → --spacing-3
    - statVariants size=sm: gap-1 → --spacing-1
    - statVariants size=sm: px-3 → --spacing-3
    - statVariants size=sm: py-2.5 → --spacing
### statusDotVariants
- statusDotVariants (components[] · packages/ui/src/atoms/status-dot/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - statusDotVariants base: rounded-none → --radius-none
    - statusDotVariants state=live: shadow-glow-hot → --shadow-glow-hot
    - statusDotVariants state=standby: shadow-glow-hot → --shadow-glow-hot
### surfaceVariants
- surfaceVariants (components[] · packages/ui/src/primitives/surface/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - surfaceVariants tone=surface-1: `bg-surface-1 ${sheen}` → unresolved
    - surfaceVariants tone=surface-2: `bg-surface-2 ${sheen}` → unresolved
    - surfaceVariants tone=surface-3: `bg-surface-3 ${sheen}` → unresolved
    - surfaceVariants tone=well: shadow-[var(--shadow-well)] → --shadow-well
    - surfaceVariants tone=overlay: shadow-[var(--shadow-edge-strong),var(--shadow-elev-3)] → --shadow-edge-strong, --shadow-elev-3
    - surfaceVariants padding=none: p-0 → --spacing-0
    - surfaceVariants padding=sm: p-3 → --spacing-3
    - surfaceVariants padding=md: p-6 → --spacing-6
    - surfaceVariants padding=lg: p-8 → --spacing-8
    - surfaceVariants radius=none: rounded-none → --radius-none
    - surfaceVariants radius=md: rounded-md → --radius-md
    - surfaceVariants radius=lg: rounded-lg → --radius-lg
    - surfaceVariants radius=xl: rounded-xl → --radius-xl
    - surfaceVariants radius=full: rounded-full → --radius-full
    - surfaceVariants {"tone":"raisedTones","elevation":"0"}: shadow-edge → --shadow-edge
    - surfaceVariants {"tone":"raisedTones","elevation":"1"}: shadow-[var(--shadow-edge),var(--shadow-elev-1)] → --shadow-edge, --shadow-elev-1
    - surfaceVariants {"tone":"raisedTones","elevation":"2"}: shadow-[var(--shadow-edge-strong),var(--shadow-elev-2)] → --shadow-edge-strong, --shadow-elev-2
    - surfaceVariants {"tone":"raisedTones","elevation":"3"}: shadow-[var(--shadow-edge-strong),var(--shadow-elev-3)] → --shadow-edge-strong, --shadow-elev-3
    - surfaceVariants({ tone, elevation: raised ? (elevation ?? 1) : null, padding, radius }) · packages/ui/src/primitives/surface/useSurface.ts; see Surface anatomy
### tabsVariants
- tabsVariants (components[] · packages/ui/src/molecules/tabs/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - tabsVariants base: gap-0 → --spacing-0
    - surfaceVariants({ tone: 'well', padding: 'none', radius: 'md' }) · packages/ui/src/molecules/tabs/useTabs.ts; see Surface anatomy
### tooltipVariants
- tooltipVariants (components[] · packages/ui/src/atoms/tooltip/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - tooltipVariants base: px-2 → --spacing-2
    - tooltipVariants base: py-1 → --spacing-1
    - tooltipVariants base: rounded-sm → --radius-sm
    - tooltipVariants base: shadow-[var(--shadow-edge-strong),var(--shadow-elev-3)] → --shadow-edge-strong, --shadow-elev-3
    - tooltipVariants base: text-label-default → --text-label-default
    - tooltipVariants base: font-sans → --font-sans
### useToast
- useToast (components[] · packages/ui/src/molecules/toast/types.ts · @stack-and-flow/ui)
  - Visual anatomy (source classes; unresolved is not a guessed value):
    - No statically extracted anatomy.
Not exported:
- HoverCard — retired; use Popover; record docs/components/hover-card/RETIRED.md (catalog[] · docs/catalog.json)
- ListItem row variant — absorbed into ListItem; legacy name NoteItem (catalog[] · docs/catalog.json)
- ListItem row variant — absorbed into ListItem; legacy name ArticleItem (catalog[] · docs/catalog.json)
- ListItem row variant — absorbed into ListItem; legacy name StreamItem (catalog[] · docs/catalog.json)
- Toast — family; exported as ToastProvider, useToast (catalog[] · docs/catalog.json)
- CommunityGrid — composition; compose CommunityCard (catalog[] · docs/catalog.json)
- GalleryLightbox — composition; compose Dialog, Carousel, PhotoFrame (catalog[] · docs/catalog.json)
- HomePage — composition; compose TopBar, Hero, LogoBurst, BorderTrace, Carousel, Card, Illustration, Closing, SectionShell (catalog[] · docs/catalog.json)
- MobileMenu — composition; compose NavList, SocialLinks (catalog[] · docs/catalog.json)
- ProjectsGrid — composition; compose ProjectCard (catalog[] · docs/catalog.json)
- UserMenu — composition; compose Avatar, Menu (catalog[] · docs/catalog.json)

## Usage rules

- absolute-deadline-text: deadlineText; approved; Countdown; Human-readable date, time and timezone describing the absolute deadline independently of the changing remaining duration. (propNaming[] · skills/_shared/prop-naming.json)
- accent-line-break: accentBreak; approved; Heading, SectionHeader, Text; Whether the component's trailing text accent begins on a separate visual line. (propNaming[] · skills/_shared/prop-naming.json)
- accessible-name: label; approved; Avatar, Breadcrumb, BreadcrumbItem, ButtonGroup, Carousel, CarouselItem, ChipGroup, ChipGroupOption, CommandPalette, CommandPaletteItem, Countdown, Embed, Field, FooterNavigation, FooterNavigationItem, Icon, IconButton, Illustration, Kbd, LanguageSwitcher, LanguageSwitcherItem, Logo, LogoBurst, NavList, NavListAction, Pagination, PopoverContent, Pressable, ProgressBar, ProjectCardCode, RadioGroup, SearchTrigger, Slider, SocialLinkItem, SocialLinks, Spinner, Stat, StepMeter, Table, Tabs, TerminalCard, Timeline, ToastProvider, Toggle, TopBar, TopBarMobileNavigation; The accessible name of the control or displayed magnitude. (propNaming[] · skills/_shared/prop-naming.json)
- action-alternative-text: actionAltText; approved; Toast; Text describing how to perform a transient component's action through another, persistent route. (propNaming[] · skills/_shared/prop-naming.json)
- active-row: activeRowId; approved; Table; Id of the consumer-designated current row of a data collection, exposed as aria-current and given a distinct non-color cue; independent of selection. (propNaming[] · skills/_shared/prop-naming.json)
- anchor-zone-binding: zone; approved; ; Bind a rendered HomeTemplateAnchor to its configured zone key. (propNaming[] · skills/_shared/prop-naming.json)
- animation-paused: animationPaused; approved; ; Whether a decorative effect pauses its idle animation at the current pose. (propNaming[] · skills/_shared/prop-naming.json)
- announcement-label: announcementLabel; approved; ToastProvider; Localizable prefix that assistive technology announces before the content of each transient notification. (propNaming[] · skills/_shared/prop-naming.json)
- aspect-ratio: ratio; approved; AspectRatio, Embed, PhotoFrame; The width-to-height proportion of a reserved media or content region, independent of its rendered dimensions. (propNaming[] · skills/_shared/prop-naming.json)
- auto-dismiss-duration: duration; approved; Toast; Time in milliseconds a transient component stays visible before dismissing itself; Infinity disables auto-dismissal. (propNaming[] · skills/_shared/prop-naming.json)
- border-trace-mode: traceMode; proposed; BorderTrace; Pattern followed by a decorative border trace. (propNaming[] · skills/_shared/prop-naming.json)
- card-link-action-label: actionLabel; approved; ArticleFeature; Visible text of a whole-card link's action affordance, rendered as paint and text only because the card element is the single link. (propNaming[] · skills/_shared/prop-naming.json)
- carousel-presentation: presentation; proposed; Carousel; Select a coordinated Carousel stage with its own slide layout, motion and visual position cue. (propNaming[] · skills/_shared/prop-naming.json)
- carousel-track-layout: trackLayout; approved; Carousel; Layout and scrollbar presentation of a carousel scrolling track. (propNaming[] · skills/_shared/prop-naming.json)
- character-counter: counter; approved; Field; Current length and maximum length of a text control, shown as a visible counter that changes tone when exceeded. (propNaming[] · skills/_shared/prop-naming.json)
- checked-change: onCheckedChange; approved; Checkbox, Switch; Notification of a user-driven change of a binary or mixed checked state, receiving the next checked state. (propNaming[] · skills/_shared/prop-naming.json)
- choice-options: options; approved; ChipGroup, RadioGroup, Select; Ordered list of selectable options, each with a value, a visible text label and optional per-option disabled state; item shape is component-specific. (propNaming[] · skills/_shared/prop-naming.json)
- choreography-zone-table: zoneTable; approved; ; Ordered scroll-choreography zone table. (propNaming[] · skills/_shared/prop-naming.json)
- clock-initialization-message: initializingText; approved; Countdown; Readable placeholder while a time-based display has not yet sampled its client clock. (propNaming[] · skills/_shared/prop-naming.json)
- close-auto-focus: onCloseAutoFocus; approved; DialogContent, PopoverContent; Callback invoked before Popover or DialogContent returns focus on close. (propNaming[] · skills/_shared/prop-naming.json)
- collection-filtering: filtering; approved; CommandPalette; Whether a searchable collection filters its consumer-supplied entries with its built-in matcher or renders them unchanged because the consumer already filtered them. (propNaming[] · skills/_shared/prop-naming.json)
- collection-items: items; approved; Breadcrumb, Carousel, CommandPalette, FooterNavigation, LanguageSwitcher, Menu, MenuSubmenuItem, NavList, ProjectCardCode, ProjectCardTags, SocialLinks, Tabs, TerminalCardList, Timeline, TopBar; Ordered data describing the entries a composite component renders, such as tabs, menu entries or navigation links; the entry shape is component-specific. (propNaming[] · skills/_shared/prop-naming.json)
- committed-value-change: onValueCommit; approved; Slider; Notification of the final value when the user ends a continuous interaction such as a drag or a keyboard step. (propNaming[] · skills/_shared/prop-naming.json)
- compact-presentation: compact; approved; SearchTrigger; Shows the compact icon-only presentation of a labelled launcher while retaining its accessible name and activation behavior. (propNaming[] · skills/_shared/prop-naming.json)
- consumer-selected-condition: state; approved; StatusDot; The consumer-selected interpretation of a measurement or position marker; values and domain are component-specific, independent of automatic thresholds. (propNaming[] · skills/_shared/prop-naming.json)
- container-edge-placement: edge; approved; ProgressBar; Pins a thin decorative-or-status strip to the bottom edge of its positioned container, spanning its full width. (propNaming[] · skills/_shared/prop-naming.json)
- content-description: description; approved; AlertDialogContent, ArticleFeature, Card, DialogContent, EmptyState; Optional visible short plain text that explains the content or purpose of its element, rendered next to its title (propNaming[] · skills/_shared/prop-naming.json)
- content-detail: detail; approved; ArticleFeature; Short visible factual detail shown beside a content unit's context label, such as reading time or publication date; never an accessible description and never a control prop. (propNaming[] · skills/_shared/prop-naming.json)
- content-metadata: metadata; approved; DetailHeader; Ordered label/value facts about a content unit, rendered as a description list. (propNaming[] · skills/_shared/prop-naming.json)
- content-tags: tags; approved; DetailHeader; Ordered short classification labels of a content unit, rendered as non-interactive pills. (propNaming[] · skills/_shared/prop-naming.json)
- control-label-wrap: labelWrap; approved; Button, Tabs; Whether a control permits its visible label to wrap, including inside long unbroken words. (propNaming[] · skills/_shared/prop-naming.json)
- corner-radius: radius; approved; Pressable, Surface; Preset corner radius of a container, mapped to radius tokens. (propNaming[] · skills/_shared/prop-naming.json)
- cover-badge: coverBadge; approved; ArticleFeatureCover; Short non-interactive category or flag annotation rendered as a Badge over or beside a media cover or poster, outside selectable-option semantics. (propNaming[] · skills/_shared/prop-naming.json)
- cross-axis-alignment: alignItems; approved; Cluster, Grid, Stack; Alignment of a layout container's children along its cross axis. (propNaming[] · skills/_shared/prop-naming.json)
- deadline-expiration: onExpire; approved; Countdown; Notification that the client observed a countdown deadline reached, receiving the expired instant in Unix epoch milliseconds. (propNaming[] · skills/_shared/prop-naming.json)
- deadline-instant: deadline; approved; Countdown; Absolute instant at which a countdown reaches zero, expressed as Unix epoch milliseconds. (propNaming[] · skills/_shared/prop-naming.json)
- decorative-burst-trigger-ref: burstRef; proposed; LogoBurst; Imperative ref exposing the decorative logo burst. (propNaming[] · skills/_shared/prop-naming.json)
- decorative-cover-mark: coverMark; approved; ArticleFeatureCover; One noninteractive decorative artwork element beside the generative cover word, never replacement media, a badge or a source of meaning. (propNaming[] · skills/_shared/prop-naming.json)
- decorative-cover-word: coverWord; approved; ArticleFeatureCover; Oversized decorative word rendered as visual identity inside a media cover region and hidden from assistive technology. (propNaming[] · skills/_shared/prop-naming.json)
- decorative-index: index; approved; ProjectCard; Decorative editorial identifier for a content card, not a collection position or selection state. (propNaming[] · skills/_shared/prop-naming.json)
- decorative-separation: decorative; approved; Divider; Whether passive visual decoration is hidden from assistive technology rather than exposed as meaningful content, such as a separator beside text or a measurement diagram inside a named action. (propNaming[] · skills/_shared/prop-naming.json)
- dialog-action-placement: actionsPlacement; proposed; DialogContent; Select where a Dialog sheet renders its existing consumer-supplied actions. (propNaming[] · skills/_shared/prop-naming.json)
- dialog-header-layout: headerLayout; approved; AlertDialogContent, DialogContent; The arrangement of the title line and description in DialogContent and AlertDialogContent. (propNaming[] · skills/_shared/prop-naming.json)
- dialog-overlay-scope: overlayScope; approved; AlertDialogContent, DialogContent; The layout boundary of a Dialog or AlertDialog modal overlay grid. (propNaming[] · skills/_shared/prop-naming.json)
- dialog-title-overflow: titleOverflow; proposed; DialogContent; Select whether a Dialog sheet's visible owned title remains unchanged or is limited to two lines without changing its string. (propNaming[] · skills/_shared/prop-naming.json)
- disclosure-motion: motion; approved; CollapsibleTrigger; Opt out of movement on a disclosure trigger and its decorative caret. (propNaming[] · skills/_shared/prop-naming.json)
- disclosure-presence: presence; approved; CollapsibleContent; Lifetime of a disclosed subtree when its disclosure is closed. (propNaming[] · skills/_shared/prop-naming.json)
- dismiss-label: dismissLabel; approved; CommandPalette, DialogContent, Toast, TopBarMobileNavigation; Localizable accessible name of a component's built-in close or dismiss control. (propNaming[] · skills/_shared/prop-naming.json)
- effect-profile: profile; approved; ; A named preset of engine parameters for a decorative effect layer. (propNaming[] · skills/_shared/prop-naming.json)
- effect-progress: progress; approved; ; Consumer-supplied normalized local progress used to evaluate a decorative effect scene. (propNaming[] · skills/_shared/prop-naming.json)
- effect-scene: scene; approved; ; A named pose family of a decorative effect, optionally evaluated at consumer-supplied local progress. (propNaming[] · skills/_shared/prop-naming.json)
- end-items: endItems; approved; ; Ordered secondary entries that a navigation region pins to its end, visually separated from its main collection, with the same entry shape as that region's items. (propNaming[] · skills/_shared/prop-naming.json)
- entrance-delay: delay; approved; ; A finite nonnegative entrance delay in milliseconds. (propNaming[] · skills/_shared/prop-naming.json)
- entry-action-select: onSelect; approved; Menu, NavListAction; per-entry activation callback for an action entry with no destination (propNaming[] · skills/_shared/prop-naming.json)
- expired-deadline-message: expiredText; approved; Countdown; Visible text explaining that a countdown's target instant has been reached. (propNaming[] · skills/_shared/prop-naming.json)
- external-links: links; approved; DetailHeader; Ordered external destinations related to a content unit, each opened in a new browsing context. (propNaming[] · skills/_shared/prop-naming.json)
- field-aside: aside; approved; Field; Consumer-supplied rich secondary description for one form control, independent of validation. (propNaming[] · skills/_shared/prop-naming.json)
- field-error: error; approved; Field; Consumer-supplied validation message that marks the form control invalid and is linked to it as its description. (propNaming[] · skills/_shared/prop-naming.json)
- field-guidance-tone: hintTone; proposed; Field; Consumer-selected semantic treatment of a Field hint subordinate to the existing error-message precedence and invalidity contract. (propNaming[] · skills/_shared/prop-naming.json)
- field-hint: hint; approved; Field; Muted help text shown with a form control and linked to it as its description. (propNaming[] · skills/_shared/prop-naming.json)
- field-message-content: children; proposed; FieldMessage; Consumer-authored content shown as one form-control annotation: ReactNode for description, plain text for semantic tones. (propNaming[] · skills/_shared/prop-naming.json)
- filled-glyph: filled; approved; Icon; Renders a stroke glyph with a solid currentColor fill in addition to its stroke. (propNaming[] · skills/_shared/prop-naming.json)
- floating-align: align; approved; Menu, PopoverContent; Alignment of floating content along the chosen side of its trigger (start, center or end) before collision handling. (propNaming[] · skills/_shared/prop-naming.json)
- floating-side: side; approved; Menu, PopoverContent, Tooltip; The preferred side of the trigger where floating content is placed before collision handling. (propNaming[] · skills/_shared/prop-naming.json)
- grid-columns: columnCount; approved; Grid; Number of equal-width columns of a grid layout container. (propNaming[] · skills/_shared/prop-naming.json)
- grid-item-row-span: rowSpan; approved; GridItem; Number of implicit grid rows that one item of a grid layout container occupies. (propNaming[] · skills/_shared/prop-naming.json)
- grid-item-span: span; approved; GridItem; Number of grid columns that one item of a grid layout container occupies. (propNaming[] · skills/_shared/prop-naming.json)
- group-caption: caption; approved; SocialLinks; Optional visible contextual text accompanying a grouped collection, distinct from its accessible-name input. (propNaming[] · skills/_shared/prop-naming.json)
- header-status-text: statusText; approved; DialogContent; Short visible plain-text note shown beside a panel's heading that reports the current state of its content, such as a saved draft. (propNaming[] · skills/_shared/prop-naming.json)
- heading-eyebrow: eyebrow; approved; ArticleFeature, Card, Closing, CommunityCard, DetailHeader, Hero, ProjectCard, SectionHeader; Short contextual text rendered before a component's primary heading. (propNaming[] · skills/_shared/prop-naming.json)
- heading-id: titleId; approved; SectionHeader; Consumer-supplied DOM ID of a composite component's heading, distinct from the composite root's native id. (propNaming[] · skills/_shared/prop-naming.json)
- heading-level: level; approved; ArticleFeature, Card, Closing, CommunityCard, DetailHeader, EmptyState, FooterNavigation, Heading, Hero, ListItemTitle, ProjectCard, SectionHeader; Native semantic rank of a rendered heading, independent of its visual typography. (propNaming[] · skills/_shared/prop-naming.json)
- heading-title: title; approved; AlertDialogContent, ArticleFeature, Card, Closing, CommunityCard, DetailHeader, DialogContent, EmptyState, Hero, ProjectCard, SectionHeader, TopBarMobileNavigation; Visible primary heading text identifying a page, section or content unit. (propNaming[] · skills/_shared/prop-naming.json)
- heading-title-variant: titleVariant; approved; Closing, Hero; Display-title typography recipe of the heading slot a composite component owns, chosen from the Heading recipes that component supports. (propNaming[] · skills/_shared/prop-naming.json)
- host-fill: fill; approved; Panel, Tabs; Opt in to filling a definite-height host's block size, with fixed chrome and an internal native scrolling region; absence keeps content-sized height. (propNaming[] · skills/_shared/prop-naming.json)
- icon-glyph-name: name; approved; Icon; Identifier of the glyph that the Icon component draws from the closed system icon set. (propNaming[] · skills/_shared/prop-naming.json)
- icon-placement: iconPosition; approved; Button; Which side of the visible label a component's decorative icon slot is rendered on. (propNaming[] · skills/_shared/prop-naming.json)
- illustration-layout-seed: seed; proposed; Illustration; Seed for deterministic placement of illustration geometry. (propNaming[] · skills/_shared/prop-naming.json)
- image-caption: imageCaption; approved; PhotoFrame; Optional plain-text caption associated with one image figure, providing context or accurately supplied credit separately from the image's alternative text. (propNaming[] · skills/_shared/prop-naming.json)
- image-caption-placement: captionPlacement; approved; PhotoFrame; Placement of the existing native image caption below the media or over its logical lower edge. (propNaming[] · skills/_shared/prop-naming.json)
- image-fit: fit; approved; Illustration, PhotoFrame; How a replaced image is scaled inside its already-reserved viewport: fill and crop (cover) or show whole and letterbox (contain). (propNaming[] · skills/_shared/prop-naming.json)
- image-focal-point: focalPoint; approved; PhotoFrame; A supported alignment preset that selects which area of a cover-cropped image is prioritized within its reserved viewport. (propNaming[] · skills/_shared/prop-naming.json)
- initial-uncontrolled-open: defaultOpen; approved; AlertDialog, Collapsible, CommandPalette, Dialog, Menu, NavList, Popover; Initial visibility of an uncontrolled disclosure, floating or transient component. (propNaming[] · skills/_shared/prop-naming.json)
- initial-uncontrolled-pressed: defaultPressed; approved; Chip, Toggle; Initial pressed state of an uncontrolled toggle control. (propNaming[] · skills/_shared/prop-naming.json)
- initial-uncontrolled-sort: defaultSort; approved; Table; Initial sort state of a collection that manages its sort internally, or null for the supplied order. (propNaming[] · skills/_shared/prop-naming.json)
- initial-uncontrolled-value: defaultValue; approved; Carousel, ChipGroup, RadioGroup, Select, Slider, Table, Tabs; The initial value of an uncontrolled interactive component. (propNaming[] · skills/_shared/prop-naming.json)
- inline-caption-layout: inline; approved; SocialLinks; Whether a collection's visible caption and its content share a wrapping row instead of being stacked vertically. (propNaming[] · skills/_shared/prop-naming.json)
- inner-padding: padding; approved; CollapsibleContent, DialogContent, Surface; Preset inner spacing between a container's edge and its content, mapped to spacing tokens. (propNaming[] · skills/_shared/prop-naming.json)
- interaction-drag-rotate: dragRotate; approved; ; Whether the user may drag a decorative effect to rotate it away from its scene pose before it springs back. (propNaming[] · skills/_shared/prop-naming.json)
- interaction-flip-gesture: flip; approved; ; Whether the user may toggle a decorative effect’s 180° presentation through a flip gesture. (propNaming[] · skills/_shared/prop-naming.json)
- interaction-interactive-mode: interactive; approved; ; Whether a decorative component switches from its decorative posture to a focusable, announced interactive posture. (propNaming[] · skills/_shared/prop-naming.json)
- interaction-modality: modal; approved; Popover; Whether an open floating dialog restricts focus, assistive-technology access and pointer interaction to its own content instead of allowing interaction with the surrounding page. (propNaming[] · skills/_shared/prop-naming.json)
- interaction-pose-change: onPoseChange; approved; ; Notification of a user-driven decorative-effect pose change, reported in component-specific units. (propNaming[] · skills/_shared/prop-naming.json)
- interactive-value-change: onValueChange; approved; Carousel, ChipGroup, RadioGroup, Select, Slider, Table, Tabs; Notification of a user-driven value change in an interactive component. (propNaming[] · skills/_shared/prop-naming.json)
- isotipo-placement: isotipoPlacement; approved; ; Select whether HomeTemplate travels between measured isotipo slots or keeps the mark in the selected slot with a scroll-independent base pose. (propNaming[] · skills/_shared/prop-naming.json)
- item-presentation-status: status; approved; ListItem; Data state of the represented entity, such as lifecycle or availability. (propNaming[] · skills/_shared/prop-naming.json)
- keyboard-shortcut-hint: shortcut; approved; CommandPaletteItem, MenuEntry, SearchTrigger; Display-only text showing a keyboard combination associated with an action; it does not register or parse a binding. (propNaming[] · skills/_shared/prop-naming.json)
- label-layout: layout; approved; Field; Arrangement of a control and its label: label stacked above the control, or the control beside its label in one row. (propNaming[] · skills/_shared/prop-naming.json)
- layer-opacity: opacity; approved; ; The opacity of a decorative effect layer, a number from 0 to 1. (propNaming[] · skills/_shared/prop-naming.json)
- layout-collapse-below: collapseBelow; approved; Grid; Viewport width in CSS pixels at and below which a layout container drops to a single column; above it the container keeps its columns. (propNaming[] · skills/_shared/prop-naming.json)
- layout-gap: gap; approved; Cluster, Grid, SocialLinks, Stack; Token-backed spacing between adjacent children of a layout container, including row and column gaps when it wraps. (propNaming[] · skills/_shared/prop-naming.json)
- layout-orientation: orientation; approved; Divider, RadioGroup; Main axis of a component's items or of a semantic separator; an interactive collection's arrow-key navigation follows that axis. (propNaming[] · skills/_shared/prop-naming.json)
- leading-icon: icon; approved; Badge, Button, Chip, ChipGroupOption, CommandPaletteItem, EmptyState, FieldMessage, IconButton, Input, LanguageSwitcherItem, MenuEntry, NavList, NavListAction, Notice, SocialLinkItem, Timeline, Toast, Toggle; Optional decorative icon rendered beside a component's text label (before it by default) and hidden from assistive technology. Button alone may place this icon before or after its label, after it by default. Toggle alone also accepts a required decorative icon as its sole visible content, with a required accessible label. IconButton alone requires one decorative ReactElement icon, named separately by its required label. (propNaming[] · skills/_shared/prop-naming.json)
- leading-status-badge: statusBadge; approved; Card, ProjectCard; Optional consumer-supplied non-interactive status node rendered before a component primary heading. (propNaming[] · skills/_shared/prop-naming.json)
- line-particle-direction: lineDirection; approved; ; Screen-space movement direction of the line particle family. (propNaming[] · skills/_shared/prop-naming.json)
- localized-messages: messages; approved; Carousel, CommandPalette, DetailHeader, Pagination, Table, Timeline; Optional, component-specific overrides for localizable built-in text and text formatters. (propNaming[] · skills/_shared/prop-naming.json)
- main-axis-distribution: justifyContent; approved; Cluster, Stack; Distribution of a layout container's children along its main axis when free space is available. (propNaming[] · skills/_shared/prop-naming.json)
- measurement-text-equivalent: valueText; approved; ProgressBar, Slider; A contextual text equivalent of a normalized displayed magnitude or determinate task-progress value. (propNaming[] · skills/_shared/prop-naming.json)
- menu-entry-kind: kind; approved; MenuEntry, NavList; The kind of a data-driven menu or navigation entry: action, destination link, separator, group label or submenu. (propNaming[] · skills/_shared/prop-naming.json)
- message-summary: summary; approved; Notice, Toast; Short required lead sentence of a status message, shown first and emphasized, that states the situation in words. (propNaming[] · skills/_shared/prop-naming.json)
- modal-action-pending: pending; approved; AlertDialog, Dialog; A consumer-declared action is in flight for a modal, temporarily locking its owned dismissal controls. (propNaming[] · skills/_shared/prop-naming.json)
- native-scrollbar-visibility: hideScrollbar; proposed; Carousel; Visually hide a native scrollbar without removing the scroll container or its scrolling behavior. (propNaming[] · skills/_shared/prop-naming.json)
- navigation-intent: onNavigate; approved; Breadcrumb, Menu, NavList, Pagination, TopBar; Notification that the user activated a link entry rendered by the component, with the entry and the originating event; preventing the event's default lets a client-side router handle the navigation. (propNaming[] · skills/_shared/prop-naming.json)
- new-tab-navigation: external; approved; Chip, Link, SocialLinkItem; The link opens its destination in a new browsing context with safe rel values and an external cue. (propNaming[] · skills/_shared/prop-naming.json)
- new-tab-notice: newTabText; approved; Chip, DetailHeader, Link, SocialLinks; Readable text announcing that a link opens in a new tab, rendered for assistive technology. (propNaming[] · skills/_shared/prop-naming.json)
- open-change: onOpenChange; approved; AlertDialog, Collapsible, CommandPalette, Dialog, Menu, NavList, Popover; Notification requesting the next boolean open state after a supported user interaction or component-owned timer. (propNaming[] · skills/_shared/prop-naming.json)
- open-state: open; approved; AlertDialog, Collapsible, CommandPalette, Dialog, Menu, NavList, Popover; Controlled visibility of a component's disclosed, floating or transient content, such as a collapsible group, panel or notification. (propNaming[] · skills/_shared/prop-naming.json)
- orbit-turn-count: turns; proposed; BorderTrace; Number of turns in a decorative perimeter orbit. (propNaming[] · skills/_shared/prop-naming.json)
- page-count: pageCount; approved; Pagination; Total number of pages of a paginated collection, supplied by the consumer. (propNaming[] · skills/_shared/prop-naming.json)
- page-href: getHref; approved; Pagination; Function that returns the native destination URL of one page of a paginated collection; called during render with an integer page and expected to be pure. (propNaming[] · skills/_shared/prop-naming.json)
- panel-accent-edge: accentEdge; proposed; Panel; opt in to a passive, inherited-color logical-start Panel edge (propNaming[] · skills/_shared/prop-naming.json)
- panel-footer: footer; approved; Card; Consumer-supplied content following a component's main content. (propNaming[] · skills/_shared/prop-naming.json)
- panel-header: header; approved; Menu; Consumer-supplied introductory content at the start of a panel or neutral section. (propNaming[] · skills/_shared/prop-naming.json)
- particle-emission: particles; proposed; BorderTrace, Card; Whether a decorative effect may emit perimeter particles. (propNaming[] · skills/_shared/prop-naming.json)
- paused-presentation: paused; approved; Avatar; Shows the represented entity as paused or inactive with visual de-emphasis and data-state="paused". (propNaming[] · skills/_shared/prop-naming.json)
- pending-activity: loading; approved; Button, Input; The control has started an operation that is still pending; it stays focusable but cannot be activated again. (propNaming[] · skills/_shared/prop-naming.json)
- pointer-tilt: pointerTilt; approved; ; Whether a decorative effect may apply a bounded pointer-relative tilt when its motion and input policy permits it. (propNaming[] · skills/_shared/prop-naming.json)
- portal-container: container; approved; AlertDialogContent, DialogContent, Portal; The DOM node that a component's portalled content is rendered into instead of the document body. (propNaming[] · skills/_shared/prop-naming.json)
- preset-dimensions: size; approved; Avatar, Button, Countdown, DialogContent, Icon, IconButton, Input, Kbd, ListItem, Logo, Notice, ProgressBar, ProjectCard, Prose, Select, Skeleton, SocialLinks, Spinner, Stat, Switch, Table, Tabs, Timeline, Toggle; Component-specific dimensions from the shared SizeScale preset scale: 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'. (propNaming[] · skills/_shared/prop-naming.json)
- pressed-change: onPressedChange; approved; Chip, Toggle; Notification of a user-driven change of a toggle control's pressed state, with the next boolean. (propNaming[] · skills/_shared/prop-naming.json)
- pressed-state: pressed; approved; Chip, Toggle; Controlled on/off pressed state of a toggle control, exposed as aria-pressed. (propNaming[] · skills/_shared/prop-naming.json)
- primary-value: value; approved; Carousel, CarouselItem, ChipGroup, ChipGroupOption, Pagination, ProgressBar, RadioGroup, Select, Slider, Stat, StepMeter, Table, Tabs; The selected value or displayed measurement; domain and type are component-specific. (propNaming[] · skills/_shared/prop-naming.json)
- progress-fill-color: color; proposed; ProgressBar; Overrides only the filled portion of a progress bar or independent measurement arc with a validated opaque six-digit sRGB hex series color. (propNaming[] · skills/_shared/prop-naming.json)
- quotation-source: source; approved; PullQuote; Visible attribution or contextual source caption accompanying a quotation, outside the quoted passage. (propNaming[] · skills/_shared/prop-naming.json)
- quotation-text: text; approved; PullQuote; Main plain-text passage reproduced as a quotation, excluding separate attribution and optional trailing accent text. (propNaming[] · skills/_shared/prop-naming.json)
- render-mode: mode; approved; Chip; The semantic role and rendered element of a component whose behavior differs per role, when the role is not a visual treatment. (propNaming[] · skills/_shared/prop-naming.json)
- results-busy: busy; approved; CommandPalette; The consumer is refreshing a collection's results; the component shows its loading message, marks the collection aria-busy and announces the pending state. (propNaming[] · skills/_shared/prop-naming.json)
- root-element-ref: ref; approved; BorderTrace, Card, Illustration, LogoBurst, Particles; React 19 ref prop attached to a component's root element. (propNaming[] · skills/_shared/prop-naming.json)
- row-selection: selectable; approved; Table; Enables the component-owned multiple row selection controls of a data collection, including a select-all control. (propNaming[] · skills/_shared/prop-naming.json)
- rule-reference: rule; approved; ; Short code or letter of the review rule that flagged a piece of content, shown next to it. (propNaming[] · skills/_shared/prop-naming.json)
- scene-media: media; approved; Card, Closing, Hero; Consumer-supplied media content in a component, including scene media and neutral section media. (propNaming[] · skills/_shared/prop-naming.json)
- scene-social: social; approved; Hero; Consumer-supplied social content in a scene or neutral section. (propNaming[] · skills/_shared/prop-naming.json)
- scroll-track-coverflow: coverflow; proposed; Carousel; Opt into a rail's scroll-linked 3D presentation of neighboring items around its flat current item. (propNaming[] · skills/_shared/prop-naming.json)
- scroll-track-edge-fade: fadeEdges; proposed; Carousel; Opt in to a decorative alpha fade at both horizontal edges of a native scrolling track. (propNaming[] · skills/_shared/prop-naming.json)
- search-query-change: onQueryChange; approved; CommandPalette; Notification carrying the next search text after each user edit of a component's built-in search field. (propNaming[] · skills/_shared/prop-naming.json)
- section-content-wrap: wrap; approved; Footer, SectionShell; Whether a section frame or the site footer supplies its own centered content wrapper. (propNaming[] · skills/_shared/prop-naming.json)
- section-height: height; approved; SectionShell; A finite policy for reserving a viewport minimum or sizing a section to its content. (propNaming[] · skills/_shared/prop-naming.json)
- section-lede: lede; approved; Closing, DetailHeader, Hero, SectionHeader; Optional introductory paragraph accompanying a section heading. (propNaming[] · skills/_shared/prop-naming.json)
- section-register: register; approved; Footer, SectionShell; The combined visual register selected for a section frame or for the site footer; values and recipes are component-specific. (propNaming[] · skills/_shared/prop-naming.json)
- selection-cardinality: type; approved; ChipGroup; Whether a value-selection group allows at most one selected option or multiple selected options. (propNaming[] · skills/_shared/prop-naming.json)
- selection-placeholder: placeholder; approved; Select; Hint text shown in a choice control while no value is selected; not the accessible name or a default value. (propNaming[] · skills/_shared/prop-naming.json)
- shell-label: shell; approved; TerminalCardBar; Optional supplied shell-name label in terminal-card header chrome. (propNaming[] · skills/_shared/prop-naming.json)
- signal-pulse: pulse; approved; Skeleton, StatusDot; Whether a decorative signal indicator or placeholder plays its pulse animation; reduced-motion preferences always stop it. (propNaming[] · skills/_shared/prop-naming.json)
- single-line-text-truncation: truncate; approved; Text; Opt in to visually eliding overflowing text to one line without removing its underlying content. (propNaming[] · skills/_shared/prop-naming.json)
- slot-composition: asChild; approved; AlertDialogAction, AlertDialogCancel, AlertDialogTrigger, ArticleFeature, BorderTrace, Button, Cluster, DialogClose, DialogTrigger, Grid, GridItem, IconButton, Link, ListItem, Particles, PopoverClose, PopoverTrigger, Pressable, Stack, Surface, Text, VisuallyHidden; Render the component's behavior and styling onto its single child element through Radix Slot instead of its default element. (propNaming[] · skills/_shared/prop-naming.json)
- sort-change: onSortChange; approved; Table; Notification that the user requested a different sort column or direction, receiving the next sort state. (propNaming[] · skills/_shared/prop-naming.json)
- square-particle-direction: squareDirection; approved; ; Screen-space movement direction of the square particle family. (propNaming[] · skills/_shared/prop-naming.json)
- step-count: steps; approved; StepMeter; Total number of discrete steps of a stepped scale. (propNaming[] · skills/_shared/prop-naming.json)
- surface-elevation: elevation; approved; Surface; The elevation treatment of a material surface. (propNaming[] · skills/_shared/prop-naming.json)
- surface-material-tone: tone; approved; AlertDialogContent, Badge, Card, Countdown, FieldMessage, Heading, MenuEntry, NavList, Notice, Panel, Prose, PullQuote, SectionHeader, Surface, Tabs, TerminalCardRow, Text, Timeline, Toast; A component's color role; supported colors are component-specific. (propNaming[] · skills/_shared/prop-naming.json)
- tab-list-full-width: fullWidth; approved; Tabs; Whether a segmented tab list fills available width and distributes triggers equally. (propNaming[] · skills/_shared/prop-naming.json)
- table-cell-vertical-alignment: verticalAlign; approved; Table; Vertical position of content within native table body cells. (propNaming[] · skills/_shared/prop-naming.json)
- table-columns: columns; approved; Table; Ordered column definitions of a data table, each with a stable id, header text and an accessor that renders the cell for a consumer-defined row; the column shape is component-specific. (propNaming[] · skills/_shared/prop-naming.json)
- table-rows: rows; approved; Table; Consumer-defined row records of a data table, each identified by a stable unique id; the component reads only the id and the column accessors, never the product schema. (propNaming[] · skills/_shared/prop-naming.json)
- table-sort: sort; approved; Table; Controlled sort state of a collection: the sorted column id and direction, or null for the supplied order. (propNaming[] · skills/_shared/prop-naming.json)
- terminal-caret: caret; approved; TerminalCardRow; Whether a terminal display row renders a decorative cursor after its value. (propNaming[] · skills/_shared/prop-naming.json)
- time-unit-labels: units; approved; Countdown; Ordered localized labels for the day, hour, minute and second columns of a remaining-time display. (propNaming[] · skills/_shared/prop-naming.json)
- tooltip-content: content; approved; Tooltip; Consumer-supplied content for a component's owned content region. (propNaming[] · skills/_shared/prop-naming.json)
- top-bar-content-width: contentWidth; approved; TopBar; A constrained or full-width inner row that retains gutters in both modes. (propNaming[] · skills/_shared/prop-naming.json)
- top-bar-end-mobile-placement: endPlacement; approved; TopBarMobileNavigation; Placement of TopBar's existing End content in the compact branch. (propNaming[] · skills/_shared/prop-naming.json)
- top-bar-initial-background: initialBackground; approved; TopBar; The initial transparent or solid backing before scrolling, overridden by scroll or explicit state. (propNaming[] · skills/_shared/prop-naming.json)
- top-bar-mobile-navigation: mobileNavigation; approved; TopBar; Opt-in configuration for TopBar's own compact destination navigation. (propNaming[] · skills/_shared/prop-naming.json)
- trace-active: active; proposed; BorderTrace, Card; Explicit activity signal for an orbiting trace. (propNaming[] · skills/_shared/prop-naming.json)
- trailing-actions: actions; approved; AlertDialogContent, Card, Carousel, CollapsibleHeader, Countdown, DialogContent, EmptyState, Notice, Tabs, Toast; Consumer-supplied action content in a component or neutral section. (propNaming[] · skills/_shared/prop-naming.json)
- trailing-arrow: arrow; approved; Link; Whether a link shows its trailing decorative direction arrow; the glyph is derived by the component. (propNaming[] · skills/_shared/prop-naming.json)
- trailing-text-accent: accent; approved; Closing, Heading, Hero, PullQuote, SectionHeader, Text; One optional trailing text run visually emphasized within a display phrase while remaining part of its readable content. (propNaming[] · skills/_shared/prop-naming.json)
- transient-highlight: highlighted; approved; Stat, Timeline; Consumer-controlled, temporary emphasis that draws attention to a component after its content changed. (propNaming[] · skills/_shared/prop-naming.json)
- unavailable-content-fallback: fallback; approved; Embed; Consumer-supplied content a component shows in place of its primary content while that content is unavailable or deliberately withheld. (propNaming[] · skills/_shared/prop-naming.json)
- unavailable-measurement-message: unavailableText; approved; Countdown, Stat; Readable fallback when a numeric or remaining-time display is unavailable and exposes no value. (propNaming[] · skills/_shared/prop-naming.json)
- value-context: delta; approved; Stat; Short secondary text that gives context to a displayed figure, such as its latest change or why it is unavailable. (propNaming[] · skills/_shared/prop-naming.json)
- value-readout: readout; approved; Field; Visible text of a control's current value shown next to its label in an output element linked to the control. (propNaming[] · skills/_shared/prop-naming.json)
- viewport-max-height: maxHeight; approved; Table; Preset maximum block size of a component's own scroll viewport; content beyond it scrolls inside the component, and absence means no cap. (propNaming[] · skills/_shared/prop-naming.json)
- visual-treatment: variant; approved; Badge, Button, ButtonGroup, Card, Carousel, DialogContent, Heading, IconButton, Illustration, Input, Label, Link, ListItem, Logo, Panel, PhotoFrame, ProgressBar, ProjectCard, PullQuote, SectionHeader, Skeleton, SocialLinks, Table, Tabs, Text, Textarea, Timeline; A structural alternative within a component's responsibility. (propNaming[] · skills/_shared/prop-naming.json)
- visually-hidden-label: hideLabel; approved; Field, LanguageSwitcher, Table; Hides a required visible label visually while keeping it in the accessibility tree as the control's name. (propNaming[] · skills/_shared/prop-naming.json)
- zone-change: onZoneChange; approved; ; Notify initial/current active-zone identity changes, not per-frame progress. (propNaming[] · skills/_shared/prop-naming.json)

## Other tokens

| Name | Value | Group | Usage | Source |
| --- | --- | --- | --- | --- |
| --ambient-angle | 315 | root |  | tokens[] · packages/tokens/src/theme.css |
| --ambient-cycle | 10s | root |  | tokens[] · packages/tokens/src/theme.css |
| --ambient-glow-opacity | 0.1 | root |  | tokens[] · packages/tokens/src/theme.css |
| --ambient-line-count | 70 | root |  | tokens[] · packages/tokens/src/theme.css |
| --ambient-speed | 1 | root |  | tokens[] · packages/tokens/src/theme.css |
| --ambient-square-count | 90 | root |  | tokens[] · packages/tokens/src/theme.css |
| --ambient-square-size-max | 28px | root |  | tokens[] · packages/tokens/src/theme.css |
| --ambient-square-size-min | 6px | root |  | tokens[] · packages/tokens/src/theme.css |
| --animate-pulse | pulse 2s var(--ease-snappy) infinite | theme |  | tokens[] · packages/tokens/src/theme.css |
| --animate-spin | spin 1s linear infinite | theme |  | tokens[] · packages/tokens/src/theme.css |
| --border-width | 1px | root |  | tokens[] · packages/tokens/src/theme.css |
| --border-width-invalid | 2px | root |  | tokens[] · packages/tokens/src/theme.css |
| --bp-lg | 1260px | root |  | tokens[] · packages/tokens/src/theme.css |
| --bp-md | 960px | root |  | tokens[] · packages/tokens/src/theme.css |
| --bp-sm | 520px | root |  | tokens[] · packages/tokens/src/theme.css |
| --breakpoint-section-header-split | 860px | theme |  | tokens[] · packages/tokens/src/theme.css |
| --container-prose | 65ch | theme |  | tokens[] · packages/tokens/src/theme.css |
| --container-quote-pull | 40ch | theme |  | tokens[] · packages/tokens/src/theme.css |
| --content-max | 1024px | root |  | tokens[] · packages/tokens/src/theme.css |
| --delay-popover | 2s | root |  | tokens[] · packages/tokens/src/theme.css |
| --effect-grid-opacity | 0.025 | root |  | tokens[] · packages/tokens/src/theme.css |
| --effect-grid-size | 32px | root |  | tokens[] · packages/tokens/src/theme.css |
| --focus-offset | 2px | root |  | tokens[] · packages/tokens/src/theme.css |
| --focus-width | 2px | root |  | tokens[] · packages/tokens/src/theme.css |
| --gutter | clamp(12.8px, 3.2vw, 32px) | root |  | tokens[] · packages/tokens/src/theme.css |
| --icon-size | 16px | root |  | tokens[] · packages/tokens/src/theme.css |
| --icon-stroke | 1.75 | root |  | tokens[] · packages/tokens/src/theme.css |
| --logo-red | #FF0036 | root |  | tokens[] · packages/tokens/src/theme.css |
| --logo-red-shade | #800C1D | root |  | tokens[] · packages/tokens/src/theme.css |
| --mask-scroll-fade-inline | linear-gradient(to right, transparent, #000), linear-gradient(#000, #000), linear-gradient(to left, transparent, #000) | root |  | tokens[] · packages/tokens/src/theme.css |
| --mask-section-fade-both | linear-gradient(180deg, transparent, #000 clamp(96px, 14vh, 180px), #000 calc(100% - clamp(96px, 14vh, 180px)), transparent) | root |  | tokens[] · packages/tokens/src/theme.css |
| --mask-section-fade-bottom | linear-gradient(0deg, transparent, #000 clamp(96px, 14vh, 180px)) | root |  | tokens[] · packages/tokens/src/theme.css |
| --mask-section-fade-top | linear-gradient(180deg, transparent, #000 clamp(96px, 14vh, 180px)) | root |  | tokens[] · packages/tokens/src/theme.css |
| --nav-height | 54.4px | root |  | tokens[] · packages/tokens/src/theme.css |
| --section-min-height | 100dvh | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-0 | 0px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-1 | 3.2px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-10 | 32px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-12 | 38.4px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-14 | 44.8px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-16 | 51.2px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-2 | 6.4px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-20 | 64px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-24 | 76.8px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-3 | 9.6px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-4 | 12.8px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-5 | 16px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-6 | 19.2px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-7 | 22.4px | root |  | tokens[] · packages/tokens/src/theme.css |
| --space-8 | 25.6px | root |  | tokens[] · packages/tokens/src/theme.css |
| --spacing | var(--space-1) | inline |  | tokens[] · packages/tokens/src/theme.css |
| --tilt-max | 6deg | root |  | tokens[] · packages/tokens/src/theme.css |
