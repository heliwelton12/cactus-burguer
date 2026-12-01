// O horário anunciado é informativo. O estabelecimento confirma cada pedido pelo WhatsApp.
// Não há status de abertura em tempo real nem bloqueio por relógio.
export function getStoreStatus() {
  return { acceptsRequests: true };
}
