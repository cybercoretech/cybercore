# Make a switch fail to compile when a case is missing

Add a new kind to a union and every `switch` over it should have to handle it. Ending the switch with `assertNever` makes that a compile error: if a kind is left unhandled, `shape` is no longer `never` in the default branch and the call doesn't type-check. At runtime it throws, which catches bad data that slipped past the types (a newer API, a hand-edited file).

**Uses:**

- [assertNever](https://betterjs.pages.dev/docs/api/utils/#assertNever)

`exhaustive-switch.ts`

```ts
import { assertNever } from "@betterjs-dev/utils";

export type Shape =
  | { kind: "square"; side: number }
  | { kind: "rect"; width: number; height: number }
  | { kind: "circle"; radius: number };

export function area(shape: Shape): number {
  switch (shape.kind) {
    case "square":
      return shape.side ** 2;
    case "rect":
      return shape.width * shape.height;
    case "circle":
      return Math.PI * shape.radius ** 2;
    default:
      // `shape` is `never` here; the cast only reads its kind for the message.
      return assertNever(shape, `unknown shape: ${(shape as { kind: string }).kind}`);
  }
}
```

**The test that checks it exhaustive-switch.test.ts**

`exhaustive-switch.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { assertNever } from "@betterjs-dev/utils";
import { area, type Shape } from "./exhaustive-switch.js";

describe("area", () => {
  it("handles every shape", () => {
    expect(area({ kind: "square", side: 3 })).toBe(9);
    expect(area({ kind: "rect", width: 2, height: 5 })).toBe(10);
    expect(area({ kind: "circle", radius: 1 })).toBeCloseTo(Math.PI);
  });

  it("throws on a value the types ruled out (bad data at runtime)", () => {
    expect(() => area({ kind: "hexagon" } as unknown as Shape)).toThrow(/hexagon/);
  });

  it("a missing case is a compile error", () => {
    // This function forgets "circle": the @ts-expect-error below is what
    // `pnpm typecheck` checks. If the switch were complete, it would fail.
    function forgetful(shape: Shape): number {
      switch (shape.kind) {
        case "square":
          return shape.side ** 2;
        case "rect":
          return shape.width * shape.height;
        default:
          // @ts-expect-error: Argument of type '{ kind: "circle" … }' is not assignable to 'never'
          return assertNever(shape);
      }
    }
    expect(forgetful({ kind: "square", side: 2 })).toBe(4);
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/exhaustive-switch.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/exhaustive-switch.test.ts)
