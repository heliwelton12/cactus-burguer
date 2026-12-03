import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { publicOrigin, seoConfig, robotsText, sitemapText, structuredData, applyMetadata, staticMenu, shareImage } from '../scripts/site-metadata.mjs';
import { STORE } from '../src/config/store.js';
import { products, categories } from '../src/data/menu.js';
const origin = 'https://cactus-example.pages.dev';
const html = readFileSync(new URL('../index.html',import.meta.url),'utf8');
const config = seoConfig({url:origin,production:true});
const publicFile = name => new URL(`../public/${name}`,import.meta.url);
test('Accepts only a definitive HTTPS origin, not a URL with parameters or credentials',()=>{
  assert.equal(publicOrigin(origin+'/'),origin);
  for (const bad of ['','http://cactus.pages.dev','https://u:p@cactus.pages.dev','https://cactus.pages.dev/order','https://cactus.pages.dev/?p=x','https://cactus.pages.dev/#x','https://localhost','https://127.0.0.1:443']) assert.equal(publicOrigin(bad),'');
});
test('Public build enables indexing only for an explicitly configured production origin',()=>{
  assert.equal(config.indexable,true);
  for (const opts of [{url:origin},{production:true},{url:origin,production:true,enableIndexing:false}]) assert.equal(seoConfig(opts).indexable,false);
});
test('Canonical and social image use the definitive origin',()=>{
  const out=applyMetadata(html,config);
  assert.ok(out.includes(`rel="canonical" href="${origin}/"`));
  assert.ok(out.includes(`content="${origin}${shareImage}"`));
  assert.ok(out.includes('index, follow, max-image-preview:large'));
  assert.ok(out.includes('application/ld+json'));
  assert.ok(!out.includes('noindex, nofollow'));
});
test('Test builds stay noindex and do not announce a public sitemap',()=>{
  const staging=seoConfig({url:origin,production:false});
  assert.ok(applyMetadata(html,staging).includes('noindex, nofollow'));
  assert.ok(!robotsText(staging).includes('Sitemap:'));
  assert.equal(sitemapText(staging),'');
});
test('Sitemap and robots use same canonical URL, and do not block crawlers from reading noindex',()=>{
  assert.ok(robotsText(config).includes(`Sitemap: ${origin}/sitemap.xml`));
  assert.ok(sitemapText(config).includes(`<loc>${origin}/</loc>`));
  assert.ok(robotsText(config).includes('Allow: /'));
});
test('Structured data preserves the address and phone without inventing closing hours or locality',()=>{
  const data=structuredData(origin);
  assert.equal(data.name,STORE.name);assert.equal(data.telephone,`+${STORE.whatsapp}`);assert.equal(data.address.addressRegion,'BA');assert.equal(data.openingHours,undefined);assert.equal(data.geo,undefined);
});
test('No-JS fallback contains all 59 products and 8 categories with WhatsApp contact',()=>{
  const content=staticMenu();assert.equal((content.match(/<li>/g)||[]).length,products.length);assert.equal((content.match(/<h2>/g)||[]).length,categories.length);assert.ok(content.includes(`https://wa.me/${STORE.whatsapp}`));
});
test('Cloudflare Pages serves genuine 404, and security headers preserve geolocation and local WASM',()=>{
  assert.ok(existsSync(publicFile('404.html')));assert.ok(!existsSync(publicFile('_redirects')));
  const headers=readFileSync(publicFile('_headers'),'utf8');assert.ok(headers.includes("frame-ancestors 'none'"));assert.ok(headers.includes('geolocation=(self)'));assert.ok(headers.includes("script-src 'self' 'wasm-unsafe-eval'"));assert.ok(headers.includes("connect-src 'self';"));
  const page=readFileSync(publicFile('404.html'),'utf8');assert.ok(page.includes('noindex, nofollow'));assert.ok(page.includes('href="/"'));assert.ok(page.includes('Cactchô'));
});
test('Directions link points to the supplied panorama coordinates without replacing Street View',()=>{
  const url=new URL(STORE.directionsUrl);assert.equal(url.hostname,'www.google.com');assert.equal(url.pathname,'/maps/dir/');assert.equal(url.searchParams.get('destination'),'-12.0068342,-38.625862');assert.ok(STORE.mapsUrl.includes('9SZDPHAXKvmUxSfo7wmNNw'));
});
