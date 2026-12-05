const pages = new Set(["/", "/index.html", "/blocks", "/duo"]);

/** 原站客户端跳转会请求 .data。静态托管无法带上 Remix 响应头，这里改成整页刷新。 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.endsWith(".data")) {
      const page = url.pathname.slice(0, -".data".length) || "/";
      const normalized = page.length > 1 && page.endsWith("/") ? page.slice(0, -1) : page;
      if (pages.has(normalized)) {
        return new Response(null, {
          status: 204,
          headers: {
            "X-Remix-Redirect": normalized,
            "X-Remix-Reload-Document": "true",
            "X-Remix-Replace": "true",
          },
        });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
