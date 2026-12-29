# Vikas Verma — Developer Portfolio

A dark, responsive developer portfolio built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript**, and custom CSS. Configured for **static export** (`output: 'export'`), so it deploys cleanly to Vercel, Netlify, GitHub Pages, or any static host with no backend or environment variables required.

## Highlights

- **Single-page responsive layout** with sticky navigation (Theme toggle, `Download CV`, `Hire me`), active section indicator on scroll, mobile menu, smooth scrolling, subtle ambient glow, and noise texture.
- **Dark & Light theme** with zero-flash persistence (`localStorage`), WCAG-tuned palettes for both modes, and a smooth **View Transitions API circular reveal** expanding from the toggle button (with CSS transition fallback and `prefers-reduced-motion` support).
- **No-photo developer Hero** featuring a structured `vikas.config.ts` terminal profile card, quick social icons, and career highlight metrics strip (`3+ Years`, `8 Live URLs`, `4 Roles`, `Full-Stack + AI`).
- **Full-stack + AI positioning** in a spacious 2×2 bento grid covering:
  - **Backend:** PHP, Laravel, Symfony, Drupal, CodeIgniter, Python, REST APIs, GraphQL, Authentication & RBAC, Queues & Background Jobs
  - **Frontend:** JavaScript, TypeScript, React, Next.js, Tailwind CSS, Alpine.js, HTML5, CSS3, Responsive Design
  - **Data & Infrastructure:** MySQL, PostgreSQL, MongoDB, SQLite, Redis, Docker, Kubernetes, Git & GitHub, CI/CD Pipelines, Linux & Cloud Deployment
  - **AI & Automation:** Python, Machine Learning, Generative AI, LLM Applications, RAG Systems, Prompt Engineering, AI Agents, AI Workflow Automation
- **Self-hosted Google Fonts** via `next/font/google` (`Manrope`, `DM Sans`, `DM Mono`) with zero layout shift and no external browser font requests.
- **Social sharing & branding:** Generated static Open Graph image (`app/opengraph-image.tsx`), Twitter card metadata, and custom SVG favicon (`app/icon.svg`).
- **Interactive Experience & Projects:** Vertical timeline spine with active current-role indicator, 3 credential cards, and **filterable 9-project showcase** (`All`, `Live`, `Platforms & APIs`, `Web & Software`) with browser-chrome preview headers, `LIVE` badges, and multi-link support (`Sysnova CRM`, `Sysnova ERP`, `Sysnova Technologies`, `Antre Job Portal`, `NASSCOM Community Portal`, `GeoStat`, `SkillExpress`).
- **Contact & hiring panel** tailored for **full-time roles** and **projects**, including a one-click **Copy Email** button and **Download Resume (PDF)** links.
- **Zero-vulnerability dependency set** (verified with `npm audit` on Next.js `16.5.3` and Node.js `v26 LTS`).

## Project Structure

```text
app/
├── components/
│   └── ThemeToggle.tsx  # Dark/Light toggle with View Transitions circular reveal
├── globals.css          # Theme variables (dark/light), layout, and responsive breakpoints
├── icon.svg             # Brand favicon (V.)
├── layout.tsx           # Root HTML shell, next/font setup, and SEO/OG metadata
├── opengraph-image.tsx  # Static 1200×630 Open Graph preview image
└── page.tsx             # Portfolio content data (projects, skills, experience) and sections
public/
└── Vikas-Verma-Resume.pdf # Downloadable CV served at /Vikas-Verma-Resume.pdf
next.config.ts           # Static export configuration (`output: 'export'`, unoptimized images)
package.json             # Dependencies and scripts
tsconfig.json            # TypeScript configuration
```

## Personalization Checklist

### Completed
- [x] Email address set to `vikas8102k@gmail.com` with one-click Copy button
- [x] LinkedIn profile linked (`https://www.linkedin.com/in/vikas-verma-47a929209/`)
- [x] GitHub profile linked (`https://github.com/vverma08`)
- [x] Full-stack + AI skill cards expanded and cleaned up
- [x] Experience, education, training, and projects updated from resume
- [x] Contact section updated to target full-time roles and projects
- [x] Self-hosted fonts via `next/font/google`, custom favicon, and Open Graph image
- [x] Resume PDF added at `public/Vikas-Verma-Resume.pdf` with Download buttons in Hero and Contact
- [x] Draft TODO notes removed from public project cards

### Remaining (needs your input/files)
- [ ] **Review public resume privacy** (consider omitting your personal phone number from `public/Vikas-Verma-Resume.pdf` if you prefer email-first contact).
- [ ] **Confirm public visibility/permission** for linked live client/employer URLs (`crm.sysnovatech.com`, `app.sysnovatech.com`, `sysnovatech.com`, `atr.const-ant.com`, `community.nasscom.in`, `nasscom.in`, `geostat.in`, `skillexpress.in`).
- [ ] **Set `metadataBase` once deployed** in `app/layout.tsx` (e.g., `metadataBase: new URL('https://your-domain.com')`) so Open Graph/Twitter image URLs resolve to your live domain.

## Requirements

- Node.js `>= 20.9.0` (tested on **Node.js `v26.15.1` LTS** and **npm `12.2.3`**)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
```

Because `next.config.ts` sets `output: 'export'`, the static production bundle is generated in `out/`.

## Type Checking & Security Audit

```bash
npx tsc --noEmit
npm audit
```

## Deployment

### Vercel (Recommended)
1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and import the repository.
3. Keep the framework preset as **Next.js** and deploy.

### Any Static Host (Netlify, Cloudflare Pages, GitHub Pages, shared hosting)
1. Run `npm run build`.
2. Upload/serve the contents of the generated `out/` directory.

No environment variables are required.
