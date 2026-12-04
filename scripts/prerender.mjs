// Runs after `vite build`: renders the React app to static HTML inside
// dist/index.html so crawlers that don't run JavaScript (Bing, DuckDuckGo,
// LinkedIn/Slack/X link previews…) see the full page. Also writes sitemap.xml.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const SITE = "https://david-momoh.vercel.app";
const root = fileURLToPath(new URL("..", import.meta.url));
const indexPath = `${root}dist/index.html`;

const { render } = await import(`${root}dist-ssr/entry-server.js`);
const appHtml = render();

const template = await readFile(indexPath, "utf8");
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);
await writeFile(indexPath, template.replace(marker, `<div id="root">${appHtml}</div>`));

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  `${root}dist/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE}/David_Momoh_CV.pdf</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
`,
);

await rm(`${root}dist-ssr`, { recursive: true, force: true });
console.log(`prerender: wrote ${(appHtml.length / 1024).toFixed(1)} KB of HTML + sitemap.xml`);
