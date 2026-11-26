const fs = require('fs');
const path = require('path');

const SITE_URL = (process.env.SITE_URL || 'https://instalyze.ghaniyyirrahmans.me')
  .replace(/\/+$/, '');
const LASTMOD = process.env.SITEMAP_LASTMOD || new Date().toISOString().slice(0, 10);
const PUBLIC_DIR = path.join(process.cwd(), 'public');

const routes = [
  {
    path: '/',
    changefreq: 'monthly',
    priority: '1.0',
  },
  {
    path: '/cara-download-data-instagram/',
    changefreq: 'monthly',
    priority: '0.8',
    alternates: [
      { hreflang: 'id', path: '/cara-download-data-instagram/' },
      { hreflang: 'en', path: '/how-to-download-instagram-data/' },
      { hreflang: 'x-default', path: '/cara-download-data-instagram/' },
    ],
  },
  {
    path: '/how-to-download-instagram-data/',
    changefreq: 'monthly',
    priority: '0.8',
    alternates: [
      { hreflang: 'id', path: '/cara-download-data-instagram/' },
      { hreflang: 'en', path: '/how-to-download-instagram-data/' },
      { hreflang: 'x-default', path: '/cara-download-data-instagram/' },
    ],
  },
];

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function absoluteUrl(routePath) {
  return `${SITE_URL}${routePath.startsWith('/') ? routePath : `/${routePath}`}`;
}

function buildSitemap() {
  const urls = routes
    .map((route) => {
      const alternates = (route.alternates ?? [])
        .map(
          (alternate) => `    <xhtml:link rel="alternate" hreflang="${escapeXml(alternate.hreflang)}" href="${escapeXml(absoluteUrl(alternate.path))}" />`,
        )
        .join('\n');

      return `  <url>
    <loc>${escapeXml(absoluteUrl(route.path))}</loc>
    <lastmod>${escapeXml(LASTMOD)}</lastmod>
    <changefreq>${escapeXml(route.changefreq)}</changefreq>
    <priority>${escapeXml(route.priority)}</priority>
${alternates ? `${alternates}\n` : ''}  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

function buildRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${absoluteUrl('/sitemap.xml')}
`;
}

fs.mkdirSync(PUBLIC_DIR, { recursive: true });
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), buildSitemap(), 'utf8');
fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), buildRobots(), 'utf8');

console.log(`[INFO] Generated sitemap and robots for ${SITE_URL}`);
