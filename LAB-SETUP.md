# GitHub Copilot Hands-On Lab Setup Guide

This synthetic Node.js 22 repository (`DEMO-nnnn` records only, zero external runtime dependencies) is preconfigured with `.devcontainer/devcontainer.json`, GitHub Copilot repository instructions, custom agents, skills, and GitHub Actions workflows so attendees can run a 60-minute hands-on session inside your own GitHub organization.

## 1. Organization Owner Checklist (5-10 minutes ahead of the session)

1. **Import as an organization template repository:**
   - Open `https://github.com/organizations/<YOUR-ORG>/repositories/import`
   - Enter `https://github.com/Salamandastron1/hme-resupply-copilot-lab.git`, set visibility to **Private** (or **Internal**), and name it `hme-resupply-copilot-lab`.
   - In repository **Settings -> General**, check **Template repository** so each attendee can create an isolated copy in one click (or grant attendees Write access to work on branches).
2. **Enable organization-owned GitHub Codespaces:**
   - Go to **Organization Settings -> Codespaces -> General**.
   - Under **Codespaces access**, allow GitHub Codespaces for all members (or selected lab members).
   - Under **Codespaces ownership**, select **Organization-owned** so the organization pays for compute and storage. Note: for Enterprise Managed Users (EMU), members cannot use personal billing for Codespaces and cannot run Codespaces or GitHub Copilot coding agent on personal user-owned repositories - repositories and Codespaces must be owned by the organization.
   - References:
     - https://docs.github.com/en/codespaces/managing-codespaces-for-your-organization/enabling-or-disabling-github-codespaces-for-your-organization
     - https://docs.github.com/en/enterprise-cloud@latest/codespaces/managing-codespaces-for-your-organization/choosing-who-owns-and-pays-for-codespaces-in-your-organization
3. **Confirm Codespaces and AI budgets:**
   - Go to **Enterprise or Organization Settings -> Billing & Licensing -> Budgets and alerts** and confirm the GitHub Codespaces budget (2-core Linux devcontainer uses minimal compute/storage) and GitHub Copilot paid usage budget are not capped at `$0`.
   - Reference: https://docs.github.com/en/billing/concepts/product-billing/github-codespaces
4. **Verify GitHub Copilot policies:**
   - Confirm each participant holds an active GitHub Copilot seat and that **GitHub Copilot coding agent** (cloud agent), **Copilot code review**, and **MCP servers in Copilot** are enabled for the organization.
5. **Optional - seed starter Issues #1-#4:**
   - Run `node scripts/seed-lab-issues.mjs --repo <YOUR-ORG>/<REPO>` with GitHub CLI (`gh`) authenticated to create the four lab exercises automatically.

## 2. Attendee Steps (at session start)

Full step-by-step instructions, copy-paste prompts, checkpoints, and stretch exercises are in [WORKSHOP.md](./WORKSHOP.md).

1. **Template mode (isolated repository per attendee):** Open the organization's `hme-resupply-copilot-lab` repository and click **Use this template -> Create a new repository** with **Owner** set to the **organization** (never a personal EMU user account), Private/Internal. **Shared-repo mode:** Open `hme-resupply-copilot-lab` directly and create a personal branch (`git switch -c lab/<your-handle>`) once inside the terminal; ensure lab members have **Write** access if pushing branches for Pull Request reviews.
2. Click **Code -> Codespaces -> Create codespace on main**. The Node 22 devcontainer installs the GitHub Copilot extensions and runs `npm test` (all baseline tests pass).
3. Open [WORKSHOP.md](./WORKSHOP.md) in VS Code Preview (`Ctrl+Shift+V`) and work through Labs 0-4 (plus Stretch Lab 5) live or at your own pace:
   - **Lab 1 (Instructions & Skill):** Inspect `.github/copilot-instructions.md` and run `/explain-eligibility DEMO-0002 on 2026-12-16`.
   - **Lab 2 (`test-writer` Red Phase):** Use `test-writer` (`test-writer.agent.md`) to generate failing table-driven tests for `onlyDue=true` without editing `src/`.
   - **Lab 3 (Agent Mode Green Phase):** Implement `onlyDue=true` in VS Code Agent Mode until `npm test` passes with `0` failures.
   - **Lab 4 (Cloud Coding Agent & Code Review):** Open a Pull Request and request **Copilot** review, and delegate Issue #1 (`O2-CANNULA` / `O2-TUBING`) or Issue #3 (`GET /items`) to the GitHub Copilot cloud coding agent.

