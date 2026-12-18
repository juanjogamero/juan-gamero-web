import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

// Public, individually verified posts of the workshop; no generative alteration or watermark removal.
const codes = ['DVTaD5HjL3A','DUycs_VDCgH','DUydCX7jKOe','DUycOa6jPZ_','DUyaZOjjLx_','DUyaKrDDF2Y','DUya1uKjFed','DUybMcLDO3F','DUxzJvvjGCM','DUxzEkVjKiS','DUxy-FsjBzq','DUybpXHDD6x'];
const base = 'public/images/trabajos';
const ua='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const headers={ 'User-Agent':ua, 'Accept-Language':'es-ES,es;q=0.9,en;q=0.8' };
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'");
async function getImageUrl(code){
  const url='https://www.instagram.com/p/'+code+'/';
  const page=await fetch(url,{headers,signal:AbortSignal.timeout(25000)});
  const html=await page.text();
  console.log(code+' page status '+page.status+' bytes '+html.length);
  for(const re of [/<meta\s+property="og:image"\s+content="([^"]+)"/i,/<meta\s+content="([^"]+)"\s+property="og:image"/i,/"display_url":"(https?:[^"]+)"/i,/"image_url":"(https?:[^"]+)"/i]){
    const match=html.match(re);
    if(match){const img=decode(match[1].replace(/\\u0026/g,'&').replace(/\\\//g,'/'));if(img.startsWith('https://')&&!img.includes('profile_pic'))return img;}
  }
  return 'https://www.instagram.com/p/'+code+'/media/?size=l';
}
await mkdir(base,{recursive:true});
for(const code of codes){
  const imageURL=await getImageUrl(code);
  const r=await fetch(imageURL,{headers:{...headers,Referer:'https://www.instagram.com/'},signal:AbortSignal.timeout(30000)});
  const contentType=r.headers.get('content-type')||'';
  if(!r.ok||!contentType.startsWith('image/'))throw Error(code+' image unavailable: '+r.status+' '+contentType);
  const bytes=Buffer.from(await r.arrayBuffer());
  if(bytes.length<10000||bytes.length>25e6)throw Error(code+' invalid image size '+bytes.length);
  const input=sharp(bytes,{limitInputPixels:50e6});const meta=await input.metadata();
  if((meta.width||0)<350||(meta.height||0)<350)throw Error(code+' image too small '+meta.width+'x'+meta.height);
  const out=await input.rotate().resize({width:1100,height:1100,fit:'inside',withoutEnlargement:true}).webp({quality:82,effort:5}).toBuffer();
  await writeFile(join(base,code+'.webp'),out);
  console.log('DOWNLOADED '+code+' '+meta.width+'x'+meta.height+' '+bytes.length+' -> '+out.length);
}
console.log('INSTAGRAM PHOTO IMPORT COMPLETE '+codes.length);
