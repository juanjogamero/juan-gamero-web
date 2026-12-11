import { testBase, testBasePath } from './test-site.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { seoPages } from '../src/data/seo.mjs';
const base=testBase;
const origin=new URL(base).origin;
const phone='+34675731867';
const luminance=rgb=>rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
const ratio=(a,b)=>{const l=[luminance(a),luminance(b)].sort((x,y)=>y-x);return (l[0]+.05)/(l[1]+.05);};
export async function checkQuality(browser){
  const routes=Object.keys(seoPages);
  const html404=readFileSync('dist/404.html','utf8');
  assert.ok(html404.includes('No encontramos esta página.'),'Custom error content');
  assert.ok(!html404.includes('rel="canonical"'),'Error is not canonical');
  let contacts=0,controls=0;
  for(const width of [390,1280]){
    const context=await browser.newContext({viewport:{width,height:width===390?844:900},isMobile:width===390,hasTouch:width===390,reducedMotion:'reduce'});
    await context.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
    try{
      const page=await context.newPage();
      const cdp=await context.newCDPSession(page);
      // Chromium expone el árbol de accesibilidad real, que excluye el contenido
      // de un details cerrado y calcula el nombre accesible según el navegador.
      async function assertNamedLinks(label){
        const {nodes}=await cdp.send('Accessibility.getFullAXTree');
        const links=nodes.filter(n=>!n.ignored&&n.role?.value==='link');
        assert.ok(links.length>0,'Missing accessible links '+label);
        const unnamed=links.filter(n=>!String(n.name?.value||'').trim()).map(n=>({id:n.nodeId,domId:n.backendDOMNodeId,url:n.properties?.find(p=>p.name==='url')?.value?.value}));
        assert.deepEqual(unnamed,[],'Unnamed accessible links '+label);
        return links.length;
      }
      const pageErrors=[];
      page.on('pageerror',error=>pageErrors.push(error.message));
      for(const path of [...routes,'404.html']){
        const response=await page.goto(base+path,{waitUntil:'load'});
        assert.ok(response?.status()===200||(path==='404.html'&&response?.status()===404),'Navigation '+path);
        const skip=page.locator('.skip-to-content');
        assert.equal(await skip.count(),1,'Skip link '+path);
        await page.keyboard.press('Tab');
        assert.equal(await skip.evaluate(el=>document.activeElement===el),true,'First keyboard stop '+path);

        // Esperar al cálculo de estilos y a la carga de la tipografía antes de
        // medir. El criterio comprueba tamaño, recorte y que ningún elemento tape el enlace.
        const inspectSkip=el=>{
          const rect=el.getBoundingClientRect(),style=getComputedStyle(el);
          const hit=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
          return {x:rect.x,y:rect.y,width:rect.width,height:rect.height,right:rect.right,bottom:rect.bottom,viewportWidth:innerWidth,viewportHeight:innerHeight,clip:style.clipPath,display:style.display,visibility:style.visibility,focused:document.activeElement===el,hit:hit===el||el.contains(hit)};
        };
        await page.evaluate(()=>document.fonts.ready);
        let focusBox;
        for(let i=0;i<5;i++){
          await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
          focusBox=await skip.evaluate(inspectSkip);
          if(focusBox.focused&&focusBox.y>=0&&focusBox.x>=0&&focusBox.height>=44&&focusBox.right<=focusBox.viewportWidth&&focusBox.bottom<=focusBox.viewportHeight&&focusBox.clip==='none'&&focusBox.hit)break;
        }
        assert.ok(focusBox.focused&&focusBox.y>=0&&focusBox.x>=0&&focusBox.height>=44&&focusBox.right<=focusBox.viewportWidth&&focusBox.bottom<=focusBox.viewportHeight&&focusBox.clip==='none'&&focusBox.visibility==='visible'&&focusBox.hit,'Visible skip control '+path+' '+JSON.stringify(focusBox));
        await page.keyboard.press('Enter');
        assert.equal(await page.locator('main').evaluate(el=>document.activeElement===el),true,'Skip destination '+path);
        assert.equal(await skip.evaluate(el=>getComputedStyle(el).clipPath),'inset(50%)','Skip control recrops after leaving focus '+path);
        assert.equal(await page.locator('main').count(),1,'Main landmark '+path);
        assert.equal(await page.locator('h1').count(),1,'H1 '+path);
        const data=await page.evaluate(()=>{
          const visible=el=>el.checkVisibility({checkVisibilityCSS:true,contentVisibilityAuto:true})&&el.getClientRects().length>0;
          const links=[...document.querySelectorAll('a[href]')];
          const tel=links.filter(el=>el.getAttribute('href').startsWith('tel:')).map(el=>el.getAttribute('href'));
          const wa=links.filter(el=>el.href.startsWith('https://wa.me/')).map(el=>el.href);
          const unsafe=links.filter(el=>el.target==='_blank'&&!el.relList.contains('noopener')&&!el.relList.contains('noreferrer')).map(el=>el.href);
          const ctas=[...document.querySelectorAll('.pill.wa,.header-whatsapp,.menu-whatsapp,.footer-contact .footer-whatsapp')].filter(el=>visible(el)&&getComputedStyle(el).backgroundColor!=='rgba(0, 0, 0, 0)').map(el=>({selector:el.className,bg:getComputedStyle(el).backgroundColor,fg:getComputedStyle(el).color}));
          return {tel,wa,unsafe,ctas,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth};
        });
        assert.ok(data.tel.length&&data.wa.length,'Missing contact paths '+path);
        assert.ok(data.tel.every(href=>href==='tel:'+phone),'Wrong telephone '+path);
        assert.ok(data.wa.every(href=>new URL(href).pathname==='/'+phone.slice(1)),'Wrong WhatsApp number '+path);
        assert.deepEqual(data.unsafe,[],'Unsafe new tab links '+path);
        await assertNamedLinks(path||'/');
        if(path==='servicios/'){
          const cards=page.locator('.service-card');
          assert.equal(await cards.count(),12,'Service catalog size');
          assert.equal(await page.locator('.service-card[open]').count(),0,'Initial catalog closed');
          for(const card of await cards.all()){
            const id=await card.getAttribute('id');
            // Closed content must not appear in the accessible link collection.
            assert.equal(await card.getByRole('link').count(),0,'Closed card exposes links '+id);
            await card.locator('summary').focus();
            await page.keyboard.press('Enter');
            assert.equal(await card.getAttribute('open'),'','Keyboard opens '+id);
            assert.ok(await card.getByRole('link',{name:/Más sobre/}).isVisible(),'Service detail link '+id);
            assert.ok(await card.getByRole('link',{name:/Consultar presupuesto/}).isVisible(),'Service contact link '+id);
            await assertNamedLinks('servicios/#'+id+' (open)');
            await page.keyboard.press('Enter');
            assert.equal(await card.getAttribute('open'),null,'Keyboard closes '+id);
          }
        }
        for(const cta of data.ctas){
          const rgb=value=>value.match(/[\d.]+/g).slice(0,3).map(Number);
          assert.ok(ratio(rgb(cta.bg),rgb(cta.fg))>=4.5,'Contact CTA contrast '+path+' '+JSON.stringify(cta));
          controls++;
        }
        assert.ok(data.overflow<=2,'Horizontal overflow '+path);
        contacts+=data.tel.length+data.wa.length;
        assert.deepEqual(pageErrors,[],'Browser errors '+path);
      }
      // Exercise mobile menu keyboard close and focus restoration.
      if(width===390){
        await page.goto(base,{waitUntil:'load'});
        const menu=page.locator('#header-menu-button');
        await menu.focus();
        await page.keyboard.press('Enter');
        assert.equal(await menu.getAttribute('aria-expanded'),'true');
        await page.keyboard.press('Escape');
        assert.equal(await menu.getAttribute('aria-expanded'),'false');
        assert.equal(await menu.evaluate(el=>document.activeElement===el),true);
      }
      console.log('Quality '+width+'px: '+(routes.length+1)+' templates; keyboard skip, contact destinations, accessible link names, catalog keyboard interaction, safe tabs, CTA contrast and browser errors.');
    }finally{await context.close();}
  }
  console.log('Quality checks: '+contacts+' contact link occurrences; '+controls+' CTA contrast occurrences. No external delivery test or WCAG certification.');
}
