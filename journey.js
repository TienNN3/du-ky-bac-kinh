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
  if(p.id?.startsWith('road-'))return say12('Xem trong lịch','View in plan','查看日程');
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
 function near(point,radius=500){
  point=reference(point);
  if(!hasMapPin(point))return [];
  return CATALOG.filter(p=>p.access==='food'&&p.id!==point.id&&p.id!==point.placeId&&hasMapPin(p)).map(p=>({p,m:distance(point.lat,point.lng,p.lat,p.lng)})).filter(x=>x.m<=radius).sort((a,b)=>a.m-b.m);
 }
 function anchor(a){
  const p=catalogById(a?.placeId);
  if(a&&references[a.id]&&recipe17(a))return a;
  if(a?.local==='北京环球影城'&&!hasMapPin(a))return catalogById('universal17');
  return hasMapPin(a)?a:hasMapPin(p)?p:null;
 }
 function around(id,date=activeDate){Road.nearby(id,date)}
 function closeMeals(p){
  const n=near(p).length;
  return n?`<button class="sub9 wide9 jMeals" data-j-near="${esc(p.id)}">${icon('food')} ${n} quán trong 500 m ${icon('chev')}</button>`:'';
 }


 const fmtTime=d=>new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d);
 const v=(...t)=>say12(...t);
 const dup=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/></svg>`;
 const action=(key,label,cls='')=>`<button type="button" class="${cls}" data-j="${key}">${label}</button>`;
 function target(a){return Road.destination(a)}
 function routeButtons(a){
  const {zh}=target(a),id=esc(a.id);
  if(a.flight||a.id.startsWith('layover-'))return `<button data-go="flight">${icon('plane9')} ${v('Vé bay','Flights','航班')}</button><button data-go="phrases12">${icon('translate12')} ${v('Giao tiếp','Phrases','常用语')}</button><button data-charge="${id}">${icon('wallet')} ${v('Ghi chi','Expense','记账')}</button>`;
  if(!zh)return `<button data-j-stop="${id}">${icon('pin')} ${v('Chi tiết','Details','详情')}</button><button data-go="showRoute">${icon('map')} ${v('Bản đồ','Map','地图')}</button><button data-go="hotel">${icon('stay')} ${v('Khách sạn','Hotel','酒店')}</button>`;
  return Road.travelTools(a);
 }
 function stopInfo(a){
  const leg=legs.find(f=>f.a.id===a.id&&a.flight);
  const stop=timetableStop(a,a.date);
  const name=a.chosenDev?'Lẩu Dev Ăn':leg?leg.num+' · '+leg.from+' → '+leg.to:stop?.name||recipe17(a)?.title[lang12]||a.title;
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
     ${Road.quick(a,now)}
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
  const a=upcoming[0],special=phase==='during'?Road.special(a,today,now,upcoming):'',during=phase==='during'&&!!(a||special);
  $('view-overview').classList.toggle('jTravel',during);
  $('jFocus').hidden=!during;
  $('jFocus').innerHTML=during?special||dashboard(a,today,now,upcoming):'';
  $('jAfter').innerHTML=phase==='after'?recap():during&&phasePreview!=='auto'?'<button class="link9" data-go="phases">Xem thử · Đổi chế độ</button>':'';
  document.querySelector('.itineraryTitle h2').textContent=during?v('Cả chuyến đi','Whole trip','全部行程'):v('Lịch trình','Itinerary','行程');
  if(during&&a&&!special)for(const b of $('days9').querySelectorAll('[data-table-stop]'))if(b.dataset.tableStop===a.id)b.classList.add('jNext');
  $('jStatus').innerHTML=(phase==='after'?'<button data-go="saved11">'+v('Đã lưu','Saved','收藏')+' · '+state.favorites.length+'</button>':progress())+
    action('weather','', 'jWeather')+action('offline','','jOffline');
  dayControls();Road.tools(today,phase);status();
 }
 function dayControls(){
  if(linkedDay&&/^https?:$/.test(location.protocol)){
   const current=new URL(location.href);
   if(current.searchParams.get('day')!==activeDate){current.searchParams.set('day',activeDate);history.replaceState(history.state,'',current)}
  }
  const b=document.querySelector('.itineraryOpen');
  b.innerHTML=icon('calendar')+v('Mở lịch','Plan','日程')+' '+esc(dayLabel(activeDate))+icon('chev');
  $('jPlanner').innerHTML=`<button data-j-near="" class="sub9">${icon('food')} ${v('Quán gần đây','Nearby food','附近美食')}</button>`+action('weather','','jWeather')+progress()+`<button data-road-day="${activeDate}">Kế hoạch</button>`;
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
  for(const b of document.querySelectorAll('.jSync')){
   const label=storageOK&&window.walletSync?.active()&&b.closest('#addCash,#expenseForm,#fundEntry')?window.walletSync.status():msg;
   if(b.textContent!==label)b.textContent=label;
  }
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
 return {mergeMeals,anchor,sameArea,near,foodRefs,names,search,scheduled,cta,around,closeMeals,conversion,status,dayControls,home,boot};

})();

const Road=(()=>{

 const get=id=>state.activities.find(t=>t.id===id);
 const short=a=>a.id.replace(/^bj17-/,'');
 const title=a=>a.chosenDev?'Lẩu Dev Ăn':timetableStop(a,a.date)?.name||a.title;
 const fixed=a=>a.flight||a.id.startsWith('layover-');
 const priority=a=>a.priority||(a.flight||['booked','paid'].includes(a.booking)||recipe17(a)&&['pw','usam','groupgate','palace','robot4s','duckwang'].includes(short(a))?'must':recipe17(a)&&['luohong','afterduck','groupdinner'].includes(short(a))?'maybe':'normal');
 function badge(a){
  if(!a)return '';
  const rank=priority(a);
  return a.skipped?'<span class="roadBadge mutedB">Đã bỏ qua</span>':rank==='must'?'<span class="roadBadge mustB">★ Ưu tiên</span>':rank==='maybe'?'<span class="roadBadge maybeB">Tùy chọn</span>':'';
 }
 function areaId(a){
  const src=a&&recipe17(a)?.a;
  return src&&(a.local||'')===(src.local||'')?short(a):'';
 }
 // AMap POIs converted to WGS84. Robot Mall is an area marker only, excluded from distance calculations.
 const geo={
  duckwang:['Toàn Tụ Đức · Vương Phủ Tỉnh',39.910761,116.405791,'B000A83BU7'],
  dashilanlights:['Đại Sách Lan',39.894313,116.388801,'B000A84KJP'],
  luohong:['La Hồng',40.041732,116.568302,'B0FFGVYK6Y'],
  afterduck:['Molly Tea · Beijing APM',39.913738,116.406367,'B0KRZU88PK','Mốc cổng Đông 1 · APM'],
  robot4s:['Khu Robot Mall · tòa 47',39.799,116.544,'','Khu vực ước tính · tìm tòa 47']
 };
 const devId='guide-bainian-qianmen-dashilan-6';
 function mapped(a){
  if(!a||hasMapPin(a))return null;
  const k=areaId(a);
  if(k==='groupdinner'&&a.chosenDev)return catalogById(devId);
  if(k==='breakfast')return catalogById('beihai');
  if(k==='mutianyuback')return catalogById('shichahai');
  if(['uslunch','uspm','uslate'].includes(k))return catalogById('universal17');
  const id=['robotride','robotlunch'].includes(k)?'robot4s':k;
  if(!Object.hasOwn(geo,id))return null;
  const [name,lat,lng,poi,rough]=geo[id],zh=a.local;
  return {name,lat,lng,zh,id:'road-'+id,area:rough||zh,kind:a.kind,rough,note:rough?rough+' · Dùng tên tiếng Trung trên AMap để tìm đúng điểm.':zh,mapUrl:poi?gaodePlace17(poi):undefined};
 }
 function mapPlaces(arr){
  for(const a of state.activities){
   if(a.skipped)continue;
   const p=mapped(a);if(!p)continue;
   let x=arr.find(b=>b.id===p.id);
   if(!x){x={...p,activities:[],status:'planned'};arr.push(x)}
   if(!x.activities.includes(a.id))x.activities.push(a.id);
   if(a.done)x.status='visited';
   else if(x.status!=='visited')x.status='planned';
  }
  return arr;
 }
 let expandedDay='';
 function drawRoute(){
  const grid=document.querySelector('#street9 .map-grid');
  let list=$('roadList');
  if(!list){list=document.createElement('section');list.id='roadList';list.setAttribute('data-fixed','');grid.append(list)}
  const dayMode=mapFilter==='day'&&!$('placeSearch').value.trim();
  grid.classList.toggle('roadDay',dayMode);
  list.hidden=!dayMode;
  if(!dayMode)return;
  const {day,local}=dayPoints15();
  const t=tripDateNow()===activeDate?Date.now():0;
  let first=day.findIndex(a=>!a.done&&!a.skipped&&absoluteEnd(a)>t);
  if(first<0)first=day.length-1;
  const focus=Math.min(first,day.length-2),all=expandedDay===activeDate;
  const rows=day.map((a,i)=>{
   const p=local.find(o=>o.a.id===a.id)?.p;
   const candidate=areaId(a)==='groupdinner'&&!a.chosenDev&&!a.placeId&&!hasMapPin(a);
   const status=a.skipped?'Đã bỏ qua':a.done?'Đã xong':candidate?'Gợi ý':p?.rough?'Khu vực':p?'Xem ghim':fixed(a)?'Vé bay':a.kind==='move'?'Di chuyển':'Chi tiết';
   const leg=legs.find(f=>f.a.id===a.id&&a.flight);
   const name=leg?leg.num+' · '+leg.from+' → '+leg.to:title(a);
   const time=leg?leg.out.time+' → '+leg.arr.time:timeRange(a);
   return `<div class="rStop ${i===first&&t?'rNow':''} ${i<focus||i>focus+1?'rMore':''} ${a.skipped?'rSkipped':''}">
    <button data-j-stop="${esc(a.id)}"><span class="rNumber">${i+1}</span><span><small>${esc(time)}</small><b>${esc(name)}</b>${p?.rough?`<small>${esc(p.rough)}</small>`:''}</span></button>
    <button class="rPin" ${p?`data-road-pin="${esc(p.id)}"`:`data-road-plan="${esc(a.id)}"`}>${status}${icon('chev')}</button>
   </div>`;
  }).join('');
  list.classList.toggle('rOpen',all);
  list.innerHTML=`<div class="rTop"><b>Lịch theo giờ</b><button data-road="expand" aria-expanded="${all}">${all?'Thu gọn':'Xem đủ '+day.length+' mốc'}</button><span>${day.length} mốc</span></div>`+
   (rows||'<p>Chưa có lịch ngày này.</p>')+`<div class="rActions"><button data-road-day="${activeDate}">Đổi kế hoạch</button><button data-road="list">Tất cả điểm</button></div>`;
 }


 // A fix is used only inside this tab, never saved or shared.
 let radius=500,drinks=false,fix=null,request=0,origin='',nearDay='',gpsMsg='';
 const zones={robotride:'yizhuang',robot4s:'yizhuang',robotlunch:'yizhuang',afterduck:'wang',duckwang:'wang',wang:'wang',groupdinner:'qianmen',dashilanlights:'qianmen',usam:'park',uslunch:'park',uspm:'park',uslate:'park',usride:'walk',usnight:'walk',topek:'pek','layover-out':'out','layover-return':'return'};
 const inPark=['meal-hog','meal-peetpark','meal-mm','meal-freezy','meal-silly'];
 const drink=p=>/cà phê|trà sữa|nước uống|đồ uống|coffee|tea house|café|奶茶|咖啡|trà chiều/i.test([p.mealGroup,p.group,p.name,p.zh].join(' '));
 const choices=z=>mealStops.filter(x=>z==='park'?inPark.includes(x.id):z==='walk'?x.route==='universal'&&!inPark.includes(x.id)&&x.id!=='meal-dragon':z==='out'||z==='return'?x.route==='szx'&&x.name.includes(z==='out'?'nội địa':'quốc tế'):!!z&&x.route===z);
 const labels={out:'SZX · Khu đi nội địa',return:'SZX · Khu đi quốc tế',park:'Trong công viên Universal',walk:'CityWalk · ngoài cổng',yizhuang:'Diệc Trang',wang:'Vương Phủ Tỉnh',qianmen:'Tiền Môn',pek:'Sân bay Bắc Kinh T3'};
 const row=(p,m,info)=>`<button class="jRow" data-explore-detail="${esc(p.id)}"><span><b>${esc(p.name)}</b><small>${esc(info||[p.mealGroup||p.group,p.zh].filter(Boolean).join(' · '))}</small></span>${m==null?'':`<strong>≈ ${Math.round(m)} m</strong>`}${icon('chev')}</button>`;
 function nearby(id,date,only=false){
  request++;drinks=only;origin=id||'';nearDay=date;gpsMsg='';
  if(!origin&&date===tripDateNow()){
   const now=Date.now();
   const current=activitiesFor(date).find(a=>!a.skipped&&!a.done&&absoluteStart(a)<=now&&absoluteEnd(a)>now);
   if(current)origin=current.id;
  }
  showNear();
 }
 function locate(){
  const run=++request;
  fix=null;origin='gps';gpsMsg='Đang tìm vị trí…';showNear();
  const fail=e=>{if(run!==request||!$('roadNear')||origin!=='gps')return;gpsMsg=e?.code===1?'Chưa được cấp quyền GPS. Chọn mốc trong lịch hoặc cho phép truy cập vị trí.':'Chưa lấy được GPS đủ chính xác. Thử lại hoặc chọn mốc trong lịch.';showNear()};
  if(!navigator.geolocation)return fail();
  navigator.geolocation.getCurrentPosition(pos=>{
   if(run!==request||!$('roadNear'))return;
   const {latitude:lat,longitude:lng,accuracy}=pos.coords;
   if(![lat,lng,accuracy].every(Number.isFinite)||accuracy>radius)return fail();
   fix={lat,lng,accuracy,time:Date.now()};gpsMsg='';showNear();
  },fail,{enableHighAccuracy:true,timeout:12000,maximumAge:0});
 }
 function showNear(){
  const id=origin,date=nearDay,a=get(id),p=catalogById(id),useGps=id==='gps';
  const zone=zones[areaId(a)||a?.id]||({universal17:'park',citywalk17:'walk',pek:'pek',forbidden:'palace',hutong:'gulou',drum:'gulou',gong:'houhai',shichahai:'houhai',yandai:'houhai',yangmei:'qianmen',tiananmen:'qianmen',beihai:'houhai',wangfujing:'wang',mutianyu:'mutianyu'})[a?.placeId||id]||(['out','return','walk','park'].includes(id)?id:'');
  const pin=mapped(a);
  const valid=fix&&Date.now()-fix.time<60000&&fix.accuracy<=radius;
  const pt=useGps?(valid?fix:null):id==='hotel'?hotel:pin?.rough?null:pin||p||Journey.anchor(a);
  const options=[['','Chọn điểm để tìm quán'],['gps','Vị trí GPS'],['hotel',hotel.name],...activitiesFor(date).filter(t=>!t.flight&&!t.skipped).map(t=>[t.id,title(t)])];
  if(id&&!options.some(o=>o[0]===id))options.push([id,p?.name||labels[zone]||a?.title||'Điểm đã chọn']);
  let results='',hint='';
  const matches=x=>!drinks||drink(x);
  const byZone=choices(zone).filter(matches).sort((a,b)=>Number(b.id==='meal-robot')-Number(a.id==='meal-robot'));
  if(['park','walk','out','return','pek'].includes(zone)){
   hint=labels[zone]+' · Kiểm tra lối vào trước khi ghé.';
   results=byZone.map(x=>row(x,null,x.address)).join('')||'<p>Chưa có quán phù hợp.</p>';
   if(zone!=='pek'){
    const other={out:'return',return:'out',park:'walk',walk:'park'}[zone];
    results+=`<details class="roadOther"><summary>${labels[other]}</summary>${choices(other).filter(matches).map(x=>row(x,null,x.address)).join('')||'Chưa có quán phù hợp.'}</details>`;
   }
  }else if(pt&&hasMapPin(pt)){
   const list=Journey.near(pt,radius).filter(x=>matches(x.p));
   hint=(useGps?'GPS · Sai số khoảng '+Math.round(pt.accuracy)+' m. ':'')+'Khoảng cách đường thẳng từ mốc đã chọn. Đường đi bộ có thể xa hơn.';
   results=list.map(x=>row(x.p,x.m)).join('');
   if(list.length<3){
    const alternatives=byZone.filter(x=>!list.some(t=>t.p.id===x.id)).slice(0,5);
    if(alternatives.length)results+=`<h3>Gợi ý cùng khu · Ngoài bộ lọc khoảng cách</h3>`+alternatives.map(x=>row(x)).join('');
    else if(!drinks&&radius===500&&!list.length)results+=Journey.sameArea(pt,list);
   }
  }else{
   hint=useGps?gpsMsg||'Vui lòng cập nhật GPS.':!id?'Chọn điểm trong lịch hoặc bấm GPS để tìm quanh bạn.':zone?'Gợi ý theo khu vực · Chưa đo được khoảng cách.':'Mốc này chưa có tọa độ. Chọn GPS hoặc đổi điểm.';
   if(zone)results=byZone.map(x=>row(x,null,x.address)).join('');
  }
  const toggles=((pt||useGps)&&!['park','walk','pek'].includes(zone))?`<div class="rTabs">${[300,500,1000].map(n=>`<button aria-pressed="${n===radius}" data-rad="${n}">${n===1000?'1 km':n+' m'}</button>`).join('')}</div>`:'';
  modal('Quán gần đây',`<div data-fixed id="roadNear"><label for="jAnchor">Tìm quanh · ${dayLabel(date)}</label><div class="rOrigin"><select class="field" id="jAnchor">${options.map(([i,n])=>`<option value="${esc(i)}" ${i===id?'selected':''}>${esc(n)}</option>`).join('')}</select><button data-road="gps">${icon('locate')} GPS</button></div>${toggles}<div class="rTabs"><button data-drinks="0" aria-pressed="${!drinks}">Tất cả quán</button><button data-drinks="1" aria-pressed="${drinks}">Cà phê · Trà · Nước</button></div><p class="jHint" role="status">${esc(hint)}</p>${results||(pt||zone?'<p>Chưa có quán phù hợp trong danh sách đã lưu.</p>':'')}<button class="sub9 wide9" data-go="food">Xem quán theo khu vực</button></div>`);
  $('jAnchor').onchange=e=>{request++;origin=e.target.value;if(origin==='gps')locate();else showNear()};
  if(useGps&&valid){const key=request;setTimeout(()=>{if(key===request&&origin==='gps'&&$('roadNear')&&fix&&Date.now()-fix.time>=60000){fix=null;showNear()}},61000)}
 }


 function destination(a){
  if(a===hotel)return hotel;
  const p=mapped(a)||catalogById(a.placeId);
  if(a.id==='bj17-topek'&&recipe17(a))return {zh:'北京首都国际机场3号航站楼（出发层）',city:'北京'};
  const zh=a.local||p?.zh||a.address||'';
  const mapUrl=a.local===hotel.zh?hotelURL:a.local===p?.zh||p?.id?.startsWith('road-')||a.chosenDev?p?.mapUrl:undefined;
  return {zh,city:/深圳/.test(zh)?'深圳':'北京',mapUrl,address:a.address||p?.address||''};
 }
 function travelTools(a){
  const target=destination(a),id=a===hotel?'hotel':esc(a.id);
  const driver=`<button data-driver="${id}">${icon('taxi')} Cho tài xế xem</button>`;
  const copy=`<button data-didi="${id}">Chép DiDi</button>`;
  if(!navigator.onLine)return driver+copy+`<button data-road="offlineInfo">AMap · cần mạng</button>`;
  return driver+copy+goLink13(target);
 }
 function quick(a,now){
  const id=esc(a.id);
  return `<div class="jFinish">${a.flight?'':`<button data-j-near="${id}" data-j-date="${a.date}">${icon('food')} Quán gần đây</button>`}
   <button data-road-plan="${id}">${icon('edit')} Kế hoạch</button>
   ${absoluteStart(a)<=now?`<button data-toggle-done="${id}">${icon('check')} Xong</button>`:''}</div>`;
 }
 function special(a,date,now,upcoming){
  const stopover=a?.id==='layover-out'||a?.id==='layover-return';
  const leg=stopover&&legs.find(l=>l.from==='SZX'&&l.a.date===a.date);
  const t=now+8*3600000,h=new Date(t).getUTCHours(),checkout=get('bj17-checkout'),checkin=get('bj17-checkin');
  const end=(!a||a.date>date)&&h>=17&&checkout&&checkin&&now>=absoluteStart(checkin)&&now<absoluteStart(checkout)&&!checkout.done;
  if(!end&&(!leg||absoluteStart(a)>now||absoluteStart(leg.a)<=now))return '';
  const day=DAYS.find(d=>d.date===date);
  const m=leg?Math.ceil((absoluteStart(leg.a)-now)/60000):0;
  const left=(m>=60?Math.floor(m/60)+' giờ ':'')+(m%60?m%60+' phút':'');
  const tomorrow=nextDate(date),morning=upcoming.filter(o=>o.date===tomorrow).slice(0,3);
  const label=day?esc(longDate16(day)):dayLabel(date);
  const scene=end?`<div class="tripscene nighttrip" style="--pic:url('${esc(chapterPhoto(date))}')">
    <div class="upper"><em>Đã hết lịch hôm nay</em><span>${label}</span></div>
    <div class="where"><b>Về ${esc(hotel.name)}</b><span lang="zh">${esc(hotel.zh)}</span><small lang="zh">${esc(hotel.address)}</small></div></div>`:
   `<div class="tripscene"><div class="upper"><em>Đang nối chuyến</em><span>${label}</span></div>
    <div class="via"><span><b>SZX</b>Thâm Quyến</span><div class="link">${icon('plane9')}</div><span><b>${leg.to}</b>${leg.to==='PEK'?'Bắc Kinh':'TP.HCM'}</span></div>
    <div class="lower"><span>${leg.num} · ${leg.out.time} – ${leg.arr.time}${leg.to==='SGN'?' VN ⁺¹':''}</span><span>Cất cánh sau ${left}</span></div></div>`;
  const buttons=end?travelTools(hotel):`<button data-leg="${legs.indexOf(leg)}">${icon('plane9')} Xem vé bay</button><button data-go="phrases12">Giao tiếp</button><button data-plan="${date}">Lịch hôm nay</button>`;
  const more=end?`<button class="softLink" data-plan="${tomorrow}">${dayLabel(tomorrow)} ${icon('chev')}</button>`:`<button class="softLink" data-j-near="${a.id}" data-j-date="${date}">Đổi khu ${icon('chev')}</button>`;
  const foods=end?[]:choices(zones[a.id]);
  const entries=end?morning.map(o=>{
   const walk=catalogById(o.placeId)?.breakfast?.walk;
   const note=walk?'Ăn sáng · Cách khách sạn ≈ '+walk:timeRange(o);
   return `<button class="way" data-j-stop="${esc(o.id)}"><time>${esc(o.start)}</time><span class="lineIcon">${icon(timetableStop(o,o.date)?.symbol||o.kind)}</span><span class="description"><strong>${esc(title(o))}</strong><small>${esc(note)}</small></span>${icon('chev')}</button>`;
  }).join(''):foods.map(p=>`<button class="way" data-explore-detail="${esc(p.id)}"><span class="lineIcon">${icon('food')}</span><span class="description"><strong>${esc(p.name.split(' · ')[0])}</strong><small>${esc(p.zh.replace('深圳宝安国际机场 ',''))}</small></span><span class="tagcode">${esc(p.address.match(/\d[A-Z]-\d+-\d+/)?.[0]||'T3')}</span>${icon('chev')}</button>`).join('');
  return `<div class="leadCard roadHero">${scene}<div class="leadTools">${buttons}</div></div>
   <div class="dayFlow ${end?'':'eats'}"><div class="rightHead"><h3>${end?(morning[0]?.start<'12:00'?'Sáng mai':'Ngày mai'):'Ăn tại SZX'}</h3>${more}</div>
   ${end?'':`<div class="brief">Nhà ga T3 · Tầng 3 · ${leg.to==='PEK'?'Khu đi nội địa':'Khu đi quốc tế'}</div>`}
   <div class="steps">${entries||'<p>Chưa có hoạt động.</p>'}</div>${end?`<button class="tail" data-plan="${tomorrow}">${icon('calendar')} Xem lịch ngày mai</button>`:`<div class="tail">${icon('info')} Kiểm tra cửa và giờ lên máy bay trước khi đi ăn.</div>`}</div>`;
 }
 const hour=()=>new Date(Date.now()+28800000).getUTCHours();
 const theme=()=>read9('theme')||'auto';
 const isLight=()=>theme()==='auto'?hour()>=7&&hour()<17:theme()==='day';
 const alarm=()=>['0','15','30'].includes(read9('alarm'))?+read9('alarm'):15;
 const depart=a=>!a.done&&!a.skipped&&(a.kind==='move'||a.flight||priority(a)==='must');
 let lastNotice='';
 function notice(){
  const el=$('roadAlert');if(!el)return;
  const now=Date.now(),min=alarm(),next=min&&phasePreview==='auto'&&state.activities.filter(a=>depart(a)&&absoluteStart(a)>now&&absoluteStart(a)-now<=min*60000).sort((a,b)=>absoluteStart(a)-absoluteStart(b))[0];
  const key=next&&next.id+absoluteStart(next);
  if(!next||lastNotice===key){el.hidden=true;return}
  const text=`Còn ${Math.ceil((absoluteStart(next)-now)/60000)} phút · ${next.flight?next.title:title(next)}`;
  el.hidden=false;el.innerHTML=`<button data-j-stop="${esc(next.id)}">${icon('clock')} ${esc(text)}</button><button aria-label="Đóng lời nhắc" data-road="dismiss">${icon('close')}</button>`;
  el.lastElementChild.onclick=()=>{lastNotice=key;el.hidden=true};
 }
 function sync(){
  if(isLight()!==isDay){isDay=isLight();setCover(coverIndex,false)}
  notice();
 }
 function tools(today,phase){
  const date=phase==='during'?today:activeDate;
  const total=state.expenses.filter(e=>e.date===date).reduce((n,e)=>n+expenseCents(e),0)/100;
  const label=date===tripDateNow()?'Hôm nay':dayLabel(date);
  $('roadTools').innerHTML=`<button data-road-cash="${date}"><span>${icon('wallet')} ${label}</span><strong>${money(total)} ≈ ${number(total*state.rate)} ₫</strong></button>
   <button data-road-drink="${date}">${icon('food')} Nghỉ chân</button>
   <button data-road-day="${date}">${icon('calendar')} Kế hoạch</button>
   <button data-road="prefs">${icon('clock')} ${alarm()?'Nhắc '+alarm()+'′':'Nhắc giờ'}</button>`;
  notice();
 }
 function prefs(){
  modal('Nhắc giờ & giao diện',`<div data-fixed class="roadPrefs">
   <h3>Nhắc trước giờ đi</h3><div class="rTabs">${[0,15,30].map(n=>`<button data-alarm="${n}" aria-pressed="${alarm()===n}">${n?n+' phút':'Tắt'}</button>`).join('')}</div>
   <p>Lời nhắc hiện trong Du ký khi mở trang, trước chặng di chuyển hoặc điểm ưu tiên. Với chuyến bay, đây là giờ cất cánh theo lịch.</p>
   ${alarm()?'<button class="sub9 wide9" data-road="ics">Tải lịch nhắc về máy (.ics)</button><p>Nhập tệp vào ứng dụng Lịch để nhận nhắc khi đóng trang. Nếu đổi lịch, thay bản đã nhập. Tệp chỉ chứa tên và giờ hoạt động.</p>':''}
   <h3>Giao diện</h3><div class="rTabs">${[['auto','Tự động'],['day','Sáng'],['night','Tối']].map(([k,n])=>`<button data-theme-road="${k}" aria-pressed="${theme()===k}">${n}</button>`).join('')}</div>
   <p>Chế độ tự động chuyển tối từ 17:00 đến 07:00 theo giờ Bắc Kinh. Cài đặt này lưu riêng trên thiết bị.</p></div>`);
 }
 function calendar(){
  const utc=t=>new Date(t).toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const clean=s=>s.replace(/\\/g,'\\\\').replace(/[\r\n]+/g,' ').replace(/([,;])/g,'\\$1');
  const entries=state.activities.filter(a=>depart(a)&&absoluteStart(a)>Date.now());
  if(!entries.length)return toast('Chưa có mốc sắp tới để nhắc.');
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Du Ky//Beijing//VI'];
  entries.forEach(a=>lines.push('BEGIN:VEVENT','UID:'+encodeURIComponent(a.id)+'@duky.beijing','DTSTAMP:'+utc(Date.now()),'DTSTART:'+utc(absoluteStart(a)),'DTEND:'+utc(absoluteEnd(a)),'SUMMARY:'+clean(a.flight?a.title:title(a)),'BEGIN:VALARM','TRIGGER:-PT'+alarm()+'M','ACTION:DISPLAY','DESCRIPTION:Du ky','END:VALARM','END:VEVENT'));
  lines.push('END:VCALENDAR','');
  const enc=new TextEncoder();
  const content=lines.map(line=>{let len=0,out='';for(const c of line){const n=enc.encode(c).length;if(len+n>74){out+='\r\n ';len=1}len+=n;out+=c}return out}).join('\r\n');
  const b=document.createElement('a');b.href=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}));b.download='Du-ky-Bac-Kinh.ics';b.click();setTimeout(()=>URL.revokeObjectURL(b.href),30000);
 }


 function planDay(date){
  const items=activitiesFor(date);
  const left=items.filter(a=>!a.skipped&&!a.done&&absoluteEnd(a)>Date.now()).length;
  modal('Kế hoạch · '+dayLabel(date),`<section class="rManage" data-fixed><p class="jHint">Còn ${left} mốc sắp tới. Chọn một mốc để xem đường đi, đặt ưu tiên hoặc bỏ qua.</p>`+
   items.map(a=>`<button class="jRow ${a.skipped?'rSkipped':''}" data-road-plan="${esc(a.id)}"><span><small>${timeRange(a)}</small><b>${esc(title(a))} ${a.done?'✓':badge(a)}</b></span>${icon('chev')}</button>`).join('')+
   `<button class="sub9 wide9" data-plan="${date}">Mở lịch chi tiết</button></section>`);
 }
 function plan(a){
  if(!a)return;
  const id=esc(a.id),dest=destination(a);
  const suggest=areaId(a)==='groupdinner'&&!a.placeId&&!hasMapPin(a);
  const rank=priority(a);
  modal(title(a),`<section class="rManage" data-fixed>
  <div class="rTop"><b>${dayLabel(a.date)} · ${timeRange(a)}</b>${badge(a)}</div>
  ${!fixed(a)&&dest.zh?`<p lang="zh">${esc(dest.zh)}</p><div class="leadTools rActions">${travelTools(a)}</div>`:''}
  ${suggest?`<button class="sub9 wide9" data-dev="${id}">${a.chosenDev?'Đổi lại thành gợi ý':'Chốt lẩu Dev Ăn · Đại Sách Lan số 36'}</button>`:''}
  <button class="sub9 wide9" data-j-stop="${id}">Thông tin chi tiết ${icon('chev')}</button>
  ${fixed(a)?'<p>Giữ nguyên giờ chuyến bay và thời gian nối chuyến.</p>':`
   <h3>Mức ưu tiên</h3><div class="rTabs">${[['must','★ Ưu tiên'],['normal','Thường'],['maybe','Tùy chọn']].map(([k,n])=>`<button data-rank="${k}" data-for="${id}" aria-pressed="${rank===k}">${n}</button>`).join('')}</div>
   <div class="rActions"><button data-activity-id="${id}">Sửa hoạt động</button>${a.done?'':`<button data-skip="${id}">${a.skipped?'Đưa lại vào lịch':'Bỏ qua mốc này'}</button>`}</div>`}
  ${a.skipped||(!a.done&&absoluteStart(a)>Date.now())?'':`<button class="sub9 wide9" data-toggle-done="${id}">${a.done?'Bỏ đánh dấu xong':'Đánh dấu xong'}</button>`}
  <button class="sub9 wide9" data-road-day="${a.date}">Xem các mốc trong ngày</button></section>`);
 }
 function done(a){
  if(!a)return;
  if(!a.done&&absoluteStart(a)>Date.now())return toast('Mốc này chưa bắt đầu.');
  const prior=[a.done,a.skipped];
  a.done=!a.done;a.skipped=false;
  closeModal(true);save();refresh();toast(a.done?'Đã xong.':'Đã bỏ đánh dấu.');
  undo(a,()=>{[a.done,a.skipped]=prior});
  editPrompt(a);
 }
 function undo(a,fn){
  const snapshot=JSON.stringify(a);
  const b=document.createElement('button');b.textContent='Hoàn tác';$('toast').append(b);
  b.onclick=()=>{
   if(get(a.id)!==a||JSON.stringify(a)!==snapshot)return toast('Lịch đã đổi. Kiểm tra lại trong Kế hoạch.');
   fn();save();refresh();toast('Đã hoàn tác.');
  };
 }
 function agenda(box,a){
  const bar=box.querySelector('.btnrow');
  if(!bar)return;
  const btn=bar.querySelector('[data-toggle-done]');
  if(btn&&!a.done&&(absoluteStart(a)>Date.now()||a.skipped))btn.remove();
  box.classList.toggle('rSkipped',!!a.skipped);
  box.querySelector('strong')?.insertAdjacentHTML('beforeend',badge(a));
  bar.insertAdjacentHTML('beforeend',`<button class="btn xs" data-road-plan="${esc(a.id)}">Kế hoạch</button>`);
 }
 function boot(){
  sync();
  $('changeLight').title='Bấm đổi sáng/tối · Đặt tự động trong Nhắc giờ';
  window.addEventListener('online',tick);window.addEventListener('offline',tick);
  document.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   const d=b.dataset;
   if(d.road==='prefs')return prefs();
   if(d.road==='ics')return calendar();
   if(d.alarm!=null){remember9('alarm',d.alarm);refresh();return prefs()}
   if(d.themeRoad){remember9('theme',d.themeRoad);sync();return prefs()}
   if(d.roadCash)return fastPay({date:d.roadCash});
   if(d.roadDrink)return nearby('',d.roadDrink,true);
   if(d.road==='gps')return locate();
   if(d.rad){radius=+d.rad;return showNear()}
   if(d.drinks!=null){drinks=d.drinks==='1';return showNear()}
   if(d.roadDay)return planDay(d.roadDay);
   if(d.roadPlan)return plan(get(d.roadPlan));
   if(d.road==='offlineInfo')return toast('AMap cần mạng. Dùng chữ lớn hoặc chép tên cho tài xế.');
   if(d.driver||d.didi){
    const id=d.driver||d.didi,a=id==='hotel'?hotel:get(id);if(!a)return;
    const t=destination(a);
    if(d.didi)return copyDestination17(t.zh,'Đã chép tên cho DiDi.');
    return modal('Cho tài xế xem',`<div class="taxi9" lang="zh" data-fixed><p>您好，请送我到</p><strong>${esc(t.zh)}</strong><p>${esc(t.address||'')}</p></div><div class="actions9"><button class="sub9" data-didi="${esc(id)}">Chép DiDi</button>${navigator.onLine?goLink13(t):'<small>AMap cần mạng</small>'}</div>`);
   }
   if(d.road==='expand'){expandedDay=activeDate===expandedDay?'':activeDate;return drawRoute()}
   if(d.road==='list')return $('resetMap').click();
   if(d.roadPin){selectPlace(d.roadPin);$('mapCanvas').scrollIntoView({block:'center'});return}
   const a=get(d.skip||d.for||d.dev);if(!a||fixed(a))return;
   if(d.skip&&!a.done){
    if(!a.skipped&&(priority(a)==='must'||['booked','paid'].includes(a.booking))&&!confirm('Đây là mốc ưu tiên hoặc đã đặt. Bỏ qua trong lịch? Vé và đặt chỗ vẫn giữ nguyên.'))return;
    a.skipped=!a.skipped;save();refresh();planDay(a.date);
    toast(a.skipped?'Đã bỏ qua.':'Đã đưa lại vào lịch.');undo(a,()=>a.skipped=!a.skipped);
   }else if(d.rank){a.priority=d.rank;save();refresh();plan(a)}
   else if(d.dev){
    a.chosenDev=!a.chosenDev;a.priority=a.chosenDev?'must':'maybe';a.skipped=false;
    save();refresh();plan(a);
   }
  });
 }
 return {nearby,priority,badge,drawRoute,mapPlaces,travelTools,destination,quick,special,tools,boot,sync,done,agenda,isLight};

})();

const ScheduleUI=(()=>{

 // Keep the overview and day views on the same itinerary data and existing actions.
 const v=(...args)=>say12(...args),q=(s,el=document)=>el.querySelector(s);
 const expanded=new Set();
 let date='',full=false;
 function boot(){
  full=read9('scheduleFull')==='1';
  const plan=$('view-planner'),grid=q('.planner-grid',plan),aside=q('.side-panel',plan);
  const hero=document.createElement('div');
  hero.className='iHero';
  $('chapter').before(hero);
  hero.append($('chapter'),q('.planActions',plan));
  const tools=document.createElement('div');
  tools.id='iTools';
  const meta=q('.schedule-head > div',plan);
  meta.classList.add('iMeta');
  tools.append(q('.day-toolbar',plan),meta,$('jPlanner'),q('.planActions [data-act="sample"]',plan));
  aside.prepend(tools);
  aside.id='iAside';
  const ideas=q('.side-cover',aside).parentElement;
  const more=document.createElement('details');
  more.className='iMore';
  more.innerHTML='<summary data-fixed></summary>';
  aside.append(more);
  more.append(ideas);
  const head=q('.schedule-head',grid);
  head.insertAdjacentHTML('beforeend','<button id="iUtility" aria-controls="iAside" aria-expanded="false" data-fixed></button>');
  const narrow=matchMedia('(max-width:899px)');
  const position=()=>narrow.matches?head.after(aside):grid.append(aside);
  position();narrow.addEventListener('change',position);
  $('iUtility').onclick=()=>{
   const shown=plan.classList.toggle('iShow');
   $('iUtility').setAttribute('aria-expanded',String(shown));
  };
  q('.weekItinerary .itineraryHead').insertAdjacentHTML('afterend','<div class="iFilter" data-fixed><button type="button" id="iGuide" aria-controls="days9"></button><div role="group" id="iDensity"><button data-density="0"></button><button data-density="1"></button></div></div>');
  $('iGuide').onclick=()=>$('iDensity').children[full?0:1].click();
  $('iDensity').onclick=e=>{
   const b=e.target.closest('[data-density]');
   if(!b)return;
   full=b.dataset.density==='1';
   remember9('scheduleFull',b.dataset.density);
   overview();
  };
  $('agendaSchedule').addEventListener('click',e=>{
   const b=e.target.closest('[data-i-expand]');
   if(!b)return;
   const key=b.dataset.iExpand,body=$(b.getAttribute('aria-controls'));
   if(!body)return;
   if(body.hidden)expanded.add(key);else expanded.delete(key);
   body.hidden=!expanded.has(key);
   b.setAttribute('aria-expanded',String(!body.hidden));
   b.closest('.iRow').classList.toggle('iOpen',!body.hidden);
  });
  plan.addEventListener('click',e=>{
   if(!e.target.closest('[data-date],[data-mode],#jumpToday'))return;
   if(plan.getBoundingClientRect().top<0)requestAnimationFrame(()=>window.scrollTo(0,0));
  },true);
 }
 function overview(){
  const list=$('days9'),density=$('iDensity');
  if(!density)return;
  list.classList.toggle('iCompact',!full);
  density.setAttribute('aria-label',v('Cách hiển thị','Display','显示方式'));
  const labels=[v('Gọn','Compact','简洁'),v('Đầy đủ','Full','完整')];
  [...density.children].forEach((b,i)=>{
   b.textContent=labels[i];
   b.setAttribute('aria-pressed',String(!!i===full));
  });
  const count=list.querySelectorAll('.mealHint').length;
  $('iGuide').disabled=!count;
  $('iGuide').setAttribute('aria-expanded',String(full));
  $('iGuide').innerHTML=icon(count?'food':'pin')+esc(count?(full?v('Ẩn ','Hide ','收起 '):v('Xem thêm ','Show ','显示 '))+count+v(' gợi ý ăn uống',' food ideas',' 个美食推荐'):v('Chạm tên để xem chi tiết','Tap a stop for details','点按查看详情'));
  list.querySelectorAll('.ttEvent,.msStop').forEach(b=>{
   const tag=q('.kindChip',b);
   if(tag){
    const labels=[tag.textContent,q('.stopName',b).textContent,q('.roadBadge',b)?.textContent].filter(Boolean);
    b.title=labels.join(' · ');
    b.setAttribute('aria-label',[q('.stopTime',b)?.textContent,...labels,q('.fromHotel17',b)?.textContent].filter(Boolean).join(' · '));
   }
   if(q('.mustB',b))b.classList.add('iStar');
   if(q('.maybeB',b))b.classList.add('iOption');
   if(q('.mutedB',b))b.classList.add('iSkipped');

  });
 }
 function paint(){
  const plan=$('view-planner');
  if(!$('iUtility'))return;
  if(activeDate!==date){
   expanded.clear();date=activeDate;
   plan.classList.remove('iShow');
   $('iUtility').setAttribute('aria-expanded','false');
  }
  q('.iMore summary',plan).textContent=v('Điểm đến gợi ý','Suggested stops','推荐景点');
  $('iUtility').innerHTML=icon('compass')+'<span>'+v('Tiện ích','Tools','工具')+'</span>';
  const add=q('.planActions [data-act="activity"]',plan);
  add.setAttribute('aria-label',v('Thêm hoạt động','Add activity','添加活动'));
  add.title=add.getAttribute('aria-label');
  $('iUtility').setAttribute('aria-label',v('Tiện ích trong ngày','Day tools','日程工具'));
  $('dayStrip').querySelectorAll('[data-date]').forEach((btn,i)=>{
   q('b',btn).textContent=DAYS[i].label;
  });
  q('.tabs [data-mode="agenda"]',plan).textContent=v('Trong ngày','Agenda','日程');
  plan.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));

  if(mode==='week'){
   q('small',$('chapter')).textContent=DAYS[0].label+' – '+DAYS.at(-1).label+' · '+v('Bắc Kinh','Beijing','北京');
   q('h1',$('chapter')).textContent=v('Cả chuyến đi','Entire trip','整个行程');
   q('p',$('chapter')).textContent=v('Chọn ngày để xem từng điểm','Choose a day to view stops','选择日期查看行程');
   week();return;
  }
  if(mode==='day'){
   const zone=v('Giờ Bắc Kinh · UTC+8','Beijing time · UTC+8','北京时间 · UTC+8');
   const text=segments(activeDate).some(x=>x.a.flight)?v('Giờ địa phương của chuyến bay ở mục Trong ngày','See Agenda for local flight times','航班当地时间请看日程'):'';
   $('daySchedule').insertAdjacentHTML('afterbegin','<div data-fixed class="iZone">'+icon('clock')+'<span>'+esc(zone)+(text?'<small>'+esc(text)+'</small>':'')+'</span></div>');
   return;
  }
  if(mode!=='agenda')return;
  const list=q('.agenda-list',plan);
  if(!list||list.querySelector('.iRow'))return;
  const tip=q('.tip17',list);
  if(tip){
   const brief=document.createElement('details');
   brief.className='iBrief';
   brief.innerHTML=`<summary data-fixed>${icon('clock')}${esc(v('Lưu ý trong ngày','Day notes','当日提醒'))}${icon('chev')}</summary>`;
   tip.before(brief);
   brief.append(tip);
  }
  const rows=list.querySelectorAll('.agenda-item'),items=segments(activeDate);
  let prev=-1;
  rows.forEach((r,i)=>{
   const seg=items[i];if(!seg)return;
   const {a,st,en,carry}=seg,part=st<720?0:st<1080?1:2;
   const gap=r.previousElementSibling?.matches('.agenda-gap')?r.previousElementSibling:null;
   if(part!==prev){
    const section=document.createElement('h3');
    section.className='iPeriod p'+part;
    section.dataset.fixed='';
    section.innerHTML=icon(schedulePeriodIcons[part])+esc(schedulePeriods()[part]);
    (gap||r).before(section);prev=part;
   }
   const key=a.id,stop=timetableStop(a,activeDate),rank=Road.priority(a);
   const leg=a.flight&&legs.find(l=>l.a.id===key&&a.start===l.a.start&&a.end===l.a.end);
   const title=leg?leg.from+' → '+leg.to:a.chosenDev?'Lẩu Dev Ăn':stop?.name||recipe17(a)?.title?.[lang12]||a.title;
   const start=leg?(carry?leg.arr.time:leg.out.time):hhmm(st);
   const end=leg?(carry?'':leg.arr.time):hhmm(en%1440);
   const plus=leg?!carry&&leg.arr.date!==leg.out.date:en===1440;
   const tag=stopTag(a),labels=activityLabels[tag];
   const walk=catalogById(a.placeId)?.breakfast?.walk;
   const secondary=[labels?v(tag,labels[1],labels[2]):tag];
   if(leg)secondary[0]=carry?v('Hạ cánh','Arrival','抵达')+' · '+leg.num:leg.num;
   if(leg)secondary.push((carry?leg.arr.zone:leg.out.zone)+(carry||leg.out.zone===leg.arr.zone?'':' → '+leg.arr.zone));
   if(walk)secondary.push(v('Cách KS ≈ ','Hotel ≈ ','距酒店约 ')+walk);
   if(a.skipped)secondary.push(v('Đã bỏ qua','Skipped','已跳过'));
   else if(rank==='maybe'&&!/tùy chọn/i.test(title))secondary.push(v('Tùy chọn','Optional','可选'));
   if(a.booking==='pending')secondary.push(v('Chưa đặt','Unbooked','待预订'));
   else if(a.booking==='booked'||a.booking==='paid')secondary.push(v('Đã đặt','Booked','已预订'));
   const active=isNow(a);
   const flag=active?v('Bây giờ','Now','当前'):a.done?v('Đã xong','Done','已完成'):'';
   const row=document.createElement('div');
   const canWarn=q('.agenda-warning',r);
   const id='iDetail-'+i;
   const local=v('Giờ địa phương','Local time','当地时间');
   const timing=leg?local+' · '+start+' '+(carry?leg.arr.zone:leg.out.zone)+(end?' → '+end+' '+leg.arr.zone:''):start+' – '+end;
   const accessible=[timing,title,secondary.join(' · '),flag,rank==='must'?v('Ưu tiên','Priority','优先'):'',canWarn?.textContent].filter(Boolean).join(' · ');
   row.className='iRow'+(expanded.has(key)?' iOpen':'')+(active?' iNow':'')+(a.done?' iDone':'')+(a.skipped?' iSkipped':'');
   const more=v('Ghi chú và thao tác','Notes and actions','备注及操作')+' · '+title;
   const star=rank==='must'&&!a.skipped?`<span class="iFav" role="img" aria-label="${v('Ưu tiên','Priority','优先')}">★</span>`:'';
   row.innerHTML=`<div class="iTop" data-fixed>
    <button class="iStop" aria-label="${esc(accessible)}" data-j-stop="${esc(key)}" title="${esc(a.title)}">
     <span class="iTime"><time>${esc(start)}</time>${end?`<small>${esc(end)}${plus?'⁺¹':''}</small>`:''}</span>
     <span class="iMark ${esc(labels?.[0]||'')}">${icon(a.done?'check':stop?.symbol||a.kind)}</span>
     <span class="iName"><b>${esc(title)}${star}</b><small>${esc(secondary.join(' · '))}${flag?`<em>${esc(flag)}</em>`:''}${canWarn?`<span class="iWarn" title="${esc(canWarn.textContent)}">${v('Kiểm tra giờ','Check time','检查时间')}</span>`:''}</small></span>
    </button>
    <button class="iExpand" data-i-expand="${esc(key)}" aria-controls="${id}" aria-expanded="${expanded.has(key)}" aria-label="${esc(more)}" title="${esc(more)}">${icon('chev')}</button>
   </div><div id="${id}" class="iBody"${expanded.has(key)?'':' hidden'}></div>`;
   r.before(row);
   const body=q('.iBody',row);
   if(gap)body.append(gap);
   body.append(r);
   const edit=q('[data-activity-id]',r);
   const heading=q('.agenda-event>strong',r);
   if(heading){
    const long=[...heading.childNodes].filter(el=>el.nodeType===3).map(n=>n.textContent).join('').trim();
    if(long===title||long===title+' · '+walk+' từ khách sạn')heading.hidden=true;
    else heading.querySelectorAll('svg,.kindChip,.roadBadge').forEach(el=>el.remove());
   }
   if(edit){edit.dataset.fixed='';edit.innerHTML=icon('edit')+v('Sửa','Edit','编辑')}
   const notes=q('details.planDetails17',r);
   if(notes)notes.open=true;
  });
  TripView.agenda();
 }
 function week(){
  const target=$('weekSchedule');
  if(!target||q('.iWeek',target))return;
  const original=document.createElement('details');
  original.className='iHourly';
  original.innerHTML=`<summary data-fixed>${icon('clock')}${v('Lưới giờ cả tuần','Hourly grid','每周时间表')}</summary>`;
  original.append(...target.childNodes);
  const list=document.createElement('div');
  list.className='iWeek';
  list.dataset.fixed='';
  list.innerHTML=DAYS.map((d,i)=>{
   const items=segments(d.date),chapter=activeChapter17(d.date);
   const name=chapter?.[lang12]||items[0]?.a.title||v('Ngày tự do','Free day','自由活动');
   const dates=longDate16(d);
   const photo=items.length&&items.every(x=>x.a.flight||x.a.id.startsWith('layover-'))?'./assets/itinerary-flight.webp':chapterPhoto(d.date);
   const info=items.length?items.length+v(' hoạt động',items.length===1?' activity':' activities',' 项活动'):'';
   return `<button type="button" data-plan="${d.date}"${d.date===activeDate?' aria-current="date"':''}><img src="${esc(photo)}" alt="" loading="lazy"><span><small>${esc(dates)}${info?' · '+info:''}</small><b>${esc(name)}</b></span>${icon('chev')}</button>`;
  }).join('');
  target.append(list,original);
 }

 // Only stretch intervals which would be too short to tap. Hour labels, slots
 // and simultaneous bookings all use the same boundaries, including midnight.
 function layoutHours(items,first,last){
  const edges=new Set(),bottom=new Map(),positions=new Map();
  for(let h=first;h<=last;h++)edges.add(h*60);
  for(const {st,en} of items){
   edges.add(st);edges.add(en);
   bottom.set(en,Math.max(bottom.get(en)??0,st));
  }
  let y=0,previous=first*60;
  for(const minute of [...edges].sort((a,b)=>a-b)){
   y+=(minute-previous)*.9;
   if(bottom.has(minute))y=Math.max(y,positions.get(bottom.get(minute))+55);
   positions.set(minute,Math.round(y));
   previous=minute;
  }
  return t=>positions.get(t);
 }
 function isNow(a){
  const now=Date.now();
  return !a.done&&!a.skipped&&activeDate===tripDateNow()&&absoluteStart(a)<=now&&now<absoluteEnd(a);
 }
 function tick(){
  if(currentView!=='planner'||mode!=='agenda'||document.hidden||$('modal').classList.contains('open'))return;
  const items=segments(activeDate);
  const changed=items.some(({a},i)=>{
   const row=$('agendaSchedule').querySelector('#iDetail-'+i)?.parentElement;
   return row&&row.classList.contains('iNow')!==isNow(a);
  });
  if(changed)renderPlanner();
 }

return {boot,paint,overview,layoutHours,tick};})();

const Fund=(()=>{
 // A fund entry belongs to the trip only. No participant is credited or charged.
 const isFund=e=>e.payment==='fund';
 function fields(selected='fund'){
  const v=say12;
  return `<div class="fundMode" data-fixed>
   <div role="radiogroup" aria-label="${v('Cách ghi chi','Payment type','记账方式')}">
   <label><input type="radio" name="payment" value="fund"${selected==='fund'?' checked':''}><span>${icon('wallet')}${v('Quỹ chung','Shared fund','公款')}</span></label>
   <label><input type="radio" name="payment" value="split"${selected==='split'?' checked':''}><span>${icon('users')}${v('Chia tiền','Split expense','分摊')}</span></label>
   </div>
   <small role="status"></small>
  </div>`;
 }
 function bind(form,update){
  const mode=form.querySelector('.fundMode'),participants=form.querySelector('.fundParticipants');
  function sync(){
   const pooled=form.elements.payment.value==='fund';
   participants.hidden=participants.disabled=pooled;
   mode.querySelector('small').classList.remove('inRed');
   mode.querySelector('small').textContent=pooled
    ?say12('Tính vào tổng chi của chuyến đi, không tính nợ.','Counts towards trip spending without creating debts.','计入旅行总开销，不计算个人欠款。')
    :say12('Chọn người đã ứng tiền và những người cùng chia.','Select who paid and who shares this expense.','选择付款人和分摊人。');
   const extra=form.querySelector('#advancedCash');
   if(extra)extra.innerHTML=(pooled?say12('Chỉnh tỷ giá và chi tiết','Rate and details','汇率和详情'):say12('Chỉnh tỷ lệ chia và tỷ giá','Split weights and rate','分摊比例和汇率'))+' '+icon('arrow');
   const error=form.querySelector('#formError,#cashError');
   if(error)error.textContent='';
  }
  mode.onchange=()=>{dirty=true;sync();if(update)update()};
  sync();
 }
 function allocation(payment,paidBy,split,weights=null){
  return payment==='fund'?{payment:'fund',paidBy:null,split:[],weights:null}:{payment:'split',paidBy,split,weights};
 }
 function title(e){
  return isFund(e)?say12('Quỹ chung','Shared fund','公款'):say12('Chia tiền','Split','分摊');
 }

 // Monetary values in the fund are integer fen. Only deposits and the opening
 // balance are stored here. The outflow always comes from the expense book.
 const initialFen=509100;
 function fundData(source={}){
  const openingFen=source.openingFen===undefined?initialFen:source.openingFen;
  const rows=source.deposits===undefined?[]:source.deposits;
  if(!Number.isSafeInteger(openingFen)||openingFen<0||!Array.isArray(rows))throw Error('Số tiền đầu quỹ hoặc lịch sử nạp không hợp lệ.');
  const seen=new Set();
  let sum=openingFen;
  const deposits=rows.map(r=>{
   if(!r||typeof r.id!=='string'||!r.id||seen.has(r.id)||!validISO16(r.date)||
      !Number.isSafeInteger(r.fen)||r.fen<=0||!Number.isSafeInteger(sum+r.fen))throw Error('Khoản nạp bị trùng hoặc không hợp lệ.');
   seen.add(r.id);sum+=r.fen;
   return {id:r.id,fen:r.fen,date:r.date,note:String(r.note||'').slice(0,160)};
  });
  return {openingFen,deposits};
 }
 function balance(){
  const opening=state.openingFen;
  const added=state.deposits.reduce((t,r)=>t+r.fen,0);
  const spent=state.expenses.reduce((t,e)=>isFund(e)?t+expenseCents(e):t,0);
  return {opening,added,spent,left:opening+added-spent};
 }
 const display=fen=>(fen<0?'−':'')+money(fen/100);
 function parseFen(raw){
  let s=raw.trim();
  if(/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(s))s=s.replace(/\./g,'');
  else if(/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(s))s=s.replace(/,/g,'');
  if(!/^\d{1,10}([.,]\d{1,2})?$/.test(s))return null;
  const [whole,fraction='']=s.split(/[.,]/);
  return Number(whole)*100+Number(fraction.padEnd(2,'0'));
 }
 function preview(form,amount,previous=0){
  if(form.elements.payment.value!=='fund')return;
  const v=say12,out=form.querySelector('.fundMode small');
  const left=balance().left+previous-(Number.isFinite(amount)?amount:0);
  out.classList.toggle('inRed',left<0);
  out.textContent=(amount||previous?v('Quỹ sau khi lưu','Balance after saving','保存后余额'):v('Quỹ chung còn','Fund balance','公款余额'))+' '+display(left);
 }
 function depositHistory(){
  const v=say12,{added}=balance();
  const rows=state.deposits.slice().reverse().sort((a,b)=>b.date.localeCompare(a.date));
  modal(v('Lịch sử nạp quỹ','Deposit history','充值记录'),`<section data-fixed class="potHistory">
   <div class="potHistoryTotal"><span>${v('Tổng đã nạp','Total deposited','已充值')}</span><b>${display(added)}</b></div>
   ${rows.length?rows.map(t=>`<button type="button" data-deposit="${esc(t.id)}"><span><b>${esc(t.note||v('Nạp quỹ','Deposit','充值'))}</b><small>${esc(t.date.split('-').reverse().join('/'))}</small></span><strong>+${display(t.fen)}</strong>${icon('edit')}</button>`).join(''):`<p>${v('Chưa nạp thêm tiền vào quỹ.','No deposits yet.','暂无充值。')}</p>`}
   <button class="solid9 wide9" id="anotherDeposit">${icon('plus')}${v('Nạp thêm','Add funds','充值')}</button>
  </section>`);
  $('anotherDeposit').onclick=()=>editFunds();
  $('dialogBody').querySelectorAll('[data-deposit]').forEach(b=>b.onclick=()=>editFunds(false,b.dataset.deposit));
 }
 function editFunds(opening=false,id=''){
  const v=say12,old=state.deposits.find(r=>r.id===id);
  if(id&&!old)return;
  const initial=opening?state.openingFen:old?.fen;
  const heading=opening?v('Sửa tiền đầu quỹ','Edit opening balance','修改期初金额'):old?v('Sửa khoản nạp','Edit deposit','修改充值'):v('Nạp thêm vào quỹ','Add funds','充值');
  const action=opening||old?v('Lưu thay đổi','Save changes','保存修改'):v('Nạp quỹ','Add funds','确认充值');
  modal(heading,`<form id="fundEntry" data-fixed>
   <div class="jSync" role="status"></div>
   <label for="fundValue">${opening?v('Tiền đầu quỹ','Opening balance','期初金额'):v('Số tiền nạp','Amount','金额')} · CNY</label>
   <div class="potInput"><span>¥</span><input type="text" required id="fundValue" inputmode="decimal" maxlength="18" autocomplete="off" placeholder="0" value="${initial===undefined?'':initial/100}"></div>
   ${opening?`<p>${v('Thay số tiền ban đầu, giữ nguyên mọi lần nạp và chi.','Keeps all deposits and expenses.','保留所有充值和支出。')}</p>`:
    `<label for="fundDate">${v('Ngày nạp','Deposit date','充值日期')}</label><input type="date" class="field" id="fundDate" required value="${esc(old?.date||tripDateNow())}">
     <label for="fundMemo">${v('Ghi chú (tuỳ chọn)','Note (optional)','备注（选填）')}</label><input type="text" id="fundMemo" class="field" maxlength="160" value="${esc(old?.note||'')}">`}
   <div class="potProjection"><span>${v('Số dư sau khi lưu','Balance after saving','保存后余额')}</span><output id="fundPreview" for="fundValue" aria-live="polite"></output></div>
   <div class="error" role="alert" id="depositError"></div>
   <div class="formbar">${old?`<button type="button" id="removeDeposit" class="btn danger delete">${v('Xóa','Delete','删除')}</button>`:''}
    <button type="button" class="btn" data-act="close">${v('Hủy','Cancel','取消')}</button><button type="submit" class="btn primary">${action}</button></div>
  </form>`);
  Journey.status();
  const form=$('fundEntry'),input=$('fundValue'),error=$('depositError'),output=$('fundPreview');
  function recalc(){
   const fen=parseFen(input.value);
   const left=balance().left-(initial||0)+(fen||0);
   output.textContent=fen===null?'—':display(left);
   output.classList.toggle('inRed',left<0);
   error.textContent='';
   return fen;
  }
  function commit(){
   save();closeModal(true);refresh();
   toast(v('Số dư quỹ','Fund balance','公款余额')+' '+display(balance().left));
  }
  input.oninput=recalc;
  form.onsubmit=e=>{
   e.preventDefault();if(!form.isConnected)return;
   const fen=recalc();
   if(fen===null||(!opening&&fen===0)){
    error.textContent=opening?v('Nhập số tiền từ 0, tối đa hai chữ số thập phân.','Enter zero or more, up to two decimals.','请输入非负金额，最多两位小数。'):v('Nhập số tiền lớn hơn 0, tối đa hai chữ số thập phân.','Enter a positive amount, up to two decimals.','请输入正金额，最多两位小数。');
    input.focus();return;
   }
   if(opening)state.openingFen=fen;
   else{
    const date=$('fundDate').value,note=$('fundMemo').value.trim();
    if(!validISO16(date)){error.textContent=v('Kiểm tra ngày nạp.','Check the date.','请检查日期。');return}
    if(!old&&state.deposits.some(r=>r.date===date&&r.fen===fen&&r.note===note)&&!confirm(v('Đã có lần nạp cùng ngày, số tiền và ghi chú. Vẫn nạp thêm?','An identical deposit exists. Add it again?','同日已有相同记录。继续充值？')))return;
    const record={id:old?.id||uid(),fen,date,note};
    if(old)state.deposits=state.deposits.map(r=>r.id===id?record:r);
    else state.deposits.push(record);
   }
   commit();
  };
  if(old)$('removeDeposit').onclick=()=>{
   if(!confirm(v('Xóa khoản nạp ','Delete deposit ','删除充值 ')+display(old.fen)+'?'))return;
   state.deposits=state.deposits.filter(r=>r.id!==id);commit();
  };
  recalc();input.focus({preventScroll:true});input.select();
 }
 function summary(){
  const v=say12,{opening,added,spent,left}=balance(),all=totalCents(),split=all-spent;
  const count=state.expenses.length;
  const action=(attr,caption,fen,glyph)=>`<button type="button" ${attr}><span>${caption} ${icon(glyph)}</span><b>${display(fen)}</b></button>`;
  $('walletTotal').innerHTML=`<div class="potHeader" data-fixed>
   <div class="potLine"><div><span>${icon('wallet')}${v('Quỹ chung còn lại','Shared fund balance','公款余额')}</span>
   <strong id="fundBalance" class="${left<0?'inRed':''}">${display(left)}</strong>
   <small>${left<0?v('Quỹ đang âm · ','Overdrawn · ','余额不足 · '):''}≈ ${number(left/100*state.rate)} ₫</small></div>
   <button id="fundAdd" type="button">${icon('plus')}${v('Nạp quỹ','Add funds','充值')}</button></div>
   <div class="potStats">
    ${action('id="fundOpening"',v('Đầu quỹ','Opening','期初'),opening,'edit')}
    ${action('id="fundHistory"',v('Đã nạp','Deposits','已充值'),added,'chev')}
    ${action('data-ledger="fund"',v('Chi từ quỹ','Fund spent','已支出'),spent,'chev')}
   </div></div>
   <div class="potExpenses" data-fixed>
    ${action('data-ledger="all"',v('Tổng chi','All expenses','总开销')+' · '+count+v(' khoản',count===1?' item':' items',' 笔'),all,'chev')}
    ${action('data-ledger="split"',v('Chia riêng','Split only','单独分摊'),split,'chev')}
   </div>
   <div class="tripTools16 walletTools16"><button type="button" data-act="settings" id="group16" data-fixed>${icon('edit')}${v('Nhóm · '+state.people.length+' người','Group · '+state.people.length,'同行 · '+state.people.length+'人')}</button>
   <small data-fixed>${v('Tỷ giá','Rate','汇率')} · 1 ¥ ≈ ${number(state.rate)} ₫</small></div>`;
  $('fundOpening').onclick=()=>editFunds(true);
  $('fundAdd').onclick=()=>editFunds();
  $('fundHistory').onclick=depositHistory;
  $('walletTotal').querySelectorAll('[data-ledger]').forEach(b=>b.onclick=()=>{
   $('expenseSearch').value='';$('expenseDayFilter').value='';
   filter=b.dataset.ledger;renderExpenses();
   $('fundLedger').scrollIntoView({block:'start',behavior:motionOK()?'smooth':'instant'});
  });
 }

 let filter='all';
 function book(){
  const v=say12,query=$('expenseSearch').value.toLowerCase().trim(),date=$('expenseDayFilter').value;
  const rows=state.expenses.filter(e=>(!date||date===e.date)
   &&(filter==='all'||isFund(e)===(filter==='fund'))
   &&(!query||[e.title,C[e.kind],...(dict12[C[e.kind]]||[]),e.note,title(e),isFund(e)?'':personName(e.paidBy)].join(' ').toLowerCase().includes(query)))
   .sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
  $('fundFilter').innerHTML=['all','fund','split'].map((value,i)=>`<button type="button" data-f-type="${value}" aria-pressed="${filter===value}">${[v('Tất cả','All','全部'),v('Quỹ chung','Shared fund','公款'),v('Chia tiền','Split','分摊')][i]}</button>`).join('');
  $('fundFilter').onclick=e=>{
   const b=e.target.closest('[data-f-type]');if(!b)return;
   filter=b.dataset.fType;book();$('fundFilter').querySelector('[aria-pressed=true]').focus({preventScroll:true});
  };
  const total=rows.reduce((s,e)=>s+expenseCents(e),0);
  const headline=`<div class="totalRow" data-fixed><span>${rows.length}${v(' khoản',rows.length===1?' expense':' expenses',' 笔')}</span><b>${money(total/100)}</b></div>`;
  const items=rows.map(e=>`<button class="fundRow" data-expense-id="${esc(e.id)}" type="button" data-fixed>
    <span class="fundIcon">${icon(e.kind==='other'?'wallet':e.kind)}</span>
    <span class="fundLabel"><b>${esc(e.title)}</b><small>${esc(dayLabel(e.date))} · <em class="${isFund(e)?'isFund':''}">${title(e)}</em>${isFund(e)?'':' · '+esc(personName(e.paidBy))+v(' trả',' paid','付款')}</small>${e.note?`<small class="fundNote">${esc(e.note)}</small>`:''}</span>
    <span class="fundAmount">${money(expenseCents(e)/100)}${e.currency==='VND'?`<small>${number(e.amount)} ₫</small>`:''}</span>${icon('chev')}
  </button>`).join('');
  $('expenseList').innerHTML=items?headline+items:`<div class="empty" data-fixed>${state.expenses.length?v('Không có khoản chi khớp bộ lọc.','No matching expenses.','没有符合条件的支出。'):v('Ghi khoản đầu tiên bằng Quỹ chung hoặc Chia tiền.','Record a shared fund or split expense.','请添加公款或分摊支出。')}</div>`;
 }
 function init(){
  const ledger=$('fundLedger'),split=$('fundDetails');
  const grid=document.createElement('div'),left=document.createElement('div'),right=document.createElement('div');
  grid.className='fundGrid';left.className='fundMain';right.className='fundAside';
  $('walletHotel').before(grid);
  grid.append(left,right);
  left.append(split,ledger);
  right.append($('walletHotel'),document.querySelector('#view-wallet .dashboard-grid'),document.querySelector('#view-wallet .lower-grid'));
 }
 return {fields,bind,isFund,allocation,summary,book,init,fundData,balance,preview};

})();

const TripView=(()=>{
 const v=(...labels)=>say12(...labels);
 const folded=new Set();
 let table=false;
 function boot(){
  table=read9('wholeTrip')==='1';
  const filter=document.querySelector('.weekItinerary .iFilter');
  filter.insertAdjacentHTML('afterbegin','<div id="tripLayout" role="group"><button type="button" data-layout="day"></button><button type="button" data-layout="table"></button></div>');
  $('tripLayout').onclick=e=>{
   const b=e.target.closest('[data-layout]');if(!b)return;
   table=b.dataset.layout==='table';
   remember9('wholeTrip',table?'1':'0');
   renderDays10(phaseNow()==='after',tripDateNow());
  };
  const toggle=e=>{
   const btn=e.target.closest('button[data-fold-period]');
   if(!btn)return;
   const key=btn.dataset.foldPeriod;
   if(folded.has(key))folded.delete(key);else folded.add(key);
   setOpen(btn);
  };
  $('days9').addEventListener('click',toggle);
  $('agendaSchedule').addEventListener('click',toggle);
 }
 function setOpen(b){
  const hidden=folded.has(b.dataset.foldPeriod);
  b.setAttribute('aria-expanded',String(!hidden));
  $(b.getAttribute('aria-controls')).hidden=hidden;
 }
 function period(title,body,key,id,n){
  const b=document.createElement('button');
  b.type='button';
  b.className='periodToggle';
  b.dataset.foldPeriod=key;
  b.innerHTML=`<span>${title.innerHTML}</span><small>${n}</small>${icon('chev')}`;
  title.replaceChildren(b);
  body.id=id;
  b.setAttribute('aria-controls',id);
  setOpen(b);
 }
 function agenda(){
  const list=$('agendaSchedule').querySelector('.agenda-list');
  if(!list)return;
  list.querySelectorAll('.iPeriod').forEach((title,i)=>{
   const wrap=document.createElement('section'),body=document.createElement('div');
   wrap.className='daySession '+title.classList[1];
   title.before(wrap);
   let row=title.nextElementSibling;
   while(row?.matches('.iRow')){
    const next=row.nextElementSibling;
    body.append(row);row=next;
   }
   wrap.append(title,body);
   period(title,body,'plan-'+activeDate+wrap.className,'session-'+i,body.childElementCount);
  });
 }
 function overview(){
  if(!$('tripLayout'))return;
  const text=[v('Theo ngày','By day','单日'),DAYS.length+v(' ngày',' days',' 天')];
  const rail=$('days9').querySelector('.msPicker');
  $('tripLayout').setAttribute('aria-label',v('Kiểu lịch','Schedule view','行程视图'));
  Array.from($('tripLayout').children).forEach((b,i)=>{
   b.textContent=text[i];b.setAttribute('aria-pressed',String(table===!!i));
  });
  if(!rail)return;
  const date=rail.querySelector('[aria-pressed=true]').dataset.mobileDay;
  if(!validDate(activeDate))activeDate=date;
  rail.closest('#days9').querySelectorAll('.stopTime').forEach(t=>{
   if(t.lastChild?.nodeType===3&&t.lastChild.textContent==='⁺¹'){
    t.lastElementChild.append(t.lastChild);
   }
  });
  const cover=$('days9').querySelector('.msCover');
  cover.querySelector('.dayHint').innerHTML=esc(activeChapter17(date)?.[lang12]||v('Chi tiết ngày','Day details','当天详情'))+icon('chev');
  if(!$('days9').querySelector('.msStop')){
   cover.classList.add('openDay');
   cover.querySelector('.dayHint').innerHTML=esc(v('Mở lịch ngày ','Plan for ','打开日程 ')+dayLabel(date))+icon('chev');
  }
  $('days9').querySelectorAll('section.msPeriod').forEach((block,i)=>{
   const header=block.querySelector('.periodLabel'),items=block.querySelector('ul');
   const count=block.querySelectorAll('.msStop').length;
   if(!count&&!block.querySelector('.mealHint')){block.hidden=true;return}
   if(!items||header.querySelector('button'))return;
   period(header,items,'overview-'+date+i,'overview-period-'+i,count);
  });
 }
 function dayTile(day,photo){
  const weekday=new Date(dateValue16(day.date)).getUTCDay();
  const dow=v(day.short,['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][weekday],['周日','周一','周二','周三','周四','周五','周六'][weekday]);
  const image=desktopSchedule.matches?schedulePhoto(photo):'';
  return `${image}<span><small>${esc(dow)}</small><time datetime="${day.date}">${esc(day.label)}</time></span>`;
 }
 return {boot,overview,agenda,dayTile,week:()=>desktopSchedule.matches&&table};

})();
