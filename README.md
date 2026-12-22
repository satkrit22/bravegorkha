# Brave Gorkha Manpower Services Pvt. Ltd. Website

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide icons.
Email via Resend, optional database and private CV storage via Supabase, optional Cloudflare Turnstile.

## 1. Run locally

```bash
npm install
cp .env.example .env.local     # then fill in values (see section 3)
npm run dev                    # http://localhost:3000
```

Checks: `npm run typecheck`, `npm run lint`, `npm run build`.

## 2. Add your content

| What | Where |
| --- | --- |
| Company details, phone numbers, social links | `lib/site.ts` (social links only show in the footer once filled in) |
| Job categories (titles, descriptions) | `lib/jobs.ts` |
| Real photographs | `public/images/` (see below) |
| Privacy Policy and Terms | `app/privacy/page.tsx`, `app/terms/page.tsx` (templates: have a lawyer review them) |

### Photographs
The site never shows unrelated stock photos. Until you add real photos, each card shows a navy illustrated panel.
Drop files in with these exact names (`jpg`, `jpeg`, `png`, `webp` or `avif`) and they appear automatically:

```
public/images/hero.jpg                      # full-width hero background
public/images/jobs/sushi-cook.jpg
public/images/jobs/continental-cook.jpg
public/images/jobs/waiter-waitress.jpg
public/images/jobs/housekeeping-staff.jpg
public/images/jobs/cleaner.jpg
public/images/jobs/agriculture-worker.jpg
public/images/jobs/receptionist.jpg
public/images/jobs/domestic-worker.jpg
public/images/gallery/restaurant.jpg
public/images/gallery/chefs.jpg
public/images/gallery/housekeeping.jpg
public/images/gallery/service.jpg
public/images/gallery/farm.jpg
public/images/gallery/workforce.jpg
```

Use photos you own or have licensed (for example from Unsplash or Pexels, or your own shoots). Aim for 1600 px wide or more. Next.js resizes and compresses them automatically. Check that each photo shows the right occupation.

## 3. Switch on the forms (required before launch)

The forms are real, but they only deliver once you configure a destination. **Until then the API answers "not configured" and the form shows a clear message with phone, WhatsApp and email options. It never pretends to submit.**

### A. Email (Resend)
1. Create an account at https://resend.com and verify your domain.
2. Create an API key. Set `RESEND_API_KEY`, `MAIL_FROM` (an address on the verified domain) and `MAIL_TO` (default `bravegorkhamanpower@gmail.com`).

### B. Database and CV storage (Supabase, recommended)
1. Create a project at https://supabase.com.
2. Open **SQL editor** and run `supabase/schema.sql`. It creates the `submissions` table and a **private** `cvs` bucket.
3. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (Project settings, API). The service role key is used only on the server. Never prefix it with `NEXT_PUBLIC_`.

With both A and B, applications are saved, CVs are stored privately, and the email contains a 7-day download link. With only A, the CV is attached to the email. With only B, submissions are saved and you read them in the Supabase dashboard.

### C. Spam protection
Always on: hidden honeypot field, minimum-fill-time check, per-IP rate limit, strict server-side validation, file type and size checks (PDF/DOC/DOCX, 5 MB).
Recommended: Cloudflare Turnstile (free). Create a widget at https://dash.cloudflare.com, then set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. The widget and server check turn on automatically.

> The built-in rate limiter is in memory. On serverless hosting each instance has its own counter, so Turnstile is the stronger defence there.

## 4. Deploy

### Vercel (easiest)
1. Push this folder to a GitHub repository.
2. Import it at https://vercel.com/new.
3. Add the environment variables from `.env.example`. Set `NEXT_PUBLIC_SITE_URL` to your real domain (for example `https://www.bravegorkha.com`).
4. Deploy, then attach your domain under **Settings, Domains**.

### Your own server
```bash
npm ci && npm run build
PORT=3000 npm start      # put Nginx or Caddy with HTTPS in front
```

## 5. After launch
- Submit `https://your-domain/sitemap.xml` in Google Search Console.
- Check the preview when sharing a link. For a richer social image, add `app/opengraph-image.png` (1200x630).
- Add Facebook, Instagram or other official profile URLs in `lib/site.ts`.
- Add the company's official registration or licence number to the site only when you have it. Nothing is invented on the site.
- Confirm the Google Maps pin matches your office. The map searches "Samakhusi, Kathmandu". To pin the exact spot, copy the embed URL from Google Maps (Share, Embed a map) into `components/Contact.tsx`.

## Compliance notes built into the site
No invented licences, statistics, testimonials, vacancies, salaries or employers. Job categories are labelled as enquiry-based, the process section and application form state that employment, visas and departure are not guaranteed, and the destination is Cyprus only. The application form requires privacy consent.

## Structure
```
app/            routes, API routes (apply, employer, contact), sitemap, robots
components/     sections, forms, modal, logo
lib/            site config, jobs, validation (zod), server helpers (mail, Supabase, spam guard)
supabase/       schema.sql
public/images/  your photographs
```
