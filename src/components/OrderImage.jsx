import { useEffect, useMemo, useRef, useState } from 'react';
import { STORE } from '../config/store';
import { buildOrderReceipt, receiptFilename, renderOrderReceipt, canCopyReceiptImage, copyReceiptImage } from '../utils/orderReceipt';
import { buildWhatsAppMessage } from '../utils/whatsapp';
import { normalizeCustomer, validateOrder } from '../utils/checkout';

export default function OrderImage({ cart, customer, orderCode, online, onShared, onOpenChat }) {
  const input=useMemo(()=>({cart,customer,orderCode}),[cart,customer,orderCode]);
  const receipt=useMemo(()=>buildOrderReceipt(input),[input]);
  const [preview,setPreview]=useState(null);
  const [notice,setNotice]=useState('');
  const [sharing,setSharing]=useState(false);
  const [saved,setSaved]=useState(false);
  const [copying,setCopying]=useState(false);
  const [copied,setCopied]=useState(false);
  const generation=useRef(0);
  useEffect(()=>{
    let active=true, url='';
    const token=++generation.current;
    setPreview(null);setNotice('');setSharing(false);setSaved(false);setCopying(false);setCopied(false);
    const error=validateOrder(cart,normalizeCustomer(customer));
    if (error || !receipt.code) { setPreview({receipt,error:error || 'Referência indisponível. Revise o pedido.'}); return; }
    renderOrderReceipt(receipt).then(blob=>{
      if (!active || token!==generation.current) return;
      url=URL.createObjectURL(blob);
      const file=typeof File==='function'?new File([blob],receiptFilename(receipt.code),{type:'image/png'}):null;
      let canShare=false;
      try { canShare=!!(file && window.isSecureContext && navigator.share && navigator.canShare?.({files:[file]})); } catch { /* download fallback */ }
      setPreview({receipt,url,blob,file,canShare,canCopy:canCopyReceiptImage()});
    }).catch(error=>{if(active&&token===generation.current) setPreview({receipt,error:error.message||'Não foi possível gerar a imagem.'});});
    return ()=>{active=false;generation.current++;if(url)URL.revokeObjectURL(url);};
  },[receipt,cart,customer]);
  const current=preview?.receipt===receipt?preview:null;
  const share=async()=>{
    if (!current?.canShare || sharing || !online) return;
    const token=generation.current;
    setSharing(true);setNotice('');
    try {
      // Arquivo ja preparado: chamada direta no gesto do cliente, sem aguardar renderizacao.
      await navigator.share({files:[current.file]});
      if(token===generation.current) onShared('Confira se enviou a imagem à Cactus Burguer pelo WhatsApp.');
    } catch(error) {
      if(token===generation.current) setNotice(error.name==='AbortError'?'Compartilhamento cancelado. Seu pedido continua aqui.':'Não foi possível compartilhar. Salve a imagem ou envie em texto.');
    } finally {if(token===generation.current)setSharing(false);}
  };
  const copyImage=async()=>{
    if (!current?.canCopy || copying || sharing) return;
    const token=generation.current;
    setCopying(true);setNotice('');setCopied(false);
    const ok=await copyReceiptImage(current.blob);
    if(token!==generation.current) return;
    setCopying(false);setCopied(ok);
    setNotice(ok?'Imagem copiada! Abra o WhatsApp da Cactus abaixo, cole a comanda na conversa e envie.':'Não foi possível copiar a imagem neste navegador. Salve ou compartilhe a comanda, ou envie o pedido em texto.');
  };
  const phone=STORE.whatsapp.replace(/^55(\d{2})(\d{5})(\d{4})$/,'($1) $2-$3');
  return <div className="cactcho-order-image">
    <details className="cactcho-receipt-options" open>
      <summary>Prefere enviar a comanda em imagem?</summary>
      <p>WhatsApp da Cactus Burguer: <strong>{phone}</strong>. A imagem precisa ser colada ou anexada por você; não é enviada automaticamente.</p>
      {!current && <p role="status">Preparando sua comanda…</p>}
      {current?.error && <p role="status">{current.error} O envio em texto continua disponível.</p>}
      {current?.url && <>
        <div className="cactcho-bubble-actions cactcho-receipt-primary">
          {current.canCopy && <button type="button" onClick={copyImage} disabled={copying||sharing}>{copying?'Copiando…':copied?'Copiar imagem novamente':'Copiar imagem da comanda'}</button>}
          {!current.canCopy && <p className="receipt-hint">A cópia de imagens não está disponível neste navegador. Salve ou compartilhe a imagem.</p>}
          <button className="is-secondary" type="button" onClick={onOpenChat} disabled={!online||copying||sharing}>Abrir WhatsApp da Cactus</button>
        </div>
        {notice && <p role="status">{notice}</p>}
        <div className="cactcho-bubble-actions cactcho-receipt-tools">
          <a className="receipt-save" href={current.url} download={receiptFilename(receipt.code)} onClick={()=>{setSaved(true);setNotice('Imagem preparada para salvar. Abra o WhatsApp da Cactus e anexe a imagem salva. Seu pedido continua aqui.');}}>Salvar imagem</a>
          {current.canShare && <button className="is-secondary" type="button" onClick={share} disabled={sharing||copying||!online}>{sharing?'Compartilhando…':'Compartilhar imagem'}</button>}
        </div>
        <details className="cactcho-receipt-preview">
          <summary>Prévia da comanda (PNG)</summary>
          <div className="cactcho-receipt-scroll" tabIndex={0} aria-label="Prévia da comanda, role para conferir todos os itens"><img src={current.url} alt={`Comanda ${receipt.code}, ${receipt.fulfillment}. Versão em texto disponível abaixo.`}/></div>
        </details>
        {current.canShare ? <p className="receipt-hint">Ao compartilhar, escolha WhatsApp e a conversa da loja. Confira o destinatário antes de enviar.</p> : <p className="receipt-hint">Se não conseguir colar, salve a imagem e anexe manualmente na conversa da loja, ou use o envio em texto.</p>}
        {(saved || copied) && <div className="cactcho-extra-actions"><button type="button" onClick={()=>onShared('Confirme que enviou a imagem para a loja.')}>Já enviei a imagem</button></div>}
      </>}
      {!current?.url && notice && <p role="status">{notice}</p>}
      <details className="cactcho-receipt-text"><summary>Ler a comanda em texto</summary><pre>{buildWhatsAppMessage(input).replaceAll('*','')}</pre></details>
    </details>
  </div>;
}
