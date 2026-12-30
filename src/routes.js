import { PROJECTS_CONTENT } from "./content.js";
import { getProjectUpdated } from "./projectOverviews.js";
import { KEYBOARD_DEMO_PATH, KEYBOARD_DEMO_POSTER, KEYBOARD_DEMO_VIDEO } from "./projectMedia.js";
import { LANGUAGE_OPTIONS, PROFILE, translations } from "./siteData.js";
import { localizedUi } from "./localizedUi.js";

export const PRIMARY_PAGE_PATHS = {
  home: "/",
  projects: "/projects/",
  publications: "/publications/",
  experience: "/experience/",
  whoami: "/who-am-i/",
};

const aliases = {
  "/projects/osearch/": "/projects/secusearch/",
  "/about/marton-vegh/": "/who-am-i/",
  "/services/frontend-react-development/": "/projects/",
  "/services/python-automation-analysis/": "/projects/",
  "/services/education-software-tools/": "/projects/",
};

const caseStudies = {
  "macro-deck": {
    compact: true,
    download: "download/v2.2.0/MacroDeck-v2.2.0-windows-x64.zip",
  },
  keyweft: { compact: true, download: "latest/download/KeyWeft.exe" },
  clockr: {
    compact: true,
    download: "download/v4.0.3/ClockR-4.0.3-windows.zip",
    media: [{
      src: "/projects/clockr-compact.png", width: 400, height: 620,
      alt: "ClockR in compact mode showing the timer and recent entries",
      altTranslations: {
        es: "ClockR en modo compacto con el temporizador y las entradas recientes",
        fr: "ClockR en mode compact avec le minuteur et les dernières entrées",
        de: "ClockR in der kompakten Ansicht mit Timer und letzten Einträgen",
        hu: "A ClockR kompakt nézete időzítővel és a legutóbbi bejegyzésekkel",
      },
    }],
  },
  secusearch: { compact: true, download: "latest/download/Fieldnote.exe" },
  dartvision: {},
  "macro-recorder-plus": { id: "macro-recorder" },
  "marvella-design": {},
  calendar: { path: "homework-calendar", id: "homework-calendar" },
  "chess-anki-maker": {
    media: [{ src: "/projects/chess-anki-maker.png", width: 1127, height: 1088, alt: "Chess Anki Maker board editor showing the initial chess position" }],
  },
  habitro: {},
  "handwriting-pipeline": {
    path: "handwriting-formatting-pipeline",
    id: "handwriting",
    media: [
      {
        src: "/projects/handwriting-before.png", width: 1326, height: 984,
        alt: "Generated handwriting before printable page formatting",
        altTranslations: {
          es: "Escritura manuscrita generada antes de formatear la página para imprimir",
          fr: "Écriture manuscrite générée avant la mise en page pour impression",
          de: "Erzeugte Handschrift vor der Druckformatierung",
          hu: "Generált kézírás nyomtatási formázás előtt",
        },
      },
      {
        src: "/projects/handwriting-after.png", width: 901, height: 1266,
        alt: "Generated handwriting arranged on a lined printable page",
        altTranslations: {
          es: "Escritura manuscrita generada en una página pautada lista para imprimir",
          fr: "Écriture manuscrite générée sur une page lignée prête à imprimer",
          de: "Erzeugte Handschrift auf einer linierten Druckseite",
          hu: "Generált kézírás vonalazott, nyomtatható oldalon",
        },
      },
    ],
  },
  "ti-nspire-cxii-custom-keyboard-remap": {
    path: "ti-nspire-keyboard-remap",
    id: "keyboard-remap",
    media: [
      { src: KEYBOARD_DEMO_POSTER, width: 892, height: 652, demoPath: KEYBOARD_DEMO_PATH },
      {
        src: "/projects/ti-nspire-remap-terminal.png", width: 950, height: 1092,
        alt: "TI-Nspire keyboard remap probe and install menu",
        altTranslations: {
          es: "Menú de comprobación e instalación de la reasignación de teclas en la TI-Nspire",
          fr: "Menu de vérification et d’installation du remappage sur la TI-Nspire",
          de: "Prüf- und Installationsmenü für die Tastenbelegung des TI-Nspire",
          hu: "A TI-Nspire billentyűkiosztás ellenőrző- és telepítőmenüje",
        },
      },
    ],
  },
};

const projectPages = Object.fromEntries(PROJECTS_CONTENT.map((project) => {
  const options = caseStudies[project.id];
  const basePath = `/projects/${options.path ?? project.id}/`;
  return [project.id, {
    id: `case-study-${options.id ?? project.id}`,
    basePath,
    page: "case-study",
    project,
    updated: getProjectUpdated(project.id),
    media: options.media ?? [project.image],
    compact: options.compact,
    windowsDownload: options.download && `${project.links.github}/releases/${options.download}`,
  }];
}));

const pagesByPath = Object.fromEntries([
  ...Object.entries(PRIMARY_PAGE_PATHS).map(([page, basePath]) => [basePath, { page, basePath }]),
  ...Object.values(projectPages).map((route) => [route.basePath, route]),
  ["/privacy/", { page: "privacy", basePath: "/privacy/" }],
  [KEYBOARD_DEMO_PATH, {
    page: "video", basePath: KEYBOARD_DEMO_PATH,
    image: KEYBOARD_DEMO_POSTER,
    video: { src: KEYBOARD_DEMO_VIDEO, width: 892, height: 652, uploadDate: "2026-11-27", duration: "PT4.4S" },
  }],
]);

export function normalizePath(pathname = "/") {
  const clean = pathname.split(/[?#]/, 1)[0].trim().replace(/\/{2,}/g, "/").replace(/\/index\.html$/i, "/") || "/";
  return clean.endsWith("/") ? clean : `${clean}/`;
}

function localizePath(basePath, language) {
  return language === "en" ? basePath : `/${language}${basePath}`;
}

export function resolveRoute(pathname) {
  const path = normalizePath(pathname);
  const prefix = path.split("/")[1];
  const language = LANGUAGE_OPTIONS.some(({ code }) => code === prefix) ? prefix : "en";
  const basePath = prefix === language && prefix
    ? normalizePath(path.slice(prefix.length + 1))
    : path;
  const route = pagesByPath[aliases[basePath] ?? basePath] ?? pagesByPath["/"];
  const copy = translations[language];
  const ui = localizedUi[language];
  const heading = route.project?.translations[language].title
    ?? { home: PROFILE.name, projects: copy.projectsTitle, publications: copy.publications, experience: copy.experienceTitle, whoami: copy.whoAmITitle, privacy: ui.privacy.heading, video: ui.demo.heading }[route.page];
  return { ...route, language, heading, path: localizePath(route.basePath, language) };
}

export function getLocalizedPath(path, language) {
  return localizePath(resolveRoute(path).basePath, language);
}

export function getProjectInfoPath(projectId, language) {
  return localizePath(projectPages[projectId].basePath, language);
}

export function getRouteLanguageLinks(route) {
  return LANGUAGE_OPTIONS.map((option) => ({ ...option, href: localizePath(route.basePath, option.code) }));
}

export function getPagePaths() {
  return LANGUAGE_OPTIONS.flatMap(({ code }) =>
    Object.keys(pagesByPath).map((basePath) => localizePath(basePath, code))
  );
}

export function getPageRedirects() {
  return LANGUAGE_OPTIONS.flatMap(({ code }) =>
    Object.entries(aliases).map(([from, to]) => [localizePath(from, code), localizePath(to, code)])
  );
}
