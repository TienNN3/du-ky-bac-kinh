(() => {
  'use strict';
  const api = 'https://du-ky-bac-kinh-sync.fan-made.workers.dev';
  const slot = 'du-ky-bac-kinh.cloud.v1';
  const fragment = new URLSearchParams(location.hash.slice(1)).get('trip');
  window.addEventListener('hashchange', () => {
    if (/^#trip=[A-Za-z0-9_-]{43}$/.test(location.hash)) location.reload();
  });
  let token, base;
  try {
    if (fragment && /^[A-Za-z0-9_-]{43}$/.test(fragment)) {
      if (localStorage.getItem(slot) !== fragment) localStorage.removeItem(slot + '.base');
      localStorage.setItem(slot, fragment);
      history.replaceState(null, '', location.pathname + location.search);
    }
    token = localStorage.getItem(slot);
    base = JSON.parse(localStorage.getItem(slot + '.base') || 'null');
  } catch { return; }
  if (!token) return;

  const knownPhotos = new Set();
  let busy = false, timer, conflict = false, observed = 0, pending = false;
  let status = 'Đang kết nối Cloudflare…';
  function show(message) {
    status = message;
    for (const id of ['cloudFoot','cloudMessage']) if ($(id)) $(id).textContent = message;
    if ($('cloudChoices')) $('cloudChoices').hidden = !conflict;
  }
  function checkpoint(rev, stamp) {
    base = {rev,stamp};
    localStorage.setItem(slot + '.base', JSON.stringify(base));
  }
  function request(path, options = {}) {
    return fetch(api + path, {...options, cache:'no-store', headers:{
      Authorization:'Bearer ' + token, ...options.headers
    },signal:AbortSignal.timeout(45000)});
  }
  function requireSuccess(response) {
    if (!response.ok) throw Error('HTTP ' + response.status);
  }
  async function uploadPhotos(snapshot) {
    for (const id of allPhotosFrom(snapshot)) {
      if (knownPhotos.has(id)) continue;
      const exists = await request('/photos/' + id, {method:'HEAD'});
      if (exists.status === 404) {
        const data = await readPhoto(id);
        if (!data) throw Error('Thiếu ảnh trên máy');
        const bytes = await (await fetch(data)).blob();
        requireSuccess(await request('/photos/' + id, {method:'PUT',body:bytes}));
      } else requireSuccess(exists);
      knownPhotos.add(id);
    }
  }
  async function downloadPhotos(snapshot) {
    for (const id of allPhotosFrom(snapshot)) {
      if (!await readPhoto(id)) {
        const res = await request('/photos/' + id);
        requireSuccess(res);
        const blob = await res.blob();
        const data = await new Promise((resolve,reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(blob);
        });
        if (!await cachePhoto(id,data)) throw Error('Thiết bị không đủ bộ nhớ cho ảnh');
      }
      knownPhotos.add(id);
    }
  }
  function diverged(rev) {
    observed = rev;
    conflict = true;
    show('Máy và Cloudflare có hai bản khác nhau. Mở Sao lưu để chọn bản muốn giữ.');
  }
  function schedule(delay) {
    clearTimeout(timer);
    timer = setTimeout(() => sync(), delay);
  }
  async function sync(choice, fromPanel = false) {
    if (busy) { pending = true; return; }
    if (conflict && !choice) return;
    busy = true;
    pending = false;
    const stamp = state.lastSaved;
    try {
      const remote = await request('/trip');
      requireSuccess(remote);
      const rev = Number(remote.headers.get('X-Revision'));
      const localChanged = base ? stamp !== base.stamp : Boolean(stamp);
      const remoteChanged = rev !== (base?.rev || 0);
      if (choice && rev !== observed) return diverged(rev);
      if (!choice && remoteChanged && localChanged) return diverged(rev);
      if (choice === 'remote' || (!choice && remoteChanged)) {
        // Wait for active forms and typing before replacing the visible trip.
        if (!choice && !fromPanel && ($('modal').classList.contains('open') || document.activeElement?.matches('input,textarea,select'))) return;
        const next = converted(await remote.text());
        await downloadPhotos(next);
        if (stamp !== state.lastSaved || albumLoading || dirty) return diverged(rev);
        if (!choice && !fromPanel && ($('modal').classList.contains('open') || document.activeElement?.matches('input,textarea,select'))) return;
        // A separately linked wallet owns its records, even during a trip refresh.
        window.walletSync?.protect(next);
        const serialized = JSON.stringify(next);
        localStorage.setItem(KEY,serialized);
        state = next; lastCommitted = serialized; undoSnapshot = null;
        checkpoint(rev,next.lastSaved);
        if (choice || fromPanel) closeModal(true);
        syncTrip16(); refresh(); updateSaved();
      } else if (choice === 'local' || localChanged) {
        const snapshot = JSON.parse(JSON.stringify(state));
        await uploadPhotos(snapshot);
        const res = await request('/trip', {method:'PUT',body:JSON.stringify(snapshot),
          headers:{'Content-Type':'application/json','If-Match':String(rev)}});
        if (res.status === 409) { pending = true; conflict = false; return; }
        requireSuccess(res);
        checkpoint(Number(res.headers.get('X-Revision')),snapshot.lastSaved);
        if (snapshot.lastSaved !== state.lastSaved) pending = true;
      } else if (!base) checkpoint(rev,stamp);
      conflict = false;
      show(pending?'Đang chờ lưu lên Cloudflare…':base?.rev ? 'Đã đồng bộ lúc '+new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}) : 'Đã kết nối Cloudflare · Sẵn sàng lưu');
    } catch (error) {
      show('Chưa đồng bộ Cloudflare · ' + (error.message === 'HTTP 401' ? 'Kiểm tra lại link đồng bộ.' : 'Mở Sao lưu để thử lại.'));
    } finally {
      busy = false;
      if (pending && !conflict) schedule(400);
    }
  }
  function panel() {
    const box = document.createElement('section');
    box.innerHTML = '<p id="cloudMessage" role="status"></p><div class="actions9"><button class="sub9" id="cloudRetry">Đồng bộ ngay</button><button class="sub9" id="cloudLink">Chép link đồng bộ</button></div><div id="cloudChoices"><p>Hai bản đều được giữ cho tới khi bạn chọn. Bạn có thể xuất JSON trước khi thay.</p><button class="sub9" id="useCloud">Dùng bản Cloudflare</button> <button class="sub9" id="useLocal">Dùng bản trên máy</button></div>';
    $('dialogBody').prepend(box);
    show(status);
    $('cloudRetry').onclick = () => sync(undefined,true);
    $('cloudLink').onclick = async () => {
      const link = location.origin + location.pathname + '#trip=' + token;
      try {await navigator.clipboard.writeText(link); toast('Đã chép link đồng bộ. Ai có link này có thể sửa chuyến đi.');}
      catch {prompt('Chép link đồng bộ riêng của bạn',link);}
    };
    $('useCloud').onclick = () => {if(confirm('Thay dữ liệu trên máy bằng bản Cloudflare?')) sync('remote');};
    $('useLocal').onclick = () => {if(confirm('Thay dữ liệu Cloudflare bằng bản trên máy này?')) sync('local');};
  }
  window.tripCloud = {panel, changed() {
    if (!conflict) { show('Đang chờ lưu lên Cloudflare…'); schedule(650); }
  }};
  window.addEventListener('online', () => schedule(100));
  document.addEventListener('visibilitychange', () => {if (!document.hidden) schedule(100);});
  setInterval(() => {if (!document.hidden && !busy) sync();}, 30000);
  show(status);
  sync();
})();
