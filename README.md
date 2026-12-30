# landing-web

[Español](README.es.md)

The site of the [Stack and Flow](https://github.com/Stack-and-Flow) community, made with its own [design system](https://github.com/Stack-and-Flow/design-system/tree/next).

It is under construction. It also proves that the design system MCP is enough to build with: what fails goes to [`docs/mcp-findings.md`](docs/mcp-findings.md).

## Start

With Node 24 and pnpm 10:

```sh
pnpm install
pnpm dev     # http://localhost:4820
pnpm check   # design system use, types and build
```

The MCP is configured in `.mcp.json` and `.pi/mcp.json`, and the skills are in `.agents/skills/`: open the folder with your agent and both are there.

Want to help? Read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT
