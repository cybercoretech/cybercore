# Update nested state without changing the original

UI state (React, Redux, signals) must be replaced, not edited, so the framework can see what changed. `setIn` and `updateIn` copy only the path they change and reuse every other branch, so unchanged parts keep their identity and skip re-rendering. `freezeDeep` makes the starting state throw on any accidental edit, and `DeepReadonly` makes such an edit a compile error before that.

**Uses:**

- [freezeDeep](https://betterjs.pages.dev/docs/api/immutable/#freezeDeep)
- [push](https://betterjs.pages.dev/docs/api/immutable/#push)
- [setIn](https://betterjs.pages.dev/docs/api/immutable/#setIn)
- [updateIn](https://betterjs.pages.dev/docs/api/immutable/#updateIn)
- [DeepReadonly](https://betterjs.pages.dev/docs/api/types/#DeepReadonly)

`nested-state.ts`

```ts
import { freezeDeep, push, setIn, updateIn } from "@betterjs-dev/immutable";
import type { DeepReadonly } from "@betterjs-dev/types";

export interface CartItem {
  sku: string;
  qty: number;
}

type Theme = "dark" | "light";

export type State = DeepReadonly<{
  user: { name: string; settings: { theme: Theme } };
  cart: { items: CartItem[] };
}>;

export const initialState: State = freezeDeep({
  user: { name: "Ada", settings: { theme: "dark" as Theme } },
  cart: { items: [{ sku: "tee", qty: 2 }] },
});

export const setTheme = (state: State, theme: Theme): State =>
  setIn(state, ["user", "settings", "theme"], theme);

export const addToCart = (state: State, item: CartItem): State =>
  updateIn(state, ["cart", "items"], (items) => push(items as readonly CartItem[], item));
```

**The test that checks it nested-state.test.ts**

`nested-state.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { addToCart, initialState, setTheme } from "./nested-state.js";

describe("nested state updates", () => {
  it("changes one nested value and leaves the original alone", () => {
    const next = setTheme(initialState, "light");
    expect(next.user.settings.theme).toBe("light");
    expect(initialState.user.settings.theme).toBe("dark");
  });

  it("reuses every branch it did not touch", () => {
    const next = setTheme(initialState, "light");
    expect(next.cart).toBe(initialState.cart);
  });

  it("adds to a nested list without mutating it", () => {
    const next = addToCart(initialState, { sku: "mug", qty: 1 });
    expect(next.cart.items.map((i) => i.sku)).toEqual(["tee", "mug"]);
    expect(initialState.cart.items).toHaveLength(1);
  });

  it("the starting state is frozen, so mutation throws", () => {
    expect(() => {
      (initialState.user.settings as { theme: string }).theme = "x";
    }).toThrow(TypeError);
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/nested-state.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/nested-state.test.ts)
