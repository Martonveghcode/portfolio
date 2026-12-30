// Update each date only when the corresponding write-up changes.
const projectOverviews = {
  "macro-deck": {
    updated: "2026-12-30",
    en: {
      summary: "I built Macro Deck in Go so I could use my Echo Show 11 as a touchscreen for my Windows PC. The app runs in the system tray and uses almost no RAM on my PC. I pair the display through its browser and arrange the buttons on my computer.",
      details: "I can tap a button to launch an app or run a custom native shortcut, or dictate an AI prompt through Alexa. My Google Calendar sits alongside the shortcuts, and the Home tab lets me adjust the lights and curtains through Home Assistant."
    },
    es: {
      summary: "Programé Macro Deck en Go para usar mi Echo Show 11 como pantalla táctil de mi PC con Windows. La aplicación se ejecuta en la bandeja del sistema y apenas consume RAM en mi equipo. Vinculo la pantalla desde su navegador y organizo los botones en el PC.",
      details: "Con un toque puedo abrir una aplicación o ejecutar un atajo nativo personalizado. También puedo dictar instrucciones para la IA con Alexa. Google Calendar aparece junto a los atajos y desde la pestaña de inicio controlo las luces y las cortinas con Home Assistant."
    },
    fr: {
      summary: "J’ai développé Macro Deck en Go pour utiliser mon Echo Show 11 comme écran tactile pour mon PC Windows. L’application tourne dans la zone de notification et consomme très peu de RAM sur mon PC. Je connecte l’écran depuis son navigateur et je dispose les boutons sur l’ordinateur.",
      details: "Il me suffit de toucher un bouton pour ouvrir une application ou exécuter un raccourci natif personnalisé. Je peux aussi dicter une consigne pour l’IA via Alexa. Google Agenda s’affiche à côté des raccourcis et l’onglet Maison me permet de régler les lumières et les rideaux via Home Assistant."
    },
    de: {
      summary: "Ich habe Macro Deck in Go entwickelt, um meinen Echo Show 11 als Touchscreen für meinen Windows-PC zu nutzen. Die App läuft im Infobereich und braucht auf meinem PC kaum Arbeitsspeicher. Ich verbinde das Display über seinen Browser und ordne die Schaltflächen am PC an.",
      details: "Per Fingertipp starte ich eine App oder führe ein eigenes natives Tastenkürzel aus. Über Alexa kann ich KI-Prompts diktieren. Neben den Tasten sehe ich meinen Google Kalender und im Home-Tab steuere ich Licht und Vorhänge über Home Assistant."
    },
    hu: {
      summary: "A Macro Decket Go nyelven írtam, hogy az Echo Show 11 érintőképernyőjéről vezérelhessem a Windowsos PC-met. Az alkalmazás a tálcán fut, és a gépemen alig használ memóriát. A kijelzőt a saját böngészőjén keresztül párosítom, a gombokat pedig a számítógépen rendezem el.",
      details: "Egy érintéssel elindíthatok egy alkalmazást vagy használhatok egy egyéni natív gyorsbillentyűt. Alexán keresztül utasításokat is diktálhatok az MI-nek. A gombok mellett látom a Google Naptáramat, a Home fülön pedig a Home Assistant segítségével vezérlem a lámpákat és a függönyöket."
    }
  },
  keyweft: {
    updated: "2026-12-23",
    en: {
      summary: "I built KeyWeft to configure my wired Razer BlackWidow V3 without running the full Synapse suite. On my PC, KeyWeft 1.1.0 idled in the tray at about 14 MB of RAM, compared with about 200–300 MB for Synapse and Chroma combined.",
      details: "The portable Windows app is written in Rust, uses Win32 for the interface, and sends lighting commands directly through Windows HID. I can set per-key RGB colors, brightness, and assignments, switch between profiles, and configure a second Hypershift layer."
    },
    es: {
      summary: "Creé KeyWeft para configurar mi Razer BlackWidow V3 con cable sin ejecutar toda la suite Synapse. En mi PC, KeyWeft 1.1.0 usaba unos 14 MB de RAM en reposo en la bandeja, frente a los aproximadamente 200–300 MB de Synapse y Chroma juntos.",
      details: "La aplicación portátil para Windows está escrita en Rust, usa Win32 para la interfaz y envía comandos de iluminación directamente mediante HID de Windows. Permite ajustar el color RGB, el brillo y la función de cada tecla, cambiar de perfil y configurar una segunda capa Hypershift."
    },
    fr: {
      summary: "J’ai créé KeyWeft pour configurer mon Razer BlackWidow V3 filaire sans lancer toute la suite Synapse. Sur mon PC, KeyWeft 1.1.0 utilise environ 14 Mo de RAM au repos dans la zone de notification, contre environ 200 à 300 Mo pour Synapse et Chroma réunis.",
      details: "Cette application Windows portable est écrite en Rust, utilise Win32 pour l’interface et envoie les commandes d’éclairage directement par HID sous Windows. Je peux régler la couleur RVB, la luminosité et l’action de chaque touche, changer de profil et configurer une seconde couche Hypershift."
    },
    de: {
      summary: "Ich habe KeyWeft gebaut, um meine kabelgebundene Razer BlackWidow V3 ohne die komplette Synapse-Suite einzurichten. Auf meinem PC brauchte KeyWeft 1.1.0 im Infobereich etwa 14 MB RAM, gegenüber rund 200–300 MB für Synapse und Chroma zusammen.",
      details: "Die portable Windows-App ist in Rust geschrieben, nutzt Win32 für die Oberfläche und sendet Beleuchtungsbefehle direkt über Windows HID. Ich kann RGB-Farbe, Helligkeit und Belegung pro Taste einstellen, Profile wechseln und eine zweite Hypershift-Ebene konfigurieren."
    },
    hu: {
      summary: "A KeyWeftet azért készítettem, hogy a teljes Synapse-csomag futtatása nélkül állíthassam be a vezetékes Razer BlackWidow V3 billentyűzetemet. A gépemen az 1.1.0-s KeyWeft tétlenül nagyjából 14 MB RAM-ot használt a tálcán, míg a Synapse és a Chroma együtt körülbelül 200–300 MB-ot.",
      details: "A hordozható Windows-alkalmazás Rustban készült, a felület Win32-t használ, a világítási parancsokat pedig közvetlenül a Windows HID felületén küldi el. Billentyűnként beállíthatom az RGB-színt, a fényerőt és a műveletet, válthatok a profilok között, és beállíthatok egy második Hypershift-réteget."
    }
  },
  clockr: {
    updated: "2026-12-23",
    en: {
      summary: "Switching tasks made it easy to forget to restart a timer. ClockR pairs manual timers with automatic tracking for Windows apps and supported websites. I can group entries by project and export a CSV report.",
      details: "I built it with Rust, WebView2, and SQLite. The compact view keeps the timer and recent entries close at hand, while tracking can continue in the system tray. With a local Whisper model configured, I can dictate what I worked on and add the transcript to the time entry."
    },
    es: {
      summary: "Quería saber cómo repartía mi tiempo sin poner en marcha un temporizador cada vez que cambiaba de tarea. ClockR registra el uso de aplicaciones y sitios web compatibles en Windows, agrupa el tiempo por proyecto y exporta informes en CSV.",
      details: "Lo desarrollé con Rust, WebView2 y SQLite. La vista compacta mantiene el temporizador y las entradas recientes a mano, y el seguimiento puede continuar en la bandeja del sistema. Con un modelo local de Whisper configurado, puedo dictar lo que hice y añadir la transcripción al registro."
    },
    fr: {
      summary: "Je voulais savoir où passait mon temps sans relancer un minuteur à chaque changement de tâche. Sous Windows, ClockR suit les applications et les sites compatibles, regroupe les durées par projet et exporte des rapports CSV.",
      details: "Je l’ai développé avec Rust, WebView2 et SQLite. La vue compacte garde le minuteur et les dernières entrées à portée de main, et le suivi peut continuer en arrière-plan dans la zone de notification. Avec un modèle Whisper local, je peux dicter mon activité et joindre la transcription à l’entrée."
    },
    de: {
      summary: "Ich wollte wissen, wie ich meine Arbeitszeit verteile, ohne bei jedem Aufgabenwechsel einen Timer zu starten. ClockR erfasst Apps und unterstützte Websites unter Windows, ordnet die Zeiten Projekten zu und exportiert CSV-Berichte.",
      details: "Ich habe es mit Rust, WebView2 und SQLite entwickelt. In der kompakten Ansicht bleiben Timer und letzte Einträge griffbereit, während die Erfassung im Infobereich weiterlaufen kann. Mit einem lokalen Whisper-Modell kann ich meine Tätigkeit diktieren und die Transkription dem Zeiteintrag hinzufügen."
    },
    hu: {
      summary: "Tudni akartam, mivel telik a munkanapom anélkül, hogy minden feladatváltáskor időzítőt indítanék. A ClockR Windows alatt méri az alkalmazások és a támogatott weboldalak használatát, projektenként összesíti az időt, és CSV-jelentést készít.",
      details: "Rust, WebView2 és SQLite használatával készítettem. A kompakt nézetben kéznél van az időzítő és a legutóbbi bejegyzések, miközben a követés az értesítési területen is folytatódhat. Helyi Whisper-modellel bediktálhatom, mivel foglalkoztam, és az átiratot hozzáadhatom az időbejegyzéshez."
    }
  },
  "handwriting-pipeline": {
    updated: "2026-12-23",
    en: {
      summary: "This pipeline extends Tom Haines’s My Text in Your Handwriting to turn typed text into printable pages in my handwriting. The Windows app combines text formatting, handwriting synthesis, and PDF export, processing the document one section at a time.",
      details: "I also ported key parts of the original HELIT tools to Python 3 and optimized the compositor. On one synthetic page benchmark, the compositor went from 1.695 seconds to 0.190 seconds (8.9× faster), and peak memory fell from 1,625 MiB to 362 MiB with byte-for-byte identical output."
    },
    es: {
      summary: "Esta herramienta amplía My Text in Your Handwriting de Tom Haines para convertir texto mecanografiado en páginas imprimibles con mi letra. La aplicación de Windows combina formateo, síntesis de escritura y exportación a PDF, y procesa el documento por secciones.",
      details: "También migré partes de HELIT a Python 3 y optimicé el compositor. En una prueba con una página sintética, pasó de 1,695 a 0,190 segundos (8,9 veces más rápido) y el pico de memoria bajó de 1.625 a 362 MiB, con un resultado idéntico byte a byte."
    },
    fr: {
      summary: "Cette chaîne étend My Text in Your Handwriting de Tom Haines pour produire des pages imprimables avec mon écriture à partir de texte saisi. L’application Windows réunifie mise en forme, synthèse manuscrite et export PDF en traitant le document par sections.",
      details: "J’ai aussi porté des parties de HELIT vers Python 3 et optimisé le compositeur. Sur une page de test synthétique, il est passé de 1,695 à 0,190 seconde (8,9 fois plus rapide), et le pic de mémoire est descendu de 1 625 à 362 Mio avec un résultat identique octet pour octet."
    },
    de: {
      summary: "Diese Verarbeitungskette erweitert Tom Haines’ My Text in Your Handwriting und erstellt druckbare Seiten in meiner Handschrift. Die Windows-App verbindet Formatierung, Handschriftsynthese und PDF-Export und verarbeitet das Dokument abschnittsweise.",
      details: "Ich habe außerdem Teile von HELIT auf Python 3 portiert und die Bildkomposition optimiert. Im Benchmark einer synthetischen Seite sank die Laufzeit von 1,695 auf 0,190 Sekunden (8,9-mal schneller), der Spitzenbedarf von 1.625 auf 362 MiB. Das Ergebnis blieb bytegenau identisch."
    },
    hu: {
      summary: "A feldolgozási folyamat Tom Haines My Text in Your Handwriting eszközét bővíti, és gépelt szövegből a saját kézírásommal készít nyomtatható oldalakat. A Windows-alkalmazás szakaszonként formázza a szöveget, előállítja a kézírást és PDF-be exportál.",
      details: "A HELIT egyes részeit Python 3-ra ültettem át, és optimalizáltam a képösszeállítást. Egy szintetikus tesztoldalon a futásidő 1,695 másodpercről 0,190 másodpercre csökkent (8,9-szeres gyorsulás), a memória-csúcsérték 1625-ről 362 MiB-ra esett, bájtról bájtra azonos kimenettel."
    }
  },
  secusearch: {
    updated: "2026-12-23",
    en: {
      summary: "Checking the sources behind an AI answer used to take me out of Open WebUI. SecuSearch brings direct web search, optional Tor routing and Ahmia searches for onion sites into the chat. I can open the sources alongside the answer.",
      details: "The Windows launcher treats retrieved pages as untrusted input to guard against prompt injection. The launcher works with local model backends such as LM Studio and llama.cpp, as well as OpenAI-compatible APIs."
    },
    es: {
      summary: "Quería comprobar las fuentes de las respuestas de la IA sin salir de Open WebUI. Con SecuSearch puedo buscar directamente en la web, enviar consultas por Tor o buscar sitios onion con Ahmia. Las fuentes aparecen junto a la respuesta.",
      details: "El lanzador para Windows trata las páginas recuperadas como datos no fiables para evitar que sus instrucciones manipulen el modelo. El iniciador funciona con modelos locales mediante LM Studio o llama.cpp y también con API compatibles con OpenAI."
    },
    fr: {
      summary: "Je voulais vérifier les sources des réponses de l’IA sans quitter Open WebUI. Avec SecuSearch, je peux chercher directement sur le Web, passer par Tor ou trouver des sites onion avec Ahmia. Les sources apparaissent à côté de la réponse.",
      details: "Le lanceur Windows traite les pages consultées comme des données non fiables pour limiter les risques d’injection d’instructions. Le lanceur fonctionne avec des modèles locaux via LM Studio ou llama.cpp, ainsi qu’avec les API compatibles OpenAI."
    },
    de: {
      summary: "Ich wollte die Quellen einer KI-Antwort direkt in Open WebUI prüfen. Mit SecuSearch kann ich direkt im Web suchen, Anfragen über Tor leiten oder mit Ahmia Onion-Seiten finden. Die Quellen stehen neben der Antwort.",
      details: "Der Windows-Launcher behandelt abgerufene Seiten als nicht vertrauenswürdige Daten, um das Risiko von Prompt Injection zu verringern. Der Launcher arbeitet mit lokalen Modellservern wie LM Studio und llama.cpp sowie mit OpenAI-kompatiblen APIs."
    },
    hu: {
      summary: "Az Open WebUI elhagyása nélkül szerettem volna ellenőrizni az MI válaszainak forrásait. A SecuSearch segítségével közvetlenül kereshetek a weben, Toron keresztül küldhetek kéréseket, vagy az Ahmiával onion oldalakat találhatok. A források a válasz mellett jelennek meg.",
      details: "A Windows-indító a letöltött oldalak tartalmát nem megbízható adatként kezeli, így csökkenti a rejtett utasítások kockázatát. Az indító helyi modellekkel, például LM Studióval és llama.cpp-vel, valamint OpenAI-kompatibilis API-kkal működik."
    }
  },
  dartvision: {
    updated: "2026-12-23",
    en: {
      summary: "Dedicated automatic dart-scoring kits can cost several hundred euros. I built DartVision to see how far I could get with a €25 Tapo TC71 mounted on the ceiling. It keeps score for solo 301 and 501 games and lets you correct one dart at a time.",
      details: "The Windows prototype uses Python and OpenCV to process the camera’s RTSP feed. In night mode, the monochrome feed makes bright tape markers on the darts easier to pick out. After calibrating the camera against the board, the app estimates where each dart landed and maps that point to a scoring region. Automatic scoring is experimental and depends on a calibration profile that matches the camera, lighting, and darts."
    },
    es: {
      summary: "Los equipos de puntuación automática de dardos pueden costar varios cientos de euros. Creé DartVision para ver hasta dónde podía llegar con una Tapo TC71 de 25 € montada en el techo. Lleva partidas individuales de 301 y 501 y permite corregir un dardo cada vez.",
      details: "El prototipo para Windows procesa el vídeo RTSP con Python y OpenCV. En modo nocturno, la imagen monocroma permite distinguir mejor las marcas de cinta brillante. Tras calibrar la cámara, la aplicación estima dónde cayó cada dardo y lo asigna a una zona de puntuación. La puntuación automática es experimental y requiere un perfil de calibración adecuado para la cámara, la luz y los dardos."
    },
    fr: {
      summary: "Les kits de comptage automatique des fléchettes peuvent coûter plusieurs centaines d’euros. J’ai créé DartVision pour voir ce que pouvait faire une Tapo TC71 à 25 € fixée au plafond. Elle gère les parties solo en 301 et 501 et permet de corriger les fléchettes individuellement.",
      details: "Le prototype Windows traite le flux RTSP avec Python et OpenCV. En mode nuit, l’image monochrome aide à repérer les bandes adhésives claires. Une fois la caméra calibrée, l’application estime le point d’impact et l’associe à une zone du plateau. Le comptage automatique reste expérimental et dépend d’un profil adapté à la caméra, à l’éclairage et aux fléchettes."
    },
    de: {
      summary: "Automatische Dart-Scoring-Systeme können mehrere hundert Euro kosten. DartVision ist mein Versuch mit einer für 25 € gekauften, an der Decke montierten Tapo TC71. Sie zählt Solo-Partien in 301 und 501 und lässt einzelne Würfe korrigieren.",
      details: "Der Windows-Prototyp verarbeitet den RTSP-Stream mit Python und OpenCV. Im Nachtmodus sind helle Klebebandmarkierungen im Schwarz-Weiß-Bild besser zu erkennen. Nach der Kalibrierung schätzt die App den Trefferpunkt und ordnet ihn einem Wertungsfeld zu. Die automatische Wertung ist experimentell und braucht ein Profil, das zu Kamera, Beleuchtung und Darts passt."
    },
    hu: {
      summary: "Az automatikus darts-pontozókészletek több száz euróba is kerülhetnek. A DartVisionnel azt próbáltam ki, mire képes egy mennyezetre szerelt, 25 eurós Tapo TC71 kamera. Az egyjátékos 301-es és 501-es játékban nyilanként lehet javítani.",
      details: "A windowsos prototípus Python és OpenCV segítségével dolgozza fel az RTSP-adatfolyamot. Éjszakai módban a monokróm képen könnyebben észrevehetők a világos szalagjelölések. Kalibrálás után az alkalmazás megbecsüli a találat helyét, és pontozási mezőhöz rendeli. Az automatikus pontozás kísérleti, és a kamerához, megvilágításhoz és nyilakhoz illeszkedő profilt igényel."
    }
  },
  "macro-recorder-plus": {
    updated: "2026-12-23",
    en: {
      summary: "I wanted to edit a recorded workflow without repeating every mouse click. Macro Recorder + captures mouse and keyboard input at native speed and turns it into steps I can change individually.",
      details: "I built the Windows app with Python and PySide6. You can add waits, set individual actions to repeat up to 99,999 times, or have a macro look for an image on screen before clicking it. A separate setup list opens the required apps or files once before the main sequence repeats. Finished macros can run as standalone Python scripts or be packaged as Windows executables through PyInstaller."
    },
    es: {
      summary: "Quería editar una grabación sin repetir cada clic. Macro Recorder + captura el ratón y el teclado a velocidad original y convierte la grabación en pasos que puedo editar por separado.",
      details: "Desarrollé la aplicación para Windows con Python y PySide6. Permite añadir esperas, repetir una acción hasta 99.999 veces o localizar una imagen en pantalla antes de hacer clic. Una lista de acciones iniciales abre las aplicaciones o archivos necesarios una sola vez. Las macros se pueden exportar como scripts de Python o empaquetar como ejecutables de Windows con PyInstaller."
    },
    fr: {
      summary: "Je voulais modifier un enregistrement sans refaire chaque clic. Macro Recorder + enregistre la souris et le clavier à leur vitesse d’origine et me permet de modifier chaque étape séparément.",
      details: "J’ai développé l’application Windows avec Python et PySide6. On peut ajouter des pauses, répéter une action jusqu’à 99 999 fois ou retrouver une image à l’écran avant de cliquer. Des actions de préparation ouvrent une seule fois les applications ou fichiers requis. Les macros s’exportent en scripts Python ou s’empaquettent en exécutables Windows avec PyInstaller."
    },
    de: {
      summary: "Ich wollte aufgezeichnete Abläufe bearbeiten, ohne jeden Mausklick zu wiederholen. Macro Recorder + zeichnet Maus und Tastatur in Originalgeschwindigkeit auf und macht jeden Schritt einzeln bearbeitbar.",
      details: "Ich habe die Windows-App mit Python und PySide6 entwickelt. Man kann Pausen ergänzen, Aktionen bis zu 99.999 Mal wiederholen und vor einem Klick ein Bild auf dem Bildschirm suchen. Eine separate Liste öffnet benötigte Apps oder Dateien einmal vor der Hauptsequenz. Makros lassen sich als Python-Skripte exportieren oder mit PyInstaller als Windows-Programme paketieren."
    },
    hu: {
      summary: "Úgy akartam módosítani egy rögzített folyamatot, hogy ne kelljen minden kattintást megismételnem. A Macro Recorder + eredeti sebességgel rögzíti az egér és a billentyűzet műveleteit, majd külön szerkeszthető lépésekre bontja őket.",
      details: "A Windows-alkalmazást Python és PySide6 segítségével készítettem. Várakozást adhatok hozzá, egy műveletet akár 99 999-szer ismételhetek, vagy kattintás előtt megkereshetek egy képet a képernyőn. Az előkészítő lépések egyszer nyitják meg a szükséges programokat és fájlokat. A makrók Python-szkriptként exportálhatók, vagy PyInstallerrel futtatható Windows-programmá csomagolhatók."
    }
  },
  "chess-anki-maker": {
    updated: "2026-12-23",
    en: {
      summary: "I wanted to practise chess openings one move at a time in Anki. Chess Anki Maker turns a saved line into a playable card. The trainer checks my moves and plays the other side.",
      details: "Chess Anki Maker is a local editor for creating chess study cards, built with React, TypeScript, and Python. You can arrange pieces, annotate a position with arrows, and record a line. The editor offers three diagram formats: a still image, an animated GIF, or a board you can step through. Export produces an Anki .apkg file, and a local library lets you practise saved lines in order or at random without exporting a deck."
    },
    es: {
      summary: "Quería practicar aperturas de ajedrez jugada a jugada en Anki. Chess Anki Maker convierte una variante guardada en una tarjeta interactiva. El entrenador comprueba mis jugadas y responde por el rival.",
      details: "Chess Anki Maker es un editor local de tarjetas de ajedrez hecho con React, TypeScript y Python. Permite colocar piezas, señalar ideas con flechas y grabar variantes. Ofrece tres formatos de diagrama: imagen fija, GIF animado o tablero para avanzar paso a paso. Puedes exportar una baraja .apkg para Anki o practicar las variantes guardadas localmente, en orden o al azar."
    },
    fr: {
      summary: "Je voulais travailler mes ouvertures coup par coup dans Anki. Chess Anki Maker transforme une variante enregistrée en carte interactive. Le module d’entraînement vérifie mes coups et joue ceux de l’adversaire.",
      details: "Chess Anki Maker est un éditeur local de cartes d’échecs réalisé avec React, TypeScript et Python. On peut placer les pièces, annoter la position avec des flèches et enregistrer une variante. Trois formats de diagramme sont proposés : une image fixe, un GIF animé ou un échiquier à parcourir pas à pas. On peut exporter un paquet Anki .apkg ou pratiquer les variantes de la bibliothèque locale dans l’ordre ou au hasard."
    },
    de: {
      summary: "Ich wollte Schacheröffnungen in Anki Zug für Zug üben. Chess Anki Maker macht aus einer gespeicherten Variante eine spielbare Karte. Der Trainer prüft meine Züge und spielt die Gegenseite.",
      details: "Chess Anki Maker ist ein lokaler Editor für Schachlernkarten mit React, TypeScript und Python. Du kannst Stellungen aufbauen, Ideen mit Pfeilen markieren und Varianten aufzeichnen. Es gibt drei Diagrammtypen: Standbild, GIF und ein Brett zum schrittweisen Durchspielen. Exportiere ein Anki-Deck als .apkg oder übe gespeicherte Varianten direkt aus der lokalen Bibliothek in Reihenfolge oder zufällig."
    },
    hu: {
      summary: "Az Ankiban lépésenként szerettem volna gyakorolni a sakkmegnyitásokat. A Chess Anki Maker a mentett változatból interaktív kártyát készít. Az edző ellenőrzi a lépéseimet, és válaszol az ellenfél nevében.",
      details: "A Chess Anki Maker egy React, TypeScript és Python alapú helyi sakk-kártyaszerkesztő. Felállíthatsz állásokat, nyilakkal jelölhetsz ötleteket, és rögzíthetsz változatokat. Három diagramformátum van: állókép, animált GIF és lépésenként bejárható tábla. A pakli Ankiba importálható .apkg fájlba exportálható, a helyi könyvtár változatai pedig sorrendben vagy véletlenszerűen is gyakorolhatók."
    }
  },
  "ti-nspire-cxii-custom-keyboard-remap": {
    updated: "2026-12-23",
    en: {
      summary: "The TI-Nspire CX II CAS arranges its letter keys alphabetically, which felt slow when I typed commands and variable names. I wrote a small C app that runs through Ndless and remaps the 26 letters to a QWERTY-style layout before they reach the active input field. The remap runs in memory and preserves the usual behavior of modifier combinations and non-letter keys.",
      details: "A preview mode shows the mapping on the calculator before you enable it. The current build checks for CX II CAS OS version 6.2.0.333 before applying the remap."
    },
    es: {
      summary: "El teclado de la TI-Nspire CX II CAS ordena las letras alfabéticamente, lo que me resultaba lento al escribir comandos y nombres de variables. Desarrollé una pequeña aplicación en C que funciona con Ndless y reasigna las 26 letras a una distribución QWERTY antes de que lleguen al campo de texto. El cambio se aplica en memoria y conserva los modificadores y las demás teclas.",
      details: "La vista previa muestra el resultado en la calculadora. La versión actual requiere CX II CAS OS 6.2.0.333."
    },
    fr: {
      summary: "Les lettres de la TI-Nspire CX II CAS sont disposées dans l’ordre alphabétique, ce qui ralentissait ma saisie de commandes et de variables. J’ai écrit une petite application en C qui s’exécute avec Ndless et remappe les 26 lettres en QWERTY avant qu’elles n’arrivent dans le champ de saisie. Elle agit en mémoire et conserve les modificateurs et les autres touches.",
      details: "Un aperçu permet de vérifier la disposition sur la calculatrice. La version actuelle vérifie que le système CX II CAS est en version 6.2.0.333."
    },
    de: {
      summary: "Die Buchstaben auf dem TI-Nspire CX II CAS sind alphabetisch angeordnet. Das fand ich beim Eingeben von Befehlen und Variablennamen langsam. Meine kleine C-App läuft mit Ndless und ordnet die 26 Buchstaben vor der Texteingabe nach QWERTY um.",
      details: "Die Anpassung erfolgt im Arbeitsspeicher. Modifikatorkombinationen und andere Tasten funktionieren wie gewohnt. Eine Vorschau zeigt die Zuordnung vor der Aktivierung. Die aktuelle Version prüft auf CX II CAS OS 6.2.0.333."
    },
    hu: {
      summary: "A TI-Nspire CX II CAS betűbillentyűi ábécésorrendben vannak, ami számomra lassította a parancsok és változónevek gépelését. Egy C-ben írt, Ndless alatt futó kis alkalmazás a 26 betűt QWERTY szerint rendeli át, mielőtt a beviteli mező megkapná őket. A módosítás a memóriában fut, a módosítókombinációk és a nem betűt bevivő gombok továbbra is a megszokott módon működnek.",
      details: "A kiosztást előnézetben ellenőrizhetem. A jelenlegi verzió a CX II CAS 6.2.0.333-as rendszerét ellenőrzi."
    }
  },
  habitro: {
    updated: "2026-12-23",
    en: {
      summary: "Habitro builds daily practice sessions for the material I need to remember, including Catalan vocabulary and syntax, Spanish grammar, and maths. The saved history gives me a way to revisit mistakes in later sessions.",
      details: "The current web app uses React and Vite, with SQLite storing past attempts by exercise type. It supports manually curated question banks and generated exercises where configured. For derivative practice, I can build a small set of problems, shuffle the remaining questions, and reveal solutions after an attempt."
    },
    es: {
      summary: "Habitro prepara sesiones diarias de vocabulario y sintaxis del catalán, gramática española y matemáticas. El historial me permite repasar mis errores en sesiones posteriores.",
      details: "La web usa React y Vite, y SQLite registra los intentos por tipo de ejercicio. Admite bancos de preguntas manuales y ejercicios generados cuando se configuran. Para practicar derivadas, puedo crear una tanda corta, mezclar las preguntas pendientes y ver las soluciones después de intentarlas."
    },
    fr: {
      summary: "Habitro prépare des séances quotidiennes de vocabulaire et de syntaxe du catalan, de grammaire espagnole et de mathématiques. L’historique m’aide à revenir sur mes erreurs.",
      details: "L’application web utilise React et Vite, et SQLite conserve les essais par type d’exercice. Elle accepte des banques de questions manuelles et des exercices générés lorsqu’ils sont configurés. Pour travailler les dérivées, je peux créer une petite série, mélanger les questions restantes et afficher les solutions après un essai."
    },
    de: {
      summary: "Habitro erstellt tägliche Übungseinheiten für katalanischen Wortschatz und Satzbau, spanische Grammatik und Mathematik. Der Verlauf hilft mir dabei, Fehler später erneut durchzugehen.",
      details: "Die Web-App nutzt React und Vite und speichert Versuche je Aufgabentyp in SQLite. Sie unterstützt manuelle Fragenpools und entsprechend konfigurierte automatisch erzeugte Aufgaben. Beim Üben von Ableitungen kann ich kleine Serien erstellen, offene Aufgaben mischen und Lösungen nach einem Versuch einblenden."
    },
    hu: {
      summary: "A Habitro napi gyakorlást állít össze katalán szókincsből és mondattanból, spanyol nyelvtanból és matematikából. Az előzményekből később újra átvehetem a hibáimat.",
      details: "A webalkalmazás Reactet és Vite-ot használ, az SQLite feladattípusonként tárolja a próbálkozásokat. Kézzel összeállított kérdésbankokat és beállítás esetén generált feladatokat is kezel. Deriválás gyakorlásakor rövid feladatsort készíthetek, megkeverhetem a hátralévő kérdéseket, és próbálkozás után megjeleníthetem a megoldásokat."
    }
  },
  calendar: {
    updated: "2026-12-23",
    en: {
      summary: "I kept typing the same lesson times into Google Calendar. Homework Calendar saves my timetable so I can add a class, test or homework assignment by choosing the lesson.",
      details: "The interface uses React, Vite, and Tailwind and stores recurring lesson times locally. The app sends the event straight to Google Calendar through its API. Netlify Functions handle Google OAuth on the server, so the connection survives page reloads and browser restarts."
    },
    es: {
      summary: "Escribía los mismos horarios de clase una y otra vez en Google Calendar. Homework Calendar guarda mi horario y me permite añadir una clase, un examen o una tarea seleccionando la asignatura.",
      details: "La interfaz está hecha con React, Vite y Tailwind y guarda localmente los horarios recurrentes. La aplicación envía el evento directamente a la API de Google Calendar. Netlify Functions gestiona OAuth en el servidor para mantener la conexión al recargar la página o reiniciar el navegador."
    },
    fr: {
      summary: "Je saisissais sans cesse les mêmes horaires de cours dans Google Agenda. Homework Calendar enregistre mon emploi du temps et me permet d’ajouter un cours, un contrôle ou un devoir en choisissant la matière.",
      details: "L’interface en React, Vite et Tailwind conserve localement les horaires récurrents. L’application envoie l’événement directement à l’API Google Agenda. Netlify Functions gère OAuth côté serveur pour conserver la connexion après un rechargement ou un redémarrage du navigateur."
    },
    de: {
      summary: "Ich tippte immer wieder dieselben Unterrichtszeiten in Google Kalender ein. Homework Calendar speichert meinen Stundenplan, sodass ich durch Auswahl eines Fachs eine Stunde, eine Prüfung oder eine Hausaufgabe eintragen kann.",
      details: "Die Oberfläche mit React, Vite und Tailwind speichert wiederkehrende Unterrichtszeiten lokal. Die App sendet den Termin direkt an die Google-Kalender-API. Netlify Functions verarbeitet Google OAuth auf dem Server, damit die Verbindung beim Neuladen und nach Browser-Neustarts bestehen bleibt."
    },
    hu: {
      summary: "Újra és újra beírtam ugyanazokat az időpontokat a Google Naptárba. A Homework Calendar elmenti az órarendemet, így a megfelelő órát kiválasztva adhatok hozzá tanórát, dolgozatot vagy házi feladatot.",
      details: "A React, Vite és Tailwind alapú felület helyben tárolja az ismétlődő óra-időpontokat. Az esemény közvetlenül a Google Naptár API-jába kerül. A Netlify Functions a szerveren kezeli a Google OAuth-kapcsolatot, így az frissítés vagy böngésző-újraindítás után is megmarad."
    }
  },
  "marvella-design": {
    updated: "2026-12-23",
    en: {
      summary: "Marvella Design was my first startup idea, built around three web design packages priced at €270, €349, and €429. Hosting, maintenance, and site updates were optional, so clients could see what they would pay up front and choose any ongoing services separately. The service is inactive for now.",
      details: "I built the responsive site with React and Vite and added a client portal using Firebase Authentication for Google and email sign-in. The site supports five languages and can display prices in five currencies."
    },
    es: {
      summary: "Marvella Design fue mi primera idea de startup, con tres paquetes de diseño web de 270 €, 349 € y 429 €. El alojamiento, el mantenimiento y las actualizaciones eran opcionales, de modo que cada cliente podía ver el coste inicial y contratar servicios continuos por separado. El servicio está inactivo por ahora.",
      details: "Desarrollé la web adaptable con React y Vite y añadí un portal con Firebase Authentication para iniciar sesión con Google o correo. La web admite cinco idiomas y cinco monedas."
    },
    fr: {
      summary: "Marvella Design était ma première idée de startup, avec trois forfaits de création de sites à 270 €, 349 € et 429 €. L’hébergement, la maintenance et les mises à jour étaient facultatifs, ce qui permettait de connaître le prix initial et de choisir séparément les services récurrents. Le service est à l’arrêt pour le moment.",
      details: "J’ai réalisé le site adaptatif avec React et Vite et ajouté un portail avec Firebase Authentication pour se connecter via Google ou par e-mail. Le site propose cinq langues et cinq devises."
    },
    de: {
      summary: "Marvella Design war meine erste Startup-Idee mit drei Webdesign-Paketen für 270 €, 349 € und 429 €. Hosting, Wartung und Aktualisierungen waren optional, sodass Kunden den Einstiegspreis kannten und laufende Dienste separat wählen konnten. Der Dienst ist derzeit inaktiv.",
      details: "Ich habe die responsive Website mit React und Vite und das Kundenportal mit Firebase Authentication für die Anmeldung per Google oder E-Mail gebaut. Die Seite unterstützt fünf Sprachen und fünf Währungen."
    },
    hu: {
      summary: "A Marvella Design volt az első startupötletem, három webdesign-csomaggal 270, 349 és 429 euróért. A tárhely, karbantartás és frissítések opcionálisak voltak, így az ügyfelek előre láthatták a kezdőárat, és külön választhattak folyamatos szolgáltatásokat. A szolgáltatás jelenleg szünetel.",
      details: "A reszponzív webhelyet Reacttel és Vite-tal, az ügyfélportált pedig Firebase Authenticationnel készítettem Google- és e-mailes bejelentkezéshez. Az oldal öt nyelvet és öt pénznemet támogat."
    }
  }
};

export function getProjectOverview(projectId, language) {
  return projectOverviews[projectId][language];
}

export function getProjectUpdated(projectId) {
  return projectOverviews[projectId].updated;
}
