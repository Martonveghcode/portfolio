import { databaseURL } from "./databaseConfig.js";

// Only this child of the shared database is public.
export const snapshotPath = "/paperPortfolios/current";

// The dated, prerendered fallback also defines the complete public field list.
// Returns are percentage points, e.g. 2.09 means 2.09%.
export const fallbackSnapshot = {
  asOf: "2026-12-18T15:30:00.000Z",
  active: {
    accountValue: 155360.10, dailyChange: 5274.77, dailyReturnPct: 2.09, annualReturnPct: 63.03, cash: 26356.90,
    longBuys: 50, longSells: 34, shortSells: 21, shortCovers: 19,
  },
  passive: {
    accountValue: 106441.69, dailyChange: 1188.94, dailyReturnPct: 1.14, annualReturnPct: 8.06, cash: 2146.71,
    longBuys: 10, longSells: 0, shortSells: 0, shortCovers: 0,
  },
};

function checkKeys(object, template, label) {
  const expected = Object.keys(template);
  if (!object || typeof object !== "object" || Array.isArray(object)
    || Object.keys(object).length !== expected.length || !expected.every(key => Object.hasOwn(object, key))) {
    throw new Error(`Unexpected or missing fields in ${label}. Expected ${expected.join(", ")}.`);
  }
}

export function validateSnapshot(snapshot) {
  checkKeys(snapshot, fallbackSnapshot, "snapshot");
  const { asOf } = snapshot;
  if (typeof asOf !== "string" || !Number.isFinite(Date.parse(asOf)) || new Date(asOf).toISOString() !== asOf) {
    throw new Error("Use a UTC timestamp like 2026-12-18T15:30:00.000Z for asOf.");
  }
  for (const name of ["active", "passive"]) {
    const account = snapshot[name];
    checkKeys(account, fallbackSnapshot[name], name);
    for (const [field, value] of Object.entries(account)) {
      const count = ["longBuys", "longSells", "shortSells", "shortCovers"].includes(field);
      if (count && (!Number.isSafeInteger(value) || value < 0)) {
        throw new Error(`${name} / ${field} must be a non-negative whole number.`);
      }
      if (!Number.isFinite(value) || Math.abs(value) > 1e12 || (!count && Number(value.toFixed(2)) !== value)) {
        throw new Error(`${name} / ${field} must be a number with at most two decimal places (maximum 1 trillion).`);
      }
    }
  }
  return snapshot;
}

export async function readSnapshot() {
  const response = await fetch(databaseURL + snapshotPath + ".json", {
    cache: "no-store",
    credentials: "omit",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`Portfolio read failed (HTTP ${response.status}).`);
  const data = await response.json();
  return data === null ? null : validateSnapshot(data);
}
