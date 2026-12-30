# landing-web

La web de la comunidad [Stack and Flow](https://github.com/Stack-and-Flow), hecha con su propio [design system](https://github.com/Stack-and-Flow/design-system/tree/next).

Está en construcción. Además de ser la web, comprueba que el MCP del design system basta para construir con él: lo que falla se apunta en [`docs/mcp-findings.md`](docs/mcp-findings.md).

## Empezar

Con Node 24 y pnpm 10:

```sh
pnpm install
pnpm dev     # http://localhost:4820
pnpm check   # uso del design system, tipos y build
```

El MCP ya está configurado en `.mcp.json` y `.pi/mcp.json`: abre el proyecto con tu agente y aparece como `stack-and-flow`.

## English

The Stack and Flow community site, made with its own design system. It is under construction, and it also checks that the design system MCP is enough to build with. Run `pnpm install`, then `pnpm dev`.

## Licencia

MIT
