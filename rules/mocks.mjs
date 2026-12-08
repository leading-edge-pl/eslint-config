import sonarjs from 'eslint-plugin-sonarjs';

const MOCK_FILES = ['**/*.mock.{ts,mts,cts,tsx}'];

export default Object.freeze([
  {
    files: MOCK_FILES,
    plugins: { sonarjs },
    rules: {
      'sonarjs/no-duplicate-string': 'off',
      'sonarjs/no-hardcoded-passwords': 'off',
      'max-lines': 'off',
      'func-names': 'off',
      'prefer-arrow-callback': 'off',
    },
  },
]);
