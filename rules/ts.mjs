import tseslint from 'typescript-eslint';
import js from '@eslint/js';
import sonarjs from 'eslint-plugin-sonarjs';
import importPlugin from 'eslint-plugin-import-x';

import bestPractices from './bestPractices.mjs';

const TS_FILES = ['**/*.{ts,mts,cts,tsx}'];
const TYPE_FILES = ['**/*.type.ts'];

export default Object.freeze([
  tseslint.configs.strictTypeChecked,
  // Extends of tseslint.configs.strictTypeChecked
  {
    files: TS_FILES,
    extends: [importPlugin.flatConfigs.recommended, importPlugin.flatConfigs.typescript],
    rules: {
      'import-x/extensions': [
        'error',
        'ignorePackages',
        {
          ts: 'never',
        },
      ],
      'no-duplicate-imports': 'off',
      'default-param-last': 'off',
      '@typescript-eslint/default-param-last': js.configs.all.rules['default-param-last'],
      'dot-notation': 'off',
      '@typescript-eslint/dot-notation': bestPractices.rules['dot-notation'],
      'no-empty-function': 'off',
      '@typescript-eslint/no-empty-function': js.configs.all.rules['no-empty-function'],
      'no-implied-eval': 'off',
      '@typescript-eslint/no-implied-eval': js.configs.all.rules['no-implied-eval'],
      'no-loop-func': 'off',
      '@typescript-eslint/no-loop-func': js.configs.all.rules['no-loop-func'],
      'no-magic-numbers': 'off',
      '@typescript-eslint/no-magic-numbers': bestPractices.rules['no-magic-numbers'],
      'no-redeclare': 'off',
      '@typescript-eslint/no-redeclare': js.configs.all.rules['no-redeclare'],
      'require-await': 'off',
      '@typescript-eslint/require-await': bestPractices.rules['require-await'],
      'no-return-await': 'off',
      '@typescript-eslint/return-await': [bestPractices.rules['no-return-await'], 'in-try-catch'],
      'no-loss-of-precision': 'off',
      '@typescript-eslint/no-loss-of-precision': js.configs.all.rules['no-loss-of-precision'],
      'no-dupe-class-members': 'off',
      '@typescript-eslint/no-dupe-class-members': js.configs.all.rules['no-dupe-class-members'],
      'no-use-before-define': 'off',
      '@typescript-eslint/no-use-before-define': js.configs.all.rules['no-use-before-define'],
      'no-shadow': 'off',
      '@typescript-eslint/no-shadow': js.configs.all.rules['no-shadow'],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'all',
          argsIgnorePattern: '^_',
          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
      '@typescript-eslint/no-misused-spread': 'off',
      '@typescript-eslint/no-unnecessary-type-arguments': 'off',
      '@typescript-eslint/no-unnecessary-type-parameters': 'off',
      // TS safety
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unsafe-call': 'error',
      '@typescript-eslint/no-unsafe-argument': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/no-floating-promises': [
        'error',
        {
          ignoreIIFE: true,
        },
      ],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
    },
  },
  {
    files: TYPE_FILES,
    plugins: { sonarjs },
    rules: {
      'sonarjs/redundant-type-aliases': 'off',
    },
  },
]);
