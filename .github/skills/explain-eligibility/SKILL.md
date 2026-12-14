---
name: explain-eligibility
description: Explain in plain language which CPAP supplies a patient is due for and when the others become due. Use when someone asks why a patient can or cannot get an item.
---
1. Read `src/schedule.js` and `src/eligibility.js`.
2. For the patient ID and date the user gives (default `DEMO-0001` on today's date), run
   `node -e "import('./src/eligibility.js').then(m=>console.log(JSON.stringify(m.evaluateOrders(ORDERS, TODAY),null,2)))"`
   with the patient's orders from `data/patients.json`, or reason from the code if you cannot run commands.
3. Answer in a short table a customer service rep could read on a call: item, due today (yes or no), date it becomes due.
4. Do not change any files.
