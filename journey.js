'use strict';
const Journey=(()=>{

 // Only combine restaurants when the branch matches. Shared brand IDs alone are ambiguous.
 const geo={"no-69-fangzhuanchang-zhajiangmian":[39.9367769,116.3935424],"niujie-halal-man-heng-ji":[39.930741,116.361468],"jingyi":[39.8938534,116.3829446],"pang-mei-noodles":[39.937846,116.410128],"bao-yuan":[39.944026,116.462581],"chen-ji-lu-zhu-xiao-chang":[39.8922672,116.3873665],"zhong":[39.9395105,116.3869497],"yu-de-fu":[39.93938,116.41201],"king-s-joy":[39.946681,116.410004],"yibin":[39.899921,116.3735196],"fortune-long-beijing-bean-sauce-noodles-east-xinglong-street":[39.895633,116.408905],"fu-chun-ju":[39.922423,116.403739],"sheng-yong-xing-chaoyang":[39.939223,116.443748],"la-roba":[39.9578264,116.328546],"xiang-lin-tian-xia":[39.9050763,116.4580193],"bao-du-jin-sheng-long":[39.9498513,116.418826],"pan-zhi-hua-yin-xiang":[39.9229129,116.3472349],"1949-duck-de-chine":[39.9133482,116.4146263],"qiao-dong-bei":[39.88985,116.36171],"brasserie-1893":[39.9145335,116.4077608],"granary":[39.9337486,116.4192364],"curvy-corridor-courtyard":[39.9330435,116.4181961],"rive-gauche-1186760":[39.904713,116.407258],"zhiguan":[39.9139472,116.4089588],"zijin-mansion":[39.916259,116.414122],"mansion-cuisine-by-jingyan":[39.9461068,116.4059594],"the-georg":[39.9139517,116.3962653],"trb-hutong":[39.927966,116.403524],"yan-garden-by-chef-fei":[39.8948969,116.4029505],"liu-ma-ma-dumplings-chaoyang":[39.9847974,116.4901829],"tianchumiaoxiang-vegetarian-chaoyang":[39.9191867,116.4484315],"wan-hong-lu-yang-tang-shao-bing-dian":[39.9707283,116.4859941],"bao-bao-hao":[39.9267183,116.4288703],"fragrant-kitchen-chaoyang":[39.8761279,116.4642526],"fujian-cuisine-dongsanhuan-north-road":[39.9269242,116.4565129],"fujian-yu-shan-tang":[39.9418178,116.4379264],"hong-fan-qie-yuyuantan-south-road":[39.9115194,116.2907742],"hua-sheng-feng-dongsanhuan-south-road":[39.885733,116.467317],"jing-hua-lou":[40.0041259,116.3995133],"lao-chuan-ban":[39.9104351,116.4257122],"louyau":[39.9592939,116.4602044],"mingyuan-restaurant":[39.9192,116.437893],"my-soup":[39.9172298,116.4525025],"qiantang-garden":[39.9715219,116.3151293],"rong-cuisine-baiziwan-south-er-road":[39.9030002,116.4812986],"tan-1218718":[39.9669288,116.5114024],"tong-he-ju-yuetan-south-street":[39.912952,116.333821],"xiang-bin-xuan-huayuan-road":[39.9765891,116.3614095],"yu-hua-tai-xicheng":[39.9710825,116.3780215],"zhe-xian-xiao-chu-chaoyang":[39.9950584,116.419567],"beef-dumplings":[39.9512939,116.4510858],"baiweiyuan-dumpling":[39.922614,116.461014],"bad-ass-lamb-hot-pot-maizidian-west-street":[39.9535491,116.473461],"bistro-strong":[39.9489357,116.4705617],"ding-sheng-xin":[39.9301871,116.4488453],"fu-man-yuan-xinyuanli":[39.94049,116.44426],"huaiyang-fu":[39.9524875,116.4023497],"ji-chuan":[39.9138604,116.4721293],"meng-du-hui":[39.9107582,116.2879479],"poetry%E2%80%A7wine":[39.8976898,116.455034],"qian-li":[39.9092471,116.4736821],"the-beijing-kitchen":[39.9092255,116.4725228],"tong-chun-yuan":[39.957734,116.365133],"amico-bj":[39.9311888,116.4532782],"cai-yi-xuan":[39.9489154,116.4604404],"char-south-sanlitun-road":[39.931475,116.448813],"chef-1996":[39.958147,116.517802],"country-kitchen":[39.918808,116.454181],"everlasting-happiness":[39.9318522,116.3302795],"fujian-restaurant":[39.871317,116.341943],"furong":[39.916154,116.35324],"huai-xiang-guo-se":[39.918667,116.474449],"heritage-east":[39.9651564,116.3147777],"in-love-gongti-east-road":[39.927315,116.443233],"jia":[39.975138,116.474095],"exquisite-bocuse":[39.91037,116.468615],"les-morilles":[39.947469,116.465147],"lu-style":[39.977857,116.398637],"maison-flo":[39.964309,116.470555],"mio":[39.9485959,116.4604616],"mo-jasmine":[39.91834,116.474125],"rong-pao":[39.9092554,116.4745802],"seventh-son-1186794":[39.9266976,116.4544052],"shanghai-cuisine":[39.930881,116.453254],"the-house-of-dynasties":[39.9188696,116.4541092],"under-clouds-green":[39.9178133,116.4260981],"xiang-shang-xiang-jinhe-east-road":[39.910992,116.461892],"yue-jie-qi-yang-road":[40.0016645,116.4828328],"gastro-esthetics-dadong":[39.9310024,116.4248265],"blackswan":[40.0419149,116.5682626],"chao-shang-chao":[39.9115549,116.4614254],"giada-garden":[39.908687,116.452731],"il-ristorante-niko-romito-1186723":[39.9463887,116.4515797],"jingji":[39.9092647,116.4747033],"l-bodhi-guanghua-road":[39.9119421,116.4696544],"la-chansonniere":[39.973863,116.469974],"lamdre":[39.9303376,116.452012],"lu-shang-lu":[39.9107581,116.4570985],"monsieur-dior-by-anne-sophie-pic":[39.9309752,116.4418768],"old-tower":[39.9368084,116.4477072],"wolfgang-s-steakhouse":[39.9308149,116.4523364],"xin-rong-ji-xinyuan-south-road":[39.94638,116.450148]};
 const foodRefs=new Map();
 const aliases={gong:'Phủ Hòa Thân Hòa Thân 恭王府博物馆',beihai:'Bắc Hải cổng Bắc 北海公园北门',forbidden:'Cố Cung Tử Cấm Thành',universal17:'Universal Studios Beijing Universal Bắc Kinh'};
 const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const cnKey=s=>norm(s).replace(/ /g,'');
 const dev='bainian-qianmen-dashilan-6';
 function mergeMeals(rows){
  // Precise AMap coordinates converted to WGS84. Rounded two-decimal positions are excluded.
  const pins={"meal-catcafe":[39.938466,116.397228,"B0H2N7H181"],"meal-starnan":[39.938284,116.397154,"B000A9Z0RS"],"meal-nine":[39.938403,116.387757,"B0L1LUEVT6"],"meal-starlotus":[39.934119,116.384788,"B000A9K1N1"],"meal-luckhou":[39.936353,116.389143,"B0JUGSBEKE"],"meal-suzuki":[39.894575,116.387369,"B000AAASU0"],"meal-huguo":[39.896971,116.392448,"B0I2MACHGR"],"meal-baohe":[39.957505,116.411667,"B000A7XTM4"],"meal-putien":[39.910917,116.403523,"B0FFIKLFSF"],"meal-naixue":[40.001185,116.381524,"B0JKTCCNNK"],"meal-books":[39.894664,116.387543,"B0GR5A2T0G"],"meal-wuyu":[39.894547,116.392059,"B0FFF2G8YZ"],"guide-bainian-qianmen-dashilan-6":[39.893721,116.387048],"yandai":[39.937925,116.388501,"B0FFFAH7Q3"],"yangmei":[39.893879,116.384605,"B0FFH6JM2W"],"meal-soloist":[39.894541,116.386719,"B000ABCP86"],"meal-ballet":[39.937643,116.388678,"B000A7Q5XY"]};
  const existing=new Map(CATALOG.filter(p=>p.access==='food').map(p=>[cnKey(p.zh),p]));
  const areas={...mealAreas,niujie:'Ngưu Nhai',baita:'Bạch Tháp Tự · Tây Tứ',palace:'Cố Cung · Vương Phủ Tỉnh',qianmen:'Thiên Đàn · Tiền Môn'};
  for(const r of rows){
   const cn=cnKey(r.zh);
   let p=cn&&existing.get(cn);
   if(!p&&r.id==='fuhuazhai')p=CATALOG.find(q=>q.id===r.id&&cn.startsWith(cnKey(q.zh)));
   if(!p){
    p={id:'guide-'+r.id,zh:r.zh,name:r.name,address:r.address,area:areas[r.route]||({Dongcheng:'Đông Thành',Xicheng:'Tây Thành',Chaoyang:'Triều Dương',Haidian:'Hải Điến',Fengtai:'Phong Đài'}[r.district]||'Bắc Kinh'),
      category:'food',access:'food',kind:'food',mealGroup:r.group||r.cuisine||'Ăn uống',duration:50,reco:'12:00',price:r.price?'¥'.repeat(Math.min(4,r.price))+' · Mức chi tương đối':'Theo thực đơn',best:r.group||r.cuisine,highlight:r.dish,note:r.dish,sources:[r.source,r.gallery,r.video].filter(Boolean),
      booking:r.visit||'Kiểm tra giờ phục vụ và chỗ trống với quán trước khi đi.',tip:'Chép tên tiếng Trung và đối chiếu địa chỉ chi nhánh trên AMap.',mapUrl:r.mapUrl};
    CATALOG.push(p);if(cn)existing.set(cn,p);
   }
   p.keywords=[p.keywords,r.name,r.zh,r.cuisine,r.group,r.dish,r.address].filter(Boolean).join(' ');
   foodRefs.set(r.id,p.id);
   if(r.id===dev)aliases[p.id]='Lẩu Dev Ăn 南门涮肉 Nam Môn Tiền Môn Đại Sách Lan';
   if(geo[r.id]&&!Number.isFinite(p.lat))[p.lat,p.lng]=geo[r.id];
   if(r.photo?.file&&p.mealGroup)PHOTOS[p.id]={data:r.photo.file,artist:r.photo.credit,source:r.photo.source,licenseUrl:r.photo.licenseUrl};
  }
  for(const p of CATALOG){
   if(!pins[p.id])continue;
   const [lat,lng,poi]=pins[p.id];Object.assign(p,{lat,lng});
   if(poi){
    p.mapUrl=gaodePlace17(poi);
    const source='https://www.amap.com/place/'+poi;
    if(!p.sources.some(s=>s.includes(poi)))p.sources.push(source);
   }
  }
 }
 function names(p){
  return [p.name,p.zh,p.en,aliases[p.id],...state.activities.filter(a=>a.placeId===p.id).map(a=>a.title)].filter(Boolean).join(' ');
 }
 function search(data,term){
  if(!term)return data;
  const q=norm(term),words=q.split(' ').filter(Boolean),matches=t=>words.every(w=>t.includes(w));
  const ranked=[];
  for(const p of data){
   const title=norm(names(p)), district=norm([p.area,p.address].join(' '));
   const rank=title.includes(q)?0:matches(title)?1:matches(title+' '+district)?2:3;
   if(rank===3&&!matches(norm([title,district,p.keywords,p.dish,p.drink,p.highlight,p.category,catalogNames[p.category],...(dict12[p.area]||[]),...(dict12[p.highlight]||[]),...(dict12[p.dish]||[])].join(' '))))continue;
   ranked.push({p,rank});
  }
  return ranked.sort((a,b)=>a.rank-b.rank).map(r=>r.p);
 }
 function scheduled(p){
  const list=state.activities.filter(a=>a.placeId===p.id||p.id===foodRefs.get(dev)&&a.id==='bj17-groupdinner'&&a.local?.includes(p.zh));
  return list.find(a=>a.date===activeDate)||list[0];
 }
 function cta(p,a=scheduled(p)){
  if(wallStops17[p.id]&&state.activities.some(t=>t.id===wallId17&&recipe17(t)))return say12('Chọn đoạn thành','Choose section','选择长城段');
  return a?say12('Xem trong lịch','View in plan','查看日程'):icon('plus')+say12(' Lên lịch',' Plan',' 加入行程');
 }

 // Use a named entrance for large sites. Never substitute a district centre for the 500 m test.
 const references={
  gong:{lat:39.934307,lng:116.380238,name:'Cổng soát vé Phủ Hòa Thân',poi:'B0FFF34N32'},
  hutong:{lat:39.936014,lng:116.396904,name:'Trục phố Nam La Cổ Hạng',poi:'B0FFGQ9HJA'},
  'bj17-dashilanlights':{lat:39.894313,lng:116.388801,name:'Phố Đại Sách Lan',poi:'B000A84KJP'}
 };
 function reference(p){
  if(!p)return p;
  const ref=references[p.placeId||p.id];
  if(!ref||p.date&&!recipe17(p))return p;
  if(p.placeId&&hasMapPin(p)&&p.lat!==catalogById(p.placeId)?.lat)return p;
  return ref;
 }
 function sameArea(point,list){
  if(list.length>=3)return '';
  const byStop={gong:'houhai',beihai:'houhai',yandai:'houhai',drum:'gulou',hutong:'gulou',forbidden:'palace',tiananmen:'qianmen',yangmei:'qianmen','bj17-dashilanlights':'qianmen','bj17-robot4s':'yizhuang',universal17:'universal',citywalk17:'universal',wang:'wang','bj17-mutianyuvisit':'mutianyu',mutianyu:'mutianyu'};
  const route=byStop[point?.placeId||point?.id];
  if(!route)return '';
  const options=mealStops.filter(r=>r.route===route&&!list.some(m=>m.p.id===r.id)).slice(0,3);
  if(!options.length)return '';
  return `<h3>Cùng khu vực · ${esc(mealAreas[route])}</h3><p class="jHint">Gợi ý thêm ngoài danh sách 500 m. Xem đường đi trên AMap trước khi ghé.</p>`+
    options.map(r=>`<button class="jRow" data-explore-detail="${esc(r.id)}"><span><b>${esc(r.name)}</b><small>${esc(r.group)} · ${esc(r.zh)}</small></span>${icon('chev')}</button>`).join('');
 }
 function near(point){
  point=reference(point);
  if(!hasMapPin(point))return [];
  return CATALOG.filter(p=>p.access==='food'&&p.id!==point.id&&p.id!==point.placeId&&hasMapPin(p)).map(p=>({p,m:distance(point.lat,point.lng,p.lat,p.lng)})).filter(x=>x.m<=500).sort((a,b)=>a.m-b.m);
 }
 function anchor(a){
  const p=catalogById(a?.placeId);
  if(a&&references[a.id]&&recipe17(a))return a;
  if(a?.local==='北京环球影城'&&!hasMapPin(a))return catalogById('universal17');
  return hasMapPin(a)?a:hasMapPin(p)?p:null;
 }
 function mealList(point,label){
  const list=near(point),ref=reference(point);
  return `<h3>${esc(label)}</h3>${ref?.poi?'<a href="https://www.amap.com/place/'+ref.poi+'" target="_blank" rel="noopener noreferrer">'+esc(ref.name)+' ↗</a>':''}<p class="jHint">Bán kính 500 m theo đường thẳng từ ghim đã chọn. Lối đi bộ có thể xa hơn. Chỉ tính quán có tọa độ.</p>`+
    (list.length?list.map(({p,m})=>`<button class="jRow" data-explore-detail="${esc(p.id)}"><span><b>${esc(p.name)}</b><small>${esc(p.mealGroup||p.area)} · ${esc(p.zh)}</small></span><strong>≈ ${Math.round(m)} m</strong>${icon('chev')}</button>`).join(''):'<p>Chưa có quán đủ dữ liệu trong bán kính này.</p>')+sameArea(point,list)+
    '<button class="sub9 wide9" data-go="food">Xem tất cả quán theo khu vực</button>';
 }
 function around(id,date=activeDate){
  const a=state.activities.find(t=>t.id===id);
  const p=catalogById(id),pt=id==='hotel'?hotel:id==='gps'?gps:p||anchor(a);
  const points=activitiesFor(date).filter(t=>!t.flight&&anchor(t)&&['visit','stay','food','event'].includes(t.kind));
  const seen=new Set();
  const unique=points.filter(t=>{const k=t.placeId||t.local||t.title;if(seen.has(k))return false;seen.add(k);return true});
  const def=unique.find(t=>!t.done&&near(anchor(t)).length)||unique.find(t=>near(anchor(t)).length)||unique[0];
  const label=id==='hotel'?hotel.name:id==='gps'?'Vị trí GPS':p?.name||a?.title||def?.title||hotel.name;
  const key=pt?id:def?.id||'hotel';
  const buttons=[['hotel','Khách sạn'],...unique.map(t=>[t.id,timetableStop(t,date)?.name||t.title])];
  if(gps)buttons.unshift(['gps','GPS']);
  modal('Ăn uống trong 500 m',`<div class="jNear" data-fixed>
    <label>Gần điểm nào · ${esc(dayLabel(date))}<select id="jAnchor" class="field">${buttons.some(([i])=>i===key)?'':`<option value="${esc(key)}">${esc(label)}</option>`}${buttons.map(([i,n])=>`<option value="${esc(i)}" ${i===key?'selected':''}>${esc(n)}</option>`).join('')}</select></label>
    ${mealList(pt||anchor(def)||hotel,label)}</div>`);
  $('jAnchor').onchange=e=>around(e.target.value,date);
 }
 function closeMeals(p){
  const n=near(p).length;
  return n?`<button class="sub9 wide9 jMeals" data-j-near="${esc(p.id)}">${icon('food')} ${n} quán trong 500 m ${icon('chev')}</button>`:'';
 }


 const fmtTime=d=>new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d);
 const v=(...t)=>say12(...t);
 const dup=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/></svg>`;
 const action=(key,label,cls='')=>`<button type="button" class="${cls}" data-j="${key}">${label}</button>`;
 function target(a){
  const p=catalogById(a.placeId);
  const zh=a.id==='bj17-topek'&&recipe17(a)?'北京首都国际机场3号航站楼（出发层）':a.local||p?.zh||a.address;
  const dest={zh,city:p?.city||(/深圳/.test(zh)?'深圳':'北京')};
  if(zh===p?.zh)dest.mapUrl=p?.mapUrl;
  if(zh?.includes('百年前门铜锅涮肉'))dest.mapUrl=catalogById(foodRefs.get(dev))?.mapUrl;
  return dest;
 }
 function routeButtons(a){
  const {zh}=target(a),id=esc(a.id);
  if(a.flight||a.id.startsWith('layover-'))return `<button data-go="flight">${icon('plane9')} ${v('Vé bay','Flights','航班')}</button><button data-go="phrases12">${icon('translate12')} ${v('Giao tiếp','Phrases','常用语')}</button><button data-charge="${id}">${icon('wallet')} ${v('Ghi chi','Expense','记账')}</button>`;
  if(!zh)return `<button data-j-stop="${id}">${icon('pin')} ${v('Chi tiết','Details','详情')}</button><button data-go="showRoute">${icon('map')} ${v('Bản đồ','Map','地图')}</button><button data-go="hotel">${icon('stay')} ${v('Khách sạn','Hotel','酒店')}</button>`;
  return `${goLink13(target(a))}<button data-j-copy="${id}">${dup} ${v('Chép tên','Copy','复制')}</button><button data-j-show="${id}">Aa　${v('Chữ lớn','Large','大字')}</button>`;
 }
 function stopInfo(a){
  const leg=legs.find(f=>f.a.id===a.id&&a.flight);
  const stop=timetableStop(a,a.date);
  const name=leg?leg.num+' · '+leg.from+' → '+leg.to:stop?.name||recipe17(a)?.title[lang12]||a.title;
  const time=leg?leg.out.time+' – '+leg.arr.time+' '+v('giờ địa phương','local time','当地时间'):timeRange(a);
  return {name,time,start:leg?.out.time||a.start,leg,stop};
 }
 function dashboard(a,today,now,upcoming){
  const {name,time,leg}=stopInfo(a),started=absoluteStart(a)<=now;
  const mins=Math.max(1,Math.ceil(((started?absoluteEnd(a):absoluteStart(a))-now)/60000));
  const day=DAYS.find(d=>d.date===a.date);
  const photo=leg?'./assets/itinerary-flight.webp':PHOTOS[a.placeId]?.data||chapterPhoto(a.date);
  const {zh}=target(a);
  const cn=zh&&!leg&&zh.length<=13&&/[\u4e00-\u9fff]/.test(zh)&&zh!==name?`<span lang="zh">${esc(zh)}</span>`:'';
  const later=upcoming.slice(1).filter(x=>x.date===today);
  const checkout=later.find(r=>r.id==='bj17-checkout');
  const back=later.find(r=>r.id==='bj17-hotelback');
  const combine=checkout&&back&&compactSundayRide17(back,later);
  const rows=later.filter(r=>!(combine&&r===checkout)).slice(0,3).map((r,i)=>{
   let {name,time,start,leg,stop}=stopInfo(r);
   let sub=leg?leg.num+' · '+leg.origin+' → '+leg.dest:time;
   if(combine&&r===back){name=v('Về ','Return to ','返回')+hotel.name;sub=v('Trả phòng ','Check out ','退房 ')+timeRange(checkout)}
   else if(r.id==='bj17-topek'&&recipe17(r)){name=v('DiDi ra sân bay Bắc Kinh','DiDi to PEK','打车去首都机场');sub=v('Dự kiến đến PEK T3 lúc ','Arrive at PEK T3 at ','预计到达首都机场T3 ')+r.end}
   if(leg)sub=v('Hạ cánh ','Arrival ','到达 ')+leg.arr.time+' · '+leg.arr.zone;
   return `<button class="way${leg?' wayend':''}" data-j-stop="${esc(r.id)}"><time>${esc(start)}</time><span class="lineIcon">${icon(stop?.symbol||r.kind)}</span><span class="description"><strong>${esc(name)}</strong><small>${esc(sub)}</small></span>${icon('chev')}</button>`;
  }).join('');
  const walk=!started&&a.id==='bj17-olympic'&&sundayMatch17(a,sundayNew17.get(a.id))&&activitiesFor(a.date).some(b=>sundayMatch17(b,sundayNew17.get('bj17-beihainorth')));
  const countdown=(started?v('Còn ','Ends in ','还剩 '):v('Còn ','In ','还有 '))+(mins>=60?Math.floor(mins/60)+'h ':'')+(mins%60||mins<60?mins%60+v(' phút',' min','分钟'):'');
  return `<div class="leadCard">
    <button type="button" class="scenery" data-j-stop="${esc(a.id)}" style="--scenery:url('${esc(photo)}')">
     <span class="sceneMeta"><span class="statusP">${started?v('Đang diễn ra','Now','进行中'):v('Tiếp theo','Next','下一站')}</span><span class="dateP">${icon('calendar')}${day?esc(longDate16(day)):esc(a.date)}</span></span>
     <span><span class="placeTime">${esc(time)} <i> · ${countdown}</i></span>
     <span class="placeName"><strong>${esc(name)}</strong>${cn}</span></span>
    </button>
    <div class="leadTools">${routeButtons(a)}</div></div>
    <div class="dayFlow">
     <div class="rightHead"><h3>${v('Hôm nay','Today','今天')}</h3><button class="softLink" data-plan="${today}">${v('Xem cả ngày','Full day','全天')}${icon('chev')}</button></div>
     ${walk?`<div class="walkNote">${icon('pin')}${v('Từ cổng Bắc công viên Bắc Hải · Đi bộ khoảng 20 phút','Beihai North Gate · Allow 20 min on foot','北海公园北门 · 步行约20分钟')}</div>`:''}
     <div class="steps">${rows||`<p class="jHint">${v('Không còn mốc nào khác hôm nay.','No more plans today.','今天没有其他安排。')}</p>`}</div>
     <div class="jFinish"><button data-j-near="${anchor(a)?esc(a.id):''}" data-j-date="${esc(a.date)}">${icon('food')} ${v('Quán gần đây','Nearby food','附近美食')}</button><button data-toggle-done="${esc(a.id)}">${icon('check')} ${v('Đánh dấu xong','Mark done','已完成')}</button></div>
    </div>`;
 }
 function recap(){
  const photos=allPhotosFrom(state).length,spent=totalCents()/100;
  return `<section class="jRecap"><h2>${v('Dấu chân Bắc Kinh','Beijing memories','北京足迹')}</h2>
   <button data-go="montage">${icon('image')} <b>${photos}</b> ${v('ảnh','photos','张照片')}</button>
   ${action('visited',icon('map')+`<b>${counts().visited}</b> ${v('điểm đã ghé','places visited','已参观')}`)}
   <button data-view="wallet">${icon('wallet')}<b>${money(spent)}</b> ≈ ${number(spent*state.rate)} ₫</button></section>`;
 }
 function progress(){
  const {visits,visited}=counts();
  const pct=visits?Math.round(100*visited/visits):0;
  return `<button data-go="collection" class="jProgress"><span>${v('Đã ghé','Visited','已到')} <b>${visited}/${visits}</b> · ${v('Còn','Left','剩余')} ${visits-visited} ${v('điểm','stops','站')}</span><progress max="100" value="${pct}"></progress></button>`;
 }
 function home(phase,today,now,upcoming){
  const a=upcoming[0],during=phase==='during'&&!!a;
  $('view-overview').classList.toggle('jTravel',during);
  $('jFocus').hidden=!during;
  $('jFocus').innerHTML=during?dashboard(a,today,now,upcoming):'';
  $('jAfter').innerHTML=phase==='after'?recap():during&&phasePreview!=='auto'?'<button class="link9" data-go="phases">Xem thử · Đổi chế độ</button>':'';
  document.querySelector('.itineraryTitle h2').textContent=during?v('Cả chuyến đi','Whole trip','全部行程'):v('Lịch trình','Itinerary','行程');
  if(during)for(const b of $('days9').querySelectorAll('[data-table-stop]'))if(b.dataset.tableStop===a.id)b.classList.add('jNext');
  $('jStatus').innerHTML=(phase==='after'?'<button data-go="saved11">'+v('Đã lưu','Saved','收藏')+' · '+state.favorites.length+'</button>':progress())+
    action('weather','', 'jWeather')+action('offline','','jOffline');
  dayControls();status();
 }
 function dayControls(){
  if(linkedDay&&/^https?:$/.test(location.protocol)){
   const current=new URL(location.href);
   if(current.searchParams.get('day')!==activeDate){current.searchParams.set('day',activeDate);history.replaceState(history.state,'',current)}
  }
  const b=document.querySelector('.itineraryOpen');
  b.innerHTML=icon('calendar')+v('Mở lịch','Plan','日程')+' '+esc(dayLabel(activeDate))+icon('chev');
  $('jPlanner').innerHTML=`<button data-j-near="" class="sub9">${icon('food')} ${v('Quán trong 500 m','Within 500 m','500米内')}</button>`+action('weather','','jWeather')+progress();
  weatherLabels();
 }
 function stop(id){
  const a=state.activities.find(t=>t.id===id);if(!a)return;
  const {stop,leg,name}=stopInfo(a);
  if(leg)return flights(legs.indexOf(leg),leg.from);
  if(a.id.startsWith('layover-'))return flights();
  openTimetableStop(a.id,stop?.placeId||a.placeId,name);
 }
 function repeat(id){
  const a=state.activities.find(t=>t.id===id);if(!a)return;
  editActivity('',{...a,date:activeDate,cost:0,booking:'none',bookingRef:'',done:false});
 }


 // Daily forecast for central Beijing only. Only the fixed city coordinates leave this device.
 const weatherKey='duky.beijing.weather.1';
 let forecast=null,fetching=false,attempt=0,forecastFailed=false;
 function summary(row){
  if(!row)return '';
  const {low,high,snow,code}=row;
  const snowy=snow>0||[71,73,75,77,85,86].includes(code);
  const label=snowy?v('Tuyết','Snow','雪')+(snow>0?' '+snow+' cm':''):code>=95?v('Dông','Storm','雷雨'):code>=51?v('Mưa','Rain','雨'):code>=45?v('Sương','Fog','雾'):code>1?v('Mây','Cloudy','多云'):v('Nắng','Clear','晴');
  return `${low}° – ${high}°C · ${label}`;
 }
 function clothes(r){
  let coat=r.low<=0?v('Áo phao, áo giữ nhiệt, găng tay','Down jacket, thermal layers, gloves','羽绒服、保暖衣、手套'):r.low<12?v('Áo khoác ấm, khăn quàng','Warm jacket and scarf','厚外套、围巾'):v('Áo khoác mỏng','Light jacket','薄外套');
  if(r.snow>0||[71,73,75,77,85,86].includes(r.code))coat+=v(' · Giày chống trượt',' · Grippy shoes',' · 防滑鞋');
  else if(r.code>=51)coat+=v(' · Mang ô',' · Umbrella',' · 雨伞');
  return coat;
 }
 function weatherLabels(){
  const today=tripDateNow();
  const d=phaseNow()==='during'&&validDate(today)?today:activeDate;
  for(const el of document.querySelectorAll('button.jWeather')){
   const date=el.closest('#jPlanner')?activeDate:d;
   const r=forecast?.days[date];
   const title=r?summary(r):v('Thời tiết','Forecast','天气');
   el.dataset.weatherDate=date;
   el.title=dayLabel(date)+' · '+(r?clothes(r):title);
   el.textContent=(r&&(forecastFailed||!navigator.onLine||Date.now()-forecast.stamp>3*3600000)?v('Đã lưu · ','Saved · ','缓存 · '):'')+title;
  }
 }
 function weatherDialog(date){
  const stale=!navigator.onLine||forecastFailed||Date.now()-forecast?.stamp>3*3600000;
  const stamp=forecast?.stamp?new Date(forecast.stamp).toLocaleString('vi-VN',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'}):'';
  modal(v('Thời tiết Bắc Kinh','Beijing forecast','北京天气'),`<section class="jForecast" data-fixed id="jForecast" data-date="${date}">
   <div class="jRow"><span>${esc(fetching?v('Đang cập nhật…','Updating…','正在更新…'):stamp?(stale?v('Bản lưu · ','Saved · ','缓存 · '):v('Cập nhật · ','Updated · ','更新 · '))+stamp:v('Chưa có dự báo.','No forecast available.','暂无预报。'))}</span>
   ${action('refresh',v('Tải lại','Refresh','重试'),'sub9')}</div>
   ${forecastFailed?'<p class="jHint">Chưa kết nối được nguồn dự báo. Thử lại khi có mạng.</p>':''}
   ${DAYS.map(d=>{
    const r=forecast?.days[d.date];return `<div class="jDay${d.date===date?' current':''}"><b>${esc(longDate16(d))}</b><strong>${r?esc(summary(r)):'—'}</strong><small>${r?clothes(r):v('Chưa có dữ liệu cho ngày này','No data for this date','暂无当日数据')}</small></div>`;
   }).join('')}
   <p class="jHint">Dự báo trung tâm Bắc Kinh, tối đa 16 ngày. Lượng tuyết là dự báo tuyết rơi trong ngày. Vùng núi có thể lạnh hơn. <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Weather data by Open-Meteo</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></p></section>`);
  $('jForecast').querySelector('.current')?.scrollIntoView({block:'nearest'});
 }
 async function weather(force=false){
  if(!forecast)try{const o=JSON.parse(localStorage.getItem(weatherKey));if(o&&o.days&&Number.isFinite(o.stamp)&&Object.values(o.days).every(r=>[r.low,r.high,r.snow,r.code].every(Number.isFinite)))forecast=o}catch{}
  weatherLabels();
  if(fetching||(!force&&(Date.now()-attempt<900000||Date.now()-forecast?.stamp<3600000)))return;
  if(!force&&!DAYS.some(d=>d.date>=tripDateNow()&&Date.parse(d.date+'T00:00:00+08:00')<Date.now()+16*86400000))return;
  if(!navigator.onLine){forecastFailed=true;return}
  fetching=true;attempt=Date.now();
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000);
  try{
   const res=await fetch('https://api.open-meteo.com/v1/forecast?latitude=39.91&longitude=116.40&daily=temperature_2m_max,temperature_2m_min,snowfall_sum,weather_code&timezone=Asia%2FShanghai&forecast_days=16',{referrerPolicy:'no-referrer',credentials:'omit',signal:controller.signal});
   if(!res.ok)throw Error();
   const {daily:d}=await res.json(),days={};
   d.time.forEach((key,i)=>{
    const nums=[d.temperature_2m_min[i],d.temperature_2m_max[i],d.snowfall_sum[i],d.weather_code[i]];
    if(/^\d{4}-\d{2}-\d{2}$/.test(key)&&nums.every(Number.isFinite))days[key]={low:Math.round(nums[0]),high:Math.round(nums[1]),snow:+nums[2].toFixed(1),code:nums[3]};
   });
   if(!Object.keys(days).length)throw Error();
   forecast={days,stamp:Date.now()};forecastFailed=false;
   try{localStorage.setItem(weatherKey,JSON.stringify(forecast))}catch{}
  }catch{forecastFailed=true}
  finally{
   clearTimeout(timer);fetching=false;weatherLabels();
   if($('jForecast'))weatherDialog($('jForecast').dataset.date);
  }
 }
 function conversion(amount,unit,rate){
  if(!Number.isFinite(rate)||rate<=0||!Number.isFinite(amount)||amount<0)return '—';
  const cny=amount?(unit==='VND'?amount/rate:amount):1;
  return `${money(cny)} ≈ ${number(cny*rate)} ₫`;
 }
 function status(){
  const msg=!storageOK?v('Chưa lưu','Not saved','未保存'):$('cloudFoot')?.textContent||v('Chỉ trên máy này','This device only','仅本机');
  for(const b of document.querySelectorAll('.jSync'))if(b.textContent!==msg)b.textContent=msg;
  for(const b of document.querySelectorAll('.jOffline')){
   const label=offlineLabel();
   if(b.textContent!==label)b.textContent=label;
  }
 }


 let offline={},downloading=false,registration,initial;
 function offlineLabel(){
  if(downloading)return `${v('Đang tải','Saving','下载中')} ${offline.count||0}/${offline.total||'…'}`;
  if(offline.saved)return navigator.onLine?v('Đã tải offline','Offline ready','已下载'):v('Đang offline','Offline','离线');
  return navigator.onLine?v('Tải offline','Use offline','离线下载'):v('Mất mạng','Offline','离线');
 }
 function offlineDialog(){
  const {count,total,saved,error}=offline;
  const ready=saved?new Date(saved).toLocaleString('vi-VN'):'';
  modal(v('Dùng khi mất mạng','Use offline','离线使用'),`<section id="jOfflinePanel" data-fixed>
    <h3>${saved?'Đã tải lịch và bản đồ':count?'Đã lưu phần chính trên máy':'Lưu Du ký trên thiết bị này'}</h3>
    <p class="jHint">Lịch, tên và địa chỉ tiếng Trung, hướng dẫn Universal, danh sách quán, bản đồ Bắc Kinh và ảnh kèm trang. Toàn bộ khoảng 26 MB. Dùng lại cùng trình duyệt trên máy này.</p>
    <progress max="${total||1}" value="${count||0}"></progress><p id="jCacheCount" role="status">${count||0} / ${total||'…'} tệp ${ready?' · '+ready:''}</p>
    ${error?'<p>Chưa tải đủ. Kiểm tra mạng, dung lượng trống và quyền lưu của trình duyệt rồi thử lại.</p>':''}
    <button class="solid9 wide9" data-j="saveOffline" ${downloading?'disabled':''}>${downloading?'Đang tải…':saved?'Kiểm tra bản đã tải':count?'Tải đủ lịch, bản đồ và ảnh':'Tải để dùng ngoại tuyến'}</button>
    <p class="jHint">AMap, DiDi, ảnh từ website khác, dự báo mới và đồng bộ Cloudflare cần mạng. Ghi chép và ảnh cá nhân được lưu riêng. Nếu xóa dữ liệu trình duyệt, bạn cần tải lại và khôi phục từ bản sao lưu.</p>
    ${action('backup',v('Sao lưu dữ liệu cá nhân','Back up my trip','备份行程'),'sub9 wide9')}</section>`);
 }
 function workerRequest(worker,saveAll){
  return new Promise((resolve,reject)=>{
   const port=new MessageChannel();
   const timer=setTimeout(()=>{port.port1.close();reject(Error())},saveAll?300000:12000);
   port.port1.onmessage=({data})=>{
    if(!data.busy){clearTimeout(timer);port.port1.close();resolve(data);return}
    offline=data;status();
    if($('jCacheCount')){
     $('jCacheCount').textContent=data.count+' / '+data.total+' tệp';
     const p=$('jOfflinePanel').querySelector('progress');p.max=data.total;p.value=data.count;
    }
   };
   worker.postMessage(saveAll?'duky-save':'duky-status',[port.port2]);
  });
 }
 async function checkOffline(saveAll=false){
  if(downloading)return;
  if(saveAll){downloading=true;offlineDialog();status()}
  try{
   if(!navigator.serviceWorker)throw Error();
   if(!initial)initial=navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(err=>{initial=null;throw err});
   await initial;
   registration=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error()),30000))]);
   if(!saveAll&&downloading)return;
   const info=await workerRequest(registration.active,saveAll);
   if(saveAll||!downloading)offline={...info,error:info.error||saveAll&&!info.saved};
  }catch{offline.error=true}
  finally{
   if(saveAll)downloading=false;
   status();if($('jOfflinePanel')&&!downloading)offlineDialog();
  }
 }


 function boot(){
  const foot=$('cloudFoot');
  new MutationObserver(status).observe(foot,{childList:true,subtree:true,characterData:true});
  document.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   const d=b.dataset;
   if(d.jNear!=null)return around(d.jNear,d.jDate||activeDate);
   if(d.jStop)return stop(d.jStop);
   if(d.jRepeat)return repeat(d.jRepeat);
   if(d.jCopy||d.jShow){
    const a=state.activities.find(x=>x.id===(d.jCopy||d.jShow));if(!a)return;
    const dest=target(a);
    if(d.jCopy)return copyDestination17(dest.zh,'Đã chép điểm đến cho DiDi.');
    modal('Cho tài xế xem',`<div class="taxi9" lang="zh" data-fixed><p>您好，请送我到</p><strong>${esc(dest.zh)}</strong><p>${esc(a.address||'')}</p></div><div class="actions9"><button class="sub9" data-j-copy="${esc(a.id)}">Chép tên</button>${goLink13(dest)}</div>`);
   }
   if(d.j==='visited'){
    mapFilter='visited';selectedPlace=null;follow=false;$('placeSearch').value=$('mapQuickSearch').value='';
    openView('map',true);const pts=filteredPlaces().filter(inCity14);
    if(pts.length)fitPoints15(pts);else toast('Chưa đánh dấu điểm có tọa độ tại Bắc Kinh.');
   }
   if(d.j==='weather')weatherDialog(d.weatherDate||activeDate);
   if(d.j==='refresh'){weather(true);weatherDialog($('jForecast').dataset.date)}
   if(d.j==='offline'){offlineDialog();checkOffline()}
   if(d.j==='saveOffline')checkOffline(true);
   if(d.j==='backup')backup();
  });
  window.addEventListener('online',()=>{status();weather(true);checkOffline()});
  window.addEventListener('offline',()=>{status();weatherLabels()});
  navigator.serviceWorker?.addEventListener('controllerchange',()=>checkOffline());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){weather();status()}});
  setInterval(()=>{if(!document.hidden)weather()},1800000);
  weather();checkOffline();status();
 }
 return {mergeMeals,near,foodRefs,names,search,scheduled,cta,around,closeMeals,conversion,status,dayControls,home,boot};

})();
