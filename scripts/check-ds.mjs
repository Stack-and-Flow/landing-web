import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { connect } from './ds-mcp.mjs';

// The project uses the design system correctly when everything it imports is published by the MCP
// and it never paints on its own: no local colors, inline styles, native controls or sf-* overrides.
const root = fileURLToPath(new URL('..', import.meta.url));
const files = globSync('{app,components,content}/**/*.{ts,tsx,css}', { cwd: root });
const color = /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/i;
const gap = /ds-gap: Stack-and-Flow\/design-system#\d+ \S/;
const native = new Set(['button', 'input', 'select', 'textarea', 'dialog', 'table']);

const problems = [];
const used = new Map();
for (const file of files) {
  const text = readFileSync(`${root}/${file}`, 'utf8');
  const lines = text.split('\n');
  const report = (index, message) => {
    const line = text.slice(0, index).split('\n').length;
    // A temporary solution needs its design-system issue on the line above.
    if (!gap.test(lines[line - 2] ?? '')) problems.push(`${file}:${line} ${message}`);
  };
  if (file.endsWith('.css')) {
    const match = color.exec(text);
    if (match) report(match.index, `local color ${match[0]}: use a token from get_tokens`);
    const override = /\.sf-[\w-]+/.exec(text);
    if (override) report(override.index, `${override[0]} override: use the component's props`);
    continue;
  }
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const visit = (node) => {
    if (ts.isImportDeclaration(node) && node.moduleSpecifier.text === '@stack-and-flow/ui') {
      const { importClause } = node;
      const names = importClause?.namedBindings;
      if (!importClause?.isTypeOnly && names && ts.isNamedImports(names)) {
        for (const item of names.elements) {
          const name = (item.propertyName ?? item.name).text;
          if (item.isTypeOnly || name === 'cn') continue;
          used.set(name, () => report(item.getStart(), `${name} is not published by the MCP: ask find_capability`));
        }
      }
    }
    if (ts.isJsxAttribute(node) && node.name.getText() === 'style') {
      report(node.getStart(), 'inline style: use props, tokens or layout CSS');
    }
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && native.has(node.tagName.getText())) {
      report(node.getStart(), `native <${node.tagName.getText()}>: use the design system component`);
    }
    if (ts.isStringLiteralLike(node) && /^#[\da-f]{3,8}$|^(?:rgba?|hsla?|oklch)\(/i.test(node.text)) {
      report(node.getStart(), `local color ${node.text}: use a token from get_tokens`);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}

// Ask by name: list_components leaves out parts such as TopBarBrand, which get_component does publish.
const mcp = await connect();
try {
  for (const [name, missing] of used) {
    await mcp.call('get_component', { name }).catch((error) => {
      if (!error.message.includes('Unknown component')) throw error;
      missing();
    });
  }
} finally {
  await mcp.close();
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Design system use is correct: ${used.size} components, all published by the MCP.`);
}
