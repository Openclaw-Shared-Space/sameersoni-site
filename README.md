# Sameersoni (`sameersoni.cv`)

Personal website and portfolio of **Sameer Soni**, hosted on Vercel at **[https://sameersoni.cv](https://sameersoni.cv)**.

> **Stack:** Pure semantic HTML5 + single shared CSS3 (`style.css`) + zero-dependency Vercel Serverless Function (`api/contact.js` → Resend API). Zero client-side JS, zero frameworks, zero npm build tools.

## Structure

```text
├── index.html          # Home (/)
├── about.html          # About (/about)
├── projects.html       # Projects (/projects)
├── contact.html        # Contact (/contact) — links + zero-JS POST form
├── thanks.html         # Form confirmation page (/thanks, noindex)
├── 404.html            # Custom 404 page
├── api/
│   └── contact.js      # Serverless POST /api/contact → Resend API
├── style.css           # Shared stylesheet & design system (light/dark)
├── favicon.svg         # Adaptive SVG monogram favicon
├── og-image.png        # 1200x630 Open Graph preview image
├── robots.txt          # Crawler rules & sitemap pointer
├── sitemap.xml         # Canonical URL sitemap
├── vercel.json         # Clean URLs, ignoreCommand, security headers (CSP), caching
├── .vercelignore       # Excludes *.md and docs/ from public production deploy
├── AGENTS.md           # Guidelines & invariants for coding agents
└── docs/
    ├── backlog.md      # Active task tracker
    └── master-plan.md  # SEO strategy, stack trade-offs & roadmap
```

## Features

- Mobile-first, responsive, semantic HTML5 with WCAG AA/AAA contrast in both light and dark modes.
- CSS-only theme toggle (follows system preference by default, inverts via `:root:has(#theme-toggle:checked)`).
- Clean URLs (`/about`, `/projects`, `/contact`), custom `404.html`, SVG favicon, and `1200×630` Open Graph card.
- Strict security headers including `Content-Security-Policy` (`default-src 'none'; style-src 'self'; img-src 'self'; form-action 'self'; ...`).
- Zero-JS contact form backed by `api/contact.js` + **Resend** (requires `RESEND_API_KEY` env var in Vercel Project Settings), protected by honeypot, validation, origin check, and a **Vercel Firewall rate-limit rule**.
- Docs-only commits (`*.md`, `docs/`, `.vercelignore`) automatically skip Vercel builds via `ignoreCommand`.

## Local Preview

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Deployment

Pushes to `main` touching site files auto-deploy to Vercel (`https://sameersoni.cv`; `www.sameersoni.cv` 308-redirects to apex). Documentation files (`*.md`, `docs/`) are excluded from production via `.vercelignore` and do not trigger deployments.

## Documentation Maintenance

Keep `README.md`, `AGENTS.md`, `docs/master-plan.md`, and `docs/backlog.md` up to date whenever the structure, tech stack, or deployment setup changes. See [AGENTS.md](AGENTS.md) for full rules.
