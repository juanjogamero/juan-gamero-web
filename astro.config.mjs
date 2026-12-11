import { defineConfig } from 'astro/config';
import { writeFile, rm, copyFile } from 'node:fs/promises';
import { seoPages } from './src/data/seo.mjs';
import { productionOrigin, productionUrl, isIndexableSite, isIndexableRoute } from './src/data/site.mjs';
import { legalReady } from './src/data/legal.mjs';
import { resolve, relative, isAbsolute, sep } from 'node:path';
import { tmpdir } from 'node:os';

const githubPages = process.env.DEPLOY_TARGET === 'github';
const site = githubPages ? 'https://juanjogamero.github.io' : productionOrigin;
const base = githubPages ? '/juan-gamero-web/' : '/';
const production = isIndexableSite(process.env.PUBLIC_SITE_STAGE, site, base);
// CI comprueba una compilación simulada, aislada en el directorio temporal.
// Nunca permitir una compilación publicable si faltan los datos/revisión legal.
const auditDir = process.env.SEO_OUTPUT_DIR ? relative(resolve(tmpdir()),resolve(process.env.SEO_OUTPUT_DIR)) : '';
const isolatedAudit = process.env.SEO_AUDIT_BUILD==='1' && !!auditDir && !isAbsolute(auditDir) && !auditDir.startsWith('..') && auditDir.split(sep)[0].startsWith('gamero-seo-');
if (production && !legalReady && !isolatedAudit) throw new Error('Publicación bloqueada: completar y revisar src/data/legal.mjs antes del lanzamiento.');
const escapeXml = value => value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

export default defineConfig({
  output: 'static',
  site,
  base,
  trailingSlash: 'always',
  outDir: process.env.SEO_OUTPUT_DIR || './dist',
  integrations: [{
    name: 'seo-indexation-files',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        // La licencia OFL acompaña la fuente variable distribuida con la web.
        await copyFile(new URL('./node_modules/@fontsource-variable/manrope/LICENSE',import.meta.url),new URL('manrope-license.txt',dir));
        const sitemap = new URL('sitemap.xml', dir);
        // La vista previa permite rastreo para que Google pueda leer noindex.
        const robots = 'User-agent: *\nAllow: /\n' + (production ? 'Sitemap: ' + productionUrl('sitemap.xml') + '\n' : '');
        await writeFile(new URL('robots.txt', dir), robots, 'utf8');
        if (production) {
          const entries = Object.keys(seoPages).filter(route=>isIndexableRoute(route,seoPages)).map(route => '  <url><loc>' + escapeXml(productionUrl(route)) + '</loc></url>');
          await writeFile(sitemap, '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries.join('\n') + '\n</urlset>\n', 'utf8');
        } else {
          await rm(sitemap, { force: true });
        }
      }
    }
  }]
});
