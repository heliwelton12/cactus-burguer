import { STORE } from '../config/store.js';
import { normalizeLocationLink } from './customerExperience.js';

export function emptyCustomer() {
  return {
    name: '', fulfillment: '', street: '', number: '', neighborhood: '', reference: '',
    payment: 'Pix', changeFor: '', note: '', location: '',
  };
}

export function normalizeCustomer(data = {}) {
  const fields = emptyCustomer();
  for (const key of Object.keys(fields)) {
    if (typeof data?.[key] === 'string') fields[key] = data[key].trim();
  }
  if (!['pickup', 'delivery'].includes(fields.fulfillment)) fields.fulfillment = '';
  if (fields.payment !== 'Dinheiro') fields.changeFor = '';
  fields.location = normalizeLocationLink(fields.location);
  if (fields.fulfillment !== 'delivery') {
    fields.location = '';
    fields.street = '';
    fields.number = '';
    fields.neighborhood = '';
    fields.reference = '';
  }
  return fields;
}

export function itemUnitTotal(item) {
  return item.unitPrice + item.additions.reduce((sum, addition) => sum + addition.price, 0);
}

export function orderSubtotal(cart) {
  return cart.reduce((sum, item) => sum + itemUnitTotal(item) * item.quantity, 0);
}

export function deliveryAddress(customer) {
  const street = [customer.street, customer.number].filter(Boolean).join(', ');
  return [street, customer.neighborhood].filter(Boolean).join(' — ');
}

export function validateAddress(customer) {
  if (!customer.street?.trim() || !customer.neighborhood?.trim()) {
    return 'Informe a rua ou localidade e o bairro/comunidade para a entrega.';
  }
  if (customer.location?.trim() && !normalizeLocationLink(customer.location)) return 'Cole um link válido do Google Maps ou remova a localização.';
  return '';
}

export function validateChange(value, subtotal) {
  if (!value) return '';
  const amount = Number(value);
  if (!/^\d+(?:\.\d{1,2})?$/.test(value) || !Number.isFinite(amount) || amount <= 0) {
    return 'Informe um valor válido para o troco, com até duas casas decimais.';
  }
  if (Math.round(amount * 100) < Math.round(subtotal * 100)) {
    return 'O valor para troco não pode ser menor que o subtotal dos produtos.';
  }
  return '';
}

export function validateOrder(cart, customer) {
  if (!cart.length) return 'Adicione pelo menos um item ao pedido.';
  if (!customer.name.trim()) return 'Digite seu nome antes de enviar o pedido.';
  if (!['delivery', 'pickup'].includes(customer.fulfillment)) return 'Escolha delivery ou retirada no local.';
  if (customer.fulfillment === 'delivery') {
    const error = validateAddress(customer);
    if (error) return error;
  }
  if (!STORE.paymentMethods.includes(customer.payment)) return 'Escolha uma forma de pagamento.';
  return customer.payment === 'Dinheiro' ? validateChange(customer.changeFor, orderSubtotal(cart)) : '';
}
