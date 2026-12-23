# @betterjs-dev/core

Shared foundations and common primitives for the BetterJS ecosystem.

**Admission criterion:** `core` holds low-level runtime primitives that other
`@betterjs-dev` packages build on. It is **not** an umbrella that re-exports the
other packages, and it is not a dumping ground for helpers that belong in
`utils`, `types`, `result` or a focused package.

## Install

```sh
pnpm add @betterjs-dev/core
```

## API

| Export               | Does                                                              |
| -------------------- | ----------------------------------------------------------------- |
| `BetterJsError`      | Base error class with an optional `code` and `cause`              |
| `createEmitter<T>()` | Minimal typed event emitter (`on`, `once`, `off`, `emit`, `size`) |

## Usage

```ts
import { BetterJsError, createEmitter } from "@betterjs-dev/core";

class TimeoutError extends BetterJsError {
  constructor(ms: number) {
    super(`timed out after ${ms}ms`, { code: "E_TIMEOUT" });
    this.name = "TimeoutError";
  }
}

const changed = createEmitter<string>();
const unsubscribe = changed.on((name) => console.log(`${name} changed`));
changed.emit("config.json");
unsubscribe();
```

## Design notes

- Errors get a stable `code` so callers can branch on a machine-readable value
  instead of matching messages.
- The emitter is synchronous and ordered: listeners run in subscription order,
  listeners added during an emit wait for the next one, and removing a listener
  during an emit skips it.
- Adoption across packages is incremental: existing packages keep their own
  error classes until a deliberate refactor moves them onto `BetterJsError`.

---

Every export, with its types and examples: [API reference for core](https://betterjs.pages.dev/docs/api/core/).
