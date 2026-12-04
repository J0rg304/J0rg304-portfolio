import type { APIRoute } from 'astro';
import { withBase } from '../data/portfolio';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://j0rg304.github.io';
  const sitemapUrl = `${origin}${withBase('/sitemap.xml')}`;

  const body = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
