import { products, categories } from '../data/menu.js';

export function normalizeSearch(text = '') {
  return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

const searchIndex = products.map(product => ({ product, content: normalizeSearch(`${product.name} ${product.description || ''} ${categories.find(entry => entry.id === product.category)?.label || ''}`) }));

// A busca inclui todas as categorias, ignorando acentos, caixa e pontuação.
export function searchProducts(query, activeCategory) {
  const words = normalizeSearch(query).split(' ').filter(Boolean);
  if (!words.length) return products.filter(product => product.category === activeCategory);
  return searchIndex.filter(({content}) => words.every(word => content.includes(word))).map(({product}) => product);
}
