import React from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import App from "../client/src/App";

const site = "https://effectivegroup.org";

const pages = [
  {
    route: "/",
    title: "Effective Engineering Group — Engineering, CAD & eBooks",
    description:
      "Effective Engineering Group provides engineering services and practical eBooks written by Aung Myat Kyaw, including AutoCAD Power User Guide, Revit MEP and 100 BIM Problems volumes.",
  },
  {
    route: "/services",
    title: "Engineering Services — Effective Engineering Group",
    description:
      "Explore structural, civil, MEP engineering and project consultancy capabilities through a coordinated approach to the built environment.",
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
      "Prepare a clear engineering project inquiry. Outline your goals, requirements and the expertise you need for your next project.",
  },
  {
    route: "/payment",
    title: "Contact for CAD Manager Handbook — Effective Engineering Group",
    description:
      "Contact Effective Engineering Group through social media to get the CAD Manager Handbook, priced at MMK 20,000.",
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
      new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`),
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
  `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
);
console.log("Wrote sitemap.xml and robots.txt");
