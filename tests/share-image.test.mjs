import test from 'node:test';
import assert from 'node:assert/strict';
import { buildWhatsAppUrl } from '../src/utils/whatsapp.js';
import { STORE } from '../src/config/store.js';
import { canCopyReceiptImage, copyReceiptImage } from '../src/utils/orderReceipt.js';
const png = new Blob(['test'], {type:'image/png'});
class MockItem { static supports(type) { return type==='image/png'; } constructor(data) {this.data=data;} }
function env(write) {return {isSecureContext:true, ClipboardItem:MockItem,navigator:{clipboard:{write}}};}
test('envio de texto abre contato da loja com mensagem codificada',()=>{const url=new URL(buildWhatsAppUrl('Pedido #CB\nX-Bacon & Pix'));assert.equal(url.origin,'https://wa.me');assert.equal(url.pathname,`/${STORE.whatsapp}`);assert.equal(url.searchParams.get('text'),'Pedido #CB\nX-Bacon & Pix');});
test('abertura para imagem usa o mesmo contato sem preanexar ou enviar nada',()=>{assert.equal(buildWhatsAppUrl(),`https://wa.me/${STORE.whatsapp}`);});
test('clipboard grava exatamente o blob PNG mediante gesto',async()=>{let written;const e=env(async items=>{written=items;});assert.equal(canCopyReceiptImage(e),true);assert.equal(await copyReceiptImage(png,e),true);assert.equal(written.length,1);assert.equal(written[0].data['image/png'],png);});
test('clipboard indisponivel ou permissao negada permite alternativa',async()=>{assert.equal(await copyReceiptImage(png,{}),false);assert.equal(await copyReceiptImage(png,env(async()=>{throw new Error('not allowed');})),false);assert.equal(canCopyReceiptImage({...env(async()=>{}),isSecureContext:false}),false);assert.equal(canCopyReceiptImage({...env(async()=>{}),ClipboardItem:class {static supports(){return false;}}}),false);});
test('clipboard nao aceita arquivo de outro tipo',async()=>{let called=false;assert.equal(await copyReceiptImage(new Blob(['text'],{type:'text/plain'}),env(async()=>{called=true;})),false);assert.equal(called,false);});
