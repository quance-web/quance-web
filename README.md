# QUANCE — Yiwu Quance E-Commerce Trading Firm

Official company website for **义乌市全策电子商务商行** (Yiwu Quance E-Commerce Trading Firm), brand **QUANCE**.

A lightweight, static, bilingual (English / 中文) corporate site — no build step, no backend, no database. Pure HTML + CSS + vanilla JavaScript.

## Pages

| Page | File | Content |
| --- | --- | --- |
| Home | `index.html` | Brand hero, company intro, business focus, product preview |
| About Us | `about.html` | Company profile, registration info, business scope |
| Products | `products.html` | 8 product categories with visuals |
| Contact Us | `contact.html` | Address, contact details, enquiry form |

## Project structure

```text
quance-web/
├── index.html
├── about.html
├── products.html
├── contact.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── .htaccess              # Apache: HTTPS + security headers
├── css/
│   └── styles.css
├── js/
│   └── main.js            # i18n, mobile nav, reveal, form
└── assets/
    └── images/
        ├── logo.svg
        ├── favicon.svg
        ├── about.svg
        └── categories/    # 8 category images (SVG placeholders)
```

## Features

- Modern, international corporate design (responsive: desktop / tablet / mobile).
- English primary with one-click **中文/EN** switching (preference stored in `localStorage`).
- SEO: semantic HTML, meta/Open Graph tags, JSON-LD Organization schema, `sitemap.xml`, `robots.txt`, canonical URLs.
- Lightweight static architecture — deploy to any static host.
- Contact form opens the visitor's email client (no backend required).

## Before going live — TODOs

1. **Domain** — replace the placeholder `https://www.quance.store/` with the real domain in:
   - `index.html`, `about.html`, `products.html`, `contact.html` (canonical + Open Graph URLs)
   - `sitemap.xml`, `robots.txt`
   - the JSON-LD block in `index.html`
2. **Contact details** — email, phone, and website are marked **TBD** (pending):
   - `contact.html` (the contact cards + the form's `data-recipient` attribute)
   - the footer (USCC is already included; email/phone are not shown in the footer)
3. **Product images** — the 8 category images are generated SVG placeholders. Replace them with real product photography in `assets/images/categories/` (keep the same file names, or update the `src` references).
4. **Company email** — to activate the form, set `data-recipient` on `<form data-contact-form ...>` in `contact.html` to the real address.

## Language / content editing

- English text lives directly in the HTML (good for SEO).
- Chinese text lives in `data-zh` attributes; `js/main.js` swaps it in.
- To edit a string, change both the visible English text and its `data-zh` attribute.

## Local preview

No build tools are required. Simply open `index.html` in a browser, or serve the folder:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`.

## Deployment (HTTPS included by default on these platforms)

Any static host works. HTTPS is provided automatically by:

- **Netlify** / **Vercel** / **Cloudflare Pages** — drag-and-drop or connect a Git repo; HTTPS is automatic.
- **GitHub Pages** — push to a repo and enable Pages; HTTPS is automatic.
- **Apache / cPanel shared hosting** — upload the files; the included `.htaccess` forces HTTPS and adds security headers (requires an SSL certificate, e.g. Let's Encrypt, installed in cPanel).
- **Nginx** — serve the directory and configure TLS (e.g. `certbot --nginx`).

After deploying, update `robots.txt` / `sitemap.xml` with the final domain and submit the sitemap in Google Search Console.

## Notes

- `© <span data-year>` is set automatically to the current year by `js/main.js`.
- Favicon is an SVG (supported by all modern browsers). For legacy support, generate a `favicon.ico`/PNG and add a `<link rel="icon" type="image/png" ...>` tag.