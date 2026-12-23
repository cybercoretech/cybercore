# Read a config file that might be broken

A config file can fail in two ways: it is not JSON at all, or it is JSON with the wrong fields. `tryCatch` turns the first failure into a value and `safeParse` the second, and `andThen` chains them, so the code reads top to bottom with no try/catch. Every wrong field is reported at once, instead of one per restart.

**Uses:**

- [andThen](https://betterjs.pages.dev/docs/api/result/#andThen)
- [mapErr](https://betterjs.pages.dev/docs/api/result/#mapErr)
- [tryCatch](https://betterjs.pages.dev/docs/api/result/#tryCatch)
- [Result](https://betterjs.pages.dev/docs/api/result/#Result)
- [boolean](https://betterjs.pages.dev/docs/api/validation/#boolean)
- [number](https://betterjs.pages.dev/docs/api/validation/#number)
- [object](https://betterjs.pages.dev/docs/api/validation/#object)
- [string](https://betterjs.pages.dev/docs/api/validation/#string)
- [Infer](https://betterjs.pages.dev/docs/api/validation/#Infer)

`config-file.ts`

```ts
import { andThen, mapErr, tryCatch, type Result } from "@betterjs-dev/result";
import { boolean, number, object, string, type Infer } from "@betterjs-dev/validation";

const Config = object({
  host: string(),
  port: number().refine((n) => Number.isInteger(n) && n >= 1 && n <= 65535, "must be 1–65535"),
  debug: boolean().optional(),
});

export type Config = Infer<typeof Config>;

export function loadConfig(text: string): Result<Config, string> {
  const json = mapErr(
    tryCatch(() => JSON.parse(text) as unknown),
    (error) => `config is not valid JSON: ${(error as Error).message}`,
  );

  return andThen(json, (value) =>
    mapErr(Config.safeParse(value), (error) => {
      const fields = error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`);
      return `config is invalid: ${fields.join("; ")}`;
    }),
  );
}
```

**The test that checks it config-file.test.ts**

`config-file.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { loadConfig } from "./config-file.js";

describe("loadConfig", () => {
  it("returns the config when the file is valid", () => {
    expect(loadConfig('{ "host": "0.0.0.0", "port": 8080 }')).toEqual({
      ok: true,
      value: { host: "0.0.0.0", port: 8080 },
    });
  });

  it("keeps the optional field when it is there", () => {
    const result = loadConfig('{ "host": "a", "port": 1, "debug": true }');
    expect(result.ok && result.value.debug).toBe(true);
  });

  it("explains a file that is not JSON", () => {
    const result = loadConfig("{ host: ");
    expect(result.ok).toBe(false);
    expect(!result.ok && result.error).toMatch(/^config is not valid JSON: /);
  });

  it("lists every wrong field, not only the first", () => {
    expect(loadConfig('{ "host": 42, "port": 70000 }')).toEqual({
      ok: false,
      error: "config is invalid: host: expected string, got 42; port: must be 1–65535",
    });
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/config-file.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/config-file.test.ts)
