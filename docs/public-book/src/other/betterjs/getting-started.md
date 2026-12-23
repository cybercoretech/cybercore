# Getting started

Every package is ESM-only and needs Node 20 or newer (or a browser, Deno, Bun
or Workers for the web-standard ones). Install one with your favourite package
manager:

```sh
pnpm add @betterjs-dev/result
```

Then use it:

```ts
import { ok, err, map, match, tryCatch } from "@betterjs-dev/result";

// Wrap code that might throw
const parsed = tryCatch(() => JSON.parse(input));

// Transform the success case, leave failures untouched
const doubled = map(ok(21), (n) => n * 2); // ok(42)

// Handle both cases in one place
const message = match(parsed, {
  ok: (value) => `✅ parsed ${JSON.stringify(value)}`,
  err: (error) => `❌ invalid JSON: ${String(error)}`,
});
```

The [docs site](https://betterjs.pages.dev) has the API reference, recipes,
guides and a playground; each package's README has its full API too.

## Next

- [Core concepts](concepts.md): the two tracks, and why every package returns a `Result`.
- The package pages, starting with [result](packages/result.md).
- [Recipes](recipes/index.md) for everyday jobs.
