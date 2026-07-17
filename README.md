# Tech Mind Group — Website

Modern marketing website for **Tech Mind Group**, an Islamabad-based systems
integrator delivering **Surveillance, Power, IT Equipment and Data Center**
solutions.

Built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Motion** and
**lucide-react**.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Command         | Description                        |
| --------------- | ---------------------------------- |
| `npm run dev`   | Start the dev server (Turbopack)   |
| `npm run build` | Production build                   |
| `npm run start` | Serve the production build         |
| `npm run lint`  | Run ESLint                         |

## Project structure

```
app/                 # routes (home, about, services, services/[slug], projects, contact)
  actions/contact.ts # contact-form server action
components/
  layout/            # navbar, footer, logo
  sections/          # home + page sections (hero, services-grid, cta, contact-form, …)
  common/            # reusable primitives (reveal, section-heading, cards, …)
  ui/                # button
lib/
  site-config.ts     # company name, contacts, address, nav — single source of truth
  services.ts        # the 4 solution areas (drives grid + detail pages)
  projects.ts        # portfolio items
```

## Content

Marketing copy is written from Tech Mind Group's real services. Imagery, client
logos, project photos and team bios are **tasteful placeholders** — swap in real
assets when available.

## Contact form email (optional)

The contact form validates and confirms out of the box. To deliver real emails,
set the following environment variables (delivery uses the Resend HTTP API):

```
RESEND_API_KEY=your_key
CONTACT_TO_EMAIL=info@techmindgrp.com      # optional, defaults to site email
CONTACT_FROM_EMAIL=noreply@techmindgrp.com # optional, must be a verified sender
```

Without `RESEND_API_KEY`, submissions are validated and logged server-side.

## Deployment

Optimized for **Vercel**. Push the repo and import it, or run `vercel`.
