import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DOMAIN = 'https://www.growthryx.com';
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || '8b4e9c2a1d7f4e6b9a0c3d5e7f1a2b4c';

async function verifyLocalDist() {
  const distDir = path.join(ROOT, 'dist');
  const checks = [
    path.join(distDir, 'index.html'),
    path.join(distDir, 'workshop', 'index.html'),
    path.join(distDir, 'products', 'index.html'),
    path.join(distDir, 'solutions', 'index.html'),
    path.join(distDir, 'blog', 'index.html'),
    path.join(distDir, 'sitemap.xml'),
    path.join(distDir, 'llms.txt'),
    path.join(distDir, 'robots.txt'),
    path.join(distDir, '404.html'),
    path.join(distDir, `${INDEXNOW_KEY}.txt`),
  ];

  let ok = true;
  for (const file of checks) {
    const exists = fs.existsSync(file);
    if (!exists) ok = false;
    console.log(`LOCAL ${exists ? 'OK' : 'MISSING'}: ${path.relative(ROOT, file)}`);
  }

  const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  const urlCount = (sitemap.match(/<url>/g) || []).length;
  console.log(`LOCAL sitemap URLs: ${urlCount} | hasHash=${sitemap.includes('#')}`);
  return ok && !sitemap.includes('#');
}

async function verifyLiveSite() {
  const routes = ['/', '/workshop', '/products', '/solutions', '/blog', '/sitemap.xml', '/robots.txt', '/llms.txt', `/${INDEXNOW_KEY}.txt`];
  for (const r of routes) {
    try {
      const res = await fetch(`${DOMAIN}${r}`);
      const txt = await res.text();
      console.log(`LIVE ${r} -> HTTP ${res.status} (${txt.length} bytes)`);
    } catch (err) {
      console.log(`LIVE ${r} -> ERROR ${String(err)}`);
    }
  }
}

async function main() {
  const localOk = await verifyLocalDist();
  await verifyLiveSite();
  if (!localOk) process.exit(1);
}

main();
