import type { Linter } from 'eslint';
import type { FactoryOptions } from '../src/factory';
import { Linter as LinterClass } from 'eslint';
import { silvecor } from '../src/factory';

interface SampleBase {
  filename: string;
  source: string;
  options?: FactoryOptions;
}
interface LintSample extends SampleBase {
  lint?: true;
  after?: string;
  problems: Violation[];
}
interface CleanSample extends SampleBase {
  lint: false;
  source: string;
}
export type Sample = LintSample | CleanSample;

export interface Violation {
  rule: string;
  severity: 'error' | 'warn';
}

export interface LintResult {
  fixed: boolean;
  output: string;
  problems: Violation[];
}

const configCache = new Map<string, Promise<Linter.Config[]>>();

export function resolveConfig(options: FactoryOptions = {}): Promise<Linter.Config[]> {
  const key = JSON.stringify(options);
  let config = configCache.get(key);
  if (!config) {
    config = silvecor(options).toConfigs();
    configCache.set(key, config);
  }
  return config;
}

function toViolations(messages: Linter.LintMessage[]): Violation[] {
  return messages.map(message => ({
    rule: message.ruleId ?? (message.fatal ? 'fatal' : 'unknown'),
    severity: message.severity === 2 ? 'error' : 'warn',
  }));
}

export async function lintSample(code: string, filename: string, options: FactoryOptions = {}): Promise<LintResult> {
  const configs = await resolveConfig(options);
  const linter = new LinterClass();
  const fixed = linter.verifyAndFix(code, configs, filename);
  return {
    fixed: fixed.fixed,
    output: fixed.output,
    problems: toViolations(fixed.messages),
  };
}
