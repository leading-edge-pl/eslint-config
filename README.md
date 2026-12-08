# Leading Edge ESLint config

[![npm](https://img.shields.io/npm/v/@leading-edge/eslint-config)](https://www.npmjs.com/package/@leading-edge/eslint-config)

Shared ESLint flat config used by Leading Edge in client projects.

If Leading Edge has built code for you, install this package to lint your project with the same
rules the code was written with.

## Usage

### Installation

1. Init eslint config (if you do not have)

```bash
  npx eslint --init
```

2. Install package

```bash
  npm install -D @leading-edge/eslint-config
```

3. Install all required dependencies

```bash
  npm i -D eslint typescript@6.0.3 globals @eslint/config-helpers @types/node
```

For React projects also install the React plugins:

```bash
  npm i -D @eslint-react/eslint-plugin eslint-plugin-react-hooks eslint-plugin-jsx-a11y-x eslint-plugin-testing-library eslint-plugin-jest-dom
```

For Next.js projects install the React plugins and:

```bash
  npm i -D @next/eslint-plugin-next
```

`globals` and `@eslint/config-helpers` are imported by the ESLint config below. That config file
is linted with type information too, so it needs the Node.js types: besides installing
`@types/node`, add them to `compilerOptions` in your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "types": ["node"]
  }
}
```

The remaining plugins are peer dependencies of this package, and npm installs them
automatically. With a package manager that does not install peer dependencies (e.g. Yarn), add
them yourself:

```bash
  npm i -D @eslint/js typescript-eslint eslint-import-resolver-typescript eslint-plugin-import-x @vitest/eslint-plugin eslint-plugin-sonarjs eslint-plugin-playwright
```

> **ESLint 10 required.** Version 2 of this config drops ESLint 9 support.
>
> **Stay on TypeScript 6.0.3.** `typescript-eslint` throws on TypeScript 7 — a hard version guard,
> not a peer range you can override. TS 7.0 shipped without a stable programmatic API; that
> lands in TS 7.1. TypeScript 6.0.3 is the newest release this toolchain runs on.
>
> See [migration guide](docs/Migrate_from_ver_1_to_2.md).

4. Update ESLint config

Pick the config for your project:

- TypeScript / JavaScript: `import { baseConfig } from '@leading-edge/eslint-config';`
- React (includes `baseConfig`): `import { reactConfig } from '@leading-edge/eslint-config/react';`
- Next.js (includes `reactConfig`): `import { nextJsConfig } from '@leading-edge/eslint-config/next';`

The example below uses `baseConfig`:

```js
import { fileURLToPath } from 'node:url';

import globals from 'globals';
import { defineConfig, globalIgnores } from 'eslint/config';
import { includeIgnoreFile } from '@eslint/config-helpers';
import { baseConfig } from '@leading-edge/eslint-config';

const gitignorePath = fileURLToPath(new URL('.gitignore', import.meta.url));

export default defineConfig([
  includeIgnoreFile(gitignorePath, 'Imported .gitignore patterns'),
  globalIgnores(['files to ignore'], 'Ignore no standard files'),
  {
    languageOptions: {
      // previously env
      globals: {
        ...globals.browser,
        ...globals.es2025,
      },
      // Parser config
      parserOptions: {
        projectService: {
          allowDefaultProject: ['*.{js,mjs,cjs}'],
        },
        tsconfigRootDir: import.meta.dirname,
        ecmaVersion: 'latest',
        sourceType: 'module',
        // For react
        ecmaFeatures: {
          jsx: true,
        },
        // END
      },
    },
    settings: {
      'import-x/resolver': {
        typescript: {},
      },
      // For react
      'react-x': {
        version: 'detect',
      },
      // END
    },
  },
  ...baseConfig, // or ...reactConfig / ...nextJsConfig, see the list above
  // ...pluginQuery.configs['flat/recommended'], additional configs
  // extra rules, in case of conflict the one below is taken
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    rules: {
      // extra rules
      'no-restricted-imports': 'error',
    },
  },
  {
    files: ['**/*.{jsx,tsx}'],
    rules: {
      // extra rules, e.g. keep components short
      'max-lines-per-function': ['warn', { max: 150, skipBlankLines: true, skipComments: true }],
    },
  },
]);
```

## Development

### Prerequisites

Requirements for working on this repository

- [volta](https://volta.sh/)
- [node.js](https://nodejs.org/en) `^20.19.0`, `^22.13.0` or `>=24` (required by ESLint 10).
  Volta installs the pinned 24.23.0.
- [npm](https://docs.npmjs.com/about-npm). Volta installs the pinned 12.2.3.

### Installing

0. If you don't have one install volta
   [Follow these instructions](https://docs.volta.sh/guide/getting-started)
   Volta will automatically install node.js and npm in the appropriate version.
1. Install dependencies

```bash
  npm i
```

or if you need clean install do

```bash
  npm ci
```

## Deployment

The package is published to [npm](https://www.npmjs.com/package/@leading-edge/eslint-config)
by the `publish` workflow, with [trusted publishing](https://docs.npmjs.com/trusted-publishers)
and provenance. No npm token is stored in the repository.

### Prepare a new release

```bash
  npm version minor # or patch / major
  git push --follow-tags
```

`npm version` bumps the version in `package.json`, commits it and creates the `vX.Y.Z` tag.

### Publish package

Pushing the tag starts the `publish` workflow. It checks that the tag matches the version in
`package.json` and publishes the package. The `prepare` script (husky, git hooks for contributors)
is removed from the published `package.json`, so installing the package runs no lifecycle scripts.

## Built With

- [typescript-eslint](https://www.npmjs.com/package/typescript-eslint)
- [eslint-import-resolver-typescript](https://www.npmjs.com/package/eslint-import-resolver-typescript)
- [eslint-plugin-import-x](https://www.npmjs.com/package/eslint-plugin-import-x)
- [@vitest/eslint-plugin](https://www.npmjs.com/package/@vitest/eslint-plugin)
- [eslint-plugin-jest-dom](https://www.npmjs.com/package/eslint-plugin-jest-dom)
- [eslint-plugin-jsx-a11y-x](https://www.npmjs.com/package/eslint-plugin-jsx-a11y-x)
- [eslint-plugin-playwright](https://www.npmjs.com/package/eslint-plugin-playwright)
- [@eslint-react/eslint-plugin](https://www.npmjs.com/package/@eslint-react/eslint-plugin)
- [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks)
- [eslint-plugin-sonarjs](https://www.npmjs.com/package/eslint-plugin-sonarjs)
- [eslint-plugin-testing-library](https://www.npmjs.com/package/eslint-plugin-testing-library)
- [@next/eslint-plugin-next](https://www.npmjs.com/package/@next/eslint-plugin-next)

## Contributing

Issues and pull requests are welcome. By opening a pull request you agree that your contribution
is licensed under the same terms as the project (see [License](#license)).

To report a security issue, follow the [security policy](SECURITY.md) instead of opening an issue.

### Pull Requests

To create commits, we use [Conventional Commits](https://www.conventionalcommits.org/en).
The commit content is allowed in the following formats:

1. sentence-case
2. upper-case
3. lower-case

When doing a commit, the following are triggered

1. Formatting changed files (prettier)
2. commitlint

Every pull request is checked by the `pull-request` workflow: all exported configs must load
and all files must be formatted.

## Versioning

We use [Semantic Versioning](http://semver.org/) for versioning. For the versions available, see
the [tags on this repository](https://github.com/leading-edge-pl/eslint-config/tags).

## Authors

- **Kamil Wierzbicki** - _Creator and Lead developer_ -
  [kamill-wierzbickii](https://github.com/kamill-wierzbickii)

## License

[MIT with the Commons Clause](LICENSE.md), owned by Leading Edge.

You may use, copy and modify this config, also in commercial projects. You may not sell it, or a
product or service whose value comes entirely or substantially from it.

## Knowledge base

### Migrations

- [Migration from @leading-edge-pl/le-main-eslint](docs/Migrate_from_le-main-eslint.md)
- [Migration from 1 to 2](docs/Migrate_from_ver_1_to_2.md)
