# GitHub Copilot Hands-On Workshop (Self-Paced & Follow-Along Guide)

Duration: 60 minutes (works live with an instructor or completely self-paced).
Domain: Synthetic Home Medical Equipment (HME) Continuous Positive Airway Pressure (CPAP) resupply eligibility Application Programming Interface (API) using Node.js 22 built-ins (`DEMO-nnnn` records only, zero external runtime dependencies, zero patient data).

---

## Quick Schedule

| Module | Time | Surface | What You Practice |
|---|---|---|---|
| Lab 0: Launch & Baseline | 5 min | GitHub Codespaces or Local Visual Studio Code (VS Code) | Spin up the devcontainer, isolate your branch or template copy, and run `16` baseline tests |
| Lab 1: Repo Instructions & Skills | 10 min | VS Code Chat (`/explain-eligibility`) | See how `.github/copilot-instructions.md` and `.github/skills/` turn domain logic into repeatable slash skills |
| Lab 2: Guardrail Custom Agent (Red Phase) | 15 min | VS Code Chat (`test-writer` agent) | Use `.github/agents/test-writer.agent.md` to generate failing table-driven tests before touching `src/` |
| Lab 3: Agent Mode Implementation (Green Phase) | 15 min | VS Code Agent Mode + Model Picker | Implement `onlyDue=true` (`GET /patients/{id}/eligibility`), pass all tests, and verify HTTP responses |
| Lab 4: Cloud Coding Agent & Code Review | 10 min | GitHub.com Issues & Pull Requests | Open a Pull Request (PR) for GitHub Copilot code review and assign an Issue to the GitHub Copilot cloud coding agent |
| Stretch Lab 5: Next-Eligible Date Rollover | Optional | VS Code Agent Mode or GitHub Copilot Command-Line Interface (CLI) | Add `nextEligible` across leap-day and year-end boundaries |

---

## Lab 0: Launch Your Environment & Verify the Baseline (5 min)

Choose **Path A** if your organization repository shows the **Use this template** button (gives you your own Issues and Pull Requests), **Path B** if everyone is sharing one lab repository, or **Path C** if running locally in VS Code.

### Path A: Isolated Repository Copy (Template Mode)
1. On the organization's `hme-resupply-copilot-lab` page, click **Use this template -> Create a new repository**.
2. Set **Owner** to your **organization** (not your personal `_` Enterprise Managed Users [EMU] user account, because EMU personal repositories do not run GitHub-hosted Actions runners or organization-billed Codespaces), name it `hme-resupply-lab-<your-username>`, set visibility to **Private** (or **Internal**), and click **Create repository**.
3. Click **Code -> Codespaces -> Create codespace on main**.

### Path B: Shared Lab Repository (Branch Mode)
1. On the organization's `hme-resupply-copilot-lab` page, click **Code -> Codespaces -> Create codespace on main**.
2. Once the browser VS Code terminal opens, create your own branch so your commits stay separate from other attendees:
   ```bash
   git switch -c lab/<your-username>
   ```

### Path C: Local VS Code Fallback (No Codespaces Needed)
1. Ensure Node.js 22+ (`node -v`) and the **GitHub Copilot** + **GitHub Copilot Chat** extensions are installed in VS Code.
2. Clone the repository, open the folder in VS Code, and create a working branch:
   ```bash
   git clone <YOUR-LAB-REPO-URL>
   cd hme-resupply-copilot-lab
   git switch -c lab/<your-username>
   ```

### Checkpoint 0
Run the test suite in the integrated terminal (`Ctrl+\``):
```bash
npm test
```
Expected result: all baseline tests pass (`fail 0`) in under 1 second. Optionally test the live HTTP server in a second terminal or background run:
```bash
node -e "import('./src/eligibility.js').then(m => console.log(m.evaluateOrders([{ code: 'CPAP-CUSHION-FULL', lastFilled: '2026-11-01' }], '2026-12-16')))"
```

---

## Lab 1: Repository Instructions & Agent Skills (10 min)

GitHub Copilot reads repository-checked-in Markdown files automatically so every developer and cloud agent follows the same engineering rules without re-typing context.

### Steps
1. Open and skim these three files in the Explorer:
   - `.github/copilot-instructions.md` - repository-wide rules (synthetic `DEMO-nnnn` data only, tests first, Coordinated Universal Time [UTC] calendar dates via `parseDate`/`formatDate`, HTTP `400` JSON errors, zero runtime dependencies).
   - `.github/instructions/tests.instructions.md` - path-scoped rules (`applyTo: "test/**/*.js"`) requiring table-driven `node:test` cases, boundary/leap-year checks, and regex error assertions.
   - `.github/skills/explain-eligibility/SKILL.md` - an on-demand domain skill that evaluates a synthetic patient's orders and formats a customer-service summary without editing files.
2. Open **GitHub Copilot Chat** (`Ctrl+Alt+I` or the Chat icon in the top bar).
3. Run the skill directly via slash command by pasting:
   ```text
   /explain-eligibility DEMO-0002 on 2026-12-16
   ```
4. Open a **New Chat** (`+`) and ask the same question in plain English (without naming the skill) to see GitHub Copilot discover the skill from its description:
   ```text
   A patient, DEMO-0002, is on the phone on 2026-12-16 asking which CPAP supplies they can get today and when the rest become eligible. What do I tell them?
   ```

### Checkpoint 1
- Chat returns a concise table for `DEMO-0002` showing each item code, whether it is due on `2026-12-16`, and the exact next eligible date (`YYYY-MM-DD`).
- Run `git status` in the terminal and confirm **zero files were modified**.

---

## Lab 2: Custom Guardrail Agent - Write Failing Tests First (15 min)

Custom agents in `.github/agents/*.agent.md` enforce role boundaries. Here `test-writer` is instructed to write table-driven tests first, run `npm test` to prove they fail for the right reason, and **never edit `src/`**.

### Feature Requirement (Exercise: `onlyDue=true` Filter)
We want an optional `onlyDue` query parameter on `GET /patients/{id}/eligibility`:
- `onlyDue=true` returns only items where `eligible` is `true` on `today`.
- `onlyDue=false` or omitting `onlyDue` returns all items (existing behavior).
- Any other value (such as `onlyDue=yes`, `onlyDue=1`, or `onlyDue=invalid`) returns HTTP `400` with `{ "error": "<message mentioning onlyDue>" }`.

### Steps
1. Open `.github/agents/test-writer.agent.md` to see how the guardrail is written in 12 lines of Markdown.
2. Start a **New Chat** (`+`), open the **Agent / Mode picker** at the bottom of the Chat input, and select **`test-writer`**.
3. Paste this prompt and allow `npm test` when prompted:
   ```text
   Write the table-driven tests for adding an optional onlyDue query parameter to GET /patients/{id}/eligibility:
   - onlyDue=true returns only items with eligible: true
   - onlyDue=false or omitted returns all items
   - any other value (for example "yes" or "1") returns HTTP 400 with a JSON error mentioning onlyDue
   Do not implement the feature in src/.
   ```

### Checkpoint 2
1. Run `git status` in the terminal:
   - `test/server.test.js` has edits.
   - `src/server.js` and `src/eligibility.js` have **no changes**.
2. Run `npm test`:
   - Existing tests and the `onlyDue=false` / omitted cases pass, while `onlyDue=true` (still returning un-eligible items) and invalid `onlyDue` values (currently returning `200` instead of `400`) **fail**. That red test output is your specification lock before implementation.

---

## Lab 3: VS Code Agent Mode - Implement to Green (15 min)

Now switch from the read/test-only custom agent to full **Agent Mode** so GitHub Copilot updates `src/server.js` and `README.md`, runs `npm test` in a loop, and stops only when every test is green.

### Steps
1. In the Chat input bar:
   - Switch the agent picker back to **Agent** (default GitHub Copilot agent).
   - Inspect the **Model picker** (`Auto` applies a 10% AI credit discount; you can also pick Claude Sonnet or GPT models enabled by your organization).
2. Paste this implementation prompt:
   ```text
   Implement the onlyDue query parameter on GET /patients/{id}/eligibility in src/server.js so all table-driven tests in test/server.test.js pass. Follow .github/copilot-instructions.md: validate onlyDue strictly ("true", "false", or omitted; anything else returns HTTP 400 with { "error": "..." }), keep zero new dependencies, update README.md, and run npm test to verify everything passes.
   ```
3. Review the proposed diff in `src/server.js` and `README.md`, click **Keep**, and verify in the terminal.

### Checkpoint 3
Run the full suite and a quick inline HTTP smoke check:
```bash
npm test
node -e "import('./src/server.js').then(s => { const srv = s.start(0); srv.on('listening', async () => { const p = srv.address().port; const r1 = await fetch('http://127.0.0.1:' + p + '/patients/DEMO-0002/eligibility?today=2026-12-16&onlyDue=true'); const r2 = await fetch('http://127.0.0.1:' + p + '/patients/DEMO-0002/eligibility?today=2026-12-16&onlyDue=maybe'); console.log('200 filtered:', r1.status, await r1.json()); console.log('400 invalid:', r2.status, await r2.json()); srv.close(); }); })"
```
Expected result:
- `npm test` reports **`fail 0`**.
- `r1` returns HTTP `200` with only eligible items; `r2` returns HTTP `400` with `{ error: ... }`.

---

## Lab 4: Autonomous Cloud Coding Agent & GitHub Copilot Code Review (10 min)

GitHub Copilot also runs asynchronously on GitHub.com: **Copilot code review** inspects pull requests for logic/boundary defects, and **Copilot coding agent** picks up an Issue in an isolated cloud sandbox and opens a draft PR with a full session log.

### Part A: Push Your Branch & Request GitHub Copilot Code Review
1. Stage, commit, and push your `onlyDue` change on your personal branch:
   ```bash
   git switch -c lab/<your-username>-only-due 2>/dev/null || true
   git add README.md src/server.js test/server.test.js
   git commit -m "Add onlyDue filter to patient eligibility endpoint"
   git push -u origin HEAD
   ```
2. On GitHub.com, click **Compare & pull request** (keep it as a **Draft** PR if sharing one repository so `main` stays clean for others).
3. In the right sidebar under **Reviewers**, select **Copilot** to trigger an automated code review on your diff.
   - *Optional bug-hunt experiment:* On a throwaway branch, change `<=` to `<` on `const eligible = parseDate(next).getTime() <= now.getTime();` in `src/eligibility.js` or set an early-reorder constant to `7_200_000` milliseconds (`2` hours) while claiming `5` days in the PR title, push, and watch **Copilot code review** flag the exact boundary/math bug on the PR Conversation tab.

### Part B: Delegate a New Feature to GitHub Copilot Cloud Coding Agent
*(Best in Path A template repositories, or have one volunteer trigger an Issue on a shared repository while everyone inspects the live session log.)*
1. Seed the four starter Issues into your repository (or create one manually from `scripts/seed-lab-issues.mjs`):
   ```bash
   node scripts/seed-lab-issues.mjs --dry-run
   # In your own Path A template repo:
   node scripts/seed-lab-issues.mjs --repo <YOUR-ORG>/<YOUR-REPO>
   ```
2. On GitHub.com, open **Issue #1 (`Add oxygen therapy supplies to the resupply schedule` - `O2-CANNULA` every 15 days qty 2, `O2-TUBING` every 90 days qty 1, plus `DEMO-0003`)** or **Issue #3 (`Add GET /items to list the resupply schedule`)**.
3. Under **Assignees**, assign **Copilot**.
4. Watch GitHub Copilot open a `WIP` draft Pull Request within seconds -> click **View session** on the PR timeline to inspect every file it read, its plan, and its `npm test` execution output.

### Checkpoint 4
- Your Pull Request shows automated feedback from **Copilot** under Conversation / Files changed.
- On the Cloud Agent PR, **View session** displays the complete command and test audit trail, and `.github/workflows/ci.yml` runs `npm test` automatically.

---

## Stretch Lab 5 (Self-Paced Bonus): Add `nextEligible` Across Year & Leap-Day Boundaries

Finished early? Pick either **VS Code Agent Mode** or **GitHub Copilot CLI** (`copilot` in terminal if installed) to complete Issue #2 end-to-end:

### Requirement
Customer service representatives get asked *"When can I get my next cushion?"* Today `evaluateOrders` only returns `eligible: true | false`.
- Add `nextEligible` (`YYYY-MM-DD`) to every row returned by `evaluateOrders` (`src/eligibility.js`) and `GET /patients/{id}/eligibility`.
- Write table-driven tests first covering:
  1. Item due today (`nextEligible === today`, `eligible === true`)
  2. Item due tomorrow (`eligible === false`)
  3. Item crossing a year boundary (`2026-11-15` + `90` days -> `2027-02-13`)
  4. Item crossing a leap day (`2024-02-20` + `15` days -> `2024-03-06`)

### Prompt (Test-First with `test-writer`, then `Agent`)
```text
First list the boundary cases for adding nextEligible (YYYY-MM-DD) to every item returned by evaluateOrders in src/eligibility.js, add table-driven tests in test/eligibility.test.js covering due today, due tomorrow, year rollover, and 2024 leap-day rollover, verify they fail with npm test, then update src/eligibility.js and re-run npm test until all cases pass.
```

---

## Stuck or Want a Clean Slate? (Instant Reset)

At any point, reset uncommitted edits in your Codespace or local clone back to a clean state without losing your Codespace:
```bash
git restore .
git clean -fd
npm test
```

---

## Official References
- GitHub Copilot repository instructions: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions
- GitHub Copilot custom agents configuration: https://docs.github.com/en/copilot/reference/custom-agents-configuration
- GitHub Copilot cloud coding agent: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github
- GitHub Copilot code review: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-code-review
- Model Context Protocol (MCP) configuration in VS Code: https://code.visualstudio.com/docs/agents/reference/mcp-configuration
- Enterprise Managed Users (EMU) & organization-owned GitHub Codespaces: https://docs.github.com/en/enterprise-cloud@latest/codespaces/managing-codespaces-for-your-organization/choosing-who-owns-and-pays-for-codespaces-in-your-organization
