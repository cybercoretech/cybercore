# Fetch with retries and a timeout

Network calls fail in ways that fix themselves (a 503, a dropped connection, a request that hangs) and ways that don't (a 404). This retries only the first kind, waits longer after each failure, and gives each attempt its own deadline, aborting a request that hangs. The caller gets a `Result`, so a failure is a value it has to handle, not an exception it might forget.

This is how it works underneath, built from `@betterjs-dev/async`. For real code, `@betterjs-dev/http` ("Call an API" above) does all of it in one call.

**Uses:**

- [safeRetry](https://betterjs.pages.dev/docs/api/async/#safeRetry)
- [withTimeout](https://betterjs.pages.dev/docs/api/async/#withTimeout)
- [Result](https://betterjs.pages.dev/docs/api/result/#Result)

`fetch-retry.ts`

```ts
import { safeRetry, withTimeout } from "@betterjs-dev/async";
import type { Result } from "@betterjs-dev/result";

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, url: string) {
    super(`${url} answered ${status}`);
    this.name = "HttpError";
    this.status = status;
  }
}

type Fetch = (url: string, init?: { signal?: AbortSignal }) => Promise<Response>;

export interface GetJsonOptions {
  /** Defaults to the global `fetch`; tests pass a fake. */
  fetch?: Fetch;
  /** Deadline for each attempt. */
  timeoutMs?: number;
  /** Wait before the first retry; doubles after each one. */
  delay?: number;
}

export function getJson<T = unknown>(
  url: string,
  { fetch: fetchImpl = fetch, timeoutMs = 5000, delay = 200 }: GetJsonOptions = {},
): Promise<Result<T, unknown>> {
  return safeRetry(
    async () => {
      const controller = new AbortController();
      try {
        const response = await withTimeout(
          fetchImpl(url, { signal: controller.signal }),
          timeoutMs,
        );
        if (!response.ok) throw new HttpError(response.status, url);
        return (await response.json()) as T;
      } catch (error) {
        controller.abort(); // don't leave a hung request running
        throw error;
      }
    },
    {
      attempts: 3,
      delay,
      backoff: 2,
      // A 4xx won't fix itself: retry only server errors, timeouts and network failures.
      shouldRetry: (error) => !(error instanceof HttpError && error.status < 500),
    },
  );
}
```

**The test that checks it fetch-retry.test.ts**

`fetch-retry.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { HttpError, getJson } from "./fetch-retry.js";

// A fake fetch that answers with the given statuses in turn.
function fakeFetch(...answers: (number | "hang")[]) {
  const calls: string[] = [];
  const fetch = (url: string) => {
    calls.push(url);
    const next = answers.shift() ?? 200;
    if (next === "hang") return new Promise<Response>(() => {});
    return Promise.resolve(new Response(JSON.stringify({ n: calls.length }), { status: next }));
  };
  return { fetch, calls };
}

const fast = { delay: 1, timeoutMs: 50 };

describe("getJson", () => {
  it("retries server errors and returns the body", async () => {
    const { fetch, calls } = fakeFetch(503, 502, 200);
    expect(await getJson("/api", { fetch, ...fast })).toEqual({ ok: true, value: { n: 3 } });
    expect(calls).toHaveLength(3);
  });

  it("does not retry a 404", async () => {
    const { fetch, calls } = fakeFetch(404);
    const result = await getJson("/missing", { fetch, ...fast });
    expect(!result.ok && result.error).toBeInstanceOf(HttpError);
    expect(!result.ok && (result.error as HttpError).status).toBe(404);
    expect(calls).toHaveLength(1);
  });

  it("gives up after three attempts", async () => {
    const { fetch, calls } = fakeFetch(500, 500, 500, 200);
    const result = await getJson("/api", { fetch, ...fast });
    expect(result.ok).toBe(false);
    expect(calls).toHaveLength(3);
  });

  it("treats a hung request as a failure and retries it", async () => {
    const { fetch, calls } = fakeFetch("hang", 200);
    expect(await getJson("/api", { fetch, ...fast })).toEqual({ ok: true, value: { n: 2 } });
    expect(calls).toHaveLength(2);
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/fetch-retry.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/fetch-retry.test.ts)
