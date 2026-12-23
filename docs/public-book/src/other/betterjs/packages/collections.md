# @betterjs-dev/collections

Useful collection abstractions and operations for TypeScript and JavaScript.

Plain functions over plain arrays and objects: no wrapper classes, no hidden
state, and nothing mutates its input.

## Install

```sh
pnpm add @betterjs-dev/collections
```

## API

| Function                    | Does                                  |
| --------------------------- | ------------------------------------- |
| `chunk(items, size)`        | Splits into groups of at most `size`  |
| `uniq(items)`               | Removes duplicates, keeping order     |
| `uniqBy(items, key)`        | Removes duplicates by a derived key   |
| `zip(a, b)`                 | Pairs items by index                  |
| `range(start, end?, step?)` | Numbers in a range                    |
| `compact(items)`            | Drops `null` and `undefined`          |
| `partition(items, fn)`      | Splits into `[matching, rest]`        |
| `sortBy(items, key)`        | Sorted copy by a derived key (stable) |
| `minBy / maxBy(items, key)` | Item with the smallest / largest key  |
| `sumBy(items, key)`         | Sum of a derived number               |
| `groupBy(items, key)`       | Groups into `Record<K, T[]>`          |
| `countBy(items, key)`       | Counts per key                        |
| `indexBy(items, key)`       | Indexes into `Record<K, T>`           |

## Usage

```ts
import { groupBy, partition, sortBy, uniqBy } from "@betterjs-dev/collections";

const byTeam = groupBy(people, (person) => person.team);
const [admins, everyoneElse] = partition(people, (person) => person.admin);
const ordered = sortBy(people, (person) => person.name);
const uniqueEmails = uniqBy(people, (person) => person.email);
```

## Design notes

- Every function is pure: inputs are never mutated (`sortBy` copies first).
- `chunk`, `range` and friends throw `RangeError` on impossible arguments
  instead of silently producing nonsense.
- Keyed groupers return plain objects, so they serialize and spread normally.

---

Every export, with its types and examples: [API reference for collections](https://betterjs.pages.dev/docs/api/collections/).
