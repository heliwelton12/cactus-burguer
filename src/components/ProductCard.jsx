import { memo, useState } from 'react';
import { formatCurrency } from '../utils/currency';
import { copyText, productShareUrl } from '../utils/customerExperience';

export default memo(function ProductCard({ product, number, categoryLabel, highlighted = false, onCustomize, favorite = false, onToggleFavorite }) {
  const hasCustomization = product.removable.length > 0 || product.additions.length > 0;
  const [shareNotice, setShareNotice] = useState('');
  const [manualLink, setManualLink] = useState('');
  async function shareProduct() {
    const url = productShareUrl(product.id, window.location.href);
    setManualLink('');setShareNotice('');
    try {
      if (navigator.share) { await navigator.share({title: `${product.name} | Cactus Burguer`, text:`Confira ${product.name} no cardápio do Cactus Burguer!`, url}); return; }
    } catch (error) { if (error?.name === 'AbortError') return; }
    if (await copyText(url)) setShareNotice('Link do produto copiado!');
    else { setManualLink(url);setShareNotice('Selecione e copie o link abaixo.'); }
  }
  return (
    <article className={`product-card ${highlighted ? 'is-recently-added' : ''}`}>
      <div className="product-card-accent" aria-hidden="true" />
      <div className="product-card-header">
        <span className="product-number">CACTUS / {String(number).padStart(2, '0')}</span>
        <strong className="product-price">{formatCurrency(product.price)}</strong>
      </div>
      <div className="product-main"><div>
          {categoryLabel && <span className="product-search-category">{categoryLabel}</span>}
          <h3>{product.name}</h3>
          {product.description && <p>{product.description}</p>}
      </div></div>
      <div className="product-tools">
        <button className="product-tool" type="button" aria-label={`${favorite?'Remover dos favoritos':'Favoritar'} ${product.name}`} aria-pressed={favorite} onClick={()=>onToggleFavorite?.(product.id)}><span aria-hidden="true">{favorite?'♥':'♡'}</span><span>{favorite?'Favorito':'Favoritar'}</span></button>
        <button className="product-tool" type="button" aria-label={`Compartilhar ${product.name}`} onClick={shareProduct}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.5 6.6-4m-6.6 7 6.6 4"/></svg>Compartilhar</button>
      </div>
      {shareNotice && <p className="product-share-status" role="status">{shareNotice}</p>}
      {manualLink && <input className="product-share-link" aria-label={`Link de ${product.name}`} readOnly value={manualLink} onFocus={e=>e.target.select()}/>}
      <button type="button" className="product-action" onClick={() => onCustomize(product)} aria-label={`${hasCustomization ? 'Personalizar' : 'Adicionar'} ${product.name}`}>
        <span>{hasCustomization ? 'Personalizar' : 'Adicionar'}</span><strong aria-hidden="true">+</strong>
      </button>
    </article>
  );
});
