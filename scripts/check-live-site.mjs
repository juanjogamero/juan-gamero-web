import assert from 'node:assert/strict';
import { seoPages } from '../src/data/seo.mjs';
import { productionOrigin, productionUrl, isIndexableRoute } from '../src/data/site.mjs';
import { legalRoutes } from '../src/data/legal.mjs';
import { chromium } from 'playwright';

const routes=Object.keys(seoPages);
const indexable=routes.filter(r=>isIndexableRoute(r,seoPages));
const expectedRobots=r=>isIndexableRoute(r,seoPages)?'index, follow, max-image-preview:large':'noindex, nofollow';
function checkPage(route,record){
  assert.equal(record.status,200,'HTTP '+route);
  assert.equal(record.url,productionUrl(route),'Final URL '+route);
  assert.equal(record.title,seoPages[route].title,'Title '+route);
  assert.deepEqual(record.description,[seoPages[route].description],'Description '+route);
  assert.deepEqual(record.robots,[expectedRobots(route)],'Robots '+route);
  assert.deepEqual(record.canonical,isIndexableRoute(route,seoPages)?[productionUrl(route)]:[],'Canonical '+route);
  assert.equal(record.h1.length,1,'H1 '+route);
  assert.ok(record.h1[0]?.trim(),'Empty H1 '+route);
  if(isIndexableRoute(route,seoPages))assert.doesNotMatch(record.headerRobots||'',/noindex|\bnone\b/i,'HTTP robots '+route);
}
function checkSitemap(xml){
  const urls=[...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(m=>m[1].trim());
  assert.deepEqual(urls.sort(),indexable.map(productionUrl).sort(),'Sitemap URLs');
}
function checkRobots(body){
  assert.ok(body.split(/\r?\n/).some(l=>l.trim()===('Sitemap: '+productionUrl('sitemap.xml'))),'Missing sitemap declaration');
  assert.match(body,/User-agent:\s*\*/i);
  assert.doesNotMatch(body,/^\s*Disallow:\s*\/\s*(?:#.*)?$/mi,'Whole-site crawler block; inspect policy');
}
function selfTest(){
  assert.equal(routes.length,37);assert.equal(indexable.length,34);assert.equal(legalRoutes.length,3);
  const r={status:200,url:productionOrigin+'/',title:seoPages[''].title,description:[seoPages[''].description],robots:[expectedRobots('')],canonical:[productionOrigin+'/'],h1:['Carpintería metálica'],headerRobots:''};
  checkPage('',r);assert.throws(()=>checkPage('',{...r,status:404}));assert.throws(()=>checkPage('',{...r,robots:['noindex']}));assert.throws(()=>checkPage('',{...r,headerRobots:'noindex'}));assert.throws(()=>checkPage('',{...r,canonical:[]}));
  const xml='<urlset>'+indexable.map(route=>'<url><loc>'+productionUrl(route)+'</loc></url>').join('')+'</urlset>';
  checkSitemap(xml);assert.throws(()=>checkSitemap(xml+'<loc>'+productionUrl(legalRoutes[0])+'</loc>'));checkRobots('User-agent: *\nAllow: /\nSitemap: '+productionUrl('sitemap.xml'));assert.throws(()=>checkRobots('User-agent: *\nDisallow: /\nSitemap: '+productionUrl('sitemap.xml')));
  console.log('Live site verifier self-test passed: 37 pages, 34 sitemap URLs; no external requests.');
}
if(process.argv.includes('--self-test'))selfTest();
else if(process.argv.includes('--live')){
  const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  const context=await browser.newContext({ignoreHTTPSErrors:false});
  const page=await context.newPage();
  const failures=[];
  const request=async url=>{
    const response=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(20000),headers:{'User-Agent':'Gamero release verification'}});
    return {status:response.status,location:response.headers.get('location'),headers:response.headers,body:await response.text()};
  };
  async function check(label,fn){try{await fn();console.log('OK '+label);}catch(e){failures.push({label,error:e.message});console.error('FAIL '+label+': '+e.message);}}
  const parse=html=>page.evaluate(html=>{
    const doc=new DOMParser().parseFromString(html,'text/html');
    const attr=(s,a)=>[...doc.querySelectorAll(s)].map(x=>x.getAttribute(a));
    return {title:doc.title,description:attr('meta[name="description"]','content'),robots:attr('meta[name="robots"]','content'),canonical:attr('link[rel="canonical"]','href'),h1:[...doc.querySelectorAll('h1')].map(x=>x.textContent.trim())};
  },html);
  try{
    for(const route of routes)await check('page '+(route||'/'),async()=>{
      const url=productionUrl(route),r=await request(url);
      checkPage(route,{...await parse(r.body),status:r.status,url,headerRobots:r.headers.get('x-robots-tag')});
    });
    await check('robots.txt',async()=>{const r=await request(productionUrl('robots.txt'));assert.equal(r.status,200);checkRobots(r.body);});
    await check('sitemap.xml',async()=>{const r=await request(productionUrl('sitemap.xml'));assert.equal(r.status,200);checkSitemap(r.body);});
    await check('HTTP 404',async()=>{const r=await request(productionUrl('comprobacion-ruta-inexistente-9e45c88f/'));assert.equal(r.status,404);const p=await parse(r.body);assert.ok(p.robots.some(x=>/noindex/i.test(x))||/noindex/i.test(r.headers.get('x-robots-tag')||''));assert.equal(p.canonical.length,0);});
    const host=new URL(productionOrigin).hostname;
    for(const url of ['http://'+host+'/','http://www.'+host+'/','https://www.'+host+'/'])await check('redirect '+url,async()=>{
      let next=url;const visited=new Set();
      for(let i=0;i<4;i++){assert.ok(!visited.has(next),'Redirect loop');visited.add(next);const r=await request(next);if(next===productionOrigin+'/'){assert.equal(r.status,200);return;}assert.ok([301,308].includes(r.status),'Permanent redirect required');assert.ok(r.location,'Missing Location');next=new URL(r.location,next).href;assert.ok([host,'www.'+host].includes(new URL(next).hostname),'Unexpected redirect host');}
      throw Error('Too many redirects');
    });
  }finally{await browser.close();}
  console.log(JSON.stringify({origin:productionOrigin,checkedPages:routes.length,failures},null,2));
  if(failures.length)process.exitCode=1;
}else throw Error('Use --self-test or explicitly --live');
