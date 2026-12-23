# @betterjs-dev/validation

Runtime validation and data-shape checking for TypeScript and JavaScript.

TypeScript types vanish at runtime. This package checks the data that actually
arrives from JSON, files, networks, or untyped JavaScript callers, and returns
the same type you declared.

## Install

```sh
pnpm add @betterjs-dev/validation
```

## Usage

```ts
import { array, number, object, string, union, literal } from "@betterjs-dev/validation";

const user = object({
  name: string(),
  age: number().optional(),
  role: union([literal("admin"), literal("member")]),
  tags: array(string()),
});

type User = Infer<typeof user>; // { name: string; age?: number; role: "admin" | "member"; tags: string[] }

// Throws ValidationError on invalid input
const value = user.parse(JSON.parse(raw));

// Or get a Result instead of an exception
const result = user.safeParse(JSON.parse(raw));
if (result.ok) {
  use(result.value);
} else {
  for (const issue of result.error.issues) {
    console.log(issue.path.join("."), issue.message);
  }
}
```

## API

| Function         | Validates                                                      |
| ---------------- | -------------------------------------------------------------- |
| `string()`       | Strings                                                        |
| `number()`       | Finite numbers                                                 |
| `boolean()`      | Booleans                                                       |
| `literal(value)` | One exact literal                                              |
| `array(item)`    | Arrays of one validator                                        |
| `object(shape)`  | Objects; extra keys dropped, `optional()` keys become optional |
| `union(options)` | The first matching option                                      |
| `unknown()`      | Anything (escape hatch)                                        |

Every validator has:

| Method                  | Does                                                |
| ----------------------- | --------------------------------------------------- |
| `parse(value)`          | Returns the typed value or throws `ValidationError` |
| `safeParse(value)`      | Returns `Result<T, ValidationError>`                |
| `.optional()`           | Also accepts `undefined`                            |
| `.nullable()`           | Also accepts `null`                                 |
| `.refine(fn, message?)` | Adds a predicate                                    |
| `.transform(fn)`        | Maps a valid value to a new type                    |

`Infer<typeof validator>` extracts the validated type.

## Standard Schema

Every validator implements [Standard Schema](https://standardschema.dev) v1
(`validator["~standard"]`, vendor `"betterjs"`), so it plugs into tools that
accept one, such as tRPC, Hono or TanStack Form, with no adapter.

It also works the other way: `fromStandard` wraps a schema from any Standard
Schema library (zod, valibot, arktype, …) so it returns a `Result` with a
`ValidationError`, like the validators here.

```ts
import { fromStandard } from "@betterjs-dev/validation";
import { z } from "zod";

const user = fromStandard(z.object({ name: z.string() }));

const result = await user.safeParse(input); // Result<{ name: string }, ValidationError>
const value = await user.parse(input); // or reject with ValidationError
```

`fromStandard` returns async `parse` and `safeParse`, because a Standard Schema
may validate asynchronously. Issue paths are reduced to plain keys and indexes.

## Design notes

- Failures are collected, not just the first one: a `ValidationError` carries
  every issue with its path (`["user", "tags", 1]`).
- No coercion: `number()` rejects `"3"`. Convert deliberately before
  validating.
- Object schemas drop unknown keys, so the output matches the declared type.
- `safeParse` returns a `Result` from `@betterjs-dev/result`.

---

Every export, with its types and examples: [API reference for validation](https://betterjs.pages.dev/docs/api/validation/).
