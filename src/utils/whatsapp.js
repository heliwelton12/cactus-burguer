import { STORE } from '../config/store.js';
import { buildOrderReceipt } from './orderReceipt.js';

export function buildWhatsAppMessage(input) {
  const r = buildOrderReceipt(input);
  const lines = ['*CACTUS BURGUER | NOVO PEDIDO*', ...(r.code ? [`*Referência do pedido:* ${r.code}`] : []), '', `*Cliente:* ${r.name}`, `*Recebimento:* ${r.fulfillment}`, '', '*ITENS DO PEDIDO*'];
  r.items.forEach((item,index)=> {
    lines.push('', `${index+1}. ${item.quantity}x ${item.name}${item.category ? ` (${item.category})` : ''} — ${item.total}`);
    for (const detail of item.details) lines.push(`   ${detail}`);
  });
  lines.push('', '*VALORES*');
  if (r.delivery) lines.push(`*Subtotal dos produtos: ${r.subtotal}*`, '*Frete: a consultar*', '*Total final: a confirmar com a loja (produtos + frete).*');
  else lines.push(`*TOTAL: ${r.subtotal}*`);
  lines.push('', '*PAGAMENTO*', `Forma: ${r.payment}`);
  if (r.change) { lines.push(r.change); if (r.delivery) lines.push('Confirmar o troco após informar a taxa de entrega.'); }
  lines.push('', '*RECEBIMENTO*');
  if (r.delivery) {
    lines.push(`Endereço: ${r.address}`);
    if (r.reference) lines.push(`Referência: ${r.reference}`);
    if (r.location) lines.push(`Localização informada pelo cliente: ${r.location}`);
  } else lines.push(`Retirada: ${r.address}`);
  if (r.note) lines.push('', `*Observações:* ${r.note}`);
  lines.push('', r.delivery ? 'Por favor, confirme a disponibilidade, o valor final e a previsão de entrega.' : 'Por favor, confirme a disponibilidade e o horário para retirada.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(message) {
  const base = `https://wa.me/${STORE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function openWhatsApp(message) {
  const url = buildWhatsAppUrl(message);
  window.location.href = url;
}
