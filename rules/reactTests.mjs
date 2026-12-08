import testingLibrary from 'eslint-plugin-testing-library';
import jestDom from 'eslint-plugin-jest-dom';

const REACT_TEST_FILES = ['**/*.test.{jsx,tsx}'];

// Every config has to stay a separate object - spreading both into one overwrote
// the `plugins` and `rules` keys of the first, so the jest-dom rules never applied.
export default Object.freeze([
  {
    ...jestDom.configs['flat/recommended'],
    files: REACT_TEST_FILES,
  },
  {
    ...testingLibrary.configs['flat/react'],
    files: REACT_TEST_FILES,
  },
  {
    files: REACT_TEST_FILES,
    rules: {
      '@eslint-react/jsx-no-children-prop': 'off',
    },
  },
]);
