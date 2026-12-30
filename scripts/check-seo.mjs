import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { absoluteUrl } from "../src/pageHead.js";
import { PUBLICATIONS } from "../src/content.js";
import { getLocalizedPath, getPagePaths, getPageRedirects, getRouteLanguageLinks, PRIMARY_PAGE_PATHS, resolveRoute } from "../src/routes.js";
import { PROFILE_LINKS } from "../src/siteData.js";

const read = (file) => readFileSync("dist/" + file, "utf8");
const paths = getPagePaths();
const xml = read("sitemap.xml");
const sitemap = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (match) => match[1]);
assert.deepEqual(sitemap.sort(), paths.map(absoluteUrl).sort(), "The sitemap must match the public routes");
assert.equal(new Set(sitemap).size, paths.length, "Duplicate sitemap entry");
assert.ok(read("robots.txt").includes("Sitemap: " + absoluteUrl("/sitemap.xml")));
const documents = readdirSync("dist", { recursive: true })
  .filter((name) => name.endsWith(".html"))
  .map((name) => "/" + name.replaceAll("\\", "/"));
assert.deepEqual(documents.sort(), paths.map((path) => path + "index.html").sort(), "Unexpected HTML pages");

const redirects = read("_redirects").split("\n");
assert.ok(!redirects.some((rule) => rule.startsWith("/* ")), "Missing URLs must return 404");
for (const [from, to] of getPageRedirects()) {
  assert.ok(!paths.includes(from) && paths.includes(to) && redirects.includes(from + " " + to + " 301"), from);
}

for (const path of paths) {
  const html = read(path.slice(1) + "index.html");
  const route = resolveRoute(path);
  const url = absoluteUrl(path);
  assert.ok(html.includes('<html lang="' + route.language + '">'), path);
  const main = html.match(/<main\b[^>]*>(.+?)<\/main>/s)?.[1];
  assert.ok(main, path);
  // Home uses the primary navigation for Projects, without a second link in the intro.
  const links = route.page === "home" ? html.match(/<nav\b[^>]*>(.+?)<\/nav>/s)?.[1] : main;
  if (route.page === "home") assert.doesNotMatch(main, /\bprojects-link\b/, path);
  for (const basePath of [PRIMARY_PAGE_PATHS.home, PRIMARY_PAGE_PATHS.projects]) {
    const target = getLocalizedPath(basePath, route.language);
    if (target !== path) assert.ok(links?.includes('href="' + target + '"'), path + " needs a link to " + target);
  }
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  assert.doesNotMatch(html, /<meta [^>]*noindex/i, path);
  assert.match(html, /<title>[^<]+<\/title>/, path);
  assert.match(html, /<meta name="description" content="[^"]+"/, path);
  assert.deepEqual(html.match(/<link rel="canonical" href="[^"]+"/g), ['<link rel="canonical" href="' + url + '"'], path);
  const alternates = Array.from(html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi),
    ([, code, href]) => [code, href]);
  const expected = getRouteLanguageLinks(route).map(({ code, href }) => [code, absoluteUrl(href)]);
  assert.deepEqual(alternates, [...expected, ["x-default", absoluteUrl(route.basePath)]], path);
  const json = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s);
  const graph = JSON.parse(json[1])["@graph"];
  const person = graph.find((item) => item["@type"] === "Person");
  const page = graph.find((item) => item.url === url && item.inLanguage === route.language);
  assert.ok(page && person.jobTitle, path);
  for (const { href } of PROFILE_LINKS) {
    assert.ok(person.sameAs.includes(href) && html.includes('href="' + href + '"'), path);
  }
  for (const name of ["title", "description", "image"]) {
    assert.ok(html.includes('name="twitter:' + name + '"') && html.includes('property="og:' + name + '"'), path);
  }
  if (route.page === "publications") {
    const entries = page.mainEntity.itemListElement;
    assert.equal(entries.length, PUBLICATIONS.length, path);
    PUBLICATIONS.forEach(({ title, url }, index) => {
      const localizedTitle = title[route.language];
      assert.ok(localizedTitle && main.includes(`<h2>${localizedTitle}</h2>`), path);
      assert.equal(entries[index].item.name, localizedTitle, path);
      assert.equal(entries[index].item.url, url, path);
      assert.ok(main.includes(`href="${url}"`), path);
    });
  }
  if (route.project) {
    assert.ok(html.includes('<p class="case-study-summary">') && html.includes('rel="author"'), path);
    assert.equal(page.author["@id"], person["@id"], path);
    assert.equal(page.dateModified, route.updated, path);
    assert.ok(html.includes('<time dateTime="' + route.updated + '"'), path);
    assert.ok(xml.includes("<loc>" + url + "</loc><lastmod>" + route.updated + "</lastmod>"), path);
  }
  for (const [, href] of html.matchAll(/<a\b[^>]* href="(\/[^"]*)"/g)) {
    assert.ok(paths.includes(href), path + " links to an unknown page " + href);
  }
}
console.log("Verified " + paths.length + " static pages, metadata, translations, internal links and sitemap.");
