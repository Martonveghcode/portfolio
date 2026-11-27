import { EXPERIENCE_CONTENT, PROJECTS_CONTENT } from "./content.js";
import { getLocalizedCaseStudy, getLocalizedCaseStudyIntro } from "./caseStudyTranslations.js";
import { LANGUAGE_OPTIONS, PROFILE, STACK, translations } from "./siteData.js";
import { WHO_AM_I_CONTENT } from "./WHO_AM_I_CONTENT.js";
import { GALLERY_IMAGE_SIZES, KEYBOARD_DEMO_POSTER, KEYBOARD_DEMO_VIDEO, getProjectImage } from "./projectMedia.js";

export const DEFAULT_SITE_URL = "https://marton.top";

export const PRIMARY_PAGE_PATHS = {
  home: "/",
  projects: "/projects/",
  experience: "/experience/",
  whoami: "/who-am-i/",
};

export const SITE_FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects/", label: "Projects" },
  { href: "/about/marton-vegh/", label: "About" },
  { href: "/experience/", label: "Experience" },
  { href: "/who-am-i/", label: "Who Am I" },
  { href: "/privacy/", label: "Privacy" },
];

const FEATURED_PROJECT_PATHS = [
  "/projects/dartvision/",
  "/projects/chess-anki-maker/",
  "/projects/macro-recorder-plus/",
  "/projects/homework-calendar/",
];

const LOCALIZED_LANDING_METADATA = {
  es: {
    home: ["Marton Vegh | Desarrollador de software", "Portafolio de Marton Vegh en Mallorca. Proyectos de desarrollo web, automatización en Python y análisis cuantitativo."],
    projects: ["Proyectos de software | Marton Vegh", "Casos prácticos de desarrollo web, automatización, visión artificial y herramientas educativas creadas por Marton Vegh."],
  },
  fr: {
    home: ["Marton Vegh | Développeur logiciel", "Portfolio de Marton Vegh, développeur à Majorque. Projets web, automatisation en Python et analyse quantitative."],
    projects: ["Projets logiciels | Marton Vegh", "Études de cas sur le développement web, l’automatisation, la vision par ordinateur et les outils éducatifs de Marton Vegh."],
  },
  de: {
    home: ["Marton Vegh | Softwareentwickler", "Portfolio von Marton Vegh auf Mallorca mit Projekten zu Webentwicklung, Python-Automatisierung und quantitativer Analyse."],
    projects: ["Softwareprojekte | Marton Vegh", "Fallstudien zu Webentwicklung, Automatisierung, Computer Vision und Lernsoftware von Marton Vegh."],
  },
  hu: {
    home: ["Marton Vegh | Szoftverfejlesztő", "Marton Vegh mallorcai szoftverfejlesztő portfóliója. Webfejlesztés, Python-automatizálás és kvantitatív elemzés."],
    projects: ["Szoftverprojektek | Marton Vegh", "Esettanulmányok webfejlesztésről, automatizálásról, gépi látásról és oktatási szoftverekről Marton Vegh portfóliójában."],
  },
};

const projectById = Object.fromEntries(PROJECTS_CONTENT.map((project) => [project.id, project]));

const BASE_PERSON_SCHEMA = {
  "@type": "Person",
  name: PROFILE.name,
  email: PROFILE.email,
  jobTitle: "Developer",
  image: "/profile/marton-vegh-portrait.jpg",
  homeLocation: {
    "@type": "Place",
    name: PROFILE.location,
  },
  knowsAbout: [
    ...STACK.core,
    ...STACK.learning,
    "Automation",
    "Quantitative finance",
    "Education software",
    "Portfolio analysis",
  ],
  sameAs: [
    PROFILE.githubUrl,
    PROFILE.instagramUrl,
    "https://orcid.org/0009-0004-2687-8812",
  ],
};

function getProjectTitle(projectId) {
  return projectById[projectId]?.translations?.en?.title ?? projectId;
}

function getProjectRepo(projectId) {
  return projectById[projectId]?.links?.github ?? "";
}

function getProjectTech(projectId) {
  return projectById[projectId]?.tech ?? [];
}

const ROUTE_DEFINITIONS = [
  {
    id: "home",
    path: "/",
    page: "home",
    type: "website",
    title: "Marton Vegh | Software Developer Portfolio",
    description:
      "Marton Vegh is a software developer based in Mallorca. Explore projects in React, Python automation, computer vision, and quantitative analysis.",
    image: "/profile/marton-vegh-portrait.jpg",
    hiddenHeading: "Portfolio Marton: frontend, Python, and quantitative project portfolio",
    hiddenParagraphs: [
      "Portfolio Marton is the personal portfolio site of Marton Vegh, a developer based in Mallorca, Spain. The work shown here focuses on practical software projects in React, JavaScript, Python, automation, and quantitative analysis.",
      "The project case studies explain the problems behind each build, the tools used, and the decisions that shaped the result. They range from student planning and daily learning tools to document automation and portfolio analysis.",
    ],
    relatedPaths: [
      ...FEATURED_PROJECT_PATHS,
      "/services/frontend-react-development/",
      "/services/python-automation-analysis/",
      "/services/education-software-tools/",
      "/projects/marvella-design/",
      "/projects/portfolio-analytics-tool/",
      "/about/marton-vegh/",
    ],
  },
  {
    id: "projects",
    path: "/projects/",
    page: "projects",
    type: "collection",
    title: "Software Projects & Case Studies | Marton Vegh",
    description:
      "Browse selected software projects by Marton Vegh, including React education tools, Python analysis workflows, and automation-focused experiments.",
    image: "/projects/homework-calendar-dashboard.png",
    hiddenHeading: "Selected software projects and case studies by Marton Vegh",
    hiddenParagraphs: [
      "This collection spans frontend development, automation, data analysis, and education-focused tooling. Each case study expands on the problem, implementation choices, and practical use of the project beyond the summary shown in the gallery.",
      "The React work concentrates on clear, state-driven interfaces for recurring tasks. The Python projects cover document pipelines, individualized learning records, and quantitative portfolio analysis, with an emphasis on replacing repetitive work with maintainable workflows.",
    ],
    relatedPaths: [
      "/projects/dartvision/",
      "/projects/ti-nspire-keyboard-remap/",
      "/projects/handwriting-formatting-pipeline/",
      "/projects/chess-anki-maker/",
      "/projects/portfolio-analytics-tool/",
      "/projects/macro-recorder-plus/",
      "/projects/marvella-design/",
      "/projects/habitro/",
      "/projects/homework-calendar/",
    ],
  },
  {
    id: "experience",
    path: "/experience/",
    page: "experience",
    type: "webpage",
    title: "Work & Volunteer Experience | Marton Vegh",
    description:
      "Explore Marton Vegh’s internship and volunteer experience in client coordination, event logistics, administrative work, and team support.",
    image: "/profile/marton-vegh-canoe-sprint.jpg",
    hiddenHeading: "Experience background in coordination, logistics, and operational support",
    hiddenParagraphs: [
      "The experience page documents hands-on work in client coordination, event logistics, volunteer support, team support, and operational workflow contexts. These roles complement the project work by showing experience with practical execution, communication, and organization.",
      "The timeline includes volunteer work at Casal de s'Escorxador supporting older adults with dementia, plus internships at Budapest Design Apartments and Real Club Nautico de Palma covering administrative workflows, client-facing coordination, racing-team support, and on-site logistics.",
    ],
    relatedPaths: ["/about/marton-vegh/", "/projects/", "/"],
  },
  {
    id: "whoami",
    path: "/who-am-i/",
    page: "whoami",
    type: "profile",
    title: "Who Is Marton Vegh? | Education, Interests & Sport",
    description:
      "Profile page for Marton Vegh covering education, languages, sports achievements, interests, and personal background behind the portfolio.",
    image: "/profile/marton-vegh-portrait.jpg",
    hiddenHeading: "Background profile for Marton Vegh",
    hiddenParagraphs: [
      "This profile page covers the person behind Portfolio Marton: education history, languages, interests, reading and art preferences, and long-term sports background. It gives context for the portfolio by connecting the work to firsthand interests in mathematics, finance, programming, sports, books, and politics.",
      "Marton Vegh is a multilingual developer based in Mallorca, Spain. The background shown here includes formal study, practical experimentation with software, and competitive canoe sprint experience with regional and national results.",
    ],
    relatedPaths: ["/about/marton-vegh/", "/experience/", "/projects/"],
  },
  {
    id: "profile",
    path: "/about/marton-vegh/",
    page: "profile",
    type: "profile",
    title: "About Marton Vegh | Multilingual Developer Portfolio",
    description:
      "Professional profile of Marton Vegh, a multilingual developer in Mallorca building practical software with React, Python, JavaScript, C, and C++.",
    image: "/profile/marton-vegh-portrait.jpg",
    hiddenHeading: "About Marton Vegh",
    hiddenParagraphs: [
      "Marton Vegh is a developer based in Mallorca, Spain. He builds practical software with React, JavaScript, Python, C, and C++, focusing on automation, education tools, and quantitative finance.",
      "His independent work includes a student calendar, an individualized learning system, a handwriting-formatting pipeline, and a portfolio analytics tool. Across these projects he handles problem definition, implementation, testing, and documentation.",
      "He studies in an international environment and works across Hungarian, English, Spanish, French, and Catalan. GitHub, project case studies, and the experience timeline provide the supporting record for this professional profile.",
    ],
    relatedPaths: ["/who-am-i/", "/projects/", "/experience/"],
  },
  {
    id: "privacy",
    path: "/privacy/",
    page: "privacy",
    type: "webpage",
    title: "Privacy and Cookies | Portfolio Marton",
    description:
      "Privacy and cookie information for Portfolio Marton, including contact form data, cookie consent records, local preferences, and external profile links.",
    image: "/profile/marton-vegh-portrait.jpg",
    hiddenHeading: "Privacy and cookie information for Portfolio Marton",
    hiddenParagraphs: [
      "Portfolio Marton uses a small amount of data to keep the site functional, remember basic preferences, and receive messages through the contact form.",
      "The cookie preference banner records whether a visitor accepted or declined preferences, along with basic browser and page context needed to store that choice. The contact form collects the name, email address, and message a visitor submits.",
      "The site also links to external services such as GitHub, ORCID, Google Docs, Gmail, and project repositories. Those services have their own privacy practices when opened.",
    ],
    relatedPaths: ["/about/marton-vegh/", "/projects/", "/"],
  },
  {
    id: "service-frontend",
    path: "/services/frontend-react-development/",
    page: "service",
    type: "collection",
    title: "React & JavaScript Projects | Marton Vegh",
    description:
      "See how Marton Vegh used React to build a school calendar with Google Calendar integration and a multilingual web-design site with a client portal.",
    image: "/projects/homework-calendar-dashboard.png",
    hiddenHeading: "Frontend projects built with React and JavaScript",
    hiddenParagraphs: [
      "My React projects tackle two different interface problems. Homework Calendar turns a recurring school timetable into class, test, and homework events for Google Calendar. Its interface keeps the timetable, event type, and date selection in one workflow.",
      "Marvella Design is my first web design startup project. Its pricing page puts three one-time packages side by side, and a Firebase-backed portal gives clients a separate place to sign in.",
      "The public site supports five languages. It keeps package scope and pricing visible on mobile, with hosting and maintenance shown as separate options.",
    ],
    relatedPaths: ["/projects/homework-calendar/", "/projects/marvella-design/", "/projects/"],
  },
  {
    id: "service-python",
    path: "/services/python-automation-analysis/",
    page: "service",
    type: "service",
    title: "Python Automation & Analysis Projects | Marton Vegh",
    description:
      "Python portfolio page featuring automation workflows, document pipelines, portfolio analytics, and data-focused project work by Marton Vegh.",
    image: "/projects/portfolio-analytics-tool.png",
    hiddenHeading: "Python automation and analytics portfolio",
    hiddenParagraphs: [
      "The Python work covers automation, analysis, and workflow tooling. These projects use reusable components to structure data, reduce repetitive processing, and turn technical output into information that is easier to act on.",
      "The Handwriting generation pipeline extends an existing handwriting-generation workflow with formatting, print preparation, limited Unicode-to-ASCII support, and training-data utilities. Portfolio Analytics Tool focuses on financial analysis, using market data and portfolio metrics to examine performance, drawdowns, and efficient-frontier scenarios.",
      "Together, these projects show two sides of the same Python skill set: operational tooling for documents and training workflows, and analytical tooling for finance and decision support. Each related case-study page adds context about the constraints, process, and technical stack involved.",
    ],
    relatedPaths: [
      "/projects/handwriting-formatting-pipeline/",
      "/projects/portfolio-analytics-tool/",
      "/projects/",
    ],
  },
  {
    id: "service-education",
    path: "/services/education-software-tools/",
    page: "service",
    type: "service",
    title: "Education Software & Learning Tools | Marton Vegh",
    description:
      "Explore three tools for school planning and practice: Homework Calendar, Habitro’s SQLite practice history, and Chess Anki Maker’s interactive decks.",
    image: "/projects/habitro.png",
    hiddenHeading: "Education software and student tool portfolio",
    hiddenParagraphs: [
      "Homework Calendar starts with a recurring school timetable and turns it into events in Google Calendar. Lessons can repeat while homework and test reminders remain separate, so a change to one assignment does not require rebuilding the timetable.",
      "Habitro addresses what happens during study time. It records attempts by exercise type in SQLite, builds small practice batches, and reveals solutions on demand. Its case study uses derivative exercises to show how the history feeds a daily practice session.",
      "Chess Anki Maker turns a set of board positions into a reusable deck. Its editor records moves and annotations, and an interactive card can validate the next move and animate the opponent’s response. The exported .apkg contains the deck and the note type Anki needs to run it.",
    ],
    relatedPaths: ["/projects/homework-calendar/", "/projects/chess-anki-maker/", "/projects/habitro/", "/projects/"],
  },
  {
    id: "case-study-dartvision",
    path: "/projects/dartvision/",
    page: "case-study",
    type: "case-study",
    title: "DartVision | Dart Scoring with a €25 Camera",
    description: "A Windows dart-scoring prototype built around a €25 RTSP camera and OpenCV, with automatic 301/501 scoring and individual manual corrections.",
    image: "/projects/dartvision.png",
    media: [{
      src: "/projects/dartvision.png",
      alt: "DartVision interface with three detected darts and 267 points remaining",
      width: 1225,
      height: 825,
      caption: "A real three-dart visit: single 3, single 11 and single 20 take the score from 301 to 267. The board preview labels each detected dart.",
    }],
    hiddenHeading: getProjectTitle("dartvision"),
    hiddenParagraphs: [
      "DartVision turns an RTSP camera feed into a single-player 301/501 scoring interface. OpenCV detects bright markers and supported dart shafts, while calibrated board geometry maps estimated contacts to scoring regions.",
      "The app keeps three permanent throw slots through temporary occlusion and allows individual manual corrections. Empty-board checks, bounded pose correction, and wire-ambiguity review help control uncertain estimates.",
      "This is a setup-specific prototype. It needs a fixed camera, stable lighting, marked darts, local board calibration, and a compatible empirical contact profile for automatic scoring. Independent physical accuracy has not been established.",
    ],
    relatedPaths: ["/projects/", "/services/python-automation-analysis/"],
    repo: getProjectRepo("dartvision"),
    tech: getProjectTech("dartvision"),
    caseStudy: {
      facts: [
        { label: "Platform", value: "Windows desktop · Python and OpenCV" },
        { label: "Game modes", value: "Single-player 301/501 · double-out" },
        { label: "Input", value: "RTSP camera · marked darts" },
      ],
      sections: [
        {
          title: "Following a three-dart visit",
          paragraphs: ["The aim is to keep the score beside the live board view while the player throws. Each detected dart occupies a permanent slot, so a later dart hiding an earlier one does not erase its score. The interface tracks the remaining total, supports double-out, and starts the next visit after removal."],
        },
        {
          title: "Connecting camera evidence to board regions",
          paragraphs: ["OpenCV compares frames with a verified empty-board reference, looks for bright tape markers and supported shaft or flight evidence, and estimates contact positions in calibrated board coordinates. A compatible empirical contact profile refines those estimates; temporal agreement and wire checks determine when a score can be accepted automatically.", "The camera view must stay aligned with the measured board. Small motion can be corrected within bounds, while larger changes require an explicitly verified reference or fresh calibration. The detector checks that the board is empty before establishing a new playing baseline."],
        },
        {
          title: "Keeping uncertain scores editable",
          paragraphs: ["Players can correct individual throws, enter invisible misses, and continue scoring manually when camera checks need attention. Local reports retain the supporting images and decisions for later review.", "The public repository includes setup instructions and tests. Camera credentials, personal captures, and trained profiles remain local. Detection was developed for one camera, lighting, and marked-dart setup; independent physical scoring accuracy and reliability on other setups remain unvalidated."],
        },
      ],
    },
  },
  {
    id: "case-study-keyboard-remap",
    path: "/projects/ti-nspire-keyboard-remap/",
    page: "case-study",
    type: "case-study",
    title: "TI-Nspire CX II QWERTY Remap | Marton Vegh",
    description:
      "A C and Ndless project that gives the TI-Nspire CX II CAS a QWERTY-style alphabet layout by rewriting selected OS key events in memory.",
    image: KEYBOARD_DEMO_POSTER,
    media: [
      {
        src: KEYBOARD_DEMO_POSTER,
        videoSrc: KEYBOARD_DEMO_VIDEO,
        alt: "QWERTY keyboard remap typing in the TI-Nspire CX II emulator",
        width: 892,
        height: 652,
        caption: "The remap running in the calculator emulator: the physical alpha keys now produce a QWERTY-style sequence.",
      },
      {
        src: "/projects/ti-nspire-remap-terminal.png",
        alt: "TI-Nspire keyboard remap probe and install menu",
        width: 950,
        height: 1092,
        caption: "The probe and install screen checks the target OS before attaching the hook.",
      },
    ],
    hiddenHeading: getProjectTitle("ti-nspire-cxii-custom-keyboard-remap"),
    hiddenParagraphs: [
      "The TI-Nspire CX II CAS arranges its alphabet keys alphabetically, which is awkward for anyone who types by muscle memory on QWERTY. This project changes the characters delivered by those keys without changing the calculator's other input behavior.",
      "A resident Ndless hook intercepts the operating system event queue and rewrites only A-Z and a-z key events. Modifier combinations and non-letter keys pass through unchanged, and installation is gated by checks for the supported calculator OS and function fingerprint.",
      "The current build deliberately targets TI-Nspire CX II CAS OS 6.2.0.333. A probe mode prints the mapping on-device before installation, keeping the experiment testable and its compatibility limits explicit.",
    ],
    relatedPaths: ["/projects/", "/services/education-software-tools/"],
    repo: getProjectRepo("ti-nspire-cxii-custom-keyboard-remap"),
    tech: getProjectTech("ti-nspire-cxii-custom-keyboard-remap"),
    caseStudy: {
      facts: [
        { label: "Device", value: "TI-Nspire CX II CAS" },
        { label: "Target", value: "OS 6.2.0.333 with Ndless" },
        { label: "Scope", value: "Alphabetic key events only" },
      ],
      sections: [
        {
          title: "Remapping alphabetic input to QWERTY",
          paragraphs: [
            "The calculator's stock alpha layout follows its physical key order, not the keyboard layout most people already know. That is manageable for short variable names, but it becomes noticeably slow when entering commands or longer text.",
            "The remap keeps the hardware exactly as it is and changes the letter delivered to the active input field. The result feels familiar without replacing the rest of the calculator keyboard.",
          ],
        },
        {
          title: "Rewriting only letter events in the OS queue",
          paragraphs: [
            "The app attaches a resident hook to the OS event queue. It inspects alphabetic events, swaps the low ASCII byte through a small mapping table, and then hands control back to the operating system. Modifiers, non-letter keys, and the event's other data are left alone.",
            "Before installing, the app checks the calculator model, OS signature, and the expected first instructions at the hook location. Those checks keep a low-level edit tied to the one layout it was built and tested against.",
          ],
        },
        {
          title: "Limiting installation to OS 6.2.0.333",
          paragraphs: [
            "This is intentionally not advertised as a universal TI-Nspire patch. The current build supports the CX II CAS on OS 6.2.0.333, and a probe mode lets the mapping be checked on-screen before the hook is installed.",
          ],
        },
      ],
    },
  },
  {
    id: "case-study-macro-recorder",
    path: "/projects/macro-recorder-plus/",
    page: "case-study",
    type: "case-study",
    title: "Macro Recorder Plus | Windows Automation",
    description:
      "A Windows desktop macro editor built with Python and PySide6 for recording, refining, replaying, and exporting keyboard and mouse workflows.",
    image: "/projects/macro-recorder-plus.png",
    media: [
      {
        src: "/projects/macro-recorder-plus.png",
        alt: "Macro Recorder Plus editor showing a structured automation workflow",
        width: 1600,
        height: 950,
        caption: "Recorded and manual actions remain editable before playback or export.",
      },
    ],
    hiddenHeading: getProjectTitle("macro-recorder-plus"),
    hiddenParagraphs: [
      "Macro Recorder Plus records desktop keyboard and mouse input, but its main focus is what happens after recording: each event becomes an editable action in a structured workflow.",
      "The PySide6 interface supports recorded input alongside manual steps such as opening a URL, typing text, waiting, clicking an image, launching a program, and adding comments. Workflows can be replayed in the app or exported as Python scripts and optional Windows executables.",
      "Exported scripts include their runtime requirements and launcher files. Secret actions store an environment-variable name rather than a password, keeping credentials out of saved macro files.",
    ],
    relatedPaths: ["/projects/", "/services/python-automation-analysis/"],
    repo: getProjectRepo("macro-recorder-plus"),
    tech: getProjectTech("macro-recorder-plus"),
    caseStudy: {
      facts: [
        { label: "Platform", value: "Windows desktop" },
        { label: "Workflow", value: "Record, edit, replay, export" },
        { label: "Exports", value: "Python script or optional EXE" },
      ],
      sections: [
        {
          title: "Turning recorded input into editable actions",
          paragraphs: [
            "Raw mouse and keyboard events are rarely a finished automation. Timing needs adjustment, noisy actions need removing, and useful steps often need to be added by hand.",
            "Macro Recorder Plus turns the recording into a table of structured actions. Each row can be enabled, labelled, reordered, and edited; manual actions cover URLs, files, programs, typed text, waits, image clicks, and comments.",
          ],
        },
        {
          title: "Exporting workflows as Python scripts or executables",
          paragraphs: [
            "A workflow can be exported as a standalone Python script with its dependency list, asset folder, launcher, and run notes. An optional PyInstaller flow builds a Windows executable from the same export when a single-file handoff is more practical.",
            "The generated runner also accepts useful command-line controls such as playback speed, dry-run mode, and a starting action, so exported macros remain inspectable rather than becoming a black box.",
          ],
        },
        {
          title: "Keeping credentials out of saved macros",
          paragraphs: [
            "The Type Secret action saves only the name of an environment variable. The value is read at runtime, which avoids writing passwords directly into the macro file or generated script.",
          ],
        },
      ],
    },
  },
  {
    id: "case-study-marvella-design",
    path: "/projects/marvella-design/",
    page: "case-study",
    type: "case-study",
    title: "Marvella Design | Multilingual Web Design Startup",
    description:
      "Marvella Design is Marton Vegh's first startup concept: a responsive, multilingual web-design service with clear one-time packages and a Firebase client portal.",
    image: "/projects/marvella-design.png",
    media: [
      {
        src: "/projects/marvella-design.png",
        alt: "Marvella Design homepage with multilingual navigation and three website packages",
        width: 1672,
        height: 941,
        caption: "The responsive homepage brings the service tiers, pricing, language controls, and next step into one focused view.",
      },
    ],
    hiddenHeading: getProjectTitle("marvella-design"),
    hiddenParagraphs: [
      "Marvella Design began as my first startup idea: turning web design from an open-ended conversation into a clear service that small businesses can understand and compare.",
      "The React and Vite interface presents three one-time website packages, optional ongoing services, five language choices, light and dark themes, and a direct contact journey. A Firebase-powered client portal provides the foundation for authenticated customer access.",
      "The project combines the commercial decisions behind a service offer with the product work needed to make it responsive, multilingual, transparent, and usable across desktop and mobile screens.",
    ],
    relatedPaths: ["/projects/", "/services/frontend-react-development/"],
    repo: getProjectRepo("marvella-design"),
    live: projectById["marvella-design"]?.links?.live ?? "",
    tech: getProjectTech("marvella-design"),
    caseStudy: {
      facts: [
        { label: "Origin", value: "My first startup idea" },
        { label: "Offer", value: "Three one-time website packages" },
        { label: "Experience", value: "Five languages and a client portal" },
      ],
      sections: [
        {
          title: "Turning a first startup idea into a real service",
          paragraphs: [
            "Marvella Design started as my first attempt to shape a technical skill into a customer-facing business. The goal was to make professional websites approachable for small businesses through a focused offer, clear expectations, and a direct path to getting in touch.",
          ],
        },
        {
          title: "Making the offer easy to compare",
          paragraphs: [
            "Launch, Growth, and Partner packages place scope and one-time pricing side by side. Optional hosting, maintenance, website updates, and promotion services remain visible without obscuring the core offer, helping a potential client understand the differences before starting a conversation.",
          ],
        },
        {
          title: "Building for trust across languages and devices",
          paragraphs: [
            "The interface supports English, Spanish, French, German, and Hungarian, plus light and dark themes. Responsive layouts keep navigation, pricing, contact actions, and the Firebase-backed client portal usable from compact mobile screens through wide desktop displays.",
          ],
        },
      ],
    },
  },
  {
    id: "case-study-homework-calendar",
    path: "/projects/homework-calendar/",
    page: "case-study",
    type: "case-study",
    title: "Homework Calendar | School Planner in React",
    description:
      "A React scheduling tool that turns recurring lessons, tests, and homework into Google Calendar events without maintaining a second isolated planner.",
    image: "/projects/homework-calendar-dashboard.png",
    media: [
      {
        src: "/projects/homework-calendar-dashboard.png",
        alt: "Homework Calendar dashboard with recurring lessons and event controls",
        width: 1505,
        height: 940,
        caption: "A lesson, weekly slot, event type, and notes come together in one calendar-export flow.",
      },
    ],
    hiddenHeading: getProjectTitle("calendar"),
    hiddenParagraphs: [
      "Homework Calendar treats recurring lessons as the stable part of a student's schedule. Each lesson keeps its weekly slots, so a class, test, or homework item can be created from information that is already structured.",
      "The React interface combines the selected lesson, date, event type, topic, and notes in one view, then sends the finished event to Google Calendar. It uses an existing calendar as the destination instead of asking the student to maintain another planner.",
      "Google Calendar access is configured explicitly through a user's own OAuth client and API key. Appearance settings are stored separately, keeping the scheduling workflow focused while still allowing the interface to be personalized.",
    ],
    relatedPaths: [
      "/services/frontend-react-development/",
      "/services/education-software-tools/",
      "/projects/",
    ],
    repo: getProjectRepo("calendar"),
    tech: getProjectTech("calendar"),
    caseStudy: {
      facts: [
        { label: "Interface", value: "React single-page app" },
        { label: "Calendar", value: "Google Calendar API" },
        { label: "Event types", value: "Class, test, homework" },
      ],
      sections: [
        {
          title: "Using Google Calendar as the final destination",
          paragraphs: [
            "Schoolwork often ends up split between a timetable, a homework list, and a calendar. Homework Calendar keeps the recurring timetable as its source material, then uses Google Calendar as the final place for dated events.",
            "That choice keeps the app focused: it prepares a well-structured event rather than trying to replace the rest of a student's planning system.",
          ],
        },
        {
          title: "Building events from recurring lesson data",
          paragraphs: [
            "Lessons store their regular weekly slots. To create an event, the student chooses a lesson and date, marks it as a class, test, or homework item, and adds the topic and notes. The relevant context stays visible beside the lesson list before anything is sent.",
            "The interface is state-driven, so changing the lesson or event type updates the same compact workflow instead of opening a chain of separate forms.",
          ],
        },
        {
          title: "Handling OAuth and saved preferences",
          paragraphs: [
            "Calendar access uses the student's own Google Cloud OAuth client and API key. Setup is a deliberate first-run step, while connection details and appearance preferences can be remembered for later sessions.",
          ],
        },
      ],
    },
  },
  {
    id: "case-study-handwriting",
    path: "/projects/handwriting-formatting-pipeline/",
    page: "case-study",
    type: "case-study",
    title: "Handwriting Generation & Print Formatting | Marton Vegh",
    description:
      "A modernized Python handwriting-synthesis pipeline for Ubuntu 24.04 that accelerates line generation and export while adding training-data and printable-PDF tools.",
    image: "/projects/handwriting-formatting-pipeline.png",
    media: [
      {
        src: "/projects/handwriting-before.png",
        alt: "Generated handwriting before printable page formatting",
        width: 1326,
        height: 984,
        caption: "Synthesis output before page formatting: the handwriting is present, but it is not yet laid out as a printable sheet.",
      },
      {
        src: "/projects/handwriting-after.png",
        alt: "Generated handwriting arranged on a lined printable page",
        width: 901,
        height: 1266,
        caption: "The same text after spacing, line placement, and printable-page formatting.",
      },
    ],
    hiddenHeading: getProjectTitle("handwriting-pipeline"),
    hiddenParagraphs: [
      "The Handwriting generation pipeline extends Tom Haines's My Text in Your Handwriting project with the surrounding tools needed to move from scanned samples to a printable result.",
      "The repository groups training-sheet preparation, scan cleanup, sample splitting, text formatting, limited Unicode-to-ASCII mapping, synthesis, and printable-page layout. Its modern-hst branch also ports the active HST and LET paths to Python 3 on Ubuntu 24.04.",
      "The optimized compositor reduced a validated page benchmark from 1.695 seconds to 0.190 seconds and peak memory from 1625 MiB to 362 MiB while preserving byte-for-byte output.",
    ],
    relatedPaths: [
      "/services/python-automation-analysis/",
      "/projects/portfolio-analytics-tool/",
      "/projects/",
    ],
    repo: getProjectRepo("handwriting-pipeline"),
    tech: getProjectTech("handwriting-pipeline"),
    caseStudy: {
      facts: [
        { label: "Upstream", value: "My Text in Your Handwriting" },
        { label: "Modern runtime", value: "Ubuntu 24.04 / Python 3" },
        { label: "Project type", value: "Optimized synthesis and workflow tools" },
        { label: "Use", value: "Personal, educational, and research" },
      ],
      sections: [
        {
          title: "Preparing samples and input text for synthesis",
          paragraphs: [
            "Scanned handwriting samples need cleaning and splitting before they can be used for training. The target text also has to stay within the character set represented by those samples.",
            "The repository keeps the sample-preparation and text-compatibility tools alongside the formatting pipeline so the same steps can be repeated for later documents.",
          ],
        },
        {
          title: "Formatting generated lines for print",
          paragraphs: [
            "The synthesis output contains the generated handwriting, but it is not yet a printable sheet. The formatting stage places those lines on a page and applies the spacing shown in the finished example.",
            "Text formatting also includes a limited mapping for accented characters that the ASCII-only upstream pipeline cannot represent directly. It is a practical compatibility layer, not full Unicode support.",
          ],
        },
        {
          title: "Modernizing and accelerating the upstream engine",
          paragraphs: [
            "The modern-hst branch ports the active HST and LET code paths from Python 2 to Python 3 for Ubuntu 24.04. It adds active-pixel compositing, bounded allocation, cropped graph-cut workloads, OpenMP for suitable loops, and persistent PLY and texture caches.",
            "On a validated 5411 x 5168 synthetic page, total compositor time fell from 1.695 seconds to 0.190 seconds and peak memory fell from 1625 MiB to 362 MiB. A golden test matched the previous compositor output byte for byte.",
          ],
        },
      ],
    },
  },
  {
    id: "case-study-chess-anki-maker",
    path: "/projects/chess-anki-maker/",
    page: "case-study",
    type: "case-study",
    title: "Chess Anki Maker | Interactive Chess Flashcards",
    description:
      "A local React, TypeScript, and Python editor for building chess study cards and interactive move trainers, then exporting them as Anki packages.",
    image: "/projects/chess-anki-maker.png",
    media: [
      {
        src: "/projects/chess-anki-maker.png",
        alt: "Chess Anki Maker board editor showing the initial chess position",
        width: 1127,
        height: 1088,
        caption: "The board is used to build positions and record the moves that become Anki cards.",
      },
    ],
    hiddenHeading: getProjectTitle("chess-anki-maker"),
    hiddenParagraphs: [
      "Chess Anki Maker is a local editor for creating normal chess study cards and interactive move trainers. Its board tools record positions, arrows, and ordered move sequences for openings or other lines.",
      "Study cards can use click-through diagrams, still images, or animated GIFs. Trainer cards check the learner's moves inside Anki, animate the opposing replies, and give immediate feedback before the line is reset or repeated.",
      "The application creates the required Anki note type and exports an .apkg file that is ready to import. Normal and reversed study cards can be generated from the same project.",
    ],
    relatedPaths: ["/projects/", "/services/education-software-tools/"],
    repo: getProjectRepo("chess-anki-maker"),
    tech: getProjectTech("chess-anki-maker"),
    hideCaseStudyEyebrows: true,
    caseStudy: {
      facts: [
        { label: "Format", value: "Local editor" },
        { label: "Card types", value: "Study cards and interactive trainers" },
        { label: "Export", value: "Import-ready .apkg package" },
      ],
      sections: [
        {
          title: "Building positions and move sequences",
          paragraphs: [
            "The board editor can place, move, or remove pieces, flip the board, draw arrows, and save an ordered sequence of positions for openings or other lines.",
          ],
        },
        {
          title: "Practising lines inside Anki",
          paragraphs: [
            "Trainer mode records the side to play and the expected sequence. The exported card checks each move, animates the opponent's reply, and can reset the line for another attempt.",
          ],
        },
        {
          title: "Exporting a complete package",
          paragraphs: [
            "Study cards can be normal or reversed and use a click-through diagram, still image, or GIF. The app creates the note type and downloads an import-ready .apkg file.",
          ],
        },
      ],
    },
  },
  {
    id: "case-study-portfolio-analytics",
    path: "/projects/portfolio-analytics-tool/",
    page: "case-study",
    type: "case-study",
    title: "Portfolio Analytics Tool | Python Risk and Optimization Project | Marton Vegh",
    description:
      "A Python research tool for comparing real holdings with risk-adjusted performance, drawdown, efficient-frontier, and optimized portfolio scenarios.",
    image: "/projects/portfolio-analytics-tool.png",
    media: [
      {
        src: "/projects/portfolio-analytics-tool.png",
        alt: "Efficient-frontier simulation with maximum-Sharpe and minimum-volatility portfolios marked",
        width: 1250,
        height: 750,
        caption: "Simulated portfolios make the return, volatility, and Sharpe trade-off visible; the two reference portfolios are called out directly.",
      },
    ],
    hiddenHeading: getProjectTitle("portfolio-analytics-tool"),
    hiddenParagraphs: [
      "Portfolio Analytics Tool turns share holdings and market data into a comparable set of return, volatility, drawdown, Sharpe, and Sortino measures.",
      "The Python workflow uses yfinance, NumPy, Pandas, SciPy, and Matplotlib to evaluate the current allocation beside simulated and optimized portfolios. The efficient-frontier plot highlights maximum-Sharpe and minimum-volatility reference points without hiding the rest of the distribution.",
      "The output is designed for research rather than automatic investment advice. Data windows, market assumptions, and optimization constraints remain part of the interpretation; one current analyzed portfolio records a 1.74 Sharpe ratio and 2.52 Sortino ratio.",
    ],
    relatedPaths: [
      "/services/python-automation-analysis/",
      "/projects/handwriting-formatting-pipeline/",
      "/projects/",
    ],
    tech: getProjectTech("portfolio-analytics-tool"),
    caseStudy: {
      facts: [
        { label: "Input", value: "Share holdings and market history" },
        { label: "Measures", value: "Sharpe, Sortino, drawdown" },
        { label: "Output", value: "Efficient-frontier comparisons" },
      ],
      sections: [
        {
          title: "Calculating risk-adjusted performance from holdings",
          paragraphs: [
            "A holdings list can show what is owned, but it says little about how the positions behave together. This tool pulls price history, rebuilds the weighted portfolio, and places return beside volatility, downside risk, and maximum drawdown.",
            "Sharpe and Sortino ratios provide two different views of risk-adjusted performance: one counts all volatility, while the other concentrates on harmful downside variation.",
          ],
        },
        {
          title: "Comparing allocations on the efficient frontier",
          paragraphs: [
            "The efficient-frontier view plots thousands of candidate allocations rather than presenting a single optimized answer without context. Color encodes Sharpe ratio, while the maximum-Sharpe and minimum-volatility portfolios are marked as reference points.",
            "That makes the current allocation easier to discuss in terms of trade-offs. One portfolio analyzed with the tool currently records a Sharpe ratio of 1.74 and a Sortino ratio of 2.52.",
          ],
        },
        {
          title: "Keeping optimized portfolios in research context",
          paragraphs: [
            "Optimization is sensitive to its historical window, assumptions, and constraints. The generated portfolios are comparison cases for further research, not instructions to trade.",
          ],
        },
      ],
    },
  },
  {
    id: "case-study-habitro",
    path: "/projects/habitro/",
    page: "case-study",
    type: "case-study",
    title: "Habitro | SQLite Learning and Practice System | Marton Vegh",
    description:
      "A daily learning system that uses SQLite performance history to organize Spanish, Catalan, and mathematics practice around previous attempts.",
    image: "/projects/habitro.png",
    media: [
      {
        src: "/projects/habitro.png",
        alt: "Habitro derivative practice screen with exercise controls and answer reveal",
        width: 1379,
        height: 776,
        caption: "The derivative module keeps batch controls, the current problem, answer reveal, and practice history in one view.",
      },
    ],
    hiddenHeading: getProjectTitle("habitro"),
    hiddenParagraphs: [
      "Habitro is a daily practice system for Spanish grammar, Catalan, syntax, morphology, mathematics, and derivatives. It keeps exercise-level performance and previous attempts in SQLite rather than treating each session as a blank slate.",
      "The main React and Vite interface builds short practice batches, reveals answers on demand, and keeps history available for review. Question banks can be maintained manually, while generated practice remains optional where configured.",
      "An older Streamlit workflow remains in the repository for local experimentation, but the web app is the primary interface. The system can still run with local examples and imported decks when no API key is present.",
    ],
    relatedPaths: [
      "/services/education-software-tools/",
      "/services/python-automation-analysis/",
      "/projects/",
    ],
    repo: getProjectRepo("habitro"),
    tech: getProjectTech("habitro"),
    caseStudy: {
      facts: [
        { label: "Subjects", value: "Languages and mathematics" },
        { label: "History", value: "SQLite per-exercise tracking" },
        { label: "Primary UI", value: "React and Vite web app" },
      ],
      sections: [
        {
          title: "Using SQLite history to shape later practice",
          paragraphs: [
            "A static worksheet can tell you whether today's answer is right, but it cannot show the mistakes that keep returning. Habitro stores results and previous attempts per exercise type, so later sessions have a useful memory.",
            "The daily workflow spans Spanish grammar, Catalan, syntax, morphology, mathematics, and derivatives. Local question banks and examples remain usable even when generated practice is not configured.",
          ],
        },
        {
          title: "Keeping derivative practice in one view",
          paragraphs: [
            "The derivative module generates a small batch, can shuffle pending questions, and reveals the worked answer only when requested. Batch size and order sit beside the current expression instead of being buried in a separate settings screen.",
            "A history tab keeps the exercise connected to earlier work. The goal is not more dashboard chrome; it is a short loop of attempt, check, record, and revisit.",
          ],
        },
        {
          title: "Moving the primary interface from Streamlit to React",
          paragraphs: [
            "The React and Vite app is the current interface. An earlier Streamlit version remains in the repository as a local experimentation path, sharing the broader idea of structured daily practice and stored progress.",
          ],
        },
      ],
    },
  },
];

function getTranslatedRoute(route, language) {
  const copy = translations[language];
  let heading;
  let paragraphs;
  let caseStudy;
  let caseStudyDescription;

  if (route.type === "case-study") {
    const original = { heading: route.hiddenHeading, description: route.description };
    const intro = getLocalizedCaseStudyIntro(route, language, original);
    caseStudy = getLocalizedCaseStudy(route, language);
    if (intro === original || caseStudy.sections === route.caseStudy?.sections) return null;
    heading = intro.heading;
    paragraphs = [intro.description, ...caseStudy.sections.flatMap((section) => section.paragraphs)];
    caseStudyDescription = intro.metaDescription;
  } else if (route.page === "home") {
    heading = `${PROFILE.name} | ${copy.heroTagline}`;
    paragraphs = [copy.aboutBlurb];
  } else if (route.page === "projects") {
    heading = copy.projectsTitle;
    paragraphs = PROJECTS_CONTENT.map((project) => project.translations[language]?.summary);
  } else if (route.page === "experience") {
    heading = copy.experienceTitle;
    paragraphs = EXPERIENCE_CONTENT.map((item) => {
      const translated = item.translations[language];
      return translated ? `${translated.title}: ${translated.detail}` : null;
    });
  } else if (route.page === "whoami") {
    heading = copy.whoAmITitle;
    paragraphs = WHO_AM_I_CONTENT.translations[language]?.paragraphs;
  } else {
    // Do not advertise localized URLs for pages whose main content is English-only.
    return null;
  }

  if (!paragraphs?.length || paragraphs.some((paragraph) => !paragraph)) return null;

  const [title, description] = LOCALIZED_LANDING_METADATA[language]?.[route.page]
    ?? [`${heading} | Marton Vegh`, caseStudyDescription ?? paragraphs[0]];
  return {
    ...route,
    path: `/${language}${route.path}`,
    title,
    description,
    hiddenHeading: heading,
    hiddenParagraphs: paragraphs,
    ...(caseStudy ? { caseStudy, media: caseStudy.media } : {}),
  };
}

function enrichRoute(route, language = "en", basePath = route.path) {
  return {
    ...route,
    language,
    basePath,
    canonicalPath: normalizePath(route.path),
  };
}

export const SEO_ROUTES = ROUTE_DEFINITIONS.flatMap((route) => [
  enrichRoute(route),
  ...LANGUAGE_OPTIONS.filter(({ code }) => code !== "en").flatMap(({ code }) => {
    const translated = getTranslatedRoute(route, code);
    return translated ? [enrichRoute(translated, code, route.path)] : [];
  }),
]);

export function normalizePath(pathname = "/") {
  if (!pathname) return "/";

  const withoutQuery = pathname.split("?")[0].split("#")[0].trim();
  if (!withoutQuery || withoutQuery === "/") return "/";

  const normalized = withoutQuery.replace(/\/{2,}/g, "/");
  return normalized.endsWith("/") ? normalized : `${normalized}/`;
}

export function resolveRoute(pathname = "/") {
  const normalized = normalizePath(pathname);
  return SEO_ROUTES.find((route) => route.canonicalPath === normalized) ?? SEO_ROUTES[0];
}

export function getLocalizedPath(pathname, language = "en") {
  const route = resolveRoute(pathname);
  return SEO_ROUTES.find((candidate) => candidate.basePath === route.basePath && candidate.language === language)?.path
    ?? route.basePath;
}

export function getLanguageAlternates(route, siteUrl) {
  const variants = SEO_ROUTES.filter((candidate) => candidate.basePath === route.basePath);
  return [
    ...variants.map((variant) => ({ language: variant.language, href: getAbsoluteUrl(siteUrl, variant.path) })),
    { language: "x-default", href: getAbsoluteUrl(siteUrl, route.basePath) },
  ];
}

export function getRouteLanguageLinks(route) {
  return LANGUAGE_OPTIONS.flatMap((option) => {
    const variant = SEO_ROUTES.find((candidate) => candidate.basePath === route.basePath && candidate.language === option.code);
    return variant ? [{ ...option, href: variant.path }] : [];
  });
}

export function getSiteUrl(explicitSiteUrl) {
  return `${(explicitSiteUrl || DEFAULT_SITE_URL).trim().replace(/\/$/, "")}`;
}

export function getRuntimeSiteUrl() {
  if (typeof window === "undefined") return getSiteUrl(DEFAULT_SITE_URL);

  const basePath = typeof import.meta !== "undefined" && import.meta.env?.BASE_URL && import.meta.env.BASE_URL !== "/"
    ? import.meta.env.BASE_URL.replace(/\/$/, "")
    : "";

  return `${window.location.origin}${basePath}`;
}

export function getAbsoluteUrl(siteUrl, routePath) {
  return `${getSiteUrl(siteUrl)}${normalizePath(routePath)}`;
}

export function getImageUrl(siteUrl, imagePath) {
  if (!imagePath) return `${getSiteUrl(siteUrl)}/favicon.png`;
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  return `${getSiteUrl(siteUrl)}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
}

export function getHtmlEntryPath(routePath) {
  const normalized = normalizePath(routePath);
  return normalized === "/" ? "index.html" : `${normalized.slice(1)}index.html`;
}

export function getHtmlEntryPaths() {
  return SEO_ROUTES.map((route) => getHtmlEntryPath(route.path));
}

function buildBreadcrumbList(route, siteUrl) {
  const breadcrumbs = [{ name: translations[route.language].nav.home, path: getLocalizedPath("/", route.language) }];

  if (route.basePath.startsWith("/projects/") && route.basePath !== "/projects/") {
    breadcrumbs.push({ name: translations[route.language].nav.projects, path: getLocalizedPath("/projects/", route.language) });
  }

  if (route.id === "service-frontend") {
    breadcrumbs.push({ name: "Projects", path: "/projects/" });
  } else if (route.path.startsWith("/services/")) {
    breadcrumbs.push({ name: "Services", path: "/" });
  }

  if (route.basePath !== "/") {
    breadcrumbs.push({ name: route.hiddenHeading, path: route.path });
  }

  return {
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: getAbsoluteUrl(siteUrl, crumb.path),
    })),
  };
}

function buildPrimarySchema(route, siteUrl) {
  const personId = `${getAbsoluteUrl(siteUrl, "/about/marton-vegh/")}#person`;
  const baseWebPage = {
    "@type": route.type === "profile" ? "ProfilePage" : route.type === "collection" ? "CollectionPage" : "WebPage",
    name: route.hiddenHeading,
    description: route.description,
    inLanguage: route.language,
    url: getAbsoluteUrl(siteUrl, route.path),
    isPartOf: {
      "@type": "WebSite",
      name: "Portfolio Marton",
      url: getSiteUrl(siteUrl),
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: getImageUrl(siteUrl, route.image),
    },
    about: {
      "@type": "Person",
      "@id": personId,
      name: PROFILE.name,
      url: getAbsoluteUrl(siteUrl, "/about/marton-vegh/"),
    },
  };

  if (route.type === "profile") {
    baseWebPage.mainEntity = {
      "@type": "Person",
      "@id": personId,
      name: PROFILE.name,
      url: getAbsoluteUrl(siteUrl, "/about/marton-vegh/"),
      image: getImageUrl(siteUrl, BASE_PERSON_SCHEMA.image),
    };
  }

  if (route.type === "case-study") {
    return {
      "@type": "Article",
      headline: route.hiddenHeading,
      description: route.description,
      inLanguage: route.language,
      image: [getImageUrl(siteUrl, route.image)],
      author: {
        "@type": "Person",
        name: PROFILE.name,
        url: getAbsoluteUrl(siteUrl, "/about/marton-vegh/"),
      },
      mainEntityOfPage: getAbsoluteUrl(siteUrl, route.path),
      about: route.tech?.length
        ? route.tech.map((tech) => ({ "@type": "Thing", name: tech }))
        : undefined,
    };
  }


  return baseWebPage;
}

function buildSecondarySchema(route, siteUrl) {
  if (route.type !== "case-study") return null;

  return {
    "@type": "SoftwareSourceCode",
    name: route.hiddenHeading,
    codeRepository: route.repo || undefined,
    programmingLanguage: route.tech?.join(", ") || undefined,
    author: {
      "@type": "Person",
      name: PROFILE.name,
      url: getAbsoluteUrl(siteUrl, "/about/marton-vegh/"),
    },
    url: getAbsoluteUrl(siteUrl, route.path),
    image: getImageUrl(siteUrl, route.image),
    description: route.description,
  };
}

export function getStructuredData(route, siteUrl) {
  const personId = `${getAbsoluteUrl(siteUrl, "/about/marton-vegh/")}#person`;
  const graph = [
    {
      "@context": "https://schema.org",
      ...BASE_PERSON_SCHEMA,
      "@id": personId,
      url: getAbsoluteUrl(siteUrl, "/about/marton-vegh/"),
      image: getImageUrl(siteUrl, BASE_PERSON_SCHEMA.image),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Portfolio Marton",
      url: getSiteUrl(siteUrl),
      author: {
        "@type": "Person",
        "@id": personId,
        name: PROFILE.name,
      },
    },
    {
      "@context": "https://schema.org",
      ...buildBreadcrumbList(route, siteUrl),
    },
    {
      "@context": "https://schema.org",
      ...buildPrimarySchema(route, siteUrl),
    },
  ];

  const secondarySchema = buildSecondarySchema(route, siteUrl);
  if (secondarySchema) {
    graph.push({
      "@context": "https://schema.org",
      ...secondarySchema,
    });
  }

  return graph;
}

export function getRouteLinkLabel(path) {
  return resolveRoute(path).hiddenHeading;
}

function getRouteLinks(paths, language) {
  return paths.map((path) => {
    const href = getLocalizedPath(path, language);
    return { href, label: getRouteLinkLabel(href) };
  });
}

export function getFeaturedProjectLinks(language) {
  return getRouteLinks(FEATURED_PROJECT_PATHS, language);
}

export function getRouteSeoContent(route) {
  return {
    heading: route.hiddenHeading,
    paragraphs: route.hiddenParagraphs,
    links: getRouteLinks(route.relatedPaths ?? [], route.language),
    externalLink: route.repo
      ? {
          href: route.repo,
          label: "View source on GitHub",
        }
      : route.externalLink
      ? {
          href: route.externalLink,
          label: "Open the full external document",
        }
      : null,
  };
}

export function escapeHtml(value = "") {
  return `${value}`
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderSeoContentHtml(route) {
  const isCaseStudy = route.type === "case-study";
  const summary = getRouteSeoContent(route);
  const content = isCaseStudy ? getLocalizedCaseStudyIntro(route, route.language, summary) : summary;
  const caseStudy = isCaseStudy ? getLocalizedCaseStudy(route, route.language) : null;
  const firstMedia = caseStudy?.media?.[0];
  const image = firstMedia ? getProjectImage(firstMedia.src) : null;
  const imageVariants = image?.srcSet
    ? ` srcset="${escapeHtml(image.srcSet)}" sizes="${escapeHtml(GALLERY_IMAGE_SIZES)}"`
    : "";
  const media = firstMedia
    ? `<figure><img src="${escapeHtml(image.src)}"${imageVariants} alt="${escapeHtml(firstMedia.alt)}" width="${firstMedia.width}" height="${firstMedia.height}" fetchpriority="high">${firstMedia.caption ? `<figcaption>${escapeHtml(firstMedia.caption)}</figcaption>` : ""}</figure>`
    : "";
  const facts = caseStudy?.facts?.length
    ? `<dl>${caseStudy.facts.map(({ label, value }) => `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`).join("")}</dl>`
    : "";
  const sections = (caseStudy?.sections ?? []).map(({ title, paragraphs }) =>
    `<section><h2>${escapeHtml(title)}</h2>${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</section>`
  ).join("");
  const paragraphs = isCaseStudy ? [content.description ?? route.description] : content.paragraphs;
  const relatedLabel = translations[route.language].ui.relatedPages;
  const links = content.links.length
    ? `<nav aria-label="${escapeHtml(relatedLabel)}"><ul>${content.links
        .map((link) => `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`)
        .join("")}</ul></nav>`
    : "";
  const externalLink = content.externalLink
    ? `<p><a href="${escapeHtml(content.externalLink.href)}">${escapeHtml(content.externalLink.label)}</a></p>`
    : "";

  return `<section class="seo-prerender" data-seo-route="${escapeHtml(route.id)}"><article><h1>${escapeHtml(content.heading)}</h1>${paragraphs
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("")}${media}${sections}${facts}${externalLink}${links}</article></section>`;
}

export function getDefaultStructuredData(siteUrl) {
  return JSON.stringify(getStructuredData(resolveRoute("/"), siteUrl));
}

export function getLanguageProfileSummary() {
  return WHO_AM_I_CONTENT.translations.en.paragraphs.join(" ");
}

function upsertMetaTag({ name, property, content }) {
  if (typeof document === "undefined") return;

  const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    if (name) element.setAttribute("name", name);
    if (property) element.setAttribute("property", property);
    document.head.append(element);
  }

  element.setAttribute("content", content);
}

function upsertCanonicalLink(href) {
  if (typeof document === "undefined") return;

  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.append(link);
  }

  link.setAttribute("href", href);
}

function upsertLanguageAlternates(route, siteUrl) {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => link.remove());
  for (const alternate of getLanguageAlternates(route, siteUrl)) {
    const link = document.createElement("link");
    link.setAttribute("rel", "alternate");
    link.setAttribute("hreflang", alternate.language);
    link.setAttribute("href", alternate.href);
    document.head.append(link);
  }
}

function upsertStructuredData(scriptContent) {
  if (typeof document === "undefined") return;

  let script = document.getElementById("route-structured-data");
  if (!script) {
    script = document.createElement("script");
    script.id = "route-structured-data";
    script.type = "application/ld+json";
    document.head.append(script);
  }

  script.textContent = scriptContent;
}

export function applyRouteMetadata(route, siteUrl) {
  if (typeof document === "undefined") return;

  const resolvedSiteUrl = getSiteUrl(siteUrl);
  const canonicalUrl = getAbsoluteUrl(resolvedSiteUrl, route.path);
  const imageUrl = getImageUrl(resolvedSiteUrl, route.image);

  document.title = route.title;
  upsertCanonicalLink(canonicalUrl);
  upsertLanguageAlternates(route, resolvedSiteUrl);
  upsertMetaTag({ name: "description", content: route.description });
  upsertMetaTag({ name: "robots", content: "index,follow,max-image-preview:large" });
  upsertMetaTag({ name: "author", content: PROFILE.name });
  upsertMetaTag({ property: "og:site_name", content: "Portfolio Marton" });
  upsertMetaTag({
    property: "og:type",
    content: route.type === "case-study" || route.type === "paper" ? "article" : route.type === "profile" ? "profile" : "website",
  });
  upsertMetaTag({ property: "og:title", content: route.title });
  upsertMetaTag({ property: "og:description", content: route.description });
  upsertMetaTag({ property: "og:url", content: canonicalUrl });
  upsertMetaTag({ property: "og:image", content: imageUrl });
  upsertMetaTag({ name: "twitter:card", content: "summary_large_image" });
  upsertMetaTag({ name: "twitter:title", content: route.title });
  upsertMetaTag({ name: "twitter:description", content: route.description });
  upsertMetaTag({ name: "twitter:image", content: imageUrl });
  upsertStructuredData(JSON.stringify(getStructuredData(route, resolvedSiteUrl)));
}
