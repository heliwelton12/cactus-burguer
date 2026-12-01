# SEO — v1.0.0

O build com URL HTTPS definitiva (`npm run build:public -- URL` ou `VITE_PUBLIC_SITE_URL` no ambiente de produção) gera title, description, canonical, metadados Open Graph absolutos, JSON-LD Restaurant, robots.txt e sitemap.xml. O JSON-LD usa apenas os dados cadastrados; município, CEP e horário de fechamento não foram inventados. O telefone é o WhatsApp já cadastrado. Confirme o município, o CEP e o endereço da loja antes de completar esses campos em uma etapa futura. A URL do sitemap é a raiz, pois o catálogo é uma SPA de página única, com links individuais por query string; não há URLs independentes indexáveis para cada produto.

Sem URL definitiva ou com `VITE_ENABLE_INDEXING=false`, o HTML contém `noindex, nofollow`, não há sitemap público e o robots permite rastrear para ler o noindex. A produção só deve ser indexada após homologação. As URLs de preview do Cloudflare Pages recebem também X-Robots-Tag: noindex. A página 404 tem noindex próprio. O `noscript` contém os 58 produtos e respectivos preços, permitindo consulta ao catálogo mesmo sem JavaScript, sem prometer funcionalidades interativas nesse modo.

A tag canonical e a imagem social devem apontar para o domínio real. Não há troca automática de QR Code ou de site existente. Registre o domínio oficial no Search Console e envie o sitemap. A indexação/ranking dependem do Google e não são garantidos.
