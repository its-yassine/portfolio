# Yassine — Developer Portfolio

A minimal, dark, single-page portfolio built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS**.
Goal: present my Python projects and skills to recruiters while I apply for an Ausbildung as
*Fachinformatiker für Anwendungsentwicklung* in Germany.

## Tech

- Next.js 15 + React 19 (statically generated, fast on Vercel)
- TypeScript
- Tailwind CSS 3
- Inter and JetBrains Mono, self-hosted via `@fontsource-variable` (no external requests)

No API keys, no environment variables required.

## What's inside

- Warm-paper design with a large serif name and a cut-out portrait layered over it
- English / Deutsch switch (remembers the choice, auto-detects German browsers)
- Three live Streamlit apps as editorial project rows, with a cursor label on hover
- Skills, courses and certifications, contact with one-click "Copy"
- Respects "reduce motion", keyboard accessible, no tracking, no external requests

## Project structure

```
yassine-portfolio/
├── public/
│   ├── portrait.webp          cut-out portrait used in the hero
│   └── projects/              OPTIONAL: real screenshots of your apps
├── src/
│   ├── app/                   layout, page, styles, favicon, share image, robots, sitemap
│   ├── components/            Navbar, Hero, Projects, BrowserMockup, About, Skills,
│   │                          Courses, Contact, Footer, Reveal, ...
│   ├── context/LanguageContext.tsx   EN/DE logic
│   ├── data/
│   │   ├── site.ts            name, email, LinkedIn URL
│   │   └── content.ts         ALL texts (EN + DE), projects, skills, courses
│   └── lib/site-url.ts
└── package.json, tailwind.config.ts, next.config.ts, ...
```



