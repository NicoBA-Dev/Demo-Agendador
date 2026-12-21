// Vercel: pone título, descripción e imagen según ?demo= antes de enviar la página,
// para que la vista previa del enlace (WhatsApp, redes) muestre el negocio correcto.
import { niches, defaultNiche } from './src/data/niches.js';

export const config = { matcher: ['/', '/agendar'] };

const escape = (text = '') =>
  String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default async function middleware(request) {
  const url = new URL(request.url);
  const demo = url.searchParams.get('demo');
  const data = Object.hasOwn(niches, demo) ? niches[demo] : niches[defaultNiche];
  const { seo, hero } = data;

  const page = await fetch(new URL('/index.html', url), { headers: request.headers.get('cookie') ? { cookie: request.headers.get('cookie') } : {} });
  if (!page.ok) return;

  const title = escape(seo.title);
  const description = escape(seo.description);
  const image = escape(seo.og_image || hero.professional_photo);
  const tags = [
    `<meta name="description" content="${description}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:url" content="${escape(url.href)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ');

  const html = (await page.text())
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>\n    ${tags}`);

  return new Response(html, {
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate' },
  });
}
