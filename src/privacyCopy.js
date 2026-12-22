const PRIVACY_SECTIONS = [
  {
    heading: "Contact form",
    text: "When you send a message, the site stores your name, email address, and message in Firebase Realtime Database so I can read and respond to it. The submission also includes the page and URL, the site language, the referring page when available, your browser’s time zone, and submission timestamps.",
  },
  {
    heading: "Cookie choices and browser storage",
    text: "Selecting Accept or Decline sends your choice to Firebase Realtime Database. The record includes the page and URL, referrer when available, site and browser language, browser user agent, whether cookies are enabled, screen and viewport dimensions, time zone, and timestamps. The site stores your choice and theme in your browser’s local storage and caches the GitHub contributions shown on the homepage there. Clear this site’s browser data to reset those local settings.",
  },
  {
    heading: "Third-party services",
    text: "The site requests its typeface from Google Fonts and loads the homepage contribution chart from a third-party GitHub contributions API. These providers receive your browser’s requests. Links to GitHub, Google Docs, and Gmail open services with their own privacy policies.",
  },
];

const translatedSections = {
  es: [
    { heading: "Formulario de contacto", text: "Al enviar un mensaje, se guardan tu nombre, correo electrónico y mensaje en Firebase Realtime Database para que pueda leerlo y responderte. El envío también incluye la página y su URL, el idioma del sitio, la página de procedencia cuando está disponible, la zona horaria del navegador y las fechas y horas del envío." },
    { heading: "Preferencias de cookies y almacenamiento del navegador", text: "Al seleccionar Aceptar o Rechazar, se guarda tu elección en Firebase Realtime Database. El registro incluye la página y su URL, la procedencia cuando está disponible, los idiomas del sitio y del navegador, el identificador de navegador, si admite cookies, las dimensiones de pantalla y ventana, la zona horaria y las fechas y horas. El sitio guarda tu elección y el tema en el almacenamiento local del navegador y conserva allí una copia de las contribuciones de GitHub que se muestran en la portada. Borra los datos del sitio en el navegador para restablecer estas preferencias." },
    { heading: "Servicios de terceros", text: "El sitio solicita su tipografía a Google Fonts y carga el gráfico de contribuciones mediante una API externa de contribuciones de GitHub. Estos proveedores reciben las solicitudes del navegador. Los enlaces a GitHub, Google Docs y Gmail abren servicios con sus propias políticas de privacidad." },
  ],
  fr: [
    { heading: "Formulaire de contact", text: "Lorsque vous envoyez un message, le site conserve votre nom, votre adresse e-mail et votre message dans Firebase Realtime Database pour que je puisse le lire et vous répondre. L’envoi comprend aussi la page et son URL, la langue du site, la page d’origine si elle est disponible, le fuseau horaire du navigateur et les horodatages de l’envoi." },
    { heading: "Choix de cookies et stockage local", text: "Choisir Accepter ou Refuser enregistre votre décision dans Firebase Realtime Database. Le registre comprend la page et son URL, la page d’origine si elle est disponible, les langues du site et du navigateur, l’identifiant du navigateur, l’activation des cookies, les dimensions de l’écran et de la fenêtre, le fuseau horaire et les horodatages. Le navigateur conserve localement votre choix, votre thème et une copie des contributions GitHub affichées sur l’accueil. Effacez les données du site dans votre navigateur pour réinitialiser ces réglages." },
    { heading: "Services tiers", text: "Le site charge sa police depuis Google Fonts et le graphique d’activité via une API tierce de contributions GitHub. Ces fournisseurs reçoivent les requêtes de votre navigateur. Les liens vers GitHub, Google Docs et Gmail ouvrent des services soumis à leurs propres politiques de confidentialité." },
  ],
  de: [
    { heading: "Kontaktformular", text: "Wenn du eine Nachricht sendest, speichert die Website deinen Namen, deine E-Mail-Adresse und den Nachrichtentext in Firebase Realtime Database, damit ich sie lesen und beantworten kann. Die Übermittlung umfasst auch die Seite und ihre URL, die Website-Sprache, die verweisende Seite, sofern verfügbar, die Zeitzone des Browsers und den Zeitpunkt der Übermittlung." },
    { heading: "Cookie-Auswahl und Browserspeicher", text: "Mit Akzeptieren oder Ablehnen wird deine Auswahl in Firebase Realtime Database gespeichert. Der Datensatz enthält die Seite und ihre URL, die verweisende Seite, sofern verfügbar, die Website- und Browsersprache, die Browserkennung, die Cookie-Einstellung, die Bildschirm- und Fenstergröße, die Zeitzone und Zeitstempel. Deine Auswahl, das Farbschema und eine Kopie der auf der Startseite gezeigten GitHub-Beiträge bleiben im lokalen Browserspeicher. Lösche die Website-Daten im Browser, um die lokalen Einstellungen zurückzusetzen." },
    { heading: "Dienste von Drittanbietern", text: "Die Website lädt ihre Schrift von Google Fonts und das Diagramm auf der Startseite über eine externe API für GitHub-Beiträge. Diese Anbieter erhalten die Anfragen deines Browsers. Links zu GitHub, Google Docs und Gmail öffnen Dienste mit eigenen Datenschutzerklärungen." },
  ],
  hu: [
    { heading: "Kapcsolatfelvételi űrlap", text: "Üzenet küldésekor az oldal a nevedet, e-mail-címedet és az üzenetet a Firebase Realtime Database adatbázisban tárolja, hogy elolvashassam és válaszolhassak. A beküldés része az oldal és annak URL-je, az oldal nyelve, az előző oldal címe, ha elérhető, a böngésző időzónája és a beküldés időpontja." },
    { heading: "Sütiválasztás és böngészőtárhely", text: "Az Elfogadom vagy az Elutasítom kiválasztása esetén a döntésed a Firebase Realtime Database adatbázisba kerül. A bejegyzés tartalmazza az oldalt és URL-jét, a hivatkozó oldalt, ha elérhető, a webhely és a böngésző nyelvét, a böngésző azonosítóját, a sütik engedélyezését, a képernyő és a böngészőablak méretét, az időzónát és az időbélyegeket. A választást, a témát és a kezdőlapon megjelenő GitHub-hozzájárulások másolatát a böngésző helyi tárhelye őrzi. Ezek visszaállításához töröld a webhely adatait a böngészőben." },
    { heading: "Külső szolgáltatások", text: "Az oldal a Google Fonts szolgáltatásból tölti be a betűtípust, a kezdőlap grafikonjához pedig egy külső GitHub-hozzájárulási API-t használ. Ezek a szolgáltatók megkapják a böngésző kéréseit. A GitHub, a Google Docs és a Gmail hivatkozásai saját adatvédelmi szabályzattal rendelkező szolgáltatásokat nyitnak meg." },
  ],
};

export function getPrivacySections(language) {
  return translatedSections[language] ?? PRIVACY_SECTIONS;
}
