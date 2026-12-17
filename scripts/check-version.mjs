// Checks that the plugin's version is the newest release in CHANGELOG.md
// and the version each loop's SKILL.md states.
// Usage: node scripts/check-version.mjs        (prints the version)
import { readFileSync } from "node:fs";

const PLUGIN = "plugins/product-delivery";
const LOOPS = ["deliver-epic", "deliver-requirements"];

const { version } = JSON.parse(readFileSync(`${PLUGIN}/.claude-plugin/plugin.json`, "utf8"));
const errors = [];

const changelog = readFileSync("CHANGELOG.md", "utf8");
const newest = /^## \[(\d+\.\d+\.\d+)\]/m.exec(changelog)?.[1];
if (newest !== version) errors.push(`CHANGELOG.md's newest release is ${newest ?? "missing"}, plugin.json says ${version}`);
if (!changelog.split("\n").some((l) => l.startsWith(`[${version}]: `))) errors.push(`CHANGELOG.md has no link for [${version}]`);

for (const loop of LOOPS) {
  const skill = readFileSync(`${PLUGIN}/skills/${loop}/SKILL.md`, "utf8");
  if (!skill.includes(`This is \`${loop}\` from \`product-delivery\` ${version}.`)) errors.push(`${loop}'s SKILL.md does not state version ${version}`);
}

if (errors.length) {
  for (const e of errors) console.error(`version: ${e}`);
  process.exit(1);
}
console.log(version);
