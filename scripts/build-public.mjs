import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { publicOrigin } from './site-metadata.mjs';
const origin = publicOrigin(process.argv[2]);
if (!origin) {
  console.error('Uso: npm run build:public -- https://SEU-PROJETO.pages.dev');
  process.exit(1);
}
const vite = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));
const result = spawnSync(process.execPath, [vite,'build'], {stdio:'inherit',env:{...process.env,VITE_PUBLIC_SITE_URL:origin,VITE_ENABLE_INDEXING:'true'}});
process.exit(result.status ?? 1);
