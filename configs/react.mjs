import { defineConfig } from 'eslint/config';

import rulesBase from '../rules/base.mjs';
import rulesTS from '../rules/ts.mjs';
import rulesVitest from '../rules/vitest.mjs';
import rulesPlaywright from '../rules/playwright.mjs';
import rulesReact from '../rules/react.mjs';
import rulesMocks from '../rules/mocks.mjs';
import rulesReactTests from '../rules/reactTests.mjs';

// Entry points of a react module - they are consumed by default import.
const MODULE_ENTRY_FILES = ['**/*.module.tsx', '**/*.view.tsx'];

export default defineConfig([
  ...rulesBase,
  ...rulesTS,
  ...rulesReact,
  // Exceptions for react module app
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
