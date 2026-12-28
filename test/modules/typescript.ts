import type { Sample } from '../helpers';

export default [
  {
    filename: 'example.ts',
    options: { typescript: { tsconfigPath: false } },
    source: `import { Foo } from './types';

type Bar = Array<string>;
type Empty = {};
interface Service {
  run(): void;
  stop: () => void
}

const value = <string>unknown;
const service: Service = {
  run() {},
  stop() {},
};
const empty: Empty = {};
const foo: Foo | null = null;
// @ts-ignore
const ignored = 1;
const typed:number = 1;
const object = { a: 1 };
const key = 'a';
delete object[key];

console.log(foo, ignored, typed, value, service, empty, object);
`,
    after: `import type { Foo } from './types';

type Bar = string[];
interface Empty {}
interface Service {
  run: () => void;
  stop: () => void;
}

const value = unknown as string;
const service: Service = {
  run() {},
  stop() {},
};
const empty: Empty = {};
const foo: Foo | null = null;
// @ts-ignore
const ignored = 1;
const typed: number = 1;
const object = { a: 1 };
const key = 'a';
delete object[key];

console.log(foo, ignored, typed, value, service, empty, object);
`,
    problems: [
      { rule: 'ts/no-empty-object-type', severity: 'error' },
      { rule: 'ts/ban-ts-comment', severity: 'error' },
      { rule: 'ts/no-dynamic-delete', severity: 'warn' },
    ],
  },
] satisfies Sample[];
