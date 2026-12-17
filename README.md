# Effective Engineering Group

Premium charcoal-and-copper website for Effective Engineering Group, with dark mode by default and an optional light theme. The original tagline, “Engineering Excellence Since 2012,” is preserved.

**Live site:** https://effectivegroup.org/

GitHub Pages serves the compiled static site from the `main` branch, repository root. `CNAME` preserves the custom domain; `.nojekyll` allows the compiled assets to be served without Jekyll processing. Domain, DNS, email records, and Pages hosting settings have not been changed.

## Pages and content

The website includes Home, Services, Projects, Books, and Contact. Clean page URLs and the original `.html` URLs are supported. Service sections expand, project examples can be filtered and opened for details, and the Books page contains three original downloadable sample resources.

The uploaded starter archive did not include detailed company services, verified projects, book catalogues, or contact information. The new site therefore labels its capabilities as proposed, its project showcase as illustrative, and its resources as original samples. These replace the previous website content as explicitly approved. The Contact form creates a local downloadable inquiry brief; it does not send messages.

## Repository layout

The root contains the built, ready-to-serve website: `index.html`, page directories and `.html` aliases, `assets/`, `images/`, and `resources/`. Editable React/TypeScript source lives in `source/`. Production pages include initial HTML text and route-specific metadata.

## Edit and rebuild

Use Node.js 22.12 or newer and pnpm 10.18.0.

```sh
cd source
npx --yes pnpm@10.18.0 install --frozen-lockfile
npx --yes pnpm@10.18.0 check
npx --yes pnpm@10.18.0 build:static
cp -a dist/public/. ../
cd ..
git add .
git commit -m "Update website"
git push origin main
```

Run these commands in this repository's working copy. The copy command preserves the root `CNAME`, `source/`, and Git history. GitHub Pages rebuilds automatically after `main` is updated. No GitHub Actions workflow, hosting source, or DNS changes are required.

Page components are in `source/client/src/pages/`, the visual system is in `source/client/src/index.css`, and editable text and showcase data are in `source/client/src/data/content.ts`. Sample downloads live in `source/client/public/resources/`. Photography provenance and content boundaries are documented in `source/CONTENT_NOTES.md`. Manus-only runtime configuration and debug exports are omitted from the standalone GitHub Pages build.

## YouTube tutorial series

The reusable `Microsoft Office to Control Project` tutorial page is available at `/free-tutorials/microsoft-office-control-project`. It provides Word, Excel and PowerPoint tabs, privacy-enhanced YouTube playlist embeds, lesson-level playback, live curriculum search and a responsive mobile table. Configure playlist IDs, lesson video IDs and durations in `source/client/src/data/officeTutorial.ts`. See [`source/docs/REACT_YOUTUBE_TUTORIAL_GUIDE.md`](source/docs/REACT_YOUTUBE_TUTORIAL_GUIDE.md) for the data shape, responsive behavior, route/prerender requirements, validation commands and deployment checklist.

## Existing company contact information

The previous repository README supplied these contacts, retained here for reference:

Email: aung.myatkyaw@effectivegroup.org

Telegram: https://t.me/uaungmyatkyaw

These have not yet been wired into the new website's inquiry form. Existing Zoho Mail MX/TXT records are unchanged.

## Manus project relationship

This repository received a direct GitHub update after explicit destination and replacement confirmation. The Webdev project remains in its Manus-managed repository. There is no automatic two-way repository sync; future updates must be copied and committed intentionally.

GitHub commit history is preserved. No force-push was used, and the repository was not deleted or recreated.

## Copyright

© 2026 Effective Engineering Group. All rights reserved. Original company content remains subject to its owner's permissions. Sample resources include their own general-information notices; reference photography is covered by the source licenses noted in `source/CONTENT_NOTES.md`.
