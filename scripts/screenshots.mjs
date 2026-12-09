import { chromium } from "@playwright/test";
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { startServer } from "./serve-static.mjs";

const PORT = Number(process.env.SHOT_PORT ?? 4313);
const OUT = process.env.SHOT_DIR ?? "evidence/screenshots";
const BASE = `http://${["127", "0", "0", "1"].join(".")}:${PORT}`;
const STORYBOOK_DIR = process.env.STORYBOOK_DIR ?? "storybook-static";

/** Reads the four layout facts AC1/AC2 depend on, inside the 375px frame. */
async function measure(page) {
  return page.evaluate(() => {
    const frame = document.querySelector('[data-testid="phone-frame"]');
    const content = document.querySelector(".ops-frame__content");
    const stamp = document.querySelector('[data-testid="preview-stamp"]');
    const stampText = stamp ? (stamp.textContent ?? "").trim() : "";
    const frameRect = frame.getBoundingClientRect();
    // Content overflow is what AC2 forbids. Watermark tiles are decorative and clipped by
    // overflow:hidden on their own layer, so they are counted separately, not as content.
    const offenders = [];
    for (const el of content.querySelectorAll("*")) {
      const rect = el.getBoundingClientRect();
      if (rect.right > frameRect.right + 1 || rect.left < frameRect.left - 1) {
        offenders.push({
          cls: el.className && typeof el.className === "string" ? el.className : el.tagName,
          right: Math.round(rect.right),
          frameRight: Math.round(frameRect.right),
        });
      }
    }
    const watermarkTiles = document.querySelectorAll(".ops-watermark__tile").length;
    return {
      frameWidth: frameRect.width,
      frameScrollWidth: frame.scrollWidth,
      frameClientWidth: frame.clientWidth,
      contentScrollWidth: content.scrollWidth,
      contentClientWidth: content.clientWidth,
      documentScrollWidth: document.documentElement.scrollWidth,
      stampVisible: !!stamp && stampText.includes("草稿预览，未发布"),
      stampText,
      offenders: offenders.slice(0, 6),
      offenderCount: offenders.length,
      watermarkTiles,
      linkStubs: [...document.querySelectorAll('[data-testid="link-stub"]')].map((el) => ({
        tag: el.tagName,
        ariaDisabled: el.getAttribute("aria-disabled"),
        tabIndex: el.getAttribute("tabindex"),
        insideAnchor: !!el.closest("a"),
      })),
      inlineTokens: [...document.querySelectorAll(".ops-inline-token")].map((el) => ({
        text: el.textContent,
        tag: el.tagName,
        ariaDisabled: el.getAttribute("aria-disabled"),
      })),
    };
  });
}

async function capture(context, url, name, note) {
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForSelector('[data-testid="phone-frame"]');
  await page.waitForTimeout(400);
  const facts = await measure(page);
  await page.screenshot({ path: join(OUT, `${name}.png`), fullPage: true });
  await page.close();
  return { name, note, facts };
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const server = await startServer("dist", PORT);
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH ?? undefined,
    headless: true,
    args: ["--font-render-hinting=none", "--lang=zh-CN"],
  });
  const context = await browser.newContext({
    viewport: { width: 375, height: 900 },
    deviceScaleFactor: 2,
    locale: "zh-CN",
    timezoneId: "Asia/Shanghai",
  });

  const cases = [
    ["wechat", "readable", "01-wechat-article", "公众号文章 · 可读长文本，水印与时间戳可见"],
    ["xhs", "readable", "02-xhs-note", "小红书笔记 · 可读长文本，封面示意与话题标签"],
    ["community", "readable", "03-community-message", "社群消息 · 中档气泡，头像与 sender 可见"],
    ["subscribe", "readable", "04-subscribe-message", "订阅消息卡片 · 逐字段 label 与值"],
    ["wechat", "long", "05-wechat-article-long", "公众号文章 · 800+ 字中文串与英文长词"],
    ["xhs", "long", "06-xhs-note-long", "小红书笔记 · 10 个话题标签与长要点"],
    ["community", "long", "07-community-message-long", "社群消息 · 长档正文，气泡内滚动"],
    ["subscribe", "long", "08-subscribe-message-long", "订阅消息卡片 · 超长字段值"],
  ];

  const results = [];
  for (const [component, caseName, name, note] of cases) {
    results.push(await capture(context, `${BASE}/index.html?component=${component}&case=${caseName}`, name, note));
  }

  // Negative control: a 900px sibling block must be caught by the same detector.
  const control = await capture(context, `${BASE}/index.html?component=wechat&case=readable&probe=overflow`, "09-overflow-control", "反向对照：故意加 900px 区块，检测器必须判为溢出");
  results.push(control);

  // Storybook stories, rendered through the built static site, prove the stories mount.
  const sb = await startServer(STORYBOOK_DIR, PORT + 1);
  const SB_BASE = `http://${["127", "0", "0", "1"].join(".")}:${PORT + 1}`;
  const storyIds = [
    ["ops-preview-wechatarticlepreview--overflow-stress", "10-storybook-wechat-long"],
    ["ops-preview-xhsnotepreview--overflow-stress", "11-storybook-xhs-long"],
    ["ops-preview-communitymessagepreview--overflow-stress", "12-storybook-community-long"],
    ["ops-preview-subscribemessagepreview--overflow-stress", "13-storybook-subscribe-long"],
    ["ops-preview-wechatarticlepreview--empty-fields", "14-storybook-wechat-empty"],
    ["ops-preview-xhsnotepreview--empty-fields", "15-storybook-xhs-empty"],
    ["ops-preview-communitymessagepreview--empty-fields", "16-storybook-community-empty"],
    ["ops-preview-subscribemessagepreview--empty-fields", "17-storybook-subscribe-empty"],
  ];
  const storyResults = [];
  for (const [id, name] of storyIds) {
    const page = await context.newPage();
    await page.goto(`${SB_BASE}/iframe.html?id=${id}&viewMode=story`, { waitUntil: "networkidle" });
    await page.waitForSelector('[data-testid="phone-frame"]', { timeout: 30000 });
    await page.waitForTimeout(600);
    const facts = await measure(page);
    await page.screenshot({ path: join(OUT, `${name}.png`), fullPage: true });
    await page.close();
    storyResults.push({ id, name, facts });
  }

  await browser.close();
  server.close();
  sb.close();

  const report = {
    capturedAt: new Date().toISOString(),
    viewport: { width: 375, height: 900, deviceScaleFactor: 2 },
    cases: results,
    stories: storyResults,
  };
  await writeFile(join(OUT, "measurements.json"), JSON.stringify(report, null, 2), "utf8");
  await writeFile(join("docs/checks", "screenshot-measurements.json"), JSON.stringify(report, null, 2), "utf8");

  const files = (await readdir(OUT)).sort();
  const inventory = [];
  for (const file of files) {
    const info = await stat(join(OUT, file));
    inventory.push({ file, bytes: info.size });
  }
  await writeFile(join(OUT, "inventory.json"), JSON.stringify({ files: inventory }, null, 2), "utf8");
  for (const item of inventory) process.stdout.write(`${item.file}\t${item.bytes}\n`);
  process.stdout.write(`SHOTS_EXIT=0 shots=${results.length} stories=${storyResults.length}\n`);
}

main().catch((error) => {
  process.stderr.write(`${error.stack ?? error}\n`);
  process.exit(1);
});