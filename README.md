# Vasanthkumar N — Engineering Portfolio

> **Final-year Mechanical Engineering student** · CAD & FEA · Industry 4.0 / IIoT
> *"Mechanical design, instrumented."*

Live site: **https://vasanth-nm.github.io/portfolio/**

---

## What this is

A branded, static engineering portfolio built with **Astro**. It replaces the previous single-file HTML site with:

- A technical-precision visual system (light + dark), self-hosted fonts, no CSS/JS CDNs.
- Four real **case-study pages** with context, constraints, validation and next steps.
- Recruiter-first information architecture: availability, target roles, resume and contact above the fold.
- Per-page metadata, canonical URLs, JSON-LD (`Person`, `WebSite`, `CreativeWork`, `BreadcrumbList`), sitemap, robots and a web manifest.
- Accessible navigation, skip link, focus states, reduced-motion support and labelled forms.
- Optimised responsive images (WebP, `srcset`) generated at build time.

## Stack

| Layer | Choice |
|---|---|
| Framework | Astro 5 (static output) |
| Content | Astro content collections (`src/content/projects/*.md`) |
| Styling | Hand-written CSS design system (`src/styles/global.css`) |
| Fonts | `@fontsource-variable` — Inter + Plus Jakarta Sans, self-hosted |
| Images | `astro:assets` + sharp (WebP, responsive widths) |
| Hosting | GitHub Pages project site (`/portfolio`) |
| CI/CD | GitHub Actions (`withastro/action` + `deploy-pages`) |

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:4321/portfolio/
npm run build      # production build to dist/
npm run preview    # preview the production build
npm run assets     # regenerate favicons and the 1200×630 OG image
```

## Structure

```text
.
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages
├── private/                       # resumes and personal documents (git-ignored)
├── public/                        # served as-is: resume, icons, OG image, robots, manifest
├── scripts/generate-assets.mjs    # favicon / manifest icons / OG image generation
├── src/
│   ├── assets/projects/           # source project imagery (optimised at build)
│   ├── components/                # Header, Footer, cards, section building blocks
│   ├── content/projects/          # four project case studies (Markdown)
│   ├── data/site.ts               # profile, skills, experience, credentials (single source)
│   ├── layouts/BaseLayout.astro   # head, SEO, JSON-LD, theme, navigation
│   ├── pages/                     # index, about, contact, projects, 404
│   ├── styles/global.css
│   └── utils/url.ts               # base-path-safe link helpers
├── archive/                       # previous site and design exports (git-ignored)
├── astro.config.mjs               # site + base: /portfolio
├── package.json
└── tsconfig.json
```

## Deploying

1. Push to `main`; the workflow builds and deploys automatically.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions** (one-time).
3. The site is served at `https://vasanth-nm.github.io/portfolio/`.

The `base: "/portfolio"` setting is required for a project site. All internal links must go through `url()` / `abs()` in `src/utils/url.ts` so they keep the prefix.

## Editing content

- **Projects** — edit or add a Markdown file in `src/content/projects/`. Front matter powers the cards, case-study header, metrics and social metadata. Set `featured: true` to show it on the home page.
- **Profile, skills, experience, certifications** — edit `src/data/site.ts`.
- **Resume** — replace `public/resume.pdf`. Keep it text-based and ATS-friendly.
- **Images** — drop project images into `src/assets/projects/` and reference them relatively from the Markdown front matter (`../../assets/projects/file.jpg`).

## Contact form

The form posts to FormSubmit (`https://formsubmit.co/ajax/<email>`). The first submission on a new deployment triggers an activation email to that address; activate it once and subsequent messages flow through. If the request fails, the UI automatically offers a direct `mailto:` link. Validation happens client-side, with a honeypot field for basic bot filtering.

## Privacy & security

- `private/` holds resumes and personal documents; `archive/` holds the previous site and design exports. Both are git-ignored and never deployed. Only `public/resume.pdf` is published.
- Never commit the GitHub personal access token that was previously embedded in the local git remote. Use SSH or Git Credential Manager.
- Do not add analytics or form keys to source; use environment variables if that changes.

## Quality targets

- Lighthouse: 95+ performance / accessibility / best practices / SEO on mobile.
- LCP < 1.8 s, CLS < 0.05, initial JS < 100 KB gzip.
- All primary functions verified in a browser: navigation, theme toggle, mobile menu, project filters, case-study links, resume download, copy-to-clipboard and form validation.
