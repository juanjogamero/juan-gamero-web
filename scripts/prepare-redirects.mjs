import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { seoPages } from '../src/data/seo.mjs';
import { productionOrigin } from '../src/data/site.mjs';
const input=JSON.parse(readFileSync(new URL('../docs/legacy-redirects.json',import.meta.url),'utf8'));
export function validateRedirects(input){
  assert.ok(Array.isArray(input.redirects),'redirects must be an array');
  const existing=new Set(Object.keys(seoPages).map(r=>'/'+r));
  const sources=new Set();
  for(const entry of input.redirects){
    assert.ok(typeof entry.from==='string'&&typeof entry.to==='string'&&entry.from.startsWith('/')&&entry.to.startsWith('/'),'Use paths only');
    for(const value of [entry.from,entry.to])assert.ok(/^\/[a-zA-Z0-9._~%/-]*$/.test(value)&&!value.includes('//')&&!value.includes('..')&&!value.includes('%'),'Unsafe or non-normalized path '+value);
    assert.ok(!existing.has(entry.from),'Do not override existing route '+entry.from);
    assert.ok(existing.has(entry.to),'Unknown destination '+entry.to);
    assert.ok(entry.to!=='/','Do not redirect obsolete pages indiscriminately to homepage');
    assert.ok(!sources.has(entry.from),'Duplicate source '+entry.from);
    assert.ok(entry.from!==entry.to,'Redirect loop');
    assert.ok(typeof entry.evidence==='string'&&entry.evidence.trim(),'Need evidence of old URL '+entry.from);
    sources.add(entry.from);
  }
  for(const entry of input.redirects)assert.ok(!sources.has(entry.to),'Redirect chain '+entry.to);
  return input.redirects;
}
const entries=validateRedirects(input);
if(process.argv.includes('--check')){
  assert.throws(()=>validateRedirects({redirects:[{from:'/old/',to:'/not-found/',evidence:'test'}]}));
  assert.throws(()=>validateRedirects({redirects:[{from:'/contacto/',to:'/servicios/',evidence:'test'}]}));
  console.log('Redirect inventory: '+entries.length+' verified mappings; review completed: '+input.inventoryReviewed);
}else{
  assert.equal(input.inventoryReviewed,true,'Inventory not verified; no deployment redirect file will be generated');
  const target=process.argv[2];
  assert.ok(['apache','netlify'].includes(target),'Usage: node scripts/prepare-redirects.mjs apache|netlify [output]');
  const file=resolve(process.argv[3]||('migration-output/'+(target==='apache'?'apache-redirects.conf':'_redirects')));
  const escapeRegex=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const lines=entries.map(e=>target==='apache'?'RedirectMatch 301 ^'+escapeRegex(e.from)+'$ '+productionOrigin+e.to:e.from+' '+e.to+' 301');
  mkdirSync(dirname(file),{recursive:true});writeFileSync(file,lines.join('\n')+'\n');
  console.log('Generated '+file+'; review hosting config before applying.');
}
