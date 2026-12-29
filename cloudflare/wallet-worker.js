const ORIGIN='https://tiennn3.github.io';
 const headers={
   'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Methods':'GET, PUT, OPTIONS',
   'Access-Control-Allow-Headers':'Authorization, Content-Type, If-Match',
   'Access-Control-Expose-Headers':'X-Revision','Cache-Control':'no-store',
   'X-Content-Type-Options':'nosniff','Content-Type':'application/json'
 };
 const reply=(code,data=null,rev)=>new Response(data,{status:code,headers:rev===undefined?headers:{...headers,'X-Revision':String(rev)}});
 const object=o=>o&&typeof o==='object'&&!Array.isArray(o);
 const only=(obj,keys)=>object(obj)&&Object.keys(obj).every(k=>keys.includes(k));
 const text=(s,n)=>typeof s==='string'&&s.length<=n;
 const id=s=>text(s,128)&&s.length>0;
 const positive=n=>Number.isFinite(n)&&n>0;
 const date=s=>text(s,10)&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 const unique=rows=>Array.isArray(rows)&&rows.every(r=>object(r)&&id(r.id))&&new Set(rows.map(r=>r.id)).size===rows.length;
 // This room is restricted to wallet data. Trips, journals, and photos stay separate.
 function valid(w){
   if(!only(w,['people','rate','openingFen','deposits','expenses'])||!positive(w.rate)||
      !Number.isSafeInteger(w.openingFen)||w.openingFen<0||!unique(w.people)||!w.people.length||w.people.length>12||
      !w.people.every(p=>only(p,['id','name'])&&text(p.name,80))||!unique(w.deposits)||!unique(w.expenses))return false;
   const people=new Set(w.people.map(p=>p.id));
   let sum=w.openingFen;
   for(const r of w.deposits){
     if(!only(r,['date','id','fen','note'])||!date(r.date)||!Number.isSafeInteger(r.fen)||r.fen<=0||!text(r.note,160)||!Number.isSafeInteger(sum+=r.fen))return false;
   }
   for(const e of w.expenses){
     if(!only(e,['id','date','kind','title','amount','currency','rate','payment','paidBy','split','note','weights','activityId','source'])||
        !date(e.date)||!text(e.title,160)||!text(e.note,50000)||!text(e.kind,64)||!positive(e.amount)||!positive(e.rate)||
        !['CNY','VND'].includes(e.currency)||!Array.isArray(e.split)||e.activityId!=null&&!id(e.activityId)||e.source!=null&&e.source!=='palace')return false;
     if(e.payment==='fund'){
       if(e.paidBy!==null||e.split.length||e.weights!=null)return false;
     }else if(e.payment!=='split'||!people.has(e.paidBy)||!e.split.length||!e.split.every(x=>people.has(x))||
        new Set(e.split).size!==e.split.length||e.weights!=null&&(!object(e.weights)||!Object.entries(e.weights).every(([k,v])=>people.has(k)&&Number.isFinite(v)&&v>=0&&v<=100000)))return false;
   }
   return true;
 }
 async function handle(request,env){
   if(request.method==='OPTIONS')return reply(204);
   const url=new URL(request.url);
   if(url.pathname!=='/wallet')return reply(404);
   if(!['GET','PUT'].includes(request.method))return reply(405);
   const match=/^Bearer ([A-Za-z0-9_-]{43})$/.exec(request.headers.get('Authorization')||'');
   if(!match)return reply(401);
   const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(match[1]));
   const room=Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('');
   if(request.method==='GET'){
     const since=url.searchParams.get('since');
     const row=await env.DB.prepare('SELECT rev, CASE WHEN rev=? THEN NULL ELSE body END AS body FROM wallet_rooms WHERE room=?').bind(since===null?-1:Number(since),room).first();
     if(!row)return reply(401);
     return reply(row.body?200:204,row.body,row.rev);
   }
   const expected=request.headers.get('If-Match');
   if(!/^\d{1,12}$/.test(expected||''))return reply(428);
   if(Number(request.headers.get('Content-Length'))>1000000)return reply(413);
   const raw=await request.text();
   if(new TextEncoder().encode(raw).length>1000000)return reply(413);
   let wallet;
   try{wallet=JSON.parse(raw)}catch{return reply(400)}
   if(!valid(wallet))return reply(422);
   // Atomically reject stale writes. Clients then merge by transaction ID and retry.
   const updated=await env.DB.prepare('UPDATE wallet_rooms SET body=?,rev=rev+1 WHERE room=? AND rev=?').bind(JSON.stringify(wallet),room,Number(expected)).run();
   return updated.meta.changes===1?reply(204,null,Number(expected)+1):reply(409);
 }
export default {fetch:handle};
