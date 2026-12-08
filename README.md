# Bhupinder Art Point — Website

Marketing website for Bhupinder Art Point, Solan (HP). Next.js 15 (App Router), TypeScript, Tailwind CSS v4, light/dark mode with `next-themes`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Homepage |
| `/services` and `/services/[slug]` | All services, plus one page per service (6) |
| `/work` | All projects with filters |
| `/govt-tenders` | Registrations, past govt work, tender quotation form |
| `/events-sports` | Event items, kits, event work |
| `/about` | Story, facts, process |
| `/contact` | Quote form and map |

## Where to edit

| What | File |
| --- | --- |
| Phone, address, GSTIN, hours, years, rating | `lib/site.ts` → `business` |
| Services, projects, reviews, steps | `lib/site.ts` |
| Light and dark colours | `app/globals.css` (`:root` = light, `.dark` = dark) |
| Page sections | `components/*.tsx` |

## Before launch

- **Photos:** the images are temporary Unsplash stock photos (free licence). Put the client's own photos in `public/images/` and change the paths in `lib/site.ts` (e.g. `img: "/images/hoarding-1.jpg"`). Then remove `remotePatterns` from `next.config.ts`.
- **Dummy values** (marked `DUMMY` in `lib/site.ts`): Udyam number, email, projects count, project names, review text.
- **Company profile PDF:** add `public/company-profile.pdf`.
- **Social links:** add real URLs in `components/Footer.tsx`.
- **Google reviews link:** replace in `components/Reviews.tsx`.
- **About page story and owner name:** `app/about/page.tsx` (marked DUMMY).
- **Service turnaround times** and **past govt work rows:** `lib/site.ts`.
- **Domain:** change `bhupinderartpoint.in` in `app/layout.tsx` and `app/sitemap.ts`.

## Notes

- Default theme is dark; the toggle in the header switches to light and remembers the choice.
- The quote form has no backend: it opens WhatsApp with all the details filled in.
- The EN | हिं switch is visual only for now.
