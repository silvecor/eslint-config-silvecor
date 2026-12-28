import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';
import { resolveConfig } from './helpers';

const ignoredPaths = [
  'dist/example.js',
  'out/example.js',
  'coverage/example.js',
  'fixtures/example.js',
  'src/example.min.js',
  '.eslint-config-inspector/example.js',
];

const createESLint = async () =>
  new ESLint({
    overrideConfigFile: true,
    overrideConfig: await resolveConfig({}),
  });

describe('ignores', () => {
  it.each(ignoredPaths)('ignores %s', async filePath => {
    const eslint = await createESLint();
    const [result] = await eslint.lintText('var count = 1;\n', { filePath });
    expect(result?.messages).toHaveLength(1);
    expect(result?.messages[0]?.ruleId).toBeNull();
    expect(result?.messages[0]?.message).toContain('File ignored because of a matching ignore pattern');
  });

  it('ignores node_modules by default', async () => {
    const eslint = await createESLint();
    const [result] = await eslint.lintText('var count = 1;\n', { filePath: 'node_modules/pkg/example.js' });
    expect(result?.messages).toHaveLength(1);
    expect(result?.messages[0]?.ruleId).toBeNull();
    expect(result?.messages[0]?.message).toContain('File ignored by default because it is located under the node_modules directory');
  });

  it('still lints source files', async () => {
    const eslint = await createESLint();
    const [result] = await eslint.lintText('var count = 1;\n', { filePath: 'src/example.js' });
    expect(result?.messages).toEqual([
      expect.objectContaining({ ruleId: 'no-var', severity: 2 }),
    ]);
  });
});
