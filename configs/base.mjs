import { defineConfig } from 'eslint/config';

import rulesBase from '../rules/base.mjs';
import rulesTS from '../rules/ts.mjs';
import rulesVitest from '../rules/vitest.mjs';
import rulesPlaywright from '../rules/playwright.mjs';
import rulesMocks from '../rules/mocks.mjs';

export default defineConfig([
  ...rulesBase,
  ...rulesTS,
  ...rulesVitest,
  ...rulesPlaywright,
  ...rulesMocks,
]);
