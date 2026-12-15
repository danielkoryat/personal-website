# danielkoryat.com

Personal site of Daniel Koryat: backend engineer building production AI systems.
A single page: what I do, selected production work, experience, skills, side projects and contact.
The résumé (PDF and Word) carries the full detail; the site stays short on purpose.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- Fully static: every page is prerendered at build time. Client JavaScript only runs the header
  (menu, active section), the theme toggle, scroll reveals and the copy-email button.
- Motion (floating badges, the portrait ring, scroll reveals) is CSS only and switched off for
  visitors who ask for reduced motion. Content stays visible without JavaScript.
- Icons from `lucide-react`; GitHub and LinkedIn marks are inline SVG in `components/icons.tsx`.
- Hosted on Vercel. Speed Insights reports Core Web Vitals from real visits.
- No forms, no API routes, no third-party scripts or images. A strict Content Security
  Policy and other security headers are set in `next.config.ts`.

## Layout

```
app/                     pages, metadata, icons, Open Graph images, robots.txt, sitemap.xml
  page.tsx               the home page: hero, what I do, work, experience, projects, skills,
                         certificates and courses, contact
components/              header, footer, section heading, theme, scroll reveal, copy email, icons
content/
  site.ts                name, intro, links, navigation
  profile.ts             hero stats, focus areas, work, experience, skills, projects, certificates
public/
  Daniel_Koryat_Resume.pdf / .docx
  images/                portrait (320 and 640 px) and project screenshots, WebP and JPEG
tests/site.spec.ts       Playwright end-to-end and accessibility tests
```

## Editing content

All text lives in `content/`. Every professional claim is taken from Daniel's verified career
record and uses its approved public wording. Production results, local benchmarks and prototypes
are labelled differently. Keep it that way:

- do not add metrics, titles, employers or projects that are not in the career record;
- do not name the client, customers, models or internal systems;
- mark anything that is not in production as a prototype or a local benchmark.

Keep it short: three or four items per section. Detail belongs in the résumé.

## Résumé

The PDF and DOCX in `public/` are Daniel's general (`default`) résumé from the career workspace builder
(`scripts/build_resumes_v2.py`), built with the confirmed title "Software Engineer, 1 2 3 Completed"
into `outputs/website_2026-12-15/`. When the résumé changes, rebuild it the same way and copy both files
here; keep the file names.

Old links (`/api/resume`, `/resume`, `/cv`) redirect to the PDF, and old `/work/...` case-study
links redirect to the work section.

## Development

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # type-check and lint
npm run build
npm run test:e2e     # run after `npm run build`; starts `next start` on port 3100
```

The end-to-end tests run in desktop and mobile viewports with the installed Chrome. To use
Playwright's bundled Chromium instead, run `npx playwright install chromium` and set
`PW_CHANNEL=""`. They check:

- the page loads without console errors or horizontal overflow, with a single `h1`;
- axe (WCAG 2.2 AA and best practices) finds no violations, in light and dark themes;
- every internal link and anchor resolves, and old links redirect;
- scroll-reveal content becomes visible, and is visible at once with reduced motion;
- the nav highlights the section in view;
- the résumé downloads with the right content type;
- the theme toggle, mobile menu and skip link work;
- metadata, structured data, robots.txt, sitemap.xml and the security headers are correct;
- no confidential or retired claims appear on the page.

## Deployment

Pushing to `main` deploys to Vercel. The only environment variable is the optional
`NEXT_PUBLIC_SITE_URL` (defaults to `https://danielkoryat.com`). The variables used by the old
contact form (SMTP, reCAPTCHA, Upstash) are no longer read and can be removed from the Vercel
project.

`public/google6dbd0d502889106e.html` is the Google Search Console verification file. Keep it.
