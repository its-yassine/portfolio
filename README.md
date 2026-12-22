# Yassine El Mourabit — Portfolio

Single-page portfolio in English and German, built for my application for an Ausbildung as
*Fachinformatiker für Anwendungsentwicklung* in Germany. It presents my Python projects, my skills
and my courses.

**Live:** https://portfolio-jet-iota-kvb3o3i2yd.vercel.app/

## Stack

- Next.js 15 (App Router, statically generated) with React 19 and TypeScript in strict mode
- Tailwind CSS 3
- Fonts (Instrument Serif, Inter, JetBrains Mono) self-hosted through `@fontsource`, so the page makes no third-party requests
- Deployed on Vercel from the `main` branch

## Features

- Light editorial design with two dark sections (Projects and Contact)
- EN / DE switch. The choice is saved, and German browsers start in German.
- Four projects: three Streamlit apps and one FastAPI REST API, each with a live link and source code
- Skills, courses with links to the Coursera certificates, and a contact section with a copy button
- Respects `prefers-reduced-motion`, works with the keyboard and shows focus states
- No analytics and no tracking

## Run locally

```bash
npm install
npm run dev         # http://localhost:3000
npm run typecheck   # TypeScript check
npm run build       # production build
```

## Where to edit

- `src/data/content.ts`: all texts (EN and DE), projects, skills and courses
- `src/data/site.ts`: name, email, GitHub and LinkedIn links, résumé path
- `public/`: portrait (`portrait.webp`), résumé (`yassine-resume.pdf`). Course certificate images go in `public/courses/`.

To add a course, copy an entry in `COURSES` in `src/data/content.ts`. The comment above the list explains the fields.

## Project structure

```
portfolio/
├── public/                     portrait, résumé PDF
├── src/
│   ├── app/                    layout, page, global styles, favicon, share image, robots, sitemap
│   ├── components/             Navbar, Hero, Projects, About, Skills, Courses, Contact, Footer
│   │                           plus small helpers (Reveal, ScrollText, Magnetic, LiveClock, ...)
│   ├── context/                LanguageContext: EN/DE state and text helper
│   ├── data/
│   │   ├── content.ts          all translatable content
│   │   └── site.ts             contact details and links
│   └── lib/site-url.ts         base URL for metadata (custom domain or Vercel URL)
└── docs/DECISIONS.md           log of the main design and content decisions
```

## How this was built

I built this site with an AI coding assistant, Claude by Anthropic. Claude wrote most of the code.
I directed the work:

- **Scope and content:** I chose the projects, the positioning and the information on the page, and I
  checked the content against my repositories and certificates.
- **Design direction:** I set the palette, the typography and the layout, and I asked for changes
  when the result did not match what I wanted. For example, I asked for a second design pass after the
  first one felt too close to the old version.
- **Review:** I reviewed the changes and rejected some of them. An interactive courses section was
  reverted because it made the page look worse. The decision is in [docs/DECISIONS.md](docs/DECISIONS.md).
- **Checks:** Changes went through the TypeScript check and the production build, and I checked the
  result in the browser with screenshots before deploying.
- **Deployment:** I pushed to `main`, which Vercel deploys.

Commits that Claude made carry a `Co-Authored-By` trailer, so the AI's share of the work is visible
in the git history.
