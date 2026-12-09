import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Single entry point for the evidence run. Every command below is executed for real,
 * its raw stdout/stderr is written to docs/checks/, and the exit code is recorded in
 * docs/checks/verify-summary.log. Nothing here fabricates output.
 */
const OUT = "docs/checks";
const RAW = "docs/checks/raw";
mkdirSync(OUT, { recursive: true });
mkdirSync(RAW, { recursive: true });

/**
 * Publishing rule: logs are captured verbatim, then the operator's local sandbox prefix is
 * rewritten to <repo> so the public repository does not leak the build machine's layout.
 * Nothing else is altered — every line, blank line and exit code stays as produced.
 * The untouched originals are kept in docs/checks/raw/ (git-ignored).
 */
function scrub(text) {
  return text
    .replaceAll(process.cwd(), "<repo>")
    .replaceAll(process.cwd().replaceAll("\\", "/"), "<repo>")
    .replaceAll(process.cwd().replaceAll("/", "\\"), "<repo>");
}

function emit(logName, body) {
  writeFileSync(join(RAW, logName), body, "utf8");
  writeFileSync(
    join(OUT, logName),
    `# 日志说明：命令与输出逐字保留；仅把本机沙箱路径前缀替换为 <repo>。未改动的原始文件在 docs/checks/raw/ 本地保存。\n${scrub(body)}`,
    "utf8",
  );
}

const steps = [
  { name: "eslint", cmd: "npx", args: ["eslint", "."], log: "eslint.log" },
  { name: "typecheck", cmd: "npx", args: ["tsc", "-p", "tsconfig.json", "--noEmit"], log: "typecheck.log" },
  { name: "build:package", cmd: "npx", args: ["tsc", "-p", "packages/ops-preview/tsconfig.build.json"], log: "build-package.log" },
  { name: "build:vite", cmd: "npx", args: ["vite", "build", "--logLevel", "info"], log: "build-vite.log" },
  { name: "build:storybook", cmd: "npx", args: ["storybook", "build", "--output-dir", "storybook-static", "--quiet"], log: "build-storybook.log" },
  { name: "storybook:list", cmd: "node", args: ["scripts/list-stories.mjs"], log: "storybook-stories.log" },
  {
    name: "test",
    cmd: "npx",
    args: ["vitest", "run", "--reporter=verbose", "--reporter=json", "--outputFile=docs/checks/vitest-report.json"],
    log: "vitest.log",
  },
  { name: "screenshots", cmd: "node", args: ["scripts/screenshots.mjs"], log: "screenshots.log" },
  { name: "ac-ledger", cmd: "node", args: ["scripts/check-ac.mjs"], log: "ac-ledger.log" },
];

const results = [];
for (const step of steps) {
  const started = Date.now();
  const run = spawnSync(step.cmd, step.args, {
    encoding: "utf8",
    shell: process.platform === "win32",
    maxBuffer: 64 * 1024 * 1024,
    env: { ...process.env, CI: "1", FORCE_COLOR: "0" },
  });
  const ms = Date.now() - started;
  if (step.name === "test") {
    // the JSON reporter writes absolute test paths; rewrite the prefix only.
    try {
      const reportPath = join(OUT, "vitest-report.json");
      const before = readFileSync(reportPath, "utf8");
      writeFileSync(join(RAW, "vitest-report.json"), before, "utf8");
      writeFileSync(reportPath, scrub(before), "utf8");
    } catch {
      /* report is optional evidence; missing file is reported by the ac-ledger step */
    }
  }
  const body = `$ ${step.cmd} ${step.args.join(" ")}\n\n${run.stdout ?? ""}${run.stderr ?? ""}\nEXIT=${run.status}\n`;
  emit(step.log, body);
  results.push({ step: step.name, command: `${step.cmd} ${step.args.join(" ")}`, exit: run.status, ms, log: `${OUT}/${step.log}` });
  process.stdout.write(`${step.name.padEnd(18)} EXIT=${run.status} ${(ms / 1000).toFixed(1)}s -> ${OUT}/${step.log}\n`);
}

const failed = results.filter((r) => r.exit !== 0);
const summary = [
  `VERIFY_RUN_AT=${new Date().toISOString()}`,
  ...results.map((r) => `STEP ${r.step} EXIT=${r.exit} MS=${r.ms} LOG=${r.log}`),
  `SUMMARY steps=${results.length} failed=${failed.length}`,
].join("\n");
emit("verify-summary.log", summary + "\n");
process.stdout.write(summary + "\n");
process.exit(failed.length === 0 ? 0 : 1);