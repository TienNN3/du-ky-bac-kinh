(() => {
 'use strict';

 // A wallet invite connects only this ledger. Never include a room key in a
 // query string, a backup, the page source, a service worker, or a log.
 const endpoint='https://du-ky-bac-kinh-wallet.fan-made.workers.dev/wallet';
 const site='https://tiennn3.github.io/du-ky-bac-kinh/';
 const key='duky.wallet.v1';
 const authPattern=/^[A-Za-z0-9_-]{43}$/;
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const bar=$('walletPair');
 let session={},candidate=null,requesting=false,rerun=false,timer,problem=null,decide=null,failures=0;
 let message='Chỉ trên máy này',phase='local';
 function pick(s){
  const {openingFen,deposits,expenses,people,rate}=s;
  return {openingFen,deposits,expenses,people,rate};
 }
 function normalize(raw){
  // Reuse the same currency, payer, share and deposit validation used by imports.
  const clean=sanitize({activities:[],...pick(raw)});
  if(clean.expenses.length!==raw.expenses.length||
     clean.expenses.some((r,i)=>r.split.length!==raw.expenses[i].split.length))throw Error('members');
  return JSON.parse(JSON.stringify(pick(clean)));
 }
 const pristine=normalize(defaults());
 const local=()=>normalize(state);
 const sessionReady=()=>authPattern.test(session.token||'');
 function checkpoint(token,rev,base){
  const saved={token,rev,base};
  localStorage.setItem(key,JSON.stringify(saved));
  session=saved;
 }
 function applyWallet(next){
  // Commit only wallet fields and leave the device's itinerary and media alone.
  const copy={...state,...JSON.parse(JSON.stringify(next))};
  if(!window.tripCloud)copy.lastSaved=new Date().toISOString();
  const json=JSON.stringify(copy);
  localStorage.setItem(KEY,json);
  state=copy;lastCommitted=json;undoSnapshot=null;
  syncTrip16();refresh();updateSaved();
 }
 function busyForm(){
  return dirty||albumLoading||!!document.querySelector('#modal.open form')||
    document.activeElement?.matches('input:not([type=button]),textarea,select');
 }
 function show(mode,text){
  phase=mode;message=text;
  bar.dataset.status=mode;
  $('walletConnection').textContent=text;
  $('walletManage').textContent=mode==='conflict'?'Xử lý':sessionReady()?'Chia sẻ':candidate?'Kết nối':'Kết nối 2 máy';
  if($('pairState'))$('pairState').textContent=text;
  if($('pairResolve'))$('pairResolve').hidden=!problem;
  Journey.status();
 }
 function exactTime(){
  return new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
 }
 function setTimer(ms){
  clearTimeout(timer);
  if((candidate||sessionReady())&&!problem)timer=setTimeout(run,ms);
 }
 function summaryText(row){
  if(row==null)return 'Đã xóa';
  if(Array.isArray(row))return row.map(p=>p.name).join(', ');
  if(typeof row!=='object')return String(row);
  if(row.fen!=null)return [row.date,money(row.fen/100),row.note].filter(Boolean).join(' · ');
  return [row.date,row.title,row.amount+' '+row.currency,row.payment==='fund'?'Quỹ chung':'Chia tiền',row.note].filter(Boolean).join(' · ');
 }
 function combine(before,mine,theirs,rev){
  // The last acknowledged snapshot is the common ancestor. Absence of an ID
  // means a deletion only when that ID actually existed in the ancestor.
  let clash;
  function choose(label,b,l,r,caption=summaryText){
   if(same(l,r)||same(b,r))return l;
   if(same(b,l))return r;
   if(decide&&decide.rev===rev&&decide.local===JSON.stringify(mine))return decide.side==='here'?l:r;
   if(!clash)clash={label,here:caption(l),there:caption(r),rev,local:JSON.stringify(mine),count:0};
   clash.count++;
   return l;
  }
  function records(field,label){
   const [a,l,r]=[before,mine,theirs].map(obj=>new Map(obj[field].map(v=>[v.id,v])));
   const result=[];
   for(const id of new Set([...r.keys(),...l.keys(),...a.keys()])){
    const entry=choose(label,a.get(id),l.get(id),r.get(id));
    if(entry)result.push(entry);
   }
   return result;
  }
  const merged={
   openingFen:choose('Tiền đầu quỹ',before.openingFen,mine.openingFen,theirs.openingFen,x=>money(x/100)),
   rate:choose('Tỷ giá',before.rate,mine.rate,theirs.rate),
   people:choose('Thành viên',before.people,mine.people,theirs.people),
   expenses:records('expenses','Khoản chi'),deposits:records('deposits','Khoản nạp')
  };
  if(clash){problem=clash;return null}
  return normalize(merged);
 }
 async function query(token,path,method='GET',data,rev){
  const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),15000);
  try{
   const headers={Authorization:'Bearer '+token};
   if(method==='PUT')Object.assign(headers,{'Content-Type':'application/json','If-Match':String(rev)});
   const response=await fetch(endpoint+path,{method,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',headers,
    body:data?JSON.stringify(data):undefined,signal:ctrl.signal});
   if(!response.ok)throw Error(String(response.status));
   const n=response.headers.get('X-Revision');
   if(!n||!/^\d+$/.test(n))throw Error('version');
   const wallet=response.status===200?normalize(await response.json()):null;
   return {rev:Number(n),wallet};
  }finally{clearTimeout(timeout)}
 }
 async function run(){
  clearTimeout(timer);
  if(requesting){rerun=true;return}
  const token=candidate||session.token;
  if(!token||problem)return;
  if(!navigator.onLine){show('waiting','Đang offline · Sẽ đồng bộ khi có mạng');return}
  if(!storageOK){show('error','Chưa ghi được vào bộ nhớ máy');return}
  requesting=true;rerun=false;
  let delay=4500;
  try{
   const first=token!==session.token||!session.base;
   const remote=await query(token,first?'':'?since='+session.rev);
   if(token!==(candidate||session.token))return;
   const mine=local();
   let now=mine;
   if(remote.wallet){
    const merged=combine(first?pristine:session.base,mine,remote.wallet,remote.rev);
    if(!merged){
     show('conflict','Hai máy sửa cùng một mục · Cần xem lại');
     return;
    }
    if(!same(mine,merged)){
     if(busyForm()){delay=1400;show('waiting','Đang chờ bạn nhập xong để cập nhật quỹ');return}
     applyWallet(merged);
    }
    now=merged;
    checkpoint(token,remote.rev,remote.wallet);
   }else if(remote.rev===0)checkpoint(token,0,null);
   else if(first||remote.rev!==session.rev)throw Error('version');
   const joining=!!candidate,changed=joining||!!remote.wallet||!same(session.base,now);
   candidate=null;decide=null;
   if(!same(session.base,now)){
    show('waiting','Đang lưu lên Cloudflare…');
    const sent=await query(token,'','PUT',now,remote.rev);
    if(token!==session.token)return;
    checkpoint(token,sent.rev,now);
   }
   failures=0;
   if(joining&&$('walletJoin'))closeModal(true);
   if(!same(local(),session.base)){rerun=true;show('waiting','Đang lưu thay đổi…')}
   else if(changed||phase!=='ok')show('ok','Đã đồng bộ · '+exactTime());
  }catch(err){
   if(err.message==='409'){
    show('waiting','Đang gộp thay đổi từ hai máy…');
    delay=250+Math.random()*500;
   }else{
    const issues={'401':'Link quỹ không hợp lệ. Mở lại link riêng.','413':'Quỹ quá lớn để đồng bộ. Hãy sao lưu.','422':'Kiểm tra lại giao dịch và thành viên.','members':'Thành viên không khớp với khoản chia.','version':'Chưa đọc được phiên bản quỹ.'};
    const invalid=issues[err.message];
    if(err.message==='401'&&candidate){candidate=null;try{localStorage.removeItem(key+'.invite')}catch{}}
    show('error',invalid||'Chưa đồng bộ · Sẽ tự thử lại');
    delay=invalid?60000:Math.min(45000,2000*2**Math.min(5,failures++));
   }
  }finally{
   requesting=false;
   if(!candidate&&sessionReady())try{localStorage.removeItem(key+'.invite')}catch{}
   if(rerun)setTimer(150);
   else if(!document.hidden&&navigator.onLine)setTimer(delay);
  }
 }
 function connect(value){
  if(!authPattern.test(value))return false;
  if(value!==session.token){
   if(sessionReady()&&!confirm('Chuyển sang quỹ khác và gộp các giao dịch trên máy này?'))return false;
   candidate=value;
   try{localStorage.setItem(key+'.invite',value)}catch{}
  }
  problem=decide=null;
  show('waiting','Đang kết nối Cloudflare…');
  setTimer(1);return true;
 }
 function readInvite(){
  const token=new URLSearchParams(location.hash.slice(1)).get('wallet');
  if(!token)return false;
  history.replaceState(history.state,'',location.pathname+location.search);
  if(!authPattern.test(token)){show('error','Link quỹ không hợp lệ');return false}
  connect(token);
  openView('wallet',true);
  return true;
 }
 function takeSide(side){
  if(!problem)return;
  decide={side,rev:problem.rev,local:problem.local};problem=null;
  closeModal(true);show('waiting','Đang gộp thay đổi…');setTimer(10);
 }
 function manage(){
  const info=`<p class="pairNotice" id="pairState" role="status">${esc(message)}</p>`;
  const scope='<p>Hai máy dùng chung tiền đầu quỹ, các lần nạp, khoản chi kèm ghi chú, thành viên và tỷ giá. Ảnh và nhật ký không đi theo link quỹ.</p>';
  if(problem){
   modal('Kiểm tra thay đổi',`<div class="pairSheet" data-fixed>${info}<p><b>${esc(problem.label)}</b> · ${problem.count} mục được sửa ở cả hai máy. Chọn bên ưu tiên cho các mục trùng. Các giao dịch khác vẫn được gộp.</p>
    <button class="sub9" id="useHere">Giữ sửa đổi trên máy này<small>${esc(problem.here)}</small></button>
    <button class="sub9" id="useThere">Giữ sửa đổi trên Cloudflare<small>${esc(problem.there)}</small></button>
    <button class="link9" data-act="backup">Sao lưu trước khi chọn</button></div>`);
   $('useHere').onclick=()=>takeSide('here');$('useThere').onclick=()=>takeSide('there');return;
  }
  if(!sessionReady()||candidate){
   modal('Kết nối quỹ chung',`<div class="pairSheet" data-fixed>${info}
    <p>Mở cùng link quỹ riêng trên cả hai điện thoại hoặc dán link bên dưới. Các khoản đã ghi trên mỗi máy sẽ được gộp theo mã giao dịch.</p>
    <div id="walletJoin"><label for="pairUrl">Link quỹ riêng</label><input id="pairUrl" class="field" type="password" autocomplete="off" spellcheck="false" placeholder="Dán link quỹ tại đây"><button class="solid9" id="pairSubmit">Kết nối</button></div>
    ${scope}<button id="pairResolve" class="sub9" hidden>Xem thay đổi</button></div>`);
   $('pairSubmit').onclick=()=>{
    const url=$('pairUrl').value.trim();
    $('pairUrl').blur();
    if(!url&&candidate){setTimer(10);return}
    if(!url.startsWith(site+'#wallet=')||!connect(url.slice((site+'#wallet=').length)))$('pairState').textContent='Hãy dùng đúng link quỹ riêng của chuyến đi.';
    else $('pairUrl').value='';
   };
  }else{
   modal('Ví dùng chung',`<div class="pairSheet" data-fixed>${info}
    <button class="solid9" id="copyWallet">${icon('copy')} Chép link quỹ riêng</button>
    <p>Chỉ gửi cho người đi cùng. Ai có link đều có thể xem và sửa Ví.</p>
    <button class="sub9" id="pairRetry">Đồng bộ ngay</button><button id="pairResolve" class="sub9" hidden>Xem thay đổi</button>${scope}
    <button class="link9" id="pairLeave">Ngắt đồng bộ trên máy này</button></div>`);
   $('copyWallet').onclick=async()=>{
    const url=site+'#wallet='+session.token;
    try{await navigator.clipboard.writeText(url);toast('Đã chép link quỹ riêng.')}catch{prompt('Chép link này và chỉ gửi cho người đi cùng',url)}
   };
   $('pairRetry').onclick=()=>{show('waiting','Đang đối chiếu…');setTimer(10)};
   $('pairLeave').onclick=()=>{
    if(requesting)return toast('Đang đồng bộ. Thử lại sau giây lát.');
    if(!confirm('Ngừng đồng bộ Ví trên máy này? Dữ liệu hiện tại vẫn còn trên máy và Cloudflare.'))return;
    clearTimeout(timer);session={};candidate=null;localStorage.removeItem(key);localStorage.removeItem(key+'.invite');
    closeModal(true);show('local','Chỉ trên máy này');
   };
  }
  $('pairResolve').onclick=manage;
 }
 try{
  const stored=JSON.parse(localStorage.getItem(key)||'null');
  if(stored&&authPattern.test(stored.token)&&Number.isSafeInteger(stored.rev))session={...stored,base:stored.base?normalize(stored.base):null};
  const join=localStorage.getItem(key+'.invite');if(join&&authPattern.test(join))candidate=join;
 }catch{}
 window.walletSync={
  status:()=>message,
  active:()=>!!(sessionReady()||candidate),
  protect(next){if(this.active())Object.assign(next,pick(state));return next},
  changed(){
   if(!this.active()||problem)return;
   let modified;
   try{modified=!session.base||!same(local(),session.base)}
   catch{show('error','Kiểm tra lại giao dịch và thành viên.');return}
   if(modified){
    show('waiting',navigator.onLine?'Đang lưu thay đổi…':'Đang offline · Sẽ đồng bộ khi có mạng');
    setTimer(160);
   }
  }
 };
 $('walletManage').onclick=manage;
 window.addEventListener('hashchange',readInvite);
 window.addEventListener('offline',()=>{if(window.walletSync.active()&&!problem)show('waiting','Đang offline · Sẽ đồng bộ khi có mạng')});
 const wake=()=>{if(!document.hidden)setTimer(90)};
 document.addEventListener('visibilitychange',wake);
 window.addEventListener('online',wake);window.addEventListener('pageshow',wake);window.addEventListener('focus',wake);
 if(!readInvite()){
  if(window.walletSync.active()){show('waiting','Đang kết nối Cloudflare…');setTimer(1)}
  else show('local','Chỉ trên máy này');
 }

})();
