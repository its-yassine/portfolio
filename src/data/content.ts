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
      en: "Generates professional German invoices (Rechnungen) with automatic MwSt. calculation and a printable export.",
      de: "Erstellt professionelle deutsche Rechnungen mit automatischer MwSt.-Berechnung und druckbarem Export.",
    },
    points: [
      { en: "MwSt. at 19%, 7% or 0% (§ 19 UStG)", de: "MwSt. mit 19 %, 7 % oder 0 % (§ 19 UStG)" },
      { en: "Automatic VAT calculation", de: "Automatische Steuerberechnung" },
      { en: "Printable invoice export", de: "Druckbarer Rechnungsexport" },
    ],
    stack: ["Python", "Streamlit", "HTML/CSS"],
    liveUrl: "https://german-invoice-generator.streamlit.app/",
    github: "https://github.com/its-yassine/German-Invoice-Generator",
    mockup: "invoice",
  },
  {
    name: "Ausbildung Tracker",
    summary: {
      en: "A full-stack web app to organize Ausbildung applications, follow interview stages and keep track of target cities in Germany.",
      de: "Eine Full-Stack-Web-App, um Bewerbungen zu organisieren, Bewerbungsphasen zu verfolgen und Zielstädte in Deutschland im Blick zu behalten.",
    },
    points: [
      { en: "Create and manage applications (CRUD)", de: "Bewerbungen anlegen und verwalten (CRUD)" },
      { en: "Track application and interview stages", de: "Bewerbungs- und Gesprächsphasen verfolgen" },
      { en: "Monitor target cities", de: "Zielstädte im Blick behalten" },
    ],
    stack: ["Python", "Streamlit", "SQLite"],
    liveUrl: "https://ausbildung-tracker.streamlit.app/",
    github: "https://github.com/its-yassine/Ausbildung-Tracker",
    mockup: "tracker",
  },
  {
    name: "GitHub Repository Explorer",
    summary: {
      en: "An interactive dashboard that uses the GitHub REST API to explore public profiles, languages and repository metrics.",
      de: "Ein interaktives Dashboard, das die GitHub-REST-API nutzt, um öffentliche Profile, Sprachen und Repository-Kennzahlen zu erkunden.",
    },
    points: [
      { en: "Search GitHub users", de: "GitHub-Nutzer suchen" },
      { en: "Filter by language, sort repositories", de: "Nach Sprache filtern, Repositories sortieren" },
      { en: "Repository statistics", de: "Repository-Statistiken" },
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
    en: "My interests span software engineering, computer science, cloud computing, and AI systems. I enjoy learning through projects and tackling technically challenging problems with a structured, practical approach. Currently building my foundation in Python, databases, version control, and backend development while preparing for a long-term career in software engineering and AI.",
    de: "Meine Interessen umfassen Softwaretechnik, Informatik, Cloud Computing und KI-Systeme. Ich lerne gerne durch die Arbeit an Projekten und gehe technisch anspruchsvolle Probleme strukturiert und praxisorientiert an. Derzeit baue ich meine Grundlagen in den Bereichen Python, Datenbanken, Versionsverwaltung und Backend-Entwicklung aus, während ich mich auf eine langfristige Laufbahn in der Softwaretechnik und im Bereich KI vorbereite.",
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
];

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

export const FOOTER = {
  tagline: { en: "Built with curiosity and Python.", de: "Mit Neugier und Python gebaut." } as Text,
  top: { en: "Back to top", de: "Nach oben" } as Text,
};
