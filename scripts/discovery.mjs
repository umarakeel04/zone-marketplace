import { readdir, readFile, writeFile } from "node:fs/promises";

// Use exported canonical links so aliases and filter combinations stay out of the sitemap.
const files = await readdir("out", { recursive: true });
const pages = files.filter(file => /(^|[/\\])index\.html$/.test(file) && !file.startsWith("404/"));
const urls = new Set();
for (const file of pages.sort()) {
  const html = await readFile(`out/${file}`, "utf8");
  const url = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!url) throw new Error(`Missing canonical link in ${file}`);
  urls.add(url);
}
const origin = new URL([...urls][0]).origin;
const locations = [...urls].sort().map(url => `  <url><loc>${url}</loc></url>`);
await writeFile("out/sitemap.xml", [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...locations, "</urlset>", "",
].join("\n"));
await writeFile("out/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
