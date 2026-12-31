import React from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import App from "../client/src/App";
import { teklaLessons, teklaSeriesPath } from "../client/src/data/teklaTraining";
import { tekla2020Lessons, tekla2020SeriesPath } from "../client/src/data/tekla2020Training";

const site = "https://effectivegroup.org";

const pages = [
  {
    route: "/",
    title: "Effective Engineering Group — Engineering, CAD, Training & eBooks",
    description:
      "Effective Engineering Group provides practical engineering, CAD and BIM resources, free training, and eBooks by Aung Myat Kyaw.",
  },
  {
    route: "/projects",
    title: "Project Showcase — Effective Engineering Group",
    description:
      "Explore illustrative references for commercial, infrastructure, industrial and residential engineering. Discover what integrated design can make possible.",
  },
  {
    route: "/books",
    title: "Books & Resources — Effective Engineering Group",
    description:
      "Explore free original sample engineering resources for project briefing, structural design foundations and building-systems coordination.",
  },
  {
    route: "/contact",
    title: "Start a Conversation — Effective Engineering Group",
    description:
      "Prepare an engineering project inquiry with your goals, requirements, site information, and the expertise you need.",
  },
  {
    route: "/payment",
    title: "Contact for CAD Manager Handbook — Effective Engineering Group",
    description:
      "Contact Effective Engineering Group through social media to get the CAD Manager Handbook, priced at MMK 20,000.",
  },
  {
    route: "/educational-programme",
    title: "Educational Programme — Effective Engineering Group",
    description:
      "Join the AutoCAD Foundations educational programme from Effective Engineering Group. Learn from the first line to a finished drawing through live Zoom training.",
  },
  {
    route: "/training",
    title: "Training — Effective Engineering Group",
    description:
      "Explore practical engineering and software training, including Aung Myat Kyaw's 30+ lesson Tekla Structures 2020 course and a separate Tekla 2016 archive.",
  },
  {
    route: tekla2020SeriesPath,
    title: "Tekla Structures 2020 Training Course — 30+ Lessons — Effective Engineering Group",
    description:
      "Aung Myat Kyaw's Tekla Structures 2020 step-by-step training course. The playlist currently has its first six lessons published.",
  },
  ...tekla2020Lessons.map(lesson => ({
    route: `${tekla2020SeriesPath}/${lesson.slug}`,
    title: `${lesson.title} — Tekla Structures 2020 Training — Effective Engineering Group`,
    description: lesson.summaryMm,
  })),
  {
    route: teklaSeriesPath,
    title: "Tekla Structures 2016 Archive — Effective Engineering Group",
    description:
      "Browse the archived seven-lesson Tekla Structures 2016–2017 knowledge-sharing series by Aung Myat Kyaw, with Burmese summaries, related eBooks, and Telegram links.",
  },
  ...teklaLessons.map(lesson => ({
    route: `${teklaSeriesPath}/${lesson.slug}`,
    title: `${lesson.title} — Tekla Structures Training — Effective Engineering Group`,
    description: lesson.summaryMm,
  })),
  {
    route: "/about-aung-myat-kyaw",
    title: "About Aung Myat Kyaw — Effective Engineering Group",
    description:
      "Learn about Aung Myat Kyaw's teaching journey, from Tekla Structures training that began in 2010 to sharing engineering knowledge online.",
  },
  {
    route: "/recommended-web-resources",
    title: "Recommended Web Resources — Effective Engineering Group",
    description:
      "Browse recommended web resources for YouTube engineering tutorials, training playlists, premium courses and subscription learning platforms.",
  },
  {
    route: "/free-resources",
    title: "Free Resources — Effective Engineering Group",
    description:
      "Explore free AutoLISP, CAD blocks, Revit families, BIM components and hatch-pattern learning resources with source and licence notes.",
  },
];

function escape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function pageUrl(route: string) {
  return route === "/" ? `${site}/` : `${site}${route}/`;
}

const output = path.resolve("dist/public");
const template = await readFile(path.join(output, "index.html"), "utf8");

for (const page of pages) {
  const body = renderToString(
    <Router ssrPath={page.route}>
      <App />
    </Router>
  );
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  for (const [key, value] of [
    ["description", page.description],
    ["og:title", page.title],
    ["og:description", page.description],
    ["twitter:title", page.title],
    ["twitter:description", page.description],
  ]) {
    const attr = key.startsWith("og:") ? "property" : "name";
    html = html.replace(
      new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`, "s"),
      `<meta ${attr}="${key}" content="${escape(value)}" />`
    );
  }

  const url = pageUrl(page.route);
  html = html.replace(
    "</head>",
    `<link rel="canonical" href="${url}" /><meta property="og:url" content="${url}" /></head>`
  );

  if (page.route === "/") {
    await writeFile(path.join(output, "index.html"), html);
  } else {
    const dir = path.join(output, page.route.slice(1));
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), html);
    await writeFile(path.join(output, `${page.route.slice(1)}.html`), html);
  }
  console.log(`Prerendered ${page.route}: ${body.length} characters of page content`);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages
    .map(
      page =>
        `  <url>\n    <loc>${pageUrl(page.route)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n`
    )
    .join("") +
  `</urlset>\n`;

await writeFile(path.join(output, "sitemap.xml"), sitemap);
await writeFile(
  path.join(output, "robots.txt"),
  `# PDF files send X-Robots-Tag: noindex so Google can remove discovered PDF URLs.\n` +
    `# Keep Googlebot crawlable for now so it can read that header; this is not access control.\n` +
    `User-agent: Googlebot\nAllow: /books/*.pdf$\nAllow: /resources/*.pdf$\n\n` +
    `User-agent: *\nAllow: /\nDisallow: /books/*.pdf$\nDisallow: /resources/*.pdf$\n\n` +
    `Sitemap: ${site}/sitemap.xml\n`
);
console.log("Wrote sitemap.xml and robots.txt");
