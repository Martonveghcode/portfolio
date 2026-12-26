import assert from "node:assert/strict";
import test from "node:test";
import { fallbackSnapshot, readSnapshot, validateSnapshot } from "../src/paperPortfolios.js";
import { databaseURL } from "../src/databaseConfig.js";

test("both accounts support signed changes, cash and percentage points", () => {
  const snapshot = structuredClone(fallbackSnapshot);
  Object.assign(snapshot.active, { dailyChange: -342.16, dailyReturnPct: -2.05, cash: -12.45 });
  snapshot.passive.shortCovers = 0;
  assert.deepEqual(validateSnapshot(snapshot), snapshot);
});

test("reject incomplete accounts, extra fields, invalid times and malformed numbers", () => {
  for (const edit of [
    snapshot => { delete snapshot.passive; },
    snapshot => { delete snapshot.active.longSells; },
    snapshot => { snapshot.passive.notes = "private"; },
    snapshot => { snapshot.image = "screenshot"; },
    snapshot => { snapshot.asOf = "2026-02-31T12:00:00.000Z"; },
    snapshot => { snapshot.active.longBuys = -1; },
    snapshot => { snapshot.active.shortSells = 1.5; },
    snapshot => { snapshot.passive.dailyReturnPct = 0.0209; },
    snapshot => { snapshot.active.accountValue = "105"; },
    snapshot => { snapshot.passive.cash = NaN; },
    snapshot => { snapshot.active.dailyChange = null; },
  ]) {
    const snapshot = structuredClone(fallbackSnapshot);
    edit(snapshot);
    assert.throws(() => validateSnapshot(snapshot), String(edit));
  }
});

test("read only the public snapshot and reject failed or incomplete reads", async t => {
  const get = t.mock.method(globalThis, "fetch", async () => Response.json(fallbackSnapshot));
  assert.deepEqual(await readSnapshot(), fallbackSnapshot);
  const [url, options] = get.mock.calls[0].arguments;
  assert.equal(url, databaseURL + "/paperPortfolios/current.json");
  assert.equal(options.credentials, "omit");
  assert.equal(options.cache, "no-store");
  get.mock.mockImplementation(async () => new Response(null, { status: 401 }));
  await assert.rejects(readSnapshot, /401/);
  get.mock.mockImplementation(async () => Response.json({ active: fallbackSnapshot.active }));
  await assert.rejects(readSnapshot, /missing fields/);
});
