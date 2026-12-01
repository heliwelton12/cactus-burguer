import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { applyMetadata, seoConfig, robotsText, sitemapText, publicOrigin } from './scripts/site-metadata.mjs';

export default defineConfig(({mode, command}) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const raw = process.env.VITE_PUBLIC_SITE_URL || env.VITE_PUBLIC_SITE_URL || '';
  if (raw && !publicOrigin(raw)) throw new Error('VITE_PUBLIC_SITE_URL deve ser a origem HTTPS definitiva, sem caminhos ou parâmetros.');
  const config = seoConfig({url:raw, production:command === 'build' && mode === 'production', enableIndexing:(process.env.VITE_ENABLE_INDEXING || env.VITE_ENABLE_INDEXING) !== 'false'});
  return {plugins:[react(), {
    name:'cactus-publication',
    transformIndexHtml(html) { return applyMetadata(html,config); },
    generateBundle() {
      this.emitFile({type:'asset',fileName:'robots.txt',source:robotsText(config)});
      const sitemap = sitemapText(config);
      if (sitemap) this.emitFile({type:'asset',fileName:'sitemap.xml',source:sitemap});
    }
  }]};
});
