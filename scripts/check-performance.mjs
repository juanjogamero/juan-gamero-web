import { testBase, testBasePath } from './test-site.mjs';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { seoPages } from '../src/data/seo.mjs';

// Presupuestos internos de regresión; NO equivalen a Lighthouse ni a Core Web Vitals de campo.
const base=testBase;
const origin=new URL(base).origin;
const kb=bytes=>Math.round(bytes/1024*10)/10;
const projectCount=(readFileSync('src/data/projects.ts','utf8').match(/"code":/g)||[]).length;
assert.ok(projectCount>=8,'Gallery projects missing');
export async function checkPerformance(browser){
  const dist='dist';
  const walk=root=>readdirSync(root,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(join(root,entry.name)):[join(root,entry.name)]);
  assert.ok(existsSync(join(dist,'manrope-license.txt')),'Missing font license');
  const assets=walk(dist).filter(file=>file.endsWith('.woff2'));
  assert.ok(assets.length>0,'Local font assets missing');
  let maxHtml=0;
  for(const route of Object.keys(seoPages)){
    const html=readFileSync(join(dist,route,'index.html'),'utf8');
    const size=gzipSync(html).length;
    assert.ok(size<=80*1024,'HTML exceeds 80 KiB gzip: '+route);
    maxHtml=Math.max(maxHtml,size);
    assert.ok(!/https:\/\/fonts\.(googleapis|gstatic)\.com/.test(html),'Remote Google Fonts '+route);
  }
  console.log('Performance budget: '+Object.keys(seoPages).length+' HTML pages; largest '+kb(maxHtml)+' KiB gzip; '+assets.length+' local WOFF2 assets.');
  for(const width of [390,1280]){
    for(const route of ['','servicios/','galeria/','contacto/','servicios/rejas-de-hierro/','zonas/casariche/','zonas/lora-de-estepa/']){
      const context=await browser.newContext({viewport:{width,height:width===390?844:900},deviceScaleFactor:width===390?2:1,isMobile:width===390,hasTouch:width===390,reducedMotion:'reduce'});
      let instagramRequests=0;
      const remoteFonts=[];
      const localFonts=[];
      await context.route('**/*',async r=>{
        const url=new URL(r.request().url());
        if(/(^|\.)instagram\.com$/.test(url.hostname)){instagramRequests++;return r.fulfill({contentType:'text/html',body:'<!doctype html><title>Instagram test stub</title><p>Publicación de prueba</p>'});}
        if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname))remoteFonts.push(url.href);
        if(url.origin!==origin)return r.abort();
        if(r.request().resourceType()==='font')localFonts.push(url.href);
        return r.continue();
      });
      try{
        const page=await context.newPage();
        const response=await page.goto(base+route,{waitUntil:'load'});
        assert.equal(response?.status(),200);
        await page.evaluate(()=>document.fonts.ready);
        const preloads=await page.locator('head link[rel="preload"][as="font"]').evaluateAll(els=>els.map(el=>el.href));
        assert.equal(preloads.length,1,'Expected one critical font preload '+route);
        assert.ok(localFonts.includes(preloads[0]),'Preloaded font not reused '+route);
        assert.equal(remoteFonts.length,0,'Remote font requests '+route);
        assert.ok(localFonts.length>0,'Local font not requested '+route);
        const fontLoaded=await page.evaluate(()=>[...document.fonts].some(face=>face.family.includes('Manrope Variable')&&face.status==='loaded'));
        assert.ok(fontLoaded,'Manrope failed to load '+route);
        const metrics=await page.evaluate(origin=>{
          const nav=performance.getEntriesByType('navigation')[0];
          const resources=performance.getEntriesByType('resource').filter(entry=>new URL(entry.name).origin===origin);
          const scriptsStyles=resources.filter(entry=>/\.(?:js|css)(?:\?|$)/.test(entry.name));
          const fonts=resources.filter(entry=>/\.woff2(?:\?|$)/.test(entry.name));
          return {localBytes:nav.encodedBodySize+resources.reduce((n,r)=>n+r.encodedBodySize,0),scriptStyleBytes:scriptsStyles.reduce((n,r)=>n+r.decodedBodySize,0),fontBytes:fonts.reduce((n,r)=>n+r.encodedBodySize,0)};
        },origin);
        assert.ok(metrics.scriptStyleBytes<=350*1024,'CSS/JS budget '+route);
        assert.ok(metrics.fontBytes>0&&metrics.fontBytes<=100*1024,'Font budget '+route);
        const maxLocalBytes=route==='galeria/'?1100*1024:500*1024; // Gallery includes local genuine WebP thumbnails.
        assert.ok(metrics.localBytes<=maxLocalBytes,'Local transfer budget '+route+' ('+Math.round(metrics.localBytes/1024)+' KiB)');
        if(route===''){
          const hero=page.locator('.hero-photo img');
          assert.equal(await hero.getAttribute('fetchpriority'),'high');
          assert.equal(await hero.getAttribute('loading'),'eager');
          assert.ok((await hero.getAttribute('srcset')).includes('480w'),'Missing responsive hero');
          assert.equal(await page.locator('.work-photo[loading="lazy"][fetchpriority="low"],.portfolio-photo img[loading="lazy"][fetchpriority="low"]').count(),8);
          const photoSrcs=await page.locator('.work-photo,.portfolio-photo img').evaluateAll(imgs=>imgs.map(img=>img.getAttribute('src')));
          assert.ok(photoSrcs.every(src=>src?.includes('/images/trabajos/')&&!src.includes('pexels.com')),'Home must use genuine local work photos');
          if(width===390)assert.equal(await hero.evaluate(el=>getComputedStyle(el).filter),'none','Avoid full-screen mobile image filter');
          else assert.notEqual(await hero.evaluate(el=>getComputedStyle(el).filter),'none','Preserve desktop image treatment');
        }
        if(route==='galeria/'){
          assert.equal(instagramRequests,0,'Instagram connected before consent');
          assert.equal(await page.locator('.project-media iframe').count(),0);
          assert.equal(await page.locator('[data-load-embed]').count(),0);
          const links=await page.locator('.project-cover').evaluateAll(nodes=>nodes.map(node=>({href:node.getAttribute('href'),target:node.getAttribute('target')})));
          assert.equal(links.length,projectCount);
          assert.ok(links.every(link=>/^https:\/\/www\.instagram\.com\/p\//.test(link.href)&&link.target==='_blank'));
          assert.equal(await page.locator('.project-media img').count(),projectCount);
          const photoPaths=await page.locator('.project-media img').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('src')));
          assert.ok(photoPaths.every(path=>path?.includes('/images/trabajos/')),'Gallery images must be local');
          assert.equal(instagramRequests,0,'No Instagram requests without leaving site');
          assert.ok(await page.locator('.original-link').first().getAttribute('href'));
        }
        console.log('Performance '+width+'px '+(route||'/')+': '+kb(metrics.localBytes)+' KiB local response bodies; '+kb(metrics.scriptStyleBytes)+' KiB decoded JS/CSS; '+kb(metrics.fontBytes)+' KiB fonts. External photos blocked for deterministic test.');
      }finally{await context.close();}
    }
  }
}
