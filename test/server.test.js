import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { handle } from "../src/server.js";

let server;
let base;

before(async () => {
  server = createServer(handle);
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

const cases = [
  { name: "known patient returns items", path: "/patients/DEMO-0001/eligibility?today=2026-12-07", status: 200 },
  { name: "unknown patient is 404", path: "/patients/DEMO-9999/eligibility?today=2026-12-07", status: 404 },
  { name: "bad date is 400", path: "/patients/DEMO-0001/eligibility?today=12-07-2026", status: 400 },
  { name: "unknown route is 404", path: "/nope", status: 404 },
];

for (const c of cases) {
  test(`GET ${c.name}`, async () => {
    const res = await fetch(base + c.path);
    assert.equal(res.status, c.status);
  });
}

test("DEMO-0001 on 2026-12-07: all three items are due", async () => {
  const body = await (await fetch(`${base}/patients/DEMO-0001/eligibility?today=2026-12-07`)).json();
  const eligible = Object.fromEntries(body.items.map((i) => [i.code, i.eligible]));
  assert.deepEqual(eligible, { "CPAP-CUSHION-FULL": true, "CPAP-FILTER-DISP": true, "CPAP-TUBING": true });
});
