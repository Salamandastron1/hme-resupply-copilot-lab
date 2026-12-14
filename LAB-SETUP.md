# GitHub Copilot Hands-On Lab Setup Guide

This synthetic Node.js 22 repository (`DEMO-nnnn` records only, zero external runtime dependencies) is preconfigured with `.devcontainer/devcontainer.json`, GitHub Copilot repository instructions, custom agents, skills, and GitHub Actions workflows so attendees can run a 60-minute hands-on session inside your own GitHub organization.

## 1. Organization Owner Checklist (5-10 minutes ahead of the session)

1. **Import as an organization template repository:**
   - Open `https://github.com/organizations/<YOUR-ORG>/repositories/import`
   - Enter `https://github.com/Salamandastron1/hme-resupply-copilot-lab.git`, set visibility to **Private** (or **Internal**), and name it `hme-resupply-copilot-lab`.
   - In repository **Settings -> General**, check **Template repository** so each attendee can create an isolated copy in one click (or grant attendees Write access to work on branches).
2. **Enable GitHub Codespaces for the organization:**
   - Go to **Organization Settings -> Codespaces -> General**.
   - Under **Codespaces access**, allow GitHub Codespaces for all members (or selected lab members). Note: for Enterprise Managed Users (EMU), Codespaces runs on organization-owned repositories rather than personal user-owned repositories.
   - Reference: https://docs.github.com/en/codespaces/managing-codespaces-for-your-organization/enabling-or-disabling-github-codespaces-for-your-organization
3. **Confirm Codespaces and AI budgets:**
   - Go to **Enterprise or Organization Settings -> Billing & Licensing -> Budgets and alerts** and confirm the GitHub Codespaces budget (2-core Linux devcontainer uses minimal compute/storage) and GitHub Copilot paid usage budget are not capped at `$0`.
   - Reference: https://docs.github.com/en/billing/concepts/product-billing/github-codespaces
4. **Verify GitHub Copilot policies:**
   - Confirm each participant holds an active GitHub Copilot seat and that **GitHub Copilot coding agent** (cloud agent), **Copilot code review**, and **MCP servers in Copilot** are enabled for the organization.
5. **Optional - seed starter Issues #1-#4:**
   - Run `node scripts/seed-lab-issues.mjs --repo <YOUR-ORG>/<REPO>` with GitHub CLI (`gh`) authenticated to create the four lab exercises automatically.

## 2. Attendee Steps (at session start)

1. Open the organization's `hme-resupply-copilot-lab` template repository and click **Use this template -> Create a new repository** under the organization (for example `hme-resupply-lab-<your-handle>`), Private/Internal.
2. Click **Code -> Codespaces -> Create codespace on main**. The Node 22 devcontainer installs the GitHub Copilot extensions and runs `npm test` (16 passing tests).
3. Optionally seed the four lab issues in the Codespace terminal:
   ```bash
   node scripts/seed-lab-issues.mjs --repo <YOUR-ORG>/<YOUR-REPO>
   ```
4. Follow along with the four exercises:
   - **Exercise 1 (Cloud Agent):** Assign Issue #1 (`O2-CANNULA` and `O2-TUBING`) to GitHub Copilot and inspect the pull request session log.
   - **Exercise 2 (Agent Mode, Tests First):** Solve Issue #4 (`onlyDue=true`) in VS Code Agent Mode by writing failing table-driven tests first, then implementing until `npm test` passes.
   - **Exercise 3 (Custom Agent & Skill):** Invoke the `@test-writer` agent (`test-writer.agent.md`) and `/explain-eligibility` skill (`SKILL.md`) on `DEMO-0001`.
   - **Exercise 4 (Agentic Code Review):** Open a pull request and request GitHub Copilot code review alongside required CI checks.
