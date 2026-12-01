import { Component } from 'react';
import { STORE } from '../config/store';
// Catch failed downloads of lazy-loaded UI modules without losing the whole menu.
export default class LoadBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section className="load-recovery" role="alert">
      <strong>Não conseguimos carregar esta parte do cardápio.</strong>
      <p>Confira a conexão e tente novamente. Você também pode conversar com a loja pelo WhatsApp.</p>
      <div><button type="button" onClick={()=>window.location.reload()}>Recarregar página</button> <a href={`https://wa.me/${STORE.whatsapp}`}>Falar com a loja</a>{this.props.onClose && <button type="button" onClick={this.props.onClose}>Fechar</button>}</div>
    </section>;
  }
}
