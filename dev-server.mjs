import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const PHP_API_ORIGIN = process.env.MASSHAW_PHP_API_ORIGIN || "http://127.0.0.1:8080";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
};

const LIVE_RELOAD_SCRIPT = `
<script>
(() => {
  const es = new EventSource("/__dev_reload");
  es.onmessage = (e) => {
    if (e.data === "reload") window.location.reload();
  };
})();
</script>
`;

const clients = new Set();
let reloadTimer = null;

function broadcastReload() {
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(() => {
    for (const res of clients) {
      res.write("data: reload\n\n");
    }
  }, 120);
}

let syncTimer = null;
for (const target of [__dirname, path.join(__dirname, "scripts"), path.join(__dirname, "styles")]) {
  if (fs.existsSync(target)) {
    fs.watch(target, { recursive: true }, (_, filename) => {
      if (!filename || filename.endsWith("dev-server.mjs")) return;
      if (filename === "content-manifest.json") {
        clearTimeout(syncTimer);
        syncTimer = setTimeout(() => {
          execFile("node", [path.join(__dirname, "sync-content.mjs")], { cwd: __dirname }, (err, stdout, stderr) => {
            if (err) console.error("[sync-content error]", stderr || err.message);
            else if (stdout) console.log(stdout.trim());
            broadcastReload();
          });
        }, 150);
        return;
      }
      broadcastReload();
    });
  }
}

function resolveFilePath(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0]);
  let candidate = path.join(__dirname, cleanPath === "/" ? "index.html" : cleanPath);

  if (!candidate.startsWith(__dirname)) return null;
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  if (!path.extname(candidate) && fs.existsSync(candidate + ".html")) return candidate + ".html";
  if (fs.existsSync(path.join(candidate, "index.html"))) return path.join(candidate, "index.html");
  return null;
}

const server = http.createServer((req, res) => {
  const reqUrl = req.url || "/";
  const pathname = reqUrl.split("?")[0];

  // Dev-only proxy for PHP enquiry API (Vercel static previews do not execute PHP).
  if (pathname.startsWith("/api/")) {
    const base = path.posix.basename(pathname);
    if (pathname.includes("..") || base.startsWith("_") || base.startsWith(".") || !base.endsWith(".php")) {
      res.writeHead(403, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ ok: false, error: "Forbidden." }));
      return;
    }
    const target = new URL(reqUrl, PHP_API_ORIGIN);
    const proxyReq = http.request(
      {
        hostname: target.hostname,
        port: target.port || 80,
        path: target.pathname + target.search,
        method: req.method,
        headers: { ...req.headers, host: target.host },
      },
      (proxyRes) => {
        res.writeHead(proxyRes.statusCode || 502, proxyRes.headers);
        proxyRes.pipe(res);
      },
    );
    proxyReq.on("error", () => {
      res.writeHead(503, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ ok: false, error: "Local PHP API server is not running." }));
    });
    req.pipe(proxyReq);
    return;
  }

  if (reqUrl === "/__dev_reload") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-store, must-revalidate",
      Connection: "keep-alive",
    });
    res.write("data: connected\n\n");
    clients.add(res);
    req.on("close", () => clients.delete(res));
    return;
  }

  let filePath = resolveFilePath(req.url || "/");
  let statusCode = 200;
  if (!filePath) {
    filePath = path.join(__dirname, "404.html");
    statusCode = 404;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  if (ext === ".mp4" || ext === ".webm") {
    fs.stat(filePath, (statErr, stats) => {
      if (statErr) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Internal Server Error");
        return;
      }
      const total = stats.size;
      const range = req.headers.range;
      const baseHeaders = {
        "Content-Type": contentType,
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      };
      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range);
        if (!match) {
          res.writeHead(416, { "Content-Range": `bytes */${total}` });
          res.end();
          return;
        }
        const start = match[1] === "" ? Math.max(0, total - Number(match[2])) : Number(match[1]);
        const end = match[2] === "" || match[1] === "" ? total - 1 : Math.min(total - 1, Number(match[2]));
        if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
          res.writeHead(416, { "Content-Range": `bytes */${total}` });
          res.end();
          return;
        }
        res.writeHead(206, {
          ...baseHeaders,
          "Content-Range": `bytes ${start}-${end}/${total}`,
          "Content-Length": end - start + 1,
        });
        fs.createReadStream(filePath, { start, end }).pipe(res);
        return;
      }
      res.writeHead(statusCode, { ...baseHeaders, "Content-Length": total });
      fs.createReadStream(filePath).pipe(res);
    });
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal Server Error");
      return;
    }

    res.writeHead(statusCode, {
      "Content-Type": contentType,
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    });

    if (ext === ".html") {
      const html = data.toString("utf8").replace("</body>", `${LIVE_RELOAD_SCRIPT}</body>`);
      res.end(html);
      return;
    }

    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`\nMasshaw Live Dev Server running (live-reload + cleanUrls + no-cache):`);
  console.log(`  Local:   http://localhost:${PORT}/about`);
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        console.log(`  Network: http://${net.address}:${PORT}/about`);
      }
    }
  }
  console.log(`\nPress Ctrl + C to stop.\n`);
});
