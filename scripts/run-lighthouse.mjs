import { testBase, testBasePath } from './test-site.mjs';
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const base=process.env.LIGHTHOUSE_BASE||testBase;
assert.ok(base.endsWith('/'),'Base URL must end in /');
const output=process.env.LIGHTHOUSE_OUTPUT||'lighthouse-review';
const routes=['','servicios/','galeria/','contacto/','servicios/rejas-de-hierro/','zonas/casariche/','zonas/lora-de-estepa/'];
const modes=['mobile','desktop'];
const plan=routes.flatMap(route=>Array.from({length:route===''?3:1},(_,i)=>({route,attempt:i+1})));
const metrics={'first-contentful-paint':'FCP','largest-contentful-paint':'LCP','total-blocking-time':'TBT','cumulative-layout-shift':'CLS','speed-index':'SpeedIndex','total-byte-weight':'Bytes'};
const categories=['performance','accessibility','best-practices','seo'];
const bin=process.env.LIGHTHOUSE_BIN||'lighthouse';
const results=[];
mkdirSync(output,{recursive:true});
for(const mode of modes){
  const dir=join(output,mode);
  mkdirSync(dir,{recursive:true});
  for(const {route,attempt} of plan){
    const name=(route.replace(/\/$/,'').replaceAll('/','__')||'inicio')+(route===''?'-'+attempt:'');
    const url=new URL(route,base).href;
    const file=join(dir,name+'.json');
    const args=[url,'--quiet','--output=json','--output-path='+file,'--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage','--max-wait-for-load=45000',...(mode==='desktop'?['--preset=desktop']:[])];
    const run=spawnSync(bin,args,{encoding:'utf8',timeout:150000,maxBuffer:8*1024*1024});
    const item={mode,route:route||'/',attempt,url,report:mode+'/'+name+'.json'};
    try{
      if(run.error||run.status!==0)throw Error(run.error?.message||'Lighthouse exit '+run.status+' '+(run.stderr||'').slice(-1200));
      if(!existsSync(file))throw Error('Missing report');
      const lhr=JSON.parse(readFileSync(file,'utf8'));
      if(lhr.runtimeError)throw Error(lhr.runtimeError.message||lhr.runtimeError.code);
      if(!lhr.categories?.performance||lhr.categories.performance.score===null)throw Error('No performance score');
      item.version=lhr.lighthouseVersion;
      item.fetchTime=lhr.fetchTime;
      item.scores=Object.fromEntries(categories.map(key=>[key,lhr.categories[key]?.score==null?null:Math.round(lhr.categories[key].score*100)]));
      item.metrics=Object.fromEntries(Object.entries(metrics).map(([id,key])=>[key,lhr.audits[id]?.numericValue??null]));
      item.warnings=lhr.runWarnings||[];
      item.indexability=lhr.audits['is-crawlable']?.score??null;
      // Guardar oportunidades y fallos, no solo el número global.
      item.findings=Object.values(lhr.audits).filter(a=>typeof a.score==='number'&&a.score<0.9&&a.scoreDisplayMode!=='notApplicable'&&a.id!=='is-crawlable').map(a=>({id:a.id,title:a.title,score:a.score,displayValue:a.displayValue||null,savingsMs:a.details?.overallSavingsMs??null,savingsBytes:a.details?.overallSavingsBytes??null})).sort((a,b)=>(b.savingsMs||0)-(a.savingsMs||0));
      console.log('LIGHTHOUSE '+JSON.stringify({mode,route:item.route,attempt,scores:item.scores,metrics:item.metrics,indexability:item.indexability,warnings:item.warnings,topFindings:item.findings.slice(0,8).map(f=>f.id)}));
    }catch(error){item.error=String(error.message||error);console.error('LIGHTHOUSE ERROR '+mode+' '+url+' '+item.error);}
    results.push(item);
  }
}
const summary={commit:process.env.GITHUB_SHA||null,base,generatedAt:new Date().toISOString(),expected:plan.length*modes.length,successful:results.filter(x=>!x.error).length,results};
const median=values=>{const n=values.filter(x=>typeof x==='number'&&Number.isFinite(x)).sort((a,b)=>a-b);return n.length===3?n[1]:null;};
summary.homeMedian=Object.fromEntries(modes.map(mode=>{
  const rows=results.filter(r=>r.mode===mode&&r.route==='/'&&!r.error);
  return [mode,{valid:rows.length,scores:Object.fromEntries(categories.map(k=>[k,median(rows.map(r=>r.scores[k]))])),metrics:Object.fromEntries(Object.values(metrics).map(k=>[k,median(rows.map(r=>r.metrics[k]))]))}];
}));
console.log('LIGHTHOUSE HOME MEDIAN '+JSON.stringify(summary.homeMedian));
writeFileSync(join(output,'summary.json'),JSON.stringify(summary,null,2)+'\n');
const n=(x,key)=>x.metrics?.[key]==null?'—':key==='CLS'?x.metrics[key].toFixed(3):key==='Bytes'?Math.round(x.metrics[key]/1024)+' KiB':Math.round(x.metrics[key])+' ms';
const md=['# Auditoría Lighthouse de laboratorio','', 'Commit: '+(summary.commit||'local'),'','Mediciones válidas: '+summary.successful+'/'+summary.expected,'','| Perfil | Ruta (intento) | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | TBT | CLS | Transferencia |','|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|',...results.map(x=>'| '+x.mode+' | '+x.route+' ('+x.attempt+') | '+categories.map(k=>x.scores?.[k]??'—').join(' | ')+' | '+['FCP','LCP','TBT','CLS','Bytes'].map(k=>n(x,k)).join(' | ')+' |'),'','La vista previa se protege con noindex: un fallo de indexabilidad es intencionado. Las puntuaciones SEO no representan ranking. Tres ejecuciones de portada por perfil; las demás rutas tienen una única medición. La mediana es por métrica, no datos de usuarios. TBT no es INP. Los recursos de Pexels se cargan sin bloquear; los resultados dependen del entorno. Repetir tras sustituir fotos y desplegar en producción.'];
md.push('','## Medianas de portada','','| Perfil | Mediciones válidas | Rendimiento | LCP | TBT | CLS |','|---|---:|---:|---:|---:|---:|',...modes.map(mode=>{const m=summary.homeMedian[mode];return '| '+mode+' | '+m.valid+' | '+(m.scores.performance??'—')+' | '+['LCP','TBT','CLS'].map(k=>n(m,k)).join(' | ')+' |';}));
for(const x of results.filter(x=>x.error))md.push('',x.mode+' '+x.route+': '+x.error);
writeFileSync(join(output,'summary.md'),md.join('\n')+'\n');
console.log('LIGHTHOUSE SUMMARY '+JSON.stringify({expected:summary.expected,successful:summary.successful}));
if(summary.successful!==summary.expected)process.exitCode=1;
