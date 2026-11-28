import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { render, routes } from '../dist-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const domain = 'https://astralpoolsbahrain.com';
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
for (const [path, label] of routes) {
  const url = domain + (path === '/' ? '/' : path);
  const title = path === '/' ? 'Astral Pools and Plumbing W.L.L. | Pool, Plumbing & Maintenance Contractor in Bahrain' : `${label} | Astral Pools and Plumbing W.L.L.`;
  const description = `${label === 'Home' ? 'Swimming pools, plumbing and water solutions' : label} from Astral Pools and Plumbing W.L.L. in Bahrain.`;
  const html = template.replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`)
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
