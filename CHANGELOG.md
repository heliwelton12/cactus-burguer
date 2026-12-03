# [1.0.4] — Atualização do cardápio de pastéis (03/12/2026)

- Nove opções de pastéis com nomes, ingredientes e preços atualizados; novos sabores Nordestino e O Bruto; Carne descontinuado.
- Catálogo com 59 produtos em oito categorias. Adicionais preservados e retiradas opcionais ajustadas.
- Identificadores dos sete sabores mantidos preservados para favoritos, histórico, carrinhos e links compartilhados.
- 58 testes automatizados aprovados; build público Vite concluído em 6,51 s no computador do desenvolvedor.
- Sem alterações no mascote, dependências, checkout ou endereço oficial. Publicação no Cloudflare Pages é uma etapa separada.

# [1.0.3] — Pedido direto e comanda digital

- Envio em texto para o contato da loja em destaque, mantendo os dados e a referência da comanda.
- PNG opcional: copiar (quando suportado), abrir conversa da loja para colar/anexar, salvar, visualizar e compartilhar nativamente. Fallback sem clipboard; nenhum envio automático.
- Mantidas as regras da v1.0.2: comanda e texto no mesmo modelo, frete apenas no delivery e confirmação explícita antes de limpar o carrinho.
- Mantidas as melhorias da v1.0.1: presença dinâmica, sugestões múltiplas opcionais, catálogo e responsividade.
- 54 testes Node aprovados. Consulte ATUALIZACAO-V1.0.3.md e TESTES.md.

# v1.0.0 — Preparação para lançamento oficial

- Build público parametrizado para Cloudflare Pages, SEO e sitemap gerados automaticamente.
- Página 404 com Cactchô, rota aproximada e recuperação de falhas de conexão.
- Segurança, carregamento e acessibilidade revisados; runtime WASM do Rive local.
- Catálogo e checkout da v0.9.0 preservados. Sem voz, APIs pagas, PWA ou publicação automática.
- 37 testes Node aprovados; build real pendente. Consulte docs/V1.0.0.md e docs/DEPLOY.md.

# Changelog

Todas as mudanças relevantes do projeto serão registradas neste arquivo.

## [0.9.0] - 2026-11-30

### Adicionado
- Favoritos locais com filtro e busca; compartilhamento de produtos com Web Share API, cópia ou seleção manual do link; abertura direta do produto pelo parâmetro `produto`.
- Referência aleatória persistida por carrinho; cópia da mesma mensagem de solicitação enviada ao WhatsApp, com fallback para seleção manual.
- Localização opcional de delivery mediante permissão do navegador ou link Google Maps; possibilidade de remover antes de enviar; endereço manual permanece obrigatório. Permissão de geolocalização limitada à origem do site no cabeçalho de hospedagem.
- Confirmação de esvaziamento do carrinho e limpeza de dados locais com diálogo de privacidade, sem apagar dados de outras aplicações.
- Sugestões do Cactchô por orçamento, surpresa e dúvidas frequentes; todas as recomendações abrem a personalização antes de adicionar.
- Arte de compartilhamento 1200 × 630 com metadados Open Graph e Twitter; URL absoluta configurável em build. Indexação geral segue desabilitada; robôs de compartilhamento Meta recebem exceção no robots.txt.

### Melhorado
- Busca indexada em memória, memoização dos cards com callbacks estáveis, atualização de scroll agrupada por frame, navegação por teclado, controles rotulados e áreas de toque. Armazenamento bloqueado não deve interromper o atendimento em memória.
- Preservados catálogo, preço, horário, endereço, Rive, interações da v0.8.1 e ausência de voz. Nenhuma dependência nova.

### Validação
- 28/28 testes automatizados aprovados. QA auxiliar em Chromium: fluxo completo de novas funcionalidades aprovado em 320×568, 390×844, 740×360, 768×1024 e 1280×800. Rive substituído por imagem estática, armazenamento em memória, GPS e clipboard simulados, navegação WhatsApp interceptada. Não houve envio real.
- Build Vite não concluído: dependências nativas Linux do Rollup/esbuild ausentes no cache. URL definitiva de publicação, preview real de compartilhamento, Web Share API, GPS, armazenamento e animações reais devem ser homologados. Sem auditoria formal de acessibilidade ou medição de desempenho.

## [0.8.1] - 2026-11-30

### Removido
- Síntese de voz e seus controles, avisos e estilos; o Cactchô permanece interativo por texto e animações.
- Mantidos os demais recursos da v0.8.0, catálogo e responsividade. Nenhuma dependência nova.

### Validação
- 18/18 testes automatizados aprovados. QA auxiliar em Chromium: fluxo completo aprovado em 320×568, 390×844, 768×1024 e 1280×800; em 740×360, conferido até a tela de agradecimento, com execução interrompida antes de concluir o teste de retorno/repetição. Nos fluxos completos, ausência de controles de voz e de chamadas de síntese confirmada. QA com imagem estática no lugar de Rive, armazenamento em memória e WhatsApp simulado. Build Vite e homologação real de animação/navegador não realizados nesta revisão. Nenhum pedido real enviado e nenhuma publicação realizada.

## [0.8.0] - 2026-11-30

### Adicionado
- Despedida personalizada após confirmação explícita do envio, com confetes, comemoração Rive e mensagens específicas de entrega/retirada, sem declarar aceitação pela loja.
- Frases nordestinas variadas por categoria; guia interativo com as oito categorias existentes; sugestões de acompanhamento opcionais, limitadas a uma por pedido durante a sessão.
- Reações ao toque do mascote, saudação de retorno e mensagens de datas especiais no fuso da Bahia.
- Síntese de voz opcional em português do Brasil, com botão de ativação/desativação, repetição e preferência por vozes locais; sem novo serviço externo contratado.
- Histórico opcional de último pedido, salvo no navegador mediante ação explícita; exclusão do histórico e repetição com preços e opções atuais, sem envio automático e sem reusar endereço, pagamento ou observações.
- Respeito à preferência por movimento reduzido nos novos efeitos visuais. Preservados catálogo, regras de entrega, localização, carrinho e layout da v0.7.2.

### Validação
- 18/18 testes automatizados aprovados. Fluxo exercitado em Chromium com QA auxiliar em 320×568, 390×844, 768×1024, 1280×800 e 740×360, incluindo guia, voz simulada, reação ao toque, sugestão, checkout, despedida, histórico e repetição. Rive, armazenamento, voz e navegação externa foram simulados; build Vite pendente por cache incompleto. Nenhuma publicação ou mensagem real realizada.

## [0.7.2] - 2026-11-30

### Corrigido
- Restauradas saudação automática, ajuda e confirmação de item adicionado em celulares e tablets, com as mesmas ações do computador.
- Balões acima da barra de pedidos, com fechamento acessível; saudação fecha automaticamente após 9 segundos, a confirmação de item permanece até o cliente escolher uma ação ou fechar.
- Removido aviso visual duplicado de item adicionado; o balão do mascote volta a ser o feedback principal.
- Saudação não interrompe personalização de produtos ou interação já iniciada; painel oculto enquanto a personalização estiver aberta.
- Rolagem vertical no conteúdo dos balões; seta do balão desktop fora da área rolável, sem barra horizontal.

### Validação
- 11/11 testes automatizados aprovados. Interface exercitada em Chromium a 320×568, 390×844, 768×1024, 1280×800 e 740×360: saudação, ajuda, adição de dois itens, continuar escolhendo, finalizar e revisão de delivery. Simulação com imagem estática no lugar do Rive e armazenamento em memória. Build Vite e Rive real não homologados neste ambiente.

## [0.7.1] - 2026-11-30

### Atualizado
- Removido o selo “A consultar” do cabeçalho; preservados o horário informativo de abertura e a confirmação pelo WhatsApp.
- Banner e informações da loja mais compactos em telas de até 820 px.
- Barra inferior móvel com quantidade, subtotal e acesso ao Cactchô; saudação automática desativada em telas pequenas, preservando a confirmação de envio.
- Categorias com rolagem horizontal, botões de toque maiores e retorno ao início do cardápio ao selecionar categoria.
- Personalização em folha inferior com rodapé de total e ação fixos; atendimento com área rolável, cabeçalho e fechamento acessíveis.
- Adaptação ao viewport visível e áreas seguras, sem foco automático nos campos em telas pequenas.
- Preservados catálogo, adicionais, regras de frete, endereço e link do Street View.

### Validação
- 11 testes automatizados aprovados; revisão de interface com bundle de QA auxiliar em 320×568, 390×844, 768×1024, 1280×800 e 740×360. A simulação substituiu o Rive e o armazenamento real. Build Vite, aparelho físico, Rive e links externos ainda precisam de homologação; sem publicação.

## [0.7.0] - 2026-11-30

### Adicionado e atualizado
- Xodó do Sertão corrigido para R$ 18,00; revalidação do preço dos carrinhos antigos.
- Sem horário fixo de fechamento ou bloqueio temporal de envio; disponibilidade a consultar.
- Delivery e retirada no atendimento do Cactchô, com endereço e revisão de dados.
- Frete a consultar e total final a confirmar no delivery, inclusive para pagamentos em dinheiro.
- Novo formato de mensagem para WhatsApp, com categoria dos itens, personalizações e forma de recebimento.
- Busca global por nome, categoria e ingrediente, ignorando acentos e pontuação.
- Links para a fachada no Street View, com endereço atualizado para Travessa Padre Jacobino, 188 (referência mantida ao Colégio Eliel).
- Testes automatizados de catálogo, checkout, busca e mensagem; comando `npm test`.

### Validação pendente
- Build Vite e teste de interface no navegador; abertura do panorama do Street View em navegador. Sem publicação.

## [0.6.2] - 2026-11-30

### Atualizado
- Cardápio de hambúrgueres, cachorros-quentes, cuscuzes, tapiocas, batatas e bebidas conforme seis folhas recebidas.
- 11 produtos novos, totalizando 58 produtos em 8 categorias.
- Ingredientes, opções de retirada e adicionais das categorias com novas informações.
- Carrinhos persistidos revalidados com os preços e opções disponíveis, com aviso ao cliente quando necessário.
- Pastéis e tapiocas doces preservados; adicionais anteriores dos cachorros-quentes mantidos, aguardando confirmação.
- Xodó do Sertão registrado provisoriamente a R$ 17,00 pela leitura da anotação; confirmar antes de publicar.

## [0.6.1] - 2026-10-05

### Adicionado
- Favicon oficial do Cactchô para navegador e iOS.
- Hero responsivo AVIF/WebP.
- Fallback visual do Cactchô em caso de falha do Rive.
- CSP, HSTS e COOP nos headers do Cloudflare Pages.

### Melhorado
- Contraste dos botões do Cactchô para acessibilidade.
- Carregamento inicial com code splitting do Cactchô/Rive e ProductModal.
- Preload e cache da imagem principal.
- Proteção contra processamento repetido do mesmo evento do Cactchô.

## [0.6.0-final-candidate] - 2026-10-02

### Ajustado
- Desativada a animação de boca (`is_talking`) por decisão visual.
- Balões continuam representando a fala do Cactchô.
- Demais estados e funcionalidades da Etapa 8 preservados.

## [0.6.0-etapa8] - 2026-10-02

### Adicionado
- Modo compacto do Cactchô durante a navegação.
- Uso dos inputs `is_talking`, `is_thinking` e `is_closed`.
- Progresso `Pedido → Dados → Pagamento → Revisão`.
- Retomada persistente do atendimento.
- Estado de loja fechada com pedido preservado.
- Confirmação `Conseguiu enviar seu pedido?`.
- Limpeza do pedido somente após `Sim, enviei`.
- Destaque discreto no produto recém-adicionado.
- Transição entre categorias e animação do contador do pedido.
- Melhorias de acessibilidade e foco.
- Configuração futura de Cloudflare (`_headers` e `_redirects`).

### Performance
- PNG grande não utilizado removido.
- Hero WebP pré-carregado e priorizado.

### SEO
- Metadados sociais básicos adicionados.
- `noindex,nofollow` mantido na versão paralela.

## [0.6.0-etapa7] - 2026-10-02

### Corrigido
- Campos do Cactchô usam 16 px no mobile para impedir o zoom automático do Safari/iPhone.

### Adicionado
- Cactchô passa a gerenciar quantidade, edição e remoção dos itens.
- Botão `Pedido` do cabeçalho abre diretamente o pedido no Cactchô.
- Feedback do Cactchô após editar um produto.
- Estado de pedido vazio dentro do assistente.

### Removido
- Drawer visual tradicional de carrinho.
- Interface duplicada de gerenciamento do pedido.

### Preservado
- Estado técnico/persistência do carrinho.
- ProductModal para personalização.
- preços, horários, pagamentos e WhatsApp.

## [0.6.0-etapa6] - 2026-10-02

### Adicionado
- Finalização guiada do Cactchô: nome, pagamento, troco, observação, revisão e WhatsApp.
- `cart_count` sincronizado com a State Machine.
- `trigger_success` na confirmação dos dados.
- Persistência dos dados guiados no mesmo estado do checkout tradicional.

### Ajustado
- Removido o toast redundante de “produto adicionado ao pedido”.
- O Cactchô passa a ser o feedback principal ao adicionar produto.
- WhatsApp continua exigindo ação explícita do usuário.

## [0.6.0-etapa5] - 2026-10-02

### Corrigido
- Carrinho e modal agora ficam acima do cabeçalho sticky em desktop e mobile.
- Sombra inferior incorporada ao Rive ocultada com recorte mínimo do canvas.

### Adicionado
- Resumo real do carrinho no balão do Cactchô.
- Pergunta `Tudo certo?`.
- `Quero alterar` abre o carrinho na área dos itens.
- `Sim, continuar` abre o carrinho já na área de dados e pagamento.
- `trigger_point` ao iniciar o resumo guiado.

## [0.6.0-etapa4] - 2026-10-02

### Adicionado
- Reação `happy` ao adicionar um novo produto.
- Balão “Boa escolha!” com o nome real do produto.
- Ações `Continuar escolhendo` e `Finalizar`.
- `Finalizar` abre o carrinho tradicional.

### Ajustado
- Reforçada a remoção de sombra CSS do mascote e do canvas.
- Nenhuma regra de preço, carrinho ou WhatsApp foi alterada.

## [0.6.0-etapa3] - 2026-10-02

### Adicionado
- Saudação dinâmica do Cactchô conforme `America/Bahia`.
- Balão responsivo com apresentação do mascote.
- Ações `Quero ajuda` e `Vou escolher`.
- Reabertura do balão ao tocar/clicar no Cactchô.
- Fechamento manual e recolhimento automático.
- Fluxo ainda isolado do carrinho e do checkout.

## [0.6.0-etapa2.1] - 2026-10-02

### Ajustado
- Substituído o arquivo `cactcho.riv` pela versão corrigida do `wave`.
- Mantido o mesmo código React da Etapa 2.
- Nenhuma regra do site foi alterada.

## [0.6.0-etapa2] - 2026-10-02

### Adicionado
- Primeiro evento real do Cactchô: `trigger_wave` ao entrar no site.
- Aceno automático após cerca de 700 ms.
- Proteção para não disparar o aceno repetidamente durante o mesmo carregamento.
- Respeito a `prefers-reduced-motion`.
- Nenhuma integração com carrinho ou checkout nesta etapa.

## [0.6.0-etapa1.4] - 2026-10-02

### Ajustado
- Correção exclusiva para celular do Cactchô.
- Personagem totalmente dentro da tela para evitar corte do braço.
- Mascote acima da barra de categorias e abaixo do cabeçalho principal.
- Tamanho mobile levemente reduzido.
- Desktop preservado sem alterações.

## [0.6.0-etapa1.1] - 2026-10-02

### Ajustado
- Cactchô reduzido para ficar mais discreto.
- Removida a sombra CSS do mascote.
- Removida a sombra oval artificial sob o personagem.
- Refinado tamanho responsivo para tablet e celular.
- Nenhuma lógica do site foi alterada.

## [0.6.0] - 2026-10-02

### Experimental — Cactchô / Etapa 1
- Adicionado o arquivo Rive oficial do Cactchô em `public/rive/cactcho.riv`.
- Adicionado `CactchoMascot.jsx` para renderização isolada do mascote.
- Integração inicial com `@rive-app/react-canvas`.
- Posicionamento responsivo no canto inferior direito.
- Suporte a preferência de movimento reduzido.
- Falha de carregamento do mascote não bloqueia o cardápio.
- Carrinho, checkout, horários, produtos e WhatsApp permanecem inalterados.

## [0.5.5] - 2026-10-01

### Em teste
- Refinamento exclusivamente mobile.
- Cabeçalho sticky ligeiramente mais compacto no celular.
- Hero reduzido em altura para evitar espaço vazio excessivo.
- Título do hero levemente reduzido para melhorar equilíbrio visual.
- Imagem reposicionada no mobile para reduzir a sobreposição da marca da foto com o texto.
- Cards de Retirada e Pagamento mais compactos.
- Contraste reforçado apenas no mobile.
- Desktop preservado sem alterações.

## [0.5.4] - 2026-10-01

### Em teste
- Reposicionada exclusivamente a imagem de fundo do hero para exibir melhor o nome “CACTUS” presente na arte original.
- Nenhum outro elemento visual, estrutural ou funcional foi alterado.

## [0.5.3] - 2026-10-01

### Em teste
- Cabeçalho transformado em navegação sticky que acompanha a rolagem.
- Carrinho permanece acessível no cabeçalho em desktop e mobile.
- Navegação de categorias passa a ficar fixa logo abaixo do cabeçalho.
- Removido o botão flutuante duplicado de “Meu pedido” no mobile.
- Removidas repetições de status, marca e instruções no hero.
- Hero simplificado para “É sabor. É Cactus!” e uma única orientação de compra.
- Blocos inferiores do hero reduzidos para Retirada e Pagamento.
- Cabeçalho do cardápio simplificado para evitar repetição de instruções.
- Corrigido seletor CSS duplicado na regra responsiva de produtos.
- Nenhuma regra funcional do pedido foi alterada.

## [0.5.2] - 2026-10-01

### Em teste
- Hero redesenhado para usar a imagem oficial como fundo integrado, sem moldura.
- Gradientes e sobreposição aplicados para preservar legibilidade.
- Layout responsivo refinado para desktop, tablet e mobile.
- Imagem convertida para WebP para reduzir peso.
- Nenhuma regra funcional alterada.

## [Unreleased] — Refinamento visual v0.5.1 em teste

### Visual
- Hero atualizado para usar a arte original aprovada da Cactus Burguer, sem recriação artificial.
- Cabeçalho reorganizado com marca compacta, status da loja e acesso ao carrinho.
- Texto principal simplificado para evitar repetição excessiva de Cactus, pedido, retirada e WhatsApp.
- Imagem principal preserva a proporção original e recebe apenas acabamento de integração com o fundo escuro.
- Responsividade do hero revisada para desktop, tablet e celular.

### Processo
- Alterações mantidas em versão separada de teste.
- Nenhum push/deploy desta versão foi realizado.
- A lógica de carrinho, horário, personalização, pagamentos e WhatsApp não foi alterada nesta etapa.

## [0.3.1-test] - 2026-09-23

### Teste local
- Adicionado modo temporário `?testOpen=1` para simular loja aberta somente em `npm run dev`.
- O override é bloqueado em build, preview e produção por `import.meta.env.DEV`.
- Criado `docs/TESTE-HORARIO-ABERTO.md` com procedimento de validação.
- Este código deve ser removido antes do primeiro commit público.

## [0.3.0] - 2026-09-23

### Documentação
- Criado `docs/PRD.md` com requisitos funcionais, não funcionais, regras de negócio, escopo e critérios da v1.0.0.
- Criado `docs/REQUISITOS-TECNICOS.md` com stack, runtime, restrições, persistência, build e deploy planejado.
- Criado `docs/FLUXO-DA-APLICACAO.md` com fluxos do pedido, personalização, horário, persistência e erros.
- Criado `docs/UI-UX.md` com design system, breakpoints, acessibilidade e estados de interface.
- Criado `docs/MODELO-DE-DADOS.md` documentando loja, categorias, produtos, carrinho, cliente e localStorage.
- Criado `docs/PLANO-DE-IMPLEMENTACAO.md` com fases, gates e status do projeto.
- Criados `docs/SEGURANCA.md`, `docs/SEO.md` e `docs/PERFORMANCE.md` para formalizar os gates pré-release.
- README atualizado com índice de documentação e status real do projeto.
- `TESTES.md` passou a utilizar IDs de casos de teste e matriz de rastreabilidade.

### Processo
- Formalizado o padrão de requisitos `RF`, `RNF`, `RN` e casos de teste `CT`.
- Mantida a regra de não publicar no GitHub/Cloudflare antes do gate local.

### Código
- Nenhuma regra funcional alterada nesta versão; atualização focada em planejamento, rastreabilidade e documentação.

### Validado
- `npm run build` concluído sem erros.
- `npm run preview` aberto e regressão curta aprovada.

## [0.2.0] - 2026-09-23

### Alterado
- Numeração visual dos cards corrigida para o padrão `CACTUS / 01`, `CACTUS / 02`, `CACTUS / 03`... dentro de cada categoria.
- Registro dos testes mobile atualizado após aprovação em viewport de celular.

### Validado
- Navegação horizontal de categorias no mobile.
- Cards responsivos em uma coluna.
- Botão fixo “Meu pedido” com contador.
- Botão “Voltar ao topo”.
- Modais e carrinho em tela estreita.
- Ausência de rolagem horizontal indevida e erros no Console, conforme teste manual do usuário.

## [0.1.0] - 2026-09-23

### Adicionado
- Estrutura inicial React + Vite.
- Cardápio completo separado em `src/data/menu.js`.
- Categorias horizontais e navegação sticky.
- Personalização por produto.
- Retirada de ingredientes compatíveis.
- Adicionais por categoria/produto.
- Carrinho persistente com localStorage.
- Edição de itens já adicionados.
- Controles de quantidade e remoção.
- Pagamentos Pix, Cartão e Dinheiro.
- Campo de troco condicional.
- Status de funcionamento das 8h às 21h em `America/Bahia`.
- Bloqueio de envio fora do horário sem apagar o carrinho.
- Geração estruturada da mensagem do WhatsApp.
- Botão “Meu pedido” fixo no celular.
- Botão “Voltar ao topo”.
- Base documental do projeto.
- Validação sintática dos arquivos JS/JSX concluída sem erros.

### Observação
- Assets visuais oficiais ainda não foram adicionados.
- `robots.txt` e meta robots bloqueiam indexação enquanto esta cópia estiver em desenvolvimento.
