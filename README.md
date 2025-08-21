# Epochal Ventures — Mini Site

A fast, static, multi-page site for Epochal Ventures.

## Structure
- `index.html` — Home
- `mission.html` — Mission & principles
- `focus.html` — Focus areas
- `founders.html` — For founders
- `memos.html` — JSON-driven memos list (`posts.json`)
- `contact.html` — Contact form (Formspree/Basin)
- `assets/` — styles, JS, logo, icons, social card
- `robots.txt`, `sitemap.xml`, `404.html`, `.nojekyll`

## Deploy (GitHub Pages)
1. Create a repo (e.g., `epochal-ventures`), add files as-is.
2. Settings → Pages → Deploy from `main` → `/root`.
3. (Optional) Add a custom domain + DNS and update `canonical`, `robots.txt`, `sitemap.xml`.

## Deploy (Vercel)
1. Import repo into Vercel → Deploy (no build step).
2. Add custom domain and update `canonical`, `robots.txt`, `sitemap.xml`.

## Contact Form
Replace the `action` in `contact.html` with your Formspree/Basin endpoint.

## Analytics (optional)
Uncomment the Plausible script tag in `index.html` after setting your domain.

## Editing Memos
Edit `posts.json`. Each entry:
```json
{ "title": "", "date": "YYYY-MM-DD", "tags": ["Tag"], "summary": "", "url": "#" }
