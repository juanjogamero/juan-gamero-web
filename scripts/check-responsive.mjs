import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

const base = 'http://127.0.0.1:4321/juan-gamero-web/';
const routes = ['', 'servicios/', 'galeria/', 'contacto/', 'servicios/rejas-de-hierro/', 'servicios/puertas-de-hierro/', 'servicios/barandas-de-hierro/', 'servicios/forja/', 'servicios/tejados-de-chapa/'];
const executablePath = ['/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium'].find(existsSync);
const browser = await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:['--no-sandbox']});
let checked=0;
try {
  for(const width of [320,360,390,430,768,1280]){
    const context=await browser.newContext({viewport:{width,height:width>=768?900:780},isMobile:width<=740,hasTouch:width<=740,deviceScaleFactor:1});
    // Isolate layout/navigation from availability of third-party photographs, fonts and Instagram.
    await context.route('**/*',route=>new URL(route.request().url()).origin==='http://127.0.0.1:4321'?route.continue():route.abort());
    const page=await context.newPage();
    for(const path of routes){
      const response=await page.goto(base+path,{waitUntil:'domcontentloaded'});
      assert.equal(response?.status(),200,path);
      await page.locator('h1').first().waitFor({state:'visible'});
      const layout=await page.evaluate(()=>({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
      assert.ok(layout.scroll<=layout.w+2,JSON.stringify({width,path,...layout}));
      if(width<=740){
        const nav=page.locator('.mobile-tabbar');
        assert.equal(await nav.locator('a').count(),4);
        assert.equal(await nav.locator('[aria-current="page"]').count(),1);
        assert.ok(await nav.isVisible());
        const menu=page.locator('#header-menu-button');
        const dropdown=page.locator('#header-mobile-nav');
        const whatsapp=page.locator('.header-whatsapp');
        assert.ok(await menu.isVisible());
        assert.ok(await whatsapp.isVisible());
        assert.ok(!(await page.locator('.header-contact').isVisible()));
        assert.match(await whatsapp.getAttribute('href'),/^https:\/\/wa\.me\/34675731867/);
        assert.equal(await whatsapp.locator('img.whatsapp-brand-icon').getAttribute('src'),'/juan-gamero-web/icons/whatsapp.svg');
        assert.equal(await whatsapp.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(37, 211, 102)');
        await menu.click();
        assert.equal(await menu.getAttribute('aria-expanded'),'true');
        assert.ok(await dropdown.isVisible());
        assert.ok(await dropdown.getByRole('link',{name:'WhatsApp',exact:true}).isVisible());
        assert.equal(await dropdown.getByRole('link',{name:'WhatsApp',exact:true}).evaluate(el=>getComputedStyle(el).color),'rgb(255, 255, 255)');
        await menu.click();
        assert.ok(!(await dropdown.isVisible()));
        const box=await nav.boundingBox(); assert.ok(box && box.y+box.height<=780+1);
        const sizes=await nav.locator('a').evaluateAll(as=>as.map(a=>a.getBoundingClientRect().height));assert.ok(sizes.every(h=>h>=44));
        await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
        const bottom=await page.locator('.footer-bottom').boundingBox();
        assert.ok(bottom && box && bottom.y+bottom.height<=box.y+2,'footer hidden by navigation '+path+' '+width);
      }
      checked++;
    }
    if(width<=740){
      await page.goto(base,{waitUntil:'domcontentloaded'});
      const nav=page.locator('.mobile-tabbar');
      await nav.getByRole('link',{name:'Servicios',exact:true}).click();
      await page.waitForURL(base+'servicios/');
      assert.equal(await page.locator('.service-card').count(),12);
      assert.equal(await page.locator('.service-card[open]').count(),0);
      await page.locator('[data-service-select]').selectOption('soldadura');
      await page.waitForURL('**/#soldadura');
      assert.ok(await page.locator('#soldadura').evaluate(el=>el.open));
      await page.locator('#soldadura summary').click();
      assert.equal(await page.locator('.service-card[open]').count(),0);
      await page.locator('.quick-nav a').first().click();
      await page.waitForURL('**/#vivienda');
      const target=await page.locator('#vivienda').boundingBox();assert.ok(target&&target.y>=62);
      await page.locator('.category-return').first().click();
      await page.waitForURL('**/#categorias');
      await page.locator('#rejas summary').click();
      await page.locator('#rejas').getByRole('link',{name:'Más sobre rejas de hierro'}).click();
      await page.waitForURL(base+'servicios/rejas-de-hierro/');
      assert.equal(await nav.locator('[aria-current="page"]').innerText(),'Servicios');
      assert.match(await page.locator('.contact-actions .wa').getAttribute('href'),/^https:\/\/wa\.me\/34675731867/);
      assert.equal(await page.locator('.contact-actions .outline').getAttribute('href'),'tel:+34675731867');
      assert.ok(await page.locator('.pill.wa').evaluateAll(els=>els.every(el=>getComputedStyle(el).color==='rgb(255, 255, 255)')));
      await page.locator('.quick-nav a').first().click();
      await page.waitForURL('**/#tipos');
      await page.locator('.questions summary').first().click();
      assert.equal(await page.locator('.questions details[open]').count(),1);
      await page.locator('.related-links').getByRole('link',{name:'Puertas y cancelas'}).click();
      await page.waitForURL(base+'servicios/puertas-de-hierro/');
      assert.match(await page.locator('h1').innerText(),/Puertas y cancelas de hierro/);
      assert.equal(await nav.locator('[aria-current="page"]').innerText(),'Servicios');
      assert.ok(await page.locator('.pill.wa').evaluateAll(els=>els.every(el=>getComputedStyle(el).color==='rgb(255, 255, 255)')));
      await page.locator('.quick-nav a').first().click();
      await page.waitForURL('**/#tipos');
      await page.locator('.related-links').getByRole('link',{name:'Barandas y pasamanos'}).click();
      await page.waitForURL(base+'servicios/barandas-de-hierro/');
      assert.match(await page.locator('h1').innerText(),/Barandas y pasamanos de hierro/);
      assert.equal(await nav.locator('[aria-current="page"]').innerText(),'Servicios');
      assert.ok(await page.locator('.pill.wa').evaluateAll(els=>els.every(el=>getComputedStyle(el).color==='rgb(255, 255, 255)')));
      await page.locator('.quick-nav a').first().click();
      await page.waitForURL('**/#tipos');
      await page.locator('.related-links').getByRole('link',{name:'Forja y decoración'}).click();
      await page.waitForURL(base+'servicios/forja/');
      assert.match(await page.locator('h1').innerText(),/Forja y decoración de hierro/);
      assert.equal(await nav.locator('[aria-current="page"]').innerText(),'Servicios');
      assert.ok(await page.locator('.pill.wa').evaluateAll(els=>els.every(el=>getComputedStyle(el).color==='rgb(255, 255, 255)')));
      await page.locator('.quick-nav a').first().click();
      await page.waitForURL('**/#tipos');
      await nav.getByRole('link',{name:'Galería',exact:true}).click();
      await page.waitForURL(base+'galeria/');
      await page.locator('[data-category-select]').selectOption('rejas');
      assert.equal(await page.locator('[data-project]:visible').count(),1);
      await page.locator('[data-category-select]').selectOption('barandas');
      assert.ok(await page.locator('[data-empty]').isVisible());
      await page.locator('[data-category-select]').selectOption('todos');
      assert.equal(await page.locator('[data-project]:visible').count(),8);
      await page.locator('#DUydCX7jKOe .project-link').click();
      await page.waitForURL(base+'servicios/tejados-de-chapa/');
      assert.match(await page.locator('h1').innerText(),/Tejados de chapa e imitación teja/);
      assert.equal(await nav.locator('[aria-current="page"]').innerText(),'Servicios');
      assert.ok(await page.locator('.pill.wa').evaluateAll(els=>els.every(el=>getComputedStyle(el).color==='rgb(255, 255, 255)')));
      await page.locator('.quick-nav a').first().click();
      await page.waitForURL('**/#tipos');
      await nav.getByRole('link',{name:'Contacto',exact:true}).click();
      await page.waitForURL(base+'contacto/');
      assert.equal(await page.locator('.channel-call').getAttribute('href'),'tel:+34675731867');
      assert.match(await page.locator('.channel-whatsapp').getAttribute('href'),/^https:\/\/wa\.me\/34675731867/);
      await nav.getByRole('link',{name:'Inicio',exact:true}).click();
      await page.waitForURL(base+'#inicio');
      const question=page.locator('.faq-question').first();
      await question.click();
      assert.equal(await question.locator('..').getAttribute('open'),'');
    }
    console.log('OK: '+width+'px — '+routes.length+' páginas');
    await context.close();
  }
  console.log('Responsive: '+checked+' vistas verificadas, navegación, filtros, preguntas frecuentes y destinos de contacto.');
}finally{await browser.close();}
