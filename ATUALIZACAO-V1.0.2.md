# Cactus Burguer 1.0.2 — Comanda digital

## Aplicação

Este pacote incremental pressupõe a versão **1.0.1 Cactchô em destaque e sugestões inteligentes** já aplicada. Encerre o Vite, extraia os arquivos na raiz do projeto (onde fica package.json), mesclando as pastas. Autorize a substituição. Não apague o projeto ou seus arquivos de imagens. O pacote não inclui index.html, configuração SEO, public, scripts de publicação, catálogo, App.jsx ou lógica de animação. A imagem de compartilhamento do link e o domínio existente permanecem intactos.

```powershell
npm test
npm run dev -- --host 0.0.0.0
```

Se aparecer `vite não é reconhecido`, execute `npm ci --include=dev` e tente novamente. Não há dependências novas. O resultado esperado dos testes é 49 aprovados.

## Fluxo

1. Finalize o carrinho, informe dados e escolha delivery ou retirada.
2. Revise os dados e clique em Tudo certo. A comanda PNG é gerada no dispositivo usando Canvas. Seu conteúdo e o texto são derivados dos mesmos dados. O código identifica a solicitação, não indica recebimento ou aceitação pela loja.
3. O botão Compartilhar imagem aparece quando o navegador suporta compartilhamento de arquivos em contexto seguro. Escolha WhatsApp e a conversa da Cactus Burguer. O sistema não seleciona o destinatário automaticamente. Se a opção não estiver disponível, use Salvar imagem e anexe manualmente, ou envie em texto. Em HTTP por IP local, o compartilhamento nativo pode não estar disponível. Teste a versão pública em HTTPS.
4. A comanda inclui quantidade, nome, categoria, valor dos itens, ingredientes retirados, adicionais por unidade, observações, forma de pagamento e troco, endereço e localização quando aplicáveis. Na retirada aparece apenas o total dos produtos, sem frete. No delivery aparece subtotal, frete a consultar e total final a confirmar. Não há taxa inventada.
5. Cancelar o compartilhamento ou salvar não limpa o carrinho. Após compartilhar, a interface pergunta se o cliente realmente enviou o pedido. No envio manual da imagem, pode clicar em Já enviei a imagem e confirmar. O agradecimento é exibido após confirmação explícita do cliente.
6. O envio em texto abre a conversa correta do WhatsApp e permite copiar endereço, link do Maps e observações. A URL impressa no PNG não é clicável; para navegação pelo Maps, use o texto. Comandas excepcionalmente longas podem ultrapassar a capacidade de geração da imagem: neste caso, a interface oferece o texto completo, sem truncar itens.

## Publicação

Após conferir no computador, gere o build público:

```powershell
npm run build:public -- https://cactusburguer.pages.dev
```

No projeto existente do Cloudflare Pages, crie um deployment de produção com a pasta `dist`. Não crie outro projeto. Antes de divulgar, valide o envio de imagem em um iPhone e a alternativa de texto, sem enviar pedidos reais inadvertidamente.

## Validação efetuada

- 49 testes Node passaram (44 anteriores, 5 novos).
- Chromium: geração real de PNG, download, cancelamento de compartilhamento simulado, envio em texto simulado, confirmação explícita e agradecimento. Testes em 390x844, 320x568 e 1280x800.
- Os testes de interface usam Rive estático e armazenamento em memória; compartilhamento nativo, WhatsApp e clipboard simulados. O build Vite real, a animação Rive e o compartilhamento nativo no Safari/Android ainda precisam de homologação no aparelho e no ambiente publicado.
- Nenhum envio real, nenhuma publicação efetuada, nenhuma voz, API paga ou assinatura adicionada.
