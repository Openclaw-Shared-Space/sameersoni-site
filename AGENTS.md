# AGENTS.md - Sameer Soni (`sameersoni.cv`)

Instructions and invariants for coding agents working in this repository.

## Project Overview

- **Brand:** Sameer Soni (`sameersoni.cv`)
- **Owner:** Sameer Soni
- **Canonical domain:** `https://sameersoni.cv` (`www.sameersoni.cv` 308-redirects to apex in Vercel)
- **Repository:** Public GitHub repo (`sameersoni-site/sameersoni-site`), auto-deployed to Vercel. Never commit secrets, personal emails, or private notes - `*.md` and `docs/` are excluded from production via `.vercelignore`, not hidden from GitHub.
- **Current stack:** Pure semantic HTML5 + single shared CSS3 (`style.css`) + two tiny progressive-enhancement scripts (`theme.js` for persistent cross-tab theme state; `contact.js` *only* on `/contact`) + one zero-dependency Vercel Serverless Function (`api/contact.js` → Resend API). **Zero frameworks, zero npm build tools.**

## Repository Structure

```text
├── AGENTS.md              # This file (excluded from deploy via .vercelignore)
├── README.md              # Public repo overview (excluded from deploy via .vercelignore)
├── docs/
│   ├── backlog.md             # Living task tracker - add new items, REMOVE completed ones
│   ├── master-plan.md         # SEO strategy, stack trade-offs, Do's/Don'ts & roadmap
│   ├── email-reply-setup.md   # Gmail boxed reply template setup & notes
│   └── reply-template.html    # Branded HTML email reply template (internal reference)
├── .vercelignore          # Prevents *.md, docs/, and serve.py from deploying publicly
├── serve.py               # Local preview server with clean URLs & 404.html (excluded via .vercelignore)
├── index.html             # Home (/)
├── about.html             # About (/about)
├── projects.html          # Projects (/projects)
├── contact.html           # Contact (/contact) - links + progressive-enhancement POST form
├── contact.js             # Inline fetch handler for /contact (handles 200, 403/429, errors)
├── thanks.html            # No-JS form confirmation fallback (/thanks, noindex)
├── 404.html               # Custom 404 (noindex)
├── api/
│   └── contact.js         # Serverless POST /api/contact → Resend (env: RESEND_API_KEY)
├── style.css              # Single shared stylesheet & design system
├── theme.js               # Flicker-free theme persistence across pages & tabs (CSS fallback without JS)
├── favicon.svg            # Adaptive light/dark SVG monogram favicon
├── apple-touch-icon.png   # 180x180 iOS/iPadOS Safari home-screen & bookmark icon
├── og-image.png           # 1200x630 Open Graph preview image
├── qr-code.png            # 580x580 QR code for https://sameersoni.cv (/contact)
├── sameersoni-qr.png      # 720x920 branded downloadable QR share card
├── robots.txt             # Allows crawling, points to sitemap.xml
├── sitemap.xml            # Clean canonical URLs
└── vercel.json            # cleanUrls, ignoreCommand, security headers (incl. strict CSP), caching
```

## Non-Negotiable Invariants

1. **No inline styles & no duplicated CSS:** Every style lives in `style.css`. Never add `style="..."` or `<style>` tags.
2. **No additional client-side JavaScript unless explicitly approved:** Only `theme.js` (theme persistence) and `contact.js` (inline `/contact` form feedback & `403`/`429` handling) are approved. Keep strict CSP working (`default-src 'none'; script-src 'self'; connect-src 'self'; style-src 'self'; img-src 'self'; form-action 'self'; ...`). Server-side `api/contact.js` uses built-in Node `fetch()` with `RESEND_API_KEY` from Vercel env vars (never commit keys!). Note: `<script type="application/ld+json">` is static data and safe under this CSP.
3. **Clean absolute internal URLs:**
   - Home links strictly to `/` (never `/index.html`).
   - Internal pages link to `/about`, `/projects`, `/contact` (no `.html` extension; `vercel.json` has `cleanUrls: true`).
4. **Identical shared chrome across every HTML page:**
   - `<header class="site-header">` (brand mark, primary nav with `aria-current="page"`, CSS-only `#theme-toggle` checkbox + label).
   - `<footer class="site-footer">` (`© <span id="copyright-year">2027</span> Sameer Soni` - kept current automatically via `theme.js`).
   - Common `<head>` tags: charset, viewport, light/dark `theme-color`, `favicon.svg`, `/style.css`.
5. **SEO & Accessibility on every public page:**
   - Unique `<title>` and `<meta name="description">`, `<link rel="canonical" href="https://sameersoni.cv/...">`.
   - Open Graph + Twitter `summary_large_image` tags pointing to `https://sameersoni.cv/og-image.png` (`1200×630`).
   - Single `<h1>` per page, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip link, `:focus-visible`, `prefers-reduced-motion` respected, WCAG AA+ contrast in both light and dark modes.
6. **Never expose internal docs publicly:** Keep `*.md`, `docs/`, and `serve.py` in `.vercelignore`. Verify any newly added internal directory or dev script is also ignored.
7. **Keep `docs/backlog.md` current:** Add newly discovered tasks; **delete** completed items once verified live.
8. **Keep all `.md` docs always in sync with the repo:** Agents are explicitly expected and required to update `AGENTS.md`, `README.md`, `docs/master-plan.md`, and `docs/backlog.md` in the **same commit** whenever the repo structure, tech stack, scripts/build tooling, `vercel.json` / `.vercelignore` rules, SEO setup, or invariants change. Never leave stale documentation behind. *(Note: `vercel.json` sets `ignoreCommand` so commits touching only `*.md`, `docs/`, or `.vercelignore` skip Vercel deploys automatically.)*
9. **Visitor-ready public copy only:** Never expose internal developer instructions or template scaffolding (`"Placeholder"`, `"Replace with..."`, `"Add more"`, `"Reserve this slot"`, `"Article Placeholder"`, `"@your-handle"`) in public HTML. Use real content, or clean visitor-facing `"In Progress"` / `"Upcoming"` / `"Planned"` framing when a section is still growing.

## Design System Notes (`style.css`)

- CSS custom properties define light (default) and dark (`prefers-color-scheme: dark`) Liquid Glass palettes (ambient mesh orbs `--mesh-orb-*`, translucent surfaces `--glass-bg*`, specular rims `--glass-specular`, and blur `--glass-blur`).
- Manual theme toggle sets `data-theme="light" | "dark"` via `theme.js` (`localStorage` + `storage` event sync across tabs), with CSS-only `:root:not([data-theme]):has(#theme-toggle:checked)` fallback when JS is disabled.
- Mobile-first breakpoints: `40rem` (640px) and `64rem` (1024px).
- **Theme token parity:** Never duplicate tokens inconsistently - light-mode overrides (`--color-*`, `--glass-*`, `--mesh-orb-*`, `--shadow-*`) must match across `:root`, `:root[data-theme="light"]`, and `@media (prefers-color-scheme: dark) { :root:not([data-theme]):has(#theme-toggle:checked) { ... } }`; dark-mode overrides must match across `@media (prefers-color-scheme: dark) { :root }` and `:root[data-theme="dark"], :root:not([data-theme]):has(#theme-toggle:checked)`.
- **Clickables & tap highlights:** Keep `-webkit-tap-highlight-color: transparent` across all interactive elements (`a, button, label, input, textarea, [role="button"]`), never override `border-radius` in global `:focus-visible` (preserve each control's pill/orb radius), and pair `:hover` with `:active` for touch devices.
- **View Transitions (`@view-transition { navigation: auto; }`):** Keep `.site-nav` in its own `view-transition-name: site-nav` group layered above `nav-active-pill` (`site-header: 1`, `nav-active-pill: 2`, `site-nav: 3`) so the translucent pill glides behind crisp nav text, keep active/inactive `.nav-link` `font-weight` identical to avoid width shift, and disable view transitions under `prefers-reduced-motion: reduce`.
- **Dividers:** Keep `.entry-item:last-child { border-bottom: none; }` so list borders don't double up with `.section + .section { border-top }`.
- **Brand & OG assets:** Keep `og-image.png` (`1200×630`) **under 300 KB** (WhatsApp drops `og:image` previews above ~300 KB and falls back to the favicon), `apple-touch-icon.png` (`180×180`) full-bleed (no baked-in corner cutouts), and `favicon.svg` (`32×32`) high-contrast and minimal.

## Local Preview & Verification

```bash
python3 serve.py
```

Before pushing changes:
1. Confirm `vercel.json` is valid JSON, `sitemap.xml` and `favicon.svg` are valid XML.
2. Confirm CSS braces are balanced and all `var(--...)` and HTML class names are defined in `style.css`.
3. Confirm header (excluding `aria-current`) and footer are byte-for-byte identical across all HTML pages.
4. Confirm zero inline `style=` attributes, zero `.html` internal links, and zero unintended `<script>` tags.
5. Remember: `git remote origin` uses SSH (`git@github.com:sameersoni-site/sameersoni-site.git`).

## Repeatable Change Workflows (Agent vs. You)

When making a **brand, name, or domain change**, complete every item in one pass without waiting to be reminded:

- **Agent (in repo):**
  1. **HTML (`*.html`):** Update `<title>`, `og:title`, `twitter:title`, `og:site_name`, `og:image:alt`, header brand, footer, page copy, and `index.html` JSON-LD (`WebSite` + `Person`).
  2. **Brand & QR assets:** Update `og-image.png` (`1200×630`, `< 300 KB`), `sameersoni-qr.png` (`720×920`), `qr-code.png` (`580×580` if URL changed), `apple-touch-icon.png` (`180×180`), and `favicon.svg` (`32×32`).
  3. **Email & serverless:** Update `api/contact.js` (`fromEmail`, `buildEmailHtml`, `sendHtmlPage`), `docs/reply-template.html`, and `docs/email-reply-setup.md`.
  4. **SEO, config & internal files:** Check `robots.txt`, `sitemap.xml`, `vercel.json`, `style.css` header comment, `serve.py` startup log, `AGENTS.md`, `README.md`, `docs/master-plan.md`, and `docs/backlog.md`.
- **You (external services):**
  1. **Google Search Console:** Run **URL Inspection → Request Indexing** on `/`, `/about`, `/projects`, and `/contact` to refresh search titles/snippets.
  2. **Social OG caches:** Run **LinkedIn Post Inspector** (`linkedin.com/post-inspector`), and test `https://sameersoni.cv/?v=...` in WhatsApp if checking before its cache expires.
  3. **Gmail Template:** Re-save `docs/reply-template.html` into Gmail Templates (per `docs/email-reply-setup.md`) if the reply template changed.
  4. **External profiles / DNS:** Update GitHub, LinkedIn, X, and Vercel/Resend/ImprovMX if the domain or email address changed.

When making a **theme or visual redesign**, the Agent updates `style.css` (all 5 theme blocks, clickables, View Transitions, dividers) **and** aligns `og-image.png` (`< 300 KB`), `apple-touch-icon.png`, `favicon.svg`, and `sameersoni-qr.png` in the same effort; **You** review locally via `./serve.py` and refresh OG caches after deploy.

## Future Stack Migration Note

If the user decides to migrate to **Astro** or **Next.js (App Router)**, preserve all SEO signals listed in `docs/master-plan.md` §4 (exact clean URLs, server/static-rendered `<head>` metadata, `robots.txt`, `sitemap.xml`, `404`, security headers, and Core Web Vitals). Never migrate to a plain client-side-rendered (CSR) React SPA.
