export type Language = "de" | "en";

interface PrivacySection {
  title: string;
  paragraphs: string[];
  list?: string[];
  links?: { label: string; url: string }[];
}

interface PrivacyContent {
  title: string;
  updated: string;
  back: string;
  toggleTheme: string;
  sections: PrivacySection[];
}

const CONTACT_EMAIL = "malwareuniverse@hackwiki.de";
const API_HOST = "reducer.malwareuniverse.org";

const GITHUB_PRIVACY =
  "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";
const GITHUB_PAGES =
  "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection";
const CONTABO_PRIVACY = "https://contabo.com/de/legal/privacy/";
const PROTON_PRIVACY = "https://proton.me/legal/privacy";
const MALWARE_BAZAAR = "https://bazaar.abuse.ch/";
const AUTHORITY = "https://www.lda.brandenburg.de/";

export const privacyContent: Record<Language, PrivacyContent> = {
  de: {
    title: "Datenschutzerklärung",
    updated: "Stand: 29. Dezember 2026",
    back: "← Zurück zum Visualizer",
    toggleTheme: "Helles/dunkles Design umschalten",
    sections: [
      {
        title: "Verantwortlicher",
        paragraphs: [
          "Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:",
          `Sebastian Feustel, E-Mail: ${CONTACT_EMAIL}`,
        ],
      },
      {
        title: "Das Wichtigste in Kürze",
        paragraphs: [
          "Diese Website setzt keine Cookies und verwendet weder Analyse- oder Tracking-Dienste noch Werbung. Daten über dich fallen nur beim technischen Abruf der Website und ihrer Programmierschnittstelle (API) an sowie dann, wenn du mir eine E-Mail schreibst. Außerdem zeigt die Website öffentlich verfügbare Angaben zu Schadsoftware an, die Pseudonyme oder Namen der Melder enthalten können.",
        ],
      },
      {
        title: "Hosting der Website über GitHub Pages",
        paragraphs: [
          "Die Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub, Inc. (San Francisco, USA) und der GitHub B.V. (Prins Bernhardplein 200, Amsterdam, Niederlande). Beim Aufruf übermittelt dein Browser technisch notwendige Daten an GitHub, insbesondere IP-Adresse, Datum und Uhrzeit, abgerufene Adresse, gegebenenfalls die zuvor besuchte Seite (Referrer) sowie Angaben zu Browser, Betriebssystem und bevorzugter Sprache.",
          "Die Verarbeitung ist nötig, um die Website auszuliefern und ihre Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt im sicheren und zuverlässigen Betrieb. Ohne diese Daten kann die Seite nicht angezeigt werden.",
          "Nach eigenen Angaben speichert GitHub die IP-Adressen der Besucher von GitHub-Pages-Seiten zu Sicherheitszwecken. Ich habe keinen Zugriff auf diese Protokolle und keinen Einfluss auf ihre Speicherdauer.",
          "Dabei können Daten in die USA übertragen werden. GitHub ist nach eigenen Angaben unter dem EU-U.S. Data Privacy Framework zertifiziert (Angemessenheitsbeschluss der EU-Kommission, Art. 45 DSGVO) und stützt sich im Übrigen in der Regel auf Standardvertragsklauseln.",
        ],
        links: [
          { label: "Datenschutzerklärung von GitHub", url: GITHUB_PRIVACY },
          { label: "Datenerhebung bei GitHub Pages", url: GITHUB_PAGES },
        ],
      },
      {
        title: "API-Server bei Contabo",
        paragraphs: [
          `Die angezeigten Malware-Daten stammen von einem eigenen Server unter ${API_HOST}. Dein Browser ruft ihn beim Öffnen des Visualizers automatisch und danach bei jeder Änderung der Abfrage auf. Der Server steht bei der Contabo GmbH, Welfenstraße 22, 81541 München, Deutschland, die ihn als Hosting-Anbieter für mich betreibt.`,
          "Dabei werden folgende Daten verarbeitet:",
        ],
        list: [
          "IP-Adresse sowie Datum und Uhrzeit der Anfrage",
          "abgerufene Adresse mit den gewählten Einstellungen (Sammlung, Verfahren und Anzahl der Dimensionen)",
          "Herkunft der Anfrage (Origin/Referrer) sowie Angaben zu Browser, Betriebssystem und bevorzugter Sprache",
        ],
      },
      {
        title: "Zweck, Rechtsgrundlage und Speicherdauer beim API-Server",
        paragraphs: [
          "Die Verarbeitung ist nötig, um die angeforderten Daten auszuliefern, Fehler zu beheben und Angriffe abzuwehren. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt im sicheren und zuverlässigen Betrieb. Ohne diese Daten kann die Visualisierung nicht geladen werden.",
          "Soweit diese Daten in Server-Protokollen gespeichert werden, werden sie nur so lange aufbewahrt, wie es für die Fehlersuche und die Sicherheit des Servers erforderlich ist. Zur Aufklärung eines konkreten Sicherheitsvorfalls können sie bis zu dessen Abschluss gespeichert bleiben.",
        ],
        links: [
          { label: "Datenschutzerklärung von Contabo", url: CONTABO_PRIVACY },
        ],
      },
      {
        title: "Angaben zu Meldern von Schadsoftware",
        paragraphs: [
          "Der Visualizer zeigt Metadaten zu Schadsoftware aus MalwareBazaar an, einer öffentlich zugänglichen Datenbank von abuse.ch. Dazu gehört das Feld „Reporter“ mit dem Benutzernamen der Person oder Stelle, die eine Datei dort gemeldet hat. Dieser kann ein Pseudonym oder ein Name sein. Ich erhebe diese Angaben nicht bei den Betroffenen selbst, sondern übernehme sie aus dieser Quelle.",
          "Zweck ist die Analyse und Erforschung von Schadsoftware einschließlich der Angabe, von wem eine Meldung stammt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt in der IT-Sicherheitsforschung. Die Angaben sind für alle Besucher dieser Website abrufbar und bleiben gespeichert, solange der jeweilige Datensatz für diesen Zweck benötigt wird.",
          `Wenn du als Melder aufgeführt bist und das nicht möchtest, schreibe mir bitte an ${CONTACT_EMAIL}.`,
        ],
        links: [{ label: "MalwareBazaar von abuse.ch", url: MALWARE_BAZAAR }],
      },
      {
        title: "Lokaler Speicher (localStorage)",
        paragraphs: [
          "Wenn du das Design über die Schaltfläche umstellst, wird deine Auswahl unter dem Namen „theme“ (hell oder dunkel) im lokalen Speicher deines Browsers abgelegt, damit sie beim nächsten Besuch erhalten bleibt.",
          "Dieser Wert bleibt auf deinem Gerät, wird nicht an mich oder Dritte übertragen und enthält keine Kennung. Die Speicherung ist für die von dir ausdrücklich gewünschte Funktion unbedingt erforderlich und daher nach § 25 Abs. 2 Nr. 2 TDDDG ohne Einwilligung zulässig. Der Eintrag bleibt bestehen, bis du ihn über die Einstellungen deines Browsers löschst.",
        ],
      },
      {
        title: "Kontakt per E-Mail über Proton",
        paragraphs: [
          "Wenn du mir eine E-Mail schreibst, verarbeite ich deine E-Mail-Adresse, den Inhalt der Nachricht und weitere von dir mitgeteilte Angaben, um dein Anliegen zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen). Machst du Datenschutzrechte geltend, ist es Art. 6 Abs. 1 lit. c DSGVO. Die Angaben sind freiwillig; ohne sie kann ich dir allerdings nicht antworten.",
          "Mein Postfach wird von der Proton AG in der Schweiz betrieben. Für die Schweiz besteht ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).",
          "Ich lösche die Nachrichten, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.",
        ],
        links: [
          { label: "Datenschutzerklärung von Proton", url: PROTON_PRIVACY },
        ],
      },
      {
        title: "Deine Rechte",
        paragraphs: [
          "Du hast im Rahmen der gesetzlichen Voraussetzungen folgende Rechte:",
        ],
        list: [
          "Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)",
          "Berichtigung unrichtiger Daten (Art. 16 DSGVO)",
          "Löschung (Art. 17 DSGVO)",
          "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
          "Datenübertragbarkeit (Art. 20 DSGVO)",
        ],
      },
      {
        title: "Widerspruchsrecht (Art. 21 DSGVO)",
        paragraphs: [
          "Soweit ich Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeite, kannst du dieser Verarbeitung aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen.",
          `Zur Ausübung deiner Rechte genügt eine E-Mail an ${CONTACT_EMAIL}.`,
        ],
      },
      {
        title: "Beschwerderecht",
        paragraphs: [
          "Du kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren, insbesondere an deinem Aufenthaltsort, deinem Arbeitsplatz oder dem Ort des mutmaßlichen Verstoßes (Art. 77 DSGVO). Die für mich zuständige Behörde ist:",
          "Die Landesbeauftragte für den Datenschutz und für das Recht auf Akteneinsicht Brandenburg, Stahnsdorfer Damm 77, 14532 Kleinmachnow, E-Mail: poststelle@lda.brandenburg.de",
        ],
        links: [{ label: "Website der Landesbeauftragten", url: AUTHORITY }],
      },
      {
        title: "Automatisierte Entscheidungen",
        paragraphs: [
          "Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht statt.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated:
      "Last updated: 29 December 2026. This is a translation; the German version is authoritative.",
    back: "← Back to the visualizer",
    toggleTheme: "Toggle light/dark mode",
    sections: [
      {
        title: "Controller",
        paragraphs: [
          "The controller responsible for data processing on this website under the General Data Protection Regulation (GDPR) is:",
          `Sebastian Feustel, email: ${CONTACT_EMAIL}`,
        ],
      },
      {
        title: "The short version",
        paragraphs: [
          "This website sets no cookies and uses no analytics, tracking or advertising. Data about you is only processed when the website and its programming interface (API) are technically requested and when you send me an email. The website also displays publicly available information about malware, which may include pseudonyms or names of the people who reported it.",
        ],
      },
      {
        title: "Website hosting on GitHub Pages",
        paragraphs: [
          "The website is hosted on GitHub Pages, a service of GitHub, Inc. (San Francisco, USA) and GitHub B.V. (Prins Bernhardplein 200, Amsterdam, Netherlands). When you open it, your browser sends technically necessary data to GitHub, in particular your IP address, date and time, the requested address, where applicable the previously visited page (referrer), and details of your browser, operating system and preferred language.",
          "This processing is necessary to deliver the website and keep it secure. The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is secure and reliable operation. The page cannot be displayed without this data.",
          "GitHub states that it stores the IP addresses of visitors to GitHub Pages sites for security purposes. I have no access to these logs and no influence on how long they are kept.",
          "Data may be transferred to the USA in the process. GitHub states that it is certified under the EU-U.S. Data Privacy Framework (adequacy decision of the European Commission, Art. 45 GDPR) and otherwise generally relies on standard contractual clauses.",
        ],
        links: [
          { label: "GitHub privacy statement", url: GITHUB_PRIVACY },
          { label: "GitHub Pages data collection", url: GITHUB_PAGES },
        ],
      },
      {
        title: "API server at Contabo",
        paragraphs: [
          `The malware data shown comes from my own server at ${API_HOST}. Your browser contacts it automatically when you open the visualizer and again whenever you change the query. The server is hosted by Contabo GmbH, Welfenstraße 22, 81541 Munich, Germany, which operates it for me as hosting provider.`,
          "The following data is processed:",
        ],
        list: [
          "IP address and date and time of the request",
          "requested address including the selected settings (collection, method and number of dimensions)",
          "origin of the request (origin/referrer) and details of your browser, operating system and preferred language",
        ],
      },
      {
        title: "Purpose, legal basis and retention for the API server",
        paragraphs: [
          "This processing is necessary to deliver the requested data, fix errors and fend off attacks. The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is secure and reliable operation. The visualization cannot be loaded without this data.",
          "Where this data is stored in server logs, it is kept only for as long as necessary for troubleshooting and server security. It may be kept until a specific security incident has been resolved.",
        ],
        links: [{ label: "Contabo privacy policy", url: CONTABO_PRIVACY }],
      },
      {
        title: "Information about malware reporters",
        paragraphs: [
          "The visualizer displays malware metadata from MalwareBazaar, a publicly accessible database run by abuse.ch. This includes the “Reporter” field with the user name of the person or organization that reported a file there, which may be a pseudonym or a name. I do not collect this information from the people concerned but take it from this source.",
          "The purpose is malware analysis and research, including stating who made a report. The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is IT security research. The information is accessible to all visitors of this website and remains stored for as long as the respective record is needed for this purpose.",
          `If you are listed as a reporter and do not want this, please write to me at ${CONTACT_EMAIL}.`,
        ],
        links: [{ label: "MalwareBazaar by abuse.ch", url: MALWARE_BAZAAR }],
      },
      {
        title: "Local storage",
        paragraphs: [
          "If you change the theme with the button, your choice is saved in your browser's local storage under the name “theme” (light or dark) so that it is kept for your next visit.",
          "This value stays on your device, is not transmitted to me or third parties, and contains no identifier. Storing it is strictly necessary for the function you explicitly requested and is therefore permitted without consent under Section 25(2) no. 2 of the German TDDDG. The entry remains until you delete it in your browser settings.",
        ],
      },
      {
        title: "Contact by email via Proton",
        paragraphs: [
          "If you send me an email, I process your email address, the content of your message and any other details you provide in order to handle your request. The legal basis is Art. 6(1)(f) GDPR (legitimate interest in answering enquiries). If you exercise data protection rights, it is Art. 6(1)(c) GDPR. Providing this data is voluntary, but I cannot reply without it.",
          "My mailbox is operated by Proton AG in Switzerland. The European Commission has issued an adequacy decision for Switzerland (Art. 45 GDPR).",
          "I delete messages once they are no longer needed to handle the request, unless statutory retention obligations apply.",
        ],
        links: [{ label: "Proton privacy policy", url: PROTON_PRIVACY }],
      },
      {
        title: "Your rights",
        paragraphs: [
          "Subject to the statutory requirements, you have the following rights:",
        ],
        list: [
          "access to your stored data (Art. 15 GDPR)",
          "rectification of inaccurate data (Art. 16 GDPR)",
          "erasure (Art. 17 GDPR)",
          "restriction of processing (Art. 18 GDPR)",
          "data portability (Art. 20 GDPR)",
        ],
      },
      {
        title: "Right to object (Art. 21 GDPR)",
        paragraphs: [
          "Where I process data on the basis of Art. 6(1)(f) GDPR, you may object to this processing at any time on grounds relating to your particular situation.",
          `To exercise your rights, simply send an email to ${CONTACT_EMAIL}.`,
        ],
      },
      {
        title: "Right to lodge a complaint",
        paragraphs: [
          "You may lodge a complaint with a data protection supervisory authority, in particular at your place of residence, your place of work or the place of the alleged infringement (Art. 77 GDPR). The authority responsible for me is:",
          "Die Landesbeauftragte für den Datenschutz und für das Recht auf Akteneinsicht Brandenburg, Stahnsdorfer Damm 77, 14532 Kleinmachnow, Germany, email: poststelle@lda.brandenburg.de",
        ],
        links: [
          { label: "Website of the Brandenburg authority", url: AUTHORITY },
        ],
      },
      {
        title: "Automated decisions",
        paragraphs: [
          "No automated decision-making, including profiling (Art. 22 GDPR), takes place.",
        ],
      },
    ],
  },
};
