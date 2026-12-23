# Stability promise

What you can rely on when you depend on a BetterJS package, and how a change
that breaks your code reaches you.

## Versions

- **Each package has its own version.** A release bumps only the packages that
  changed, plus a patch for packages that depend on them. `result` can be at
  0.2.0 while `http` is at 0.3.1.
- **Every package follows [semver](https://semver.org/).** While a package is
  at 0.x, the rules are:

| Release               | What it may contain                                      |
| --------------------- | -------------------------------------------------------- |
| patch (0.3.0 → 0.3.1) | Fixes only. Never a breaking change.                     |
| minor (0.3.1 → 0.4.0) | New features, and breaking changes when they are needed. |

npm's default range already matches this: for a 0.x package, `^0.3.1` takes
0.3.2 but not 0.4.0. A minor release, which may break, only reaches you when
you change the range yourself.

## What counts as breaking

A change is breaking if code that worked and compiled before can stop
working or stop compiling. That includes:

- Removing or renaming an export, an option or a field.
- Changing what a function returns, or when it fails instead of succeeding.
- **Type changes that stop valid code compiling**, even with no runtime change.
  Example: result 0.2.0 made `err("a")` keep its literal type, which stops
  `let r = err("a"); r = err("b");` compiling.
- Changing a documented default (a timeout, a size limit, a retry count).
- Changing an error's `kind`, a status code, or the shape of an error body.
- Dropping a Node version, or a runtime the package says it supports.

These are **not** breaking, and can come in any release:

- The wording of human-readable messages (`expected string, got 7`).
  Match on `kind`, `path` and status codes, not on message text.
- Exports marked `@internal`, and anything not exported from a package's
  entry point.
- Faster code, smaller bundles, and bug fixes that make a function do what its
  documentation already said.

## How a breaking change reaches you

- **It is a minor release (0.x) or a major release (1.0 and later), never a patch.**
- **The changelog says so plainly.** It names what stops working and the
  change to make, like the result 0.2.0 entry does.
- **Deprecate before removing**, when the old and new can live side by side:
  the old API stays for at least one minor release, marked `@deprecated` with
  a pointer to the new one.
- **The whole repository is checked before release.** Every package, example
  and recipe must still build and typecheck, so a breaking change shows up in
  the pull request that makes it.

## 1.0

A package reaches 1.0 when its API has been used in real code and has gone
through a few releases without breaking changes. There is no date. From 1.0,
breaking changes only come in major releases.

## Runtimes

Every package is ESM only and supports Node 20 or newer. Packages built only
on web standards (`result`, `validation`, `http`, `handler` and others) also run
in browsers, Deno, Bun and Workers; their READMEs say so.
