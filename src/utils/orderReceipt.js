import { STORE } from '../config/store.js';
import { categories, products } from '../data/menu.js';
import { validOrderCode } from './customerExperience.js';
import { formatCurrency } from './currency.js';
import { deliveryAddress, itemUnitTotal, normalizeCustomer, orderSubtotal } from './checkout.js';

export const oneLine = value => String(value || '').replace(/\s+/g, ' ').trim();

// Um unico modelo de dados para a comanda e o WhatsApp. Nenhum dado e enviado ao gerar a imagem.
export function buildOrderReceipt({ cart, customer: data, orderCode }) {
  const customer = normalizeCustomer(data);
  const delivery = customer.fulfillment === 'delivery';
  const items = cart.map(item => {
    const product = products.find(entry => entry.id === item.productId);
    const category = categories.find(entry => entry.id === product?.category)?.label;
    const details = [];
    if (item.removedIngredients.length) details.push(`Sem: ${item.removedIngredients.join(', ')}`);
    if (item.additions.length) details.push(`Adicionais por unidade: ${item.additions.map(addition => `${addition.name} (+${formatCurrency(addition.price)})`).join(', ')}`);
    if (item.note?.trim()) details.push(`Obs. do item: ${oneLine(item.note)}`);
    return { name: oneLine(item.name), category, quantity: item.quantity, total: formatCurrency(itemUnitTotal(item) * item.quantity), details };
  });
  return {
    code: validOrderCode(orderCode) ? orderCode : '',
    name: oneLine(customer.name), delivery,
    fulfillment: delivery ? 'Delivery' : 'Retirada no local',
    items, subtotal: formatCurrency(orderSubtotal(cart)),
    address: delivery ? oneLine(deliveryAddress(customer)) : STORE.address,
    reference: delivery ? oneLine(customer.reference) : '',
    location: delivery ? customer.location : '',
    payment: customer.payment,
    change: customer.payment === 'Dinheiro' ? (customer.changeFor ? `Troco para: ${formatCurrency(Number(customer.changeFor))}` : 'Sem troco') : '',
    note: oneLine(customer.note),
  };
}

// Quebra inclusive URLs e palavras longas, sem cortar caracteres ou esconder dados.
export function wrapReceiptText(value, maxWidth, measure) {
  const lines = [];
  let line = '';
  for (const word of String(value).split(/\s+/u)) {
    if (!word) continue;
    if (line && measure(`${line} ${word}`) <= maxWidth) { line += ` ${word}`; continue; }
    if (line) { lines.push(line); line = ''; }
    for (const char of word) {
      if (line && measure(line + char) > maxWidth) { lines.push(line); line = ''; }
      line += char;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// Limite conservador: nao reduz texto nem omite itens para caber numa imagem enorme.
export const RECEIPT_WIDTH = 960;
export const RECEIPT_MAX_HEIGHT = 8192;
export function receiptFilename(code) { return `cactus-pedido-${validOrderCode(code) ? code : 'comanda'}.png`; }

export async function renderOrderReceipt(receipt, doc = document) {
  const canvas = doc.createElement('canvas');
  canvas.width = RECEIPT_WIDTH;
  const measureContext = canvas.getContext('2d');
  if (!measureContext) throw new Error('Canvas indisponível');
  const W = RECEIPT_WIDTH, pad = 56, content = W - 2 * pad;
  const C = { cream:'#fff9ec', dark:'#29190e', ink:'#342116', muted:'#67452d', accent:'#924019', amber:'#f6b83d', line:'#dbc7a5', card:'#f3e7cf', green:'#245a38' };
  function layout(ctx, paint) {
    let y = 0;
    const rect = (x, top, w, h, color) => { if (paint) { ctx.fillStyle=color; ctx.fillRect(x, top, w, h); } };
    const text = (value, x, baseline, size, weight, color, align='left') => {
      ctx.font = `${weight} ${size}px Arial, sans-serif`;
      if (paint) { ctx.fillStyle=color; ctx.textAlign=align; ctx.textBaseline='alphabetic'; ctx.fillText(value,x,baseline); }
    };
    const paragraph = (value, {size=32, weight=400, color=C.ink, x=pad, width=content, leading=Math.ceil(size*1.38)}={}) => {
      ctx.font = `${weight} ${size}px Arial, sans-serif`;
      const lines = wrapReceiptText(value,width,s=>ctx.measureText(s).width);
      for (const line of lines) { text(line,x,y+size,size,weight,color); y+=leading; }
    };
    const line = () => { y+=16; rect(pad,y,content,2,C.line); y+=24; };
    const heading = value => { paragraph(value,{size:25,weight:700,color:C.accent}); y+=10; };
    rect(0,0,W,222,C.dark);
    text('CACTUS',W/2,85,68,900,C.cream,'center');
    text('B U R G U E R',W/2,136,30,700,C.amber,'center');
    text('COMANDA DIGITAL',W/2,185,26,700,C.cream,'center');
    y=254;
    heading('REFERÊNCIA DO PEDIDO');
    paragraph(receipt.code || 'Sem referência',{size:34,weight:700}); y+=16;
    rect(pad,y,content,58,C.green); text(receipt.fulfillment.toLocaleUpperCase('pt-BR'),W/2,y+39,29,700,'#ffffff','center'); y+=76;
    heading('CLIENTE'); paragraph(receipt.name,{weight:700,size:36}); line();
    heading('ITENS DO PEDIDO');
    for (const [i,item] of receipt.items.entries()) {
      paragraph(`${item.quantity}x ${item.name}`,{size:37,weight:700});
      if (item.category) paragraph(item.category,{size:25,color:C.muted});
      paragraph(item.total,{size:34,weight:700,color:C.accent});
      for (const detail of item.details) paragraph(detail,{size:30,color:C.muted,x:pad+18,width:content-18});
      if (i!==receipt.items.length-1) line();
    }
    line();
    if (receipt.delivery) { paragraph(`Subtotal dos produtos: ${receipt.subtotal}`,{size:31,weight:700}); paragraph('Frete: a consultar',{size:31}); y+=14; }
    const totalStart=y;
    // Reserva o bloco primeiro na passagem de medida; na segunda, desenha antes do texto.
    const totalLabel=receipt.delivery?'TOTAL FINAL: A CONFIRMAR':'TOTAL DO PEDIDO';
    const totalValue=receipt.delivery?'Produtos + frete':receipt.subtotal;
    const blockHeight=receipt.delivery?116:144;
    rect(pad,y,content,blockHeight,C.amber);
    y=totalStart+15;
    paragraph(totalLabel,{size:29,weight:700,x:pad+24,width:content-48});
    paragraph(totalValue,{size:receipt.delivery?30:48,weight:700,x:pad+24,width:content-48});
    y=totalStart+blockHeight+26;
    heading('PAGAMENTO'); paragraph(receipt.payment,{size:35,weight:700});
    if (receipt.change) paragraph(receipt.change,{size:30});
    if (receipt.change && receipt.delivery) paragraph('Confirmar o troco após informar a taxa de entrega.',{size:27,color:C.muted});
    line(); heading(receipt.delivery?'ENDEREÇO DE ENTREGA':'LOCAL DE RETIRADA');
    paragraph(receipt.address);
    if (receipt.reference) paragraph(`Referência: ${receipt.reference}`,{size:30});
    if (receipt.location) { y+=8; paragraph('Localização informada pelo cliente:',{size:26,weight:700}); paragraph(receipt.location,{size:25,color:C.muted}); }
    if (receipt.note) { line(); heading('OBSERVAÇÕES'); paragraph(receipt.note); }
    y+=28;
    rect(0,y,W,126,C.dark);
    text('NORDESTE É TRADIÇÃO. É SABOR. É CACTUS!',W/2,y+44,25,700,C.amber,'center');
    text('Solicitação sujeita à confirmação da loja.',W/2,y+88,27,400,C.cream,'center');
    return y+126;
  }
  const height = layout(measureContext,false);
  if (height > RECEIPT_MAX_HEIGHT) throw new Error('Comanda muito longa. Utilize o envio em texto.');
  canvas.height=height;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=C.cream;ctx.fillRect(0,0,W,height);
  layout(ctx,true);
  try {
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error('Não foi possível gerar a imagem.')),'image/png'));
    return blob;
  } finally { canvas.width=1; canvas.height=1; }
}

// Clipboard API: o PNG ja foi gerado; chamar diretamente no gesto do usuario.
export function canCopyReceiptImage(env = globalThis) {
  try {
    const Item = env.ClipboardItem;
    return Boolean(env.isSecureContext && typeof Item === 'function' &&
      typeof env.navigator?.clipboard?.write === 'function' &&
      (typeof Item.supports !== 'function' || Item.supports('image/png')));
  } catch { return false; }
}

export async function copyReceiptImage(blob, env = globalThis) {
  if (!blob || blob.type !== 'image/png' || !canCopyReceiptImage(env)) return false;
  try {
    await env.navigator.clipboard.write([new env.ClipboardItem({'image/png': blob})]);
    return true;
  } catch { return false; }
}
