import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { render, routes } from '../dist-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const domain = 'https://www.astralpoolsbahrain.com';
const descriptions = { '/': 'Swimming pool construction, plumbing, HDPE and maintenance services in Bahrain from Astral Pools and Plumbing W.L.L.', '/about': 'Learn about Astral Pools and Plumbing W.L.L., our values, company structure and work across Bahrain.', '/services': 'Explore swimming pool construction, plumbing, HDPE, water features, wellness and maintenance services in Bahrain.', '/projects': 'Explore Astral Pools and Plumbing projects in Bahrain, including pool works and rainwater harvesting infrastructure.', '/products': 'Explore swimming pool equipment, finishes and accessories supplied by Astral Pools and Plumbing in Bahrain.', '/contact': 'Contact Astral Pools and Plumbing W.L.L. in Bahrain by phone or email to discuss your project.' };
const isPreview = process.env.VERCEL_ENV === 'preview';
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
for (const [path, label] of routes) {
  const url = domain + (path === '/' ? '/' : path);
  const title = path === '/' ? 'Astral Pools and Plumbing W.L.L. | Pool, Plumbing & Maintenance Contractor in Bahrain' : `${label} | Astral Pools and Plumbing W.L.L.`;
  const description = descriptions[path];
  const html = template.replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`)
    .replace('<meta name="robots" content="index, follow" />', `<meta name="robots" content="${isPreview ? 'noindex, nofollow' : 'index, follow'}" />`)
    .replace(/<title>.*?<\/title>/s, `<title>${escape(title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*("\s*\/?>)/, `$1${url}$2`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/, `$1${escape(description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*("\s*\/?>)/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*("\s*\/?>)/, `$1${escape(title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/?>)/, `$1${escape(description)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*("\s*\/?>)/, `$1${escape(title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/?>)/, `$1${escape(description)}$2`);
  const dir = `dist${path === '/' ? '' : path}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, html);
}
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(([path]) => `  <url><loc>${domain}${path === '/' ? '/' : path}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Prerendered ${routes.length} routes.`);
