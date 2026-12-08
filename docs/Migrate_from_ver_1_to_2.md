Migration from 1 to 2

Version 2 drops ESLint 9 and replaces three abandoned plugins.
`eslint-plugin-import`, `eslint-plugin-react` and `eslint-plugin-jsx-a11y` do not work
with ESLint 10 — the first two crash at rule load, the third fails to install.

It also stops enforcing code formatting. Prettier owns that now, so `eslint-config-prettier` is
no longer needed.

## 1. Update ESLint to 10

```bash
  npm i -D eslint@10 @eslint/js@10
```

Requires Node 20.19.0+, 22.13.0+ or 24+.

## 2. Move TypeScript to 6.0.3

```bash
  npm i -D typescript@6.0.3
```

Do not go to TypeScript 7. `typescript-eslint` hard-throws on it — an explicit version guard,
not a peer range you can override:

```
Error: typescript-eslint does not support TS 7.0.
```

TypeScript 7.0 shipped without a stable programmatic API; that arrives in 7.1, targeted for
autumn 2026. Until `typescript-eslint` supports it, 6.0.3 is the newest release this toolchain
runs on. Progress is tracked in
[typescript-eslint#10940](https://github.com/typescript-eslint/typescript-eslint/issues/10940).

## 3. Update eslint-config

```bash
  npm i -D @leading-edge/eslint-config@latest
```

The package was previously published as `@leading-edge-pl/le-main-eslint`. See
[Migration from @leading-edge-pl/le-main-eslint](Migrate_from_le-main-eslint.md).

## 4. Replace the plugins

```bash
  npm uninstall eslint-plugin-import eslint-plugin-react eslint-plugin-jsx-a11y eslint-plugin-react-compiler
  npm i -D eslint-plugin-import-x @eslint-react/eslint-plugin eslint-plugin-jsx-a11y-x eslint-plugin-playwright
```

`eslint-plugin-react-compiler` is removed without a replacement — its rules are now part of
`eslint-plugin-react-hooks` 7 (`purity`, `immutability`, `preserve-manual-memoization`,
`static-components`, `use-memo`).

## 5. Update settings keys

```diff
     settings: {
-      'import/resolver': {
+      'import-x/resolver': {
         typescript: {},
       },
-      react: {
+      'react-x': {
         version: 'detect',
       },
     },
```

## 6. Update rule prefixes in your own overrides and disable comments

| Before       | After           |
| ------------ | --------------- |
| `import/*`   | `import-x/*`    |
| `jsx-a11y/*` | `jsx-a11y-x/*`  |
| `react/*`    | see table below |

`import-x` and `jsx-a11y-x` keep the original rule names — only the prefix changes.
`@eslint-react` renames the rules, so `react/*` needs a real mapping.

## 7. React rule mapping

### Mapped

| eslint-plugin-react             | @eslint-react                                    |
| ------------------------------- | ------------------------------------------------ |
| `no-danger`                     | `dom-no-dangerously-set-innerhtml`               |
| `no-danger-with-children`       | `dom-no-dangerously-set-innerhtml-with-children` |
| `no-did-update-set-state`       | `no-set-state-in-component-did-update`           |
| `no-will-update-set-state`      | `no-set-state-in-component-will-update`          |
| `no-unknown-property`           | `dom-no-unknown-property`                        |
| `jsx-no-target-blank`           | `dom-no-unsafe-target-blank`                     |
| `jsx-no-comment-textnodes`      | `jsx-no-comment-textnodes`                       |
| `no-render-return-value`        | `dom-no-render-return-value`                     |
| `no-find-dom-node`              | `dom-no-find-dom-node`                           |
| `style-prop-object`             | `dom-no-string-style-prop`                       |
| `no-children-prop`              | `jsx-no-children-prop`                           |
| `no-array-index-key`            | `no-array-index-key`                             |
| `no-unused-state`               | `no-unused-state`                                |
| `no-unstable-nested-components` | `no-nested-component-definitions`                |
| `display-name`                  | `no-missing-component-display-name`              |

`react/no-deprecated` is split into ten granular rules: `no-component-will-mount`,
`no-component-will-receive-props`, `no-component-will-update`, `no-create-ref`,
`no-forward-ref`, `no-context-provider`, `no-use-context`, `dom-no-render`,
`dom-no-hydrate`, `dom-no-find-dom-node`.

### Covered elsewhere

| eslint-plugin-react      | Now handled by                      |
| ------------------------ | ----------------------------------- |
| `jsx-no-duplicate-props` | TypeScript `TS17001`                |
| `jsx-no-undef`           | TypeScript `TS2304`                 |
| `jsx-uses-vars`          | `@typescript-eslint/no-unused-vars` |

### Dropped

Removed because the API no longer exists in React 19: `no-is-mounted`, `no-string-refs`.

Removed because they only apply to class components, which `@eslint-react/no-class-component`
now discourages: `sort-comp`, `require-render-return`, `no-redundant-should-component-update`,
`no-typos`, `prefer-es6-class`, `prefer-stateless-function`.

`function-component-definition` is replaced by core ESLint `func-style: ['error', 'expression']`,
scoped to `.jsx`/`.tsx` only — function declarations stay allowed in `.ts` utilities. This covers
named components; anonymous components passed to `memo()` are no longer checked.

Removed with no replacement available — enforce these in code review:

- `jsx-pascal-case` — PascalCase component names
- `no-unescaped-entities` — apostrophes and quotes in JSX
- `jsx-boolean-value` — `<C flag />` over `flag={true}`
- `self-closing-comp` — `<div />` over `<div></div>`
- `jsx-no-bind` — `.bind()` and inline functions in props

## 8. Expect new warnings

`@eslint-react` covers more than `eslint-plugin-react` did — 66 rules against 22.
Rules that were already enforced in version 1 stay at `error`. Everything new arrives as
`warn`, so the upgrade does not break your build. Review and promote them at your own pace.

The new coverage includes `no-leaked-conditional-rendering` (`{count && <X/>}` rendering a
literal `0`), six `web-api-no-leaked-*` rules for uncleaned timers, listeners and observers,
`no-unstable-context-value`, `no-duplicate-key`, `no-implicit-key` and `no-unused-props`.

Rules that both `@eslint-react` and `eslint-plugin-react-hooks` implement are disabled on the
`@eslint-react` side, so nothing is reported twice. The Meta plugin wins because it runs the
actual React Compiler.

## 9. Test rules are split by runner

`rules/tests.mjs` is gone. It is now two files, applied by filename:

| File                   | Applies to                 |
| ---------------------- | -------------------------- |
| `rules/vitest.mjs`     | `*.test.*`, `*.testUtil.*` |
| `rules/playwright.mjs` | `*.spec.*`, `*.po.*`       |

Both are included in every config, so no change is needed on your side unless you imported
`rules/tests.mjs` directly.

`eslint-plugin-playwright` is new — 37 rules covering `no-wait-for-timeout`, `no-force-option`,
`missing-playwright-await`, `prefer-web-first-assertions` and more. All arrive as `warn`.

## 10. Cycle detection is off

`import-x/no-cycle` is disabled. Building the cycle graph across a large project is expensive
enough to exhaust Node's heap, and the rule now runs alongside 66 type-aware `@eslint-react`
rules. Circular imports still surface at bundle time.

Turn it back on per project if you have the headroom:

```js
{
  files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
  rules: {
    'import-x/no-cycle': ['error', { maxDepth: 1 }],
  },
}
```

## 11. jest-dom rules now actually run

`rules/reactTests.mjs` spread two flat configs into a single object, so
`eslint-plugin-testing-library` silently overwrote the `plugins` and `rules` keys of
`eslint-plugin-jest-dom`. Every jest-dom rule was dead. They are separate config objects now, so
expect new findings in `*.test.{jsx,tsx}` — mostly `jest-dom/prefer-in-document`.

## 12. Formatting is Prettier's job

Every formatting rule is gone from this config:

`no-floating-decimal`, `no-multi-spaces`, `dot-location`, `arrow-parens`, `arrow-spacing`,
`generator-star-spacing`, `rest-spread-spacing`, `template-curly-spacing`, `yield-star-spacing`
and `wrap-iife`, plus the dead `no-extra-semi: 'off'` entry.

Nine of them printed the same code Prettier does, so on formatted files they never fired.
`wrap-iife: 'outside'` did not: Prettier prints `(function () {})()`, the rule demanded
`(function () {}())`. A pre-commit hook that runs Prettier and then `eslint --fix` rewrote the
file back and forth on every commit.

Nothing inherits them back. `js.configs.all` skips deprecated rules, and every formatting rule
left in ESLint 10 core is deprecated — so dropping the entry is enough, no `'off'` override
needed.

## 13. Drop eslint-config-prettier

```bash
  npm uninstall eslint-config-prettier
```

It is no longer a peer dependency and there is nothing left for it to turn off. If you spread it
at the end of your own config, remove that line too. Projects that never listed it directly just
stop receiving it as an auto-installed peer on the next install.

Two rules from its list stay enabled, because Prettier does not replace what they do: `curly` and
`no-unexpected-multiline` both guard real bugs, and neither conflicts with Prettier at its
default setting. `unicode-bom` stays as well — that is file encoding, not code style, and
Prettier has no option for it.
