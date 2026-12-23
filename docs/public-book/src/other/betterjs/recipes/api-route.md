# Write an API route without try/catch

`@betterjs-dev/handler` is the server side of the previous recipe. You say what the route accepts with schemas and what each of your errors means as HTTP; your code only handles the happy path and returns a `Result`.

A body that fails the schema never reaches your code: it gets a 400 that lists every issue. An `err` you return gets the status from `errors`, and TypeScript checks that mapping covers every error the route returns. If something throws, the client gets a plain 500 and the details go only to your log. Each handler is a web-standard `(request) => Response`, so it plugs into Hono, Next.js, Bun, Deno or Workers.

**Uses:**

- [handle](https://betterjs.pages.dev/docs/api/handler/#handle)
- [reply](https://betterjs.pages.dev/docs/api/handler/#reply)
- [err](https://betterjs.pages.dev/docs/api/result/#err)
- [ok](https://betterjs.pages.dev/docs/api/result/#ok)
- [boolean](https://betterjs.pages.dev/docs/api/validation/#boolean)
- [object](https://betterjs.pages.dev/docs/api/validation/#object)
- [string](https://betterjs.pages.dev/docs/api/validation/#string)

`api-route.ts`

```ts
import { handle, reply } from "@betterjs-dev/handler";
import { err, ok } from "@betterjs-dev/result";
import { boolean, object, string } from "@betterjs-dev/validation";

const NewTodo = object({ title: string(), done: boolean().optional() });

export interface Todo {
  id: string;
  title: string;
  done: boolean;
}

export interface TodoRoutesOptions {
  /** Where todos live; a database in a real app. */
  store?: Map<string, Todo>;
  /** How many todos the list holds. */
  limit?: number;
  /** Your logger: gets anything that crashed. */
  log?: (error: unknown) => void;
}

export function todoRoutes({ store = new Map(), limit = 100, log }: TodoRoutesOptions = {}) {
  const onError = (error: unknown) => log?.(error);

  // POST /todos
  const create = handle(
    {
      body: NewTodo,
      errors: (_error: "list-full") => ({
        status: 409,
        title: "The list is full",
        detail: `A list holds ${limit} todos.`,
      }),
      onError,
    },
    ({ body }) => {
      if (store.size >= limit) return err("list-full");
      const todo: Todo = {
        id: String(store.size + 1),
        title: body.title,
        done: body.done ?? false,
      };
      store.set(todo.id, todo);
      return ok(reply(201, todo, { location: `/todos/${todo.id}` }));
    },
  );

  // GET /todos/:id
  const read = handle(
    {
      params: object({ id: string() }),
      errors: (_error: "not-found") => ({ status: 404, title: "No such todo" }),
      onError,
    },
    ({ params }) => {
      const todo = store.get(params.id);
      return todo ? ok(todo) : err("not-found");
    },
  );

  return { create, read };
}

// In Hono, for example:
//   const { create, read } = todoRoutes();
//   app.post("/todos", (c) => create(c.req.raw));
//   app.get("/todos/:id", (c) => read(c.req.raw, { params: c.req.param() }));
```

**The test that checks it api-route.test.ts**

`api-route.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { todoRoutes, type Todo } from "./api-route.js";

const URL_ = "https://example.com/todos";

function post(body: unknown) {
  return new Request(URL_, {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "content-type": "application/json" },
  });
}

describe("write an API route", () => {
  it("creates a todo: 201, the todo, and where to find it", async () => {
    const { create } = todoRoutes();
    const res = await create(post({ title: "Write the recipe" }));
    expect(res.status).toBe(201);
    expect(res.headers.get("location")).toBe("/todos/1");
    expect(await res.json()).toEqual({ id: "1", title: "Write the recipe", done: false });
  });

  it("answers a body that fails the schema with 400 and every issue", async () => {
    const res = await todoRoutes().create(post({ done: "yes" }));
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({
      title: "The request is not valid",
      issues: [
        { in: "body", path: "title", message: "expected string, got undefined" },
        { in: "body", path: "done", message: 'expected boolean, got "yes"' },
      ],
    });
  });

  it("answers a full list with 409, from the errors mapping", async () => {
    const { create } = todoRoutes({ limit: 1 });
    await create(post({ title: "one" }));
    const res = await create(post({ title: "two" }));
    expect(res.status).toBe(409);
    expect(res.headers.get("content-type")).toBe("application/problem+json");
    expect(await res.json()).toEqual({
      type: "about:blank",
      status: 409,
      title: "The list is full",
      detail: "A list holds 1 todos.",
    });
  });

  it("reads a todo by the id in the route, or answers 404", async () => {
    const { create, read } = todoRoutes();
    await create(post({ title: "milk" }));
    const found = await read(new Request(`${URL_}/1`), { params: { id: "1" } });
    expect(await found.json()).toEqual({ id: "1", title: "milk", done: false });
    const missing = await read(new Request(`${URL_}/9`), { params: { id: "9" } });
    expect(missing.status).toBe(404);
  });

  it("turns a crash into a 500 that keeps the details for the log only", async () => {
    class BrokenStore extends Map<string, Todo> {
      override set(): this {
        throw new Error("disk full at /var/lib/todos");
      }
    }
    const logged: unknown[] = [];
    const { create } = todoRoutes({ store: new BrokenStore(), log: (error) => logged.push(error) });
    const res = await create(post({ title: "milk" }));
    expect(res.status).toBe(500);
    expect(await res.text()).not.toContain("disk full");
    expect(logged).toEqual([new Error("disk full at /var/lib/todos")]);
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/api-route.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/api-route.test.ts)
