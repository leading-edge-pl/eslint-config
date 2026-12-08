# Migration from @leading-edge-pl/le-main-eslint

The config is now published as `@leading-edge/eslint-config` on the public npm registry.
Installing it no longer needs a GitHub token.

Version 2.2.0 has the same rules as `@leading-edge-pl/le-main-eslint@2.1.0`, with one change:
`no-console` now allows `console.info`, `console.warn` and `console.error`.

What else changed:

- The React and Next.js configs have their own entry points, so projects without React do not
  load (or install) the React plugins.
- The React and Next.js plugins are optional peer dependencies: npm no longer installs them on its
  own.

On version 1.x? Follow [Migration from 1 to 2](Migrate_from_ver_1_to_2.md) first.

## 1. Replace the package

```bash
  npm uninstall @leading-edge-pl/le-main-eslint
  npm i -D @leading-edge/eslint-config
```

React and Next.js projects: make sure the React plugins are in your `devDependencies`, plus
`@next/eslint-plugin-next` for Next.js:

```bash
  npm i -D @eslint-react/eslint-plugin eslint-plugin-react-hooks eslint-plugin-jsx-a11y-x eslint-plugin-testing-library eslint-plugin-jest-dom
```

## 2. Update the imports in your ESLint config

```diff
- import { baseConfig } from '@leading-edge-pl/le-main-eslint';
+ import { baseConfig } from '@leading-edge/eslint-config';

- import { reactConfig } from '@leading-edge-pl/le-main-eslint';
+ import { reactConfig } from '@leading-edge/eslint-config/react';

- import { nextJsConfig } from '@leading-edge-pl/le-main-eslint';
+ import { nextJsConfig } from '@leading-edge/eslint-config/next';
```

If you imported several configs in one line, split it:

```diff
- import { baseConfig, reactConfig } from '@leading-edge-pl/le-main-eslint';
+ import { baseConfig } from '@leading-edge/eslint-config';
+ import { reactConfig } from '@leading-edge/eslint-config/react';
```

## 3. Clean up `.npmrc` (optional)

If the project installs no other `@leading-edge-pl/*` packages from GitHub Packages, delete this
line from `.npmrc` (and the file itself if nothing else is left in it). The GitHub token used for
installing is then no longer needed either.

```
@leading-edge-pl:registry=https://npm.pkg.github.com
```
