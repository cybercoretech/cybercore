# @betterjs-dev/handler

Write a route handler without try/catch. `handle(spec, fn)` checks the request's
params, query and JSON body with your schemas, runs your function with typed
input, and turns the `Result` it returns into a `Response`. Every error is an
[RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) problem details body.

It is not a router: it makes a web-standard `(request) => Promise<Response>`
that plugs into the router you already use, in Hono, Next.js, Bun, Deno or
Workers. No third-party dependencies; about 1.3 KB minified and gzipped.

## Install

```sh
pnpm add @betterjs-dev/handler
```

## Usage

```ts
import { handle, reply } from "@betterjs-dev/handler";
import { err, ok } from "@betterjs-dev/result";
import { boolean, object, string } from "@betterjs-dev/validation";

export const createTodo = handle(
  {
    params: object({ list: string() }),
    body: object({ title: string(), done: boolean().optional() }),
    // Your errors → a status and a message. TypeScript checks this covers
    // every error the function below returns.
    errors: (error: "list-not-found" | "list-full") =>
      error === "list-not-found"
        ? { status: 404, title: "No such list" }
        : { status: 409, title: "The list is full" },
  },
  async ({ params, body }) => {
    //      ^? { list: string }, { title: string; done?: boolean }
    const list = await lists.find(params.list);
    if (!list) return err("list-not-found");
    if (list.items.length >= 100) return err("list-full");
    return ok(reply(201, await list.add(body))); // 201 + JSON
  },
);
```

Schemas can be any [Standard Schema](https://standardschema.dev): BetterJS
validation, zod, valibot and others.

## In each framework

Route params come from `context.params` (an object or a promise of one), or
else from `request.params`.

```ts
// Hono: pass the raw Request and its params
app.post("/lists/:list/todos", (c) => createTodo(c.req.raw, { params: c.req.param() }));

// Next.js App Router: app/lists/[list]/todos/route.ts
export const POST = createTodo;

// Bun.serve routes (Bun 1.2.3+)
Bun.serve({ routes: { "/lists/:list/todos": { POST: createTodo } } });

// Deno and Cloudflare Workers: one handle(…) for the whole service
Deno.serve(service);
export default { fetch: service };
```

## What your function returns

| Return                             | Response                                             |
| ---------------------------------- | ---------------------------------------------------- |
| `ok(value)`                        | 200, the value as JSON                               |
| `ok(undefined)`                    | 204, no body                                         |
| `ok(reply(status, data, headers))` | That status, headers and JSON                        |
| `ok(new Response(…))`              | Passed through unchanged (streams, files, redirects) |
| `err(error)`                       | What `errors(error)` gives; a 500 without a mapping  |
| a throw or a rejection             | 500, with nothing internal in the body               |

## Errors

Every error response is `application/problem+json`:

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "The request is not valid",
  "issues": [
    { "in": "body", "path": "title", "message": "expected string, got undefined" },
    { "in": "query", "path": "page", "message": "expected string, got undefined" }
  ]
}
```

| Status | When                                                                                       |
| ------ | ------------------------------------------------------------------------------------------ |
| 400    | The body is not valid JSON, or params, query or body fail their schema (all issues listed) |
| 413    | The body is larger than `maxBytes`                                                         |
| 415    | There is a body schema and the content-type is not JSON                                    |
| yours  | Your function returned `err` and `errors` mapped it                                        |
| 500    | Your function threw, or returned an `err` with no mapping                                  |

## Options

| Option     | Default | Meaning                                                                                                                                           |
| ---------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `params`   | none    | Schema for the route params                                                                                                                       |
| `query`    | none    | Schema for the query string, as an object of strings (a repeated key gives an array)                                                              |
| `body`     | none    | Schema for the JSON body. Without it the body is not read                                                                                         |
| `errors`   | none    | Maps each error you return to `{ status, title, detail? }`                                                                                        |
| `maxBytes` | 1 MB    | Largest body read, checked from content-length and while streaming. `Infinity` turns it off; `NaN` or a negative number makes every request a 500 |
| `onError`  | none    | `(error, request) => void`: gets throws and unmapped errors, for your logger                                                                      |

## Safety

- **Nothing internal leaks.** A throw, or an error with no mapping, is a 500 with
  a fixed message. Messages and stack traces go only to `onError`.
- **Bounded bodies.** 1 MB by default, checked from `content-length` and again
  while streaming, so a wrong header or a slow trickle can't use up memory.
- **Only what you declared.** The body is read only with a schema and only as
  JSON. BetterJS's `object` keeps only declared keys, so a stray `isAdmin`
  never reaches your code.
- **Problem bodies come from your mapping only**: `status`, `title` and an
  optional `detail`, never the error itself.

---

Every export, with its types and examples: [API reference for handler](https://betterjs.pages.dev/docs/api/handler/).
