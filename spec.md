# HME Resupply Demo API and GitHub Copilot Lab Specification

1. `GET /patients/{id}/eligibility?today=YYYY-MM-DD` returns HTTP 200 with synthetic CPAP supply eligibility rows for known `DEMO-nnnn` patient IDs, HTTP 404 for unknown patients, and HTTP 400 for malformed `today` dates.
2. `.devcontainer/devcontainer.json` provisions Node.js 22 with `GitHub.copilot` and `GitHub.copilot-chat` extensions and runs `npm test` on creation.
3. `.github/workflows/ci.yml` and `.github/workflows/copilot-setup-steps.yml` execute `npm test` on Node.js 22 for pull requests, `main` pushes, and GitHub Copilot coding agent sessions.
4. `scripts/seed-lab-issues.mjs` exports four deterministic, ordered lab exercises (`LAB_ISSUES`, numbers 1 through 4) and supports `--dry-run` JSON output without network calls as well as seeding issues via `gh issue create` when `--repo <owner/repo>` is supplied.
5. `LAB-SETUP.md` documents organization-owner prerequisites for GitHub Codespaces (including Enterprise Managed Users organization-owned Codespaces billing and organization-scoped template creation) and GitHub Copilot policies alongside attendee repository-template and shared-repository branch steps, and no file in the repository contains customer names or Protected Health Information (PHI).
6. `WORKSHOP.md` provides a self-paced, step-by-step hands-on lesson plan (linked from `README.md` and `LAB-SETUP.md`) with copy-paste prompts, expected verification checkpoints, and reset instructions across environment setup, repository instructions and the `/explain-eligibility` skill, `@test-writer` red-phase test generation, VS Code Agent Mode green-phase implementation (`onlyDue=true`), and GitHub Copilot cloud coding agent plus code review.

