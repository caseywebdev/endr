import { defineConfig } from 'oxfmt';

export default defineConfig({
  arrowParens: 'avoid',
  jsxSingleQuote: true,
  objectWrap: 'collapse',
  printWidth: 80,
  singleQuote: true,
  sortImports: {},
  trailingComma: 'none',
  ignorePatterns: ['/dist', '/docs/dist.js', '/node_modules']
});
