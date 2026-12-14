import { lookup } from "./schedule.js";

const DAY_MS = 24 * 60 * 60 * 1000;

export function parseDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    throw new RangeError(`Expected YYYY-MM-DD, got "${iso}"`);
  }
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== iso) {
    throw new RangeError(`Not a calendar date: "${iso}"`);
  }
  return d;
}

export function formatDate(d) {
  return d.toISOString().slice(0, 10);
}

export function nextEligibleDate(code, lastFilled) {
  const item = lookup(code);
  if (!item) {
    throw new RangeError(`Unknown item code: ${code}`);
  }
  const last = parseDate(lastFilled);
  return formatDate(new Date(last.getTime() + item.everyDays * DAY_MS));
}

// Returns one row per order: eligible today or not, and the quantity to ship when eligible.
export function evaluateOrders(orders, today) {
  const now = parseDate(today);
  return orders.map(({ code, lastFilled }) => {
    const item = lookup(code);
    const next = nextEligibleDate(code, lastFilled);
    const eligible = parseDate(next).getTime() <= now.getTime();
    return {
      code,
      description: item.description,
      lastFilled,
      eligible,
      quantity: eligible ? item.perFill : 0,
    };
  });
}
