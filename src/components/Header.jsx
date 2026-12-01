import { STORE } from '../config/store';

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s6-5.15 6-11A6 6 0 0 0 6 10c0 5.85 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function PaymentIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3 9h18M7 15h4" />
    </svg>
  );
}

export default function Header({ cartCount, orderVersion, onOpenCart }) {
  return (
    <>
      <div className="top-strip" id="topo">
        TODOS OS DIAS · A PARTIR DAS {STORE.openHour}H
      </div>

      <nav className="sticky-site-nav" aria-label="Navegação principal">
        <div className="sticky-site-nav-inner">
          <a className="mini-brand" href="#topo" aria-label="Cactus Burguer - voltar ao topo">
            <strong>CACTUS</strong>
            <span>BURGUER</span>
          </a>

          <span className="header-order-channel">Pedidos pelo WhatsApp</span>

          <button
            className={`sticky-cart-button ${cartCount > 0 ? 'has-items' : ''}`}
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir meu pedido com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
          >
            <span className="cart-text cart-text-desktop">Meu pedido</span>
            <span className="cart-text cart-text-mobile">Pedido</span>
            <strong key={`${cartCount}-${orderVersion}`} className="order-count-bump">
              {cartCount}
            </strong>
          </button>
        </div>
      </nav>

      <header className="site-header">
        <div className="hero-photo-layer" aria-hidden="true">
          <picture>
            <source
              type="image/avif"
              srcSet="/images/cactus-hero-v061-640.avif 640w, /images/cactus-hero-v061-960.avif 960w, /images/cactus-hero-v061-1080.avif 1080w"
              sizes="(max-width: 820px) 100vw, 71vw"
            />
            <source
              type="image/webp"
              srcSet="/images/cactus-hero-v061-640.webp 640w, /images/cactus-hero-v061-960.webp 960w, /images/cactus-hero-v061-1080.webp 1080w"
              sizes="(max-width: 820px) 100vw, 71vw"
            />
            <img
              src="/images/cactus-hero-v061-1080.webp"
              alt=""
              width="1080"
              height="912"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </picture>
        </div>

        <div className="hero-shell">
          <div className="hero-copy">
            <span className="brand-kicker">NORDESTE É TRADIÇÃO</span>

            <h1 className="hero-headline hero-headline-primary">
              É sabor. É Cactus!
            </h1>

            <span className="hero-divider" aria-hidden="true" />

            <p className="hero-description">
              Escolha seus favoritos, personalize do seu jeito e combine a entrega ou a retirada pelo WhatsApp.
            </p>

            <div className="hero-actions">
              <a className="hero-primary-action" href="#cardapio">
                Explorar cardápio <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-meta-row hero-meta-row-compact">
          <div className="hero-meta-card meta-card-with-icon">
            <span className="meta-icon"><LocationIcon /></span>
            <div>
              <span className="meta-label">DELIVERY E RETIRADA</span>
              <strong>{STORE.address}</strong>
              <a className="store-map-link" href={STORE.mapsUrl} target="_blank" rel="noopener noreferrer">Ver fachada no Google Maps ↗</a> <a className="store-map-link store-directions-link" href={STORE.directionsUrl} target="_blank" rel="noopener noreferrer" title="Rota até o ponto aproximado na via; confira a fachada">Como chegar ↗</a>
              <span className="delivery-meta">Taxa de entrega a consultar</span>
            </div>
          </div>

          <div className="hero-meta-card meta-card-with-icon">
            <span className="meta-icon"><PaymentIcon /></span>
            <div>
              <span className="meta-label">PAGAMENTO</span>
              <strong>Cartão · Pix · Dinheiro</strong>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
