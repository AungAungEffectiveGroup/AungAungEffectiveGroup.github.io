# Effective Engineering Group

Official website of Effective Engineering Group: BIM, AutoCAD, Revit and Navisworks training, plus eBooks by Aung Myat Kyaw.

**Live site:** https://effectivegroup.org

## About

This repository holds the source of the website. It is a static site (plain HTML and CSS) hosted free on GitHub Pages, so there is no build step and no server to maintain.

## Pages

| File | Page |
|---|---|
| `index.html` | Home page: what we teach, about us, contact |
| `books.html` | eBooks catalogue |
| `CNAME` | Tells GitHub Pages to serve the site at `effectivegroup.org` |

## Project structure

```
.
├── index.html
├── books.html
├── CNAME
└── README.md
```

## How to update the site

1. Open the file you want to change in this repository.
2. Click the pencil icon (**Edit this file**), make your change, and click **Commit changes**.
3. Wait one to three minutes. GitHub Pages rebuilds the site automatically.

To add a new page, create a new `.html` file (for example `courses.html`) and link to it from the menu in `index.html` and `books.html`.

### Add a new eBook

In `books.html`, copy one `<article class="book">...</article>` block, then change the title, the short description, the cover colour class (`c1` to `c8`), and the link on the button.

## Hosting setup

- **Hosting:** GitHub Pages, deployed from the `main` branch, `/ (root)` folder.
- **Domain:** `effectivegroup.org`, with DNS managed in Cloudflare.
- **DNS records:** four `A` records pointing to GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and a `CNAME` for `www` pointing to `aungaungeffectivegroup.github.io`. Proxy status is set to **DNS only**.
- **Email:** Zoho Mail, using the existing `MX` and `TXT` records. Do not delete these.
- **HTTPS:** enabled under **Settings → Pages → Enforce HTTPS**.

## Contact

- Email: aung.myatkyaw@effectivegroup.org
- Telegram: https://t.me/uaungmyatkyaw

## Copyright

&copy; 2026 Effective Engineering Group. All rights reserved. The book titles, descriptions and other content on this site may not be copied or redistributed without permission.
