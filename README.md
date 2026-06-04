# andrii-dev-portfolio

Personal portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Deployment:** Vercel

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  app/          — App Router pages and global styles
  components/
    layout/     — Sidebar, Navigation, Section wrapper
    sections/   — About, Experience, Projects, Certificates, Contact
    ui/         — Badge, ExternalLinkIcon, SocialLinks
  data/         — Static content (profile, experience, projects, etc.)
  lib/          — Utilities (cn)
```

## Scripts

| Command        | Description            |
| -------------- | ---------------------- |
| `pnpm dev`     | Start dev server       |
| `pnpm build`   | Production build       |
| `pnpm start`   | Start production server|
| `pnpm lint`    | Run ESLint             |

## Deployment

Deploy to Vercel with zero configuration:

```bash
vercel
```

