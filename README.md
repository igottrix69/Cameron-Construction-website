# Cameron Construction Services — Website

A modern, responsive marketing website for **Cameron Construction Services**, a civil
construction company based in Lae, Papua New Guinea. Built as a complete redesign of the
original site with a premium, "engineered" visual language (navy gradients, blueprint grids
and the Cameron chevron motif), smooth Framer Motion animations and full mobile support.

## Tech stack

| | |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3.4 |
| Animation | Framer Motion 11 |
| Icons | lucide-react |
| Forms | React Hook Form + Zod |
| Fonts | Inter + Plus Jakarta Sans (Google Fonts) |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm run start      # serve the production build
```

## Project structure

```
app/                     # App Router pages
  page.tsx               # Home
  about/                 # About + company-profile, responsibility, team, jobs
  services/              # Services overview + [slug] details + equipment-for-sale
  recruitment/           # Recruitment + culture
  blogs/                 # Blog listing + [slug] articles
  contact/               # Contact (form + map)
components/
  brand/                 # Logo (SVG chevron mark + wordmark)
  layout/                # Header, Footer, ScrollProgress, SocialIcons
  ui/                    # Button, Container, SectionHeading, ScrollReveal, PageHero, ...
  sections/              # Hero, ServicesGrid, StrengthsSection, Environment, CTA, ...
  cards/                 # ServiceCard, BlogCard
  equipment/             # EquipmentExplorer (search + filter + modal)
  forms/                 # ContactForm, RecruitmentForm
lib/
  data/                  # site, services, equipment, blogs, content, images
  utils.ts
public/                  # favicon
```

## Brand colours

| Token | Hex | Use |
|---|---|---|
| `navy` | `#1B2D4F` | Primary — headers, footer, dark sections |
| `orange` | `#E8582A` | Accent — CTAs, highlights, hover states |
| `sky` | `#3FA9D6` | Secondary — icon accents, borders |

Defined in `tailwind.config.ts` with full tint/shade scales.

## Photography

The site is designed to look complete **without** external photography — hero and feature
backgrounds fall back to a deep navy "engineered" treatment if an image is unavailable, so
the site never shows a broken image and scores well on performance.

To add real photos, edit the URLs in [`lib/data/images.ts`](lib/data/images.ts) (Pexels,
Unsplash or your own CDN). The remote hosts are already allow-listed in `next.config.mjs`.

## Content

All copy and data live in `lib/data/` so they are easy to update:

- `site.ts` — company info, contact details, navigation
- `services.ts` — the six services and their detail content
- `equipment.ts` — equipment-for-sale listings (prices in Kina)
- `blogs.ts` — blog posts
- `content.ts` — strengths, values, stats, environment copy

> The contact and recruitment forms are wired for validation and a demo submission. Connect
> them to your email service or backend in `components/forms/`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). No environment variables are required.
4. Deploy.

Every push to the default branch then redeploys automatically.
