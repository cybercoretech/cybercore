# Migration guides

*Switch one step at a time.*

Each guide shows the same code before and after, and the BetterJS side is tested in CI. You can stop at any step: old and new code work side by side.

- [**From try/catch to Result**Turn functions that throw into functions that return a `Result`, one at a time. Each step shows the same code both ways, and both versions are tested to give the same answers.](try-catch.md)
- [**From zod to BetterJS validation**Most zod schemas translate line by line, and the inferred types match. BetterJS is smaller and has fewer built-in checks, so this guide also says plainly when to stay with zod, or keep your zod schemas and switch the code around them first.](zod.md)
