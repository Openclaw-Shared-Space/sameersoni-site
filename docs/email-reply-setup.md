# Gmail Boxed Reply Template Setup

Source template: [reply-template.html](reply-template.html) *(excluded from public deploy via `.vercelignore`)*.

## Why Desktop Browser Is Needed

Android Chrome's clipboard strips `<table>`, `border`, and inline background styles when pasting into Gmail, leaving plain text. Saving the template **once** from a desktop browser stores it in your Google account permanently.

## Setup Steps (Desktop Browser)

1. In **Gmail → Settings (gear) → See all settings → Advanced → Templates**, select **Enable** and click **Save Changes**.
2. Open [reply-template.html](reply-template.html) in a desktop browser (Chrome / Edge / Firefox).
3. Press **Ctrl+A → Ctrl+C** (or **Cmd+A → Cmd+C** on Mac) to copy the **rendered** card.
4. Click **Compose** in Gmail and paste (**Ctrl+V** / **Cmd+V**) - the full boxed card should appear.
5. Click **⋮ (More options, bottom-right) → Templates → Save draft as template → Save as new template** (e.g., `Sameer Soni Reply`).
6. On any future reply: click **⋮ → Templates → Sameer Soni Reply**, replace `"Write your reply here..."`, and send from `hello@sameersoni.cv`.

## Enhancing Later

- Keep all styling **inline** inside `reply-template.html` (email clients strip `<style>` / external CSS).
- Keep the visual style aligned with `buildEmailHtml()` in `../api/contact.js` (`#ffffff` card, `#e4e4e7` border, `SS` monogram badge).
- Re-save the template in Gmail after any HTML change.
