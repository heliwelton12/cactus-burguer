# Cactus Burguer 1.0.1 — Sugestões e presença dinâmica do Cactchô

Atualização incremental sobre a versão 1.0.0 do Cloudflare Pages. Não altera catálogo, preços, endereço, dados pessoais, integração WhatsApp, imagem de compartilhamento ou configuração de publicação.

## Comportamento

- Até três opções diferentes no início da finalização do pedido, de acordo com os itens do carrinho.
- Hambúrgueres e cachorros-quentes: batatas e bebidas frias. Cuscuz e tapiocas: café, café com leite e bebidas leves. Pastéis e batatas: bebidas frias. Pedidos mistos combinam as regras.
- Não sugere batatas ou bebidas se a respectiva categoria já estiver no carrinho. Se não houver opções elegíveis, segue direto para o nome do cliente.
- Seleção múltipla opcional, uma unidade de cada produto selecionado, sem adicionais. O valor adicional aparece antes da confirmação. O cliente pode editar e personalizar os itens normalmente no resumo.
- Uma oferta por pedido; a referência da oferta é persistida junto ao rascunho. Se o armazenamento local estiver bloqueado, funciona em memória durante a sessão. As opções variam entre pedidos, sem garantia de alternância exclusiva.
- Nenhum serviço pago ou nova dependência.

## Cactchô no celular

- Recepção automática com ampliação suave e aceno do Rive, quando o runtime estiver carregado. Na tela de 390 × 844, a área do mascote passa de 48 px de altura para 150 px na saudação, 110 px na confirmação de produto, 130 px durante o atendimento e 180 px no agradecimento.
- Ao fechar a saudação, começar a rolar a página, tocar fora do balão ou atingir o tempo de exibição (11–15 segundos), retorna ao tamanho compacto. Se o cliente interagir com a recepção ou pedir ajuda, o atendimento não se recolhe sozinho. Tocar no mascote reabre o atendimento.
- A recepção automática acontece uma vez por aba/sessão, quando sessionStorage estiver disponível. O marcador não contém dados pessoais e é removido na limpeza de dados do site. Rascunhos de checkout têm prioridade.
- O tamanho é reduzido automaticamente em telas baixas e quando o teclado ocupa a tela. O painel preserva a rolagem vertical e o carrinho inferior permanece acessível em orientação vertical. Em telas horizontais baixas, usa o mascote compacto e prioriza o painel.
- Mantida uma única instância Rive, sem áudio ou novas dependências. A preferência por movimento reduzido desativa as transições e animações; os tamanhos e a responsividade continuam funcionando.
- O comportamento visual no computador e as funcionalidades existentes são preservados.

## Aplicação

1. Faça uma cópia de segurança da pasta atual do projeto 1.0.0 (inclusive se já aplicou a atualização da imagem de compartilhamento).
2. Encerre o servidor Vite (Ctrl+C). Extraia este ZIP de atualização diretamente dentro da pasta do projeto que contém package.json, mantendo a estrutura de pastas. Confirme a substituição dos arquivos listados abaixo. Não substitua o projeto inteiro pelo conteúdo deste ZIP incremental.
3. No VS Code, execute `npm test` e depois `npm run dev -- --host 0.0.0.0`. Não precisa reinstalar as dependências já instaladas, pois não foram alteradas.
4. Abra em uma nova aba privada no celular para verificar a recepção; teste o recolhimento ao navegar, o toque no mascote, o teclado e o agradecimento. Teste um hambúrguer, cuscuz e pastel; marque/desmarque duas opções, confira o total, confirme e verifique se o resumo tem somente os itens escolhidos. Recuse em outro pedido e verifique se não adiciona nada.
5. Encerre o servidor e execute `npm run build:public -- https://cactusburguer.pages.dev`.
6. No projeto cactusburguer existente no Cloudflare Pages, crie um novo deployment de Production e envie somente a pasta dist. Confira o site no celular. O endereço continua o mesmo.

## Arquivos substituídos

- src/App.jsx
- src/components/CactchoMascot.jsx
- src/utils/cactcho.js
- src/utils/storage.js
- src/styles.css
- tests/cactcho.test.mjs
- package.json e package-lock.json (somente versão do projeto)

## Validação

44 testes automatizados Node aprovados. QA auxiliar em Chromium, com React real e imagem estática no lugar da animação Rive: saudação, recolhimento ao rolar, remontagem com a mesma sessão simulada, reabertura, guia, confirmação de produto, seleção de acompanhamento e agradecimento em 320×568, 390×844, 740×360, 768×1024 e 1280×800. Verificação de dimensões e ausência de sobreposição com o carrinho nas telas verticais; teclado simulado por redução do visualViewport, movimento reduzido e ausência de overflow horizontal. Fluxo de regressão em 390×844 aprovado, com armazenamento, GPS, clipboard e envio simulados. O build de produção real, o runtime Rive e o teclado/gestos físicos no iPhone devem ser conferidos no computador/celular do desenvolvedor. Não foi feita publicação.
