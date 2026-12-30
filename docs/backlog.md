# Sameersoni (`sameersoni.cv`) — Active Backlog

> Living tracker. New items are added as they come up; completed items are **removed** once verified.
> Full strategy reference: [master-plan.md](master-plan.md)

## Next Up (Queued)

- [ ] **Add `RESEND_API_KEY` env var in Vercel** (`Settings → Environment Variables`) and send a live test via `/contact` form *(You)*
- [ ] **Replace remaining placeholder content** — GitHub, LinkedIn, X links, skills, and 1–4 projects *(Email `hello@sameersoni.cv` is live)* *(You share → Agent updates & pushes)*
- [ ] **Add `Person` JSON-LD schema** on `index.html` using real links (`sameAs`) *(Agent, right after placeholders)*
- [ ] **Submit sitemap & request indexing** in Google Search Console for `/`, `/about`, `/projects`, `/contact` *(You — confirm if all 4 submitted)*
- [ ] **Link `https://sameersoni.cv`** from GitHub, LinkedIn, and X profiles *(You)*

## Short-Term Polish

- [ ] **Add DMARC TXT record** (`_dmarc` → `v=DMARC1; p=none;`) on `ola.cv` for stronger email deliverability *(optional)* *(You)*
- [ ] **Remove leftover `zoho-verification` TXT record** on `ola.cv` *(optional cleanup)* *(You)*
- [ ] **Enable domain auto-renew & registrar lock** on `ola.cv` *(keep the Google verification TXT record!)* *(You)*
- [ ] **Import site into Bing Webmaster Tools** from Google Search Console *(You)*
- [ ] **Add `apple-touch-icon.png` (180×180)** for iOS home-screen bookmarks *(Agent)*
- [ ] **Bump footer copyright year** `© 2026` → `© 2027` after New Year's *(Agent)*
- [ ] **Verify `site:sameersoni.cv`** appears in Google Search and check Search Console Coverage/Performance *(Check in 1–2 weeks)*

## Later / Future Expansion

- [ ] **Decide stack direction** — stay on plain HTML/CSS vs. migrate to **Astro** or **Next.js (App Router)** *(preserving all SEO signals)*
- [ ] **Launch `/blog` section** (or RSS feed `/feed.xml`) with first real write-ups
- [ ] **Harden `sameersoni-site.vercel.app`** (`X-Robots-Tag: noindex` or redirect to `sameersoni.cv` if desired)
- [ ] **Add privacy-friendly analytics** (Vercel Web Analytics / Plausible / Umami — remember to update CSP)
- [ ] **Persist theme toggle across page loads** (only if switching away from strict zero-JS)
- [ ] **Add dedicated project case study pages** (`/projects/<slug>`)
