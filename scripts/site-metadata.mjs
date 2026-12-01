import { STORE } from '../src/config/store.js';
import { categories, products } from '../src/data/menu.js';

export const title = 'Cactus Burguer | Cardápio Digital, Delivery e Retirada';
export const description = 'Cardápio digital da Cactus Burguer, no Paraguai. Hambúrgueres, cuscuz, tapiocas, pastéis e muito mais. Pedidos pelo WhatsApp, delivery ou retirada.';
export const shareImage = '/images/cactus-share-v100.jpg';
export const escapeHtml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
export function publicOrigin(raw = '') {
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash || url.port || !url.hostname.includes('.') || ['localhost','127.0.0.1'].includes(url.hostname)) return '';
    return url.origin;
  } catch { return ''; }
}
export function seoConfig({ url = '', production = false, enableIndexing = true } = {}) {
  const origin = publicOrigin(url);
  return { origin, indexable: Boolean(origin && production && enableIndexing) };
}
export function robotsText({ origin, indexable }) {
  // Allow crawlers to read the noindex meta on non-public builds.
  return 'User-agent: *\nAllow: /\n' + (indexable ? `\nSitemap: ${origin}/sitemap.xml\n` : '');
}
export function sitemapText({ origin, indexable }) {
  return indexable ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escapeHtml(origin)}/</loc></url>\n</urlset>\n` : '';
}
export function structuredData(origin) {
  return { '@context':'https://schema.org', '@type':'Restaurant', name:STORE.name, url:`${origin}/`, image:`${origin}${shareImage}`, description, telephone:`+${STORE.whatsapp}`, servesCuisine:['Brasileira','Lanches'], address:{'@type':'PostalAddress',streetAddress:'Travessa Padre Jacobino, 188 — Paraguai',addressRegion:'BA',addressCountry:'BR'}, hasMenu:`${origin}/#cardapio`, hasMap:STORE.mapsUrl };
}
export function staticMenu() {
  const currency = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
  return `<noscript><style>#root{display:none}</style><section class="static-menu"><h1>Cactus Burguer — Cardápio digital</h1><p>Ative o JavaScript para personalizar os produtos e montar seu pedido. Você também pode falar diretamente com a loja.</p><p>${escapeHtml(STORE.address)}. Todos os dias a partir das ${STORE.openHour}h. Atendimento sujeito à confirmação.</p><p>Delivery (frete a consultar) e retirada. Pix, cartão ou dinheiro.</p><p><a href="https://wa.me/${STORE.whatsapp}">Conversar pelo WhatsApp</a></p>${categories.map(c=>`<h2>${escapeHtml(c.label)}</h2><ul>${products.filter(p=>p.category===c.id).map(p=>`<li><strong>${escapeHtml(p.name)} — ${escapeHtml(currency.format(p.price))}</strong>: ${escapeHtml(p.description)}</li>`).join('')}</ul>`).join('')}</section></noscript>`;
}
export function applyMetadata(html, config) {
  const { origin, indexable } = config;
  let result = html.replace('content="noindex, nofollow"', `content="${indexable ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'}"`);
  if (origin) {
    result = result.replaceAll(`content="${shareImage}"`, `content="${escapeHtml(origin+shareImage)}"`);
    const data = JSON.stringify(structuredData(origin)).replaceAll('<','\\u003c');
    result = result.replace('</head>', `  <link rel="canonical" href="${escapeHtml(origin)}/" />\n    <meta property="og:url" content="${escapeHtml(origin)}/" />\n    ${indexable ? `<script type="application/ld+json">${data}</script>` : ''}\n  </head>`);
  }
  return result.replace('<!-- MENU_FALLBACK -->', staticMenu());
}
