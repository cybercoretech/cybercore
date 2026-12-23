# Recipes

*Real tasks. Tested code.*

12 everyday jobs, start to finish. Each recipe is a real file in the repo with a test beside it that runs on every commit, so the code you copy works with the version you install.

Moving existing code over? See the [try/catch](../migrate/try-catch.md) and [zod](../migrate/zod.md) migration guides.

1. [01**Read a config file that might be broken** (A config file can fail in two ways: it is not JSON at all, or it is JSON with the wrong fields.)resultvalidation](config-file.md)
2. [02**Validate an API request and report every problem** (The request body is `unknown` until it is checked.)resulttypesvalidation](api-payload.md)
3. [03**Call an API without try/catch** (`@betterjs-dev/http` wraps `fetch` so every call returns a `Result`.)httpvalidation](call-api.md)
4. [04**Write an API route without try/catch** (`@betterjs-dev/handler` is the server side of the previous recipe.)handlerresultvalidation](api-route.md)
5. [05**Fetch with retries and a timeout** (Network calls fail in ways that fix themselves (a 503, a dropped connection, a request that hangs) and ways that don't (a 404).)asyncresult](fetch-retry.md)
6. [06**Process many items, a few at a time, and keep every failure** (`Promise.all` starts everything at once and rejects on the first failure.)asyncresult](batch-limit.md)
7. [07**Use a schema from another library** (Standard Schema is a small shared interface that zod, valibot, arktype and others implement.)validation](standard-schema.md)
8. [08**Group and total records** (A report on raw rows: total per customer, biggest first, plus the single largest order and the grand total.)collectionsutils](group-totals.md)
9. [09**Update nested state without changing the original** (UI state (React, Redux, signals) must be replaced, not edited, so the framework can see what changed.)immutabletypes](nested-state.md)
10. [10**Work out a monthly renewal date** (A subscription renews on the same day each month.)datetimeresult](dates.md)
11. [11**Make a switch fail to compile when a case is missing** (Add a new kind to a union and every `switch` over it should have to handle it.)utils](exhaustive-switch.md)
12. [12**Typed events** (Listeners get the exact event type, so `e.percent` is only reachable after checking `e.type === "progress"`, and a typo in an event name is a compile error rather than a listener that never fires.)core](typed-events.md)
