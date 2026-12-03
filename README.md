<div align="center">
  <img src="public/favicon-192x192.png" alt="Cactchô, mascote oficial do Cactus Burguer" width="160" height="160" />

  <h1>Cactus Burguer</h1>

  <p><strong>Nordeste é tradição. É sabor. É Cactus!</strong></p>
  <p>Cardápio digital interativo com pedidos pelo WhatsApp, delivery e retirada.</p>

  <p><strong>Versão 1.0.4</strong> · React 19 · Vite 7 · Rive · Cloudflare Pages</p>

  <p><a href="https://cactusburguer.pages.dev"><strong>Acessar o cardápio oficial</strong></a></p>
  <p>
    <a href="#funcionalidades">Funcionalidades</a> ·
    <a href="#conheça-o-cactchô">Cactchô</a> ·
    <a href="#executar-localmente">Instalação</a> ·
    <a href="#publicação">Publicação</a> ·
    <a href="#documentação">Documentação</a>
  </p>
</div>

---

## Sobre o projeto

O **Cactus Burguer** é um cardápio digital desenvolvido para facilitar a escolha, a personalização e o envio de pedidos da hamburgueria pelo WhatsApp. A identidade visual valoriza o Nordeste, com tons quentes e o Cactchô como mascote e guia interativo.

A aplicação é responsiva, funciona diretamente no navegador e não exige cadastro ou instalação de aplicativo. O catálogo possui **59 produtos distribuídos em 8 categorias (9 opções de pastéis)**. O atendimento e a confirmação de cada pedido são realizados pela loja no WhatsApp.


## Funcionalidades

| Área | Recursos |
| --- | --- |
| Cardápio | Hambúrgueres, cachorros-quentes, bebidas, pastéis, cuscuz, tapiocas, tapiocas doces e batatas. Busca por nome, categoria ou ingrediente. |
| Personalização | Escolha de adicionais, retirada de ingredientes, quantidades e observações. |
| Carrinho | Cálculo de valores, edição de itens, rascunho local e confirmação antes de esvaziar. |
| Delivery e retirada | Endereço e localização opcional para entrega, rota e fachada no Google Maps. Frete a consultar somente no delivery. |
| Pedidos | Código de identificação, revisão, envio direto em texto pelo WhatsApp e comanda digital em PNG. |
| Experiência | Favoritos, links individuais de produtos, repetição do último pedido mediante autorização e sugestões de acompanhamentos. |
| Privacidade | Controle dos dados salvos no dispositivo e opção de limpeza. |
| Web | Layout responsivo, acessibilidade, avisos de conexão, SEO, sitemap e página 404 personalizada. |

O horário anunciado é a partir das 8h, sem bloqueio fixo de fechamento. Os pedidos estão sempre sujeitos à confirmação da loja.

## Conheça o Cactchô

O **Cactchô** é o mascote oficial e atendente interativo do cardápio. Ele utiliza animações Rive e mensagens de texto com expressões nordestinas para acompanhar o cliente durante a experiência de compra.

- Boas-vindas, reações ao toque e confirmação de produtos adicionados.
- Presença dinâmica no celular: amplia-se durante as interações e diminui durante a navegação.
- Guia do cardápio, sugestões por orçamento, opção “Me surpreenda!” e perguntas frequentes.
- Até três sugestões opcionais de acompanhamentos, considerando o conteúdo do carrinho e os preços reais.
- Saudação de retorno, mensagens em datas especiais e comemoração com confetes após a confirmação do envio.

O atendimento não utiliza síntese de voz, APIs de IA ou serviços pagos.

## Fluxo do pedido

1. Escolher os produtos e personalizá-los.
2. Revisar o carrinho e, se desejar, aceitar sugestões do Cactchô.
3. Informar os dados necessários, selecionar delivery ou retirada e a forma de pagamento.
4. Conferir o resumo e enviar pelo WhatsApp.
5. Confirmar o envio para concluir a experiência com o Cactchô.

### Delivery e retirada

| Modalidade | Informações de valores |
| --- | --- |
| Delivery | Subtotal dos itens, frete a consultar e total final a confirmar com a loja. |
| Retirada | Total conhecido dos produtos, sem frete nem endereço de entrega. |

### Comanda digital

A versão 1.0.3 permite gerar uma comanda PNG no próprio navegador, com o mesmo código e os mesmos dados da mensagem em texto. O envio em texto abre diretamente a conversa da hamburgueria.

A imagem pode ser visualizada, salva, copiada ou compartilhada em navegadores compatíveis. O cliente deve colar ou anexar a comanda manualmente no WhatsApp; o link `wa.me` não permite pré-anexar imagens. O compartilhamento nativo pode exigir a escolha do destinatário.

Copiar, salvar ou abrir a conversa não confirma o recebimento do pedido. O carrinho só é limpo após confirmação explícita do envio pelo cliente.

## Tecnologias

| Tecnologia | Utilização |
| --- | --- |
| React 19 | Componentes e gerenciamento da interface. |
| Vite 7 | Desenvolvimento local e build de produção. |
| JavaScript / JSX | Lógica da aplicação e regras do cardápio. |
| CSS | Identidade visual, responsividade e animações de interface. |
| Rive | Animações do Cactchô. |
| Web APIs / Canvas | Localização, compartilhamento, área de transferência e geração da comanda PNG. |
| localStorage | Persistência local do carrinho, favoritos e preferências. |
| WhatsApp / Google Maps | Comunicação com a loja e localização. |
| Node.js | Scripts de publicação e testes automatizados. |
| GitHub / Cloudflare Pages | Versionamento e hospedagem estática. |

A aplicação não utiliza banco de dados externo ou servidor próprio.

## Executar localmente

**Pré-requisitos:** Git, Node.js 22.18.0 (versão indicada em `.node-version`) e npm.

```bash
git clone https://github.com/heliwelton12/cactus-burguer.git
cd cactus-burguer
npm ci --include=dev
npm test
npm run dev
```

Para testar em um celular conectado à mesma rede do computador:

```bash
npm run dev -- --host 0.0.0.0
```

Abra o endereço de rede exibido pelo Vite. A localização, a cópia de imagens e o compartilhamento nativo podem exigir HTTPS e suporte do navegador.

## Testes e qualidade

```bash
npm test
```

A versão 1.0.4 passou em **58 testes automatizados**, incluindo quatro novos testes do catálogo de pastéis. O build público foi concluído no computador do desenvolvedor, conforme [ATUALIZACAO-V1.0.4.md](ATUALIZACAO-V1.0.4.md). Os testes cobrem catálogo, valores, carrinho, sugestões, privacidade, checkout, comanda digital e configuração de publicação.

O build de produção e os recursos que dependem de dispositivos reais devem ser validados a cada nova versão. Não há certificação formal de acessibilidade ou auditoria externa de segurança.

## Publicação

O site oficial utiliza **Cloudflare Pages**, no projeto existente `cactusburguer`, com publicação por Direct Upload.

Após concluir os testes:

```bash
npm run build:public -- https://cactusburguer.pages.dev
```

O build gera a pasta `dist/`, incluindo os arquivos estáticos, metadados, sitemap, robots.txt, página 404 e cabeçalhos de segurança.

No painel do Cloudflare, acesse o projeto existente, crie um novo deployment e envie **somente a pasta `dist/`**. Utilize Preview para homologação e Production para publicar a versão aprovada no endereço oficial.

Não envie `node_modules/`, arquivos de ambiente privados ou o ZIP do código-fonte. O upload manual atual não é um deploy automático a partir do GitHub.

Para inspecionar o build localmente:

```bash
npm run preview
```

Consulte o [guia de publicação](docs/DEPLOY.md) para detalhes de SEO, indexação, segurança e validação em HTTPS.

## Estrutura do projeto

```text
cactus-burguer/
├── docs/                      # Documentação técnica e histórica
├── public/
│   ├── images/                # Artes e imagens otimizadas
│   ├── rive/                  # Animação do Cactchô
│   ├── favicon-192x192.png     # Ícone oficial do mascote
│   ├── 404.html               # Página de erro personalizada
│   └── _headers               # Cabeçalhos de segurança
├── scripts/                   # Build público e metadados
├── src/
│   ├── components/            # Componentes React
│   ├── config/store.js        # Informações da hamburgueria
│   ├── data/menu.js           # Catálogo e preços
│   ├── hooks/                 # Conexão e viewport móvel
│   ├── utils/                 # Regras, pedidos e persistência
│   ├── App.jsx
│   └── styles.css
├── tests/                     # Testes automatizados
├── CHANGELOG.md
├── TESTES.md
├── README.md
├── package.json
└── vite.config.js
```

## Manutenção e versionamento

- **`main`**: versão estável do código.
- **`develop`**: desenvolvimento de melhorias.
- **`release/v1.0.3`**: histórico da atualização acumulada.
- **`release/v1.0.4`**: atualização do catálogo de pastéis.

As alterações devem ser testadas antes da integração à versão estável. A publicação no Cloudflare é uma etapa separada.

Para atualizar produtos e preços, edite [src/data/menu.js](src/data/menu.js). Para informações da loja, utilize [src/config/store.js](src/config/store.js). Revise o [CHANGELOG.md](CHANGELOG.md), execute os testes e gere um novo build antes da publicação.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Atualização v1.0.4](ATUALIZACAO-V1.0.4.md) | Atualização dos pastéis, testes e publicação. |
| [Atualização v1.0.3](ATUALIZACAO-V1.0.3.md) | Comanda digital, WhatsApp e instruções da versão. |
| [Versão 1.0.0](docs/V1.0.0.md) | Base de lançamento e homologação. |
| [Changelog](CHANGELOG.md) | Histórico das versões e melhorias. |
| [Testes](TESTES.md) | Roteiro e registros de validação. |
| [Arquitetura](docs/ARQUITETURA.md) | Organização técnica e responsabilidades. |
| [Requisitos técnicos](docs/REQUISITOS-TECNICOS.md) | Stack e restrições do projeto. |
| [Fluxo da aplicação](docs/FLUXO-DA-APLICACAO.md) | Jornadas de compra e atendimento. |
| [Modelo de dados](docs/MODELO-DE-DADOS.md) | Produtos, carrinho e persistência. |
| [UI/UX](docs/UI-UX.md) | Identidade, responsividade e interface. |
| [Segurança](docs/SEGURANCA.md) · [SEO](docs/SEO.md) · [Performance](docs/PERFORMANCE.md) | Qualidade e operação web. |
| [Deploy](docs/DEPLOY.md) | Publicação e manutenção no Cloudflare. |
| [PRD](docs/PRD.md) · [Plano de implementação](docs/PLANO-DE-IMPLEMENTACAO.md) | Planejamento e decisões históricas. |
| [Histórico de problemas e correções](docs/HISTORICO-PROBLEMAS-CORRECOES.md) | Registro de decisões e correções. |

Documentos de versões anteriores são mantidos como histórico. Em caso de divergência, consulte as regras da versão atual e o código correspondente.

---

<div align="center">
  <p><strong>Cactus Burguer</strong> — Cardápio digital</p>
  <p>Desenvolvimento: <a href="https://github.com/heliwelton12">heliwelton12</a></p>
  <p><a href="https://cactusburguer.pages.dev">É sabor. É Cactus!</a></p>
</div>
