import playwright from 'eslint-plugin-playwright';

const PLAYWRIGHT_FILES = [
  '**/*.spec.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
  '**/*.po.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
];

const playwrightRecommended = playwright.configs['flat/recommended'];

// New coverage lands as warn, so adding the plugin does not break existing builds.
const recommendedAsWarnings = Object.fromEntries(
  Object.entries(playwrightRecommended.rules).map(([rule, severity]) => [
    rule,
    severity === 'off' ? 'off' : 'warn',
  ]),
);

export default Object.freeze([
  {
    ...playwrightRecommended,
    files: PLAYWRIGHT_FILES,
    rules: recommendedAsWarnings,
  },
  {
    files: PLAYWRIGHT_FILES,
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
