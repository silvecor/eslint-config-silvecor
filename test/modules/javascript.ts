import type { Sample } from '../helpers';

export default [
  {
    filename: 'example.js',
    source: `import fs from 'fs';

let total = 0;
let constant = 1;
const items = [1, 2, 3];

items.forEach(item => {
  if (item == 2) {
    total = Math.pow(item, 2);
  }
});

const name = 'world';
const message = "hello " + name;
const object = { total: total };
const pattern = /[0-9]/;
eval("total + 1");
alert("done")
fs.readFileSync(\`/tmp/\${total}\`);
console.log(constant, message, object, pattern);
`,
    after: `import fs from 'node:fs';

let total = 0;
const constant = 1;
const items = [1, 2, 3];

for (const item of items) {
  if (item == 2) {
    total = item ** 2;
  }
}

const name = 'world';
const message = \`hello \${ name}\`;
const object = { total };
const pattern = /\\d/;
eval('total + 1');
alert('done');
fs.readFileSync(\`/tmp/\${total}\`);
console.log(constant, message, object, pattern);
`,
    problems: [
      { rule: 'eqeqeq', severity: 'error' },
      { rule: 'no-eval', severity: 'error' },
      { rule: 'no-alert', severity: 'error' },
    ],
  },
  {
    lint: false,
    filename: 'clean.js',
    source: `const items = [1, 2, 3];
console.log(items);
`,
  },
] satisfies Sample[];
