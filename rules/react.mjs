import eslintReact from '@eslint-react/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y-x';

const eslintReactRecommended = eslintReact.configs['recommended-type-checked'];

// eslint-plugin-react-hooks (Meta) and @eslint-react implement the same rules.
// We keep Meta's versions - they run on the React Compiler engine.
const DUPLICATED_BY_REACT_HOOKS = new Set([
  'error-boundaries',
  'exhaustive-deps',
  'purity',
  'rules-of-hooks',
  'set-state-in-effect',
  'set-state-in-render',
  'static-components',
  'unsupported-syntax',
  'use-memo',
]);

// Rules that version 4 enforced as error through eslint-plugin-react.
// The rest of the @eslint-react coverage lands as warn, so the migration does not block builds.
const PREVIOUSLY_ENFORCED = [
  // react/no-deprecated
  'no-component-will-mount',
  'no-component-will-receive-props',
  'no-component-will-update',
  'no-create-ref',
  'no-forward-ref',
  'no-context-provider',
  'no-use-context',
  'dom-no-render',
  'dom-no-hydrate',
  'dom-no-find-dom-node',
  // mapped 1:1
  'no-set-state-in-component-did-update',
  'no-set-state-in-component-will-update',
  'no-array-index-key',
  'no-nested-component-definitions',
  'jsx-no-children-prop',
  'jsx-no-comment-textnodes',
  'dom-no-render-return-value',
  'dom-no-dangerously-set-innerhtml-with-children',
  // outside recommended - they need to be turned on explicitly
  'dom-no-unknown-property',
  'dom-no-unsafe-target-blank',
  'dom-no-string-style-prop',
  'no-unused-state',
];

const severityByRule = {
  ...Object.fromEntries(
    Object.keys(eslintReactRecommended.rules).map((rule) => [
      rule,
      DUPLICATED_BY_REACT_HOOKS.has(rule.replace('@eslint-react/', '')) ? 'off' : 'warn',
    ]),
  ),
  ...Object.fromEntries(PREVIOUSLY_ENFORCED.map((rule) => [`@eslint-react/${rule}`, 'error'])),
};

// JSX rules narrowed down to files that actually contain JSX. Without it the 66 type-aware
// @eslint-react rules and the 34 a11y rules run over every .ts in the project, which under
// strictTypeChecked can blow up Node's heap.
const JSX_FILES = ['**/*.{jsx,tsx}'];
// react-hooks stays broad - custom hooks live in .ts
const ALL_FILES = ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'];
const TSX_FILES = ['**/*.tsx'];

export default Object.freeze([
  {
    ...eslintReactRecommended,
    files: JSX_FILES,
  },
  {
    files: JSX_FILES,
    rules: severityByRule,
  },
  {
    ...reactHooks.configs.flat['recommended-latest'],
    files: ALL_FILES,
  },
  {
    ...jsxA11y.configs.recommended,
    files: JSX_FILES,
  },
  {
    files: ALL_FILES,
    rules: {
      'import-x/extensions': [
        'error',
        'ignorePackages',
        {
          ts: 'never',
          tsx: 'never',
        },
      ],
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
              pattern: '{react,react-**,react/**,react-**/**}',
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
    files: JSX_FILES,
    rules: {
      complexity: ['error', 35],
      'class-methods-use-this': [
        'error',
        {
          exceptMethods: [
            'render',
            'getInitialState',
            'getDefaultProps',
            'getChildContext',
            'componentWillMount',
            'UNSAFE_componentWillMount',
            'componentDidMount',
            'componentWillReceiveProps',
            'UNSAFE_componentWillReceiveProps',
            'shouldComponentUpdate',
            'componentWillUpdate',
            'UNSAFE_componentWillUpdate',
            'componentDidUpdate',
            'componentWillUnmount',
            'componentDidCatch',
            'getSnapshotBeforeUpdate',
          ],
        },
      ],
      // Reproduces react/function-component-definition (components as arrow functions).
      // Narrowed down to files with JSX - in .ts function declarations stay allowed.
      'func-style': ['error', 'expression'],
      // react/no-danger used to be warn
      '@eslint-react/dom-no-dangerously-set-innerhtml': 'warn',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/immutability': 'warn',
      'react-hooks/refs': 'warn',
      // A11y
      'jsx-a11y-x/no-autofocus': 'warn',
    },
  },
  {
    files: TSX_FILES,
    rules: {
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-confusing-void-expression': 'off',
    },
  },
]);
