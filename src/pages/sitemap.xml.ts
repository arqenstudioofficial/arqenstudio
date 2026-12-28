import type { APIRoute } from 'astro';
import { SITE } from '../lib/site';

interface SitemapEntry {
  path: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

const PAGES: SitemapEntry[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/layanan', changefreq: 'monthly', priority: '0.9' },
  { path: '/paket', changefreq: 'weekly', priority: '0.9' },
  { path: '/alur-kerja', changefreq: 'monthly', priority: '0.8' },
  { path: '/faq', changefreq: 'monthly', priority: '0.8' },
  { path: '/kontak', changefreq: 'monthly', priority: '0.9' },
  { path: '/info', changefreq: 'monthly', priority: '0.6' },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const baseUrl = SITE.url.replace(/\/+$/, '');

  const urls = PAGES.map(({ path, changefreq, priority }) => {
    const loc = path === '/' ? `${baseUrl}/` : `${baseUrl}${path}/`;
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
