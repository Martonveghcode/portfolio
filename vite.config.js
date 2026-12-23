import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { absoluteUrl } from "./src/pageHead.js";
import { getPagePaths, getPageRedirects, normalizePath, resolveRoute } from "./src/routes.js";

const paths = new Set(getPagePaths());
const redirects = new Map(getPageRedirects());
const assetRedirects = new Map([["/projects/osearch.png", "/projects/secusearch.png"]]);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Array.from(paths, (path) => {
    const { updated } = resolveRoute(path);
    const lastmod = updated ? "<lastmod>" + updated + "</lastmod>" : "";
    return "  <url><loc>" + absoluteUrl(path).replaceAll("&", "&amp;") + "</loc>" + lastmod + "</url>";
  }),
  "</urlset>",
  "",
].join("\n");
const robots = "User-agent: *\nAllow: /\n\nSitemap: " + absoluteUrl("/sitemap.xml") + "\n";
const netlifyRedirects = [
  ...Array.from(paths, (path) => path + "index.html " + path + " 301!"),
  ...Array.from(redirects, ([from, to]) => [from + " " + to + " 301", from + "index.html " + to + " 301"]).flat(),
  ...Array.from(assetRedirects, ([from, to]) => from + " " + to + " 301"),
  "",
].join("\n");

// Only rewrite known routes in development. Preview uses the actual documents on disk.
function routingMiddleware(dev) {
  return (req, res, next) => {
    const { pathname, search } = new URL(req.url, "http://localhost");
    if (dev && (pathname === "/sitemap.xml" || pathname === "/robots.txt")) {
      const xml = pathname === "/sitemap.xml";
      res.setHeader("Content-Type", (xml ? "application/xml" : "text/plain") + "; charset=utf-8");
      return res.end(xml ? sitemap : robots);
    }
    const normalized = normalizePath(pathname);
    const target = assetRedirects.get(pathname) ?? redirects.get(normalized) ?? normalized;
    if (!paths.has(target) && !assetRedirects.has(pathname)) return next();
    if (pathname !== target) {
      res.writeHead(301, { Location: target + search });
      return res.end();
    }
    if (dev) req.url = "/index.html" + search;
    next();
  };
}

function portfolioPages() {
  return {
    name: "portfolio-pages",
    configureServer(server) {
      server.middlewares.use(routingMiddleware(true));
    },
    configurePreviewServer(server) {
      server.middlewares.use(routingMiddleware(false));
    },
    async transformIndexHtml(html, context) {
      if (!context.server) return html;
      const { renderPage } = await context.server.ssrLoadModule("/src/prerender.jsx");
      return renderPage(html, context.originalUrl ?? context.path);
    },
    generateBundle: {
      order: "post",
      async handler(_options, bundle) {
        const renderer = await createServer({
          configFile: false,
          appType: "custom",
          server: { middlewareMode: true, hmr: false, watch: null },
          optimizeDeps: { noDiscovery: true, include: [] },
          esbuild: { jsx: "automatic" },
        });
        try {
          const { renderPage } = await renderer.ssrLoadModule("/src/prerender.jsx");
          const template = bundle["index.html"].source;
          for (const path of paths) {
            const source = renderPage(template, path);
            if (path === "/") bundle["index.html"].source = source;
            else this.emitFile({ type: "asset", fileName: path.slice(1) + "index.html", source });
          }
          this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
          this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
          this.emitFile({ type: "asset", fileName: "_redirects", source: netlifyRedirects });
        } finally {
          await renderer.close();
        }
      },
    },
  };
}

export default defineConfig({
  appType: "mpa",
  plugins: [react(), portfolioPages()],
});
