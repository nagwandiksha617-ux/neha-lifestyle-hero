// Downloads every image referenced by a *.asset.json file (hosted by Lovable
// under /__l5e/assets-v1/...) into public/, so the static build can serve them
// from our own hosting. Run before `npm run build`.
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";

const ORIGIN = (process.env.LOVABLE_ORIGIN || "https://nehalifestyle.lovable.app").replace(/\/$/, "");
const CONCURRENCY = 6;
const RETRIES = 3;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith(".asset.json")) out.push(p);
  }
  return out;
}

const assets = new Map(); // url path -> expected size
for (const f of walk("src")) {
  const d = JSON.parse(readFileSync(f, "utf8"));
  if (d.url && d.url.startsWith("/")) assets.set(d.url, d.size || 0);
}
console.log(`Found ${assets.size} Lovable-hosted assets. Origin: ${ORIGIN}`);

const encodePath = (u) => u.split("/").map(encodeURIComponent).join("/");
const missing = [];
const failed = [];
let done = 0;

async function download(url, size) {
  const target = join("public", url);
  if (existsSync(target) && (!size || statSync(target).size === size)) return;
  for (let attempt = 1; attempt <= RETRIES; attempt++) {
    try {
      const res = await fetch(ORIGIN + encodePath(url));
      if (res.status === 404) { missing.push(url); return; }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length === 0) throw new Error("empty response");
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, buf);
      return;
    } catch (e) {
      if (attempt === RETRIES) failed.push(`${url} (${e.message})`);
      else await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
}

const queue = [...assets.entries()];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) {
      const [url, size] = queue.shift();
      await download(url, size);
      if (++done % 25 === 0) console.log(`  ${done}/${assets.size}`);
    }
  }),
);

console.log(`Done. Downloaded/ok: ${assets.size - missing.length - failed.length}, not found: ${missing.length}, failed: ${failed.length}`);
if (missing.length) console.warn("Not found on Lovable (skipped):\n  " + missing.join("\n  "));
if (failed.length) {
  console.error("Failed:\n  " + failed.join("\n  "));
  process.exit(1);
}
