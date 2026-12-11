import { defineConfig } from 'astro/config';
import { writeFile, rm, copyFile } from 'node:fs/promises';
import { seoPages } from './src/data/seo.mjs';
import { productionOrigin, productionUrl, isIndexableSite } from './src/data/site.mjs';

const githubPages = process.env.DEPLOY_TARGET === 'github';
const site = githubPages ? 'https://juanjogamero.github.io' : productionOrigin;
const base = githubPages ? '/juan-gamero-web/' : '/';
const production = isIndexableSite(process.env.PUBLIC_SITE_STAGE, site, base);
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
          const entries = Object.keys(seoPages).map(route => '  <url><loc>' + escapeXml(productionUrl(route)) + '</loc></url>');
          await writeFile(sitemap, '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries.join('\n') + '\n</urlset>\n', 'utf8');
        } else {
          await rm(sitemap, { force: true });
        }
      }
    }
  }]
});
