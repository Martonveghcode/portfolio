import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App.jsx";
import { getPageHead } from "./pageHead.js";
import { resolveRoute } from "./routes.js";

function renderHead(route) {
  const { title, url, alternates, meta, properties, json } = getPageHead(route);
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      <link rel="canonical" href={url} />
      {alternates.map(({ code, href }) => <link key={code} rel="alternate" hrefLang={code} href={href} />)}
      {Object.entries(meta).map(([name, content]) => <meta key={name} name={name} content={content} />)}
      {Object.entries(properties).map(([property, content]) => <meta key={property} property={property} content={content} />)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
    </>
  );
}

export function renderPage(template, path) {
  const route = resolveRoute(path);
  const head = renderHead(route);
  const body = renderToString(<App initialPathname={route.path} />);
  // React 19 emits resource hints before the root. Keep them outside the hydrated subtree.
  const hints = body.match(/^(?:<link [^>]+>)+/)?.[0] ?? "";
  return template
    .replace('<html lang="en">', () => '<html lang="' + route.language + '">')
    .replace("<!--page-head-->", () => hints + head)
    .replace('<div id="root"></div>', () => '<div id="root">' + body.slice(hints.length) + "</div>");
}
