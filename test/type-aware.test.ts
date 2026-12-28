import type { Sample } from './helpers';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { lintSample } from './helpers';

const sample: Sample = {
  filename: 'example.ts',
  source: `async function load() {
  const value = 1;
  await value;
}

async function fetchValue() {
  return 1;
}

const object = { value: 1 };
const items = [1, 2, 3];

fetchValue();
console.log(object['value']);
for (const key in items) {
  if (Object.hasOwn(items, key)) {
    console.log(key);
  }
}
const maybe: { value?: number } = {};
console.log(maybe && maybe.value);
const flag = false;
if (flag === false) {
  console.log(flag);
}
delete items[0];
console.log(items.indexOf(2) !== -1);
`,
  after: `async function load() {
  const value = 1;
  await value;
}

async function fetchValue() {
  return 1;
}

const object = { value: 1 };
const items = [1, 2, 3];

fetchValue();
console.log(object.value);
for (const key in items) {
  if (Object.hasOwn(items, key)) {
    console.log(key);
  }
}
const maybe: { value?: number } = {};
console.log(maybe?.value);
const flag = false;
if (!flag) {
  console.log(flag);
}
delete items[0];
console.log(items.includes(2));
`,
  problems: [
    { rule: 'ts/await-thenable', severity: 'error' },
    { rule: 'ts/no-floating-promises', severity: 'warn' },
    { rule: 'ts/no-for-in-array', severity: 'error' },
    { rule: 'ts/no-array-delete', severity: 'error' },
  ],
};

describe('typescript type-aware preset', () => {
  it('passes', async () => {
    const directory = await mkdtemp(path.join(import.meta.dirname, '.type-aware-'));
    try {
      await writeFile(path.join(directory, 'tsconfig.json'), JSON.stringify({
        compilerOptions: {
          module: 'ESNext',
          moduleDetection: 'force',
          moduleResolution: 'bundler',
          strict: true,
          target: 'ESNext',
        },
        include: ['**/*.ts'],
      }));
      const filename = path.join(directory, sample.filename);
      await writeFile(filename, sample.source);

      const result = await lintSample(sample.source, filename, {
        typescript: {
          tsconfigPath: true,
          tsconfigRootDir: directory,
        },
      });


      expect(result).toEqual({
        fixed: true,
        output: sample.after,
        problems: sample.problems,
      });
    } finally {
      await rm(directory, { force: true, recursive: true });
    }
  });
});
