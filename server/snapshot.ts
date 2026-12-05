import fs from "node:fs";
import path from "node:path";
import type { Connect, Plugin, ViteDevServer } from "vite";

const snapshotRoot = path.resolve(import.meta.dirname, "../..");
const siteRoot = path.join(snapshotRoot, "shopify.design");
const vendors: Record<string, string> = {
  "/_vendor/cdn/": path.join(snapshotRoot, "cdn.shopify.com"),
  "/_vendor/gstatic/": path.join(snapshotRoot, "www.gstatic.com"),
  "/_vendor/wistia/": path.join(snapshotRoot, "fast.wistia.com"),
  "/_vendor/wistia-embed/": path.join(snapshotRoot, "embed-ssl.wistia.com"),
};

const pages: Record<string, string> = {
  "/": "index.html",
  "/index.html": "index.html",
  "/blocks": "blocks/index.html",
  "/blocks/": "blocks/index.html",
  "/duo": "duo/index.html",
  "/duo/": "duo/index.html",
};

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".glb": "model/gltf-binary",
  ".wasm": "application/wasm",
};

/** 只把编译资源和本地解码器改到快照目录，CMS 图片仍走原 CDN。 */
function rewriteRemoteUrls(text: string) {
  return text
    .replaceAll("https://cdn.shopify.com/oxygen-v2/", "/_vendor/cdn/oxygen-v2/")
    .replaceAll("https://www.gstatic.com/", "/_vendor/gstatic/")
    .replaceAll("https://fast.wistia.com/", "/_vendor/wistia/")
    .replaceAll("https://embed-ssl.wistia.com/", "/_vendor/wistia-embed/");
}

function contentType(filePath: string) {
  return types[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
}

function safeFile(root: string, urlPath: string) {
  const decoded = decodeURIComponent(urlPath);
  if (decoded.includes("\0")) return null;
  const full = path.normalize(path.join(root, decoded));
  const boundary = root.endsWith(path.sep) ? root : root + path.sep;
  if (full !== root && !full.startsWith(boundary)) return null;
  return full;
}

function sendFile(req: Connect.IncomingMessage, res: Connect.ServerResponse, filePath: string, rewrite: boolean) {
  const type = contentType(filePath);
  const stat = fs.statSync(filePath);
  if (rewrite && (type.startsWith("text/") || type.includes("javascript") || type.includes("json"))) {
    const body = rewriteRemoteUrls(fs.readFileSync(filePath, "utf8"));
    res.statusCode = 200;
    res.setHeader("Content-Type", type);
    res.end(body);
    return;
  }

  res.setHeader("Accept-Ranges", "bytes");
  res.setHeader("Content-Type", type);
  const range = req.headers.range;
  const match = range && /bytes=(\d+)-(\d*)/.exec(range);
  if (match) {
    const start = Number(match[1]);
    const end = match[2] ? Number(match[2]) : stat.size - 1;
    if (start >= stat.size || end >= stat.size || start > end) {
      res.statusCode = 416;
      res.setHeader("Content-Range", `bytes */${stat.size}`);
      res.end();
      return;
    }
    res.statusCode = 206;
    res.setHeader("Content-Range", `bytes ${start}-${end}/${stat.size}`);
    res.setHeader("Content-Length", String(end - start + 1));
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  res.statusCode = 200;
  res.setHeader("Content-Length", String(stat.size));
  fs.createReadStream(filePath).pipe(res);
}

function manifestRoutes() {
  const file = path.join(
    snapshotRoot,
    "cdn.shopify.com/oxygen-v2/53091/115564/237336/5304695/assets/manifest-a6abd3a9.js",
  );
  const source = fs.readFileSync(file, "utf8");
  const json = source.replace(/^window\.__reactRouterManifest=/, "").replace(/;\s*$/, "");
  const manifest = JSON.parse(json) as { routes: unknown };
  return JSON.parse(rewriteRemoteUrls(JSON.stringify(manifest.routes)));
}

function resolveSnapshotFile(urlPath: string) {
  for (const [prefix, root] of Object.entries(vendors)) {
    if (!urlPath.startsWith(prefix)) continue;
    const filePath = safeFile(root, urlPath.slice(prefix.length));
    if (filePath && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) return filePath;
    return null;
  }
  const sitePath = safeFile(siteRoot, urlPath);
  if (sitePath && fs.existsSync(sitePath) && fs.statSync(sitePath).isFile()) return sitePath;
  return null;
}

function documentReload(res: Connect.ServerResponse, location: string) {
  res.statusCode = 204;
  res.setHeader("X-Remix-Redirect", location);
  res.setHeader("X-Remix-Reload-Document", "true");
  res.setHeader("X-Remix-Replace", "true");
  res.end();
}

/** 用本地快照把首页、Blocks、Duo 和静态资源按原路径提供出来。 */
export function snapshotPlugin(): Plugin {
  return {
    name: "shopify-snapshot",
    configureServer(server: ViteDevServer) {
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url ?? "/", "http://localhost");
        const pathname = url.pathname;

        if (pathname === "/__manifest") {
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify(manifestRoutes()));
          return;
        }

        if (pathname.endsWith(".data")) {
          const page = pathname.slice(0, -".data".length) || "/";
          const normalized = page.length > 1 && page.endsWith("/") ? page.slice(0, -1) : page;
          if (pages[normalized] || pages[`${normalized}/`]) {
            documentReload(res, normalized);
            return;
          }
        }

        const page = pages[pathname];
        if (page && (req.method === "GET" || req.method === "HEAD")) {
          sendFile(req, res, path.join(siteRoot, page), true);
          return;
        }

        if (pathname.endsWith("/duo-l0sNRNKZ.js")) {
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/javascript; charset=utf-8");
          res.end(
            "export default function DuoRoute(){if(typeof window!=='undefined')window.location.reload();return null}\n",
          );
          return;
        }

        const filePath = resolveSnapshotFile(pathname);
        if (!filePath) {
          next();
          return;
        }
        const rewrite = pathname.startsWith("/_vendor/") || pathname.endsWith(".css") || pathname.endsWith(".js");
        sendFile(req, res, filePath, rewrite);
      });
    },
  };
}
