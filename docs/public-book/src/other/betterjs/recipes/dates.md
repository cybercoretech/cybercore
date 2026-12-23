# Work out a monthly renewal date

A subscription renews on the same day each month. Adding one month at a time drifts (Jan 31 becomes Feb 28, then Mar 28), so this counts whole months from the start date instead. `parseIso` returns a `Result`, so a date it can't read is a value to handle, not an `Invalid Date` that turns up three functions later.

**Uses:**

- [addMonths](https://betterjs.pages.dev/docs/api/datetime/#addMonths)
- [daysBetween](https://betterjs.pages.dev/docs/api/datetime/#daysBetween)
- [formatDate](https://betterjs.pages.dev/docs/api/datetime/#formatDate)
- [isWeekend](https://betterjs.pages.dev/docs/api/datetime/#isWeekend)
- [parseIso](https://betterjs.pages.dev/docs/api/datetime/#parseIso)
- [startOfDay](https://betterjs.pages.dev/docs/api/datetime/#startOfDay)
- [map](https://betterjs.pages.dev/docs/api/result/#map)
- [Result](https://betterjs.pages.dev/docs/api/result/#Result)

`dates.ts`

```ts
import {
  addMonths,
  daysBetween,
  formatDate,
  isWeekend,
  parseIso,
  startOfDay,
} from "@betterjs-dev/datetime";
import { map, type Result } from "@betterjs-dev/result";

export function renewalNotice(startedAt: string, today = new Date()): Result<string, Error> {
  return map(parseIso(startedAt), (start) => {
    let months = 1;
    let renewal = addMonths(start, months);
    while (renewal <= today) renewal = addMonths(start, ++months);

    const days = daysBetween(startOfDay(today), startOfDay(renewal));
    const weekend = isWeekend(renewal) ? " (a weekend)" : "";
    return `Renews ${formatDate(renewal, "DD/MM/YYYY")}, in ${days} days${weekend}.`;
  });
}
```

**The test that checks it dates.test.ts**

`dates.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { renewalNotice } from "./dates.js";

// Local times at noon, so the result is the same in every time zone.
const today = new Date(2026, 0, 20, 12);

describe("renewalNotice", () => {
  it("describes the next renewal", () => {
    expect(renewalNotice("2025-11-05T12:00:00", today)).toEqual({
      ok: true,
      value: "Renews 05/02/2026, in 16 days.",
    });
  });

  it("notices a renewal that falls on a weekend", () => {
    expect(renewalNotice("2025-12-07T12:00:00", today)).toEqual({
      ok: true,
      value: "Renews 07/02/2026, in 18 days (a weekend).",
    });
  });

  it("rejects a date it cannot read", () => {
    const result = renewalNotice("next tuesday", today);
    expect(result.ok).toBe(false);
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/dates.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/dates.test.ts)
