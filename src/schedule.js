// Replacement intervals for the demo. Synthetic values for illustration, not payer rules.
export const SCHEDULE = {
  "CPAP-MASK-FULL": { description: "Full face mask", everyDays: 90, perFill: 1 },
  "CPAP-CUSHION-FULL": { description: "Full face mask cushion", everyDays: 30, perFill: 1 },
  "CPAP-MASK-NASAL": { description: "Nasal mask", everyDays: 90, perFill: 1 },
  "CPAP-PILLOWS": { description: "Nasal pillows", everyDays: 15, perFill: 2 },
  "CPAP-FILTER-DISP": { description: "Disposable filter", everyDays: 15, perFill: 2 },
  "CPAP-FILTER-REUSE": { description: "Reusable filter", everyDays: 180, perFill: 1 },
  "CPAP-TUBING": { description: "Standard tubing", everyDays: 90, perFill: 1 },
  "CPAP-HEADGEAR": { description: "Headgear", everyDays: 180, perFill: 1 },
  "CPAP-CHAMBER": { description: "Humidifier water chamber", everyDays: 180, perFill: 1 },
};

export function lookup(code) {
  return SCHEDULE[code] ?? null;
}
