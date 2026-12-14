import { execFileSync } from "node:child_process";

export const LAB_ISSUES = [
  {
    number: 1,
    title: "Add oxygen therapy supplies to the resupply schedule",
    body: `Patients on home oxygen also get supplies on a schedule. Add two items:

| Code | Description | Every (days) | Per fill |
|---|---|---|---|
| O2-CANNULA | Nasal cannula | 15 | 2 |
| O2-TUBING | Oxygen supply tubing | 90 | 1 |

Done when:
- Both codes are in \`src/schedule.js\`
- A synthetic patient \`DEMO-0003\` on oxygen is in \`data/patients.json\`
- Table-driven tests cover both items, including the exact due date and the day before
- README is updated
- \`npm test\` passes`,
  },
  {
    number: 2,
    title: "Show the next eligible date for every item",
    body: `Customer service reps get asked "when can I get my next cushion?" Today the API only says eligible true or false.

Add \`nextEligible\` (YYYY-MM-DD) to every row returned by \`evaluateOrders\` and by \`GET /patients/{id}/eligibility\`.

Done when:
- Every row has \`nextEligible\`
- Tests cover: due today, due tomorrow, due across a year boundary
- \`npm test\` passes`,
  },
  {
    number: 3,
    title: "Add GET /items to list the resupply schedule",
    body: `Front-end teams want to show the resupply schedule without hard-coding it.

Add \`GET /items\` that returns every item code with its description, interval in days and quantity per fill, sorted by code.

Done when:
- \`GET /items\` returns 200 with a JSON array
- Any other method on \`/items\` returns 404 like other unknown routes
- Tests cover the response shape and sort order
- README endpoint list is updated
- \`npm test\` passes`,
  },
  {
    number: 4,
    title: "Filter eligibility to items due today (onlyDue=true)",
    body: `Add an optional \`onlyDue=true\` query parameter to \`GET /patients/{id}/eligibility\` that returns only items that are due today.

Done when:
- \`onlyDue=true\` filters to due items; omitted or \`false\` returns all items
- Any other value returns 400
- Table-driven tests cover all three cases`,
  },
];

function parseArgs(argv) {
  const out = { dryRun: false, repo: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--dry-run") {
      out.dryRun = true;
    } else if (argv[i] === "--repo") {
      out.repo = argv[i + 1] || "";
      i++;
    }
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, "/")}` || process.argv[1]?.endsWith("seed-lab-issues.mjs")) {
  const args = parseArgs(process.argv.slice(2));
  if (args.dryRun) {
    process.stdout.write(JSON.stringify({ ok: true, issues: LAB_ISSUES }, null, 2) + "\n");
    process.exit(0);
  }
  if (!args.repo || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(args.repo)) {
    process.stdout.write(
      JSON.stringify({ ok: false, error: "Pass --repo <owner/repo> or --dry-run" }) + "\n"
    );
    process.exit(1);
  }
  const created = [];
  for (const issue of LAB_ISSUES) {
    const url = execFileSync(
      "gh",
      ["issue", "create", "--repo", args.repo, "--title", issue.title, "--body", issue.body],
      { encoding: "utf8" }
    ).trim();
    created.push({ number: issue.number, title: issue.title, url });
  }
  process.stdout.write(JSON.stringify({ ok: true, created }, null, 2) + "\n");
}
