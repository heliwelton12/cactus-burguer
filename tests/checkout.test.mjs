import assert from 'node:assert/strict';
import test from 'node:test';
import { STORE } from '../src/config/store.js';
import { getStoreStatus } from '../src/utils/openingHours.js';
import { searchProducts } from '../src/utils/search.js';
import { normalizeCustomer, emptyCustomer, validateOrder, validateChange, orderSubtotal } from '../src/utils/checkout.js';
import { buildWhatsAppMessage } from '../src/utils/whatsapp.js';
import { reconcileCart } from '../src/utils/storage.js';
const cart = [{ productId: 'hotdog-simples', cartId:'1', name:'Simples', unitPrice:5, quantity:2, removedIngredients:['milho'], additions:[{name:'Cheddar',price:2}],note:'Separar embalagens' }, {productId:'cuscuz-xodo-sertao',cartId:'2',name:'Xodó do Sertão',unitPrice:18,quantity:1,removedIngredients:[],additions:[],note:''}];
const pickup = {...emptyCustomer(),name:'Cliente de teste',fulfillment:'pickup',payment:'Pix'};
const delivery = {...pickup,fulfillment:'delivery',street:'Rua de teste',number:'S/N',neighborhood:'Bairro de teste',reference:'Portão verde',payment:'Dinheiro',changeFor:'50',note:'Pedido de teste'};
const clean = text => text.replace(/\u00a0/g,' ');
test('sem fechamento fixo: envia antes, durante e depois de 21h e madrugada', () => {
  assert.equal(STORE.closeHour,undefined);
  for(const date of ['2026-11-30T07:00:00-03:00','2026-11-30T21:00:00-03:00','2026-11-30T23:55:00-03:00','2026-12-01T00:30:00-03:00']) {
    const status=getStoreStatus(new Date(date));
    assert.equal(status.acceptsRequests,true);
    assert.equal(status.label,undefined);
    assert.equal(status.compactLabel,undefined);
    assert.equal(status.open,undefined);
  }
});
test('busca global por acentos, nomes, categorias e ingredientes', () => {
  assert.ok(searchProducts('xodo','hamburgueres').some(p=>p.id==='cuscuz-xodo-sertao'));
  assert.ok(searchProducts('X BURGUER','bebidas').some(p=>p.id==='x-burguer'));
  assert.ok(searchProducts('bacon','bebidas').some(p=>p.category==='batatas'));
  assert.ok(searchProducts('cuscuz','bebidas').every(p=>p.category==='cuscuz'));
  assert.equal(searchProducts('','hamburgueres').length,9);
  assert.equal(searchProducts('produto-inexistente-123','cuscuz').length,0);
});
test('valida nome, recebimento, endereço e pagamento', () => {
  assert.equal(validateOrder(cart,pickup),'');
  assert.equal(validateOrder(cart,delivery),'');
  assert.match(validateOrder([],pickup),/item/);
  assert.match(validateOrder(cart,{...pickup,name:' '}),/nome/);
  assert.match(validateOrder(cart,{...pickup,fulfillment:''}),/delivery/);
  assert.match(validateOrder(cart,{...delivery,street:''}),/rua/);
  assert.match(validateOrder(cart,{...delivery,neighborhood:''}),/bairro/);
  assert.equal(validateOrder(cart,{...delivery,number:'',reference:''}),'');
  assert.match(validateOrder(cart,{...pickup,payment:'outro'}),/pagamento/);
});
test('troco precisa ser válido e não inferior ao subtotal', () => {
  assert.equal(orderSubtotal(cart),32);
  for (const value of ['0','-1','x','10.1.1','Infinity','31.99','32.999']) assert.ok(validateChange(value,32));
  for (const value of ['','32','50.50']) assert.equal(validateChange(value,32),'');
});
test('WhatsApp de entrega informa categoria, endereço, adicionais e total desconhecido', () => {
  const message=clean(buildWhatsAppMessage({cart,customer:delivery}));
  for (const expected of ['2x Simples (Cachorro-quente) — R$ 14,00','Sem: milho','Cheddar (+R$ 2,00)','Rua de teste, S/N — Bairro de teste','Referência: Portão verde','Troco para: R$ 50,00','Subtotal dos produtos: R$ 32,00','Frete: a consultar','Total final: a confirmar','Pedido de teste']) assert.ok(message.includes(expected),expected);
  assert.ok(!message.includes('Retirada:'));
  assert.ok(!message.includes('*TOTAL: R$ 32,00*'));
});
test('WhatsApp de retirada não envia endereço do cliente nem frete', () => {
  const message=clean(buildWhatsAppMessage({cart,customer:{...delivery,fulfillment:'pickup',payment:'Cartão'}}));
  assert.ok(message.includes(STORE.address));
  assert.ok(message.includes('*TOTAL: R$ 32,00*'));
  assert.ok(!message.includes('Rua de teste'));
  assert.ok(!message.includes('Frete:'));
  assert.ok(!message.includes('Troco para:'));
});
test('carrinho antigo atualiza Xodó; rascunho antigo pede tipo de recebimento', () => {
  const result=reconcileCart([{...cart[1],unitPrice:17}]);
  assert.equal(result.changed,true);
  assert.equal(result.cart[0].unitPrice,18);
  const legacy=normalizeCustomer({name:'Teste',payment:'Pix'});
  assert.equal(legacy.fulfillment,'');
  assert.match(validateOrder(cart,legacy),/delivery/);
  assert.equal(normalizeCustomer({...delivery,fulfillment:'pickup'}).street,'');
});
test('Maps usa HTTPS e abre o panorama indicado para a fachada',()=>{
  const url=new URL(STORE.mapsUrl);
  assert.equal(url.origin,'https://www.google.com');
  assert.ok(url.pathname.startsWith('/maps/@-12.0068342,-38.625862,'));
  assert.ok(url.pathname.includes('!1s9SZDPHAXKvmUxSfo7wmNNw!'));
  assert.match(STORE.address,/Travessa Padre Jacobino, 188/);
  assert.match(STORE.address,/Colégio Eliel/);
});
