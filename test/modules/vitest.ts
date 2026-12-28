import type { Sample } from '../helpers';

export default [
  {
    filename: 'example.test.ts',
    options: { vitest: true },
    source: `import { it as nodeIt } from 'node:test';
import { vitest } from 'vitest';

const spy = vitest.fn();
console.log(spy, nodeIt);

expect(1).toBe(1);

expect(async () => {
  await Promise.resolve(1);
}).resolves.toBe(1);

test('works', () => {
  expect(1).toBe(1);
});

it('works', () => {
  expect(2).toBe(2);
});

it.skip('later', () => {
  expect(1).toBe(1);
});

it.only('focused', () => {
  expect('value').toMatchInlineSnapshot(\`\${value}\`);
});

afterEach(() => {
  console.log('after');
});
beforeEach(() => {
  console.log('before');
});
`,
    after: `import { it as nodeIt } from 'vitest';
import { vi } from 'vitest';

const spy = vi.fn();
console.log(spy, nodeIt);

expect(1).toBe(1);

expect(Promise.resolve(1)).resolves.toBe(1);

it('works', () => {
  expect(1).toBe(1);
});

it('works', () => {
  expect(2).toBe(2);
});

it.skip('later', () => {
  expect(1).toBe(1);
});

it('focused', () => {
  expect('value').toMatchInlineSnapshot(\`\${value}\`);
});

afterEach(() => {
  console.log('after');
});
beforeEach(() => {
  console.log('before');
});
`,
    problems: [
      { rule: 'vitest/no-standalone-expect', severity: 'error' },
      { rule: 'vitest/no-standalone-expect', severity: 'error' },
      { rule: 'vitest/no-identical-title', severity: 'error' },
      { rule: 'vitest/no-disabled-tests', severity: 'warn' },
      { rule: 'vitest/no-interpolation-in-snapshots', severity: 'warn' },
      { rule: 'vitest/prefer-hooks-in-order', severity: 'warn' },
    ],
  },
  {
    lint: false,
    filename: 'clean.test.ts',
    options: { vitest: true },
    source: `it('works', () => {
  expect(1).toBe(1);
});
`,
  },
  {
    lint: false,
    filename: 'not-a-test.ts',
    options: { vitest: true },
    source: `it.only('works', () => {
  expect(1).toBe(1);
});
`,
  },
] satisfies Sample[];
