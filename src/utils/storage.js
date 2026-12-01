import { products } from '../data/menu.js';
import { normalizeFavorites, validOrderCode } from './customerExperience.js';

const CART_KEY = 'cactus-burguer-cart-v1';
const CUSTOMER_KEY = 'cactus-burguer-customer-v1';
const CACTCHO_SESSION_KEY = 'cactus-burguer-cactcho-session-v1';

function writeJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}
function remove(key) {
  try { localStorage.removeItem(key); return true; } catch { return false; }
}
function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

// Revalida o carrinho persistido com o cardápio atual antes de cobrar ou enviar.
export function reconcileCart(savedCart) {
  if (!Array.isArray(savedCart)) return { cart: [], changed: true };
  const byId = new Map(products.map((product) => [product.id, product]));
  const cart = savedCart.flatMap((item) => {
    const product = byId.get(item?.productId);
    if (!product || !Number.isInteger(item.quantity) || item.quantity < 1) return [];

    const previousAdditions = Array.isArray(item.additions) ? item.additions : [];
    const aliases = { 'Queijo Cheddar': 'Cheddar', 'Queijo Catupiry': 'Catupiry' };
    const selected = new Set(previousAdditions.map((addition) => {
      const name = addition?.name;
      return product.category === 'batatas' ? (aliases[name] || name) : name;
    }));
    const additions = product.additions.filter((addition) => selected.has(addition.name));
    const removedIngredients = (Array.isArray(item.removedIngredients) ? item.removedIngredients : [])
      .filter((ingredient) => product.removable.includes(ingredient));

    return [{
      ...item,
      name: product.name,
      unitPrice: product.price,
      additions,
      removedIngredients,
    }];
  });
  return { cart, changed: JSON.stringify(cart) !== JSON.stringify(savedCart) };
}

export function loadCartWithStatus() {
  return reconcileCart(readJson(CART_KEY, []));
}

export function loadCart() {
  return loadCartWithStatus().cart;
}

export function saveCart(cart) {
  return cart.length ? writeJson(CART_KEY, cart) : remove(CART_KEY);
}

export function loadCustomer() {
  return readJson(CUSTOMER_KEY, {});
}

export function saveCustomer(customer) {
  return Object.entries(customer).some(([key,value]) => key !== 'payment' && Boolean(value)) ? writeJson(CUSTOMER_KEY, customer) : remove(CUSTOMER_KEY);
}

export function loadCactchoSession() {
  return readJson(CACTCHO_SESSION_KEY, null);
}

export function saveCactchoSession(session) {
  return writeJson(CACTCHO_SESSION_KEY, session);
}

export function clearCactchoSession() {
  return remove(CACTCHO_SESSION_KEY);
}

const VISIT_KEY = 'cactus-burguer-cactcho-visited-v1';
const HISTORY_KEY = 'cactus-burguer-cactcho-last-order-v1';

export function hasVisited() { return readJson(VISIT_KEY, false) === true; }
export function markVisited() {
  try { localStorage.setItem(VISIT_KEY, 'true'); } catch { /* Sem persistência, o cardápio ainda funciona. */ }
}
export function loadLastOrder() { return readJson(HISTORY_KEY, null); }
export function saveLastOrder(order) {
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(order)); return true; } catch { return false; }
}
export function forgetLastOrder() {
  try { localStorage.removeItem(HISTORY_KEY); return true; } catch { return false; }
}

const FAVORITES_KEY = 'cactus-burguer-favorites-v1';
const ORDER_CODE_KEY = 'cactus-burguer-order-code-v1';
export function loadFavorites() { return normalizeFavorites(readJson(FAVORITES_KEY, [])); }
export function saveFavorites(ids) { return ids.length ? writeJson(FAVORITES_KEY, normalizeFavorites(ids)) : remove(FAVORITES_KEY); }
export function loadOrderCode() { const code = readJson(ORDER_CODE_KEY, ''); return validOrderCode(code) ? code : ''; }
export function saveOrderCode(code) { return validOrderCode(code) ? writeJson(ORDER_CODE_KEY, code) : remove(ORDER_CODE_KEY); }
// Apaga somente dados deste site, preservando chaves de outros aplicativos.
// A recepção automática acontece uma vez por aba/sessão, não a cada reload.
// Sem sessionStorage, os controles continuam funcionando normalmente.
export const MOBILE_GREETING_KEY = 'cactus-burguer-cactcho-mobile-greeting-v1';
export function hasMobileGreeting() {
  try { return sessionStorage.getItem(MOBILE_GREETING_KEY) === '1'; } catch { return false; }
}
export function markMobileGreeting() {
  try { sessionStorage.setItem(MOBILE_GREETING_KEY, '1'); } catch { /* navegador pode bloquear armazenamento */ }
}

export function clearSiteData() {
  try {
    const known = [CART_KEY,CUSTOMER_KEY,CACTCHO_SESSION_KEY,VISIT_KEY,HISTORY_KEY,FAVORITES_KEY,ORDER_CODE_KEY,'cactus-burguer-cactcho-voice-v1','cactus-burguer-voice-v1'];
    const keys = [...known];
    for (let i=0;i<localStorage.length;i++) { const key=localStorage.key(i); if (key?.startsWith('cactus-burguer-')) keys.push(key); }
    for (const key of new Set(keys)) localStorage.removeItem(key);
    try { sessionStorage.removeItem(MOBILE_GREETING_KEY); } catch { /* marcador de sessão opcional */ }
    return true;
  } catch { return false; }
}
