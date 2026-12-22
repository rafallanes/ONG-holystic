// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeHolystic from './src/lib/rehype-holystic.mjs';
import { readdirSync, readFileSync } from 'node:fs';

// Redirecciones de las URL antiguas de WordPress a las nuevas.
// Cada noticia vivía en /<slug>/ y ahora vive en /noticias/<slug>/.
const redirects = {
  '/nosotros': '/quienes-somos/',
  '/holystic/nosotros': '/quienes-somos/',
  '/proyectos': '/que-hacemos/',
  '/donde-estamos': '/que-hacemos/',
  '/blog': '/noticias/',
  '/politica-de-privacidad': '/privacidad/',
  '/politica-de-cookies-ue': '/cookies/',
};
const dir = './src/content/noticias';
for (const f of readdirSync(dir)) {
  const m = readFileSync(`${dir}/${f}`, 'utf8').match(/^slug:\s*"([^"]+)"/m);
  if (m) redirects[`/${m[1]}`] = `/noticias/${m[1]}/`;
}

export default defineConfig({
  site: 'https://holysticproafrica.org',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (p) => !p.includes('/intranet') && !p.includes('/admin') && !p.includes('/navidad-2026') })],
  redirects,
  markdown: { rehypePlugins: [rehypeHolystic] },
});
