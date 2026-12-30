// Data hub for projects and experience with per-language fields.
// Add/edit items here: each entry has translations for en, es, fr, de, hu.

import { KEYBOARD_DEMO_POSTER } from "./projectMedia.js";

export const PROJECTS_CONTENT = [
  {
    id: "macro-deck",
    tech: ["Go", "Windows"],
    links: { github: "https://github.com/Martonveghcode/Macro-Deck" },
    image: {
      src: "/projects/macro-deck.webp",
      alt: "Macro Deck dashboard with app shortcuts, tabs, volume controls and Spotify artwork",
      altTranslations: {
        es: "Panel de Macro Deck con accesos directos a aplicaciones, pestañas, controles de volumen y una portada de Spotify",
        fr: "Tableau de bord de Macro Deck avec raccourcis d’applications, onglets, réglages du volume et pochette d’album Spotify",
        de: "Macro Deck mit App-Verknüpfungen, Tabs, Lautstärkereglern und Spotify-Albumcover",
        hu: "A Macro Deck vezérlőpultja alkalmazásikonokkal, fülekkel, hangerőszabályzóval és Spotify-albumborítóval",
      },
      width: 1717,
      height: 972,
      fit: "contain",
    },
    translations: {
      en: {
        title: "Macro Deck",
        summary: "A custom macro deck I built in Go for my Echo Show 11. It supports custom native shortcuts, AI, calendar and Home Assistant integration. It uses almost no RAM on my PC.",
      },
      es: {
        title: "Macro Deck",
        summary: "Un panel de macros que programé en Go para mi Echo Show 11. Incluye atajos nativos personalizables e integración con IA, el calendario y Home Assistant. Apenas usa RAM en mi PC.",
      },
      fr: {
        title: "Macro Deck",
        summary: "J’ai créé ce panneau de macros en Go pour mon Echo Show 11. Il propose des raccourcis natifs personnalisables et intègre l’IA, mon agenda et Home Assistant. Il consomme très peu de RAM sur mon PC.",
      },
      de: {
        title: "Macro Deck",
        summary: "Ein Makropad, das ich in Go für meinen Echo Show 11 entwickelt habe. Es unterstützt eigene native Tastenkürzel und bindet KI, Kalender und Home Assistant ein. Auf meinem PC braucht es kaum Arbeitsspeicher.",
      },
      hu: {
        title: "Macro Deck",
        summary: "Go nyelven írtam ezt a makrópanelt az Echo Show 11 készülékemhez. Egyéni natív gyorsbillentyűket, MI-funkciókat, naptárat és Home Assistant-integrációt kínál. A számítógépemen alig használ memóriát.",
      },
    },
  },
  {
    id: "clockr",
    tech: ["Desktop", "Time Tracking"],
    links: { github: "https://github.com/Martonveghcode/ClockR" },
    image: {
      src: "/projects/clockr.png",
      alt: "ClockR desktop dashboard with a timer, project selector, and recent entries",
      altTranslations: {
        es: "Panel de ClockR con temporizador, selector de proyectos y registros recientes",
        fr: "Tableau de bord ClockR avec chronomètre, sélecteur de projet et saisies récentes",
        de: "ClockR-Übersicht mit Zeiterfassung, Projektauswahl und letzten Einträgen",
        hu: "A ClockR áttekintő felülete időmérővel, projektválasztóval és a legutóbbi bejegyzésekkel",
      },
      width: 1202,
      height: 675,
    },
    translations: {
      en: {
        title: "ClockR",
        summary: "A desktop time tracker with automatic tracking for apps or websites, project organization, and reports. An automatic transcription setting for quickly describing what I did during a tracked time frame.",
      },
      es: {
        title: "ClockR",
        summary: "Un gestor de tiempo de escritorio con seguimiento automático de aplicaciones o sitios web, organización por proyectos e informes. La transcripción automática permite describir rápidamente qué hice durante una sesión registrada.",
      },
      fr: {
        title: "ClockR",
        summary: "Une application de bureau pour suivre automatiquement le temps passé dans les applications ou sur les sites web, organiser le travail par projet et consulter des rapports. La transcription automatique permet de décrire rapidement mon activité pendant une période enregistrée.",
      },
      de: {
        title: "ClockR",
        summary: "Eine Desktop-App mit automatischer Zeiterfassung für Programme oder Websites, Projektverwaltung und Berichten. Mit der automatischen Transkription kann ich schnell beschreiben, was ich während eines erfassten Zeitraums gemacht habe.",
      },
      hu: {
        title: "ClockR",
        summary: "Asztali időkövető alkalmazás automatikus alkalmazás- és webhelykövetéssel, projektkezeléssel és jelentésekkel. Az automatikus átírással gyorsan rögzíthetem, mit csináltam a mért idő alatt.",
      },
    },
  },
  {
    id: "keyweft",
    tech: ["Rust"],
    links: { github: "https://github.com/Martonveghcode/KeyWeft" },
    image: {
      src: "/projects/keyweft.png",
      alt: "KeyWeft keyboard layout with controls for key assignments and lighting",
      altTranslations: {
        es: "Distribución del teclado en KeyWeft con controles de asignación de teclas e iluminación",
        fr: "Disposition du clavier dans KeyWeft avec des commandes pour les raccourcis et l’éclairage",
        de: "Tastaturlayout in KeyWeft mit Einstellungen für Tastenbelegung und Beleuchtung",
        hu: "A KeyWeft billentyűzetkiosztása a billentyűk hozzárendelésére és a világítás beállítására szolgáló vezérlőkkel",
      },
      width: 1475,
      height: 830,
    },
    translations: {
      en: {
        title: "KeyWeft",
        summary: "A reverse-engineered port of Razer Synapse with only the features I need, written entirely in Rust. Runs 15% faster, uses about a tenth of the RAM, and removes trackers and\u00a0spam.",
      },
      es: {
        title: "KeyWeft",
        summary: "Una adaptación de Razer Synapse mediante ingeniería inversa, escrita íntegramente en Rust y con solo las funciones que necesito. Funciona un 15 % más rápido, usa cerca de una décima parte de la RAM y elimina los rastreadores y el contenido no deseado.",
      },
      fr: {
        title: "KeyWeft",
        summary: "Un portage de Razer Synapse réalisé par rétro-ingénierie, entièrement écrit en Rust et limité aux fonctions dont j’ai besoin. Il est 15 % plus rapide, utilise environ dix fois moins de RAM et supprime les traceurs et le spam.",
      },
      de: {
        title: "KeyWeft",
        summary: "Eine per Reverse Engineering erstellte Portierung von Razer Synapse, komplett in Rust geschrieben und auf die Funktionen beschränkt, die ich brauche. Sie läuft 15 % schneller, benötigt etwa ein Zehntel des RAM und entfernt Tracker und Spam.",
      },
      hu: {
        title: "KeyWeft",
        summary: "A Razer Synapse visszafejtésével készült, teljesen Rustban írt port, amely csak a számomra szükséges funkciókat tartalmazza. 15%-kal gyorsabb, körülbelül tizedannyi memóriát használ, és eltávolítja a követőket és a kéretlen tartalmakat.",
      },
    },
  },
  {
    id: "handwriting-pipeline",
    tech: ["Python", "Imaging"],
    links: {
      github: "https://github.com/Martonveghcode/Handwriting-formatting-pipeline",
    },
    image: {
      src: "/projects/handwriting-formatting-pipeline.png",
      alt: "Preview of Handwriting generation pipeline",
      width: 759,
      height: 470,
    },
    translations: {
      en: {
        title: "Handwriting generation pipeline",
        summary:
          "A full rewrite of MTYH for Windows, with added features that make it easier to create PDFs in bulk. The pipeline converts text into the user’s handwriting and lays it out neatly in a PDF.",
      },
      es: {
        title: "Generación de escritura manuscrita",
        summary:
          'Una extension/pipeline para "My Text in Your Handwriting" de Thaines. Incluye formateo de texto, soporte limitado de Unicode->ASCII, un pipeline de formateo para impresion y macros/utilidades para procesar datos de entrenamiento, ademas de una hoja de entrenamiento recomendada.',
      },
      fr: {
        title: "Génération d’écriture manuscrite",
        summary:
          'Une extension/pipeline pour "My Text in Your Handwriting" de Thaines. Elle comprend le formatage du texte, une prise en charge limitee de Unicode->ASCII, un pipeline de mise en page pour l\'impression, ainsi que des macros/outils de traitement des donnees d\'entrainement, plus une feuille d\'entrainement recommandee.',
      },
      de: {
        title: "Automatisierte Handschrifterzeugung",
        summary:
          'Eine Erweiterung/Pipeline fur "My Text in Your Handwriting" von Thaines. Enthalt Textformatierung, begrenzte Unicode->ASCII-Unterstutzung, eine Druckformatierungs-Pipeline sowie Makros/Tools zur Verarbeitung von Trainingsdaten plus ein empfohlenes Trainingsblatt.',
      },
      hu: {
        title: "Automatikus kézírás-generálás",
        summary:
          'Egy kiegeszites/pipeline a Thaines-fele "My Text in Your Handwriting" projekthez. Tartalmaz szovegformazast, korlatozott Unicode->ASCII tamogatast, egy nyomtatasra optimalizalt formazasi pipeline-t, valamint tanitoadat-feldolgozo makrokat/eszkozoket, plusz egy ajanlott gyakorlolapot.',
      },
    },
  },
  {
    id: "secusearch",
    tech: ["Open WebUI", "Tor", "Ahmia"],
    links: { github: "https://github.com/Martonveghcode/Osearch" },
    image: {
      src: "/projects/secusearch.png",
      alt: "SecuSearch in Open WebUI showing a research session with search results and source citations",
      width: 2560,
      height: 1390,
    },
    translations: {
      en: {
        title: "SecuSearch",
        summary: "A privacy-focused AI research interface for Windows that brings direct web search, optional Tor routing, and Ahmia search into Open WebUI. Includes prompt injection safeguards and other security features.",
      },
      es: {
        title: "SecuSearch",
        summary: "Una interfaz de investigación con IA para Windows que incorpora búsqueda web directa, conexión opcional mediante Tor y búsqueda con Ahmia en Open WebUI. Incluye protecciones contra la inyección de instrucciones y otras funciones de seguridad.",
      },
      fr: {
        title: "SecuSearch",
        summary: "Une interface de recherche assistée par IA pour Windows, axée sur la confidentialité, avec recherche web directe, routage facultatif via Tor et recherche Ahmia dans Open WebUI. Elle inclut des protections contre l’injection d’instructions et d’autres mesures de sécurité.",
      },
      de: {
        title: "SecuSearch",
        summary: "Eine KI-Rechercheoberfläche für Windows mit Fokus auf Datenschutz. Sie integriert direkte Websuche, optionales Tor-Routing und die Ahmia-Suche in Open WebUI und bietet Schutzmaßnahmen gegen Prompt-Injection sowie weitere Sicherheitsfunktionen.",
      },
      hu: {
        title: "SecuSearch",
        summary: "Adatvédelemre összpontosító MI-kutatófelület Windowsra, amely közvetlen webes keresést, opcionális Tor-kapcsolatot és Ahmia-keresést ad az Open WebUI-hoz. Védelmet nyújt az utasításbefecskendezés ellen, és egyéb biztonsági funkciókat is tartalmaz.",
      },
    },
  },
  {
    id: "dartvision",
    tech: ["Python", "OpenCV", "Computer Vision"],
    links: { github: "https://github.com/Martonveghcode/DartVision" },
    image: {
      src: "/projects/dartvision.png",
      alt: "DartVision scoring a three-dart visit: 3, 11 and 20, with 267 remaining",
      altTranslations: {
        es: "DartVision registra tres dardos: 3, 11 y 20, con 267 puntos restantes",
        fr: "DartVision compte trois fléchettes : 3, 11 et 20, avec 267 points restants",
        de: "DartVision erfasst drei Würfe: 3, 11 und 20, mit 267 Restpunkten",
        hu: "A DartVision három dobást rögzít: 3, 11 és 20, 267 maradék ponttal",
      },
      width: 1225,
      height: 825,
      fit: "contain",
    },
    translations: {
      en: {
        title: "DartVision",
        summary: "A Windows dart-scoring prototype built around a €25 camera, aiming to deliver automatic 301/501 scoring comparable to much more expensive systems.",
      },
      es: {
        title: "DartVision",
        summary: "Un prototipo de puntuación de dardos para Windows basado en una cámara de 25 €, con el objetivo de ofrecer puntuación automática de 301/501 comparable a sistemas mucho más caros.",
      },
      fr: {
        title: "DartVision",
        summary: "Un prototype Windows de comptage des points aux fléchettes basé sur une caméra à 25 €, visant un comptage automatique en 301/501 comparable à celui de systèmes bien plus coûteux.",
      },
      de: {
        title: "DartVision",
        summary: "Ein Windows-Prototyp zur Dart-Punktewertung mit einer 25-Euro-Kamera, der eine automatische 301/501-Wertung auf dem Niveau deutlich teurerer Systeme anstrebt.",
      },
      hu: {
        title: "DartVision",
        summary: "Darts-pontozó Windows-prototípus egy 25 eurós kamerával, amelynek célja a jóval drágább rendszerekhez mérhető automatikus 301/501-es pontozás.",
      },
    },
  },
  {
    id: "macro-recorder-plus",
    tech: ["Python", "PySide6", "Automation"],
    links: {
      github: "https://github.com/Martonveghcode/macro-recorder-plus",
    },
    image: {
      src: "/projects/macro-recorder-plus.png",
      alt: "Preview of Macro Recorder Plus",
      width: 1600,
      height: 950,
    },
    translations: {
      en: {
        title: "Macro Recorder +",
        summary:
          "A custom macro recorder that captures mouse and keyboard input at native speed, supports complex image recognition workflows, and exports macros as .exe or Python files.",
      },
      es: {
        title: "Macro Recorder +",
        summary:
          "Una grabadora de macros personalizada que captura el ratón y el teclado a velocidad nativa, admite flujos complejos de reconocimiento de imágenes y exporta las macros como archivos .exe o de Python.",
      },
      fr: {
        title: "Macro Recorder +",
        summary:
          "Un enregistreur de macros sur mesure qui capture la souris et le clavier à leur vitesse d’origine, prend en charge les scénarios complexes de reconnaissance d’images et exporte les macros en fichiers .exe ou Python.",
      },
      de: {
        title: "Macro Recorder +",
        summary:
          "Ein eigener Makrorekorder, der Maus- und Tastatureingaben in Originalgeschwindigkeit aufzeichnet, komplexe Abläufe mit Bilderkennung unterstützt und Makros als EXE- oder Python-Dateien exportiert.",
      },
      hu: {
        title: "Macro Recorder +",
        summary:
          "Egy egyedi makrórögzítő, amely eredeti sebességgel rögzíti az egér- és billentyűzetműveleteket, összetett képfelismerési munkafolyamatokat kezel, és a makrókat .exe- vagy Python-fájlként exportálja.",
      },
    },
  },
  {
    id: "chess-anki-maker",
    tech: ["React", "TypeScript", "Python", "Anki"],
    links: {
      github: "https://github.com/Martonveghcode/chess-anki-maker",
    },
    image: {
      src: "/projects/chess-anki-maker-practice.png",
      alt: "Chess Anki Maker practice screen with a board and move controls",
      altTranslations: {
        es: "Pantalla de práctica de Chess Anki Maker",
        fr: "Écran d’entraînement de Chess Anki Maker",
        de: "Trainingsansicht von Chess Anki Maker",
        hu: "A Chess Anki Maker gyakorlófelülete",
      },
      width: 2560,
      height: 1390,
    },
    translations: {
      en: {
        title: "Chess Anki Maker",
        summary:
          "Build interactive chess decks in Anki. Play move sequences and solve puzzles on the cards to learn openings and practice lines suggested by a chess engine.",
      },
      es: {
        title: "Chess Anki Maker",
        summary:
          "Crea barajas de ajedrez interactivas en Anki. Reproduce secuencias de jugadas y resuelve problemas dentro de las tarjetas para aprender aperturas y practicar variantes sugeridas por un motor de ajedrez.",
      },
      fr: {
        title: "Chess Anki Maker",
        summary:
          "Créez des paquets d’échecs interactifs dans Anki. Rejouez des suites de coups et résolvez des problèmes sur les cartes pour apprendre des ouvertures et pratiquer des variantes suggérées par un moteur d’échecs.",
      },
      de: {
        title: "Chess Anki Maker",
        summary:
          "Erstelle interaktive Schachdecks in Anki. Spiele Zugfolgen nach und löse Aufgaben direkt auf den Karten, um Eröffnungen zu lernen und von einer Schach-Engine vorgeschlagene Varianten zu üben.",
      },
      hu: {
        title: "Chess Anki Maker",
        summary:
          "Készíts interaktív sakkpaklikat az Ankiban. Játssz végig lépéssorokat és oldj meg feladványokat a kártyákon, hogy megnyitásokat és sakkmotor által javasolt változatokat gyakorolj.",
      },
    },
  },
  {
    id: "ti-nspire-cxii-custom-keyboard-remap",
    tech: ["C", "Ndless", "RAM Hooks"],
    links: {
      github: "https://github.com/Martonveghcode/tiNspire-CXii-keyboard-remap",
    },
    image: {
      src: KEYBOARD_DEMO_POSTER,
      alt: "TI Nspire CX II keyboard remap demo",
      width: 892,
      height: 652,
    },
    translations: {
      en: {
        title: "TI-Nspire CX II Custom Keyboard Remap",
        summary:
          "A small Ndless app that rewrites alphabetic key events(the keyboard layout) into a QWERTY-style layout on the TI-Nspire CX II CAS, while leaving modifiers and non-letter keys alone.",
      },
      es: {
        title: "Teclado personalizado para TI-Nspire CX II",
        summary:
          "Una pequeña aplicación de Ndless que reasigna la entrada alfabética de la TI-Nspire CX II CAS a una distribución QWERTY y conserva los modificadores y las teclas que no son letras.",
      },
      fr: {
        title: "Remappage du clavier de la TI-Nspire CX II",
        summary:
          "Une petite application Ndless qui remappe les touches alphabétiques de la TI-Nspire CX II CAS en QWERTY et conserve le comportement des modificateurs et des autres touches.",
      },
      de: {
        title: "Eigene Tastenbelegung für den TI-Nspire CX II",
        summary:
          "Eine kleine Ndless-App, die die Buchstabeneingabe des TI-Nspire CX II CAS auf ein QWERTY-Layout umstellt. Modifikatortasten und alle übrigen Tasten behalten ihr Verhalten.",
      },
      hu: {
        title: "Egyéni billentyűkiosztás a TI-Nspire CX II-höz",
        summary:
          "Egy kis Ndless-alkalmazás, amely a TI-Nspire CX II CAS betűbevitelét QWERTY-kiosztásra alakítja. A módosítóbillentyűk és a nem betűt bevivő gombok változatlanul működnek.",
      },
    },
  },
  {
    id: "habitro",
    tech: ["Python", "SQLite", "Education"],
    links: {
      github: "https://github.com/Martonveghcode/Habitro",
    },
    image: {
      src: "/projects/habitro.png",
      alt: "Preview of Habitro",
      width: 1379,
      height: 776,
    },
    translations: {
      en: {
        title: "Habitro",
        summary:
          "A daily practice system I use to study Catalan vocabulary and syntax. It mixes exercises each day so I can review other school material, memorise answers to test questions, and revisit concepts I want to retain.",
      },
      es: {
        title: "Habitro",
        summary:
          "Un sistema de práctica diaria que uso para estudiar vocabulario y sintaxis del catalán. Combina ejercicios a diario para repasar otras materias, memorizar respuestas de examen y volver a conceptos que quiero retener.",
      },
      fr: {
        title: "Habitro",
        summary:
          "Un système d’entraînement quotidien que j’utilise pour travailler le vocabulaire et la syntaxe du catalan. Il combine chaque jour des exercices pour réviser d’autres matières, mémoriser des réponses d’examen et revoir les notions que je veux retenir.",
      },
      de: {
        title: "Habitro",
        summary:
          "Ein tägliches Übungssystem, mit dem ich katalanischen Wortschatz und Satzbau lerne. Es mischt jeden Tag Aufgaben, damit ich auch anderen Schulstoff wiederholen, Prüfungsantworten lernen und wichtige Konzepte auffrischen kann.",
      },
      hu: {
        title: "Habitro",
        summary:
          "Napi gyakorlórendszer, amellyel katalán szókincset és mondattant tanulok. Minden nap különféle feladatokat állít össze, hogy más tantárgyak anyagát is ismételhessem, válaszokat tanuljak meg, és később visszatérjek a fontos fogalmakhoz.",
      },
    },
  },
  {
    id: "calendar",
    tech: ["React", "Automation"],
    links: {
      github: "https://github.com/Martonveghcode/calendar",
    },
    image: {
      src: "/projects/homework-calendar-dashboard.png",
      alt: "Preview of Homework Calendar",
      width: 1505,
      height: 940,
    },
    translations: {
      en: {
        title: "Homework Calendar",
        summary:
          "One of my first projects, this tool helped me add homework to my calendar. I now use AI agents to create homework and test entries automatically.",
      },
      es: {
        title: "Calendario de deberes",
        summary:
          "Una de mis primeras herramientas, que me ayudaba a añadir deberes a mi calendario. Ahora uso agentes de IA para crear automáticamente las entradas de deberes y exámenes.",
      },
      fr: {
        title: "Calendrier des devoirs",
        summary:
          "L’un de mes premiers projets, cet outil m’aidait à ajouter mes devoirs à mon agenda. J’utilise désormais des agents d’IA pour créer automatiquement les entrées de devoirs et d’examens.",
      },
      de: {
        title: "Hausaufgabenkalender",
        summary:
          "Eines meiner ersten Projekte. Mit diesem Werkzeug habe ich Hausaufgaben in meinen Kalender eingetragen. Heute nutze ich KI-Agenten, um Einträge für Hausaufgaben und Prüfungen automatisch zu erstellen.",
      },
      hu: {
        title: "Házi feladatok naptára",
        summary:
          "Az egyik első projektem: ezzel az eszközzel írtam be a házi feladatokat a naptáramba. Ma már MI-ügynökökkel hozom létre automatikusan a feladatok és dolgozatok bejegyzéseit.",
      },
    },
  },
  {
    id: "marvella-design",
    tech: ["React", "Vite", "Firebase"],
    links: {
      live: "https://marvela.design/#home",
      github: "https://github.com/Martonveghcode/Marvela-2",
    },
    image: {
      src: "/projects/marvella-design.png",
      alt: "Marvella Design multilingual website service",
      altTranslations: {
        es: "Servicio web multilingüe de Marvella Design",
        fr: "Service web multilingue Marvella Design",
        de: "Mehrsprachiger Webservice von Marvella Design",
        hu: "A Marvella Design többnyelvű webes szolgáltatása",
      },
      width: 1672,
      height: 941,
    },
    translations: {
      en: {
        title: "Marvella Design",
        summary:
          "My first startup idea is a multilingual web design service with clearly priced one-time packages, optional paid add-ons, and monthly plans. Pricing is roughly 50–70% below the industry standard. Failed for now.",
      },
      es: {
        title: "Marvella Design",
        summary:
          "Mi primera idea de startup es un servicio multilingüe de diseño web con paquetes de pago único y precios claros, extras opcionales de pago y planes mensuales. Los precios son aproximadamente un 50–70 % inferiores a los habituales del sector. Por ahora no prosperó.",
      },
      fr: {
        title: "Marvella Design",
        summary:
          "Ma première idée de startup est un service multilingue de création de sites web avec des forfaits à paiement unique aux prix clairs, des options payantes et des formules mensuelles. Les prix sont environ 50 à 70 % plus bas que ceux du secteur. Le projet n’a pas abouti pour l’instant.",
      },
      de: {
        title: "Marvella Design",
        summary:
          "Meine erste Startup-Idee ist ein mehrsprachiger Webdesign-Service mit klar bepreisten Einmalpaketen, kostenpflichtigen Extras und Monatsplänen. Die Preise liegen etwa 50–70 % unter dem Branchendurchschnitt. Das Vorhaben ist vorerst gescheitert.",
      },
      hu: {
        title: "Marvella Design",
        summary:
          "Az első startupötletem egy többnyelvű webdesign-szolgáltatás egyértelmű árú, egyszeri díjas csomagokkal, választható fizetős extrákkal és havi előfizetésekkel. Az árak nagyjából 50–70%-kal alacsonyabbak az iparági átlagnál. Egyelőre nem vált be.",
      },
    },
  },
];

export const PUBLICATIONS = [
  {
    title: {
      en: "Why a World Without Inequality and Suffering Cannot Exist",
      es: "Por qué no puede existir un mundo sin desigualdad ni sufrimiento",
      fr: "Pourquoi un monde sans inégalités ni souffrance ne peut pas exister",
      de: "Warum es keine Welt ohne Ungleichheit und Leid geben kann",
      hu: "Miért nem létezhet egyenlőtlenség és szenvedés nélküli világ?",
    },
    added: "2026-04-02",
    url: "https://docs.google.com/document/d/1G5LHGuydF6bf-0t5e3wA29iCAavrqbhzfU-rm3onV2I/edit?usp=sharing",
    description: {
      en: "If everyone had the same income and living conditions, what would we compare next? I argue that as our circumstances improve, our standards change with them. We can reduce injustice and relieve suffering, but as long as we compare our lives with others’, some differences will still feel painful.",
      es: "Si todos tuviéramos los mismos ingresos y condiciones de vida, ¿qué compararíamos después? Sostengo que, al mejorar nuestras circunstancias, también cambian nuestros criterios. Podemos reducir la injusticia y aliviar el sufrimiento, pero mientras comparemos nuestra vida con la de los demás, algunas diferencias seguirán doliendo.",
      fr: "Si nous avions tous les mêmes revenus et les mêmes conditions de vie, que comparerions-nous ensuite ? Je défends l’idée que nos critères évoluent avec nos conditions de vie. Nous pouvons réduire les injustices, mais certaines différences resteront douloureuses tant que nous comparerons nos vies à celles des autres.",
      de: "Wenn alle gleich viel verdienten und unter denselben Bedingungen lebten, was würden wir als Nächstes vergleichen? Ich argumentiere, dass sich mit unseren Lebensumständen auch unsere Maßstäbe ändern. Wir können Ungerechtigkeit abbauen und Leid lindern. Doch solange wir uns mit anderen vergleichen, werden manche Unterschiede schmerzhaft bleiben.",
      hu: "Ha mindenkinek ugyanannyi lenne a jövedelme, és ugyanolyan körülmények között élne, vajon mit hasonlítanánk össze legközelebb? Amellett érvelek, hogy az életkörülményeink javulásával a mércénk is változik. Csökkenthetjük az igazságtalanságot és enyhíthetjük a szenvedést, de amíg másokéhoz mérjük a saját életünket, bizonyos különbségek továbbra is fájdalmat okoznak.",
    },
  },
  {
    title: {
      en: "Observer-Receiver Model",
      es: "Modelo del observador-receptor",
      fr: "Modèle de l’observateur-récepteur",
      de: "Beobachter-Empfänger-Modell",
      hu: "Megfigyelő-befogadó modell",
    },
    added: "2026-01-05",
    url: "https://docs.google.com/document/d/1WhN38fEUqHaLmpaMrAETql27EopbL355gEz_t12w-0Y/edit?usp=sharing",
    description: {
      en: "When one part of the brain monitors another, what observes the brain as a whole? I propose a model in which consciousness receives information from the brain as an external observer. I explore how this dependence on the brain could explain why each person experiences the world differently.",
      es: "Cuando una parte del cerebro observa a otra, ¿qué observa al cerebro en su conjunto? Propongo un modelo en el que la conciencia recibe información del cerebro como observador externo. Exploro cómo esa dependencia del cerebro podría explicar por qué cada persona vive el mundo de forma distinta.",
      fr: "Quand une partie du cerveau en observe une autre, qu’est-ce qui observe le cerveau dans son ensemble ? Je propose un modèle où la conscience, en tant qu’observateur extérieur, reçoit des informations du cerveau. J’explore comment cette dépendance pourrait expliquer pourquoi chacun perçoit le monde différemment.",
      de: "Wenn ein Teil des Gehirns einen anderen beobachtet, wer beobachtet dann das Gehirn als Ganzes? Ich schlage ein Modell vor, in dem das Bewusstsein als externer Beobachter Informationen vom Gehirn empfängt. Ich untersuche, wie diese Abhängigkeit erklären könnte, warum jeder Mensch die Welt anders erlebt.",
      hu: "Amikor az agy egyik része egy másik részének működését figyeli, mi figyeli meg az agy egészét? Olyan modellt javaslok, amelyben a tudat külső megfigyelőként fogadja az agy által közvetített információkat. Azt vizsgálom, hogyan magyarázhatja ez a függés, hogy mindannyian másképp éljük meg a világot.",
    },
  },
  {
    title: {
      en: "A critique on Famine, Affluence and Morality",
      es: "Una crítica de «Hambre, opulencia y moralidad»",
      fr: "Une critique de « Famine, richesse et moralité »",
      de: "Eine Kritik an „Hungersnot, Wohlstand und Moral“",
      hu: "Az „Éhínség, jólét és erkölcs” című tanulmány kritikája",
    },
    added: "2026-04-02",
    url: "https://docs.google.com/document/d/1NyIs5iayQ69dcyUi4G92bpA0n4TWqpYGQI6upaur6Nc/edit?usp=sharing",
    description: {
      en: "How much of our income are we morally obliged to give away? I examine Peter Singer’s argument that we should prevent suffering whenever we can do so without sacrificing anything equally important. I then ask how our desire for social status shapes what we feel we can afford to give up.",
      es: "¿Qué parte de nuestros ingresos tenemos el deber moral de donar? Examino el argumento de Peter Singer de que debemos evitar el sufrimiento siempre que podamos hacerlo sin sacrificar algo igual de importante. Después analizo cómo el deseo de prestigio social influye en lo que estamos dispuestos a sacrificar.",
      fr: "Quelle part de nos revenus avons-nous le devoir moral de donner ? J’examine l’argument de Peter Singer selon lequel nous devons prévenir la souffrance si cela ne nous coûte rien d’aussi important. Je m’interroge ensuite sur l’influence du désir de prestige social sur ce que nous sommes prêts à sacrifier.",
      de: "Welchen Anteil unseres Einkommens sind wir moralisch verpflichtet zu spenden? Ich untersuche Peter Singers Argument, dass wir Leid verhindern sollten, wann immer wir dafür nichts ebenso Wichtiges opfern müssen. Anschließend frage ich, wie unser Streben nach gesellschaftlichem Ansehen beeinflusst, worauf wir zu verzichten bereit sind.",
      hu: "A jövedelmünk mekkora részét kötelességünk másoknak adni? Peter Singer szerint meg kell előznünk a szenvedést, ha ezt megtehetjük anélkül, hogy valami hasonlóan fontosat áldoznánk fel. Az érvelését vizsgálva arra keresem a választ, hogyan befolyásolja a társadalmi elismerés iránti vágyunk azt, hogy miről vagyunk hajlandók lemondani.",
    },
  },
];

export const EXPERIENCE_CONTENT = [
  {
    id: "casal-escorxador",
    period: "2026",
    translations: {
      en: {
        title: "Casal de s'Escorxador - Volunteer",
        detail: "Volunteer support for older adults with dementia, helping with daily activities, companionship, and supervised care routines.",
      },
      es: {
        title: "Casal de s'Escorxador - Voluntariado",
        detail: "Apoyo voluntario a personas mayores con demencia en actividades cotidianas, acompañamiento y rutinas de cuidado supervisado.",
      },
      fr: {
        title: "Casal de s'Escorxador - Bénévolat",
        detail: "Accompagnement bénévole de personnes âgées atteintes de démence pendant les activités quotidiennes et les soins supervisés.",
      },
      de: {
        title: "Casal de s'Escorxador - Freiwilligenarbeit",
        detail: "Ehrenamtliche Unterstützung älterer Menschen mit Demenz im Alltag, durch Gesellschaft und bei betreuten Pflegeroutinen.",
      },
      hu: {
        title: "Casal de s'Escorxador - Önkéntes munka",
        detail: "Demenciával élő idősek önkéntes támogatása a mindennapi tevékenységekben, társasággal és felügyelt gondozási feladatokban.",
      },
    },
  },
  {
    id: "bda",
    period: "2025",
    translations: {
      en: {
        title: "Budapest Design Apartments - Intern",
        detail:
          "Supported the remote management of short-term rental apartments by coordinating guest communications, monitoring bookings, updating listings, and assisting with administrative tasks through digital tools such as Booking.com and Hotelgram. Observed issue-resolution workflows involving maintenance, cleaning, and client support.",
      },
      es: { title: "Budapest Design Apartments - Prácticas", detail: "Apoyé la gestión a distancia de alquileres de corta estancia: atendí a los huéspedes, hice seguimiento de reservas, actualicé anuncios y ayudé con tareas administrativas en Booking.com y Hotelgram. Observé cómo se coordinaban las incidencias de mantenimiento, limpieza y atención al cliente." },
      fr: { title: "Budapest Design Apartments - Stage", detail: "J’ai aidé à gérer à distance des locations de courte durée, en échangeant avec les voyageurs, en suivant les réservations, en mettant les annonces à jour et en utilisant Booking.com et Hotelgram pour les tâches administratives. J’ai observé la coordination des interventions de maintenance, de ménage et d’assistance aux clients." },
      de: { title: "Budapest Design Apartments - Praktikum", detail: "Ich unterstützte die Fernverwaltung von Kurzzeitmietwohnungen. Dazu gehörten Gästekommunikation, Buchungskontrolle, die Pflege von Inseraten und Verwaltungsaufgaben mit Booking.com und Hotelgram. Ich verfolgte, wie Probleme mit Wartung, Reinigung und Kundendienst gelöst wurden." },
      hu: { title: "Budapest Design Apartments - Gyakornok", detail: "Rövid távra kiadott apartmanok távoli kezelésében segítettem: kapcsolatot tartottam a vendégekkel, követtem a foglalásokat, frissítettem a hirdetéseket, és a Booking.com, illetve a Hotelgram használatával adminisztratív feladatokat végeztem. Megismertem a karbantartási, takarítási és ügyfélszolgálati problémák kezelését." },
    },
  },
  {
    id: "rcnp",
    period: "2024",
    translations: {
      en: {
        title: "Real Club Nautico de Palma - Intern",
        detail:
          "Supported daily nautical operations by assisting with event and training logistics, preparing and maintaining kayak/canoe equipment, coordinating with coaches, and observing athlete development through structured sessions, safety routines, and on-site team support.",
      },
      es: {
        title: "Real Club Náutico de Palma - Prácticas",
        detail: "Colaboré en la logística de eventos y entrenamientos, preparé y mantuve material de kayak y canoa y coordiné tareas con los entrenadores. Observé la evolución de los deportistas durante las sesiones, los procedimientos de seguridad y el apoyo al equipo en las instalaciones.",
      },
      fr: {
        title: "Real Club Náutico de Palma - Stage",
        detail: "J’ai aidé à organiser les événements et les entraînements, à préparer et entretenir le matériel de kayak et de canoë et à coordonner les tâches avec les entraîneurs. J’ai observé la progression des athlètes, les procédures de sécurité et l’accompagnement de l’équipe sur place.",
      },
      de: {
        title: "Real Club Náutico de Palma - Praktikum",
        detail: "Ich half bei der Logistik für Veranstaltungen und Trainings, bereitete Kajak- und Kanuausrüstung vor, wartete sie und stimmte Aufgaben mit den Trainern ab. Dabei beobachtete ich die Entwicklung der Sportler im Training, die Sicherheitsabläufe und die Betreuung des Teams vor Ort.",
      },
      hu: {
        title: "Real Club Náutico de Palma - Gyakornok",
        detail: "Segítettem a rendezvények és edzések szervezésében, előkészítettem és karbantartottam a kajak-kenu felszerelést, valamint egyeztettem az edzőkkel. Követtem a sportolók fejlődését az edzéseken, a biztonsági eljárásokat és a csapat helyszíni támogatását.",
      },
    },
  },
];
