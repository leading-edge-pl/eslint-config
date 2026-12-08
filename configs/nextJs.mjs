import { defineConfig } from 'eslint/config';

import rulesBase from '../rules/base.mjs';
import rulesTS from '../rules/ts.mjs';
import rulesVitest from '../rules/vitest.mjs';
import rulesPlaywright from '../rules/playwright.mjs';
import rulesReact from '../rules/react.mjs';
import rulesMocks from '../rules/mocks.mjs';
import rulesReactTests from '../rules/reactTests.mjs';
import rulesNextJs from '../rules/nextJs.mjs';

const ALL_FILES = ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'];
// Entry points of the app router and of a react module - they are consumed by default import.
const MODULE_ENTRY_FILES = ['**/layout.tsx', '**/page.tsx', '**/*.view.tsx'];

export default defineConfig([
  ...rulesBase,
  ...rulesTS,
  ...rulesNextJs,
  ...rulesReact,
  // because rulesReact has own order and conflicts with rulesNextJs
  {
    files: ALL_FILES,
    rules: {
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
          pathGroups: [
            {
              pattern: '{react,react-**,react/**,react-**/**,next,next/**,next-**,next-**/**}',
              group: 'builtin',
              position: 'before',
            },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          'newlines-between': 'always',
        },
      ],
    },
  },
  {
    files: MODULE_ENTRY_FILES,
    rules: {
      'import-x/prefer-default-export': 'error',
      'import-x/no-default-export': 'off',
    },
  },
  ...rulesVitest,
  ...rulesPlaywright,
  ...rulesReactTests,
  ...rulesMocks,
]);
