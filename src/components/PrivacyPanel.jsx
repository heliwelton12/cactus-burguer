import { useEffect, useRef } from 'react';
export default function PrivacyPanel({ onClose, onClear, error }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); previous?.focus?.({preventScroll:true}); };
  }, []);
  return <dialog ref={ref} className="privacy-dialog" aria-labelledby="privacy-title" onCancel={event=>{event.preventDefault();onClose();}}>
    <h2 id="privacy-title">Privacidade e dados salvos</h2>
    <p>Este cardápio não usa conta, rastreadores ou banco de dados de clientes. Neste navegador, são guardados seu carrinho, rascunho do atendimento (nome, endereço, localização opcional, pagamento e observações), favoritos, referência do pedido e registro de visita.</p>
    <p>O último pedido e o primeiro nome só entram no histórico se você optar por salvar. Endereço e localização não fazem parte desse histórico. A localização só é solicitada se você clicar no botão correspondente; você pode retirá-la antes de enviar.</p>
    <p>Ao enviar o pedido, os dados da mensagem serão encaminhados ao WhatsApp da loja. Apagar dados deste navegador não apaga mensagens já enviadas nem dados mantidos pelo WhatsApp ou pela loja.</p>
    <p><strong>Apagar todos os dados locais?</strong> Isso remove também seu carrinho, favoritos e histórico. Esta ação não pode ser desfeita.</p>
    {error && <p role="alert">Não foi possível apagar todos os dados. Verifique as permissões do navegador e tente novamente.</p>}
    <div className="privacy-actions"><button type="button" onClick={onClose} autoFocus>Voltar</button><button type="button" className="danger-action" onClick={onClear}>Apagar dados deste site</button></div>
  </dialog>;
}
