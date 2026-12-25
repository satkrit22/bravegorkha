# Brave Gorkha Manpower Services Pvt. Ltd. Website

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide icons.
Theme colours come from the logo: deep brown `#3A1A12` and forest green `#0F7F3A`.

There are **no forms and no backend**. Visitors contact the company through WhatsApp, phone call or email links.
Nothing needs to be configured for the site to work.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## What is on the page
Top bar, sticky navbar with scroll progress, hero with a contact strip, About, Jobs (filter by sector, each job has
WhatsApp and email buttons), Why Choose Us with leadership messages and team (photos open full size), Recruitment
Process, Employers, Job seekers, FAQ (with search-engine FAQ markup), Contact (copy buttons, map, directions),
footer, a Call / WhatsApp bar on phones, back-to-top, and a branded 404 page.

## Edit the content

| What | File |
| --- | --- |
| Phone numbers, email, address, WhatsApp number, social links | `lib/site.ts` |
| Jobs (title, sector, description, duties, photo) | `lib/jobs.ts` |
| Leadership messages and team members (Why Choose Us section) | `lib/team.ts` |
| Frequently asked questions | `lib/faq.ts` |
| Privacy Policy and Terms (templates: have a lawyer review them) | `app/privacy/page.tsx`, `app/terms/page.tsx` |

### Adding the team
1. Copy each staff photo into `public/images/team/`.
2. Add one entry per person in `lib/team.ts` (name, role, short description, photo path).

The "The people behind Brave Gorkha" block appears automatically once at least one person is listed.

### Images
`public/images/logo.jpeg` is the logo (navbar, footer, favicon source, structured data).
Job photos are in `public/images/jobs/`. To change a job photo, replace the file or edit its `image` path in `lib/jobs.ts`.
The social share image is `app/opengraph-image.png` and the favicon is `app/icon.png`.

## Deploy

**Vercel:** push to GitHub, import the repo at https://vercel.com/new, set `NEXT_PUBLIC_SITE_URL` to your real
domain (for example `https://www.example.com`), then add the domain in Settings, Domains.

**Own server:** `npm ci && npm run build && npm start` behind Nginx or Caddy with HTTPS.

After launch, submit `https://your-domain/sitemap.xml` in Google Search Console.

## Content rules followed
No invented licences, statistics, testimonials, vacancies, salaries or employers. Jobs are described by the type of
work and availability is confirmed on enquiry. The site never guarantees employment, visas or departure, and recruits
for Cyprus only.
