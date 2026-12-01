# Publicação oficial — Cloudflare Pages (v1.0.3)

Projeto estático React/Vite, sem Functions, banco de dados, voz, API paga ou serviço de servidor. O endereço oficial já foi definido: https://cactusburguer.pages.dev. Atualize o projeto existente por Direct Upload após homologar a versão, conforme ATUALIZACAO-V1.0.3.md.

## 1. Homologação no computador

Node.js 22 (mínimo 22.12 para Vite 7; arquivo `.node-version` indica 22.18.0). No terminal, dentro da pasta que contém `package.json`:

```sh
npm ci
npm test
npm run dev -- --host 0.0.0.0
```

Teste no navegador e no celular conectado à mesma rede. Ctrl+C encerra o servidor. Em HTTP pelo IP local, GPS e alguns recursos de compartilhamento podem não funcionar; valide pelo HTTPS real em produção. Não envie um pedido real sem coordenação com a loja.

## 2. Escolher um método de publicação

**Recomendação para manutenção:** integração GitHub + Cloudflare Pages, com repositório privado ou público sem segredos. Primeiro crie o projeto na conta do Cloudflare, escolha o nome, e confirme qual será o subdomínio `pages.dev` definitivo. A URL pode ganhar um sufixo se o nome desejado estiver ocupado.

- Painel: https://dash.cloudflare.com/ → Workers & Pages → Create application → Pages → Connect to Git (ou opção equivalente no painel).
- Repositório: o repositório do Cactus Burguer que você criou; branch de produção `main`.
- Framework preset: React (Vite).
- Root directory: raiz do projeto (onde está `package.json`).
- Build command: `npm test && npm run build`.
- Build output directory: `dist`.
- Variável **de produção**: `VITE_PUBLIC_SITE_URL=https://SEU-PROJETO.pages.dev` (substitua pelo domínio confirmado).
- Variável opcional `NODE_VERSION=22.18.0` caso o ambiente não respeite `.node-version`.
- Preview: deixe `VITE_PUBLIC_SITE_URL` sem definição ou configure `VITE_ENABLE_INDEXING=false`. Cloudflare Pages também aplica `X-Robots-Tag: noindex` nas URLs de preview.
- Não use `CF_PAGES_URL` para o canonical: pode representar uma URL específica do deploy, não o endereço principal.

**Alternativa — upload manual:** escolha Direct Upload em Pages, confirmando o nome do projeto. O modo Direct Upload não pode ser convertido em Git integration no mesmo projeto (seria necessário criar outro projeto). Para publicar uma primeira cópia sem indexação, rode `npm run build`, envie apenas a pasta `dist` e confirme a URL. Depois gere o build definitivo:

```sh
npm run build:public -- https://cactusburguer.pages.dev
```

Troque o endereço pelo real e envie **a pasta `dist` novamente** no mesmo projeto. Não envie o ZIP do código-fonte nem `node_modules`. A alternativa com upload manual também pode usar a CLI Wrangler conforme a documentação oficial; não é necessária para o upload pelo painel. Não autorize nenhum plano ou recurso pago para este projeto estático.

## 3. Validar o build e a publicação

`npm run build:public -- URL` gera `dist/index.html`, `dist/robots.txt`, `dist/sitemap.xml`, `dist/404.html`, `dist/_headers`, arquivos JavaScript/CSS/WASM com hash e imagens. `npm run preview` permite inspecionar localmente, mas não aplica todos os cabeçalhos ou status 404 do Cloudflare.

- Abra a página HTTPS pública, confirme que o catálogo, o Cactchô (animação real), busca, favoritos, orçamento, compartilhamento, personalização, retirada e delivery funcionam.
- Teste consentimento e recusa do GPS, copiar pedido, troco e envio/retorno do WhatsApp. Confirme com a loja o número e a referência do pedido. Não interprete o encaminhamento como aceitação da loja.
- Desconecte a rede depois de abrir a página; o cardápio já carregado deve continuar utilizável, e a tentativa de abrir o WhatsApp deve orientar a copiar/aguardar. Não há PWA nem garantia de abertura totalmente offline.
- Abra `/pagina-inexistente-qa` e confira o Cactchô e status HTTP 404. Abra `/robots.txt` e `/sitemap.xml`; confira se o endereço informado é o oficial.
- Compartilhe o link no WhatsApp e confirme a prévia. Teste um link individual `/?produto=x-bacon#cardapio` usando um ID válido do catálogo; a raiz continua sendo a URL canônica. A prévia pode ficar em cache pela plataforma.
- Inspecione Network/Console: nenhum erro crítico de CSP, WASM ou Rive. Confirme a resposta HTTP e seus cabeçalhos pelo DevTools ou `curl.exe -I https://SEU-PROJETO.pages.dev/` no Windows.
- Teste as rotas e a fachada no Google Maps. O destino usa o ponto do Street View indicado, aproximado na via; confirme o portão de entrada com a loja antes de divulgar.
- Rode Lighthouse e uma avaliação manual de teclado, zoom e leitor de tela; revise Core Web Vitals. Esta entrega não constitui certificação WCAG ou auditoria de segurança externa.

## 4. Google Search Console

Após homologação, adicione a URL oficial como propriedade de prefixo de URL, faça a verificação (arquivo HTML ou método autorizado), envie `sitemap.xml` e solicite indexação da página inicial. Verifique os resultados posteriormente. O sitemap não garante indexação ou posição. Só depois substitua o link/QR físico da loja, se autorizado.

## 5. Manutenção

Edite produtos/preços em `src/data/menu.js`, informações da loja em `src/config/store.js`. Gere um novo build, rode `npm test` e republique no mesmo endereço; mantenha backup da última versão aprovada. Para trocar a arte do compartilhamento ou a imagem hero, utilize novo nome de arquivo e atualize suas referências para não reutilizar cache antigo. Não coloque senhas ou chaves de serviços em `VITE_*`: essas variáveis são públicas. Atualize as dependências em uma branch separada, avalie `npm audit` e teste novamente.

Documentação oficial consultada:
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/get-started/direct-upload/
- https://developers.cloudflare.com/pages/configuration/headers/
- https://developers.cloudflare.com/pages/configuration/serving-pages/
- https://developers.cloudflare.com/pages/configuration/preview-deployments/
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
