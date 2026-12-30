import { PROJECTS_CONTENT, PUBLICATIONS } from "./content.js";
import { getPageMetadata } from "./pageMetadata.js";
import { getProjectImage } from "./projectMedia.js";
import { getLocalizedPath, getProjectInfoPath, getRouteLanguageLinks, PRIMARY_PAGE_PATHS, resolveRoute } from "./routes.js";
import { LANGUAGE_OPTIONS, PROFILE, PROFILE_LINKS, translations } from "./siteData.js";

export const SITE_ORIGIN = "https://marton.top";
export const absoluteUrl = (path) => new URL(path, SITE_ORIGIN).href;

function breadcrumbs(route) {
  const local = (path) => resolveRoute(getLocalizedPath(path, route.language));
  const trail = [local(PRIMARY_PAGE_PATHS.home)];
  if (route.project || route.video || route.page === "publications") trail.push(local(PRIMARY_PAGE_PATHS.projects));
  if (route.video) trail.push(resolveRoute(getProjectInfoPath("ti-nspire-cxii-custom-keyboard-remap", route.language)));
  trail.push(route);
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ path, heading }, index) => ({
      "@type": "ListItem", position: index + 1, name: heading, item: absoluteUrl(path),
    })),
  };
}

function structuredData(route, { title, description, url }) {
  const { page, language, project, video } = route;
  const person = {
    "@type": "Person",
    "@id": absoluteUrl(PRIMARY_PAGE_PATHS.whoami + "#person"),
    name: PROFILE.name,
    url: absoluteUrl(PRIMARY_PAGE_PATHS.whoami),
    jobTitle: translations[language].jobTitle,
    sameAs: PROFILE_LINKS.map(({ href }) => href),
  };
  const website = {
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: PROFILE.name,
    url: absoluteUrl("/"),
    inLanguage: LANGUAGE_OPTIONS.map(({ code }) => code),
    author: { "@id": person["@id"] },
  };
  const webpage = {
    "@type": { whoami: "ProfilePage", projects: "CollectionPage", publications: "CollectionPage" }[page] ?? "WebPage",
    "@id": url + "#webpage",
    url, name: title, description,
    inLanguage: language,
    isPartOf: { "@id": website["@id"] },
  };
  if (page !== "home") webpage.breadcrumb = breadcrumbs(route);
  if (page === "home") webpage.about = { "@id": person["@id"] };
  if (page === "whoami") {
    person.image = absoluteUrl(PROFILE.profileImage);
    webpage.mainEntity = { "@id": person["@id"] };
  }
  if (page === "projects") {
    webpage.mainEntity = {
      "@type": "ItemList",
      itemListElement: PROJECTS_CONTENT.map((item, index) => ({
        "@type": "ListItem", position: index + 1, name: item.translations[language].title,
        url: absoluteUrl(getProjectInfoPath(item.id, language)),
      })),
    };
  }
  if (page === "publications") {
    webpage.mainEntity = {
      "@type": "ItemList",
      itemListElement: PUBLICATIONS.map(({ title, description, url }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: title[language],
          alternateName: language === "en" ? undefined : title.en,
          description: description[language],
          inLanguage: "en",
          author: { "@id": person["@id"] },
          url,
        },
      })),
    };
  }
  if (project) {
    webpage.author = { "@id": person["@id"] };
    webpage.dateModified = route.updated;
    webpage.mainEntity = {
      "@type": "SoftwareSourceCode",
      name: route.heading,
      url,
      author: { "@id": person["@id"] },
      codeRepository: project.links.github,
      image: route.media.map(({ src }) => absoluteUrl(getProjectImage(src).src)),
    };
  }
  if (video) {
    webpage.mainEntity = {
      "@type": "VideoObject",
      name: route.heading,
      description,
      thumbnailUrl: absoluteUrl(route.image),
      contentUrl: absoluteUrl(video.src),
      uploadDate: video.uploadDate,
      duration: video.duration,
    };
  }
  return { "@context": "https://schema.org", "@graph": [website, person, webpage] };
}

export function getPageHead(route) {
  const { title, description } = getPageMetadata(route);
  const url = absoluteUrl(route.path);
  const image = route.media?.[0].src ?? route.image ?? {
    whoami: PROFILE.profileImage,
    projects: PROJECTS_CONTENT[0].image.src,
  }[route.page] ?? "/hero-mountain.webp";
  const alternates = getRouteLanguageLinks(route).map(({ code, href }) => ({ code, href: absoluteUrl(href) }));
  alternates.push({ code: "x-default", href: absoluteUrl(route.basePath) });
  return {
    url, title, alternates,
    meta: {
      description, "twitter:card": "summary_large_image",
      "twitter:title": title, "twitter:description": description, "twitter:image": absoluteUrl(image),
    },
    properties: {
      "og:title": title, "og:description": description, "og:url": url, "og:type": "website",
      "og:site_name": PROFILE.name, "og:image": absoluteUrl(image),
    },
    json: JSON.stringify(structuredData(route, { title, description, url })).replaceAll("<", "\\u003c"),
  };
}

// The static document already has these tags. Keep them in sync on client navigation.
export function updatePageHead(route) {
  const canonical = document.head.querySelector('link[rel="canonical"]');
  if (canonical.href === absoluteUrl(route.path)) return;
  const head = getPageHead(route);
  document.documentElement.lang = route.language;
  document.title = head.title;
  canonical.href = head.url;
  for (const { code, href } of head.alternates) {
    document.head.querySelector('link[rel="alternate"][hreflang="' + code + '"]').href = href;
  }
  for (const [key, value] of Object.entries(head.meta)) {
    document.head.querySelector('meta[name="' + key + '"]').content = value;
  }
  for (const [key, value] of Object.entries(head.properties)) {
    document.head.querySelector('meta[property="' + key + '"]').content = value;
  }
  document.head.querySelector('script[type="application/ld+json"]').textContent = head.json;
}
