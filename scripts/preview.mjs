// Serves build/client the way the live host does: folder pages, redirects and a real 404.
import { readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve("build/client");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile() ?? false;

function findFile(pathname) {
  const path = resolve(join(root, pathname));
  if (path !== root && !path.startsWith(root + sep)) return null;
  return [path, join(path, "index.html")].find(isFile) ?? null;
}

export function createPreview() {
  const { redirects, trailingSlash } = JSON.parse(readFileSync("vercel.json", "utf8"));
  return createServer((req, res) => {
    let pathname;
    try {
      const address = new URL(req.url, "http://localhost").pathname;
      if (trailingSlash === false && address !== "/" && address.endsWith("/")) {
        return res.writeHead(308, { Location: address.slice(0, -1) }).end();
      }
      pathname = decodeURIComponent(address);
    } catch {
      pathname = "/404";
    }
    const redirect = redirects.find(({ source }) => source === pathname);
    if (redirect) return res.writeHead(308, { Location: redirect.destination }).end();

    const file = findFile(pathname);
    const served = file ?? join(root, "404.html");
    const type = types[extname(served)] ?? "application/octet-stream";
    res.writeHead(file ? 200 : 404, { "Content-Type": type }).end(readFileSync(served));
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const port = Number(process.env.PORT ?? 4173);
  createPreview().listen(port, () => console.log(`http://localhost:${port}`));
}
