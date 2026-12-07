import type { APIRoute } from 'astro';

const site = 'https://hugonegrete.com';
const routes = ['', '/bio', '/repertoire', '/media', '/photos', '/contact'];
const langs = ['', '/es', '/it'];

export const GET: APIRoute = () => {
  const urls = langs.flatMap((langPrefix) =>
    routes.map((route) => {
      const loc = `${site}${langPrefix}${route}` || `${site}/`;
      const enHref = `${site}${route || '/'}`;
      const esHref = `${site}/es${route}`;
      const itHref = `${site}/it${route}`;

      return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="es" href="${esHref}" />
    <xhtml:link rel="alternate" hreflang="it" href="${itHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enHref}" />
  </url>`;
    })
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
