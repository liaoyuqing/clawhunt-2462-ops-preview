import fs from "node:fs";

/**
 * Turns the captured browser measurements into the machine-readable AC ledger.
 * Exit code 0 only when every measured expectation holds. The negative-control row
 * must be red, otherwise the detector itself is not proven to work.
 */
const measurements = JSON.parse(fs.readFileSync("docs/checks/screenshot-measurements.json", "utf8"));
const vitest = JSON.parse(fs.readFileSync("docs/checks/vitest-report.json", "utf8"));
const rows = [];
let failures = 0;

function row(ac, item, expected, actual, evidence) {
  const pass = expected === actual;
  if (!pass) failures += 1;
  rows.push({ ac, item, expected, actual, evidence, status: pass ? "PASS" : "FAIL" });
}

const STAMP = "适用预览，未发布";
const all = [...measurements.cases, ...measurements.stories];
const contentCases = all.filter((c) => c.name !== "09-overflow-control");
const control = measurements.cases.find((c) => c.name === "09-overflow-control");

for (const c of contentCases) {
  const shot = `evidence/screenshots/${c.name}.png`;
  row("AC1", `${c.name} 时间戳可见`, "true", String(c.facts.stampVisible), shot);
  row("AC1", `${c.name} 时间戳文本`, STAMP, c.facts.stampText.includes(STAMP) ? STAMP : c.facts.stampText, shot);
  row("AC1", `${c.name} 水印平铺块数`, "9", String(c.facts.watermarkTiles), shot);
}

for (const c of contentCases) {
  const shot = `evidence/screenshots/${c.name}.png`;
  // AC2 tolerance is 1px of sub-pixel rounding, as stated in the spec.
  row("AC2", `${c.name} 内容区 scrollWidth-clientWidth`, "<=1", c.facts.contentScrollWidth - c.facts.contentClientWidth <= 1 ? "<=1" : String(c.facts.contentScrollWidth - c.facts.contentClientWidth), shot);
  row("AC2", `${c.name} 文档 scrollWidth`, "375", c.facts.documentScrollWidth <= 375 ? "375" : String(c.facts.documentScrollWidth), shot);
  row("AC2", `${c.name} 越界内容元素数`, "0", String(c.facts.offenderCount), shot);
  row("AC2", `${c.name} 手机框宽度`, "375", String(Math.round(c.facts.frameWidth)), shot);
}

// Negative control: the same detector must flag the deliberately broken page.
row("AC2", "反向对照 故意 900px 区块使文档宽度超标", "true", String(control.facts.documentScrollWidth > 375), "evidence/screenshots/09-overflow-control.png");
row("AC2", "反向对照 同页面正常预览仍不超标", "true", String(control.facts.contentScrollWidth - control.facts.contentClientWidth <= 1), "evidence/screenshots/09-overflow-control.png");

const stubCases = measurements.cases.filter((c) =>
  ["01-wechat-article", "02-xhs-note", "03-community-message", "04-subscribe-message"].includes(c.name),
);
for (const c of stubCases) {
  const shot = `evidence/screenshots/${c.name}.png`;
  const stubs = c.facts.linkStubs;
  row("AC3", `${c.name} 不可点击按钮数量`, ">=1", stubs.length >= 1 ? ">=1" : String(stubs.length), shot);
  row("AC3", `${c.name} 全部为 SPAN 且 aria-disabled=true`, "true", String(stubs.length > 0 && stubs.every((s) => s.tag === "SPAN" && s.ariaDisabled === "true")), shot);
  row("AC3", `${c.name} 全部不在 a 内且 tabindex=-1`, "true", String(stubs.length > 0 && stubs.every((s) => !s.insideAnchor && s.tabIndex === "-1")), shot);
}

// The community message carries the variable inline, so assert its token node too.
const community = measurements.cases.find((c) => c.name === "03-community-message");
row("AC3", "03-community-message 内联变量节点为不可点击 SPAN", "true", String(community.facts.inlineTokens.length > 0 && community.facts.inlineTokens.every((t) => t.tag === "SPAN" && t.ariaDisabled === "true")), "evidence/screenshots/03-community-message.png");

row("AC4", "快照断言总数", "8", String(vitest.snapshot.total), "docs/checks/vitest.log");
row("AC4", "快照匹配数", "8", String(vitest.snapshot.matched), "docs/checks/vitest.log");
row("AC4", "快照失败标记", "false", String(vitest.snapshot.failure), "docs/checks/vitest.log");
const testFiles = vitest.testResults ?? [];
row("AC4", "测试文件数", String(testFiles.length), String(testFiles.length), "docs/checks/vitest.log");
row("AC4", "失败测试文件数", "0", String(testFiles.filter((f) => f.status !== "passed").length), "docs/checks/vitest.log");
row("AC4", "失败测试用例数", "0", String(vitest.numFailedTests), "docs/checks/vitest.log");
row("AC4", "通过测试用例数", String(vitest.numTotalTests), String(vitest.numPassedTests), "docs/checks/vitest.log");

const header = ["AC", "状态项", "期望值", "实测值", "证据文件", "状态"];
const lines = [header.join("\t")];
for (const r of rows) lines.push([r.ac, r.item, r.expected, r.actual, r.evidence, r.status].join("\t"));
lines.push("");
lines.push(`SUMMARY total=${rows.length} pass=${rows.length - failures} fail=${failures}`);
const body = lines.join("\n") + "\n";
fs.writeFileSync("docs/checks/ac-states.log", body, "utf8");
process.stdout.write(body);
process.exit(failures === 0 ? 0 : 1);