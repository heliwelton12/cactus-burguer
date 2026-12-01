# Atualização do cardápio — v0.6.2

Data: 30/11/2026. Fonte: seis fotografias de folhas manuscritas enviadas para atualização do cardápio.

## Escopo

- Hambúrgueres: 9 produtos.
- Cachorro-quente: 5 produtos.
- Bebidas: 11 produtos.
- Cuscuz: 9 produtos.
- Tapiocas: 8 produtos.
- Batatas: 6 porções.
- Pastéis (8) e tapiocas doces (2): preservados da versão anterior, pois não constam nas seis folhas.

Total: 58 produtos, incluindo 11 novos. Os 47 identificadores anteriores foram preservados.

## Adicionais

- Cuscuz: salada R$ 2,00; banana-da-terra R$ 3,00.
- Tapiocas: milho R$ 2,00; cheddar R$ 3,00; catupiry R$ 3,00.
- Batatas: cheddar R$ 3,00; catupiry R$ 3,00.
- Cachorro-quente: mantidos cheddar e catupiry a R$ 2,00 cada, como na versão anterior, porque a folha não menciona adicionais.
- As listas expressas de adicionais nas folhas de cuscuz, tapioca e batata substituem as listas antigas dessas categorias. As retiradas opcionais foram ajustadas aos ingredientes atuais, mantendo a lógica de retirar acompanhamentos.

## Conferência das anotações (histórico v0.6.2, resolução na v0.7.0)

1. Xodó do Sertão: valor confirmado pelo cliente e corrigido na v0.7.0 para R$ 18,00. Xodó do Sertão 2 está anotado a R$ 19,00.
2. X-Da Casa: a anotação inferior foi interpretada como duas carnes de hambúrguer, carne desfiada e os demais ingredientes cadastrados; composição mantida conforme confirmação.
3. Pastéis, tapiocas doces e adicionais antigos de cachorro-quente foram mantidos conforme confirmação.
4. Pão foi explicitado em todos os cachorros-quentes (na folha aparece expressamente apenas no Simples).

## Alterações técnicas

O catálogo está em `src/data/menu.js`. O código de persistência passa a revalidar preços e opções dos carrinhos anteriores, conservando quantidades e observações, retirando opções não disponíveis no novo catálogo e avisando o cliente para conferir o pedido. Nenhum pedido é enviado automaticamente. O layout principal, mascote, regras de horário e fluxo de pedidos foram preservados.

## Execução

```sh
npm ci
npm run dev
```

## Validação

```sh
node --test tests/cardapio.test.mjs
npm run build
npm run preview
```

Os três testes automatizados de catálogo, preços/adicionais e revalidação de carrinhos passaram em Node.js 22. O build de produção e os testes de interface devem ser realizados localmente: a instalação offline não conseguiu obter dependências ausentes do cache. Não publique sem conferir os pontos acima e testar a finalização no navegador.

O ZIP contém os arquivos do site, assets e documentação; não inclui `node_modules`, `dist`, `.agents` ou `brag-output` (dependências, build antigo e materiais auxiliares de vídeo). O ZIP original não foi alterado.
