import nextJs from '@next/eslint-plugin-next';

const JSX_FILES = ['**/*.{jsx,tsx}'];

export default Object.freeze([
  {
    files: JSX_FILES,
    plugins: { '@next/next': nextJs },
    rules: {
      ...nextJs.configs['core-web-vitals'].rules,
      ...nextJs.configs.recommended.rules,
    },
  },
]);
