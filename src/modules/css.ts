import type { FlatConfig } from '../types';
import pluginCss from '@eslint/css';
import pluginCssicorn from 'eslint-cssicorn';
import { GlobCSSStandard } from '../globs';

export function css(): FlatConfig[] {
  return [
    {
      name: 'silvecor/css',
      files: [GlobCSSStandard],
      language: 'css/css',
      plugins: {
        css: pluginCss,
        cssicorn: pluginCssicorn,
      },
      /// keep-sorted
      rules: {
        'css/no-duplicate-imports': 'error',
        'css/no-duplicate-keyframe-selectors': 'error',
        'css/no-important': 'error',
        'css/no-invalid-named-grid-areas': 'error',
        'css/no-unmatchable-selectors': 'error',
        'cssicorn/no-declarations-after-nested-rules': 'error',
        'cssicorn/no-duplicate-font-family-names': 'error',
        'cssicorn/no-ineffective-keyframe-declarations': 'error',
        'cssicorn/no-ineffective-properties': 'error',
        'cssicorn/no-ineffective-selector-properties': 'error',
        'cssicorn/no-ineffective-transitions': 'error',
        'cssicorn/no-overflow-axis-coercion': 'error',
        'cssicorn/no-self-referencing-custom-properties': 'error',
        'cssicorn/no-unknown-pseudo-selectors': 'error',
        'cssicorn/no-unknown-type-selectors': 'error',
        'cssicorn/no-unscoped-nesting-selector': 'error',
        'cssicorn/no-useless-is': 'error',
        'cssicorn/prefer-clamp': 'error',
        'cssicorn/require-property-descriptors': 'error',
      },
    },
  ];
}
