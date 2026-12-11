import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { seoPages } from '../src/data/seo.mjs';
import { productionOrigin, productionUrl, isIndexableRoute, siteLocation } from '../src/data/site.mjs';
import { legalReady, legalRoutes, publicName, publicPhone } from '../src/data/legal.mjs';

const routes = Object.keys(seoPages);
const keys = ['focus','title','description'];
for(const key of keys){
  const values = routes.map(route => seoPages[route][key]);
  assert.ok(values.every(value => typeof value === 'string' && value.trim()), 'Missing '+key);
  assert.equal(new Set(values).size, routes.length, 'Duplicate '+key);
}
for(const route of routes){
  const seo = seoPages[route];
  assert.ok(seo.title.length <= 65, 'Editorial title limit '+route);
  assert.ok(seo.description.length <= 160, 'Editorial description limit '+route);
  assert.ok(seo.secondary?.length && seo.intent, 'Editorial SEO record incomplete '+route);
}
const walk = root => readdirSync(root,{withFileTypes:true}).flatMap(entry => entry.isDirectory() ? walk(join(root,entry.name)) : [join(root,entry.name)]);

async function inspectBuild(browser, root, production){
  const location = siteLocation(process.env.DEPLOY_TARGET);
  const base = production ? productionOrigin+'/' : location.site+location.base;
  const basePath = new URL(base).pathname;
  const origin = new URL(base).origin;
  const actualRoutes = walk(root).filter(file => file.endsWith(sep+'index.html')).map(file => relative(root,file).split(sep).join('/').replace(/index\.html$/,''));
  assert.deepEqual(actualRoutes.sort(), [...routes].sort(), 'Generated HTML and SEO registry differ');
  const errorPage = readFileSync(join(root,'404.html'),'utf8');
  assert.match(errorPage,/name="robots" content="noindex, nofollow"/,'404 must not be indexable');
  assert.ok(!errorPage.includes('rel="canonical"'),'404 canonical not allowed');
  const robots = readFileSync(join(root,'robots.txt'),'utf8');
  assert.match(robots,/Allow: \//);
  assert.equal(robots.includes('Sitemap:'),production,'robots sitemap mode');
  const sitemapFile = join(root,'sitemap.xml');
  assert.equal(existsSync(sitemapFile),production,'sitemap must only exist in production');
  if(production){
    const xml = readFileSync(sitemapFile,'utf8');
    const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>match[1]);
    assert.deepEqual(locs.sort(),routes.filter(route=>isIndexableRoute(route,seoPages)).map(productionUrl).sort(),'Sitemap URLs');
    assert.ok(robots.includes('Sitemap: '+productionUrl('sitemap.xml')));
  }
  const context = await browser.newContext({javaScriptEnabled:true});
  await context.route('**/*',route=>route.abort());
  const page = await context.newPage();
  const records = new Map();
  try{
    for(const route of routes){
      const html = readFileSync(join(root,route,'index.html'),'utf8');
      assert.ok(!html.includes('metalicas'+'gamero.es'),'Incorrect former domain '+route);
      const record = await page.evaluate(html=>{
        const doc = new DOMParser().parseFromString(html,'text/html');
        const attrs = (selector,attribute) => [...doc.querySelectorAll(selector)].map(el=>el.getAttribute(attribute));
        return {
          title:doc.title, description:attrs('meta[name="description"]','content'), robots:attrs('meta[name="robots"]','content'),
          canonical:attrs('link[rel="canonical"]','href'), ogUrl:attrs('meta[property="og:url"]','content'),
          ogTitle:attrs('meta[property="og:title"]','content'), ogDescription:attrs('meta[property="og:description"]','content'),
          twitterTitle:attrs('meta[name="twitter:title"]','content'), twitterDescription:attrs('meta[name="twitter:description"]','content'),
          h1:[...doc.querySelectorAll('h1')].map(el=>el.textContent.trim()), lang:doc.documentElement.lang,
          ids:attrs('[id]','id'), links:attrs('a[href]','href'), footerAreas:attrs('.footer-areas ul a[href]','href'), allAreas:attrs('.footer-all-areas[href]','href'), contactAreas:attrs('.contact-area .local-town-link[href]','href'), imgs:attrs('img[src]','src'), missingAlt:doc.querySelectorAll('img:not([alt])').length,
          schemas:[...doc.querySelectorAll('script[type="application/ld+json"]')].map(el=>el.textContent),
          body:doc.querySelector('main')?.textContent?.replace(/\s+/g,' ').trim()??''
        };
      },html);
      const seo=seoPages[route];
      const indexable=production&&isIndexableRoute(route,seoPages);
      assert.equal(record.title,seo.title,'Title '+route);
      assert.deepEqual(record.description,[seo.description],'Description '+route);
      assert.deepEqual(record.ogTitle,[seo.title],'OG title '+route);
      assert.deepEqual(record.ogDescription,[seo.description],'OG description '+route);
      assert.deepEqual(record.twitterTitle,[seo.title],'Twitter title '+route);
      assert.deepEqual(record.twitterDescription,[seo.description],'Twitter description '+route);
      assert.deepEqual(record.robots,[indexable?'index, follow, max-image-preview:large':'noindex, nofollow'],'Robots '+route);
      assert.deepEqual(record.canonical,indexable?[productionUrl(route)]:[],'Canonical '+route);
      assert.deepEqual(record.ogUrl,indexable?[productionUrl(route)]:[],'OG URL '+route);
      assert.ok(record.h1.length===1 && record.h1[0],'H1 '+route);
      assert.equal(record.lang,'es','Language '+route);
      assert.equal(record.missingAlt,0,'Missing img alt '+route);
      assert.ok(record.schemas.length,'Missing JSON-LD '+route);
      for(const schema of record.schemas)assert.equal(JSON.parse(schema)['@context'],'https://schema.org','JSON-LD '+route);
      assert.ok(record.body.length>0,'Missing main content '+route);
      assert.equal(record.footerAreas.length,6,'Compact footer '+route);
      assert.deepEqual(record.allAreas,[basePath+'contacto/#zonas-de-trabajo'],'Full coverage link '+route);
      if(route==='contacto/')assert.deepEqual(record.contactAreas.sort(),routes.filter(r=>r.startsWith('zonas/')).map(r=>basePath+r).sort(),'All local pages linked from contact');
      if(legalRoutes.includes(route)){
        assert.ok(record.body.includes(publicName),'Legal commercial name '+route);
        assert.ok(record.body.includes(publicPhone),'Legal contact phone '+route);
        assert.doesNotMatch(record.body,/\bNIF\b|\bCIF\b|razón social|domicilio profesional|pendiente de confirmación|documento provisional|identidad fiscal/i,'Unwanted fiscal fields or draft placeholders '+route);
      }
      records.set(route,record);
    }
    assert.equal(new Set([...records.values()].map(record=>record.body)).size,routes.length,'Identical main content');
    const inbound = new Map(routes.map(route=>[route,new Set()]));
    let links=0, external=0;
    for(const [route,record] of records){
      for(const raw of new Set(record.links)){
        if(!raw || raw==='#') continue;
        const url=new URL(raw,new URL(route,base));
        if(!['http:','https:'].includes(url.protocol))continue;
        if(url.origin!==origin){external++;continue;}
        assert.ok(url.pathname.startsWith(basePath),'Internal link outside site base '+route+' -> '+raw);
        const target=url.pathname.slice(basePath.length).replace(/index\.html$/,'').replace(/\/?$/,'/').replace(/^\/$/,'');
        assert.ok(records.has(target),'Broken internal route '+route+' -> '+raw);
        if(url.hash){const hash=decodeURIComponent(url.hash.slice(1));assert.ok(records.get(target).ids.includes(hash),'Broken fragment '+route+' -> '+raw);}
        if(target!==route)inbound.get(target).add(route);
        links++;
      }
      for(const raw of new Set(record.imgs)){
        if(!raw)continue;
        const url=new URL(raw,new URL(route,base));
        if(url.origin!==origin)continue;
        assert.ok(url.pathname.startsWith(basePath),'Image outside site base '+raw);
        assert.ok(existsSync(join(root,decodeURIComponent(url.pathname.slice(basePath.length)))),'Missing local image '+route+' -> '+raw);
      }
    }
    for(const [route,sources] of inbound)assert.ok(route===''||sources.size>0,'Orphan page '+route);
    console.log('SEO '+(production?'production':'preview')+': '+routes.length+' pages, '+links+' internal link checks, '+external+' external links excluded; metadata, canonical, sitemap, images, JSON-LD and orphan pages verified.');
  }finally{await context.close();}
}

export async function checkSEO(browser){
  await inspectBuild(browser,resolve('dist'),false);
  const productionDir=mkdtempSync(join(tmpdir(),'gamero-seo-'));
  if(!legalReady){
    assert.throws(()=>execFileSync('npm',['run','build'],{stdio:'pipe',env:{...process.env,DEPLOY_TARGET:'production',PUBLIC_SITE_STAGE:'production',SEO_OUTPUT_DIR:productionDir,SEO_AUDIT_BUILD:'0'}}),error=>String(error.stderr||error.stdout).includes('Publicación bloqueada'),'Unreviewed production build must fail');
  }
  try{
    execFileSync('npm',['run','build'],{stdio:'inherit',env:{...process.env,DEPLOY_TARGET:'production',PUBLIC_SITE_STAGE:'production',SEO_OUTPUT_DIR:productionDir,SEO_AUDIT_BUILD:'1'}});
    await inspectBuild(browser,productionDir,true);
  }finally{rmSync(productionDir,{recursive:true,force:true});}
}
