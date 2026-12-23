# From zod to BetterJS validation

Most zod schemas translate line by line, and the inferred types match. BetterJS is smaller and has fewer built-in checks, so this guide also says plainly when to stay with zod, or keep your zod schemas and switch the code around them first.

| zod | BetterJS | Note |
| --- | --- | --- |
| `z.string()`, `z.number()`, `z.boolean()` | `string()`, `number()`, `boolean()` |  |
| `z.literal("a")`, `z.array(s)` | `literal("a")`, `array(s)` |  |
| `z.object({ … })`, `z.union([a, b])` | `object({ … })`, `union([a, b])` |  |
| `.optional()`, `.nullable()` | `.optional()`, `.nullable()` |  |
| `.refine(fn, …)`, `.transform(fn)` | `.refine(fn, message)`, `.transform(fn)` | refine takes a message string |
| `z.infer<typeof S>` | `Infer<typeof S>` |  |
| `S.parse(x)` throws `ZodError` | `S.parse(x)` throws `ValidationError` |  |
| `S.safeParse(x)`: `success`, `data`, `error` | `S.safeParse(x)`: `ok`, `value`, `error` | a BetterJS `Result` |
| `error.issues`: `code`, `path`, `message` | `error.issues`: `path`, `message` | no issue codes |
| `z.enum(["a", "b"])` | `union([literal("a"), literal("b")])` |  |
| `z.email()`, `.min(n)`, `.max(n)` | `.refine(…)` | no built-in formats |
| `z.coerce.number()` | `unknown().transform(Number)` |  |
| `z.record`, `z.tuple`, `z.date`, … | not built in | use `unknown().refine(…)`, or stay with zod |

## Schemas

Swap `z.` for plain imports. The object, optional and nullable fields infer the same type.

`with-zod.ts` · from zod's docs · not run by our CI

```ts
import * as z from "zod";

export const User = z.object({
  name: z.string(),
  age: z.number().optional(),
  tags: z.array(z.string()),
  nickname: z.string().nullable(),
});

export type UserT = z.infer<typeof User>;
```

`1-schema.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/zod/1-schema.ts)

```ts
import { array, number, object, string, type Infer } from "@betterjs-dev/validation";

export const User = object({
  name: string(),
  age: number().optional(),
  tags: array(string()),
  nickname: string().nullable(),
});

export type UserT = Infer<typeof User>;
```

## parse and safeParse

`safeParse` returns a `Result`: check `ok` instead of `success`, read `value` instead of `data`. Because it's the same `Result` as every other BetterJS package, it chains with `map`, `andThen` and `match`.

`with-zod.ts` · from zod's docs · not run by our CI

```ts
import { User } from "./schema";

export function signUp(input: unknown): string {
  const result = User.safeParse(input);
  if (!result.success) return `could not sign up: ${result.error.issues.length} problems`;
  return `welcome, ${result.data.name}`;
}
```

`2-parse.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/zod/2-parse.ts)

```ts
import { User } from "./1-schema.js";

export function signUp(input: unknown): string {
  const result = User.safeParse(input);
  if (!result.ok) return `could not sign up: ${result.error.issues.length} problems`;
  return `welcome, ${result.value.name}`;
}
```

## Errors

Issues have the same `path` and `message`, and every problem is reported, not only the first. There are no issue codes, and messages are English only.

`with-zod.ts` · from zod's docs · not run by our CI

```ts
import { User } from "./schema";

export function fieldErrors(input: unknown): Record<string, string> {
  const result = User.safeParse(input);
  if (result.success) return {};
  return Object.fromEntries(
    result.error.issues.map((issue) => [issue.path.join("."), issue.message]),
  );
}
```

`3-errors.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/zod/3-errors.ts)

```ts
import { User } from "./1-schema.js";

/** One message per field, keyed by its path ("tags.1"), for a form. */
export function fieldErrors(input: unknown): Record<string, string> {
  const result = User.safeParse(input);
  if (result.ok) return {};
  return Object.fromEntries(
    result.error.issues.map((issue) => [issue.path.join("."), issue.message]),
  );
}
```

## Pieces zod has built in

zod ships string formats, length checks, enums and coercion. In BetterJS you write them with `refine`, `union` and `transform`. That's a few lines each, but they're yours to write and test.

`with-zod.ts` · from zod's docs · not run by our CI

```ts
import * as z from "zod";

export const Email = z.email();
export const Username = z.string().min(3);
export const Plan = z.enum(["free", "pro"]);
export const Port = z.coerce.number().int();
```

`4-missing-pieces.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/zod/4-missing-pieces.ts)

```ts
import { literal, string, union, unknown } from "@betterjs-dev/validation";

// z.email()
export const Email = string().refine(
  (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s),
  "not an email address",
);

// z.string().min(3)
export const Username = string().refine((s) => s.length >= 3, "at least 3 characters");

// z.enum(["free", "pro"])
export const Plan = union([literal("free"), literal("pro")]);

// z.coerce.number().int()
export const Port = unknown()
  .transform((v) => Number(v))
  .refine(Number.isInteger, "expected a whole number");
```

## Keep your zod schemas while you switch

You don't have to rewrite every schema first. zod 4 implements Standard Schema, and `fromStandard` turns any Standard Schema into a BetterJS validator that returns a `Result`. Switch the code around a schema now; rewrite the schema later, or never.

It works the other way too: BetterJS schemas are Standard Schemas, so libraries that accept Standard Schema (standardschema.dev lists them) take them as they are.

`with-zod.ts` · from zod's docs · not run by our CI

```ts
import { Order } from "./schemas"; // a zod schema

export const checkOrder = (input: unknown) => Order.safeParse(input);
```

`5-gradual.ts` · tested in CI · [source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/migrate/zod/5-gradual.ts)

```ts
import { fromStandard, type StandardSchemaV1 } from "@betterjs-dev/validation";

// Wrap a schema you already have (zod 4, valibot, arktype…) and get the
// same Result as a BetterJS schema, so the rest of your code can switch first.
export const checkOrder = <T>(schema: StandardSchemaV1<unknown, T>, input: unknown) =>
  fromStandard(schema).safeParse(input);
```

## Stay with zod if

- Your schemas lean on many built-in formats and checks (emails, URLs, UUIDs, lengths, ranges): writing them all with `refine` is work zod has already done.
- You validate with async checks, like a database lookup: zod supports async refinements through `parseAsync`.
- You need custom or translated error messages: zod has an `error` option per schema and per parse, and built-in locales.
- A library you use needs zod itself, not just a Standard Schema.
- You have many large schemas and they work: wrap them with `fromStandard` (step 5) instead of rewriting.

**What zod's docs say 8 sources**

- `safeParse` returns an object with `success`, and either `data` or `error` (a `ZodError`). [source ↗](https://zod.dev/basics)
- `parse` throws a `ZodError` whose `issues` each have `code`, `path` and `message`. [source ↗](https://zod.dev/basics)
- String formats such as `z.email()` are built in. [source ↗](https://zod.dev/api#emails)
- `z.enum` takes a list of allowed strings. [source ↗](https://zod.dev/api#enums)
- `z.coerce.number()` converts the input before checking it. [source ↗](https://zod.dev/api#coercion)
- Refinements can be async; then you must parse with `parseAsync`. [source ↗](https://zod.dev/api#refinements)
- Error messages can be customized per schema and per parse, and zod ships locales. [source ↗](https://zod.dev/error-customization)
- zod implements the Standard Schema interface. [source ↗](https://standardschema.dev)

Checked against zod's docs on 2026-12-19. See also the [comparison with zod and valibot](../choosing.md).

Next: the [recipes](../recipes/index.md), the [API reference](https://betterjs.pages.dev/docs/api/), or [try it in the playground](https://betterjs.pages.dev/play/).
