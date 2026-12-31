// Checks every link in the built site. Run `yarn build` first.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = "build/client";
const blocked = new Set([403, 429, 999]); // LinkedIn, X, Medium and npm often refuse scripts.
const links = new Map();

for (const file of readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".html"))) {
  for (const [, href] of readFileSync(join(root, file), "utf8").matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    links.set(href.replaceAll("&amp;", "&"), file);
  }
}

const broken = [];
const unsure = [];

async function check([href, file]) {
  if (href.startsWith("#") || href.startsWith("mailto:")) return;
  if (href.startsWith("/")) {
    const path = join(root, href.split(/[?#]/)[0]);
    if (!existsSync(join(path, "index.html")) && !/\.\w+$/.test(path)) broken.push(`${href} (in ${file})`);
    else if (/\.\w+$/.test(path) && !existsSync(path)) broken.push(`${href} (in ${file})`);
    return;
  }
  try {
    const { status } = await fetch(href, { signal: AbortSignal.timeout(10_000) });
    if (blocked.has(status)) unsure.push(`${status} ${href}`);
    else if (status >= 400) broken.push(`${status} ${href} (in ${file})`);
  } catch (error) {
    unsure.push(`${error.name} ${href}`);
  }
}

const queue = [...links];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) await check(queue.pop());
  })
);

console.log(`Checked ${links.size} links.`);
if (unsure.length) console.log(`Check by hand:\n  ${unsure.join("\n  ")}`);
if (broken.length) {
  console.error(`Broken:\n  ${broken.join("\n  ")}`);
  process.exitCode = 1;
}
