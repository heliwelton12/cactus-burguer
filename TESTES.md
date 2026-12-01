# Validação v1.0.3

- 54 testes Node aprovados (49 anteriores e 5 novos).
- Os novos testes cobrem URL de texto e conversa sem texto, suporte a ClipboardItem, gravação do PNG, indisponibilidade ou recusa de permissão e tipo de arquivo inválido.
- Chromium auxiliar aprovado em 390x844, 320x568 e 1280x800: PNG e download reais, clipboard/WhatsApp/Web Share/armazenamento simulados, Rive estático.
- Homologação real pendente: Vite, Rive, Safari/Android, WhatsApp e colagem de PNG em contexto HTTPS.
- Não houve publicação ou envio real de pedido.

# Homologação v1.0.0

- [x] 37 testes automatizados (Node)
- [x] Sintaxe de JS/JSX
- [x] Fluxos completos simulados em 390×844 e 1280×800, incluindo offline/online
- [x] Página 404 estática em três tamanhos, incluindo navegação por teclado (status HTTP real pendente)
- [ ] `npm ci` e build real no computador; cache deste ambiente não contém todas as dependências
- [ ] Rive real carregado via WASM local, CSP, GPS, cópia e compartilhamento em HTTPS no iPhone/Android
- [ ] Resposta real 404, cabeçalhos HTTP, sitemap e Open Graph na URL definitiva
- [ ] Lighthouse, zoom, teclado e leitor de tela; auditoria npm com rede

Detalhes e checklist: [V1.0.0](docs/V1.0.0.md), [DEPLOY](docs/DEPLOY.md).

---

# Registro de Testes — Cactus Burguer

## Validação da v0.9.0

- `npm test`: 28/28 aprovados (18 anteriores e 10 adicionais em `tests/experience.test.mjs`).
- QA auxiliar Chromium em 320×568, 390×844, 740×360, 768×1024 e 1280×800: favoritos, link, guia, orçamento, surpresa, FAQ, GPS simulado negado e autorizado, remoção e colagem de link, referência, cópia, mensagem WhatsApp interceptada, agradecimento, histórico, repetição, confirmação de esvaziamento e privacidade. Conferidos limites dos painéis e ausência de overflow horizontal; sem erros JavaScript nos fluxos aprovados.
- QA por bundle auxiliar, imagem estática no lugar do Rive, armazenamento em memória e APIs do navegador simuladas; não comprova comportamento real de permissões, clipboard, compartilhamento nativo ou animações. `npm run build` não pôde ser concluído neste ambiente: binários nativos Linux ausentes. Nenhum pedido enviado e nenhuma publicação realizada.
- Roteiro: `docs/V0.9.0.md`.

## Validação da v0.8.1

- 18/18 testes automatizados aprovados. QA auxiliar em Chromium: fluxo completo aprovado em 320×568, 390×844, 768×1024 e 1280×800; em 740×360, conferido até a tela de agradecimento, com execução interrompida antes de concluir o teste de retorno/repetição. Nos fluxos completos, ausência de controles de voz e de chamadas de síntese confirmada. QA com imagem estática no lugar de Rive, armazenamento em memória e WhatsApp simulado. Build Vite e homologação real de animação/navegador não realizados nesta revisão. Nenhum pedido real enviado e nenhuma publicação realizada.
- Roteiro atual: `docs/V0.8.1.md`. Registros anteriores são históricos.

## Validação da v0.8.0

- `npm test`: 18/18 aprovados (11 testes anteriores e 7 novos sobre frases, recomendações, calendário, privacidade, repetição e armazenamento).
- QA auxiliar em Chromium: aprovado em 320×568, 390×844, 768×1024, 1280×800 e 740×360. Exercitados guia, ativação/desativação e repetição da voz simulada, reação ao toque, sugestão aceita/recusada, checkout de entrega/retirada, confirmação de envio, despedida, salvamento opcional, nova visita e repetição. Conferidos limites do painel e ausência de overflow horizontal.
- O QA foi executado com bundle auxiliar, React do projeto anterior, imagem estática do mascote, armazenamento em memória e mocks para voz e WhatsApp. Não comprova áudio/Rive/persistência/navegação externa reais.
- `npm ci --offline` não concluiu por dependências ausentes no cache. Build Vite e homologação no iOS/Android/desktop pendentes. Sem publicação nem envio real de pedidos.
- Roteiro atual: `docs/V0.8.0.md`. Registros anteriores são históricos.

## Validação da v0.7.1

- `npm test`: 11/11 testes de catálogo, carrinho, busca, horário, checkout, WhatsApp e configuração Maps aprovados.
- QA de interface em Chromium com bundle auxiliar e assets incorporados: busca, abertura da personalização, inclusão no carrinho, entrega, preenchimento do endereço e revisão exercitados em 320×568, 390×844, 768×1024, 1280×800 e 740×360, sem overflow horizontal da página.
- O QA auxiliar usou React do projeto original, um armazenamento em memória e uma imagem estática em vez de Rive. Não é um build de produção e não valida persistência em navegador, animação, teclado virtual real ou navegação externa.
- Build Vite e homologação em Android/iOS/desktop com dependências instaladas: pendentes. Não houve publicação ou envio real de pedidos.
- Roteiro atual: `docs/V0.7.1.md`.

## Validação da v0.7.0 (histórico)

- `npm test`: 11/11 testes aprovados em Node.js 22, inclusive após atualização do endereço e do link Street View. O panorama não foi aberto em navegador neste teste.
- Análise sintática dos arquivos JS, JSX e MJS: aprovada.
- `npm ci --offline`: falhou por dependências indisponíveis no cache; tentativa online excedeu o limite de execução.
- Tentativa de QA de interface com React e Rive do ZIP original: navegação local bloqueada pelo ambiente (`ERR_BLOCKED_BY_ADMINISTRATOR`). Não houve validação visual.
- Build Vite e testes reais de interface/WhatsApp: pendentes. Nenhuma mensagem real foi enviada.
- Roteiro de homologação: `docs/V0.7.0.md`. Os registros abaixo são históricos das versões anteriores e não certificam a versão atual.

## Convenção

- ⬜ Não testado
- ✅ Aprovado
- ❌ Reprovado
- ⚠️ Aprovado com observação

## Identificação

A partir da v0.3.0, os testes usam IDs `CT-###` e podem apontar para requisitos do `docs/PRD.md`.

## Testes funcionais e locais

| ID | Relacionado | Teste | Status | Observação |
|---|---|---|---|---|
| CT-001 | RNF-006 | Validação sintática JS/JSX | ✅ | Sem erro de sintaxe na base inicial |
| CT-002 | RNF-007 | `npm install` | ✅ | Dependências instaladas; aplicação iniciou localmente |
| CT-003 | RF-001, RF-002 | `npm run dev` / abrir desktop | ✅ | Vite iniciado e interface carregada corretamente |
| CT-004 | RNF-001, RNF-002 | Abrir cardápio no mobile | ✅ | Testado em viewport 400 × 692 no DevTools |
| CT-005 | RF-001, RF-016 | Trocar entre todas as categorias | ✅ | Navegação horizontal funcionando no mobile |
| CT-006 | RF-005 | Adicionar produto sem personalização | ✅ | Misto adicionado corretamente |
| CT-007 | RF-003, RF-005 | Adicionar produto com retirada | ✅ | Hambúrguer testado sem tomate e maionese |
| CT-008 | RF-004, RF-005, RF-012 | Adicionar produto com adicional | ✅ | Pastel Italiano testado com Cheddar |
| CT-009 | RF-008 | Editar produto no carrinho | ✅ | Personalização alterada sem remover/recriar manualmente |
| CT-010 | RF-006, RF-012 | Aumentar/diminuir quantidade | ✅ | Controles +/− funcionando |
| CT-011 | RF-007 | Remover item | ✅ | Remoção funcionando corretamente |
| CT-012 | RF-009 | F5 e manter carrinho | ✅ | Carrinho persistiu após recarregar |
| CT-013 | RF-010, RF-011 | Pagamento Pix | ✅ | Campo de troco oculto |
| CT-014 | RF-010, RF-011 | Pagamento Cartão | ✅ | Campo de troco oculto |
| CT-015 | RF-010, RF-011, RN-005 | Pagamento Dinheiro | ✅ | Campo “Troco para quanto?” exibido |
| CT-016 | RF-013, RN-002, RN-003 | Indicador FECHADO | ✅ | Em 23/09/2026 às 22:14 mostrou `FECHADO` |
| CT-017 | RF-014, RN-003 | Enviar fora do horário | ✅ | WhatsApp bloqueado e carrinho preservado |
| CT-018 | RF-016 | Botão Meu pedido no mobile | ✅ | Acessível e com contador |
| CT-019 | RF-016 | Voltar ao topo | ✅ | Confirmado no teste mobile |
| CT-020 | RNF-002 | Ausência de overflow horizontal | ✅ | Usuário confirmou no teste mobile |
| CT-021 | RNF-003 | Console sem erros críticos | ✅ | Usuário confirmou console sem erros |
| CT-022 | RF-015 | Conferir texto completo da mensagem WhatsApp | ⬜ | Validar itens, retirada, adicionais, pagamento, troco, observação e total |
| CT-023 | RF-013, RF-015 | Enviar pedido em horário aberto | ⬜ | Teste controlado disponível via `?testOpen=1` apenas em `npm run dev`; validar antes do GitHub |
| CT-024 | RF-017 | Nome vazio no envio | ⬜ | Deve mostrar feedback e preservar estado |
| CT-025 | RF-017 | Troco inválido | ⬜ | Deve bloquear e informar valor inválido |
| CT-026 | RNF-003 | Navegação somente por teclado | ⬜ | Tab, foco, fechar modais e ações críticas |
| CT-027 | RNF-003 | Zoom 200% | ⬜ | Não pode perder função crítica |
| CT-028 | RNF-004 | `npm run build` | ✅ | Build de produção concluído sem erros |
| CT-029 | RNF-004 | `npm run preview` + regressão | ✅ | Preview abriu corretamente e regressão curta foi aprovada |
| CT-030 | RNF-005 | `npm audit` analisado | ⬜ | Registrar achados antes da release |
| CT-031 | RNF-004 | Lighthouse/PageSpeed mobile | ⬜ | Executar na produção Cloudflare |
| CT-032 | RNF-004 | Lighthouse/PageSpeed desktop | ⬜ | Executar na produção Cloudflare |

## Refinamento visual v0.2.0+

| ID | Teste | Status | Observação |
|---|---|---|---|
| CT-033 | Numeração visual dos produtos | ✅ | `CACTUS / 01`, `02`, `03`... por categoria |
| CT-034 | Assets oficiais | ⬜ | Logo/favicon/imagens ainda precisam de revisão |
| CT-035 | Regressão visual lado a lado | ⬜ | Executar antes da v1.0.0 |

## Matriz de rastreabilidade crítica

| Requisito | Testes principais |
|---|---|
| RF-001 / RF-002 | CT-003, CT-005 |
| RF-003 / RF-004 / RF-005 | CT-006, CT-007, CT-008 |
| RF-006 / RF-007 / RF-008 | CT-009, CT-010, CT-011 |
| RF-009 | CT-012 |
| RF-010 / RF-011 | CT-013, CT-014, CT-015 |
| RF-012 | CT-008, CT-010, CT-022 |
| RF-013 / RF-014 | CT-016, CT-017, CT-023 |
| RF-015 | CT-022, CT-023 |
| RF-016 | CT-004, CT-005, CT-018, CT-019, CT-020 |
| RF-017 | CT-024, CT-025 |

## Gate antes do GitHub/Cloudflare

O primeiro push de release só é aprovado quando, no mínimo:

- CT-028 (`npm run build`) = ✅;
- CT-029 (`npm run preview`) = ✅;
- CT-022 (mensagem WhatsApp) = ✅;
- CT-023 (horário aberto) = ✅ ou houver método de teste controlado documentado;
- regressão crítica continuar sem erros;
- documentação estiver atualizada.

## Gate antes da v1.0.0

Além do gate acima:

- acessibilidade crítica aprovada;
- segurança revisada;
- SEO decidido conforme URL oficial;
- PageSpeed/Lighthouse registrado;
- regressão na URL de produção aprovada;
- CHANGELOG e README coerentes com a release.

## v0.5.3 — Refinamento de navegação (pendente de validação)

| Teste | Status | Observação |
|---|---|---|
| Cabeçalho sticky no desktop | ⬜ | Deve acompanhar a rolagem |
| Cabeçalho sticky em 400 × 692 | ⬜ | Marca, status e Pedido devem continuar acessíveis |
| Categorias sticky abaixo do cabeçalho | ⬜ | Não pode haver sobreposição |
| Carrinho pelo cabeçalho | ⬜ | Abrir em qualquer posição da página |
| Ausência de botão Pedido duplicado no mobile | ⬜ | Apenas o cabeçalho deve manter a ação |
| CTA Explorar cardápio com offset correto | ⬜ | Título não deve ficar escondido |
| Regressão visual desktop/mobile | ⬜ | |

## v0.6.0 — Cactchô / Etapa 1 (pendente de validação)

| Teste | Status | Observação |
|---|---|---|
| Carregamento do `.riv` | ⬜ | `public/rive/cactcho.riv` |
| Renderização desktop | ⬜ | canto inferior direito |
| Renderização mobile 400×692 | ⬜ | sem cobrir ações essenciais |
| Animação base / State Machine | ⬜ | `CactchoController` |
| Cabeçalho e categorias sticky | ⬜ | regressão |
| Carrinho e personalização | ⬜ | regressão |
| Console sem erros | ⬜ | |
| `npm run build` | ⬜ | |
| `npm run preview` | ⬜ | |

## v0.6.0 — Cactchô Etapa 2 (pendente)

| Teste | Status | Observação |
|---|---|---|
| `trigger_wave` dispara após entrada | ⬜ | Aproximadamente 700 ms após carregar |
| Aceno usa o braço correto | ⬜ | Validar visualmente |
| Mão/pose do aceno natural | ⬜ | Se necessário, corrigir no Rive |
| Retorno para `idle` | ⬜ | Não pode ficar preso em `wave` |
| Piscar continua funcionando | ⬜ | |
| Desktop preservado | ⬜ | Tamanho/posição sem mudança |
| Mobile preservado | ⬜ | Tamanho/posição sem mudança |
| Console sem erros | ⬜ | |

## v0.6.0 — Cactchô Etapa 3 (pendente)

| Teste | Status | Observação |
|---|---|---|
| Saudação por `America/Bahia` | ⬜ | Bom dia/tarde/noite |
| Balão aparece após entrada | ⬜ | Sincronizado visualmente com o wave |
| `Quero ajuda` | ⬜ | Exibe orientação curta |
| `Vou escolher` | ⬜ | Recolhe o balão |
| Fechar no X | ⬜ | |
| Reabrir tocando no Cactchô | ⬜ | |
| Recolhimento automático | ⬜ | Após alguns segundos sem interação |
| Desktop | ⬜ | Não deve atrapalhar o cardápio |
| iPhone | ⬜ | Não deve cobrir controles essenciais |
| Wave/idle preservados | ⬜ | |

## v0.6.0 — Cactchô Etapa 4 (pendente)

| Teste | Status | Observação |
|---|---|---|
| Produto novo dispara `trigger_happy` | ⬜ | |
| “Boa escolha!” aparece | ⬜ | |
| Nome do produto correto | ⬜ | |
| Continuar escolhendo | ⬜ | Fecha o balão |
| Finalizar | ⬜ | Abre carrinho tradicional |
| Editar item não dispara evento de novo produto | ⬜ | |
| Mascote sem sombra artificial | ⬜ | |
| Desktop | ⬜ | |
| iPhone | ⬜ | |
| Console sem erros | ⬜ | |

## v0.6.0 — Cactchô Etapa 5 (pendente)

| Teste | Status | Observação |
|---|---|---|
| Sombra inferior do Cactchô não aparece | ⬜ | Conferir pés no desktop/mobile |
| Pés não ficaram visualmente cortados | ⬜ | Recorte deve ser mínimo |
| Carrinho acima do header no desktop | ⬜ | |
| Carrinho acima do header no iPhone | ⬜ | |
| Modal de produto acima do header | ⬜ | |
| Finalizar mostra resumo real | ⬜ | |
| Quantidades corretas no resumo | ⬜ | |
| Remoções/adicionais corretos | ⬜ | |
| Total correto | ⬜ | |
| `Tudo certo?` aparece | ⬜ | |
| Quero alterar abre topo do carrinho | ⬜ | |
| Sim, continuar abre checkout | ⬜ | |
| Console sem erros | ⬜ | |

## v0.6.0 — Cactchô Etapa 6 (pendente)

| Teste | Status | Observação |
|---|---|---|
| Toast de item adicionado removido | ⬜ | Cactchô é o feedback |
| Nome obrigatório | ⬜ | |
| Pix | ⬜ | |
| Cartão | ⬜ | |
| Dinheiro sem troco | ⬜ | |
| Dinheiro com troco | ⬜ | |
| Observação opcional | ⬜ | |
| Revisão dos dados | ⬜ | |
| Dados persistem no checkout tradicional | ⬜ | |
| `cart_count` atualizado | ⬜ | |
| `trigger_success` | ⬜ | |
| Enviar no WhatsApp exige clique/toque | ⬜ | |
| Loja fechada bloqueia envio e preserva carrinho | ⬜ | |
| Desktop | ⬜ | |
| iPhone | ⬜ | |
| Console sem erros | ⬜ | |

## v0.6.0 — Cactchô Etapa 7 (pendente)

| Teste | Status | Observação |
|---|---|---|
| iPhone sem zoom ao focar input | ⬜ | Fonte mobile >= 16 px |
| Pedido do header abre Cactchô | ⬜ | |
| Aumentar quantidade | ⬜ | |
| Diminuir quantidade | ⬜ | |
| Remover item | ⬜ | |
| Editar item | ⬜ | Abre ProductModal |
| Salvar edição volta ao resumo | ⬜ | |
| Total recalculado | ⬜ | |
| Pedido vazio | ⬜ | |
| Checkout guiado | ⬜ | |
| Persistência após F5 | ⬜ | |
| Desktop | ⬜ | |
| iPhone | ⬜ | |
| Console sem erros | ⬜ | |

## v0.6.0 — Cactchô Etapa 8 (pendente de regressão)

| Teste | Status | Observação |
|---|---|---|
| Modo compacto ao rolar | ⬜ | Reabre ao tocar |
| `is_talking` | ⬜ | |
| `is_thinking` | ⬜ | |
| `is_closed` | ⬜ | |
| Progresso do atendimento | ⬜ | Pedido/Dados/Pagamento/Revisão |
| Retomar após fechar balão | ⬜ | |
| Retomar após F5 | ⬜ | Com pedido ativo |
| Loja fechada preserva pedido | ⬜ | |
| Produto recém-adicionado destacado | ⬜ | |
| Troca de categoria suave | ⬜ | |
| Contador Pedido reage | ⬜ | |
| Abrir WhatsApp não limpa pedido | ⬜ | |
| `Ainda não` preserva pedido | ⬜ | |
| `Sim, enviei` limpa pedido | ⬜ | |
| Escape no Cactchô | ⬜ | |
| Escape + trap de foco no ProductModal | ⬜ | |
| Reduced motion | ⬜ | |
| iPhone | ⬜ | |
| Desktop | ⬜ | |
| Console sem erros | ⬜ | |
| Build | ⬜ | |
| Preview | ⬜ | |


### Validação técnica da Etapa 8
- ✅ Sintaxe JS/JSX validada com TypeScript.
- ⏳ Instalação de dependências/build não concluídos neste ambiente por limite de tempo; validar localmente com `npm install`, `npm run build` e `npm run preview`.

## v0.6.1 — acabamento pré-deploy

- [ ] favicon aparece na aba sem cache antigo;
- [ ] hero mantém o mesmo enquadramento desktop;
- [ ] hero mantém o mesmo enquadramento iPhone;
- [ ] Cactchô aparece após carregamento inicial;
- [ ] saudação automática funciona;
- [ ] botão Pedido abre o Cactchô mesmo se tocado cedo;
- [ ] adicionar item dispara feedback do Cactchô;
- [ ] editar/remover/quantidade;
- [ ] ProductModal abre normalmente após lazy load;
- [ ] fallback estático mantém atendimento caso Rive falhe;
- [ ] contraste do botão do Cactchô aprovado no Lighthouse;
- [ ] CSP não bloqueia Rive, imagens ou scripts;
- [ ] WhatsApp abre somente por ação do usuário;
- [ ] build;
- [ ] preview;
- [ ] PC;
- [ ] iPhone;
- [ ] PageSpeed/Lighthouse pós-deploy.


## Revisão 0.7.2

11/11 testes automatizados aprovados. Simulação Chromium em 320×568, 390×844, 768×1024, 1280×800 e 740×360, com saudação automática, ajuda, duas adições de produtos, continuar escolhendo, finalizar e revisão de delivery. Sem overflow horizontal no conteúdo dos balões de saudação e confirmação. Rive e armazenamento substituídos apenas na simulação; build oficial e aparelho físico pendentes. Ver docs/V0.7.2.md.
