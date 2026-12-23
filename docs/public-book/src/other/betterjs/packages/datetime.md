# @betterjs-dev/datetime

Date and time utilities for TypeScript and JavaScript. Pure functions over the
native `Date`: nothing mutates its input.

## Install

```sh
pnpm add @betterjs-dev/datetime
```

## API

| Function                                     | Does                                                    |
| -------------------------------------------- | ------------------------------------------------------- |
| `isValid(date)`                              | Whether a `Date` is a real moment                       |
| `parseIso(input)`                            | Parses an ISO string into `Result<Date, Error>`         |
| `formatDate(date, pattern?)`                 | Token formatting: `YYYY MM DD HH mm ss`                 |
| `addDays(date, n)`                           | Shift by days                                           |
| `addMonths(date, n)`                         | Shift by months, clamped to the target month's last day |
| `startOfDay(date)` / `startOfMonth(date)`    | Truncate to a boundary                                  |
| `isSameDay(a, b)`                            | Same local calendar day                                 |
| `daysBetween(a, b)`                          | Whole calendar days between two dates                   |
| `isWeekend(date)`                            | Saturday or Sunday                                      |
| `toUnixSeconds(date)` / `fromUnixSeconds(s)` | Unix epoch conversion                                   |
| `formatDuration(ms)`                         | `"1d 2h 3m 4s"` style short spans                       |

## Usage

```ts
import {
  addMonths,
  daysBetween,
  formatDate,
  formatDuration,
  parseIso,
} from "@betterjs-dev/datetime";

const parsed = parseIso("2026-12-11");
if (parsed.ok) {
  const inAMonth = addMonths(parsed.value, 1);
  console.log(formatDate(inAMonth, "DD/MM/YYYY"));
  console.log(daysBetween(parsed.value, inAMonth));
}

console.log(formatDuration(Date.now() - startedAt)); // "2m 14s"
```

## Design notes

- All calendar functions use **local time**; `parseIso` follows the `Date`
  constructor's ISO rules (a date-only string is UTC midnight).
- `parseIso` returns a `Result` (from `@betterjs-dev/result`) rather than throwing,
  so callers decide what an invalid date means.
- `addMonths` clamps: Jan 31 + 1 month is Feb 28 (or 29 in a leap year).
- `formatDuration` throws `RangeError` for negative or non-finite spans.

---

Every export, with its types and examples: [API reference for datetime](https://betterjs.pages.dev/docs/api/datetime/).
