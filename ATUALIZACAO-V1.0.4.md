# Cactus Burguer 1.0.4 - Atualizacao de pasteis

03/12/2026. Lista de nove pasteis confirmada pelo cliente.

- 59 produtos, oito categorias; pastel de Carne descontinuado.
- Novos nomes, ingredientes, valores e adicionais confirmados.
- Nordestino e O Bruto adicionados; identificadores dos sete sabores mantidos preservados.
- Retiradas opcionais de milho, ervilha, azeitona, tomate e oregano conforme a composicao.
- Nenhuma mudanca nas dependencias, no mascote, no checkout ou na URL oficial.
- 58 testes Node aprovados na copia auxiliar; build de producao e homologacao no navegador ainda pendentes.

Aplique somente sobre a versao 1.0.3. Extraia os arquivos na raiz do projeto (onde esta package.json), substituindo os arquivos existentes. Nao apague as outras pastas e arquivos.

```powershell
npm ci --include=dev
npm test
npm run dev -- --host 0.0.0.0
```

Confira os nove pasteis, personalizacoes, busca, favoritos, carrinho e checkout sem enviar pedidos reais. Depois de aprovar, execute:

```powershell
npm run build:public -- https://cactusburguer.pages.dev
```

A publicacao sera feita no projeto Cloudflare Pages existente, apenas com a pasta dist, apos a homologacao. O endereco e os QR Codes nao mudam. README e CHANGELOG serao atualizados apos a validacao.
