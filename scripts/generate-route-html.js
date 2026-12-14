// Writes a copy of dist/index.html for each page, with that page's own
// title, description and canonical address in the raw HTML. Search engines
// and link previews (WhatsApp, Facebook, LinkedIn) then see the right
// details before any JavaScript runs. Vercel serves dist/<page>/index.html
// for /<page> before falling back to the single-page app.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SITE_URL } from './site-url.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const distIndex = path.join(root, 'dist', 'index.html');
const BRAND = 'Vance Graphix & Print';

const escapeHtml = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const decodeJsx = (v) => v.replace(/&amp;/g, '&');

// Read the literal title/description/canonical from each page's <SEO ... /> tag.
const readPageMeta = () => {
  const pagesDir = path.join(root, 'pages');
  const routes = [];
  for (const file of fs.readdirSync(pagesDir)) {
    if (!file.endsWith('.tsx')) continue;
    const src = fs.readFileSync(path.join(pagesDir, file), 'utf-8');
    const match = /<SEO\b([\s\S]*?)\/>/.exec(src);
    if (!match) continue;
    const attr = (name) => {
      const m = new RegExp(`\\b${name}="([^"]*)"`).exec(match[1]);
      return m ? decodeJsx(m[1]) : null;
    };
    const title = attr('title');
    const description = attr('description');
    const canonical = attr('canonical');
    if (!title || !description || !canonical || canonical === '/') continue;
    routes.push({ route: canonical, title, description });
  }
  return routes;
};

const setTag = (html, regex, replacement) => (regex.test(html) ? html.replace(regex, replacement) : html);

const build = () => {
  if (!fs.existsSync(distIndex)) {
    console.warn('dist/index.html not found; skipping per-page HTML.');
    return;
  }
  const base = fs.readFileSync(distIndex, 'utf-8');
  const routes = readPageMeta();
  for (const { route, title, description } of routes) {
    const fullTitle = escapeHtml(title.includes(BRAND) ? title : `${title} | ${BRAND} (VGP)`);
    const desc = escapeHtml(description);
    const url = `${SITE_URL}${route}`;
    let html = base;
    html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${fullTitle}</title>`);
    html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${desc}" />`);
    html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
    html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`);
    html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${fullTitle}" />`);
    html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${desc}" />`);
    html = setTag(html, /<meta property="twitter:url" content="[^"]*"\s*\/?>/, `<meta property="twitter:url" content="${url}" />`);
    html = setTag(html, /<meta property="twitter:title" content="[^"]*"\s*\/?>/, `<meta property="twitter:title" content="${fullTitle}" />`);
    html = setTag(html, /<meta property="twitter:description" content="[^"]*"\s*\/?>/, `<meta property="twitter:description" content="${desc}" />`);
    const outDir = path.join(root, 'dist', route.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html);
  }
  console.log(`Wrote per-page HTML for ${routes.length} pages.`);
};

build();
