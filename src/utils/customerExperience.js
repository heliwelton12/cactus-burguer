import { products } from '../data/menu.js';

const productIds = new Set(products.map(p => p.id));
export const normalizeFavorites = value => Array.isArray(value) ? [...new Set(value.filter(id => productIds.has(id)))] : [];
export function recommendByBudget(budget, catalog = products) {
  if (!Number.isFinite(budget) || budget <= 0) return [];
  return catalog.filter(p => p.price <= budget && p.category !== 'bebidas').sort((a,b) => b.price-a.price || a.name.localeCompare(b.name, 'pt-BR')).slice(0, 6);
}
export function surpriseProduct(previousId, random = Math.random, catalog = products) {
  const food = catalog.filter(p => p.category !== 'bebidas');
  const alternatives = food.filter(p => p.id !== previousId);
  const choices = alternatives.length ? alternatives : food;
  return choices[Math.floor(random() * choices.length)] || null;
}
export function createOrderCode(now = Date.now(), random = globalThis.crypto) {
  const bytes = new Uint8Array(5);
  if (random?.getRandomValues) random.getRandomValues(bytes);
  else for (let i=0;i<bytes.length;i++) bytes[i] = Math.floor(Math.random()*256);
  const date = new Intl.DateTimeFormat('en-CA', {timeZone:'America/Bahia',year:'2-digit',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const part = type => date.find(p => p.type===type).value;
  return `CB-${part('year')}${part('month')}${part('day')}-${Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase()}`;
}
export const validOrderCode = code => typeof code === 'string' && /^CB-\d{6}-[0-9A-F]{10}$/.test(code);
export function productShareUrl(id, base) {
  if (!productIds.has(id)) return '';
  const url = new URL(base);
  url.search = ''; url.hash = 'cardapio'; url.searchParams.set('produto', id);
  return url.href;
}
export function sharedProduct(base) {
  try { return products.find(p => p.id === new URL(base).searchParams.get('produto')) || null; } catch { return null; }
}
export function normalizeLocationLink(value) {
  if (typeof value !== 'string' || value.length > 1000 || /\s/.test(value.trim())) return '';
  try {
    const u = new URL(value.trim());
    if (u.protocol !== 'https:' || u.username || u.password || u.port) return '';
    if (u.hostname === 'maps.app.goo.gl' && u.pathname.length > 1) return u.href;
    if (u.hostname === 'maps.google.com' || u.hostname === 'maps.google.com.br') return u.href;
    if (['google.com','www.google.com','google.com.br','www.google.com.br'].includes(u.hostname) && /^\/maps(?:\/|$)/.test(u.pathname)) return u.href;
  } catch { /* invalid */ }
  return '';
}
export function coordinatesLink(latitude, longitude) {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || Math.abs(latitude)>90 || Math.abs(longitude)>180) return '';
  return `https://www.google.com/maps/search/?api=1&query=${latitude.toFixed(5)}%2C${longitude.toFixed(5)}`;
}
export async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* fallback for browsers without clipboard permission */ }
  const area = document.createElement('textarea');
  area.value = text; area.readOnly = true; area.style.position = 'fixed'; area.style.opacity = '0'; area.style.left = '0'; area.style.top = '0';
  const active = document.activeElement;
  document.body.appendChild(area); area.focus(); area.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch { /* manual copy in UI */ }
  area.remove(); active?.focus?.({preventScroll:true}); return copied;
}
