---
applyTo: "test/**/*.js"
---
- One `test()` per case, generated from a table of `{ name, ...inputs, want }` objects.
- Test names read as the rule being checked, for example "eligible on exactly the next eligible date".
- Cover the boundary (the exact day), the day before, a year rollover and a leap day for any date logic.
- Every error path asserts the message with a regex, not just that it throws.
