/**
 * All translatable content (English + German) in one place.
 * Edit the texts here; every section reads from this file.
 */
import type { Text } from "@/context/LanguageContext";

export const NAV_LINKS: { id: string; label: Text }[] = [
  { id: "projects", label: { en: "Projects", de: "Projekte" } },
  { id: "about", label: { en: "About", de: "Über mich" } },
  { id: "skills", label: { en: "Skills", de: "Kenntnisse" } },
  { id: "courses", label: { en: "Courses", de: "Kurse" } },
  { id: "contact", label: { en: "Contact", de: "Kontakt" } },
];

// Hero

export const HERO = {
  eyebrow: {
    en: "Aspiring software developer · Python",
    de: "Angehender Softwareentwickler · Python",
  } as Text,
  open: { en: "Open to Ausbildung", de: "Offen für eine Ausbildung" } as Text,
  location: {
    en: "Casablanca → Germany",
    de: "Casablanca → Deutschland",
  } as Text,
  intro: {
    en: "I build small, practical web apps with Python and learn by shipping them. Next step: an Ausbildung as Fachinformatiker für Anwendungsentwicklung in Germany.",
    de: "Ich baue kleine, praktische Web-Apps mit Python und lerne, indem ich sie veröffentliche. Nächster Schritt: eine Ausbildung zum Fachinformatiker für Anwendungsentwicklung in Deutschland.",
  } as Text,
  focusLabel: { en: "Focus", de: "Fokus" } as Text,
  focus: ["Python", "SQL", "Streamlit", "REST APIs"],
  explore: { en: "Explore projects", de: "Projekte ansehen" } as Text,
  photoAlt: {
    en: "Portrait of Yassine El Mourabit",
    de: "Porträt von Yassine El Mourabit",
  } as Text,
};

// Projects

export type MockupKind = "tracker" | "invoice" | "explorer";

export type Project = {
  name: string;
  summary: Text;
  points: Text[];
  stack: string[];
  /** Streamlit app (opens in a new tab) */
  liveUrl: string;
  /** Source code on GitHub */
  github: string;
  mockup: MockupKind;
  /**
   * Optional real screenshot. Put the file in  public/projects/  and write
   * its path here, e.g. "/projects/tracker.webp". Without it, a drawn
   * browser mockup is shown.
   */
  screenshot?: string;
};

export const PROJECTS_UI = {
  label: { en: "Selected projects", de: "Ausgewählte Projekte" } as Text,
  title: {
    pre: { en: "Three live apps. ", de: "Drei Live-Apps. " } as Text,
    em: { en: "Try them.", de: "Probieren Sie sie aus." } as Text,
  },
  launch: { en: "Open live app", de: "Live-App öffnen" } as Text,
  source: { en: "Source code", de: "Quellcode" } as Text,
  cursor: { en: "Open app ↗", de: "App öffnen ↗" } as Text,
  live: { en: "Live app", de: "Live-App" } as Text,
  newTab: { en: "(opens in a new tab)", de: "(öffnet in neuem Tab)" } as Text,
  cliPre: { en: "Looking for command-line tools? ", de: "Suchen Sie Kommandozeilen-Tools? " } as Text,
  cliLink: {
    en: "3 more Python CLI utilities on GitHub →",
    de: "3 weitere Python-CLI-Programme auf GitHub →",
  } as Text,
};

export const PROJECTS: Project[] = [
  {
    name: "German Invoice Generator",
    summary: {
      en: "A Streamlit app that builds printable German invoices (Rechnungen) from editable sender, client and line-item data. The calculation logic lives in its own Python module: it computes net, VAT and gross totals at 19%, 7% or 0% (with the § 19 UStG note), formats amounts the German way and escapes all input before generating the HTML invoice.",
      de: "Eine Streamlit-App, die aus frei bearbeitbaren Absender-, Kunden- und Leistungsdaten druckbare deutsche Rechnungen erstellt. Die Berechnungslogik liegt in einem eigenen Python-Modul: Es ermittelt Netto-, MwSt.- und Bruttobetrag bei 19 %, 7 % oder 0 % (mit Hinweis nach § 19 UStG), formatiert Beträge nach deutscher Schreibweise und maskiert alle Eingaben, bevor die HTML-Rechnung erzeugt wird.",
    },
    points: [
      { en: "MwSt. at 19%, 7% or 0% (§ 19 UStG)", de: "MwSt. mit 19 %, 7 % oder 0 % (§ 19 UStG)" },
      { en: "Live preview and HTML download (print to PDF)", de: "Live-Vorschau und HTML-Download (als PDF druckbar)" },
      { en: "Separate calculation module, German number format", de: "Eigenes Rechenmodul, deutsches Zahlenformat" },
    ],
    stack: ["Python", "Streamlit", "HTML/CSS"],
    liveUrl: "https://german-invoice-generator.streamlit.app/",
    github: "https://github.com/its-yassine/German-Invoice-Generator",
    mockup: "invoice",
  },
  {
    name: "Ausbildung Tracker",
    summary: {
      en: "A Streamlit app for managing Ausbildung applications, backed by a SQLite database. It implements full CRUD operations with parameterized SQL queries, stores the entries in a SQLite file and calculates the status overview with SQL GROUP BY. The database layer is kept in its own module, separate from the interface.",
      de: "Eine Streamlit-App zur Verwaltung von Ausbildungsbewerbungen mit SQLite-Datenbank. Sie setzt vollständige CRUD-Operationen mit parametrisierten SQL-Abfragen um, speichert die Einträge in einer SQLite-Datei und berechnet die Statusübersicht per SQL GROUP BY. Die Datenbankschicht liegt getrennt von der Oberfläche in einem eigenen Modul.",
    },
    points: [
      { en: "Create, change status and delete applications (CRUD)", de: "Bewerbungen anlegen, Status ändern und löschen (CRUD)" },
      { en: "Status overview with SQL GROUP BY", de: "Statusübersicht per SQL GROUP BY" },
      { en: "Filter by city, data stored in SQLite", de: "Nach Stadt filtern, Daten in SQLite gespeichert" },
    ],
    stack: ["Python", "Streamlit", "SQLite"],
    liveUrl: "https://ausbildung-tracker.streamlit.app/",
    github: "https://github.com/its-yassine/Ausbildung-Tracker",
    mockup: "tracker",
  },
  {
    name: "GitHub Repository Explorer",
    summary: {
      en: "A Streamlit dashboard that loads public GitHub profiles and repositories from the GitHub REST API and processes the JSON responses with Requests and Pandas. It handles errors such as unknown users, rate limits and connection problems, and lets users filter by language and stars, sort the results and view a language chart. The API calls are kept in a separate module.",
      de: "Ein Streamlit-Dashboard, das öffentliche GitHub-Profile und Repositories über die GitHub-REST-API lädt und die JSON-Antworten mit Requests und Pandas verarbeitet. Es behandelt Fehler wie unbekannte Nutzer, Rate-Limits und Verbindungsprobleme und erlaubt Filter nach Sprache und Sternen, Sortierung sowie ein Sprachdiagramm. Die API-Aufrufe liegen in einem eigenen Modul.",
    },
    points: [
      { en: "Search public GitHub users", de: "Öffentliche GitHub-Nutzer suchen" },
      { en: "Filter by language and stars, sort results", de: "Nach Sprache und Sternen filtern, Ergebnisse sortieren" },
      { en: "Error handling for 404, rate limit and network issues", de: "Fehlerbehandlung für 404, Rate-Limit und Netzwerkprobleme" },
    ],
    stack: ["Python", "Streamlit", "REST API", "Requests", "Pandas"],
    liveUrl: "https://repository-explorer.streamlit.app/",
    github: "https://github.com/its-yassine/GitHub-Repository-Explorer",
    mockup: "explorer",
  },
];

// About

export const ABOUT = {
  label: { en: "About", de: "Über mich" } as Text,
  lead: {
    en: { pre: "I learn by ", em: "solving real problems", post: ": I take a concrete need, break it down and build a working solution with Python, SQL and Git." },
    de: { pre: "Ich lerne, indem ich ", em: "echte Probleme löse", post: ": Ich nehme einen konkreten Bedarf, zerlege ihn und baue mit Python, SQL und Git eine funktionierende Lösung." },
  },
  body: {
    en: "With a bachelor's degree in Marketing and Commerce, I'm now focused on software development. I enjoy building practical applications, exploring databases and APIs, and writing clean, readable code. I'm working toward an Ausbildung as a Fachinformatiker für Anwendungsentwicklung in Germany.",
    de: "Mit einem Bachelorabschluss in Marketing und Handel konzentriere ich mich nun auf die Softwareentwicklung. Ich entwickle gerne praktische Anwendungen, beschäftige mich mit Datenbanken und APIs und schreibe sauberen, gut lesbaren Code. Mein Ziel ist es, eine Ausbildung zum Fachinformatiker für Anwendungsentwicklung in Deutschland zu absolvieren.",
  } as Text,
  goalLabel: { en: "Goal", de: "Ziel" } as Text,
  goal: {
    en: "Ausbildung as a Fachinformatiker für Anwendungsentwicklung in Germany.",
    de: "Ausbildung zum Fachinformatiker für Anwendungsentwicklung in Deutschland.",
  } as Text,
  focusLabel: { en: "Currently working on", de: "Woran ich gerade arbeite" } as Text,
  focus: [
    { en: "Improving Python", de: "Python weiter vertiefen" },
    { en: "Software development fundamentals", de: "Grundlagen der Softwareentwicklung" },
    { en: "Git and GitHub", de: "Git und GitHub" },
    { en: "Building practical projects", de: "Praxisnahe Projekte bauen" },
    { en: "Problem-solving skills", de: "Problemlösungsfähigkeiten" },
    { en: "Learning German", de: "Deutsch lernen" },
  ] as Text[],
};

// Skills

export const SKILLS = {
  label: { en: "Skills & technologies", de: "Kenntnisse & Technologien" } as Text,
  groups: [
    { title: { en: "Programming", de: "Programmierung" }, items: ["Python", "SQL"] },
    { title: { en: "Web & frameworks", de: "Web & Frameworks" }, items: ["Streamlit", "HTML", "CSS"] },
    { title: { en: "Databases", de: "Datenbanken" }, items: ["SQLite"] },
    { title: { en: "Tools", de: "Werkzeuge" }, items: ["Git", "GitHub"] },
    { title: { en: "Other", de: "Weiteres" }, items: ["REST APIs", "JSON", "Command line", "File handling"] },
  ] as { title: Text; items: string[] }[],
};

// Courses & Certifications

/**
 * Courses. To add one, copy a block in COURSES below.
 * Required: title, institution. Optional: date (e.g. "March 2025"),
 * url (certificate link) and image (e.g. "/courses/python.png", file in public/courses/).
 * Optional fields only appear on the site when they are set.
 */
export type Course = {
  title: string;
  institution: string;
  date?: string;
  url?: string;
  image?: string;
};

export const COURSES: Course[] = [
  {
    title: "Python for Everybody Specialization",
    institution: "University of Michigan · Coursera",
    url: "https://coursera.org/share/6164c8165fa451d668ff55f07ae13f9d",
  },
  {
    title: "Introduction to Git and GitHub",
    institution: "Google · Coursera",
    url: "https://coursera.org/share/49795d32d41660ba3263715a314ecb3c",
  },
   {
    title: "SQL for Data Science",
    institution: "University of California, Davis · Coursera",
    url: "https://coursera.org/share/8ef6ca08dd8feb3dd29fab96c2f1870a",
  },
];

export const RESUME_LABEL = { en: "Resume", de: "Lebenslauf" } as Text;

export const COURSES_UI = {
  label: { en: "Courses & certifications", de: "Kurse & Zertifikate" } as Text,
  verify: { en: "Verify credential", de: "Zertifikat prüfen" } as Text,
  certificate: { en: "Certificate", de: "Zertifikat" } as Text,
  show: { en: "Show certificate", de: "Zertifikat anzeigen" } as Text,
  note: {
    en: "Completed on Coursera. More to come.",
    de: "Abgeschlossen auf Coursera. Weitere folgen.",
  } as Text,
};

// Contact / Footer

export const CONTACT = {
  label: { en: "Contact", de: "Kontakt" } as Text,
  title: {
    pre: { en: "Offering an Ausbildung? ", de: "Eine Ausbildung anzubieten? " } as Text,
    em: { en: "Let's talk.", de: "Sprechen wir." } as Text,
  },
  message: {
    en: "I'd be happy to hear from you. Write to me, or have a look at my code on GitHub.",
    de: "Ich freue mich über Ihre Nachricht. Schreiben Sie mir oder sehen Sie sich meinen Code auf GitHub an.",
  } as Text,
  copy: { en: "Copy", de: "Kopieren" } as Text,
  copied: { en: "Copied ✓", de: "Kopiert ✓" } as Text,
  linkedinMissing: {
    en: "add your URL in src/data/site.ts",
    de: "URL in src/data/site.ts ergänzen",
  } as Text,
};

export const CLOCK = {
  label: { en: "Local time", de: "Ortszeit" } as Text,
};

export const FOOTER = {
  tagline: { en: "Built with curiosity and Python.", de: "Mit Neugier und Python gebaut." } as Text,
  top: { en: "Back to top", de: "Nach oben" } as Text,
};
