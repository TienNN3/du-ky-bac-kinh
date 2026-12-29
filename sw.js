'use strict';
// Only public files in the trip's scope. No private sync, weather or navigation queries are cached.
const VERSION='89b26d2b78',PREFIX='duky-bac-kinh-',CACHE=PREFIX+VERSION;
const root=self.registration.scope;
const url=path=>new URL(path,root).href;
const core=['index.html','universal.html','journey.js','journey.css','universal.css','universal.js','food-data.js','food-guide.css','food-guide.js','cloud.js','wallet-sync.js','assets/map-data.js'];
const assets=[
 "assets/food/baozi.webp",
 "assets/food/boiledfish.webp",
 "assets/food/borscht.webp",
 "assets/food/candied.webp",
 "assets/food/charsiu.webp",
 "assets/food/cold-noodles.webp",
 "assets/food/dough.webp",
 "assets/food/douzhi.webp",
 "assets/food/duck.webp",
 "assets/food/french.webp",
 "assets/food/goose.webp",
 "assets/food/har-gow.webp",
 "assets/food/hotpot.webp",
 "assets/food/huaiyang.webp",
 "assets/food/jiaozi.webp",
 "assets/food/kungpao.webp",
 "assets/food/lamb.webp",
 "assets/food/mushroom.webp",
 "assets/food/oyster.webp",
 "assets/food/pizza.webp",
 "assets/food/pork.webp",
 "assets/food/seacucumber.webp",
 "assets/food/seafood.webp",
 "assets/food/soup.webp",
 "assets/food/squirrelfish.webp",
 "assets/food/steak.webp",
 "assets/food/stinky.webp",
 "assets/food/tasting.webp",
 "assets/food/tofu-pudding.webp",
 "assets/food/tofu.webp",
 "assets/food/venues/bao-du-feng.jpg",
 "assets/food/venues/baodu-zhang.jpg",
 "assets/food/venues/bianyifang.png",
 "assets/food/venues/dadi.jpg",
 "assets/food/venues/donglaishun.jpg",
 "assets/food/venues/duyichu.jpg",
 "assets/food/venues/emei.jpg",
 "assets/food/venues/fangshan.jpg",
 "assets/food/venues/fengzeyuan.jpg",
 "assets/food/venues/fuhuazhai.jpg",
 "assets/food/venues/huatianyanji.jpg",
 "assets/food/venues/huguosi.jpg",
 "assets/food/venues/jubaoyuan.jpg",
 "assets/food/venues/kaorouji.jpg",
 "assets/food/venues/lai-jin-yuxuan.jpg",
 "assets/food/venues/lili.jpg",
 "assets/food/venues/makai-diananmen.jpg",
 "assets/food/venues/menkuang-luzhu.jpg",
 "assets/food/venues/no-69-fangzhuanchang-zhajiangmian.jpg",
 "assets/food/venues/qingyunlou.jpg",
 "assets/food/venues/quanjude.jpg",
 "assets/food/venues/shaguoju.png",
 "assets/food/venues/siji.png",
 "assets/food/venues/taifeng-lou.jpg",
 "assets/food/venues/tanjiacai-beijing-hotel.jpg",
 "assets/food/venues/tianxingju.jpg",
 "assets/food/venues/tong-he-ju-yuetan-south-street.jpg",
 "assets/food/venues/weidairy.png",
 "assets/food/venues/xilaishun.png",
 "assets/food/venues/yaerliji.jpg",
 "assets/food/zhajiang.webp",
 "assets/itinerary-flight.webp",
 "assets/itinerary-plum-roof.webp",
 "assets/jpeg-4b3fdbb019918858.jpeg",
 "assets/jpeg-79313c9c219be5b1.jpeg",
 "assets/jpeg-b7ec5915ba6bb1ff.jpeg",
 "assets/juyongguan-entrance.jpg",
 "assets/juyongguan-sunset.jpg",
 "assets/map-data.js",
 "assets/nearby-beiding.webp",
 "assets/nearby-dashilan.webp",
 "assets/nearby-ditan.webp",
 "assets/nearby-fangjia.webp",
 "assets/nearby-guo.webp",
 "assets/nearby-honglou.webp",
 "assets/nearby-huguang.webp",
 "assets/nearby-yongdingmen.webp",
 "assets/ttf-152f87e71f5ddb60.ttf",
 "assets/ttf-5df1cb3390503cb8.ttf",
 "assets/ttf-7d74015e950c2fb6.ttf",
 "assets/ubr-citywalk.webp",
 "assets/ubr-harry.webp",
 "assets/ubr-hogwarts.webp",
 "assets/ubr-jurassic.webp",
 "assets/ubr-minion.webp",
 "assets/ubr-panda.webp",
 "assets/ubr-pizza.webp",
 "assets/ubr-transformers.webp",
 "assets/webp-0104051ed48326b0.webp",
 "assets/webp-0229746b29039ffd.webp",
 "assets/webp-04e34ef26e244318.webp",
 "assets/webp-0958efa6cff2b4cf.webp",
 "assets/webp-0ae770e4bc2e09ba.webp",
 "assets/webp-0deac275889281cc.webp",
 "assets/webp-100f06624ac1194a.webp",
 "assets/webp-1145d2052ee82387.webp",
 "assets/webp-1286dc0ece456c6e.webp",
 "assets/webp-1473defbd2fee4ca.webp",
 "assets/webp-150dbafa869d8749.webp",
 "assets/webp-1632f380fa93e26d.webp",
 "assets/webp-188e5a83f8201e78.webp",
 "assets/webp-1db872ef7b904d8d.webp",
 "assets/webp-1ddeaccf2a0a1e98.webp",
 "assets/webp-224912001a864a61.webp",
 "assets/webp-2391d8329d011bc5.webp",
 "assets/webp-242956479d9d1ceb.webp",
 "assets/webp-2a857225a25c4614.webp",
 "assets/webp-2b17467a1c0eabd9.webp",
 "assets/webp-2b4ff48915a88f92.webp",
 "assets/webp-2b90508c5119abdb.webp",
 "assets/webp-2c9616291a429a5b.webp",
 "assets/webp-2e35fe9114b8ff97.webp",
 "assets/webp-2f26069b1d634859.webp",
 "assets/webp-31a63419e015f040.webp",
 "assets/webp-3585396f1661b758.webp",
 "assets/webp-3765c6e2fcfa7347.webp",
 "assets/webp-37eda046a22f666b.webp",
 "assets/webp-3c744cdb0989e798.webp",
 "assets/webp-3d7cf462201db07c.webp",
 "assets/webp-3e9741d6e2365fb6.webp",
 "assets/webp-412b56f850e04d2e.webp",
 "assets/webp-415530ffe21710cb.webp",
 "assets/webp-4240df0fcb8a1930.webp",
 "assets/webp-426a0afd3bbf8c12.webp",
 "assets/webp-467b52c997d06861.webp",
 "assets/webp-4687be596c9bf346.webp",
 "assets/webp-48b8683068f8f2d8.webp",
 "assets/webp-48fc9c54f9123d72.webp",
 "assets/webp-490b74092a7d0190.webp",
 "assets/webp-4b19bcf57a00c173.webp",
 "assets/webp-4c9dd828b012a02d.webp",
 "assets/webp-500c342154195ccd.webp",
 "assets/webp-50519a2d7b31f2c7.webp",
 "assets/webp-530116e360578316.webp",
 "assets/webp-5557f32feb13c6ae.webp",
 "assets/webp-5ccc98f5d67317bb.webp",
 "assets/webp-5e9a87943c29458b.webp",
 "assets/webp-5f9b777ad98bc164.webp",
 "assets/webp-64c9012bcc189acd.webp",
 "assets/webp-686a40c5c17a26b7.webp",
 "assets/webp-68c5fb61a352c296.webp",
 "assets/webp-6975768854ca8f55.webp",
 "assets/webp-69c7bf0153a191f8.webp",
 "assets/webp-6acdd4cf84b1f95e.webp",
 "assets/webp-6e1bedefaab8359d.webp",
 "assets/webp-6ecbd63c17bbdf63.webp",
 "assets/webp-72681e51528474f6.webp",
 "assets/webp-72ad61f1148ff906.webp",
 "assets/webp-7344650a7300faa8.webp",
 "assets/webp-739b3f144f0ed86c.webp",
 "assets/webp-76f863151dad190a.webp",
 "assets/webp-77846af4d25b75f9.webp",
 "assets/webp-7784f539ad68aee3.webp",
 "assets/webp-77f13973f8549361.webp",
 "assets/webp-79a463791afdb60a.webp",
 "assets/webp-8029cb18b5143984.webp",
 "assets/webp-8e738c3cb40ae2be.webp",
 "assets/webp-8f3a1809d131382e.webp",
 "assets/webp-8fa4a4353a181475.webp",
 "assets/webp-90f567b145b880c2.webp",
 "assets/webp-927b3d3f2f63e500.webp",
 "assets/webp-93a241dcd318fea3.webp",
 "assets/webp-94bf49a23cb9092c.webp",
 "assets/webp-964a5832e080ef8b.webp",
 "assets/webp-996b019be327b2b8.webp",
 "assets/webp-99913e4eb55fd815.webp",
 "assets/webp-9aef71a2e8b8d63d.webp",
 "assets/webp-9beecbcfd210834a.webp",
 "assets/webp-9d857f31b2b66e01.webp",
 "assets/webp-a1d58d3e9177befb.webp",
 "assets/webp-a285953afc1b22f5.webp",
 "assets/webp-a3235097f1e4a43f.webp",
 "assets/webp-a403cce41538040d.webp",
 "assets/webp-aa46da0f82f7d93f.webp",
 "assets/webp-aac14fc6943c2e26.webp",
 "assets/webp-ab4d4e227bc80d8d.webp",
 "assets/webp-ac12a409ab0a5ea0.webp",
 "assets/webp-adfe979b52a87bf7.webp",
 "assets/webp-ae60207688fc7568.webp",
 "assets/webp-b03865d2d04a6f31.webp",
 "assets/webp-b10677b61826e576.webp",
 "assets/webp-b263087bafb0a2aa.webp",
 "assets/webp-b3c6b56acd43ec0f.webp",
 "assets/webp-b4a627f9b8a5660b.webp",
 "assets/webp-b6d384711a928ee4.webp",
 "assets/webp-b6e7c75dd039f8d8.webp",
 "assets/webp-b850c7e200afe695.webp",
 "assets/webp-bbcc805a2abec1db.webp",
 "assets/webp-c536211633a5602e.webp",
 "assets/webp-c59bd674e1f0be33.webp",
 "assets/webp-c5db62abce37df3c.webp",
 "assets/webp-c791182b420aba58.webp",
 "assets/webp-c7f88a677dd8ac44.webp",
 "assets/webp-c8c207dda02889f9.webp",
 "assets/webp-c9a33579543b403e.webp",
 "assets/webp-ce39adaa24b00baf.webp",
 "assets/webp-d2825e016d4d9e4d.webp",
 "assets/webp-d2a67f1341aa93f1.webp",
 "assets/webp-d4f1f5c246e50e3e.webp",
 "assets/webp-e051db7c5af9e32a.webp",
 "assets/webp-e0a690e64843385e.webp",
 "assets/webp-e3efe660f8939200.webp",
 "assets/webp-e599b3e3dee6b536.webp",
 "assets/webp-e6f30a375b6ff717.webp",
 "assets/webp-e8671f76929b3921.webp",
 "assets/webp-eb2e355bfd69f30e.webp",
 "assets/webp-eb568d58b695159e.webp",
 "assets/webp-efcf7ff04ad838e3.webp",
 "assets/webp-f33a40da2856aeba.webp",
 "assets/webp-f64fe29591e7fa3f.webp",
 "assets/webp-f8d32f7b96dc9b5c.webp",
 "assets/webp-fa0e3722b5a783e2.webp",
 "assets/webp-fb315623a9e15a14.webp",
 "assets/woff2-46e2e781d1cd9c99.woff2",
 "assets/woff2-5d8f844b9c211296.woff2",
 "assets/woff2-ba4adfd643817a60.woff2",
 "assets/woff2-e231d6c32b46eb52.woff2"
];
const files=[...new Set([...core,...assets])].map(url);
const allowed=new Set(files),index=url('index.html'),marker=url('_verified');
async function download(cache,key){
 const response=await fetch(core.includes(key.slice(root.length))?key+'?v='+VERSION:key,{cache:'reload',credentials:'omit',redirect:'error'});
 if(!response.ok||response.status!==200||response.type==='opaque')throw Error('download');
 const type=response.headers.get('content-type')||'';
 if(!key.endsWith('.html')&&type.includes('text/html'))throw Error('wrong asset');
 if(key===index&&!(await response.clone().text()).includes(`name="duky-release" content="${VERSION}"`))throw Error('updating');
 await cache.put(key,response);
}
async function batch(items,job){
 let next=0;
 await Promise.all(Array.from({length:5},async()=>{
  while(next<items.length)await job(items[next++]);
 }));
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  await batch(core.map(url),key=>download(cache,key));
  // This release changes no images. Carry forward only a complete offline pack in this scope.
  for(const name of await caches.keys()){
   if(name===CACHE||!name.startsWith(PREFIX))continue;
   const old=await caches.open(name),ready=await old.match(marker);
   if(!ready)continue;
   await batch(assets.map(url),async key=>{
    const response=await old.match(key);
    if(response?.ok)await cache.put(key,response);
    else await download(cache,key);
   });
   await cache.put(marker,new Response(String(Date.now())));
   break;
  }
 }
 catch(err){await caches.delete(CACHE);throw err}
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(root)||r.headers.has('Range'))return;
 const u=new URL(r.url);u.search='';u.hash='';
 const key=u.href===root?index:u.href;
 if(!allowed.has(key))return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const hit=await cache.match(key);
  // Prefer fresh HTML online. The installed copy is the fallback on a train or in flight.
  if(key===index&&r.mode==='navigate'&&(!hit||navigator.onLine)){
   const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),3200);
   try{
    const res=await fetch(r,{cache:'no-cache',signal:ctrl.signal});
    if(res.ok)return res;
   }catch{}finally{clearTimeout(timeout)}
  }
  const version=new URL(r.url).searchParams.get('v');
  if(hit&&(!version||version===VERSION||key===index||!navigator.onLine))return hit;
  try{
   const res=await fetch(r);
   if(res.ok&&!version)await cache.put(key,res.clone()).catch(()=>{});
   if(res.ok||!hit)return res;
  }catch{}
  return hit||Response.error();
 })());
});
let job;
async function describe(cache){
 const present=new Set((await cache.keys()).map(r=>r.url));
 const count=files.filter(f=>present.has(f)).length;
 const saved=await cache.match(marker);
 return {count,total:files.length,saved:count===files.length&&saved?Number(await saved.text()):0,version:VERSION};
}
async function storeAll(cache,progress){
 const present=new Set((await cache.keys()).map(r=>r.url));
 const todo=files.filter(f=>!present.has(f));
 let count=files.length-todo.length;
 await batch(todo,async f=>{
  try{await download(cache,f);count++;progress({count,total:files.length,busy:true})}catch{}
 });
 const result=await describe(cache);
 if(result.count===result.total){
  result.saved=Date.now();
  await cache.put(marker,new Response(String(result.saved)));
 }
 return result;
}
self.addEventListener('message',e=>{
 if(!e.source?.url?.startsWith(root)||!['duky-save','duky-status'].includes(e.data))return;
 const send=payload=>e.ports[0]?.postMessage(payload);
 e.waitUntil((async()=>{
  try{
   const cache=await caches.open(CACHE);
   if(e.data==='duky-save'){
    if(!job)job=storeAll(cache,send).finally(()=>{job=null});
    send(await job);
   }else send(await describe(cache));
  }catch{send({error:true})}
 })());
});
