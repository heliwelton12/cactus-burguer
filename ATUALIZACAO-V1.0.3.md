# Cactus Burguer 1.0.3 — Pedido direto e comanda digital

Atualização acumulada da versão 1.0.0, incluindo a presença dinâmica do Cactchô, sugestões múltiplas de acompanhamento, comanda PNG e envio direto em texto. O pacote incremental contém os arquivos necessários desde a 1.0.0; não é necessário instalar separadamente as versões 1.0.1 e 1.0.2. Preserve um backup do seu projeto atual. O pacote incremental não substitui public/, index.html, scripts de publicação, o catálogo nem as informações da loja; preserva a imagem de compartilhamento escolhida e arquivos locais de verificação do Google. A cópia completa é uma base independente com a arte Open Graph original da 1.0.0; se você personalizou esses arquivos, prefira o incremental.

## Como aplicar e testar

1. Encerre o Vite com Ctrl+C. Extraia o ZIP incremental na pasta que contém package.json, mesclando as pastas e substituindo somente os arquivos presentes no pacote.
2. Execute um comando por vez:

```powershell
npm ci --include=dev
npm test
npm run dev -- --host 0.0.0.0
```

Os testes devem indicar 54 aprovados. Abra o endereço local e confira o fluxo de retirada e delivery. Teste o Cactchô ampliado e as sugestões.

## Finalização

- **Enviar pedido pelo WhatsApp**: botão principal. Abre a conversa cadastrada da Cactus com o texto completo pronto para o cliente enviar.
- **Prefere enviar a comanda em imagem?**: seção opcional com o mesmo código e dados do pedido. Em navegador compatível com Clipboard API e HTTPS, **Copiar imagem da comanda** copia o PNG no dispositivo. Depois, **Abrir WhatsApp da Cactus** abre diretamente a conversa da loja, sem texto pré-preenchido. O cliente deve colar ou anexar a imagem e enviar manualmente.
- Salvar imagem, visualizar a prévia, compartilhar pelo menu nativo (quando disponível), ler e copiar o texto continuam disponíveis. A imagem não pode ser pré-anexada pelo link wa.me. Se a cópia for negada ou o aplicativo não aceitar colagem de imagem, salve e anexe manualmente ou use o texto.
- A retirada não mostra frete nem dados de entrega; delivery mostra subtotal, frete a consultar e total final a confirmar. O mesmo modelo de dados e referência é utilizado nos dois formatos.
- Nenhuma ação de copiar, salvar, abrir conversa ou compartilhar é confirmação de recebimento. O carrinho só é limpo ao confirmar explicitamente o envio. O cliente recebe a despedida e os confetes do Cactchô depois de confirmar. A loja confirma a aceitação e a previsão pelo WhatsApp.
- O PNG é gerado no próprio navegador, sem novos serviços externos. Não foram adicionadas voz, APIs pagas, assinaturas ou dependências.

## Publicar no projeto existente

Depois de homologar o site local, encerre o Vite e execute:

```powershell
npm run build:public -- https://cactusburguer.pages.dev
```

No Cloudflare Pages, abra o projeto existente cactusburguer e crie um novo deployment. Envie somente a pasta dist, não o ZIP fonte. Para testar a cópia de imagens e o compartilhamento nativo antes da publicação em produção, use um deployment de Preview em HTTPS, sem divulgar o endereço de preview. O site de produção conserva a URL original. Verifique os recursos no iPhone/Android, incluindo colagem de PNG, cancelamento, destinatário correto e texto alternativo, sem enviar pedidos reais inadvertidamente.

## Validação desta revisão

54 testes Node aprovados, incluindo cinco novos testes de destino do WhatsApp, suporte ao clipboard, gravação do PNG e fallback. O build Vite de produção e a integração real com Safari, WhatsApp e Rive devem ser homologados no ambiente do usuário. Chromium auxiliar: aprovado em 390x844, 320x568 e 1280x800; geração PNG e download reais, clipboard/WhatsApp/Web Share/armazenamento simulados e Rive estático. Testou recusa de clipboard, cópia, abertura da conversa correta, cancelamento, envio em texto e confirmação. Não houve envio real de pedidos ou publicação automática.
