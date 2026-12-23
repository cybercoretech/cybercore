# Use a schema from another library

Standard Schema is a small shared interface that zod, valibot, arktype and others implement. `fromStandard` wraps any of them so the result comes back as a BetterJS `Result`. It works the other way too: every BetterJS validator is a Standard Schema, so tools that accept one (form libraries, routers) take it as is. The schema below is hand-written to show the shape without adding a dependency; a zod or valibot schema slots in the same way.

**Uses:**

- [fromStandard](https://betterjs.pages.dev/docs/api/validation/#fromStandard)
- [number](https://betterjs.pages.dev/docs/api/validation/#number)
- [StandardSchemaV1](https://betterjs.pages.dev/docs/api/validation/#StandardSchemaV1)

`standard-schema.ts`

```ts
import { fromStandard, number, type StandardSchemaV1 } from "@betterjs-dev/validation";

// What another library hands you: anything with a "~standard" property.
export const evenNumber: StandardSchemaV1<unknown, number> = {
  "~standard": {
    version: 1,
    vendor: "example",
    validate: (value) =>
      typeof value === "number" && value % 2 === 0
        ? { value }
        : { issues: [{ message: "must be even", path: [] }] },
  },
};

// In: any Standard Schema. Out: Promise<Result<number, ValidationError>>.
const Even = fromStandard(evenNumber);
export const parseEven = (value: unknown) => Even.safeParse(value);

// Out: a BetterJS validator that any Standard Schema consumer accepts.
export const port = number().refine(
  (n) => Number.isInteger(n) && n >= 1 && n <= 65535,
  "must be 1–65535",
);
```

**The test that checks it standard-schema.test.ts**

`standard-schema.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { evenNumber, parseEven, port } from "./standard-schema.js";

describe("Standard Schema both ways", () => {
  it("runs a schema from another library through fromStandard", async () => {
    expect(await parseEven(4)).toEqual({ ok: true, value: 4 });
    const result = await parseEven(3);
    expect(!result.ok && result.error.issues).toEqual([{ message: "must be even", path: [] }]);
  });

  it("the other library's schema follows the spec", () => {
    expect(evenNumber["~standard"].validate(2)).toEqual({ value: 2 });
  });

  it("a BetterJS validator is itself a Standard Schema", () => {
    expect(port["~standard"].vendor).toBe("betterjs");
    expect(port["~standard"].validate(8080)).toEqual({ value: 8080 });
    expect(port["~standard"].validate(0)).toEqual({
      issues: [{ message: "must be 1–65535", path: [] }],
    });
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/standard-schema.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/standard-schema.test.ts)
