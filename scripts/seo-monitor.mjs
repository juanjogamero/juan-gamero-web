import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, join, relative, isAbsolute, sep } from 'node:path';
import { seoPages } from '../src/data/seo.mjs';
import { productionUrl, isIndexableRoute } from '../src/data/site.mjs';

const targets=Object.keys(seoPages).filter(r=>isIndexableRoute(r,seoPages));
const services=targets.filter(r=>r.startsWith('servicios/')&&r!=='servicios/').map(r=>r.split('/')[1]);
const towns=targets.filter(r=>r.startsWith('zonas/')).map(r=>r.split('/')[1]);
const channels=['telefono','whatsapp','otro','desconocido'];
const sources=['google-organico','google-maps','instagram','recomendacion','otro','desconocido'];
const count=n=>Number.isSafeInteger(n)&&n>=0;
const day=s=>{assert.match(s,/^\d{4}-\d{2}-\d{2}$/,'Use YYYY-MM-DD');const t=Date.parse(s+'T00:00:00Z');assert.ok(Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s,'Invalid date');return t/86400000;};
const period=p=>{assert.ok(p&&day(p.end)-day(p.start)===27,'Use 28 inclusive days');return p;};
const group=r=>r.startsWith('zonas/')?'localidades':r.startsWith('servicios/')&&r!=='servicios/'?'servicios':'generales';
const metrics=m=>{assert.ok(count(m.clicks)&&count(m.impressions)&&m.clicks<=m.impressions,'Invalid search counts');assert.ok(m.impressions===0?m.position===null:typeof m.position==='number'&&Number.isFinite(m.position)&&m.position>=1,'Invalid position');return {clicks:m.clicks,impressions:m.impressions,ctr:m.impressions?m.clicks/m.impressions:null,position:m.position};};
const unknown='desconocido';
const sums=rows=>rows.reduce((a,x)=>({solicitudes:a.solicitudes+x.solicitudes,presupuestos:a.presupuestos+x.presupuestos,aceptados:a.aceptados+x.aceptados}),{solicitudes:0,presupuestos:0,aceptados:0});
function validate(input){
  const p=period(input.period);
  assert.equal(input.searchType,'web','Use Search Console Web only');
  assert.equal(input.scope,'all-countries-all-devices','Keep the same unfiltered country/device scope');
  assert.ok(Array.isArray(input.pages)&&Array.isArray(input.focusQueries),'Search data must be arrays');
  const pages=new Map(),queries=new Map();
  for(const [list,map,query] of [[input.pages,pages,false],[input.focusQueries,queries,true]]){
    for(const row of list){
      assert.ok(targets.includes(row.route),'Unknown commercial route '+row.route);
      assert.ok(!map.has(row.route),'Duplicate route '+row.route);
      if(query)assert.equal(row.query,seoPages[row.route].focus,'Exact target query required');
      map.set(row.route,metrics(row));
    }
  }
  const total=input.propertyTotal===null?null:metrics(input.propertyTotal);
  const gbp=input.businessProfile===null?null:input.businessProfile;
  if(gbp)for(const k of ['websiteClicks','callButtonClicks','directionRequests'])assert.ok(gbp[k]===null||count(gbp[k]),'Invalid GBP metric '+k);
  assert.ok(input.leads===null||Array.isArray(input.leads),'leads must be null or aggregated rows');
  const leads=input.leads;
  if(leads){
    const keys=new Set();
    for(const r of leads){
      assert.deepEqual(Object.keys(r).sort(),['service','town','channel','source','solicitudes','presupuestos','aceptados'].sort(),'Only anonymous aggregate fields allowed');
      assert.ok([...services,unknown,'otro'].includes(r.service)&&[...towns,unknown,'otro'].includes(r.town)&&channels.includes(r.channel)&&sources.includes(r.source),'Unknown lead grouping');
      assert.ok([r.solicitudes,r.presupuestos,r.aceptados].every(count)&&r.aceptados<=r.presupuestos&&r.presupuestos<=r.solicitudes,'Counts must refer to the same enquiry cohort');
      const key=[r.service,r.town,r.channel,r.source].join('|');assert.ok(!keys.has(key),'Duplicate aggregate cell');keys.add(key);
    }
  }
  return {period:p,total,gbp,pages,queries,leads};
}
function summarize(current,previous=null){
  const c=validate(current),p=previous?validate(previous):null;
  if(p)assert.equal(day(c.period.start)-day(p.period.end),1,'Compare consecutive non-overlapping 28-day periods');
  const delta=(a,b)=>a===null||b===null?null:a-b;
  const changes=(a,b)=>!a||!b?null:{clicks:delta(a.clicks,b.clicks),impressions:delta(a.impressions,b.impressions),ctr:delta(a.ctr,b.ctr),position:delta(a.position,b.position)};
  const breakdown=(rows,key)=>rows===null?null:Object.entries(Object.groupBy(rows,x=>x[key])).map(([value,list])=>({value,...sums(list)})).sort((a,b)=>b.solicitudes-a.solicitudes);
  return {period:c.period,previousPeriod:p?.period??null,propertyTotal:c.total,propertyChange:changes(c.total,p?.total),
    coverage:{targetPages:targets.length,reportedPages:c.pages.size,reportedFocusQueries:c.queries.size},
    pages:targets.map(route=>({route:route||'/',url:productionUrl(route),group:group(route),query:seoPages[route].focus,page:c.pages.get(route)??null,focusQuery:c.queries.get(route)??null,pageChange:changes(c.pages.get(route),p?.pages.get(route)),focusChange:changes(c.queries.get(route),p?.queries.get(route))})),
    businessProfile:c.gbp,leads:c.leads===null?null:{total:sums(c.leads),byService:breakdown(c.leads,'service'),byTown:breakdown(c.leads,'town'),byChannel:breakdown(c.leads,'channel'),bySource:breakdown(c.leads,'source')},
    notes:['Blank means unmeasured, not zero. Property totals are taken from the Search Console chart, never reconstructed from page or query rows.','Business Profile call clicks are not received calls. Enquiries are manually deduplicated aggregates, not web conversion tracking. No attribution inferred from Search Console clicks.']};
}
const template={period:{start:null,end:null},searchType:'web',scope:'all-countries-all-devices',propertyTotal:null,pages:[],focusQueries:[],businessProfile:null,leads:null};
const privateDir=resolve('private-seo');
const safePath=name=>{const path=resolve(name);const rel=relative(privateDir,path);assert.ok(rel&&!isAbsolute(rel)&&rel!=='..'&&!rel.startsWith('..'+sep),'Keep real input and output inside private-seo/');return path;};
const format=x=>x===null||x===undefined?'—':String(x);
const pct=x=>x===null||x===undefined?'—':(100*x).toFixed(2)+'%';
const mrow=x=>[format(x?.clicks),format(x?.impressions),pct(x?.ctr),x?.position==null?'—':x.position.toFixed(2)];
function markdown(r){
  const rows=['# Informe SEO — '+r.period.start+' a '+r.period.end,'','Datos de páginas disponibles: '+r.coverage.reportedPages+'/'+r.coverage.targetPages+'. Consultas objetivo exactas: '+r.coverage.reportedFocusQueries+'/'+r.coverage.targetPages+'.','',
  '| Total de propiedad | Clics | Impresiones | CTR | Posición media |','|---|---:|---:|---:|---:|','| Google web | '+mrow(r.propertyTotal).join(' | ')+' |','',
  '| Página | Clics | Impresiones | CTR | Posición media | Consulta objetivo: clics | Cambio clics página |','|---|---:|---:|---:|---:|---:|---:|',
  ...r.pages.map(x=>'| '+x.route+' | '+mrow(x.page).join(' | ')+' | '+format(x.focusQuery?.clicks)+' | '+format(x.pageChange?.clicks)+' |'),'',
  '## Ficha de empresa','',r.businessProfile?'Clics web: '+format(r.businessProfile.websiteClicks)+'; clics en llamada: '+format(r.businessProfile.callButtonClicks)+'; solicitudes de indicaciones: '+format(r.businessProfile.directionRequests):'Sin datos confirmados.','','## Solicitudes recibidas',''];
  if(r.leads){
    rows.push('Solicitudes únicas: '+r.leads.total.solicitudes+'; presupuestos emitidos: '+r.leads.total.presupuestos+'; aceptados: '+r.leads.total.aceptados+'.');
    for(const [name,key] of [['Servicio','byService'],['Localidad','byTown'],['Canal','byChannel'],['Procedencia declarada','bySource']]){
      rows.push('','### '+name,'','| Grupo | Solicitudes | Presupuestos | Aceptados |','|---|---:|---:|---:|',...r.leads[key].map(x=>'| '+x.value+' | '+x.solicitudes+' | '+x.presupuestos+' | '+x.aceptados+' |'));
    }
  }else rows.push('Sin registro agregado confirmado; no se interpreta como cero.');
  rows.push('','## Interpretación','',...r.notes.map(n=>'- '+n),'');
  return rows.join('\n');
}
const [command,...args]=process.argv.slice(2);
if(command==='--self-test'){
  assert.equal(targets.length,34);assert.equal(services.length,12);assert.equal(towns.length,18);
  const a={...template,period:{start:'2026-01-01',end:'2026-01-28'},propertyTotal:{clicks:2,impressions:20,position:5},pages:[{route:'',clicks:2,impressions:20,position:5}]};
  const b={...template,period:{start:'2026-01-29',end:'2026-02-25'},propertyTotal:{clicks:4,impressions:20,position:4},pages:[{route:'',clicks:4,impressions:20,position:4}],focusQueries:[{route:'',query:seoPages[''].focus,clicks:1,impressions:10,position:6}],leads:[{service:services[0],town:towns[0],channel:'whatsapp',source:'desconocido',solicitudes:3,presupuestos:2,aceptados:1}]};
  const r=summarize(b,a);assert.equal(r.propertyChange.clicks,2);assert.equal(r.propertyChange.position,-1);assert.equal(r.pages[0].page.ctr,.2);assert.equal(r.pages[1].page,null);assert.equal(r.leads.total.aceptados,1);assert.equal(r.leads.byTown[0].solicitudes,3);assert.ok(markdown(r).includes('Solicitudes únicas: 3'));
  assert.throws(()=>summarize({...b,pages:[...b.pages,...b.pages]}));assert.throws(()=>summarize({...b,leads:[{...b.leads[0],aceptados:5}]}));assert.throws(()=>summarize({...b,leads:[{...b.leads[0],name:'synthetic forbidden field'}]}));assert.throws(()=>summarize(b,b));assert.throws(()=>summarize({...b,period:{start:'2026-02-30',end:'2026-03-29'}}));assert.equal(summarize({...b,propertyTotal:null,leads:null}).leads,null);
  console.log('SEO monitor self-test passed: 34 targets, 12 services, 18 towns; synthetic data only.');
}else if(command==='--init'){
  mkdirSync(privateDir,{recursive:true});const file=join(privateDir,'period-template.json');assert.ok(!existsSync(file),'Template already exists; not overwriting');writeFileSync(file,JSON.stringify(template,null,2)+'\n',{flag:'wx'});console.log('Created '+file);
}else if(command==='--report'){
  assert.ok(args[0],'Usage: --report private-seo/current.json [private-seo/previous.json]');
  const read=p=>JSON.parse(readFileSync(safePath(p),'utf8'));const result=summarize(read(args[0]),args[1]?read(args[1]):null);
  const dest=join(privateDir,'report-'+result.period.start);mkdirSync(dest,{recursive:true});writeFileSync(join(dest,'report.json'),JSON.stringify(result,null,2)+'\n');writeFileSync(join(dest,'report.md'),markdown(result));console.log('Report saved privately in '+dest);
}else throw Error('Use --init, --report or --self-test');
