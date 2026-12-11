import { testBase, testBasePath } from './test-site.mjs';
import { chromium } from 'playwright';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { seoPages } from '../src/data/seo.mjs';

const base=testBase;
const origin=new URL(base).origin;
const output=process.env.VISUAL_OUTPUT||'visual-review';
const routes=[...Object.keys(seoPages),'404.html'];
const viewports=[{name:'movil',width:390,height:844},{name:'tablet',width:768,height:1024},{name:'escritorio',width:1440,height:900}];
const executablePath=['/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium'].find(existsSync);
mkdirSync(output,{recursive:true});
const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:['--no-sandbox']});
const report={generatedAt:new Date().toISOString(),commit:process.env.GITHUB_SHA||null,base,externalImages:'Pexels permitido; otros recursos externos bloqueados; enlaces externos no activados',entries:[],limitations:'Capturas Chromium con movimiento reducido y resolución CSS fija; no equivalen a revisión humana, Safari/Firefox, lectores de pantalla ni datos de campo.'};
try{
  for(const viewport of viewports){
    const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},deviceScaleFactor:1,isMobile:viewport.name==='movil',hasTouch:viewport.name!=='escritorio',reducedMotion:'reduce'});
    await context.route('**/*',r=>{
      const url=new URL(r.request().url());
      return url.origin===origin||(url.hostname==='images.pexels.com'&&r.request().resourceType()==='image')?r.continue():r.abort();
    });
    try{
      const page=await context.newPage();
      const folder=join(output,viewport.name);
      mkdirSync(folder,{recursive:true});
      for(const path of routes){
        const name=path==='404.html'?'404':path.replace(/\/$/,'').replaceAll('/','__')||'inicio';
        const entry={route:path||'/',viewport:viewport.name,width:viewport.width,height:viewport.height};
        const errors=[];
        const onError=error=>errors.push(error.message);
        page.on('pageerror',onError);
        try{
          const response=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:30000});
          entry.status=response?.status()??null;
          await page.locator('h1').first().waitFor({state:'visible',timeout:10000});
          // Materializar imágenes diferidas sin hacer clic ni contactar a terceros.
          await page.evaluate(async()=>{
            for(const image of document.images)if(image.loading==='lazy')image.loading='eager';
            await Promise.race([Promise.allSettled([...document.images].map(img=>img.decode())),new Promise(r=>setTimeout(r,12000))]);
            await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,5000))]);
            window.scrollTo(0,0);
          });
          await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
          Object.assign(entry,await page.evaluate(()=>{
            const root=document.documentElement;
            const header=document.querySelector('#global-header');
            const nav=document.querySelector('.mobile-tabbar');
            const visible=el=>el.checkVisibility({checkVisibilityCSS:true,contentVisibilityAuto:true})&&el.getClientRects().length>0;
            const images=[...document.images].filter(visible).map(img=>({url:img.currentSrc||img.src,alt:img.alt,loaded:img.complete&&img.naturalWidth>0}));
            return {title:document.title,h1:document.querySelector('h1')?.innerText||'',width:root.clientWidth,scrollWidth:root.scrollWidth,overflow:Math.max(0,root.scrollWidth-root.clientWidth),headerVisible:!!header&&visible(header),mobileBarVisible:!!nav&&visible(nav),images,brokenImages:images.filter(img=>!img.loaded)};
          }));
          entry.screenshot=viewport.name+'/'+name+'.jpg';
          await page.screenshot({path:join(output,entry.screenshot),type:'jpeg',quality:80,fullPage:true,animations:'disabled',timeout:30000});
        }catch(error){entry.error=String(error.message||error);}
        finally{page.off('pageerror',onError);entry.pageErrors=errors;report.entries.push(entry);}
        console.log(viewport.name+' '+(path||'/')+' '+(entry.error?'ERROR '+entry.error:'HTTP '+entry.status+'; overflow '+entry.overflow+'; images missing '+entry.brokenImages?.length));
      }
    }finally{await context.close();}
  }
}finally{
  await browser.close();
  const issues=report.entries.filter(e=>e.error||e.overflow>2||e.brokenImages?.length||e.pageErrors.length||!(e.status===200||(e.route==='404.html'&&e.status===404)));
  report.summary={expected:routes.length*viewports.length,recorded:report.entries.length,screenshots:report.entries.filter(e=>e.screenshot&&!e.error).length,entriesWithIssues:issues.length};
  writeFileSync(join(output,'report.json'),JSON.stringify(report,null,2)+'\n');
  const md=['# Revisión visual automática','', 'Commit: '+(report.commit||'local'),'','Capturas: '+report.summary.screenshots+'/'+report.summary.expected,'','Vistas con incidencias: '+issues.length,'', '| Dispositivo | Ruta | HTTP | Desbordamiento px | Imágenes sin cargar | Error |','|---|---|---:|---:|---:|---|',...report.entries.map(e=>'| '+e.viewport+' | '+e.route+' | '+(e.status??'—')+' | '+(e.overflow??'—')+' | '+(e.brokenImages?.length??'—')+' | '+String(e.error||e.pageErrors.join('; ')||'—').replaceAll('|','/').replaceAll('\n',' ')+' |'),'','Las capturas requieren revisión humana. Una imagen no cargada durante la ejecución puede deberse al proveedor o a la red.'];
  writeFileSync(join(output,'report.md'),md.join('\n')+'\n');
  console.log(JSON.stringify(report.summary));
}
