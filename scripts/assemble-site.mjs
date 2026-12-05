import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const snap = path.join(root, "site-snapshot");
const dist = path.join(root, "dist");
const oxygen = "oxygen-v2/53091/115564/237336/5304695";
const textExt = new Set([".html", ".js", ".css", ".json", ".svg", ".txt"]);

/** 编译资源和 Draco 解码器改到站内路径，Wistia 仍走原 CDN。 */
function rewrite(text) {
  return text
    .replaceAll("https://cdn.shopify.com/oxygen-v2/", "/_vendor/cdn/oxygen-v2/")
    .replaceAll("https://www.gstatic.com/", "/_vendor/gstatic/");
}

function copy(src, dest, rewriteText) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const name of fs.readdirSync(src)) {
      copy(path.join(src, name), path.join(dest, name), rewriteText);
    }
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (rewriteText && textExt.has(path.extname(src).toLowerCase())) {
    fs.writeFileSync(dest, rewrite(fs.readFileSync(src, "utf8")));
    return;
  }
  fs.copyFileSync(src, dest);
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

copy(path.join(root, "public"), dist, false);
copy(path.join(snap, "shopify.design/models"), path.join(dist, "models"), false);
copy(path.join(snap, "shopify.design/sfx"), path.join(dist, "sfx"), false);
copy(path.join(snap, "shopify.design/video"), path.join(dist, "video"), false);
copy(path.join(snap, "shopify.design/duo"), path.join(dist, "duo"), true);
copy(path.join(snap, "shopify.design/blocks"), path.join(dist, "blocks"), true);
copy(path.join(snap, "cdn.shopify.com", oxygen, "assets"), path.join(dist, "_vendor/cdn", oxygen, "assets"), true);
copy(path.join(snap, "cdn.shopify.com", oxygen, "fonts"), path.join(dist, "_vendor/cdn", oxygen, "fonts"), false);
copy(path.join(snap, "www.gstatic.com"), path.join(dist, "_vendor/gstatic"), true);

fs.writeFileSync(path.join(dist, "index.html"), rewrite(fs.readFileSync(path.join(snap, "shopify.design/index.html"), "utf8")));

const duoModule = path.join(dist, "_vendor/cdn", oxygen, "assets/duo-l0sNRNKZ.js");
fs.writeFileSync(
  duoModule,
  "export default function DuoRoute(){if(typeof window!=='undefined')window.location.reload();return null}\n",
);

const manifestFile = path.join(snap, "cdn.shopify.com", oxygen, "assets/manifest-a6abd3a9.js");
const manifestSource = fs.readFileSync(manifestFile, "utf8");
const manifestJson = manifestSource.replace(/^window\.__reactRouterManifest=/, "").replace(/;\s*$/, "");
const manifest = JSON.parse(manifestJson);
fs.writeFileSync(path.join(dist, "__manifest"), rewrite(JSON.stringify(manifest.routes)));

fs.writeFileSync(
  path.join(dist, "_headers"),
  "/__manifest\n  Content-Type: application/json; charset=utf-8\n",
);

console.log("已输出完整快照到 dist/");
