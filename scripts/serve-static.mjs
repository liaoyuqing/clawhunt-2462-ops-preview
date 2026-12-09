import http from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".map": "application/json; charset=utf-8",
};

/** Minimal static file server for the built demo and Storybook output. */
export function startServer(rootDir, port, host = "0.0.0.0") {
  const root = resolve(rootDir);
  const server = http.createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://placeholder.invalid");
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith("/")) pathname += "index.html";
    const target = resolve(join(root, normalize(pathname)));
    if (!target.startsWith(root)) {
      res.writeHead(403).end("forbidden");
      return;
    }
    let file = target;
    try {
      if (statSync(file).isDirectory()) file = join(file, "index.html");
    } catch {
      res.writeHead(404).end("not found");
      return;
    }
    const type = MIME[extname(file).toLowerCase()] ?? "application/octet-stream";
    res.writeHead(200, { "content-type": type, "cache-control": "no-store" });
    createReadStream(file).pipe(res);
  });
  return new Promise((resolvePromise) => {
    server.listen(port, host, () => resolvePromise(server));
  });
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/"));
if (isMain) {
  const dir = process.argv[2] ?? "dist";
  const port = Number(process.argv[3] ?? 4310);
  await startServer(dir, port);
  process.stdout.write(`serving ${dir} on ${port}\n`);
}
