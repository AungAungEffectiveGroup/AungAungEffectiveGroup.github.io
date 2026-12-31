# React YouTube Tutorial Series Guide

ဒီ guide က `effectivegroup.org` ရဲ့ YouTube-backed tutorial series တွေကို ထည့်သွင်း၊ ပြင်ဆင်၊ deploy လုပ်တဲ့အခါ အသုံးပြုရန် ဖြစ်ပါတယ်။ လက်ရှိ reference implementation က [Microsoft Office to Control Project](https://effectivegroup.org/free-tutorials/microsoft-office-control-project) ဖြစ်ပြီး၊ Tekla Structures series အသစ်လည်း ထည့်သွင်းထားပါသည်။

## Where the implementations live

- `source/client/src/data/officeTutorial.ts` — Microsoft Office tracks, playlist IDs, summaries, lesson titles, durations and optional video IDs.
- `source/client/src/pages/FreeTutorials.tsx` — Office tutorial route rendering, tabs, YouTube player, lesson search and play behavior.
- `source/client/src/data/tekla2020Training.ts` — Tekla Structures 2020 playlist and currently published lesson IDs, durations and Burmese summaries.
- `source/client/src/data/teklaTraining.ts` — original Tekla 2016–2017 seven-lesson archive data and related links.
- `source/client/src/pages/Tekla2020Training.tsx` — current 2020 course page and individual published lesson pages.
- `source/client/src/pages/TeklaTraining.tsx` — preserved Tekla 2016 archive overview and individual archived lesson pages.
- `source/client/src/index.css` — responsive player, lesson list and training styles.
- `source/scripts/prerender.tsx` — route metadata, static route generation and sitemap.

The Office tutorial route is `/free-tutorials/microsoft-office-control-project`. The current Tekla 2020 course route lists the first six published videos within the broader 30+ lesson course:

```text
/training/tekla-structures-2020-course
/training/tekla-structures-2020-course/lesson-01
/training/tekla-structures-2020-course/lesson-02
/training/tekla-structures-2020-course/lesson-03
/training/tekla-structures-2020-course/lesson-04
/training/tekla-structures-2020-course/lesson-05
/training/tekla-structures-2020-course/lesson-06
```

The original Tekla 2016 recordings remain on their established routes as a separate archive:

```text
/training/tekla-structures-free-knowledge-sharing
/training/tekla-structures-free-knowledge-sharing/lesson-01
...
/training/tekla-structures-free-knowledge-sharing/lesson-07
```

## Add playlist and lesson IDs

Open `source/client/src/data/officeTutorial.ts`. Replace the track placeholders with the YouTube playlist IDs:

```ts
playlistId: "YOUR_WORD_PLAYLIST_ID"
playlistId: "YOUR_EXCEL_PLAYLIST_ID"
playlistId: "YOUR_POWERPOINT_PLAYLIST_ID"
```

Then add each uploaded lesson's individual ID and confirmed duration:

```ts
{
  id: "L01",
  title: "Project control: what Word is responsible for",
  duration: "12:35",
  videoId: "YOUR_YOUTUBE_VIDEO_ID",
}
```

Keep `L01`–`L30` IDs stable. If a video ID is not available yet, leave `videoId` absent and keep the duration as `--:--`. The page will show a setup placeholder instead of an invalid YouTube iframe.

The player uses privacy-enhanced YouTube embeds from `youtube-nocookie.com`. With only a playlist ID, it opens the playlist. When a selected lesson has a `videoId`, the same player opens that individual lesson. Switching tabs stops/reset the previous player, selects `L01`, and clears the search field.

## Content and UI conventions

Each track should have a short label, a distinct accent class, a practical summary, sequential lesson titles, and confirmed durations. Do not invent YouTube IDs or unverified download links. The curriculum table searches lesson number, title and duration in real time. Keep tables inside their overflow wrappers so long lesson titles remain usable on mobile.

The Tekla 2020 course uses the public playlist `PLOaICdiuGnwU`; its first six lesson entries are rendered in the order specified by the owner, using supplied titles, durations and IDs. Public playlist extraction may hide unavailable items, so verify video visibility if a supplied video does not play. The course is described as 30+ lessons, while the UI clarifies that the first six are currently published. Keep the 2016–2017 material on its separate archive route and preserve its archive/version note. Related Tekla eBook entries currently show as coming soon in the catalogue and must not be presented as downloadable.

## Add another tutorial series

For a new series, prefer this sequence:

1. Create a typed data file beside `officeTutorial.ts`.
2. Reuse the same track/lesson shape and placeholder convention.
3. Add a route and page component, or extract shared players/tables if several series need the same experience.
4. Add the route title and description to `source/scripts/prerender.tsx` and any route manifest that remains in use.
5. Reuse existing CSS variables and responsive breakpoints; do not create a second global design system.
6. Add the route to the generated sitemap through the prerender route list.

## Local validation

Run commands from `source/`:

```sh
pnpm check
pnpm build:static
git diff --check
```

After the build, verify that the series and lesson files exist under `source/dist/public/training/`, generated pages have the expected titles and descriptions, every route appears once in `source/dist/public/sitemap.xml`, and lesson navigation/social/eBook links point to the intended destinations. Generated `dist` output should not be committed unless the repository explicitly tracks it.

## Build and deployment

The current GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the static site from `source/` and deploys `source/dist/public` to GitHub Pages on pushes to `main`. Changes should be reviewed and pushed only with the repository owner's authorization.

The generated static output is also compatible with Cloudflare Pages. The repository includes `_redirects` rules and static fallbacks, but there is no Cloudflare Pages project or Cloudflare credential configured in this repository. To connect it in Cloudflare Pages, use `source` as the root directory, `pnpm install --frozen-lockfile && pnpm build:static` as the build command, and `dist/public` as the build output directory. Domain/DNS setup is separate; choose the canonical hosting provider before directing `effectivegroup.org` traffic.
