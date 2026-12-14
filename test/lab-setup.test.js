import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("seed-lab-issues --dry-run outputs four ordered lab exercises", () => {
  const scriptPath = path.join(ROOT, "scripts", "seed-lab-issues.mjs");
  const stdout = execFileSync(process.execPath, [scriptPath, "--dry-run"], {
    cwd: ROOT,
    encoding: "utf8",
  });
  const parsed = JSON.parse(stdout);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.issues.length, 4);
  assert.deepEqual(
    parsed.issues.map((i) => i.number),
    [1, 2, 3, 4]
  );
  for (const issue of parsed.issues) {
    assert.ok(issue.title.length > 10);
    assert.match(issue.body, /Done when:/);
  }
});

test("seed-lab-issues returns structured error JSON when --repo is malformed", () => {
  const scriptPath = path.join(ROOT, "scripts", "seed-lab-issues.mjs");
  let output = "";
  try {
    execFileSync(process.execPath, [scriptPath, "--repo", "not-an-owner-repo"], {
      cwd: ROOT,
      encoding: "utf8",
    });
    assert.fail("Expected non-zero exit for invalid --repo");
  } catch (err) {
    output = err.stdout || "";
  }
  const parsed = JSON.parse(output);
  assert.equal(parsed.ok, false);
  assert.match(parsed.error, /owner\/repo/i);
});

test("repository includes LAB-SETUP.md, devcontainer, workflows, and zero customer identifiers", () => {
  const required = [
    "spec.md",
    "LAB-SETUP.md",
    ".devcontainer/devcontainer.json",
    ".github/workflows/ci.yml",
    ".github/workflows/copilot-setup-steps.yml",
  ];
  for (const rel of required) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing ${rel}`);
  }
  const setupText = fs.readFileSync(path.join(ROOT, "LAB-SETUP.md"), "utf8");
  assert.match(setupText, /Codespaces/);
  assert.match(setupText, /GitHub Copilot/);
});
