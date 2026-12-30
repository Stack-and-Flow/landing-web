# landing-web

[English](README.md)

La web de la comunidad [Stack and Flow](https://github.com/Stack-and-Flow), hecha con su propio [design system](https://github.com/Stack-and-Flow/design-system/tree/next).

Está en construcción. Además, comprueba que el MCP del design system basta para construir con él: lo que falla se apunta en [`docs/mcp-findings.md`](docs/mcp-findings.md).

## Empezar

Con Node 24 y pnpm 10:

```sh
pnpm install
pnpm dev     # http://localhost:4820
pnpm check   # uso del design system, tipos y build
```

El MCP viene configurado en `.mcp.json` y `.pi/mcp.json`, y las skills están en `.agents/skills/`: abre la carpeta con tu agente y ya los tienes.

¿Quieres ayudar? Lee [cómo contribuir](CONTRIBUTING.md). Puedes escribir las issues y las PR en español.

## Licencia

MIT
