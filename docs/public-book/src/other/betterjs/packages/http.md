# @betterjs-dev/http

A small HTTP client on top of `fetch` that never throws. Every request returns
`Result<T, HttpError>`: timeouts that really abort, retries only where a request
is safe to repeat, and an optional schema check of the response body.

Web standard only (`fetch`, `Response`, `AbortController`), so it runs the same
in browsers, Node 20+, Deno, Bun and Workers. No third-party dependencies;
under 3 KB minified and gzipped.

## Install

```sh
pnpm add @betterjs-dev/http
```

## Usage

```ts
import { createClient, formatError } from "@betterjs-dev/http";
import { number, object, string } from "@betterjs-dev/validation";

const api = createClient({
  baseUrl: "https://example.com/api/",
  headers: { authorization: `Bearer ${token}` },
  timeout: 5000,
});

const User = object({ id: number(), name: string() });

const user = await api.get(`users/${id}`, { schema: User });
//    ^? Result<{ id: number; name: string }, HttpError>

if (!user.ok) {
  switch (user.error.kind) {
    case "status":
      return show(user.error.status === 404 ? "No such user" : "Server error");
    case "timeout":
    case "network":
      return show("Can't reach the server, try again");
    default:
      return show(formatError(user.error));
  }
}
render(user.value.name);
```

`schema` takes any [Standard Schema](https://standardschema.dev): BetterJS
validators, zod, valibot and others. The data's type comes from it.

## API

| Export                                                 | Purpose                                                   |
| ------------------------------------------------------ | --------------------------------------------------------- |
| `request(url, options?)`                               | One request; returns `Result<HttpResponse<T>, HttpError>` |
| `createClient(defaults?)`                              | A client with `baseUrl` and shared defaults               |
| `client.request(path, opts)`                           | `request` with the client's defaults: the full response   |
| `client.get / post / put / patch / delete(path, opts)` | Just the body: `Result<T, HttpError>`                     |
| `formatError(error)`                                   | One line describing an error, for logs and messages       |
| `isRetryable(error)`                                   | The default retry rule, to extend in your own `retryOn`   |

`HttpResponse<T>` is `{ data, status, headers, url, attempts }`.

### Options

| Option             | Default        | Meaning                                                                               |
| ------------------ | -------------- | ------------------------------------------------------------------------------------- |
| `method`           | `"GET"`        | Any HTTP method (not on the shortcuts)                                                |
| `query`            |                | Query parameters; `undefined` values are skipped                                      |
| `json`             |                | A value sent as JSON, with `content-type: application/json`                           |
| `body`             |                | Any fetch body, sent as it is (not with `json`)                                       |
| `schema`           |                | Any Standard Schema; checks and types the body                                        |
| `as`               | `"json"`       | `"json"`, `"text"`, `"bytes"` or `"none"`; an empty JSON body is `undefined`          |
| `timeout`          | `10000`        | Milliseconds per attempt, covering the body too; aborts the request; `false` for none |
| `retry`            | see below      | `{ attempts, delay, backoff, maxDelay, retryOn }`, or `false`                         |
| `maxBytes`         | 10 MB          | Largest body read                                                                     |
| `signal`           |                | Cancels the request and any wait between attempts                                     |
| `headers`          |                | Extra headers; a client's are merged under the request's                              |
| `fetch`            | global `fetch` | The fetch to use (tests, proxies)                                                     |
| `init`             |                | Other fetch options (`credentials`, `cache`, `redirect`…), passed through             |
| `allowOtherOrigin` | `false`        | Lets a client request leave the `baseUrl` origin                                      |

## Errors

`HttpError` is a plain object; switch on `kind` and TypeScript checks every case
is handled. Every error has `url`, `method` and `attempts`.

| `kind`       | When                                       | Extra fields                                           |
| ------------ | ------------------------------------------ | ------------------------------------------------------ |
| `network`    | fetch rejected (DNS, refused, reset, CORS) | `cause`                                                |
| `timeout`    | an attempt took longer than `timeout`      | `ms`                                                   |
| `aborted`    | your `signal` fired                        | `reason`                                               |
| `status`     | the answer was outside 200–299             | `status`, `statusText`, `headers`, `body` (first 2 KB) |
| `too-large`  | the body was over `maxBytes`               | `status`, `limit`                                      |
| `parse`      | the body was not valid JSON                | `status`, `cause`                                      |
| `validation` | the schema rejected the body               | `status`, `issues`                                     |
| `invalid`    | bad URL or options; nothing was sent       | `message`                                              |

## Retries

- **Attempts:** 2 for `GET`, `HEAD`, `OPTIONS`, `PUT` and `DELETE`; 1 for `POST`
  and `PATCH`, so they are never repeated unless you set `retry.attempts`.
- **Retried:** `network`, `timeout`, and statuses 408, 425, 429, 500, 502, 503
  and 504. Never an abort, a bad request, or a body that arrived but was wrong.
- **Waits:** 200 ms, doubling each time, at most 5 s, with random jitter of up
  to 50%. On 429 and 503 a `Retry-After` header is followed instead; one longer
  than `maxDelay` ends the retries rather than waiting.

## Safety

- A client never sends its headers to another origin: a full URL outside
  `baseUrl`'s origin is refused (`invalid`) unless the request sets
  `allowOtherOrigin`.
- Bodies are read with a size limit, and the timeout covers reading them, so a
  slow or huge answer can't hang or fill memory.
- Error bodies are cut to 2 KB, so logging an error stays small.

---

Every export, with its types and examples: [API reference for http](https://betterjs.pages.dev/docs/api/http/).
