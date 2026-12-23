# BetterJS

BetterJS is a set of small TypeScript packages for everyday JavaScript and TypeScript work, built on one idea: a function that can fail should say so in its type. Anything that can fail returns the same `Result`, so validation, retries, timeouts, date parsing, HTTP calls and route handlers all chain the same way, without try/catch.

> BetterJS is a separate open-source project, not part of Cybercore. Its own site has the full API reference and a playground: [betterjs.pages.dev](https://betterjs.pages.dev). The source is on [GitHub](https://github.com/cybercoretech/BetterJS).

## The packages

11 packages, 325 tests, 8.1 KB minified and gzipped for all of them, and no runtime dependencies. Each one installs on its own.

| Package | Version | What it does | Depends on | Exports | Tests | Size (min + gzip) |
| --- | --- | --- | --- | --- | --- | --- |
| [`@betterjs-dev/result`](packages/result.md) | 0.2.0 | ok / err instead of throw | nothing | 17 | 23 | 0.4 KB |
| [`@betterjs-dev/validation`](packages/validation.md) | 0.2.2 | runtime shape checks | result | 15 | 35 | 1.2 KB |
| [`@betterjs-dev/datetime`](packages/datetime.md) | 0.1.2 | local-time date math | result | 13 | 18 | 0.8 KB |
| [`@betterjs-dev/types`](packages/types.md) | 0.1.1 | type-level utilities | nothing | 17 | 16 | 0 bytes |
| [`@betterjs-dev/immutable`](packages/immutable.md) | 0.1.1 | structural-sharing updates | types | 10 | 23 | 0.6 KB |
| [`@betterjs-dev/core`](packages/core.md) | 0.1.1 | error base · typed emitter | nothing | 5 | 11 | 0.3 KB |
| [`@betterjs-dev/utils`](packages/utils.md) | 0.1.1 | asserts · guards · equality | nothing | 11 | 24 | 0.6 KB |
| [`@betterjs-dev/collections`](packages/collections.md) | 0.1.1 | group · partition · sort | nothing | 14 | 27 | 0.7 KB |
| [`@betterjs-dev/async`](packages/async.md) | 0.2.1 | retry · timeout · limits | result | 16 | 43 | 1.1 KB |
| [`@betterjs-dev/http`](packages/http.md) | 0.3.1 | fetch · retry · schema | result | 17 | 68 | 2.8 KB |
| [`@betterjs-dev/handler`](packages/handler.md) | 0.3.1 | request · schema · response | result | 11 | 37 | 1.3 KB |

## Where to start

- [Getting started](getting-started.md): install a package and handle your first `Result`.
- [Core concepts](concepts.md): why a `Result` beats `throw`, with a real example.
- [Packages](packages/index.md): what each of them does.
- [Recipes](recipes/index.md): tested answers to everyday jobs.
- [Migration guides](migrate/index.md): from try/catch, and from zod.
- [Choosing BetterJS](choosing.md): when to use it, and when another library fits better.
- [Playground](https://betterjs.pages.dev/play/): run it in your browser, nothing to install.
- [API reference](https://betterjs.pages.dev/docs/api/): every export, with its types.
