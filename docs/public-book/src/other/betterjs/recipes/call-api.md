# Call an API without try/catch

`@betterjs-dev/http` wraps `fetch` so every call returns a `Result`. A client holds what every request shares: the base URL, a timeout that aborts a request that hangs, and retries. Retries apply only where they are safe: a GET is tried twice, a POST is sent once.

The schema checks the answer and gives the data its type. When something goes wrong, the error says which kind of failure it was, so one `switch` can turn each kind into a message for the user. "Fetch with retries and a timeout" builds the same retries and timeouts by hand.

**Uses:**

- [createClient](https://betterjs.pages.dev/docs/api/http/#createClient)
- [Fetch](https://betterjs.pages.dev/docs/api/http/#Fetch)
- [HttpError](https://betterjs.pages.dev/docs/api/http/#HttpError)
- [array](https://betterjs.pages.dev/docs/api/validation/#array)
- [boolean](https://betterjs.pages.dev/docs/api/validation/#boolean)
- [number](https://betterjs.pages.dev/docs/api/validation/#number)
- [object](https://betterjs.pages.dev/docs/api/validation/#object)
- [string](https://betterjs.pages.dev/docs/api/validation/#string)
- [Infer](https://betterjs.pages.dev/docs/api/validation/#Infer)

`call-api.ts`

```ts
import { createClient, type Fetch, type HttpError } from "@betterjs-dev/http";
import { array, boolean, number, object, string, type Infer } from "@betterjs-dev/validation";

const Todo = object({ id: number(), title: string(), done: boolean() });
export type Todo = Infer<typeof Todo>;

export interface TodoApiOptions {
  /** Defaults to the global `fetch`; tests pass a fake. */
  fetch?: Fetch;
  /** Deadline for each attempt, in milliseconds. */
  timeout?: number;
  /** Wait before a retry, in milliseconds. */
  retryDelay?: number;
}

export function todoApi({ fetch, timeout = 5000, retryDelay = 200 }: TodoApiOptions = {}) {
  const api = createClient({
    baseUrl: "https://example.com/api/",
    timeout,
    retry: { delay: retryDelay },
    ...(fetch ? { fetch } : {}),
  });
  return {
    list: () => api.get("todos", { schema: array(Todo) }),
    add: (title: string) => api.post("todos", { json: { title }, schema: Todo }),
  };
}

/** What to tell the user for each kind of failure. */
export function message(error: HttpError): string {
  switch (error.kind) {
    case "status":
      if (error.status === 404) return "Not found.";
      if (error.status >= 500) return "The server had a problem. Try again.";
      return `The server refused the request (${error.status}).`;
    case "network":
    case "timeout":
      return "Can't reach the server. Check your connection.";
    case "aborted":
      return "Cancelled.";
    case "parse":
    case "validation":
    case "too-large":
      return "The server sent something unexpected.";
    case "invalid":
      return "This request can't be sent.";
  }
}
```

**The test that checks it call-api.test.ts**

`call-api.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { message, todoApi } from "./call-api.js";

// A fake fetch that answers in turn: a status and body, "drop" for a network
// failure, or "hang" for a request that waits until it is aborted.
function server(...answers: ([number, unknown] | "drop" | "hang")[]) {
  const calls: { method: string; body: unknown }[] = [];
  const fetch = (_url: string, init: RequestInit): Promise<Response> => {
    calls.push({ method: String(init.method), body: init.body });
    const answer = answers.shift() ?? [200, []];
    if (answer === "drop") return Promise.reject(new TypeError("fetch failed"));
    if (answer === "hang") {
      return new Promise((_, reject) => {
        init.signal?.addEventListener("abort", () => reject(init.signal?.reason));
      });
    }
    return Promise.resolve(new Response(JSON.stringify(answer[1]), { status: answer[0] }));
  };
  return { fetch, calls };
}

const todo = { id: 1, title: "Write the recipe", done: false };

describe("call an API", () => {
  it("lists todos, checked and typed by the schema", async () => {
    const { fetch } = server([200, [todo]]);
    expect(await todoApi({ fetch }).list()).toEqual({ ok: true, value: [todo] });
  });

  it("retries a GET after a 503", async () => {
    const { fetch, calls } = server([503, {}], [200, [todo]]);
    expect((await todoApi({ fetch, retryDelay: 1 }).list()).ok).toBe(true);
    expect(calls).toHaveLength(2);
  });

  it("sends a POST once, even when it fails", async () => {
    const { fetch, calls } = server([503, {}], [201, todo]);
    const added = await todoApi({ fetch, retryDelay: 1 }).add("Write the recipe");
    expect(!added.ok && message(added.error)).toBe("The server had a problem. Try again.");
    expect(calls).toEqual([{ method: "POST", body: '{"title":"Write the recipe"}' }]);
  });

  it("explains each kind of failure in words for the user", async () => {
    const cases: [Parameters<typeof server>[0], string][] = [
      [[404, {}], "Not found."],
      [[403, {}], "The server refused the request (403)."],
      ["drop", "Can't reach the server. Check your connection."],
      [[200, [{ id: "1" }]], "The server sent something unexpected."],
    ];
    for (const [answer, text] of cases) {
      const { fetch } = server(answer, answer);
      const result = await todoApi({ fetch, retryDelay: 1 }).list();
      expect(!result.ok && message(result.error)).toBe(text);
    }
  });

  it("gives up on a request that hangs", async () => {
    const { fetch } = server("hang", "hang");
    const result = await todoApi({ fetch, timeout: 20, retryDelay: 1 }).list();
    expect(!result.ok && message(result.error)).toBe(
      "Can't reach the server. Check your connection.",
    );
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/call-api.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/call-api.test.ts)
