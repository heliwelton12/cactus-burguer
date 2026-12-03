import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/data/menu.js';
import { reconcileCart } from '../src/utils/storage.js';
import { normalizeFavorites, sharedProduct, recommendByBudget } from '../src/utils/customerExperience.js';
import { searchProducts } from '../src/utils/search.js';
import { prepareRepeatOrder } from '../src/utils/cactcho.js';

const pastels = products.filter(p => p.category === 'pasteis');
const find = id => products.find(p => p.id === id);

test('nove pasteis confirmados: nomes, valores, ingredientes e adicionais', () => {
  assert.deepEqual(pastels.map(({id,name,price,description}) => [id,name,price,description]), [
    ['pastel-dueto-classico','Dueto Clássico',10,'Queijo, presunto, milho e ervilha.'],
    ['pastel-classico-feira','Clássico da Feira',15,'Carne, queijo, milho, azeitona e ervilha.'],
    ['pastel-italiano','Italiano',12,'Queijo, presunto, tomate e milho.'],
    ['pastel-frango-bacon','Franbacon',14,'Bacon, frango, queijo, milho e ervilha.'],
    ['pastel-pizza','Pizza',13,'Queijo, presunto, cheddar, milho, azeitona, tomate e orégano.'],
    ['pastel-calabresa','Calaboca',13,'Calabresa, milho, azeitona e requeijão cremoso.'],
    ['pastel-frango-queijo','Frangolino',14,'Frango, queijo, milho, azeitona e requeijão cremoso.'],
    ['pastel-nordestino','Nordestino',18,'Carne seca, queijo coalho e purê de banana-da-terra.'],
    ['pastel-o-bruto','O Bruto',22,'Carne, frango, bacon, calabresa, queijo, presunto, milho, azeitona, tomate, orégano e requeijão cremoso.'],
  ]);
  assert.equal(find('pastel-carne'), undefined);
  for (const p of pastels) assert.deepEqual(p.additions,[{name:'Catupiry',price:3},{name:'Cheddar',price:3},{name:'Queijo',price:4}]);
});

test('carrinho antigo atualiza nome e preco e exclui apenas pastel descontinuado', () => {
  const old = [
    {cartId:'1',productId:'pastel-frango-bacon',name:'Frango e Bacon',unitPrice:13,quantity:2,removedIngredients:[],additions:[{name:'Cheddar',price:3}],note:'sem pressa'},
    {cartId:'2',productId:'pastel-carne',name:'Carne',unitPrice:12,quantity:1,removedIngredients:[],additions:[],note:''},
    {cartId:'3',productId:'pastel-italiano',name:'Italiano',unitPrice:12,quantity:1,removedIngredients:['milho'],additions:[],note:''},
  ];
  const result=reconcileCart(old);
  assert.equal(result.changed,true);
  assert.equal(result.cart.length,2);
  assert.deepEqual(result.cart[0],{...old[0],name:'Franbacon',unitPrice:14});
  assert.deepEqual(result.cart[1],old[2]);
  assert.equal(reconcileCart(result.cart).changed,false);
});

test('favoritos, links antigos e repeticao usam IDs preservados e descartam carne', () => {
  const ids=['pastel-frango-bacon','pastel-calabresa','pastel-frango-queijo'];
  assert.deepEqual(normalizeFavorites([...ids,'pastel-carne']),ids);
  assert.deepEqual(ids.map(id=>sharedProduct('https://cactusburguer.pages.dev/?produto='+id)?.name),['Franbacon','Calaboca','Frangolino']);
  assert.equal(sharedProduct('https://cactusburguer.pages.dev/?produto=pastel-carne'),null);
  const repeated=prepareRepeatOrder({version:1,items:[...ids,'pastel-carne'].map(productId=>({productId,quantity:1,removedIngredients:[],additions:[]}))});
  assert.equal(repeated.omitted,1);
  assert.deepEqual(repeated.cart.map(p=>p.unitPrice),[14,13,14]);
});

test('busca e recomendacoes por orcamento usam os novos pasteis', () => {
  assert.ok(searchProducts('pure banana','pasteis').some(p=>p.id==='pastel-nordestino'));
  assert.ok(searchProducts('bruto','pasteis').some(p=>p.id==='pastel-o-bruto'));
  assert.ok(!searchProducts('oregano','pasteis').some(p=>p.id==='pastel-italiano'));
  assert.ok(!recommendByBudget(21,pastels).some(p=>p.id==='pastel-o-bruto'));
  assert.equal(recommendByBudget(22,pastels)[0].id,'pastel-o-bruto');
});
