import { test } from "node:test";
import assert from "node:assert/strict";
import { nextEligibleDate, evaluateOrders, parseDate } from "../src/eligibility.js";

const nextDateCases = [
  { name: "cushion every 30 days", code: "CPAP-CUSHION-FULL", last: "2026-11-01", want: "2026-12-01" },
  { name: "tubing every 90 days crosses a year", code: "CPAP-TUBING", last: "2026-11-15", want: "2027-02-13" },
  { name: "leap day is counted", code: "CPAP-CUSHION-FULL", last: "2028-02-01", want: "2028-03-02" },
];

for (const c of nextDateCases) {
  test(`nextEligibleDate: ${c.name}`, () => {
    assert.equal(nextEligibleDate(c.code, c.last), c.want);
  });
}

test("evaluateOrders ships perFill only when eligible", () => {
  const rows = evaluateOrders(
    [
      { code: "CPAP-FILTER-DISP", lastFilled: "2026-11-20" },
      { code: "CPAP-FILTER-DISP", lastFilled: "2026-11-30" },
    ],
    "2026-12-07",
  );
  assert.deepEqual(
    rows.map((r) => [r.eligible, r.quantity]),
    [
      [true, 2],
      [false, 0],
    ],
  );
});

test("eligible on exactly the next eligible date", () => {
  const [row] = evaluateOrders([{ code: "CPAP-CUSHION-FULL", lastFilled: "2026-11-07" }], "2026-12-07");
  assert.equal(row.eligible, true);
});

const badInput = [
  { name: "unknown item code", fn: () => nextEligibleDate("NOPE", "2026-01-01"), msg: /Unknown item code/ },
  { name: "not ISO format", fn: () => parseDate("12/07/2026"), msg: /Expected YYYY-MM-DD/ },
  { name: "impossible date", fn: () => parseDate("2026-02-30"), msg: /Not a calendar date/ },
];

for (const c of badInput) {
  test(`rejects ${c.name}`, () => {
    assert.throws(c.fn, c.msg);
  });
}
