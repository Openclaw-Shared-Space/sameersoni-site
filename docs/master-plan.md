# Sameer Soni (`sameersoni.cv`) - Master Blueprint, SEO Strategy & Roadmap

> A grounded, practical reference covering what we built, why every choice matters, what is still missing, how to rank organically, when (and how) to evolve into React/Next.js or Astro, and what to do next.

---

## 1. Current State Snapshot

| Area | Status | Details |
| :--- | :--- | :--- |
| **Live Domain** | Done | `https://sameersoni.cv` is primary (`200 OK`); `www.sameersoni.cv` redirects `308` → apex. |
| **Hosting & Repo** | Done | Public GitHub repo (`sameersoni-site/sameersoni-site`), auto-deployed to Vercel. Internal `*.md` and `docs/` excluded from production via `.vercelignore`; docs-only pushes skip deploys via `ignoreCommand` in `vercel.json`. |
| **Tech Stack** | Done | Pure HTML5 + single shared CSS3 (`style.css`) + `theme.js` (theme persistence) + `contact.js` (on `/contact`) + `api/contact.js` serverless function (Resend API). Zero frameworks, zero npm build tools. |
| **Deployed Files (16)** | Done | `index.html`, `about.html`, `projects.html`, `contact.html`, `contact.js`, `thanks.html`, `404.html`, `api/contact.js`, `style.css`, `theme.js`, `vercel.json`, `favicon.svg`, `apple-touch-icon.png`, `og-image.png`, `robots.txt`, `sitemap.xml`. |
| **Speed & Weight** | Done | Homepage initial load ≈ **7.9 KB gzipped** (`/` `2.6 KB`, `style.css` `4.7 KB`, `favicon.svg` `0.5 KB`). `og-image.png` is `55.8 KB` (social crawlers only). |
| **Security Headers** | Done | HSTS (`max-age=63072000`), `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, strict CSP (`default-src 'none'; style-src 'self'; img-src 'self'; ...`). |
| **Accessibility** | Done | Semantic landmarks, skip link, single `<h1>` per page, `:focus-visible`, `prefers-reduced-motion`, WCAG **AA/AAA** contrast in light & dark modes (light muted `#63636c` = `5.70:1` on `#fafafa`). |
| **Search Console** | In Progress | Domain verified via `ola.cv` DNS TXT; URL confirmed crawlable. Indexing typically takes days to ~2 weeks. |
| **Public Copy & Content** | Done | Visitor-ready copy across all pages (zero placeholder/template text); Email (`hello@sameersoni.cv`), LinkedIn, GitHub, `/contact` form, and `WebSite` + `Person` JSON-LD are live. |

---

## External Services & Dependencies

Zero npm packages or build dependencies - only 6 free external services power the live site:

| Service | Role | Plan / Cost | Justification |
| :--- | :--- | :--- | :--- |
| **`ola.cv`** | Domain registrar & authoritative DNS (`sameersoni.cv`) | Paid annual domain renewal | Holds DNS records (`A`/CNAME to Vercel, ImprovMX `MX`/`SPF`, Resend `send.`/`DKIM`, Google verification `TXT`) with optional DNSSEC. |
| **GitHub** | Source of truth (`sameersoni-site/sameersoni-site`) | Free (Public repo) | Version control, commit history, and webhook trigger for Vercel deploys (must stay public on Hobby for org auto-deploy). |
| **Vercel** | Static hosting, CDN, SSL, `api/contact.js` serverless & Firewall | Free (Hobby) | Zero-config HTTPS, clean URLs, custom security headers/CSP, `ignoreCommand` build skipping, and 1 free edge rate-limit rule (`403` Deny on `/api/contact`). |
| **ImprovMX** | Inbound email forwarding (`hello@sameersoni.cv` → Gmail) | Free | Delivers mail sent to `@sameersoni.cv` straight into Gmail while keeping your personal Gmail address private. |
| **Resend** | Outbound email (Gmail SMTP + `POST /api/contact` API) | Free (3,000/mo, 100/day) | Sends replies *as* `hello@sameersoni.cv` from Gmail and powers the `/contact` form serverless function with DKIM/SPF on `send.sameersoni.cv`. |
| **Google Search Console** | Search indexing, sitemap monitoring & diagnostics | Free | Verifies domain ownership, submits `sitemap.xml`, requests indexing, and tracks search impressions/clicks. |

---

## 2. Core Mission: What `sameersoni.cv` Is Trying to Achieve

1. **Own your digital identity** - Rank #1 on Google for `"Sameersoni"` and `"Sameer Soni"` so anyone searching your name lands on your site first.
2. **Establish credibility fast** - Present a crisp, trustworthy, distraction-free home for who you are, what you build, and how to reach you.
3. **Create a durable platform** - Grow cleanly from a personal portfolio into writing/blog, creative work, developer tools, or a product/company site without rebuilding from scratch.
4. **Stay fast, low-cost, and maintainable** - Near-zero infrastructure cost, zero fragile dependencies, high reliability.

---

## 3. SEO Strategy (Current Stack)

### What Is Already Optimized
- Clean, extensionless URLs (`/`, `/about`, `/projects`, `/contact`) via `vercel.json` (`cleanUrls: true`).
- Apex canonical consistency (`sameersoni.cv` served directly; `www` 308-redirects to apex; no duplicate-host signals).
- Unique `<title>` and `<meta name="description">` per page.
- Complete Open Graph + Twitter `summary_large_image` tags pointing to `https://sameersoni.cv/og-image.png` (`1200×630`).
- Valid `robots.txt` and `sitemap.xml` referencing clean canonical URLs.
- Custom `404.html` with `noindex` and working navigation (prevents soft-404s).
- Ultra-fast static delivery (Core Web Vitals headroom is essentially maxed out).

### What Actually Makes You Rank #1 (Off-Page & Content)
Technical SEO only *opens the door*. Rankings come from **relevance, entity clarity, and links**:

1. **Keep identity & work current** - Email (`hello@sameersoni.cv`), LinkedIn, GitHub, and visitor-ready copy are live. Add new shipped projects, subdomain apps, and X link as they launch.
2. **Build consistent entity signals (`sameAs` loop)** - Put `https://sameersoni.cv` in your bio/website field on GitHub, LinkedIn, X/Twitter, and any developer profiles you use, and link back to those exact profiles from `/contact`.
3. **Add `Person` JSON-LD structured data** - Add `<script type="application/ld+json">` on `index.html` linking `name: "Sameer Soni"`, `alternateName: "Sameersoni"`, `url: "https://sameersoni.cv"`, and `sameAs: [...]`. Static JSON data is not executable JS, so our strict CSP still blocks all scripts.
4. **Publish original, specific content** - Short, honest posts about real problems you solved, tools you built, or lessons learned outperform generic "Intro to X" posts.
5. **Update `sitemap.xml` `<lastmod>` whenever real pages are added or meaningfully updated** - Signals freshness accurately (don't fake dates).

### Realistic Timeline
- **Days 3-14:** Appears in `site:sameersoni.cv`.
- **Weeks 3-8:** Starts ranking for `"Sameersoni"` and competing for `"Sameer Soni"` (faster with social profile backlinks).
- **Months 3-6+:** Real projects + writing begin attracting organic traffic for non-brand technical queries.

---

## 4. Tech Stack Evaluation & Future Migration Strategy

| Option | SEO Quality | Speed / Weight | Reusable Layouts | Maintenance | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Plain HTML5 + CSS3** *(Current)* | Excellent | Best (~8 KB) | No (manual copy) | Zero | 1-8 static pages, fast launch, zero overhead |
| **HTML + Tiny Python Script** (`build.py`) | Excellent | Best (~8 KB) | Yes (`_header.html`, `_footer.html`) | Tiny | 8-20 pages while keeping zero JS/npm |
| **Astro** *(+ optional React)* | Excellent | Excellent (0 JS default) | Yes + Markdown/MDX | Low | Portfolio + blog + occasional interactive React widgets |
| **Next.js** *(App Router / Static Export)* | Excellent | Good (larger JS bundle) | Yes + full React ecosystem | Medium | Full interactive web app, dashboards, SaaS, or daily React workflow |
| **Plain React SPA** *(Vite CSR only)* | **Poor** | Slower (JS-first) | Yes | Low-Medium | Logged-in apps behind auth - **avoid for public portfolio/SEO** |

### Why Plain React SPA Is Bad for This Site
- Plain CSR React serves an empty `<div id="root"></div>`, forcing Google into a slower JS rendering pass and breaking per-page link previews on crawlers that don't execute JS (WhatsApp, X, Discord, LinkedIn).
- **Next.js or Astro** pre-renders full HTML at build/request time, giving identical SEO to plain HTML *plus* reusable React components.

### SEO Parity Checklist for Any Future Migration
- Keep the **exact URLs** (`/`, `/about`, `/projects`, `/contact`) - or add `301`/`308` redirects for any changed route.
- Keep unique `<title>`, `<meta name="description">`, canonicals, OG/Twitter tags, and `og-image.png` rendered in **initial HTML** (verify with `curl`).
- Preserve `robots.txt`, `sitemap.xml`, custom `404` page, and `favicon.svg`.
- Preserve security headers in `vercel.json` or `next.config` (adjust CSP *only* as much as Next.js/Astro requires).
- Re-check Core Web Vitals after deploying.

---

## 5. Do's & Don'ts (With Justification)

### Do
- Keep `sameersoni.cv` as the single canonical host (prevents split ranking signals).
- Use a dedicated alias (`hello@sameersoni.cv`) instead of your personal Gmail (protects inbox from scrapers, looks professional).
- Verify changes live with `curl` / Search Console after pushes (catches host mismatches, missing headers, or leaked docs).
- Keep `alt` text meaningful & one `<h1>` per page.
- Keep CSP strict while the site has zero JS.
- Add real project case studies (problem → approach → outcome).
- Keep `*.md` and `docs/` excluded in `.vercelignore`.

### Don't
- Don't switch to a plain client-side React SPA.
- Don't load shared header/footer with client-side JS `fetch()` (causes layout flicker and weakens crawlable HTML).
- Don't leave placeholder text live long-term.
- Don't use heavy animations, splash screens, or custom webfont bloat.
- Don't buy backlinks or stuff keywords.
- Don't forget to update CSP when adding analytics/fonts/scripts later.

---

## 6. Things You May Have Missed

1. **Duplicate `.vercel.app` URL (`sameersoni-site.vercel.app`)** - `308`-redirects to `https://sameersoni.cv` in `vercel.json`, and preview `*.vercel.app` hosts receive `X-Robots-Tag: noindex`.
2. **Email (`hello@sameersoni.cv`) & Contact Form** - Live end-to-end inside Gmail using **ImprovMX** (inbound forwarding on root MX + SPF) and **Resend** (outbound Gmail SMTP + `POST /api/contact` serverless form handler on `send.sameersoni.cv` + DKIM). Protected by honeypot, validation, origin check, and **Vercel Firewall rate-limit rule** (`403` Deny on `/api/contact`). Optional: add a `_dmarc` TXT record for stronger deliverability.
3. **DNS & domain renewal (`ola.cv`)** - Turn on auto-renew and registrar lock; **keep the Google verification TXT record permanently** (leftover `zoho-verification` TXT can be removed anytime).
4. **Theme toggle persistence** - Done via `theme.js` (`localStorage` + cross-tab `storage` sync, with CSS-only `:has()` fallback).
5. **Minor assets** - `apple-touch-icon.png` (`180×180`) is live.
6. **Privacy-friendly analytics** - Optional later (Vercel Web Analytics / Plausible / Umami); remember CSP.
7. **Bing Webmaster Tools** - Import directly from Google Search Console in 60 seconds.
8. **Link preview & theme asset checks** - Keep `og-image.png` (`1200×630`) **under 300 KB** so WhatsApp and social scrapers don't drop the preview image (test with `?v=2` to bypass WhatsApp's URL cache), keep `apple-touch-icon.png` (`180×180`) full-bleed without corner cutouts, and verify `favicon.svg` stays high-contrast at `16×16`. When updating themes in `style.css`, follow the token-parity, pill/orb `:focus-visible` + tap-highlight, and `@view-transition` layering rules in `AGENTS.md`.
9. **Copyright year** - Kept current automatically via `#copyright-year` in `theme.js` (with `2027` static fallback).

---

## 7. Phased Roadmap

- **Phase 1 (Now):** Replace placeholders, add `Person` JSON-LD, submit sitemap & request indexing for all 4 pages, link `sameersoni.cv` from GitHub/LinkedIn/X.
- **Phase 2 (Weeks 2-6):** Auto-renew on `ola.cv`, `_dmarc` TXT, Bing Webmaster Tools, bump copyright year, verify `site:sameersoni.cv`.
- **Phase 3 (Months 2-4):** Add `/blog` (stay HTML + `build.py` or migrate to Astro / Next.js preserving SEO parity), publish 1-2 real write-ups/tools per month.
- **Phase 4 (Long-Term):** Dedicated project case studies (`/projects/<slug>`), RSS feed (`/feed.xml`), creative experiments, product/company pages.

---

## 8. Subdomain Architecture for React Apps

Keep `sameersoni.cv` fast and SEO-clean while building interactive React projects on subdomains (`<app>.sameersoni.cv`):

- **Separate repos & Vercel projects:** Point `<app>` in `ola.cv` DNS (`CNAME` → `cname.vercel-dns.com`) to its own Vercel project so React builds, dependencies, and CSP never touch `sameersoni.cv`.
- **Link from `/projects`:** Link to `https://<app>.sameersoni.cv` from `sameersoni.cv/projects` (and Featured Projects) so Google discovers and associates them with your brand.
- **Stack per subdomain:** Use plain **Vite React** for interactive tools/authenticated apps (set clear `<title>`, `<meta name="description">`, and `og:` tags in `index.html`), or **Next.js / Astro** if the subdomain has multi-page public content that should rank on Google.
- **Independent SEO files:** Give each public subdomain its own `robots.txt`, `sitemap.xml`, and `canonical` pointing to `https://<app>.sameersoni.cv/...`. *(All `*.sameersoni.cv` subdomains are already verified under your Google Search Console Domain property.)*
