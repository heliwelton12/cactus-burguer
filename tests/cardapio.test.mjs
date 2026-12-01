import assert from 'node:assert/strict';
import test from 'node:test';
import { products, categories } from '../src/data/menu.js';
import { reconcileCart } from '../src/utils/storage.js';
const get = (id) => products.find(p => p.id === id);
test('58 produtos, IDs unicos e 8 categorias', () => {
  assert.equal(products.length, 58);
  assert.equal(new Set(products.map(p => p.id)).size, 58);
  assert.equal(categories.length, 8);
  const counts = {hamburgueres:9,'cachorro-quente':5,bebidas:11,pasteis:8,cuscuz:9,tapiocas:8,'tapiocas-doces':2,batatas:6};
  for (const [id,count] of Object.entries(counts)) assert.equal(products.filter(p => p.category === id).length,count);
  for(const p of products) {
    assert.ok(categories.some(c=>c.id===p.category));
    assert.ok(p.price>0 && Number.isFinite(p.price));
    assert.ok(p.additions.every(a=>a.price>0&&Number.isFinite(a.price)));
    assert.ok(p.removable.every(r=>p.description.toLowerCase().includes(r.toLowerCase())));
  }
});
test('precos novos e adicionais por categoria', () => {
  for(const [id,price] of Object.entries({'x-calabresa':14,'x-tudo':24,'x-da-casa':27,'cuscuz-fazenda':13,'cuscuz-estudante':13,'cuscuz-xodo-sertao':18,'cuscuz-xodo-sertao-2':19,'tapioca-tudaco':20,'batata-calabresa-media':14,'batata-bacon-pequena':13,'batata-bacon-media':15,'refri-1l-pepsi-guarana':9,'refri-1l-goob':7,'cafezinho':2,'cafe-com-leite':4})) assert.equal(get(id).price,price);
  for (const p of products) {
    if(p.category==='cuscuz') assert.deepEqual(p.additions,[{name:'Salada',price:2},{name:'Banana-da-terra',price:3}]);
    if(p.category==='tapiocas') assert.deepEqual(p.additions,[{name:'Milho',price:2},{name:'Cheddar',price:3},{name:'Catupiry',price:3}]);
    if(p.category==='batatas') assert.deepEqual(p.additions,[{name:'Cheddar',price:3},{name:'Catupiry',price:3}]);
  }
});
test('carrinho salvo usa valores atuais, preserva observacoes e quantidades', () => {
  const before = [
    {cartId:'1',productId:'x-tudo',name:'X-Tudo',unitPrice:23,quantity:2,removedIngredients:['milho'],additions:[],note:'bem passado'},
    {cartId:'2',productId:'tapioca-caipira',name:'Caipira',unitPrice:13,quantity:1,removedIngredients:[],additions:[{name:'Cheddar',price:2}],note:''},
    {cartId:'3',productId:'batata-bacon-media',name:'Batata Bacon — Média',unitPrice:14,quantity:1,removedIngredients:[],additions:[{name:'Queijo Cheddar',price:3},{name:'Queijo',price:4}],note:''},
    {cartId:'4',productId:'hamburguer',name:'Hambúrguer',unitPrice:8,quantity:1,removedIngredients:['maionese','alface'],additions:[],note:''},
  ];
  const {cart,changed}=reconcileCart(before);
  assert.equal(changed,true);
  assert.equal(cart[0].unitPrice,24);
  assert.equal(cart[0].quantity,2);
  assert.equal(cart[0].note,'bem passado');
  assert.deepEqual(cart[1].additions,[{name:'Cheddar',price:3}]);
  assert.equal(cart[2].unitPrice,15);
  assert.deepEqual(cart[2].additions,[{name:'Cheddar',price:3}]);
  assert.deepEqual(cart[3].removedIngredients,['alface']);
  assert.equal(cart.reduce((s,i)=>s+(i.unitPrice+i.additions.reduce((a,b)=>a+b.price,0))*i.quantity,0),90);
  assert.equal(reconcileCart(cart).changed,false);
  assert.deepEqual(reconcileCart([]),{cart:[],changed:false});
});
