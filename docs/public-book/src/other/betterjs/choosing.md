# Choosing BetterJS

*When to use BetterJS. And when not to.*

BetterJS is small packages that share one `Result` type. The libraries below go deeper in their own area, and often that's what you need. Each section does the same task both ways and says plainly when to pick the other one.

The BetterJS code is tested in CI. The other code follows each library's own docs and is not run by our CI. Sizes are each project's own figures, measured in different ways, so compare them loosely. Checked against their docs on 2026-12-19; if something has changed, [open an issue ↗](https://github.com/cybercoretech/BetterJS/issues).

Switching? Step-by-step guides: [from try/catch](migrate/try-catch.md) and [from zod](migrate/zod.md).

| You need | BetterJS | Often picked instead |
| --- | --- | --- |
| [ok / err instead of throw](#parse-a-port-number-then-describe-it) | [result](https://betterjs.pages.dev/docs/api/result/) (0.4 KB) | neverthrow |
| [runtime shape checks](#check-a-user-object-and-list-every-problem) | [validation](https://betterjs.pages.dev/docs/api/validation/) (1.2 KB) | zod, valibot |
| [retry · timeout · limits](#retry-a-flaky-call-and-fetch-many-urls-5-at-a-time) | [async](https://betterjs.pages.dev/docs/api/async/) (1.1 KB) | p-retry + p-limit |
| [group · partition · sort](#total-each-customers-orders-biggest-first) | [collections](https://betterjs.pages.dev/docs/api/collections/) (0.7 KB) | remeda |
| [local-time date math](#format-a-date-and-count-the-days-until-it) | [datetime](https://betterjs.pages.dev/docs/api/datetime/) (0.8 KB) | date-fns |
| [structural-sharing updates](#change-one-nested-value-without-touching-the-original) | [immutable](https://betterjs.pages.dev/docs/api/immutable/) (0.6 KB) | immer |

## Parse a port number, then describe it

`betterjs-result.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/compare/result.ts)

```ts
import { err, map, match, ok, type Result } from "@betterjs-dev/result";

export function parsePort(text: string): Result<number, string> {
  const n = Number(text);
  return Number.isInteger(n) && n >= 1 && n <= 65535 ? ok(n) : err(`not a port: ${text}`);
}

export const nextPort = (text: string) =>
  match(
    map(parsePort(text), (port) => port + 1),
    {
      ok: (next) => `next port is ${next}`,
      err: (message) => message,
    },
  );
```

`neverthrow.ts` · from their docs · not run by our CI

```ts
import { err, ok, type Result } from "neverthrow";

export function parsePort(text: string): Result<number, string> {
  const n = Number(text);
  return Number.isInteger(n) && n >= 1 && n <= 65535 ? ok(n) : err(`not a port: ${text}`);
}

export const nextPort = (text: string) =>
  parsePort(text)
    .map((port) => port + 1)
    .match(
      (next) => `next port is ${next}`,
      (message) => message,
    );
```

### Pick BetterJS result if

- Results are plain `{ ok, value }` objects: they survive `JSON.stringify`, `postMessage` and `structuredClone` as they are.
- You want the same Result type across validation, dates and async helpers.

whole package: 0.4 KB gzipped

### Pick neverthrow if

- You prefer method chaining to nested function calls.
- You chain many async steps: `ResultAsync` reads better than awaiting each `Promise<Result>`.
- You need to collect every error from a list (BetterJS `all` returns the first).

**What their docs say 3 sources**

- Results are classes: you chain `.map`, `.andThen` and `.match` on the value itself. [source ↗](https://github.com/supermacro/neverthrow#readme)
- `ResultAsync` wraps a promise of a Result, so async steps chain the same way. [source ↗](https://github.com/supermacro/neverthrow#readme)
- `combine` stops at the first error; `combineWithAllErrors` collects every error. [source ↗](https://github.com/supermacro/neverthrow#readme)

## Check a user object and list every problem

`betterjs-validation.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/compare/validation.ts)

```ts
import { number, object, string } from "@betterjs-dev/validation";

const User = object({
  name: string(),
  age: number().refine((n) => n >= 0, "must be 0 or more"),
});

export function checkUser(input: unknown) {
  const result = User.safeParse(input);
  return result.ok ? `hello ${result.value.name}` : result.error.issues.map((i) => i.message);
}
```

`zod.ts` · from their docs · not run by our CI

```ts
import * as z from "zod";

const User = z.object({ name: z.string(), age: z.number().min(0) });

export function checkUser(input: unknown) {
  const result = User.safeParse(input);
  return result.success ? `hello ${result.data.name}` : result.error.issues.map((i) => i.message);
}
```

`valibot.ts` · from their docs · not run by our CI

```ts
import * as v from "valibot";

const User = v.object({ name: v.string(), age: v.pipe(v.number(), v.minValue(0)) });

export function checkUser(input: unknown) {
  const result = v.safeParse(User, input);
  return result.success ? `hello ${result.output.name}` : result.issues.map((i) => i.message);
}
```

### Pick BetterJS validation if

- You want validation that returns the same `Result` as the rest of your code.
- A small, fixed set of validators is enough: strings, numbers, booleans, literals, arrays, objects, unions, plus `refine` and `transform`.

whole package: 1.2 KB gzipped

### Pick zod / valibot if

- You need built-in formats (email, URL, UUID, dates), error-message i18n or JSON Schema output.
- You want a large ecosystem of form and router integrations built around that library.
- Both implement Standard Schema, so you can mix them: `fromStandard` runs a zod or valibot schema and returns a Result (recipe 05).

**What their docs say 4 sources**

- Every Zod 4 schema implements Standard Schema (vendor `zod`, version 1). [source ↗](https://github.com/colinhacks/zod/blob/main/packages/zod/src/v4/core/schemas.ts)
- Zod's own figures for a four-key object schema: 24.1 KB with `zod`, 4.6 KB with Zod Mini. [source ↗](https://github.com/colinhacks/zod/blob/main/packages/docs/content/compile.mdx)
- Valibot's own figure for a login form schema: 1.4 kB, thanks to tree shaking. [source ↗](https://valibot.dev/guides/comparison/)
- Valibot schemas work through the Standard Schema interface too. [source ↗](https://valibot.dev/guides/integrate-valibot/)

## Retry a flaky call, and fetch many URLs 5 at a time

`betterjs-async.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/compare/async.ts)

```ts
import { mapLimit, safeRetry } from "@betterjs-dev/async";

// 3 attempts in total, waiting 200 ms, then 400 ms. Never rejects: returns a Result.
export const getWithRetry = (load: () => Promise<string>) =>
  safeRetry(load, { attempts: 3, delay: 200 });

// At most 5 at once, results in input order. Rejects on the first failure.
export const loadAll = (urls: readonly string[], load: (url: string) => Promise<string>) =>
  mapLimit(urls, 5, load);
```

`p-retry-p-limit.ts` · from their docs · not run by our CI

```ts
import pRetry from "p-retry";
import pLimit from "p-limit";

// `retries` counts the retries after the first try: 2 retries = 3 attempts.
// Waits 200 ms, then 400 ms. Rejects after the last failure.
export const getWithRetry = (load: () => Promise<string>) =>
  pRetry(load, { retries: 2, minTimeout: 200 });

const limit = pLimit(5);

// Like Promise.all with at most 5 running: rejects on the first failure.
export const loadAll = (urls: readonly string[], load: (url: string) => Promise<string>) =>
  limit.map(urls, load);
```

### Pick BetterJS async if

- You want a per-attempt deadline: `withTimeout` inside `retry` (recipe 03).
- You want failures as values: `safeRetry`, `safeMapLimit` and `safeWithTimeout` return a Result and never reject.
- Defaults sized for UI and API calls: 3 attempts, 100 ms first delay, 5 s cap.

whole package: 1.1 KB gzipped

### Pick p-retry + p-limit if

- You need jitter or a total retry-time budget.
- You need to inspect or clear the queue of a long-lived limiter.

**What their docs say 4 sources**

- p-retry defaults: 10 retries, 1000 ms before the first retry, factor 2. [source ↗](https://github.com/sindresorhus/p-retry#options)
- p-retry has random jitter (`randomize`), a total time budget (`maxRetryTime`) and an `onFailedAttempt` hook. [source ↗](https://github.com/sindresorhus/p-retry#options)
- p-retry's options have no per-attempt timeout; a hung attempt is not interrupted. [source ↗](https://github.com/sindresorhus/p-retry#options)
- p-limit exposes `activeCount`, `pendingCount` and `clearQueue`, and `limit.map` behaves like `Promise.all`. [source ↗](https://github.com/sindresorhus/p-limit#readme)

## Total each customer's orders, biggest first

`betterjs-collections.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/compare/collections.ts)

```ts
import { groupBy, sortBy, sumBy } from "@betterjs-dev/collections";
import { typedEntries } from "@betterjs-dev/utils";

export interface Order {
  customer: string;
  total: number;
}

export function totals(orders: readonly Order[]) {
  const groups = groupBy(orders, (o) => o.customer);
  const rows = typedEntries(groups).map(
    ([customer, list]) => [customer, sumBy(list, (o) => o.total)] as const,
  );
  return sortBy(rows, ([, total]) => -total); // biggest first
}
```

`remeda.ts` · from their docs · not run by our CI

```ts
import * as R from "remeda";

export const totals = (orders: readonly { customer: string; total: number }[]) =>
  R.pipe(
    orders,
    R.groupBy((o) => o.customer),
    R.mapValues((list) => R.sum(list.map((o) => o.total))),
    R.entries(),
    R.sortBy([([, total]) => total, "desc"]),
  );
```

### Pick BetterJS collections if

- You want a dozen array helpers with one plain call style, and nothing to learn about pipes.

whole package: 0.7 KB gzipped

### Pick remeda if

- You want object, string and number helpers as well, in one library.
- You like pipelines, or need lazy evaluation over large arrays.
- You sort by several keys (BetterJS `sortBy` takes one).

**What their docs say 3 sources**

- Every function works data-first, `fn(data, …)`, or data-last inside `pipe`. [source ↗](https://github.com/remeda/remeda#readme)
- `pipe` evaluates lazily where it can: `take(3)` stops after three items. [source ↗](https://github.com/remeda/remeda#readme)
- `sortBy` takes several criteria, each optionally `"desc"`. [source ↗](https://github.com/remeda/remeda#readme)

## Format a date and count the days until it

`betterjs-datetime.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/compare/datetime.ts)

```ts
import { daysBetween, formatDate, parseIso, startOfDay } from "@betterjs-dev/datetime";
import { map } from "@betterjs-dev/result";

// parseIso returns a Result: a string it can't read is an err, not an Invalid Date.
export const countdown = (iso: string, today: Date) =>
  map(parseIso(iso), (date) => {
    const days = daysBetween(startOfDay(today), startOfDay(date));
    return `${formatDate(date, "DD/MM/YYYY")} is in ${days} days`;
  });
```

`date-fns.ts` · from their docs · not run by our CI

```ts
import { differenceInCalendarDays, format, isValid, parseISO } from "date-fns";

export function countdown(iso: string, today: Date) {
  const date = parseISO(iso);
  if (!isValid(date)) return undefined; // parseISO returns an Invalid Date, it doesn't throw
  // Unicode tokens: dd/MM/yyyy. "DD" and "YYYY" mean day-of-year and week-year.
  return `${format(date, "dd/MM/yyyy")} is in ${differenceInCalendarDays(date, today)} days`;
}
```

### Pick BetterJS datetime if

- Local dates are all you handle, and you want a bad date string to be an `err`, not an Invalid Date that turns up later.
- Thirteen functions are enough: parse, format, add, compare, durations.

whole package: 0.8 KB gzipped

### Pick date-fns if

- You need locales, time zones, or parsing with custom format strings.
- You need calendar helpers BetterJS doesn't have: weeks, quarters, business days.
- Watch the tokens: BetterJS uses `YYYY-MM-DD`; date-fns uses `yyyy-MM-dd`. Patterns don't copy across.

**What their docs say 6 sources**

- `parseISO` returns an Invalid Date for input it can't read, instead of throwing. [source ↗](https://github.com/date-fns/date-fns/blob/main/pkgs/core/src/parseISO/index.ts)
- `format` throws `RangeError("Invalid time value")` when given an Invalid Date. [source ↗](https://github.com/date-fns/date-fns/blob/main/pkgs/core/src/format/index.ts)
- Format tokens are Unicode: `yyyy` and `dd`. `YYYY` and `DD` are rejected unless you opt in. [source ↗](https://github.com/date-fns/date-fns/blob/main/pkgs/core/docs/unicodeTokens.md)
- Locales for formatting are built in. [source ↗](https://github.com/date-fns/date-fns/blob/main/pkgs/core/docs/i18n.md)
- Time zones come from the separate `@date-fns/tz` package. [source ↗](https://github.com/date-fns/tz#readme)
- `addMonths` clamps to the end of the month, like BetterJS: Jan 30 + 1 month is Feb 28. [source ↗](https://github.com/date-fns/date-fns/blob/main/pkgs/core/src/addMonths/index.ts)

## Change one nested value without touching the original

`betterjs-immutable.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/compare/immutable.ts)

```ts
import { setIn } from "@betterjs-dev/immutable";

export interface State {
  user: { settings: { theme: "dark" | "light" } };
  cart: { items: string[] };
}

// Copies only the path it changes. The path is not type-checked: a typo compiles.
export const setTheme = (state: State, theme: "dark" | "light"): State =>
  setIn(state, ["user", "settings", "theme"], theme);
```

`immer.ts` · from their docs · not run by our CI

```ts
import { produce } from "immer";
import type { State } from "./betterjs-immutable"; // the same State interface

// You edit a draft; immer builds the new state from your edits.
export const setTheme = (state: State, theme: "dark" | "light") =>
  produce(state, (draft) => {
    draft.user.settings.theme = theme;
  });
```

### Pick BetterJS immutable if

- Updates are small and few: `setIn`, `updateIn`, `pick`, `omit`, array `push` and `updateAt`, with no drafts or proxies to learn.

whole package: 0.6 KB gzipped

### Pick immer if

- Your updates touch several fields at once: a draft with assignments reads better.
- You want typed paths: immer's draft is fully typed, while a typo in a BetterJS path still compiles.
- You need patches for undo or syncing.

**What their docs say 3 sources**

- `produce` lets you edit a draft with plain assignments; unchanged branches are shared. [source ↗](https://immerjs.github.io/immer/produce)
- Results are frozen automatically (`setAutoFreeze`, on by default). [source ↗](https://immerjs.github.io/immer/api)
- It can record changes as patches (`produceWithPatches`). [source ↗](https://immerjs.github.io/immer/api)
