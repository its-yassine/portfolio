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

/** Small interface labels shared by several components (navbar, hero, contact, links). */
export const UI_LABELS = {
  menu: { en: "Menu", de: "Menü" } as Text,
  close: { en: "Close", de: "Schließen" } as Text,
  email: { en: "Email", de: "E-Mail" } as Text,
  newTab: { en: "(opens in a new tab)", de: "(öffnet in neuem Tab)" } as Text,
  prev: { en: "Previous project", de: "Vorheriges Projekt" } as Text,
  next: { en: "Next project", de: "Nächstes Projekt" } as Text,
  slide: { en: "Show project", de: "Projekt anzeigen" } as Text,
};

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

export type MockupKind = "tracker" | "invoice" | "explorer" | "api";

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
  /** "api" shows API labels (live docs instead of a live app) */
  kind?: "app" | "api";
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
    pre: { en: "Four projects. ", de: "Vier Projekte. " } as Text,
    em: { en: "Try them.", de: "Probieren Sie sie aus." } as Text,
  },
  launch: { en: "Open live app", de: "Live-App öffnen" } as Text,
  liveApi: { en: "Live API", de: "Live-API" } as Text,
  docsApi: { en: "Open API docs", de: "API-Doku öffnen" } as Text,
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
    name: "F1 Stats API",
    kind: "api",
    summary: {
      en: "A REST API that serves Formula 1 statistics from my own SQLite database. Every season, race, driver and circuit is a URL, so other programs can ask questions and get structured JSON back.",
      de: "Eine REST-API, die Formel-1-Statistiken aus meiner eigenen SQLite-Datenbank bereitstellt. Jede Saison, jedes Rennen, jeder Fahrer und jede Strecke ist eine URL. Andere Programme können so Fragen stellen und strukturierte JSON-Antworten erhalten.",
    },
    points: [
      { en: "Five endpoints with SQL JOINs, GROUP BY and parameterized queries", de: "Fünf Endpunkte mit SQL-JOINs, GROUP BY und parametrisierten Abfragen" },
      { en: "Input validation with Pydantic and 404 / 422 error handling", de: "Eingabevalidierung mit Pydantic und Fehlerbehandlung (404 / 422)" },
      { en: "Pytest tests on a separate database, no real API calls", de: "Pytest-Tests mit separater Datenbank, ohne echte API-Aufrufe" },
    ],
    stack: ["Python", "FastAPI", "SQLite", "Pytest", "Vercel"],
    liveUrl: "https://f1-stats-api.vercel.app/docs",
    github: "https://github.com/its-yassine/f1-stats-api",
    mockup: "api",
  },
  {
    name: "German Invoice Generator",
    summary: {
      en: "A practical invoice tool for German freelancers and small businesses. It calculates VAT, formats every amount locally and generates a clean printable invoice from editable data.",
      de: "Ein praktisches Rechnungsprogramm für deutsche Freelancer und Kleinunternehmen. Es berechnet die MwSt., formatiert alle Beträge nach deutschem Standard und erzeugt aus editierbaren Daten eine übersichtliche, druckbare Rechnung.",
    },
    points: [
      { en: "MwSt. at 19%, 7% or 0% (§ 19 UStG)", de: "MwSt. mit 19 %, 7 % oder 0 % (§ 19 UStG)" },
      { en: "Live preview and PDF-ready HTML export", de: "Live-Vorschau und PDF-fähiger HTML-Export" },
      { en: "Reusable calculation module and input escaping", de: "Wiederverwendbares Rechenmodul und sichere Eingaben" },
    ],
    stack: ["Python", "Streamlit", "HTML/CSS"],
    liveUrl: "https://german-invoice-generator.streamlit.app/",
    github: "https://github.com/its-yassine/German-Invoice-Generator",
    mockup: "invoice",
  },
  {
    name: "Ausbildung Tracker",
    summary: {
      en: "A focused application tracker built around the German Ausbildung search. It keeps applications organized in SQLite and turns status data into a clear, filterable overview.",
      de: "Ein gezieltes Bewerbungs-Tracker-Tool für die deutsche Ausbildungsuche. Es organisiert Bewerbungen in SQLite und wandelt Statusdaten in eine klare, filterbare Übersicht.",
    },
    points: [
      { en: "Full CRUD with parameterized SQL queries", de: "Vollständiges CRUD mit parametrisierten SQL-Abfragen" },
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
      en: "A data dashboard that connects to the GitHub REST API, transforms JSON responses and helps developers discover repositories by language, popularity and activity.",
      de: "Ein Daten-Dashboard, das sich mit der GitHub-REST-API verbindet, JSON-Antworten aufbereitet und Entwickler dabei unterstützt, Repositorys nach Sprache, Popularität und Aktivität zu entdecken.",
    },
    points: [
      { en: "Search public GitHub users", de: "Öffentliche GitHub-Nutzer suchen" },
      { en: "Filter, sorting and language distribution chart", de: "Filter, Sortierung und Diagramm zur Sprachverteilung" },
      { en: "Handled 404, rate-limit and network errors", de: "Behandlung von 404-, Rate-Limit- und Netzwerkfehlern" },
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
    en: { pre: "I learn by ", em: "solving real problems", post: ": I break down a concrete need and ship a working solution with Python, SQL and Git." },
    de: { pre: "Ich lerne, indem ich ", em: "echte Probleme löse", post: ": Ich zerlege konkrete Anforderungen und realisiere mit Python, SQL und Git eine funktionierende Lösung." },
  },
  body: {
    en: "With a bachelor's degree in Marketing and Commerce, I bring a structured approach to learning software development. I enjoy working with databases and APIs, writing readable code and turning a clear requirement into a useful application.",
    de: "Mit einem Bachelorabschluss in Marketing und Handel bringe ich eine strukturierte Herangehensweise in die Softwareentwicklung ein. Ich arbeite gerne mit Datenbanken und APIs, schreibe gut lesbaren Code und setze klare Anforderungen in nützliche Anwendungen um.",
  } as Text,
  goalLabel: { en: "Goal", de: "Ziel" } as Text,
  goal: {
    en: "Ausbildung as a Fachinformatiker für Anwendungsentwicklung in Germany.",
    de: "Ausbildung zum Fachinformatiker für Anwendungsentwicklung in Deutschland.",
  } as Text,
};

// Skills

export const SKILLS = {
  label: { en: "Skills & technologies", de: "Kenntnisse & Technologien" } as Text,
  groups: [
    { title: { en: "Programming", de: "Programmierung" }, items: ["Python", "SQL"] },
    { title: { en: "Web & frameworks", de: "Web & Frameworks" }, items: ["FastAPI", "Streamlit", "HTML", "CSS"] },
    { title: { en: "Databases", de: "Datenbanken" }, items: ["SQLite"] },
    { title: { en: "Tools", de: "Werkzeuge" }, items: ["Git", "GitHub"] },
    { title: { en: "Testing & deployment", de: "Testen & Deployment" }, items: ["Pytest", "Pydantic", "Vercel"] },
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
  {
    title: "Hands-on Introduction to Linux Commands and Shell Scripting",
    institution: "IBM · Coursera",
    url: "https://coursera.org/share/c32ced7b0a2de3fd5ffe1a6c6774820e",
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
    en: "I am looking for an Ausbildung opportunity where I can contribute, learn from experienced developers and grow with the team.",
    de: "Ich suche eine Ausbildungsmöglichkeit, bei der ich mich einbringen, von erfahrenen Entwicklerinnen und Entwicklern lernen und gemeinsam mit dem Team wachsen kann.",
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
  tagline: { en: "Python, SQL and a growth mindset.", de: "Python, SQL und Lernbereitschaft." } as Text,
  top: { en: "Back to top", de: "Nach oben" } as Text,
};
