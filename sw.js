/* İnternetsiz oyun ve otomatik güncelleme / offline play and automatic updates
   Oyun her açılışta bütün dosyaları sunucudakiyle karşılaştırır. Biri bile değiştiyse yeni sürümün
   TAMAMI indirilir, sonra eskisinin yerine geçer: sürüm numarası artırmak gerekmez.
   Projeye yeni dosya eklersen aşağıdaki listeye de ekle. / List any new file here too. */
const FILES=['index.html','kelimeler.js','words-en.js','sarkilar.js','manifest.webmanifest',
  'fonts/rubik-latin.woff2','fonts/rubik-latin-ext.woff2','fonts/paytone-latin.woff2','fonts/paytone-latin-ext.woff2',
  'icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
const PRE='kafadan-gelme-',META=PRE+'meta',ROOT=new URL('./',self.location).href;
const current=async()=>{const r=await(await caches.open(META)).match(ROOT+'current');return r?r.text():''};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha=b=>crypto.subtle.digest('SHA-256',b).then(hex);

/* Tarayıcı eski dosyayı kendi belleğinden kullanmasın: saklanan sayfada betik adreslerine sürüm eklenir */
async function stamp(f,r,v){
  const h={'Content-Type':r.headers.get('Content-Type')||'','Cache-Control':'no-store'};
  if(f!=='index.html')return new Response(await r.arrayBuffer(),{headers:h});
  return new Response((await r.text()).replace(/(<script src="[^"?:]+\.js)"/g,`$1?v=${v}"`),{headers:h});
}

async function refresh(){
  const res=await Promise.all(FILES.map(f=>fetch(ROOT+f,{cache:'no-cache'})));
  if(res.some(r=>!r.ok||r.redirected))throw new Error('incomplete');
  const sums=await Promise.all(res.map(async r=>sha(await r.clone().arrayBuffer())));
  const name=PRE+(await sha(new TextEncoder().encode(sums.join()))).slice(0,16),old=await current();
  if(name===old)return'ready';
  const c=await caches.open(name);
  await Promise.all(FILES.map(async(f,i)=>c.put(ROOT+f,await stamp(f,res[i],name.slice(-16)))));
  await(await caches.open(META)).put(ROOT+'current',new Response(name));
  for(const k of await caches.keys())if(k.startsWith(PRE)&&k!==name&&k!==META)await caches.delete(k);
  return old?'updated':'ready';
}
const tell=async t=>{for(const c of await self.clients.matchAll({includeUncontrolled:true}))if(c.url.startsWith(ROOT))c.postMessage({t})};
let busy=null;
const check=()=>busy??=refresh().then(tell).catch(async()=>{if(await current())await tell('ready')}).finally(()=>busy=null);

self.addEventListener('install',e=>e.waitUntil(refresh().then(tell).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='check')e.waitUntil(check())});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);u.search=u.hash='';
  if(e.request.method!=='GET'||!u.href.startsWith(ROOT))return;
  const key=u.href===ROOT?ROOT+'index.html':u.href;
  if(!FILES.includes(key.slice(ROOT.length)))return;
  e.respondWith((async()=>{const n=await current(),r=n&&await(await caches.open(n)).match(key);return r||fetch(e.request)})());
});
