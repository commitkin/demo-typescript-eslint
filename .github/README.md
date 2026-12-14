# Commitkin demo for typescript-eslint maintainers

[Commitkin](https://www.commitkin.com) runs downstream checks against a package change. This repository supplies the plugin for [JHipster's ESLint check](https://github.com/commitkin/demo-jhipster). This historical replay is independent of both projects.

## Source and packaging

- `main` uses the [parent 9fbab431](https://github.com/typescript-eslint/typescript-eslint/tree/9fbab431e518f42e33607a76803b5aa5cbc51d20/packages/eslint-plugin).
- `type-only-references` uses [effa6528](https://github.com/typescript-eslint/typescript-eslint/tree/effa652828afba0aa730f106cb326c54a97ccfb5/packages/eslint-plugin) from [PR 12892](https://github.com/typescript-eslint/typescript-eslint/pull/12892). Both manifests report **8.71.0**. The change shipped in 8.71.1 and was reported in [issue 12980](https://github.com/typescript-eslint/typescript-eslint/issues/12980).
- The separate control applies just the [one-file fix from PR 12989](https://github.com/typescript-eslint/typescript-eslint/commit/706298716de5edb95ff58a1ba8806f88f87423e7) to the candidate. That fix shipped in 8.71.2.

This standalone snapshot contains the entire unmodified `packages/eslint-plugin/src` directory, root declarations and MIT license. We omitted workspace tests, development dependencies, scripts and Nx configuration. We expanded pnpm workspace dependencies to 8.71.0 and the parser peer to ^8.71.0 as in the published manifest. We emitted `dist` with TypeScript 6.0.3 using the supplied standalone configuration (ES2022, NodeNext, no type check). To rebuild in a clean directory, run the compiler from the JHipster lockfile with `tsc -p tsconfig.json`, then `npm pack --offline`. Commitkin packs the checked-in build offline on each side.

The consumer retains its original lockfile, including the single transitive copy of the plugin. Its trace identifies the module that eslint-plugin-unused-imports actually required and hashes the loaded JavaScript. No package from this demo is published on npm.
