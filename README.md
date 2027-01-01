# Sameer Soni (`sameersoni.cv`)

Personal website and portfolio of **Sameer Soni**, hosted on Vercel at **[https://sameersoni.cv](https://sameersoni.cv)**.

> **Stack:** Pure semantic HTML5 + single shared CSS3 (`style.css`) + two tiny progressive-enhancement scripts (`theme.js` + `contact.js` on `/contact`) + zero-dependency Vercel Serverless Function (`api/contact.js` → Resend API). Zero frameworks, zero npm build tools.

## Structure

```text
├── index.html          # Home (/)
├── about.html          # About (/about)
├── projects.html       # Projects (/projects)
├── contact.html        # Contact (/contact) — links + progressive-enhancement form
├── contact.js          # Inline submit handler (stays on /contact for 200, 403/429 & errors)
├── thanks.html         # No-JS form confirmation fallback (/thanks, noindex)
├── 404.html            # Custom 404 page
├── api/
│   └── contact.js      # Serverless POST /api/contact → Resend API
├── style.css           # Shared stylesheet & design system (light/dark)
├── theme.js            # Persistent cross-page & cross-tab theme toggle (with CSS fallback)
├── favicon.svg         # Adaptive SVG monogram favicon
├── apple-touch-icon.png# 180x180 iOS/Safari home-screen icon
├── og-image.png        # 1200x630 Open Graph preview image
├── qr-code.png         # 580x580 QR code for https://sameersoni.cv (/contact)
├── sameersoni-qr.png   # 720x920 branded downloadable QR share card
├── robots.txt          # Crawler rules & sitemap pointer
├── sitemap.xml         # Canonical URL sitemap
├── vercel.json         # Clean URLs, ignoreCommand, security headers (CSP), caching
├── .vercelignore       # Excludes *.md, docs/, and serve.py from public production deploy
├── serve.py            # Local preview server with clean URLs & 404.html (excluded via .vercelignore)
├── AGENTS.md           # Guidelines & invariants for coding agents
└── docs/
    ├── backlog.md          # Active task tracker
    ├── master-plan.md      # SEO strategy, stack trade-offs & roadmap
    ├── email-reply-setup.md# Gmail boxed reply template setup
    └── reply-template.html # Branded HTML email reply template
```

## Features

- Mobile-first, responsive, semantic HTML5 with WCAG AA/AAA contrast in both light and dark modes.
- Persistent light/dark theme toggle via `theme.js` (`localStorage` + cross-tab sync), with pure-CSS `:has()` fallback when JS is disabled.
- Clean URLs (`/about`, `/projects`, `/contact`), custom `404.html`, SVG favicon, and `1200×630` Open Graph card.
- Strict security headers including `Content-Security-Policy` (`default-src 'none'; script-src 'self'; connect-src 'self'; style-src 'self'; img-src 'self'; form-action 'self'; ...`).
- Contact form backed by `api/contact.js` + **Resend** (requires `RESEND_API_KEY` env var in Vercel Project Settings), with inline status banners via `contact.js` (no-JS fallback to `/thanks`), protected by honeypot, validation, origin check, and a **Vercel Firewall rate-limit rule** (`403` Deny).
- Docs-only commits (`*.md`, `docs/`, `.vercelignore`) automatically skip Vercel builds via `ignoreCommand`.

## Local Preview

```bash
python3 serve.py
```

Open `http://localhost:8000`.

## Deployment

Pushes to `main` touching site files auto-deploy to Vercel (`https://sameersoni.cv`; `www.sameersoni.cv` 308-redirects to apex). Documentation files (`*.md`, `docs/`) are excluded from production via `.vercelignore` and do not trigger deployments.

## Documentation Maintenance

Keep `README.md`, `AGENTS.md`, `docs/master-plan.md`, and `docs/backlog.md` up to date whenever the structure, tech stack, or deployment setup changes. See [AGENTS.md](AGENTS.md) for full rules.
