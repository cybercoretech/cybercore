# Core concepts

*The safe path is the default path.*

BetterJS is eleven small TypeScript packages built around one idea: a function that can fail should say so in its type. This is why, and what it looks like in real code.

## The problem: `throw` is invisible

Here is a function that reads a port number:

`throwing.ts` · tested · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/blog/throwing.ts)

```ts
export function parsePort(text: string): number {
  const n = Number(text);
  if (!Number.isInteger(n) || n < 1 || n > 65535) throw new Error(`not a port: ${text}`);
  return n;
}
```

Its type says it returns a `number`. It doesn't say “or throws”. Callers find that out by reading the body, or in production. When they do catch it, strict TypeScript types the caught value as `unknown`, because anything can be thrown. In async code it's worse: a missing `await` or `.catch` turns the failure into an unhandled rejection, far from where it started.

None of this is a bug in your code. It's what exceptions are: a second exit from every function, which the type system doesn't track.

## Two tracks, both in the type

Every call has two outcomes: it works, or it fails. A `Result` puts both in the return type. `Result<number, string>` is either `{ ok: true, value }` or `{ ok: false, error }`: a plain object you can log, store or send.

`result.ts` · tested · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/compare/result.ts)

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

Now the failure is part of the signature, and the error has a type. `map` and `andThen` run the next step only on the ok track; an err passes through untouched. You decide what to do once, at the end, with `match` or `if (result.ok)`.

*Each step runs on the ok track. The first failure switches to the err track, and nothing after it runs until you handle it.*

## One type, eleven packages

The idea isn't new: Rust and Swift build it in, and libraries like neverthrow bring it to TypeScript. What BetterJS adds is consistency. Validation, retries, timeouts, date parsing and HTTP calls all return the same `Result`, so a whole job can stay on one track.

Here is a real one: fetch a user with retries and a deadline per attempt, validate the JSON, and shape it for the UI.

`safe-path.ts` · tested with a fake fetch · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/blog/safe-path.ts)

```ts
import { createClient, formatError, type Fetch } from "@betterjs-dev/http";
import { map, mapErr, type Result } from "@betterjs-dev/result";
import { number, object, string } from "@betterjs-dev/validation";

const User = object({
  id: number(),
  name: string().refine((s) => s.length > 0, "must not be empty"),
  email: string(),
});

type Options = { fetch?: Fetch; timeoutMs?: number; delay?: number };
type Profile = { id: number; name: string; initials: string };

export async function loadUser(
  id: number,
  { fetch, timeoutMs = 5000, delay = 200 }: Options = {},
): Promise<Result<Profile, string>> {
  const api = createClient({
    baseUrl: "https://example.com/api/",
    timeout: timeoutMs, // each attempt's deadline; a request that hangs is aborted
    retry: { attempts: 3, delay }, // network errors, timeouts and 5xx; never a 404
    ...(fetch ? { fetch } : {}),
  });

  // 1. Fetch and validate: the schema checks the JSON and gives it its type.
  const user = await api.get(`users/${id}`, { schema: User });

  // 2. Shape. It runs only on the ok track.
  const profile = map(user, (u) => ({ id: u.id, name: u.name, initials: initials(u.name) }));

  // One error type for the caller: a readable message.
  return mapErr(profile, (error) => `user ${id}: ${formatError(error)}`);
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");
```

There is no try/catch. `@betterjs-dev/http` aborts an attempt that runs past its deadline, retries what is safe to retry, and hands back an err with the kind of failure (`network`, `timeout`, `status`, `validation`…) instead of throwing. Nothing escapes `loadUser`. The caller gets `Result<Profile, string>` and has to look at both cases before it can use the profile.

The [call an API recipe](recipes/call-api.md) turns each kind of failure into a message for the user, and the [fetch with retries recipe](recipes/fetch-retry.md) shows how the same thing is built by hand.

## What it isn't

- Not a framework. Eleven separate packages; install one. `@betterjs-dev/result` is 367 bytes minified and gzipped, all eleven together are 8.1 KB, and none of them has a runtime dependency.
- Not the deepest library in any one area. zod has more built-in checks, neverthrow more Result helpers, date-fns locales and time zones. The [comparison page](choosing.md) says when to pick them instead.
- Not 1.0 yet. It's 0.x: the API can still change, and every change is in the changelogs.

## The numbers

- 11 packages, 325 tests, and type tests that fail CI when a type stops doing what it promises.
- 8.1 KB minified and gzipped for all eleven; zero runtime dependencies.
- Published to npm with provenance; MIT licence.

## Try it

- Run it in your browser, nothing to install: [the playground](https://betterjs.pages.dev/play/).
- Moving existing code: [from try/catch](migrate/try-catch.md), [from zod](migrate/zod.md).
- Twelve tested [recipes](recipes/index.md) and the [API reference](https://betterjs.pages.dev/docs/api/).
- `npm install @betterjs-dev/result`, and the source on [GitHub ↗](https://github.com/cybercoretech/BetterJS).

Questions, criticism and bug reports are welcome: [open an issue ↗](https://github.com/cybercoretech/BetterJS/issues).
