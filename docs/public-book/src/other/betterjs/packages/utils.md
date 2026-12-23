# @betterjs-dev/utils

Carefully selected general-purpose utilities for TypeScript and JavaScript.

**Admission criterion:** a function belongs here only if it is general-purpose,
dependency-free, and does not fit a focused package better (`result`, `async`,
`validation`, `collections`, `datetime`, `immutable`, `types`). This package is
not a dumping ground.

## Install

```sh
pnpm add @betterjs-dev/utils
```

## API

| Function                         | Does                                      |
| -------------------------------- | ----------------------------------------- |
| `invariant(condition, message?)` | Throws unless truthy; narrows the type    |
| `assertNever(value)`             | Exhaustiveness check for switches         |
| `identity(value)`                | Returns its argument                      |
| `noop()`                         | Does nothing                              |
| `once(fn)`                       | Runs at most once, caching the result     |
| `tap(value, fn)`                 | Runs a side effect, returns the value     |
| `clamp(value, min, max)`         | Keeps a number in range                   |
| `isDefined(value)`               | Not `null`/`undefined`, narrowed          |
| `hasOwn(value, key)`             | Own-property check, narrowed to `keyof T` |
| `typedEntries(value)`            | `Object.entries` with `keyof T` keys      |
| `deepEqual(a, b)`                | Structural equality for plain data        |

## Usage

```ts
import { clamp, deepEqual, invariant, once, typedEntries } from "@betterjs-dev/utils";

invariant(config, "config is required");

const progress = clamp(done / total, 0, 1);
const connect = once(() => openConnection());

for (const [key, value] of typedEntries(settings)) {
  // key is "theme" | "fontSize", value is string | number
}

deepEqual({ a: [1, 2] }, { a: [1, 2] }); // true
```

## Design notes

- `invariant` narrows types (`asserts condition`), so it doubles as a runtime
  check and a compile-time guard.
- `deepEqual` handles primitives, arrays, plain objects and `Date`. Class
  instances, `Map`, `Set` and cycles are compared by reference only.
- `clamp` throws `RangeError` when `min > max` instead of returning nonsense.

---

Every export, with its types and examples: [API reference for utils](https://betterjs.pages.dev/docs/api/utils/).
