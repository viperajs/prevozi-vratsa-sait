import type { APIRoute } from 'astro';
import { ARTICLE, SERVICES, pathOf } from '../data/services.ts';
import { SITE, UPDATED } from '../data/site.ts';

const paths = ['/', ...SERVICES.map((s) => pathOf(s.slug)), '/contact-us/', pathOf(ARTICLE.slug), '/biskvitki/', '/obshti-uslovia/'];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${SITE.url}${path}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
