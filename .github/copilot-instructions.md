# Rules for GitHub Copilot in this repository

This is a synthetic demo of a home medical equipment resupply API. Treat it as if it held real patient data.

- Data: never add real names, addresses, dates of birth, member IDs or phone numbers. Patient IDs are `DEMO-nnnn`.
- Tests first: add or change a test in `test/` that fails, then change the code. Use `node:test` and `node:assert/strict`.
  Write table-driven tests (an array of cases and a loop), like the existing files.
- Dates are calendar dates (`YYYY-MM-DD`) in UTC. Use `parseDate` and `formatDate` from `src/eligibility.js`; never
  call `new Date(string)` on user input directly.
- Errors: invalid input returns HTTP 400 with `{ "error": "<message>" }`; unknown resources return 404.
- No new runtime dependencies. Node 22 built-ins only.
- Keep the README table in sync when you add a file or endpoint.
- Run `npm test` before you finish and paste the summary line in the pull request description.
