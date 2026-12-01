import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Header from './components/Header';
import CategoryNav from './components/CategoryNav';
import ProductCard from './components/ProductCard';
import BackToTop from './components/BackToTop';
import { STORE } from './config/store';
import { categories, products } from './data/menu';
import { loadCartWithStatus, loadCustomer, saveCart, saveCustomer, saveCactchoSession, clearCactchoSession, loadFavorites, saveFavorites, loadOrderCode, saveOrderCode, clearSiteData } from './utils/storage';
import { buildWhatsAppMessage, openWhatsApp } from './utils/whatsapp';
import { emptyCustomer, normalizeCustomer, validateOrder, orderSubtotal } from './utils/checkout';
import { searchProducts, normalizeSearch } from './utils/search';
import { formatCurrency } from './utils/currency';
import { prepareRepeatOrder, appendCompanions } from './utils/cactcho';
import PrivacyPanel from './components/PrivacyPanel';
import { createOrderCode, sharedProduct } from './utils/customerExperience';
import { useMobileViewport } from './hooks/useMobileViewport';
import { useConnection, connectionAvailable } from './hooks/useConnection';
import LoadBoundary from './components/LoadBoundary';


const ProductModal = lazy(() => import('./components/ProductModal'));
const CactchoMascot = lazy(() => import('./components/CactchoMascot'));

const initialCustomer = emptyCustomer();

function createCartId(productId) {
  return `${productId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [linkedProduct] = useState(() => sharedProduct(window.location.href));
  const [activeCategory, setActiveCategory] = useState(linkedProduct?.category || categories[0].id);
  const [favorites, setFavorites] = useState(loadFavorites);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [privacyError, setPrivacyError] = useState(false);
  const [privacyNotice, setPrivacyNotice] = useState('');
  const [privacyEpoch, setPrivacyEpoch] = useState(0);
  const [query, setQuery] = useState('');
  const [initialCart] = useState(() => loadCartWithStatus());
  const [cart, setCart] = useState(initialCart.cart);
  const [orderCode, setOrderCode] = useState(() => initialCart.cart.length ? loadOrderCode() || createOrderCode() : '');
  const [showCartUpdate, setShowCartUpdate] = useState(initialCart.changed);
  const [customer, setCustomer] = useState(() => normalizeCustomer(loadCustomer()));
  const [selectedProduct, setSelectedProduct] = useState(linkedProduct);
  const [editingItem, setEditingItem] = useState(null);
  const mobile = useMobileViewport();
  const { online, wasOffline } = useConnection();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [cactchoEvent, setCactchoEvent] = useState(null);
  const [recentProductId, setRecentProductId] = useState(null);
  const [orderVersion, setOrderVersion] = useState(0);
  const [cactchoReady, setCactchoReady] = useState(false);
  const highlightTimerRef = useRef(null);

  useEffect(() => { saveCart(cart); }, [cart]);
  useEffect(() => { saveCustomer(customer); }, [customer]);
  useEffect(() => { saveFavorites(favorites); }, [favorites]);
  useEffect(() => { saveOrderCode(cart.length ? orderCode : ''); }, [orderCode, cart.length]);
  useEffect(() => { if (!cart.length && orderCode) setOrderCode(''); }, [cart.length, orderCode]);

  useEffect(() => {
    let idleId = null;
    let timerId = null;

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(() => setCactchoReady(true), { timeout: 900 });
    } else {
      timerId = window.setTimeout(() => setCactchoReady(true), 650);
    }

    return () => {
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(() => { frame = 0; setShowBackToTop(window.scrollY > 550); }); };
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const searching = Boolean(normalizeSearch(query));
  const visibleProducts = useMemo(() => {
    if (!favoritesOnly) return searchProducts(query, activeCategory);
    const candidates = searching ? searchProducts(query, activeCategory) : products;
    const ids = new Set(favorites);
    return candidates.filter(product => ids.has(product.id));
  }, [query, activeCategory, favoritesOnly, favorites, searching]);
  const toggleFavorite = useCallback(id => { setFavorites(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]); }, []);
  function clearPrivacy() {
    if (!clearSiteData()) { setPrivacyError(true); return; }
    setCart([]); setCustomer(emptyCustomer()); setFavorites([]); setFavoritesOnly(false); setOrderCode('');
    setShowCartUpdate(false); setCactchoEvent(null); setPrivacyEpoch(n=>n+1); setOrderVersion(n=>n+1);
    setSelectedProduct(null); setEditingItem(null); setQuery(''); setRecentProductId(null);
    setPrivacyOpen(false); setPrivacyError(false); setPrivacyNotice('Dados locais do Cactus Burguer apagados.');
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = orderSubtotal(cart);

  function openCart() {
    setCactchoReady(true);
    setCactchoEvent({ id: `open-order-${Date.now()}`, type: 'open-order' });
  }

  function selectCategory(category) {
    setFavoritesOnly(false);
    setActiveCategory(category);
    setQuery('');
    // A faixa de categorias fica fixa: volte ao início dos produtos, não ao banner.
    document.getElementById('cardapio')?.scrollIntoView({ block: 'start', behavior: 'auto' });
  }

  const openProduct = useCallback((product, item = null) => {
    setSelectedProduct(product);
    setEditingItem(item);
  }, []);

  function closeProduct() {
    setSelectedProduct(null);
    setEditingItem(null);
  }

  function saveProductCustomization(customization) {
    if (!selectedProduct) return;

    if (editingItem) {
      setCart((current) => current.map((item) => (
        item.cartId === editingItem.cartId
          ? { ...item, ...customization }
          : item
      )));

      setOrderVersion((current) => current + 1);
      setCactchoReady(true);
      setCactchoEvent({
        id: `${editingItem.cartId}-${Date.now()}`,
        type: 'item-updated',
        productName: selectedProduct.name,
      });
    } else {
      if (!cart.length) setOrderCode(createOrderCode());
      setCart((current) => [...current, {
        cartId: createCartId(selectedProduct.id),
        productId: selectedProduct.id,
        name: selectedProduct.name,
        unitPrice: selectedProduct.price,
        quantity: 1,
        ...customization,
      }]);

      setOrderVersion((current) => current + 1);
      setCactchoReady(true);
      setRecentProductId(selectedProduct.id);
      window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = window.setTimeout(() => {
        setRecentProductId(null);
      }, 1600);

      setCactchoEvent({
        id: `${selectedProduct.id}-${Date.now()}`,
        type: 'item-added',
        productId: selectedProduct.id,
        productName: selectedProduct.name,
      });

    }

    closeProduct();
  }

  function addCompanions(selectedIds, offeredIds) {
    const next = appendCompanions(cart, selectedIds, offeredIds, createCartId);
    const count = next.length - cart.length;
    if (!count) return 0;
    setCart(next);
    setOrderVersion(current => current + 1);
    return count;
  }

  function changeQuantity(cartId, delta) {
    setCart((current) => current
      .map((item) => item.cartId === cartId
        ? { ...item, quantity: Math.max(0, item.quantity + delta) }
        : item)
      .filter((item) => item.quantity > 0));
    setOrderVersion((current) => current + 1);
  }

  function removeItem(cartId) {
    setCart((current) => current.filter((item) => item.cartId !== cartId));
    setOrderVersion((current) => current + 1);
  }

  function editItem(item) {
    const product = products.find((entry) => entry.id === item.productId);

    if (product) {
      openProduct(product, item);
    }
  }

  function sendOrderWithCustomer(customerData, mode = 'text') {
    const normalized = normalizeCustomer(customerData);
    const error = validateOrder(cart, normalized);
    if (error) return { ok: false, message: error };
    if (!connectionAvailable()) return { ok: false, message: 'Sem conexão no momento. Copie o pedido ou tente abrir o WhatsApp quando a conexão voltar.' };

    setCustomer(normalized);
    saveCustomer(normalized);
    // Persiste a confirmação antes de navegar para o WhatsApp.
    saveCactchoSession({ step: 'sentConfirm', customer: normalized, updatedAt: Date.now() });
    saveOrderCode(orderCode);
    openWhatsApp(mode === 'image' ? undefined : buildWhatsAppMessage({ cart, customer: normalized, orderCode }));
    return { ok: true };
  }

  function handleGuidedCustomerSave(customerData) {
    setCustomer(customerData);
  }

  function handleGuidedSend(customerData, mode) {
    return sendOrderWithCustomer(customerData, mode);
  }

  function repeatLastOrder(history) {
    if (cart.length) return false;
    const result = prepareRepeatOrder(history, productId => createCartId(productId));
    if (!result.cart.length) return false;
    setOrderCode(createOrderCode());
    setCart(result.cart);
    setCustomer(emptyCustomer());
    setOrderVersion(current => current + 1);
    return true;
  }

  function clearCompletedOrder() {
    clearCactchoSession();
    setCart([]);
    setOrderCode('');
    setCustomer(initialCustomer);
    setOrderVersion((current) => current + 1);
  }

  return (
    <>
      <a className="skip-link" href="#cardapio">Pular para o cardápio</a>
      <Header
        cartCount={cartCount}
        orderVersion={orderVersion}
        onOpenCart={openCart}
      />

      <CategoryNav
        categories={categories}
        activeCategory={searching || favoritesOnly ? null : activeCategory}
        onSelect={selectCategory}
      />

      <main className="menu-main" id="cardapio" tabIndex={-1}>
        <div role="status" aria-live="polite" className={!online ? "connection-notice" : wasOffline ? "connection-notice is-online" : "connection-status-empty"}>
          {!online ? "Sem conexão. Continue com os produtos já carregados e copie seu pedido, se necessário. Reconecte-se antes de enviar." : wasOffline ? "Conexão disponível novamente. Você pode continuar seu pedido." : ""}
        </div>
        <section className="menu-heading menu-heading-simple">
          <div>
            <span>FEITO PARA MATAR SUA FOME</span>
            <h2>Nosso cardápio</h2>
          </div>
        </section>

        <div className="menu-favorites-bar">
          <button type="button" className="favorite-filter" aria-pressed={favoritesOnly} onClick={() => {setFavoritesOnly(current => !current);setQuery('');}}>
            <span aria-hidden="true">{favoritesOnly ? '♥' : '♡'}</span> {favoritesOnly ? 'Meus favoritos' : 'Ver favoritos'} ({favorites.length})
          </button>
          {favoritesOnly && <button type="button" className="menu-text-button" onClick={() => setFavoritesOnly(false)}>Ver cardápio completo</button>}
        </div>
        <div className="menu-search" role="search" aria-label="Busca de produtos">
          <label htmlFor="menu-search">Encontre seu favorito</label>
          <div className="menu-search-control">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg>
            <input id="menu-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Busque por produto ou ingrediente..." autoComplete="off" />
            {query && <button type="button" onClick={() => { setQuery(''); document.getElementById('menu-search')?.focus(); }} aria-label="Limpar busca">×</button>}
          </div>
          {searching && <p role="status" className="menu-search-count">{visibleProducts.length} {visibleProducts.length === 1 ? 'resultado' : 'resultados'} {favoritesOnly ? 'nos favoritos' : 'em todas as categorias'}</p>}
        </div>

        {showCartUpdate && (
          <div className="cart-update-notice" role="status">
            <p>O cardápio mudou. Atualizamos os preços e as opções do seu pedido salvo. Confira os itens antes de enviar.</p>
            <button type="button" onClick={() => setShowCartUpdate(false)} aria-label="Fechar aviso de atualização">×</button>
          </div>
        )}

        <section
          className="products-grid products-grid--transition"
          key={favoritesOnly ? 'favorites' : searching ? 'search' : activeCategory}
          aria-label={favoritesOnly ? 'Produtos favoritos' : 'Produtos do cardápio'}
        >
          {visibleProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              number={index + 1}
              categoryLabel={searching || favoritesOnly ? categories.find(category => category.id === product.category)?.label : null}
              highlighted={recentProductId === product.id}
              onCustomize={openProduct}
              favorite={favorites.includes(product.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </section>
        {(searching || favoritesOnly) && !visibleProducts.length && (
          <div className="menu-search-empty">
            <strong>{favoritesOnly && !searching ? 'Você ainda não tem favoritos.' : 'Nenhum produto encontrado.'}</strong>
            <p>{favoritesOnly && !searching ? 'Toque no coração de um produto para salvar.' : 'Tente outro nome ou ingrediente.'}</p>
            <button type="button" onClick={() => {setQuery('');setFavoritesOnly(false);}}>Voltar ao cardápio</button>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <span>CACTUS</span>
          <strong>BURGUER</strong>
        </div>

        <p>{STORE.tagline}</p>

        <div className="footer-info">
          <p><strong>Retirada:</strong> {STORE.address} · <a className="store-map-link" href={STORE.mapsUrl} target="_blank" rel="noopener noreferrer">Ver fachada no Google Maps ↗</a> <a className="store-map-link store-directions-link" href={STORE.directionsUrl} target="_blank" rel="noopener noreferrer" title="Rota até o ponto aproximado na via; confira a fachada">Como chegar ↗</a></p>
          <p><strong>Delivery:</strong> taxa de entrega a consultar pelo WhatsApp.</p>
          <p><strong>Funcionamento:</strong> todos os dias, a partir das {STORE.openHour}h. Atendimento sujeito à confirmação.</p>
          <p><strong>Pagamento:</strong> cartão, Pix e dinheiro.</p>
        </div>

        <small>Pedidos pelo WhatsApp · Sujeitos à confirmação da loja</small>
        <button type="button" className="footer-privacy" onClick={() => {setPrivacyError(false);setPrivacyOpen(true);}}>Privacidade e dados salvos</button>
        {privacyNotice && <p role="status">{privacyNotice}</p>}
      </footer>

      <div className="mobile-order-dock">
        <button className="mobile-order-button" type="button" onClick={openCart} aria-label={`Abrir meu pedido com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}, subtotal ${formatCurrency(subtotal)}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>
          <span className="mobile-order-copy"><strong>Meu pedido</strong><small>{cartCount} {cartCount === 1 ? 'item' : 'itens'}{cartCount > 0 ? ' · Subtotal' : ''}</small></span>
          {cartCount > 0 && <strong className="mobile-order-total">{formatCurrency(subtotal)}</strong>}
        </button>
      </div>
      <BackToTop visible={showBackToTop} />

      {privacyOpen && <PrivacyPanel onClose={()=>setPrivacyOpen(false)} onClear={clearPrivacy} error={privacyError}/> }
      {cactchoReady && (
        <LoadBoundary key={privacyEpoch}>
        <Suspense fallback={null}>
          <CactchoMascot
            key={privacyEpoch}
            skipInitialGreeting={privacyEpoch > 0}
            orderCode={orderCode}
            event={cactchoEvent}
            mobile={mobile}
            online={online}
            productModalOpen={Boolean(selectedProduct) || privacyOpen}
            cart={cart}
            customer={customer}
            onSaveCustomer={handleGuidedCustomerSave}
            onSendOrder={handleGuidedSend}
            onChangeQuantity={changeQuantity}
            onRemoveItem={removeItem}
            onEditItem={editItem}
            onClearOrder={clearCompletedOrder}
            onSelectCategory={selectCategory}
            onCustomize={openProduct}
            onRepeatOrder={repeatLastOrder}
            onAddCompanions={addCompanions}
            onOpenPrivacy={()=>{setPrivacyError(false);setPrivacyOpen(true);}}
          />
        </Suspense>
        </LoadBoundary>
      )}

      {selectedProduct && (
        <LoadBoundary key={selectedProduct.id} onClose={closeProduct}>
        <Suspense fallback={<div className="modal-loading" role="status">Carregando personalização…</div>}>
          <ProductModal
            product={selectedProduct}
            editingItem={editingItem}
            onClose={closeProduct}
            onSave={saveProductCustomization}
          />
        </Suspense>
        </LoadBoundary>
      )}

    </>
  );
}
