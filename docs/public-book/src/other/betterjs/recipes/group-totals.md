# Group and total records

A report on raw rows: total per customer, biggest first, plus the single largest order and the grand total. Each step is one small function with a name that says what it does, instead of a `reduce` you have to read twice.

**Uses:**

- [groupBy](https://betterjs.pages.dev/docs/api/collections/#groupBy)
- [maxBy](https://betterjs.pages.dev/docs/api/collections/#maxBy)
- [sortBy](https://betterjs.pages.dev/docs/api/collections/#sortBy)
- [sumBy](https://betterjs.pages.dev/docs/api/collections/#sumBy)
- [typedEntries](https://betterjs.pages.dev/docs/api/utils/#typedEntries)

`group-totals.ts`

```ts
import { groupBy, maxBy, sortBy, sumBy } from "@betterjs-dev/collections";
import { typedEntries } from "@betterjs-dev/utils";

export interface Order {
  customer: string;
  total: number;
}

export function customerReport(orders: readonly Order[]) {
  const byCustomer = groupBy(orders, (order) => order.customer);

  const rows = typedEntries(byCustomer).map(([customer, list]) => ({
    customer,
    orders: list.length,
    total: sumBy(list, (order) => order.total),
  }));

  return {
    rows: sortBy(rows, (row) => -row.total), // biggest first
    biggestOrder: maxBy(orders, (order) => order.total),
    grandTotal: sumBy(orders, (order) => order.total),
  };
}
```

**The test that checks it group-totals.test.ts**

`group-totals.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { customerReport } from "./group-totals.js";

const orders = [
  { customer: "ada", total: 30 },
  { customer: "bo", total: 5 },
  { customer: "ada", total: 12 },
  { customer: "cy", total: 50 },
  { customer: "bo", total: 7 },
];

describe("customerReport", () => {
  it("totals each customer, biggest first", () => {
    expect(customerReport(orders)).toEqual({
      rows: [
        { customer: "cy", orders: 1, total: 50 },
        { customer: "ada", orders: 2, total: 42 },
        { customer: "bo", orders: 2, total: 12 },
      ],
      biggestOrder: { customer: "cy", total: 50 },
      grandTotal: 104,
    });
  });

  it("handles no orders", () => {
    expect(customerReport([])).toEqual({ rows: [], biggestOrder: undefined, grandTotal: 0 });
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/group-totals.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/group-totals.test.ts)
