# Process many items, a few at a time, and keep every failure

`Promise.all` starts everything at once and rejects on the first failure. For 1,000 uploads you usually want neither: `mapLimit` keeps at most `limit` running, and wrapping each job in `fromPromise` turns its failure into a value, so one bad item can't stop the batch. Results come back in input order. (`safeMapLimit` is the other choice when the first failure should stop everything.)

**Uses:**

- [mapLimit](https://betterjs.pages.dev/docs/api/async/#mapLimit)
- [fromPromise](https://betterjs.pages.dev/docs/api/result/#fromPromise)

`batch-limit.ts`

```ts
import { mapLimit } from "@betterjs-dev/async";
import { fromPromise } from "@betterjs-dev/result";

export interface BatchReport<U> {
  done: U[];
  failed: { id: number; reason: string }[];
}

export async function processAll<U>(
  ids: readonly number[],
  work: (id: number) => Promise<U>,
  limit = 5,
): Promise<BatchReport<U>> {
  const settled = await mapLimit(ids, limit, async (id) => ({
    id,
    result: await fromPromise(work(id)),
  }));

  const report: BatchReport<U> = { done: [], failed: [] };
  for (const { id, result } of settled) {
    if (result.ok) report.done.push(result.value);
    else {
      const reason = result.error instanceof Error ? result.error.message : String(result.error);
      report.failed.push({ id, reason });
    }
  }
  return report;
}
```

**The test that checks it batch-limit.test.ts**

`batch-limit.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { processAll } from "./batch-limit.js";

describe("processAll", () => {
  it("never runs more than the limit at once and keeps every failure", async () => {
    let running = 0;
    let peak = 0;
    const work = async (id: number) => {
      running++;
      peak = Math.max(peak, running);
      await new Promise((r) => setTimeout(r, 2));
      running--;
      if (id % 4 === 0) throw new Error(`item ${id} is broken`);
      return id * 10;
    };

    const ids = Array.from({ length: 20 }, (_, i) => i + 1);
    const report = await processAll(ids, work, 5);

    expect(peak).toBe(5);
    expect(report.done).toEqual(ids.filter((id) => id % 4 !== 0).map((id) => id * 10));
    expect(report.failed).toEqual([
      { id: 4, reason: "item 4 is broken" },
      { id: 8, reason: "item 8 is broken" },
      { id: 12, reason: "item 12 is broken" },
      { id: 16, reason: "item 16 is broken" },
      { id: 20, reason: "item 20 is broken" },
    ]);
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/batch-limit.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/batch-limit.test.ts)
