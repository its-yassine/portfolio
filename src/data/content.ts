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
  openMenu: { en: "Open navigation menu", de: "Navigationsmenü öffnen" } as Text,
  closeMenu: { en: "Close navigation menu", de: "Navigationsmenü schließen" } as Text,
  email: { en: "Email", de: "E-Mail" } as Text,
  newTab: { en: "(opens in a new tab)", de: "(öffnet in neuem Tab)" } as Text,
};

// Hero

export const HERO = {
  greeting: { en: "Hi, I’m", de: "Hallo, ich bin" } as Text,
  eyebrow: {
    en: "Ausbildung applicant · Application development",
    de: "Ausbildungsbewerber · Anwendungsentwicklung",
  } as Text,
  open: { en: "Open to Ausbildung", de: "Offen für eine Ausbildung" } as Text,
  location: {
    en: "Casablanca → Germany",
    de: "Casablanca → Deutschland",
  } as Text,
  intro: {
    en: "I am learning to program. I practise with small projects. My goal is an Ausbildung as a Fachinformatiker für Anwendungsentwicklung in Germany.",
    de: "Ich lerne Programmieren. Dabei übe ich mit kleinen Projekten. Mein Ziel ist eine Ausbildung zum Fachinformatiker für Anwendungsentwicklung in Deutschland.",
  } as Text,
  focusLabel: { en: "Learning", de: "Ich lerne" } as Text,
  focus: ["Python", "SQL", "Git"],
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
  /** Live app (opens in a new tab) */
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
  label: { en: "Practice projects", de: "Übungsprojekte" } as Text,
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
  cliPre: { en: "Looking for more? ", de: "Noch mehr sehen? " } as Text,
  cliLink: {
    en: "3 more small exercises on GitHub →",
    de: "3 weitere kleine Übungen auf GitHub →",
  } as Text,
};

export const PROJECTS: Project[] = [
  {
    name: "F1 Stats API",
    kind: "api",
    summary: {
      en: "A small web service that returns Formula 1 data from a database. With it I practise how programs exchange data.",
      de: "Ein kleiner Webdienst, der Formel-1-Daten aus einer Datenbank liefert. Damit übe ich, wie Programme Daten austauschen.",
    },
    points: [
      { en: "Data about drivers, races and circuits", de: "Daten zu Fahrern, Rennen und Strecken" },
      { en: "Error messages for wrong input", de: "Fehlermeldungen bei falschen Eingaben" },
      { en: "Checked with automated tests", de: "Mit automatischen Tests geprüft" },
    ],
    stack: ["Python", "FastAPI", "SQLite", "Pytest", "Vercel"],
    liveUrl: "https://f1-stats-api.vercel.app/docs",
    github: "https://github.com/its-yassine/F1-stats-API",
    mockup: "api",
    screenshot: "/projects/f1-stats-api.webp",
  },
  {
    name: "German Invoice Generator",
    summary: {
      en: "A tool that creates a simple invoice in the German format and calculates the VAT automatically.",
      de: "Ein Programm, das eine einfache Rechnung im deutschen Format erstellt und die Mehrwertsteuer automatisch berechnet.",
    },
    points: [
      { en: "VAT at 19%, 7% or 0% (§ 19 UStG)", de: "MwSt. mit 19 %, 7 % oder 0 % (§ 19 UStG)" },
      { en: "Preview of the invoice", de: "Vorschau der Rechnung" },
      { en: "Export as a printable file", de: "Export als druckbare Datei" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://german-invoice-generator.vercel.app",
    github: "https://github.com/its-yassine/German-invoice-Generator",
    mockup: "invoice",
    screenshot: "/projects/german-invoice-generator.webp",
  },
  {
    name: "Ausbildung Tracker",
    summary: {
      en: "A tool to keep track of Ausbildung applications: which company, which city and what the current status is.",
      de: "Ein Programm, um Bewerbungen für eine Ausbildung im Blick zu behalten: welche Firma, welche Stadt und welcher Stand.",
    },
    points: [
      { en: "Add, edit and delete applications", de: "Bewerbungen anlegen, ändern und löschen" },
      { en: "Overview by status", de: "Übersicht nach Status" },
      { en: "Filter by city", de: "Nach Stadt filtern" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://ausbildung-tracker.vercel.app/",
    github: "https://github.com/its-yassine/Ausbildung-Tracker",
    mockup: "tracker",
    screenshot: "/projects/ausbildung-tracker.webp",
  },
  {
    name: "GitHub Repository Explorer",
    summary: {
      en: "A small app that looks up public GitHub users and shows their projects in a list and a chart.",
      de: "Eine kleine App, die öffentliche GitHub-Nutzer sucht und ihre Projekte als Liste und Diagramm zeigt.",
    },
    points: [
      { en: "Search, filter and sort", de: "Suchen, filtern und sortieren" },
      { en: "Chart of the programming languages used", de: "Diagramm der verwendeten Programmiersprachen" },
      { en: "A clear message when something goes wrong", de: "Eine klare Meldung, wenn etwas nicht klappt" },
    ],
    stack: ["Next.js", "React", "TypeScript", "GitHub REST API", "Tailwind CSS"],
    liveUrl: "https://github-repository-explorer-chi.vercel.app",
    github: "https://github.com/its-yassine/Github-Repository-Explorer",
    mockup: "explorer",
    screenshot: "/projects/github-repository-explorer.webp",
  },
];

// About

export const ABOUT = {
  label: { en: "About", de: "Über mich" } as Text,
  lead: {
    en: { pre: "I am ", em: "at the beginning ", post: "and want to learn this profession properly." },
    de: { pre: "Ich stehe ", em: "am Anfang ", post: "und möchte diesen Beruf richtig lernen." },
  },
  body: {
    en: "I started learning to program with online courses and small projects. I enjoy turning an idea into something that works. In an Ausbildung I want to build solid basics and learn from experienced colleagues. I also hold a bachelor's degree in Marketing and Commerce.",
    de: "Ich habe angefangen, mit Online-Kursen und kleinen Projekten Programmieren zu lernen. Es macht mir Freude, aus einer Idee etwas zu machen, das funktioniert. In einer Ausbildung möchte ich solide Grundlagen aufbauen und von erfahrenen Kolleginnen und Kollegen lernen. Außerdem habe ich einen Bachelorabschluss in Marketing und Handel.",
  } as Text,
  goalLabel: { en: "Goal", de: "Ziel" } as Text,
  goal: {
    en: { pre: "Ausbildung as a ", em: "Fachinformatiker für Anwendungsentwicklung", post: " in Germany." },
    de: { pre: "Ausbildung zum ", em: "Fachinformatiker für Anwendungsentwicklung", post: " in Deutschland." },
  },
};

// Skills

export const SKILLS = {
  label: { en: "What I have worked with", de: "Womit ich gearbeitet habe" } as Text,
  groups: [
    { title: { en: "Programming basics", de: "Programmiergrundlagen" }, items: ["Python", "SQL"] },
    { title: { en: "Web basics", de: "Web-Grundlagen" }, items: ["HTML", "CSS"] },
    { title: { en: "Used in my projects", de: "In Projekten genutzt" }, items: ["FastAPI", "Next.js", "React", "TypeScript", "Tailwind CSS"] },
    { title: { en: "Databases", de: "Datenbanken" }, items: ["SQLite"] },
    { title: { en: "Tools", de: "Werkzeuge" }, items: ["Git", "GitHub", "Linux", "Vercel"] },
    { title: { en: "Getting to know", de: "Erste Erfahrungen" }, items: ["REST APIs", "Pytest"] },
  ] as { title: Text; items: string[] }[],
};

// Courses & Certifications

/**
 * Courses, shown as a horizontal card rail. To add one, append a block to
 * COURSES below; the rail, counter and progress bar adjust on their own.
 * Required: title, institution. Optional: provider (short label for the card pill,
 * defaults to institution), date (e.g. "March 2025"), url (certificate link) and
 * image (e.g. "/courses/python.png", file in public/courses/).
 * Optional fields only appear on the site when they are set.
 */
export type Course = {
  title: string;
  institution: string;
  provider?: string;
  date?: string;
  url?: string;
  image?: string;
};

export const COURSES: Course[] = [
  {
    title: "Python for Everybody Specialization",
    institution: "University of Michigan · Coursera",
    provider: "Univ. of Michigan · Coursera",
    url: "https://coursera.org/share/6164c8165fa451d668ff55f07ae13f9d",
  },
  {
    title: "Introduction to Git and GitHub",
    institution: "Google · Coursera",
    provider: "Google · Coursera",
    url: "https://coursera.org/share/49795d32d41660ba3263715a314ecb3c",
  },
  {
    title: "SQL for Data Science",
    institution: "University of California, Davis · Coursera",
    provider: "UC Davis · Coursera",
    url: "https://coursera.org/share/8ef6ca08dd8feb3dd29fab96c2f1870a",
  },
  {
    title: "Hands-on Introduction to Linux Commands and Shell Scripting",
    institution: "IBM · Coursera",
    provider: "IBM · Coursera",
    url: "https://coursera.org/share/c32ced7b0a2de3fd5ffe1a6c6774820e",
  },
];

export const RESUME_LABEL = { en: "Resume", de: "Lebenslauf" } as Text;

export const COURSES_UI = {
  label: { en: "Courses & certifications", de: "Kurse & Zertifikate" } as Text,
  verify: { en: "Verify credential", de: "Zertifikat prüfen" } as Text,
  certificate: { en: "Certificate", de: "Zertifikat" } as Text,
  show: { en: "Show certificate", de: "Zertifikat anzeigen" } as Text,
  rail: { en: "Courses and certifications", de: "Kurse und Zertifikate" } as Text,
  prev: { en: "Previous course", de: "Vorheriger Kurs" } as Text,
  next: { en: "Next course", de: "Nächster Kurs" } as Text,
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
  tagline: { en: "Learning step by step.", de: "Schritt für Schritt lernen." } as Text,
  top: { en: "Back to top", de: "Nach oben" } as Text,
};
