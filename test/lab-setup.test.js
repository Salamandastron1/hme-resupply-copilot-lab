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

const workshopCases = [
  {
    name: "WORKSHOP.md exists and is linked from README.md and LAB-SETUP.md",
    check: () => {
      const workshopPath = path.join(ROOT, "WORKSHOP.md");
      assert.ok(fs.existsSync(workshopPath), "Missing WORKSHOP.md");
      const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
      const labSetup = fs.readFileSync(path.join(ROOT, "LAB-SETUP.md"), "utf8");
      assert.match(readme, /WORKSHOP\.md/);
      assert.match(labSetup, /WORKSHOP\.md/);
    },
  },
  {
    name: "LAB-SETUP.md covers Enterprise Managed Users organization-owned Codespaces billing",
    check: () => {
      const labSetup = fs.readFileSync(path.join(ROOT, "LAB-SETUP.md"), "utf8");
      assert.match(labSetup, /organization-owned/i);
    },
  },
  {
    name: "WORKSHOP.md covers both template-repo and shared-repo or local VS Code self-paced paths",
    check: () => {
      const text = fs.readFileSync(path.join(ROOT, "WORKSHOP.md"), "utf8");
      assert.match(text, /Use this template/i);
      assert.match(text, /git switch -c/i);
      assert.match(text, /npm test/);
    },
  },
  {
    name: "WORKSHOP.md includes copy-paste prompts and checkpoints for skill, test-writer, Agent Mode, and cloud agent",
    check: () => {
      const text = fs.readFileSync(path.join(ROOT, "WORKSHOP.md"), "utf8");
      assert.match(text, /\/explain-eligibility/);
      assert.match(text, /test-writer/);
      assert.match(text, /onlyDue=true/);
      assert.match(text, /O2-CANNULA/);
      assert.match(text, /Checkpoint/i);
      assert.match(text, /git restore/);
    },
  },
  {
    name: "no markdown file contains customer identifiers, em dashes, or curly quotes",
    check: () => {
      for (const rel of ["README.md", "LAB-SETUP.md", "WORKSHOP.md", "spec.md"]) {
        const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
        assert.doesNotMatch(text, /adapthealth|ahcodev|zucchiatti/i);
        assert.doesNotMatch(text, /[\u2013\u2014\u2018\u2019\u201c\u201d]/);
      }
    },
  },
];

for (const c of workshopCases) {
  test(c.name, c.check);
}

