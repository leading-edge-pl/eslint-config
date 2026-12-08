import vitest from '@vitest/eslint-plugin';

// The plugin rules only make sense in real spec files, the TS relaxations below
// also cover the helpers those specs import.
const VITEST_TEST_FILES = ['**/*.test.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'];
const VITEST_FILES = [...VITEST_TEST_FILES, '**/*.testUtil.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'];

export default Object.freeze([
  {
    files: VITEST_TEST_FILES,
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.all.rules,
      ...vitest.configs.recommended.rules, // `all` ships warns only
      'vitest/prefer-expect-assertions': 'off',
      'vitest/prefer-to-be-truthy': 'off',
      'vitest/prefer-describe-function-title': 'off',
      'vitest/no-hooks': 'off',
      'vitest/require-hook': [
        'error',
        {
          allowedFunctionCalls: ['setupMockServer'],
        },
      ],
      'import-x/no-extraneous-dependencies': [
        'off',
        {
          devDependencies: ['**/*.test.{ts,mts,cts,tsx}'],
        },
      ],
      'func-names': 'off',
      'prefer-arrow-callback': 'off',
    },
  },
  {
    files: VITEST_FILES,
    rules: {
      '@typescript-eslint/unbound-method': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'warn',
      '@typescript-eslint/no-unsafe-call': 'warn',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-non-null-asserted-optional-chain': 'off',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          disallowTypeAnnotations: false,
        },
      ],
      '@typescript-eslint/no-confusing-void-expression': 'off',
      'no-await-in-loop': 'warn',
      'sonarjs/no-duplicate-string': 'off',
      'sonarjs/no-hardcoded-passwords': 'off',
      'sonarjs/pseudo-random': 'off',
      'sonarjs/no-clear-text-protocols': 'off',
      'max-lines': 'off',
    },
  },
]);
