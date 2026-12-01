import { products } from '../data/menu.js';
import { reconcileCart } from './storage.js';

export const firstName = name => typeof name === 'string' ? name.trim().split(/\s+/)[0].slice(0, 50) : '';

export function choosePhrase(phrases, previous = '', random = Math.random) {
  const options = phrases.filter(phrase => phrase !== previous);
  const choices = options.length ? options : phrases;
  return choices[Math.floor(random() * choices.length)] || '';
}

export const greetingPhrases = [
  'Eu sou o Cactchô! Bora montar um pedido arretado?',
  'Oxe, que alegria ter você por aqui! Vamos escolher seu lanche?',
  'Se achegue, meu chegado! Posso te ajudar com seu pedido.',
];

export function addedPhrase(productId, previous = '', random = Math.random) {
  const category = products.find(product => product.id === productId)?.category;
  const phrases = {
    hamburgueres: ['Eita, esse é arretado!', 'Boa escolha, meu chegado!', 'Esse é de dar água na boca!'],
    'cachorro-quente': ['Eita, que delícia!', 'Boa escolha!', 'Aí sim, meu chegado!'],
    bebidas: ['Agora sim, pra refrescar!', 'Boa escolha!', 'Aí sim!'],
    cuscuz: ['Isso é sabor da nossa terra!', 'Eita, que escolha boa!', 'Sabor de tradição!'],
    tapiocas: ['Escolha arretada!', 'Boa escolha!', 'Eita, que delícia!'],
    'tapiocas-doces': ['Um docinho pra alegrar!', 'Eita, que delícia!', 'Boa escolha!'],
    batatas: ['Bora de batatinha!', 'Eita, que delícia!', 'Boa escolha!'],
    pasteis: ['Eita, que pastel arretado!', 'Boa escolha!', 'Aí sim, meu chegado!'],
  };
  return choosePhrase(phrases[category] || ['Boa escolha!', 'Eita, que delícia!'], previous, random);
}

const hotDrinks = new Set(['cafezinho', 'cafe-com-leite']);
const lightDrinks = new Set(['suco-natural', 'agua-com-gas', 'agua-sem-gas']);
const byProductId = new Map(products.map(product => [product.id, product]));

// Regras independentes da interface. Valores e disponibilidade vêm do catálogo.
function companionGroups(cart) {
  const categories = new Set(cart.map(item => byProductId.get(item.productId)?.category));
  const sandwich = ['hamburgueres', 'cachorro-quente'].some(category => categories.has(category));
  const regional = ['cuscuz', 'tapiocas', 'tapiocas-doces'].some(category => categories.has(category));
  const snack = sandwich || categories.has('pasteis') || categories.has('batatas');
  const available = products.filter(product => product.available !== false && !categories.has(product.category));
  const fries = sandwich ? available.filter(p => p.category === 'batatas') : [];
  const drinks = available.filter(p => p.category === 'bebidas');
  const hot = regional ? drinks.filter(p => hotDrinks.has(p.id)) : [];
  const cold = snack ? drinks.filter(p => !hotDrinks.has(p.id) && !lightDrinks.has(p.id)) : [];
  const light = (snack || regional) ? drinks.filter(p => lightDrinks.has(p.id)) : [];
  return { fries, hot, cold, light, regional, snack };
}

function shuffle(items, random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.max(0, Math.floor(random() * (i + 1))));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Até três opções distintas, com variedade e sem repetir categorias já presentes.
export function suggestCompanions(cart, random = Math.random) {
  const { fries, hot, cold, light, regional, snack } = companionGroups(cart);
  const f = shuffle(fries, random), h = shuffle(hot, random);
  const c = shuffle(cold, random), l = shuffle(light, random);
  const selected = [];
  const take = group => { if (group.length && selected.length < 3) selected.push(group.shift()); };
  // Hambúrguer/cachorro-quente: uma batata, uma bebida fria e uma terceira opção.
  // Cuscuz/tapioca: café, café com leite e bebida leve, se ainda não houver bebida.
  take(f);
  if (regional && !snack) { take(h); take(h); take(l); }
  else { take(c); take(regional ? h : l); }
  // Se houver só uma categoria elegível, mostrar alternativas dessa categoria.
  for (const group of [l, c, h, f]) {
    while (group.length && selected.length < 3) take(group);
  }
  return selected;
}

export function companionPhrase(cart) {
  const { regional, snack } = companionGroups(cart);
  if (regional && !snack) return 'Que tal um cafezinho ou uma bebida pra acompanhar esse sabor da nossa terra?';
  if (regional && snack) return 'Eita, que pedido arretado! Separei uns acompanhamentos pra combinar com suas escolhas.';
  return 'Meu chegado, bora combinar seu lanche com um acompanhamento arretado?';
}

// Adiciona uma unidade de cada opção marcada, sempre com preço atual e sem extras.
// Ignora IDs desconhecidos, duplicados, não ofertados ou que deixaram de ser elegíveis.
export function appendCompanions(cart, selectedIds, offeredIds, createId) {
  if (!cart.length || !Array.isArray(selectedIds) || !Array.isArray(offeredIds)) return cart;
  const { fries, hot, cold, light } = companionGroups(cart);
  const eligible = new Map([...fries, ...hot, ...cold, ...light].map(p => [p.id, p]));
  const allowed = new Set(offeredIds.slice(0, 3));
  const additions = [...new Set(selectedIds)].filter(id => allowed.has(id) && eligible.has(id)).slice(0, 3).map(id => {
    const product = eligible.get(id);
    return { cartId: createId(id), productId: id, name: product.name, unitPrice: product.price,
      quantity: 1, removedIngredients: [], additions: [], note: '' };
  });
  return additions.length ? [...cart, ...additions] : cart;
}

// Datas fixas e dias juninos, conforme o calendário local da Bahia.
export function festiveMessage(date = new Date()) {
  const parts = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Bahia', month: '2-digit', day: '2-digit' }).formatToParts(date);
  const key = `${parts.find(p => p.type === 'month').value}-${parts.find(p => p.type === 'day').value}`;
  const dates = {
    '01-01': 'Feliz Ano Novo! Que seja um ano cheio de coisas boas!',
    '06-12': 'Feliz Dia dos Namorados! Que tal compartilhar um lanche?',
    '06-23': 'Viva São João! Bora celebrar os sabores do Nordeste!',
    '06-24': 'Feliz São João! Viva nossa tradição nordestina!',
    '06-29': 'Viva São Pedro! Um abraço arretado do Cactchô!',
    '10-12': 'Feliz Dia das Crianças! Que seu dia seja cheio de alegria!',
    '12-24': 'Boas festas! Um Natal cheio de alegria pra você!',
    '12-25': 'Feliz Natal! Um abraço arretado do Cactchô!',
    '12-31': 'Boas festas! Que venha um novo ano cheio de sabor!',
  };
  return dates[key] || '';
}

// Histórico opcional: não guarda endereço, pagamento, telefone nem texto livre.
export function makeLastOrder(cart, name, now = Date.now()) {
  return {
    version: 1,
    firstName: firstName(name),
    savedAt: now,
    items: cart.map(item => ({
      productId: item.productId, quantity: item.quantity,
      removedIngredients: [...(item.removedIngredients || [])],
      additions: (item.additions || []).map(({ name }) => ({ name })),
    })),
  };
}

export function prepareRepeatOrder(history, createId = (id, i) => `${id}-repeat-${i}`) {
  if (history?.version !== 1 || !Array.isArray(history.items)) return { cart: [], omitted: 0, adjusted: false };
  const raw = history.items.map((item, i) => ({
    cartId: createId(item?.productId, i), productId: item?.productId,
    quantity: item?.quantity, removedIngredients: item?.removedIngredients,
    additions: item?.additions, note: '',
  }));
  const { cart } = reconcileCart(raw);
  const adjusted = cart.some(item => {
    const original = raw.find(entry => entry.cartId === item.cartId);
    return item.removedIngredients.length !== (original.removedIngredients?.length || 0)
      || item.additions.length !== (original.additions?.length || 0);
  });
  return { cart, omitted: raw.length - cart.length, adjusted };
}

// Tamanho e prioridade visual do mascote, independentemente do checkout.
// Em desktop e com uma janela de personalização aberta, não altera o layout.
export function mascotPresence(step, { mobile = false, open = false, obscured = false } = {}) {
  if (!mobile || !open || obscured) return 'compact';
  if (step === 'greeting') return 'welcome';
  if (step === 'added') return 'reaction';
  if (step === 'done') return 'celebration';
  return 'conversation';
}
