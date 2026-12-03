import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/data/menu.js';
import { addedPhrase, choosePhrase, festiveMessage, firstName, makeLastOrder, prepareRepeatOrder, suggestCompanions, appendCompanions, companionPhrase, mascotPresence } from '../src/utils/cactcho.js';
import { hasVisited, markVisited, loadLastOrder, saveLastOrder, forgetLastOrder, hasMobileGreeting, markMobileGreeting, MOBILE_GREETING_KEY, clearSiteData } from '../src/utils/storage.js';
import { orderSubtotal } from '../src/utils/checkout.js';

const item = (id, extra = {}) => {
  const product = products.find(p => p.id === id);
  return { productId: id, cartId: id, name: product.name, unitPrice: product.price, quantity: 1, removedIngredients: [], additions: [], note: '', ...extra };
};

test('frases por categoria alternam sem repeticao imediata', () => {
  const first = addedPhrase('x-bacon', '', () => 0);
  assert.notEqual(addedPhrase('x-bacon', first, () => 0), first);
  assert.match(addedPhrase('agua-sem-gas', '', () => 0), /refrescar/);
  assert.equal(choosePhrase(['uma','duas'], 'uma', () => 0), 'duas');
  assert.equal(firstName('  Maria  Silva  '), 'Maria');
});
test('hamburguer e cachorro-quente recebem batata e duas bebidas distintas', () => {
  for (const id of ['x-bacon', 'hotdog-simples']) {
    const offered = suggestCompanions([item(id)], () => 0.5);
    assert.equal(offered.length,3);
    assert.deepEqual(offered.map(p=>p.category),['batatas','bebidas','bebidas']);
    assert.equal(new Set(offered.map(p=>p.id)).size,3);
    assert.ok(offered.every(p=>products.includes(p)));
  }
});
test('cuscuz e tapiocas recebem cafe, cafe com leite e bebida leve', () => {
  for (const id of ['cuscuz-xodo-sertao','tapioca-mista','romeu-julieta']) {
    const offered = suggestCompanions([item(id)],()=>0.5);
    assert.equal(offered.length,3);
    assert.deepEqual(new Set(offered.slice(0,2).map(p=>p.id)),new Set(['cafezinho','cafe-com-leite']));
    assert.ok(['suco-natural','agua-com-gas','agua-sem-gas'].includes(offered[2].id));
    assert.match(companionPhrase([item(id)]),/cafezinho/);
  }
});
test('pasteis e batatas recebem bebidas frias, nao outros lanches', () => {
  for (const id of ['pastel-dueto-classico','pastel-nordestino','pastel-o-bruto','batata-bacon-media']) {
    const offered = suggestCompanions([item(id)],()=>0);
    assert.equal(offered.length,3);
    assert.ok(offered.every(p=>p.category==='bebidas'&&!['cafezinho','cafe-com-leite'].includes(p.id)));
  }
});
test('exclui categorias presentes, inclusive pedidos mistos e completos', () => {
  assert.ok(suggestCompanions([item('x-bacon'),item('batata-tradicional-pequena')]).every(p=>p.category==='bebidas'));
  assert.ok(suggestCompanions([item('x-bacon'),item('suco-natural')]).every(p=>p.category==='batatas'));
  assert.deepEqual(suggestCompanions([item('x-bacon'),item('batata-bacon-media'),item('suco-natural')]),[]);
  assert.deepEqual(suggestCompanions([item('cuscuz-raiz'),item('cafezinho')]),[]);
  assert.deepEqual(suggestCompanions([item('agua-sem-gas')]),[]);
  assert.deepEqual(suggestCompanions([]),[]);
  const mixed = suggestCompanions([item('x-bacon'),item('cuscuz-raiz')],()=>0);
  assert.equal(mixed.length,3);assert.equal(mixed[0].category,'batatas');assert.ok(['cafezinho','cafe-com-leite'].includes(mixed[2].id));
});
test('variedade entre pedidos sem alterar o catalogo', () => {
  const before = JSON.stringify(products), cart=[item('x-bacon')];
  assert.notDeepEqual(suggestCompanions(cart,()=>0).map(p=>p.id),suggestCompanions(cart,()=>0.99).map(p=>p.id));
  assert.equal(JSON.stringify(products),before);
});
test('adiciona somente selecionados, uma unidade e preco atual, sem alterar carrinho original', () => {
  const cart=[item('x-bacon',{quantity:2})];
  const offered=suggestCompanions(cart,()=>0), ids=offered.map(p=>p.id);
  const result=appendCompanions(cart,[ids[0],ids[0],ids[2],'x-tudo','inexistente'],ids,id=>`new-${id}`);
  assert.equal(cart.length,1);assert.equal(result.length,3);
  assert.deepEqual(result.slice(1).map(i=>i.productId),[ids[0],ids[2]]);
  assert.ok(result.slice(1).every(i=>i.quantity===1&&i.additions.length===0&&i.removedIngredients.length===0&&i.note===''));
  assert.equal(orderSubtotal(result),28+offered[0].price+offered[2].price);
  assert.equal(result[0],cart[0]);
  assert.equal(appendCompanions(cart,[],ids,id=>id),cart);
  assert.equal(appendCompanions(cart,['x-tudo'],['x-tudo'],id=>id),cart);
  assert.deepEqual(appendCompanions([],ids,ids,id=>id),[]);
  const alreadyAdded=[...cart,item('batata-tradicional-media'),item('suco-natural')];
  assert.equal(appendCompanions(alreadyAdded,ids,ids,id=>id),alreadyAdded);
});
test('datas especiais seguem o dia da Bahia e nao UTC', () => {
  assert.match(festiveMessage(new Date('2026-06-24T12:00:00-03:00')), /São João/);
  assert.match(festiveMessage(new Date('2026-12-25T02:30:00Z')), /Natal/);
  assert.match(festiveMessage(new Date('2026-06-25T02:00:00Z')), /São João/);
  assert.equal(festiveMessage(new Date('2026-11-30T15:00:00Z')), '');
});
test('historico guarda somente primeiro nome e itens estruturados, sem notas ou pagamento', () => {
  const snapshot = makeLastOrder([item('x-bacon', { note: 'Endereco pessoal', secret:'123', quantity: 2, removedIngredients: ['cebola'] })], 'Maria Silva', 123);
  assert.deepEqual(snapshot, {version:1,firstName:'Maria',savedAt:123,items:[{productId:'x-bacon',quantity:2,removedIngredients:['cebola'],additions:[]}]});
});
test('repetir restaura quantidades e personalizacoes com precos de hoje, sem texto livre', () => {
  const snapshot = makeLastOrder([item('hotdog-simples', { quantity: 2, unitPrice: 1, removedIngredients: ['milho'], additions: [{name:'Cheddar',price:0}],note:'antiga' }), item('cuscuz-xodo-sertao',{unitPrice:17})], 'Maria');
  const result = prepareRepeatOrder(snapshot, (id,i) => `novo-${i}`);
  assert.equal(result.cart.length,2);
  assert.equal(result.cart[0].cartId,'novo-0');
  assert.equal(result.cart[0].additions[0].price,2);
  assert.deepEqual(result.cart[0].removedIngredients,['milho']);
  assert.equal(result.cart[0].note,'');
  assert.equal(result.cart[1].unitPrice,18);
  assert.equal(orderSubtotal(result.cart),32);
  assert.equal(result.omitted,0);
  assert.equal(result.adjusted,false);
});
test('repetir descarta produtos removidos e indica mudanca de personalizacao', () => {
  const snapshot = {version:1,items:[{productId:'inexistente',quantity:1}, {productId:'x-bacon',quantity:1,removedIngredients:['ovo inexistente'],additions:[{name:'inexistente'}]}]};
  const result = prepareRepeatOrder(snapshot);
  assert.equal(result.omitted,1);
  assert.equal(result.adjusted,true);
  assert.deepEqual(result.cart[0].removedIngredients,[]);
  assert.deepEqual(result.cart[0].additions,[]);
  assert.deepEqual(prepareRepeatOrder({version:2}).cart,[]);
});
test('historico opt-in, visita local, exclusao e falha de armazenamento', () => {
  const map = new Map();
  globalThis.localStorage = {getItem: key => map.get(key) ?? null, setItem:(key,value)=>map.set(key,value), removeItem:key=>map.delete(key)};
  assert.equal(hasVisited(),false);
  markVisited(); assert.equal(hasVisited(),true);
  assert.equal(loadLastOrder(),null);
  const snapshot = makeLastOrder([item('x-bacon')], 'Maria');
  assert.equal(saveLastOrder(snapshot),true); assert.deepEqual(loadLastOrder(),snapshot);
  assert.equal(forgetLastOrder(),true); assert.equal(loadLastOrder(),null);
  globalThis.localStorage = {getItem:()=>{throw Error('blocked')},setItem:()=>{throw Error('blocked')},removeItem:()=>{throw Error('blocked')}};
  assert.equal(hasVisited(),false); assert.equal(loadLastOrder(),null); assert.equal(saveLastOrder(snapshot),false); assert.equal(forgetLastOrder(),false);
  markVisited(); delete globalThis.localStorage;
});


test('presenca mobile depende da etapa sem alterar desktop ou janela de produto', () => {
  const open = {mobile:true,open:true};
  assert.equal(mascotPresence('greeting',open),'welcome');
  assert.equal(mascotPresence('added',open),'reaction');
  for (const step of ['help','companion','summary','name','address','review','success','sentConfirm']) assert.equal(mascotPresence(step,open),'conversation');
  assert.equal(mascotPresence('done',open),'celebration');
  assert.equal(mascotPresence('greeting',{...open,open:false}),'compact');
  assert.equal(mascotPresence('done',{...open,obscured:true}),'compact');
  assert.equal(mascotPresence('greeting',{...open,mobile:false}),'compact');
});
test('recepcao automatica pode ser limitada a sessao sem dados pessoais', () => {
  const map = new Map();
  globalThis.sessionStorage = {getItem:key=>map.get(key)??null,setItem:(key,value)=>map.set(key,value),removeItem:key=>map.delete(key)};
  assert.equal(hasMobileGreeting(),false); markMobileGreeting(); assert.equal(hasMobileGreeting(),true);
  assert.deepEqual([...map],[[MOBILE_GREETING_KEY,'1']]);
  map.set('other-app','keep');
  globalThis.localStorage = {length:0,removeItem(){}};
  assert.equal(clearSiteData(),true); assert.equal(hasMobileGreeting(),false);
  assert.equal(map.get('other-app'),'keep'); delete globalThis.localStorage;
  globalThis.sessionStorage = {getItem:()=>{throw Error('blocked')},setItem:()=>{throw Error('blocked')}};
  assert.equal(hasMobileGreeting(),false); assert.doesNotThrow(markMobileGreeting);
  delete globalThis.sessionStorage;
});
