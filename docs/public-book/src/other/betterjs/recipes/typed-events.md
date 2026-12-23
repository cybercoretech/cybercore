# Typed events

Listeners get the exact event type, so `e.percent` is only reachable after checking `e.type === "progress"`, and a typo in an event name is a compile error rather than a listener that never fires. `on` returns its own unsubscribe function, so there is no handler reference to keep for later.

**Uses:**

- [createEmitter](https://betterjs.pages.dev/docs/api/core/#createEmitter)
- [Listener](https://betterjs.pages.dev/docs/api/core/#Listener)

`typed-events.ts`

```ts
import { createEmitter, type Listener } from "@betterjs-dev/core";

export type DownloadEvent =
  { type: "progress"; file: string; percent: number } | { type: "done"; files: number };

export function download(files: readonly string[]) {
  const events = createEmitter<DownloadEvent>();

  return {
    on: (listener: Listener<DownloadEvent>) => events.on(listener),
    once: (listener: Listener<DownloadEvent>) => events.once(listener),
    start() {
      files.forEach((file, i) => {
        const percent = Math.round(((i + 1) / files.length) * 100);
        events.emit({ type: "progress", file, percent });
      });
      events.emit({ type: "done", files: files.length });
    },
  };
}
```

**The test that checks it typed-events.test.ts**

`typed-events.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { download } from "./typed-events.js";

describe("download", () => {
  it("reports progress, then done, to typed listeners", () => {
    const seen: string[] = [];
    const events = download(["a.png", "b.png"]);
    events.on((e) => {
      if (e.type === "progress") seen.push(`${e.file} ${e.percent}%`);
      else seen.push(`done ${e.files}`);
    });
    events.start();
    expect(seen).toEqual(["a.png 50%", "b.png 100%", "done 2"]);
  });

  it("a once listener hears only the first event", () => {
    const seen: string[] = [];
    const events = download(["a.png", "b.png"]);
    events.once((e) => seen.push(e.type));
    events.start();
    expect(seen).toEqual(["progress"]);
  });

  it("unsubscribing stops the events", () => {
    const seen: string[] = [];
    const events = download(["a.png", "b.png"]);
    const stop = events.on((e) => seen.push(e.type));
    stop();
    events.start();
    expect(seen).toEqual([]);
  });
});
```

[recipe source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/typed-events.ts) [test source ↗](https://github.com/cybercoretech/BetterJS/blob/main/examples/recipes/src/typed-events.test.ts)
