# @betterjs-dev/async

Async control-flow and promise utilities for TypeScript and JavaScript.

## Install

```sh
pnpm add @betterjs-dev/async
```

## API

| Function                                   | Purpose                                                |
| ------------------------------------------ | ------------------------------------------------------ |
| `sleep(ms, { signal? })`                   | Wait, optionally abortable                             |
| `deferred<T>()`                            | A promise with outside `resolve` / `reject`            |
| `withTimeout(promise, ms, { signal? })`    | Stop waiting after `ms`, rejecting with `TimeoutError` |
| `retry(fn, options?)`                      | Retry with exponential backoff                         |
| `createSemaphore(limit)`                   | Cap how many tasks run at once                         |
| `mapLimit(items, limit, fn, { signal? })`  | `Promise.all` with bounded concurrency                 |
| `safeRetry(fn, options?)`                  | `retry`, returning `Result<T, unknown>`                |
| `safeWithTimeout(promise, ms, options?)`   | `withTimeout`, returning `Result<T, unknown>`          |
| `safeMapLimit(items, limit, fn, options?)` | `mapLimit`, returning `Result<U[], unknown>`           |

## Usage

```ts
import { mapLimit, retry, sleep, withTimeout, TimeoutError } from "@betterjs-dev/async";

// At most 8 downloads at once
const pages = await mapLimit(urls, 8, (url) => fetch(url).then((r) => r.text()));

// Retry a flaky call
const response = await retry(() => fetch(url), { attempts: 5, delay: 200 });

// Give up waiting after 5 seconds
try {
  await withTimeout(work(), 5000);
} catch (error) {
  if (error instanceof TimeoutError) {
    // took too long
  }
}

// Abortable pause
await sleep(250, { signal: controller.signal });
```

## Results instead of throws

The `safe*` versions never throw and never reject: every failure comes back as
an `err` from [`@betterjs-dev/result`](result.md), so a whole pipeline can run
without `try` / `catch`.

```ts
import { safeRetry, safeWithTimeout, TimeoutError } from "@betterjs-dev/async";

const response = await safeRetry(() => fetch(url), { attempts: 3 });
if (!response.ok) {
  console.error("gave up:", response.error);
}

const page = await safeWithTimeout(fetch(url), 5000);
if (!page.ok && page.error instanceof TimeoutError) {
  // took too long
}
```

## Design notes

- `withTimeout` stops waiting; it does not cancel the underlying operation.
  Pass a signal into the operation itself if it needs cancelling.
- `sleep`, `withTimeout`, `retry` and `mapLimit` accept an `AbortSignal` where a
  wait can be interrupted.
- `mapLimit` preserves input order and stops starting new items after the first
  failure; already-running items finish.
- Invalid arguments (negative durations, non-positive limits) throw
  `RangeError` rather than silently coercing.
- `safe*` functions also return invalid arguments (such as `attempts: 0`) as
  `err(RangeError)` instead of throwing, so they keep the never-throws promise.

---

Every export, with its types and examples: [API reference for async](https://betterjs.pages.dev/docs/api/async/).
