import fs from "node:fs";
const j = JSON.parse(fs.readFileSync("storybook-static/index.json", "utf8"));
const all = Object.values(j.entries);
const stories = all.filter((e) => e.type === "story");
const docs = all.filter((e) => e.type === "docs");
process.stdout.write(`STORYBOOK_TOTAL=${all.length} STORIES=${stories.length} DOCS=${docs.length}\n`);
for (const s of stories) process.stdout.write(`${s.id}\t${s.title}\t${s.name}\n`);
