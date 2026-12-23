# @betterjs-dev/result

Explicit success/failure handling for TypeScript and JavaScript.

`Result<T, E>` is either an `Ok<T>` holding a value or an `Err<E>` holding an
error. It replaces exceptions with a value you can inspect, match, and chain.

## Install

```sh
pnpm add @betterjs-dev/result
```

## Usage

```ts
import { ok, err, isOk, map, andThen, match, tryCatch } from "@betterjs-dev/result";

const parsed = tryCatch(() => JSON.parse(input));
// Result<unknown, unknown>

const message = match(parsed, {
  ok: (value) => `parsed: ${JSON.stringify(value)}`,
  err: (error) => `invalid JSON: ${String(error)}`,
});
```

## API

| Function                         | Purpose                               |
| -------------------------------- | ------------------------------------- |
| `ok(value)`                      | Build a success                       |
| `err(error)`                     | Build a failure                       |
| `isOk(result)` / `isErr(result)` | Narrow the union                      |
| `map(result, fn)`                | Transform a success                   |
| `mapErr(result, fn)`             | Transform a failure                   |
| `andThen(result, fn)`            | Chain a function returning a `Result` |
| `unwrapOr(result, fallback)`     | Value or fallback                     |
| `unwrap(result)`                 | Value, or throw the error             |
| `expect(result, message)`        | Value, or throw a labelled error      |
| `match(result, { ok, err })`     | Fold both cases into one value        |
| `tryCatch(fn)`                   | Capture a thrown exception            |
| `fromPromise(promise)`           | Capture a rejected promise            |
| `all(results)`                   | Turn many results into one            |

## Design notes

- `E` defaults to `Error`, which fits catching thrown exceptions. Use a narrower
  error type when the failure modes are known.
- `tryCatch` and `fromPromise` type the error as `unknown`, because JavaScript
  can throw anything. Narrow it with `mapErr` once you know the failure modes.
- Plain objects are used rather than classes, so results serialize cleanly and
  tree-shake as ordinary data.

---

Every export, with its types and examples: [API reference for result](https://betterjs.pages.dev/docs/api/result/).
