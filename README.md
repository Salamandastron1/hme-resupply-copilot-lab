# HME resupply demo API

A small, synthetic API that answers one question: which CPAP supplies is a patient due for today?
Used for GitHub Copilot demos. All patient IDs (`DEMO-nnnn`) and replacement intervals are made up.

## Run

```
npm test
npm start
curl "http://localhost:3000/patients/DEMO-0001/eligibility?today=2026-12-07"
```

No runtime dependencies. Node 22 or later.

## Layout

| Path | What it holds |
|---|---|
| `src/schedule.js` | Item codes, replacement interval in days, quantity per fill |
| `src/eligibility.js` | Date parsing and the eligibility rules |
| `src/server.js` | `GET /patients/{id}/eligibility?today=YYYY-MM-DD` |
| `data/patients.json` | Synthetic patients and their last fill dates |
| `.github/copilot-instructions.md` | Rules GitHub Copilot follows in this repo |
| `.github/agents/` | Custom agents |
| `.github/skills/` | Agent skills |
| `.mcp.json` | MCP servers (GitHub MCP server) |
