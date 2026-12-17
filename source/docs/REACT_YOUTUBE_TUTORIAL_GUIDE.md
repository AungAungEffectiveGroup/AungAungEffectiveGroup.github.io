# React YouTube Tutorial Series Guide

ဒီ guide က `effectivegroup.org` ရဲ့ `Free Tutorials` section ထဲမှာ YouTube-backed tutorial series အသစ်တွေ ထည့်သွင်း၊ ပြင်ဆင်၊ deploy လုပ်တဲ့အခါ အသုံးပြုရန် ဖြစ်ပါတယ်။ လက်ရှိ reference implementation က [Microsoft Office to Control Project](https://effectivegroup.org/free-tutorials/microsoft-office-control-project) ဖြစ်ပါတယ်။

## Where the implementation lives

- `source/client/src/data/officeTutorial.ts` — tracks, playlist IDs, summaries, lesson titles, durations and optional video IDs.
- `source/client/src/pages/FreeTutorials.tsx` — route rendering, tabs, YouTube player, lesson search and play behavior.
- `source/client/src/index.css` — responsive player, tabs, table and mobile styles.
- `source/scripts/prerender.tsx` — route metadata and static route generation.

The public route uses the existing parameterized route:

```text
/free-tutorials/microsoft-office-control-project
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

Each track should have:

- a short label such as `with Word`, `with Excel` or `with PowerPoint`;
- a distinct accent class: `blue`, `green` or `orange`;
- a short practical summary shown below the player;
- concrete, sequential lesson titles;
- a duration for every published video;
- no invented YouTube IDs or unverified download links.

The curriculum table searches lesson number, title and duration in real time. The exact empty-state text is `Result မတွေ့ပါ`. Keep the table inside its overflow wrapper so long lesson titles remain usable on mobile.

## Add another tutorial series

For a new series, prefer this sequence:

1. Create a typed data file beside `officeTutorial.ts`.
2. Reuse the same track/lesson shape and placeholder convention.
3. Add a conditional course renderer in `FreeTutorials.tsx`, or extract the shared player/table into reusable components if several series need the same experience.
4. Add the course record to `source/client/src/data/tutorials.ts`.
5. Add the route title and description to `source/scripts/prerender.tsx`.
6. Reuse existing CSS variables and responsive breakpoints; do not create a second global design system.

## Local validation

Run commands from `source/`:

```sh
pnpm check
pnpm build:static
git diff --check
```

After the build, verify:

- `source/dist/public/free-tutorials/<slug>/index.html` exists;
- the generated page has the expected title and description;
- the route is present once in `source/dist/public/sitemap.xml`;
- the page contains all track labels and the empty-state message;
- generated `dist` output is not accidentally committed unless the repository explicitly tracks it.

## Commit and deploy

Only commit and push after review and explicit approval:

```sh
git status --short
git diff --stat
git add source/client/src source/scripts source/docs README.md
git commit -m "Update tutorial series"
git push origin main
```

The repository's configured GitHub/Cloudflare deployment will build from the pushed branch. Report the commit SHA and verify the public route after deployment propagation.
