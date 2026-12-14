import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { evaluateOrders } from "./eligibility.js";

const patients = JSON.parse(readFileSync(new URL("../data/patients.json", import.meta.url), "utf8"));

function send(res, status, body) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

export function handle(req, res) {
  const url = new URL(req.url, "http://localhost");
  const match = url.pathname.match(/^\/patients\/([A-Z0-9-]+)\/eligibility$/);
  if (req.method !== "GET" || !match) {
    return send(res, 404, { error: "not_found" });
  }
  const patient = patients.find((p) => p.id === match[1]);
  if (!patient) {
    return send(res, 404, { error: "patient_not_found" });
  }
  const today = url.searchParams.get("today") ?? new Date().toISOString().slice(0, 10);
  try {
    return send(res, 200, { patient: patient.id, today, items: evaluateOrders(patient.orders, today) });
  } catch (err) {
    return send(res, 400, { error: err.message });
  }
}

export function start(port = Number(process.env.PORT ?? 3000)) {
  return createServer(handle).listen(port, () => console.log(`Resupply API on http://localhost:${port}`));
}
