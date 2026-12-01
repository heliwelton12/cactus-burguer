<div align="center">

# Cactus Burguer

### Cardápio digital com personalização, carrinho e pedidos pelo WhatsApp

Projeto em código independente, desenvolvido com React + Vite e preparado para versionamento no GitHub e publicação via Cloudflare Pages.

> Esta aplicação **não depende do ChatGPT Sites**. O site atualmente usado pela lanchonete e seu QR Code permanecem separados e intocados enquanto não houver decisão explícita de migração.

</div>

---

## Status

**v1.0.3 — Pedido direto e comanda digital.** Versão acumulada com as melhorias 1.0.1 e 1.0.2, hospedagem no Cloudflare Pages, sem voz. Endereço oficial: https://cactusburguer.pages.dev.

- Cactchô com presença dinâmica no celular e até três acompanhamentos opcionais por pedido.
- Comanda PNG gerada localmente, mesmo código do texto, sem frete na retirada.
- Envio em texto direto para a loja como opção principal. Cópia e compartilhamento de PNG como alternativas, com abertura direta do contato para colar ou anexar manualmente.
- Consulte [ATUALIZACAO-V1.0.3.md](ATUALIZACAO-V1.0.3.md) para instalar, testar e republicar.

Catálogo com 58 produtos em 8 categorias; Xodó do Sertão a R$ 18,00. Mantidos X-Da Casa, pastéis, tapiocas doces e adicionais dos cachorros-quentes conforme confirmação do cliente.

- Funcionamento anunciado a partir das 8h; não há bloqueio por horário nem indicador artificial de aberto/fechado. O cabeçalho informa “Pedidos pelo WhatsApp”.
- Em telas de até 820 px, carrinho inferior com subtotal, Cactchô junto à barra, banner compacto e atendimento/personalização com área rolável.
- Saudação automática, ajuda e confirmação de produtos disponíveis também no celular. Balões sem rolagem horizontal, preservando a barra inferior.
- Solicitações de pedidos a qualquer horário, sujeitas à confirmação pelo WhatsApp.
- Delivery com endereço, taxa a consultar e total final a confirmar; retirada com total conhecido.
- Busca por nome, categoria ou ingrediente, sem distinção de acentos.
- Link do Street View fornecido para a fachada da loja na Travessa Padre Jacobino, 188, mantendo a referência ao Colégio Eliel.
- Carrinho e rascunho do atendimento salvos no navegador; confirmação do envio antes de limpar o pedido.

- Tela de agradecimento após confirmação de envio pelo cliente, com confetes, animação Rive e mensagens para entrega ou retirada.
- Guia interativo com oito categorias; sugestões de acompanhamentos opcionais, uma vez por pedido, com preços do catálogo.
- Reação do mascote ao toque, frases nordestinas variadas, saudação de retorno e mensagens nas datas especiais configuradas.
- Atendimento exclusivamente por texto e animações. A síntese de voz e os controles de áudio foram removidos por decisão do cliente.
- Último pedido salvo somente mediante escolha explícita na despedida. Histórico local com itens, quantidades, personalizações estruturadas e primeiro nome; sem endereço, pagamento ou observações. Repetição revalida o catálogo e não envia automaticamente.

- Favoritos persistidos no dispositivo, com filtro próprio e busca; links individuais abrem a personalização do produto.
- Referência do pedido gerada localmente, mantida no rascunho, na revisão, na mensagem copiada, no WhatsApp e na despedida. Não representa confirmação da loja.
- Delivery com localização opcional autorizada (HTTPS) ou link válido do Google Maps colado pelo cliente; endereço continua obrigatório. O frete continua a consultar.
- Confirmação antes de esvaziar o carrinho; área de privacidade para apagar os dados locais, incluindo favoritos, rascunho e histórico.
- Guia do Cactchô com recomendações por orçamento, surpresa aleatória e perguntas frequentes, sem APIs pagas.
- Arte Open Graph em JPEG 1200 × 630. No build de produção, defina `VITE_PUBLIC_SITE_URL` com o endereço público HTTPS. Sem URL definitiva configurada, a tag noindex permanece ativa.
- Busca pré-indexada, cards memoizados, eventos de scroll agrupados por frame, foco de teclado, áreas de toque e link para pular ao cardápio. Não foi executada auditoria WCAG ou benchmark de desempenho.

Consulte [V1.0.0](docs/V1.0.0.md) e [DEPLOY](docs/DEPLOY.md) para o roteiro de validação e publicação atual. As versões anteriores permanecem no histórico.

## Tecnologias

- React 19
- Vite 7
- JavaScript / JSX
- CSS responsivo
- `localStorage`
- integração com WhatsApp
- Configuração de Git/GitHub e Cloudflare Pages preparada

## Executar localmente

```bash
npm ci
npm test
npm run dev
```

### Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

```text
cactus-burguer/
├── docs/
│   ├── PRD.md
│   ├── REQUISITOS-TECNICOS.md
│   ├── FLUXO-DA-APLICACAO.md
│   ├── UI-UX.md
│   ├── MODELO-DE-DADOS.md
│   ├── PLANO-DE-IMPLEMENTACAO.md
│   ├── ARQUITETURA.md
│   ├── SEGURANCA.md
│   ├── SEO.md
│   ├── PERFORMANCE.md
│   ├── DEPLOY.md
│   └── HISTORICO-PROBLEMAS-CORRECOES.md
├── public/
├── src/
├── CHANGELOG.md
├── TESTES.md
├── index.html
├── package.json
└── vite.config.js
```

## Documentação do projeto

| Documento | Função |
|---|---|
| [PRD](docs/PRD.md) | problema, público, escopo, requisitos e regras de negócio |
| [Requisitos técnicos](docs/REQUISITOS-TECNICOS.md) | stack, runtime, restrições e build |
| [Fluxo da aplicação](docs/FLUXO-DA-APLICACAO.md) | jornadas e decisões do usuário/sistema |
| [UI/UX](docs/UI-UX.md) | design system, mobile e acessibilidade |
| [Modelo de dados](docs/MODELO-DE-DADOS.md) | produtos, carrinho, cliente e persistência |
| [Plano de implementação](docs/PLANO-DE-IMPLEMENTACAO.md) | fases, gates e status |
| [Arquitetura](docs/ARQUITETURA.md) | responsabilidades e organização do código |
| [Segurança](docs/SEGURANCA.md) | dados, segredos, dependências e headers |
| [SEO](docs/SEO.md) | indexação, canonical e metadados |
| [Performance](docs/PERFORMANCE.md) | budgets, assets e medições |
| [Deploy](docs/DEPLOY.md) | fluxo localhost → GitHub → Cloudflare |
| [Histórico de problemas](docs/HISTORICO-PROBLEMAS-CORRECOES.md) | bugs, decisões e correções |

## Regra de publicação desta fase

A versão em código permanece em desenvolvimento local até passar pelo gate descrito em `TESTES.md` e `docs/PLANO-DE-IMPLEMENTACAO.md`. Não fazer push/deploy de release antes da revisão.

## Próximas etapas

1. executar `npm run build` e `npm run preview`;
2. concluir regressão curta da v0.3.0;
3. validar mensagem completa do WhatsApp em horário aberto;
4. inserir/revisar assets oficiais;
5. concluir segurança, SEO, acessibilidade e performance;
6. criar o repositório GitHub;
7. publicar uma cópia separada no Cloudflare Pages;
8. regressão na URL real antes de qualquer release estável.
