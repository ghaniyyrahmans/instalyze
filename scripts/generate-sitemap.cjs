const fs = require('fs');
const path = require('path');

const SITE_URL = (process.env.SITE_URL || 'https://instalyze.ghaniyyirrahmans.me')
  .replace(/\/+$/, '');
const LASTMOD = process.env.SITEMAP_LASTMOD || new Date().toISOString().slice(0, 10);
const PUBLIC_DIR = path.join(process.cwd(), 'public');

const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  title: 'instalyze - Cek Unfollowers dan Mutual Instagram',
};

const routes = [
  {
    path: '/',
    changefreq: 'monthly',
    priority: '1.0',
    image: OG_IMAGE,
    alternates: [
      { hreflang: 'id', path: '/' },
      { hreflang: 'en', path: '/?lang=en' },
      { hreflang: 'x-default', path: '/' },
    ],
  },
  {
    path: '/cara-download-data-instagram/',
    changefreq: 'monthly',
    priority: '0.8',
    image: OG_IMAGE,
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
    image: OG_IMAGE,
    alternates: [
      { hreflang: 'id', path: '/cara-download-data-instagram/' },
      { hreflang: 'en', path: '/how-to-download-instagram-data/' },
      { hreflang: 'x-default', path: '/cara-download-data-instagram/' },
    ],
  },
  {
    path: '/cek-unfollowers-instagram-tanpa-login/',
    changefreq: 'monthly',
    priority: '0.7',
    image: OG_IMAGE,
    alternates: [
      { hreflang: 'id', path: '/cek-unfollowers-instagram-tanpa-login/' },
      { hreflang: 'en', path: '/instagram-unfollower-checker-free-json-github/' },
      { hreflang: 'x-default', path: '/cek-unfollowers-instagram-tanpa-login/' },
    ],
  },
  {
    path: '/cara-melihat-siapa-yang-unfollow-akun-ig-kita/',
    changefreq: 'monthly',
    priority: '0.7',
    image: OG_IMAGE,
    alternates: [
      { hreflang: 'id', path: '/cara-melihat-siapa-yang-unfollow-akun-ig-kita/' },
      { hreflang: 'en', path: '/instagram-unfollower-checker-free-json-github/' },
      { hreflang: 'x-default', path: '/cara-melihat-siapa-yang-unfollow-akun-ig-kita/' },
    ],
  },
  {
    path: '/instagram-unfollower-checker-free-json-github/',
    changefreq: 'monthly',
    priority: '0.7',
    image: OG_IMAGE,
    alternates: [
      { hreflang: 'en', path: '/instagram-unfollower-checker-free-json-github/' },
      { hreflang: 'id', path: '/cek-unfollowers-instagram-tanpa-login/' },
      { hreflang: 'x-default', path: '/instagram-unfollower-checker-free-json-github/' },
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

function buildImageTag(image) {
  return `    <image:image>
      <image:loc>${escapeXml(image.url)}</image:loc>
      <image:title>${escapeXml(image.title)}</image:title>
    </image:image>`;
}

function buildSitemap() {
  const urls = routes
    .map((route) => {
      const alternates = (route.alternates ?? [])
        .map(
          (alternate) => `    <xhtml:link rel="alternate" hreflang="${escapeXml(alternate.hreflang)}" href="${escapeXml(absoluteUrl(alternate.path))}" />`,
        )
        .join('\n');

      const imageTag = route.image ? buildImageTag(route.image) : '';

      return `  <url>
    <loc>${escapeXml(absoluteUrl(route.path))}</loc>
    <lastmod>${escapeXml(LASTMOD)}</lastmod>
    <changefreq>${escapeXml(route.changefreq)}</changefreq>
    <priority>${escapeXml(route.priority)}</priority>
${imageTag ? `${imageTag}\n` : ''}${alternates ? `${alternates}\n` : ''}  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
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
