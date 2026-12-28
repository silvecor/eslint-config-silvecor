import { describe, expect, it } from 'vitest';
import { lintSample, type Sample } from './helpers';

const tests = Object.entries(import.meta.glob<{ default: Sample[] }>('./modules/*.ts')).map(([i, t]) => [/.\/modules\/(.+).ts/.exec(i)![1], t] as const);

describe.each(tests)('$0', async (_, getSamples) => {
  const { default: samples } = await getSamples();

  it.each(samples)('passes testcase #%# $filename', async sample => {
    const result = await lintSample(sample.source, sample.filename, sample.options);

    if (sample.lint === false) {
      expect(result).toEqual({
        fixed: false,
        output: sample.source,
        problems: [],
      });
    } else {
      expect(result).toEqual({
        fixed: sample.after !== undefined,
        output: sample.after ?? sample.source,
        problems: sample.problems,
      });
    }
  });
});
