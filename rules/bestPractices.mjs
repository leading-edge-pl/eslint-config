import js from '@eslint/js';

const ALL_FILES = ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'];

/**
 * A set of best practices for JS
 *
 * It is based on rules from airbnb and uses @eslint/js -> js.configs.all
 */
export default Object.freeze({
  files: ALL_FILES,
  extends: [js.configs.all],
  rules: {
    // Modification of rules @eslint/js -> js.configs.all
    'accessor-pairs': 'off',
    'array-callback-return': ['error', { allowImplicit: true }],
    'capitalized-comments': 'off',
    complexity: ['warn', 25],
    'default-case': ['error', { commentPattern: '^no default$' }],
    'dot-notation': ['error', { allowKeywords: true }],
    eqeqeq: ['error', 'always', { null: 'ignore' }],
    'getter-return': ['error', { allowImplicit: true }],
    'max-lines-per-function': 'off',
    'new-cap': 'off',
    'no-console': ['error', { allow: ['info', 'error', 'warn'] }],
    'no-constant-condition': 'warn',
    'no-div-regex': 'off',
    'no-eq-null': 'off',
    'no-implicit-coercion': ['off', { boolean: false, number: true, string: true, allow: [] }],
    'no-implicit-globals': 'off',
    'no-inline-comments': 'off',
    'no-invalid-this': 'off',
    'no-magic-numbers': [
      'off',
      { ignore: [], ignoreArrayIndexes: true, enforceConst: true, detectObjects: false },
    ],
    'no-negated-condition': 'off',
    'no-object-constructor': 'off',
    'no-param-reassign': [
      'error',
      {
        props: true,
        ignorePropertyModificationsFor: [
          'acc',
          'accumulator',
          'e',
          'ctx',
          'context',
          'req',
          'request',
          'res',
          'response',
          '$scope',
          'staticContext',
        ],
      },
    ],
    'no-plusplus': 'off',
    'no-restricted-exports': ['error', { restrictedNamedExports: ['default', 'then'] }],
    'no-restricted-properties': [
      'error',
      {
        object: 'arguments',
        property: 'callee',
        message: 'arguments.callee is deprecated',
      },
      {
        object: 'global',
        property: 'isFinite',
        message: 'Please use Number.isFinite instead',
      },
      {
        object: 'self',
        property: 'isFinite',
        message: 'Please use Number.isFinite instead',
      },
      {
        object: 'window',
        property: 'isFinite',
        message: 'Please use Number.isFinite instead',
      },
      {
        object: 'global',
        property: 'isNaN',
        message: 'Please use Number.isNaN instead',
      },
      {
        object: 'self',
        property: 'isNaN',
        message: 'Please use Number.isNaN instead',
      },
      {
        object: 'window',
        property: 'isNaN',
        message: 'Please use Number.isNaN instead',
      },
      {
        property: '__defineGetter__',
        message: 'Please use Object.defineProperty instead.',
      },
      {
        property: '__defineSetter__',
        message: 'Please use Object.defineProperty instead.',
      },
      {
        object: 'Math',
        property: 'pow',
        message: 'Use the exponentiation operator (**) instead.',
      },
    ],
    'no-return-await': 'error',
    'no-ternary': 'off',
    'no-unmodified-loop-condition': 'off',
    'no-useless-call': 'off',
    'no-useless-rename': [
      'error',
      {
        ignoreDestructuring: false,
        ignoreImport: false,
        ignoreExport: false,
      },
    ],
    'no-warning-comments': ['off', { terms: ['todo', 'TO DO', 'fixme', 'xxx'], location: 'start' }],
    'object-shorthand': [
      'error',
      'always',
      {
        ignoreConstructors: false,
        avoidQuotes: true,
      },
    ],
    'one-var': 'off',
    'prefer-arrow-callback': [
      'error',
      {
        allowNamedFunctions: false,
        allowUnboundThis: true,
      },
    ],
    'prefer-const': [
      'error',
      {
        destructuring: 'any',
        ignoreReadBeforeAssign: true,
      },
    ],
    'prefer-destructuring': [
      'error',
      {
        VariableDeclarator: {
          array: false,
          object: true,
        },
        AssignmentExpression: {
          array: true,
          object: false,
        },
      },
      {
        enforceForRenamedProperties: false,
      },
    ],
    'prefer-named-capture-group': 'off',
    'prefer-object-has-own': 'off',
    'prefer-promise-reject-errors': ['error', { allowEmptyReject: true }],
    'prefer-regex-literals': ['error', { disallowRedundantWrapping: true }],
    'require-await': 'off',
    'require-unicode-regexp': 'off',
    'sort-imports': 'off',
    'sort-keys': 'off',
    'sort-vars': 'off',
    'func-style': 'off',
    'id-length': 'off',
    'no-undefined': 'off',
    camelcase: 'off',
    'max-statements': 'off',
    'no-nested-ternary': 'warn',
    'max-lines': ['warn', { skipBlankLines: true, skipComments: true }],

    // Rules that do not exist in js.configs.all
    'no-native-reassign': 'off',
  },
});
