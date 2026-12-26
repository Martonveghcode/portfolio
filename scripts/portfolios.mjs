import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { projectId, instance } from "../src/databaseConfig.js";
import { fallbackSnapshot, readSnapshot, snapshotPath, validateSnapshot } from "../src/paperPortfolios.js";

const root = new URL("../", import.meta.url);
const backups = new URL("work/portfolio-backups/", root);
const pretty = data => JSON.stringify(data, null, 2);

function writeSnapshot(snapshot) {
  // The Windows Firebase CLI requires a file. Never pass draft input to the shell.
  mkdirSync(new URL("work/", root), { recursive: true });
  const dir = mkdtempSync(new URL("work/portfolio-publish-", root));
  const filename = join(dir, "snapshot.json");
  const relative = "work/" + basename(dir) + "/snapshot.json";
  const args = ["database:set", snapshotPath, relative, "--project", projectId, "--instance", instance, "--non-interactive", "--force"];
  const command = process.platform === "win32"
    ? [process.env.ComSpec, ["/d", "/c", "firebase.cmd", ...args]]
    : ["firebase", args];
  try {
    writeFileSync(filename, pretty(snapshot));
    execFileSync(...command, {
      cwd: root, windowsHide: true, timeout: 60000, stdio: "pipe",
    });
  } catch {
    throw new Error("Could not confirm the write. Check your connection and Firebase CLI login (firebase login), then reload before retrying.");
  } finally {
    rmSync(filename, { force: true });
    rmdirSync(dir);
  }
}

async function run([action, file]) {
  if (action === "export") {
    const data = await readSnapshot();
    if (!data) throw new Error("No live snapshot found.");
    return { ...data, base: data.asOf, asOf: null };
  }
  if (!["check", "publish", "seed"].includes(action)) {
    throw new Error("Usage: node scripts/portfolios.mjs export | check [file] | publish [file]");
  }

  const draft = action === "seed" ? { ...fallbackSnapshot, base: null }
    : JSON.parse(readFileSync(file ?? 0, "utf8").replace(/^\uFEFF/, ""));
  const { base, ...snapshot } = draft;
  if (snapshot.asOf === null) snapshot.asOf = new Date().toISOString();
  validateSnapshot(snapshot);
  const current = await readSnapshot();
  // PowerShell can drop trailing milliseconds when round-tripping JSON.
  const sameVersion = current && typeof base === "string" && Date.parse(base) === Date.parse(current.asOf);
  if (action === "seed" ? current !== null : !sameVersion) {
    throw new Error("The live snapshot has changed. Reload the latest values before publishing.");
  }
  if (current && Date.parse(snapshot.asOf) <= Date.parse(current.asOf)) {
    throw new Error("The update time must be later than the current snapshot.");
  }
  if (action === "check") return snapshot;
  if (current) {
    mkdirSync(backups, { recursive: true });
    const filename = current.asOf.replaceAll(":", "-") + ".json";
    writeFileSync(new URL(filename, backups), pretty(current) + "\n");
  }
  writeSnapshot(snapshot);
  const verified = await readSnapshot().catch(() => null);
  if (!isDeepStrictEqual(verified, snapshot)) {
    throw new Error("Sent to Firebase but could not verify the public values. Reload before retrying.");
  }
  return verified;
}

try {
  console.log(pretty(await run(process.argv.slice(2))));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
