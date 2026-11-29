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

## Run locally

Requires [Node.js](https://nodejs.org) 18.18 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production check:

```bash
npm run build
npm start
```

## Things you can add

1. **LinkedIn:** paste your URL into `linkedinUrl` in `src/data/site.ts`.
2. **Courses:** in `src/data/content.ts` (`COURSES`), add `date`, `url` (verification link)
   and `image` to any course. Each is optional and only shows when you set it.
   Certificate images go in `public/courses/`.
3. **Real screenshots of your apps:** save them in `public/projects/` and set
   `screenshot: "/projects/tracker.webp"` on the project in `content.ts`.
   Until then a drawn browser mockup is shown.
4. **Project links:** the live and GitHub URLs are in `PROJECTS` in `content.ts`.

## Upload to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/its-yassine/yassine-portfolio.git
git push -u origin main
```

(Create the empty `yassine-portfolio` repository on GitHub first, without a README.)

## Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New → Project** and import `yassine-portfolio`.
3. Vercel detects Next.js automatically. Leave all settings as they are and click **Deploy**.
4. After about a minute you get a public URL. Use it in your CV and applications.

Every `git push` to `main` redeploys the site automatically.

Optional: if you add a custom domain, set the environment variable
`NEXT_PUBLIC_SITE_URL` (for example `https://yassine.dev`) in Vercel so the sitemap
and link previews use it.

## Ideas for later

- Add real screenshots or short GIFs of each project.
- Deploy the Streamlit apps (Streamlit Community Cloud) and add `demoUrl` links.
- Add a German version of the page (`/de`).
- Add a downloadable CV (PDF) in `public/`.
- Link certificate verification pages once you have the URLs.
- Add a short "What I learned" note to each project.
