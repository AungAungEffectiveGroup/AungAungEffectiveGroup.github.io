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
      "Effective Engineering Group provides engineering services and practical eBooks written by Aung Myat Kyaw, including AutoCAD Power User Guide, Revit and 100 BIM Problems volumes.",
  },
  {
    route: "/services",
    title: "Engineering Services — Effective Engineering Group",
    description:
      "Explore Structural Engineering, Civil & Infrastructure, MEP Engineering, Project Consultancy, and Oil & Gas engineering support.",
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
    route: "/free-tutorials",
    title: "Free Tutorials — Effective Engineering Group",
    description: "Explore free CAD, BIM and engineering technology tutorials from Effective Engineering Group.",
  },
  {
    route: "/free-resources",
    title: "Free Resources — Effective Engineering Group",
    description:
      "Explore free engineering, CAD and BIM resources including Custom Hatch Patterns, Static Block Library, Dynamic Block Library and free eBooks.",
  },
  {
    route: "/recommended-web-resources",
    title: "Recommended Web Resources — Effective Engineering Group",
    description:
      "Browse recommended web resources for YouTube engineering tutorials, training playlists, premium courses and subscription learning platforms.",
  },
  {
    route: "/free-tutorials/microsoft-office-control-project",
    title: "Microsoft Office to Control Project Tutorial — Effective Engineering Group",
    description: "A practical path for connecting Microsoft Office tools with project briefs, registers, decisions, reporting and everyday project control.",
  },
  {
    route: "/free-tutorials/autocad-express-tools",
    title: "AutoCAD Express Tools Tutorial — Effective Engineering Group",
    description: "A practical learning path for discovering the ready-made tools that make everyday AutoCAD work faster and more consistent.",
  },
  {
    route: "/free-tutorials/cad-manager",
    title: "CAD Manager Foundations — Effective Engineering Group",
    description: "Learn the systems, standards and team habits that help a design office keep CAD work clear and consistent.",
  },
  {
    route: "/free-tutorials/autocad-power-user",
    title: "AutoCAD Power User Tutorial — Effective Engineering Group",
    description: "Connect AutoCAD objects, properties, standards, output and quality control into a stronger CAD workflow.",
  },
  {
    route: "/free-tutorials/revit-mep",
    title: "Revit Tutorial — Effective Engineering Group",
    description: "A planned learning path for building a clear Revit foundation: model structure, information, coordination and disciplined project delivery.",
  },
  {
    route: "/free-tutorials/bim-fundamentals",
    title: "BIM Fundamentals Tutorial — Effective Engineering Group",
    description: "Build a clear foundation for BIM thinking, coordination, responsibility and project information quality.",
  },
  {
    route: "/free-tutorials/navisworks",
    title: "Navisworks Coordination Tutorial — Effective Engineering Group",
    description: "A future learning path for turning federated model review into useful coordination decisions.",
  },
  {
    route: "/free-tutorials/tekla-structures",
    title: "Tekla Structures Tutorial — Effective Engineering Group",
    description: "A future learning path for model-based steel detailing and structural information workflows.",
  },
  {
    route: "/free-tutorials/multi-ai-workflow",
    title: "Multi-AI Workflow Tutorial — Effective Engineering Group",
    description: "A practical learning path for combining multiple AI tools into a clear workflow for research, drafting, review and delivery.",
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
