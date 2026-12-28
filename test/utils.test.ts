import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { combineTypeScriptOptions, isInEditor, normalizeOptions } from '../src/utils';

const editorEnvKeys = [
  'CI',
  'GIT_PARAMS',
  'JETBRAINS_IDE',
  'NVIM',
  'VIM',
  'VSCODE_CWD',
  'VSCODE_GIT_COMMAND',
  'VSCODE_PID',
  'ZED_ENVIRONMENT',
  'ZED_TERM',
  'npm_lifecycle_script',
];

beforeEach(() => {
  for (const key of editorEnvKeys) {
    vi.stubEnv(key, '');
  }
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('normalizeOptions', () => {
  it('returns an empty object for boolean or undefined options', () => {
    expect(normalizeOptions(true)).toEqual({});
    expect(normalizeOptions(undefined)).toEqual({});
  });

  it('returns object options unchanged', () => {
    const options = { tsconfigPath: false };
    expect(normalizeOptions(options)).toBe(options);
  });
});

describe('isInEditor', () => {
  it('returns false outside an editor', () => {
    expect(isInEditor()).toBe(false);
  });

  it('detects editor environment variables', () => {
    vi.stubEnv('VSCODE_PID', '1234');
    expect(isInEditor()).toBe(true);
  });

  it('lets CI override editor detection', () => {
    vi.stubEnv('CI', 'true');
    vi.stubEnv('VSCODE_PID', '1234');
    expect(isInEditor()).toBe(false);
  });

  it('requires ZED_TERM to be unset for Zed', () => {
    vi.stubEnv('ZED_ENVIRONMENT', '1');
    expect(isInEditor()).toBe(true);
    vi.stubEnv('ZED_TERM', '1');
    expect(isInEditor()).toBe(false);
  });

  it('returns false during lint-staged', () => {
    vi.stubEnv('VSCODE_PID', '1234');
    vi.stubEnv('npm_lifecycle_script', 'lint-staged');
    expect(isInEditor()).toBe(false);
  });
});

describe('combineTypeScriptOptions', () => {
  it('adds the editor flag to TypeScript options', () => {
    expect(combineTypeScriptOptions({ tsconfigPath: false })).toEqual({
      inEditor: false,
      tsconfigPath: false,
    });

    vi.stubEnv('VSCODE_PID', '1234');
    expect(combineTypeScriptOptions({ tsconfigPath: false })).toEqual({
      inEditor: true,
      tsconfigPath: false,
    });
  });
});
