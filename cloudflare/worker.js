const origin = 'https://tiennn3.github.io';
export default {
  async fetch(request, env) {
    const headers = {
      'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods':'GET, HEAD, PUT, OPTIONS',
      'Access-Control-Allow-Headers':'Authorization, Content-Type, If-Match',
      'Access-Control-Expose-Headers':'X-Revision', 'Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff'
    };
    const respond = (status, body = null, extra = {}) => new Response(body, {status, headers:{...headers,...extra}});
    if (request.method === 'OPTIONS') return respond(204);
    if (!env.TRIP_KEY || request.headers.get('Authorization') !== 'Bearer ' + env.TRIP_KEY) return respond(401);
    const path = new URL(request.url).pathname;
    if (path === '/trip') {
      if (request.method === 'GET') {
        const row = await env.DB.prepare('SELECT rev, body FROM trip WHERE id=1').first();
        return respond(row.body ? 200 : 204, row.body, {'X-Revision':String(row.rev),'Content-Type':'application/json'});
      }
      if (request.method === 'PUT') {
        const rev = request.headers.get('If-Match');
        if (!rev || !/^\d{1,12}$/.test(rev)) return respond(428);
        const body = await request.text();
        if (new TextEncoder().encode(body).length > 1800000) return respond(413);
        let data;
        try { data=JSON.parse(body); } catch {return respond(400);}
        if (data?.schema !== 7 || !Array.isArray(data.people) || !Array.isArray(data.activities) || !Array.isArray(data.expenses)) return respond(400);
        const changed = await env.DB.prepare('UPDATE trip SET rev=rev+1,body=? WHERE id=1 AND rev=?').bind(body,Number(rev)).run();
        return changed.meta.changes ? respond(204,null,{'X-Revision':String(Number(rev)+1)}) : respond(409);
      }
    }
    const photo = /^\/photos\/(pic_[a-z0-9]{6,48})$/.exec(path);
    if (photo) {
      const id = photo[1];
      if (request.method === 'HEAD') {
        const exists = await env.DB.prepare('SELECT 1 FROM photos WHERE id=?').bind(id).first();
        return respond(exists ? 200 : 404);
      }
      if (request.method === 'GET') {
        const bytes = await env.DB.prepare('SELECT jpeg FROM photos WHERE id=?').bind(id).first('jpeg');
        return bytes ? respond(200,bytes,{'Content-Type':'image/jpeg'}) : respond(404);
      }
      if (request.method === 'PUT') {
        const bytes = await request.arrayBuffer(), a = new Uint8Array(bytes);
        if (a.length > 1200000 || a.length < 3 || a[0]!==255 || a[1]!==216 || a[2]!==255) return respond(400);
        await env.DB.prepare('INSERT OR IGNORE INTO photos(id,jpeg) VALUES (?,?)').bind(id,bytes).run();
        return respond(204);
      }
    }
    return respond(404);
  }
};
