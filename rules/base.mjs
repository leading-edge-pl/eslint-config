import js from '@eslint/js';
import importPlugin from 'eslint-plugin-import-x';
import sonarjs from 'eslint-plugin-sonarjs';
import bestPractices from './bestPractices.mjs';

const ALL_FILES = ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'];

export default Object.freeze([
  importPlugin.flatConfigs.recommended,
  bestPractices,
  {
    files: ALL_FILES,
    plugins: { js, sonarjs },
    rules: {
      // Base
      'import-x/prefer-default-export': 'off',
      'import-x/no-default-export': 'error',
      // Turned off because of memory usage - building the cycle graph on a large
      // project can blow up Node's heap. The bundler catches cycles anyway.
      'import-x/no-cycle': 'off',
      'import-x/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
            'object',
            'type',
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          'newlines-between': 'always',
        },
      ],
      'import-x/no-unresolved': ['error', { commonjs: true, caseSensitive: true }],
      'import-x/named': 'error',
      'import-x/default': 'off',
      'import-x/namespace': 'off',
      'import-x/export': 'error',
      'import-x/no-named-as-default': 'error',
      'import-x/no-named-as-default-member': 'error',
      'import-x/no-deprecated': 'off',
      'import-x/no-mutable-exports': 'error',
      'import-x/no-commonjs': 'off',
      'import-x/no-amd': 'error',
      'import-x/no-nodejs-modules': 'off',

      // Code complexity
      'sonarjs/no-nested-template-literals': 'warn',
      'sonarjs/no-nested-functions': 'warn',
      'sonarjs/no-nested-conditional': 'warn',
      'sonarjs/pseudo-random': 'warn',
      'sonarjs/no-selector-parameter': 'off',
    },
  },
  // For root configs
  {
    files: ALL_FILES,
    ignores: ['**/*/*'],
    rules: {
      'import-x/prefer-default-export': 'off',
      'import-x/no-default-export': 'off',
    },
  },
]);
