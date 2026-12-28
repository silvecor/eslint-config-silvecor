import type { Sample } from '../helpers';

export default [
  {
    filename: 'example.js',
    options: { node: true },
    source: `import { lookup } from 'node:dns';

const domain = require('node:domain');
const value = new require('node:fs');
const filePath = __dirname + '/file.txt';

exports = {};

lookup('example.com', (error, address) => {
  console.log(domain, value, filePath, error, address);
});
`,
    after: `import { lookup } from 'node:dns';

const domain = require('node:domain');
const value = new require('node:fs');
const filePath = \`\${__dirname }/file.txt\`;

exports = {};

lookup('example.com', (error, address) => {
  console.log(domain, value, filePath, error, address);
});
`,
    problems: [
      { rule: 'n/no-deprecated-api', severity: 'error' },
      { rule: 'n/no-new-require', severity: 'error' },
      { rule: 'n/no-path-concat', severity: 'error' },
      { rule: 'n/no-exports-assign', severity: 'error' },
      { rule: 'n/prefer-promises/dns', severity: 'error' },
    ],
  },
] satisfies Sample[];
