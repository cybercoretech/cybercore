# From try/catch to Result

Turn functions that throw into functions that return a `Result`, one at a time. Each step shows the same code both ways, and both versions are tested to give the same answers.

## A function that throws

Start with one function. Instead of throwing, return `ok(value)` or `err(reason)`: the return type now says it can fail, and with what.

`tryCatch` wraps code that may throw (here `JSON.parse`), and `andThen` runs the next check only on the ok track.

`1-throwing-function.before.ts` · tested: same results as the Result version · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/try-catch/1-throwing-function.before.ts)

```ts
export type Config = { port: number };

export function parseConfig(text: string): Config {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("config is not valid JSON");
  }
  const port = (data as { port?: unknown }).port;
  if (typeof port !== "number" || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("port must be a whole number from 1 to 65535");
  }
  return { port };
}
```

`1-throwing-function.after.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/try-catch/1-throwing-function.after.ts)

```ts
import { andThen, err, mapErr, ok, tryCatch, type Result } from "@betterjs-dev/result";

export type Config = { port: number };

export function parseConfig(text: string): Result<Config, string> {
  const data = mapErr(
    tryCatch(() => JSON.parse(text) as unknown),
    () => "config is not valid JSON",
  );
  return andThen(data, (value) => {
    const port = (value as { port?: unknown }).port;
    if (typeof port !== "number" || !Number.isInteger(port) || port < 1 || port > 65535) {
      return err("port must be a whole number from 1 to 65535");
    }
    return ok({ port });
  });
}
```

## Its callers

Callers stop guessing. With try/catch the caught value is `unknown`; with `match` both cases are required, and the error is the type the function promised.

`2-callers.before.ts` · tested: same results as the Result version · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/try-catch/2-callers.before.ts)

```ts
import { parseConfig } from "./1-throwing-function.before.js";

export function describeConfig(text: string): string {
  try {
    const config = parseConfig(text);
    return `listening on ${config.port}`;
  } catch (error) {
    // `error` is unknown: it could be anything that was thrown.
    return `not starting: ${(error as Error).message}`;
  }
}
```

`2-callers.after.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/try-catch/2-callers.after.ts)

```ts
import { match } from "@betterjs-dev/result";
import { parseConfig } from "./1-throwing-function.after.js";

export function describeConfig(text: string): string {
  return match(parseConfig(text), {
    ok: (config) => `listening on ${config.port}`,
    err: (message) => `not starting: ${message}`, // message is a string
  });
}
```

## Async code: retries and timeouts

A hand-written retry loop with a timeout needs a counter, a timer, a `finally` and a re-throw. `safeRetry` and `withTimeout` do the same in one line and hand back a `Result` instead of rejecting.

`3-async.before.ts` · tested: same results as the Result version · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/try-catch/3-async.before.ts)

```ts
export async function loadName(
  load: () => Promise<string>,
  { timeoutMs = 2000 } = {},
): Promise<string> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= 3; attempt++) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const timeout = new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`timed out after ${timeoutMs}ms`)), timeoutMs);
      });
      return await Promise.race([load(), timeout]);
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise((r) => setTimeout(r, 10 * 2 ** (attempt - 1)));
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}
```

`3-async.after.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/try-catch/3-async.after.ts)

```ts
import { withTimeout, safeRetry } from "@betterjs-dev/async";

// Each attempt gets its own time limit; three attempts, waiting 10 ms then 20 ms.
export const loadName = (load: () => Promise<string>, { timeoutMs = 2000 } = {}) =>
  safeRetry(() => withTimeout(load(), timeoutMs), { attempts: 3, delay: 10 });
```

## Many items

When each item can fail, keep the good ones and collect every problem, without one bad item ending the loop. Or use `all` to get every value, or the first problem.

`4-many-items.before.ts` · tested: same results as the Result version · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/try-catch/4-many-items.before.ts)

```ts
import { parseConfig } from "./1-throwing-function.before.js";

export function parseAll(texts: readonly string[]) {
  const ports: number[] = [];
  const problems: string[] = [];
  texts.forEach((text, i) => {
    try {
      ports.push(parseConfig(text).port);
    } catch (error) {
      problems.push(`#${i + 1}: ${(error as Error).message}`);
    }
  });
  return { ports, problems };
}
```

`4-many-items.after.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/try-catch/4-many-items.after.ts)

```ts
import { all } from "@betterjs-dev/result";
import { parseConfig } from "./1-throwing-function.after.js";

export function parseAll(texts: readonly string[]) {
  const ports: number[] = [];
  const problems: string[] = [];
  texts.map(parseConfig).forEach((result, i) => {
    if (result.ok) ports.push(result.value.port);
    else problems.push(`#${i + 1}: ${result.error}`);
  });
  return { ports, problems };
}

/** All configs, or the first problem. */
export const parseAllOrNothing = (texts: readonly string[]) => all(texts.map(parseConfig));
```

## Where throw still belongs

- Bugs, not outcomes: a broken invariant should crash loudly. Use `invariant` or `assertNever` from utils.
- At the edge of your program, where a framework expects a throw or a rejected promise: `unwrap` or `expect` there, once.
- Code you don't own still throws. Wrap it with `tryCatch` or `fromPromise` where it enters your code.
- You don't have to convert everything at once: a function that returns a `Result` and one that throws can call each other.

Next: the [recipes](../recipes/index.md), the [API reference](https://betterjs.pages.dev/docs/api/), or [try it in the playground](https://betterjs.pages.dev/play/).
