// Runs the plugin's eval suite on a copy that declares no dependencies.
// An eval session holds only the plugin under test, so a plugin that depends on
// mattpocock-skills does not load there, and every case would score 0.
// Usage: node scripts/eval.mjs [options of `claude plugin eval`]
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const stage = mkdtempSync(join(tmpdir(), "product-delivery-eval-"));
const plugin = join(stage, "product-delivery");
cpSync("plugins/product-delivery", plugin, { recursive: true });
const manifest = join(plugin, ".claude-plugin", "plugin.json");
const { dependencies, ...rest } = JSON.parse(readFileSync(manifest, "utf8"));
writeFileSync(manifest, JSON.stringify(rest, null, 2));

const args = process.argv.slice(2);
if (!args.includes("--output-dir")) args.push("--output-dir", join(process.cwd(), "plugins/product-delivery/evals/results"));
// On Windows the CLI can be a .cmd file, which starts only through a shell.
const shell = process.platform === "win32";
const all = ["plugin", "eval", plugin, "--trust-plugin", ...args].map((a) => (shell ? `"${a}"` : a));
const run = spawnSync("claude", all, { stdio: "inherit", shell });
rmSync(stage, { recursive: true, force: true });
if (run.error) console.error(run.error.message);
process.exit(run.status ?? 1);
