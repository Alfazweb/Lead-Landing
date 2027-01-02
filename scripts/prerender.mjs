import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_ENTRY = path.join(ROOT, 'dist-ssr', 'entry-server.js');
const PUBLIC_DIR = path.join(ROOT, 'public');
const DOMAIN = 'https://www.growthryx.com';

async function main() {
  const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const { renderRoute, SEO_ROUTES } = await import(pathToFileURL(SSR_ENTRY).href);

  const headRegex = /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/;
  let renderedCount = 0;

  for (const route of SEO_ROUTES) {
    const { html, head } = renderRoute(route.path);
    const pageHtml = template
      .replace(headRegex, head)
      .replace('<div id="root"><!--app-html--></div>', `<div id="root">${html}</div>`);

    const outPath =
      route.path === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.path.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf8');
    renderedCount += 1;
  }

  // Generate clean 404.html with noindex
  const { html: notFoundHtml } = renderRoute('/');
  const notFoundHead = [
    '<title>Page Not Found | Growthryx</title>',
    '<meta name="robots" content="noindex, nofollow" />',
  ].join('\n  ');
  const notFoundPage = template
    .replace(headRegex, notFoundHead)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root">${notFoundHtml}</div>`);
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundPage, 'utf8');

  // Generate clean URL sitemap.xml (zero hash fragments)
  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...SEO_ROUTES.filter((r) => !r.noindex).map(
      (r) =>
        `  <url>\n    <loc>${DOMAIN}${r.path === '/' ? '/' : r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`,
    ),
    '</urlset>',
  ].join('\n');

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  // Clean up dist-ssr intermediate directory
  fs.rmSync(path.join(ROOT, 'dist-ssr'), { recursive: true, force: true });

  console.log(`Pre-rendered ${renderedCount} static HTML routes + 404.html + clean sitemap.xml (${SEO_ROUTES.length} URLs).`);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
