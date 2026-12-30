import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { readFileSync } from 'node:fs';

/** Connect to the design system through the same server entry that agents use. */
export async function connect() {
  const { mcpServers } = JSON.parse(readFileSync(new URL('../.mcp.json', import.meta.url), 'utf8'));
  const { command, args } = mcpServers['stack-and-flow'];
  const client = new Client({ name: 'landing-web', version: '0.0.0' });
  await client.connect(
    new StdioClientTransport({ command, args, cwd: new URL('..', import.meta.url).pathname })
  );
  return {
    async call(name, input = {}) {
      const { content, isError } = await client.callTool({ name, arguments: input });
      if (isError) {
        throw new Error(`${name}: ${content[0].text}`);
      }
      return JSON.parse(content[0].text);
    },
    close: () => client.close()
  };
}
