'use strict';

{
  const restaurants = [...beijingFoodData.restaurants, ...mealStops];
  const newIds = new Set(mealStops.map(row => row.id));
  const routes = {
    ...mealAreas,
    qianmen: 'Thiên Đàn · Tiền Môn',
    palace: 'Cố Cung · Vương Phủ Tỉnh',
    houhai: 'Phủ Hòa Thân · Hậu Hải',
    lama: 'Ung Hòa Cung · Đông Tứ',
    universal: 'Universal · CityWalk',
    niujie: 'Ngưu Nhai',
    baita: 'Bạch Tháp Tự · Tây Tứ',
    chaoyang: 'Quận Triều Dương'
  };
  const districts = {
    Dongcheng: 'Đông Thành', Xicheng: 'Tây Thành', Chaoyang: 'Triều Dương',
    Haidian: 'Hải Điến', Fengtai: 'Phong Đài', Tongzhou: 'Thông Châu', Shunyi: 'Thuận Nghĩa'
  };
  const sourceLabels = {
    'guide.michelin.com': 'Michelin Guide',
    'english.beijing.gov.cn': 'Cẩm nang Bắc Kinh',
    'www.universalbeijingresort.com': 'Universal Beijing Resort'
  };
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
  const collator = new Intl.Collator('vi');
  const pageSize = 18;
  const grid = document.getElementById('foodGrid');
  const results = document.getElementById('foodResults');
  const more = document.getElementById('foodMore');
  const reset = document.getElementById('foodReset');
  const onlyPhotos = document.getElementById('foodOnlyPhotos');
  const onlyNew = document.getElementById('foodNew');
  const breakfast = document.getElementById('foodBreakfast');
  breakfast.checked = new URLSearchParams(location.search).get('breakfast') === '1';
  onlyNew.checked = new URLSearchParams(location.search).get('new') === '1';
  onlyPhotos.checked = new URLSearchParams(location.search).get('photos') === '1';
  const routePicker = document.getElementById('foodRoutes');
  const controls = {
    search: document.getElementById('foodSearch'),
    dish: document.getElementById('foodDish'),
    cuisine: document.getElementById('foodCuisine'),
    price: document.getElementById('foodPrice'),
    sort: document.getElementById('foodSort')
  };
  let route = '';
  let displayed = 0;
  let filtered = [];

  function element(type, className, content) {
    const node = document.createElement(type);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }

  function externalLink(url, label) {
    const link = element('a', '', label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  const searchable = new Map(restaurants.map(row => [
    row.id,
    normalize([row.name, row.zh, row.dish, row.group, row.cuisine, row.address, routes[row.route], districts[row.district]].join(' '))
  ]));
  for (const [select, field] of [[controls.dish, 'group'], [controls.cuisine, 'cuisine']]) {
    const options = [...new Set(restaurants.map(row => row[field]))].sort(collator.compare);
    select.append(...options.map(label => new Option(label, label)));
  }
  for (const [id, label] of [['', 'Mọi tuyến'], ...Object.entries(routes)]) {
    const button = element('button', '', label);
    button.type = 'button';
    button.dataset.route = id;
    button.setAttribute('aria-pressed', String(id === route));
    routePicker.append(button);
  }

  function restaurantCard(row, eager) {
    const article = element('article', 'food-card');
    const photo = row.photo;
    if (photo) {
      const picture = element('figure', 'food-photo');
      const img = element('img');
      const caption = element('figcaption', '', photo.alt);
      caption.append(' · ', externalLink(photo.source, photo.credit));
      img.alt = photo.alt;
      img.loading = eager ? 'eager' : 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => picture.remove(), { once: true });
      img.src = photo.file;
      picture.append(img, caption);
      article.append(picture);
    }
    const copy = element('div', 'food-card-copy');
    const meta = element('div', 'food-meta');
    const location = newIds.has(row.id) ? mealAreas[row.route]
      : row.route && row.route !== 'chaoyang' ? routes[row.route] : districts[row.district];
    const price = row.price ? '¥'.repeat(row.price) : 'Chưa rõ giá';
    meta.append(element('span', '', [location, newIds.has(row.id) ? row.group : row.cuisine].filter(Boolean).join(' · ')), element('span', '', price));
    const details = element('details', 'food-details');
    const place = element('p', 'food-place');
    if (row.zh) {
      const chineseName = element('span', '', row.zh);
      chineseName.lang = 'zh';
      place.append(chineseName);
    }
    place.append(document.createTextNode(row.address));
    const links = element('div', 'food-links');
    const query = row.zh || row.name + ' ' + row.address;
    const map = new URL('https://uri.amap.com/search');
    map.search = new URLSearchParams({ keyword: query, city: row.city || '北京', view: 'map', callnative: '1' });
    const sourceLabel = sourceLabels[new URL(row.source).hostname] || 'Nguồn thông tin';
    const award = row.award === 'bib' ? ' · Bib Gourmand' : row.award.includes('star') ? ' · ' + row.award.replace(/stars?/, 'sao') : '';
    links.append(externalLink(row.mapUrl || map, 'Mở AMap ↗'));
    if (row.source !== row.mapUrl) links.append(externalLink(row.source, sourceLabel + award + ' ↗'));
    if (row.video) links.append(externalLink(row.video, 'Xem đoạn Dev ăn lẩu ↗'));
    if (photo?.licenseUrl) {
      const credit = element('p', 'food-credit');
      credit.append(externalLink(photo.source, photo.credit), ' · ', externalLink(photo.licenseUrl, photo.license));
      if (photo.edited) credit.append(' · đã thu nhỏ');
      details.append(credit);
    }
    details.prepend(element('summary', '', 'Địa chỉ và nguồn'), place, links);
    if (row.visit) place.after(element('p', 'food-place', row.visit));
    copy.append(meta, element('h3', '', row.name));
    if (row.breakfast) {
      copy.insertAdjacentHTML('beforeend', walkMeal17(row, true));
      for (const ref of row.breakfast.refs) {
        links.append(externalLink(ref, new URL(ref).hostname.replace(/^www\./, '') + ' ↗'));
      }
    }
    copy.append(element('p', 'food-order', row.dish));
    if (row.gallery) {
      const gallery = externalLink(row.gallery, 'Xem ảnh món tại quán ↗');
      gallery.className = 'food-gallery-link';
      copy.append(gallery);
    }
    copy.append(details);
    article.append(copy);
    return article;
  }

  function appendPage() {
    const batch = filtered.slice(displayed, displayed + pageSize);
    grid.append(...batch.map((row, index) => restaurantCard(row, displayed === 0 && index < 3)));
    displayed += batch.length;
    const remaining = filtered.length - displayed;
    more.hidden = remaining <= 0;
    more.textContent = 'Xem thêm ' + Math.min(pageSize, remaining) + ' quán';
  }

  function update() {
    const { search, dish, cuisine, price, sort } = controls;
    const keywords = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    filtered = restaurants.filter(row =>
      (!breakfast.checked || row.breakfast) &&
      (!onlyNew.checked || newIds.has(row.id)) &&
      (!onlyPhotos.checked || row.photo) &&
      (!route || row.route === route) &&
      (!dish.value || row.group === dish.value) &&
      (!cuisine.value || row.cuisine === cuisine.value) &&
      (!price.value || row.price === Number(price.value)) &&
      keywords.every(word => searchable.get(row.id).includes(word))
    );
    if (sort.value === 'price') filtered.sort((a, b) => (a.price || 5) - (b.price || 5));
    if (sort.value === 'name') filtered.sort((a, b) => collator.compare(a.name, b.name));
    reset.hidden = !(breakfast.checked || onlyNew.checked || onlyPhotos.checked || route || dish.value || cuisine.value || price.value || keywords.length || sort.value !== 'recommended');
    results.textContent = filtered.length === restaurants.length
      ? restaurants.length + ' quán'
      : filtered.length + ' / ' + restaurants.length + ' quán';
    for (const button of routePicker.children) {
      button.setAttribute('aria-pressed', String(button.dataset.route === route));
    }
    displayed = 0;
    grid.replaceChildren();
    if (filtered.length) appendPage();
    else {
      more.hidden = true;
      grid.append(element('p', 'food-empty', 'Chưa có quán phù hợp. Thử bỏ bớt bộ lọc hoặc đổi từ khóa.'));
    }
  }

  function updateFilterUrl() {
    const url = new URL(location.href);
    if (!/^https?:$/.test(url.protocol) || url.searchParams.get('guide') !== 'food') return;
    if (onlyPhotos.checked) url.searchParams.set('photos', '1');
    else url.searchParams.delete('photos');
    if (onlyNew.checked) url.searchParams.set('new', '1');
    else url.searchParams.delete('new');
    if (breakfast.checked) url.searchParams.set('breakfast', '1');
    else url.searchParams.delete('breakfast');
    history.replaceState(history.state, '', url);
  }

  routePicker.addEventListener('click', event => {
    const button = event.target.closest('[data-route]');
    if (!button) return;
    route = button.dataset.route;
    update();
  });
  controls.search.addEventListener('input', update);
  for (const toggle of [onlyPhotos, onlyNew, breakfast]) toggle.addEventListener('change', () => {
    if (toggle === breakfast && breakfast.checked) onlyPhotos.checked = false;
    if (toggle === onlyPhotos && onlyPhotos.checked) breakfast.checked = false;
    updateFilterUrl();
    update();
  });
  for (const field of ['dish', 'cuisine', 'price', 'sort']) controls[field].addEventListener('change', update);
  reset.addEventListener('click', () => {
    route = '';
    onlyPhotos.checked = false;
    onlyNew.checked = false;
    breakfast.checked = false;
    updateFilterUrl();
    for (const [field, input] of Object.entries(controls)) input.value = field === 'sort' ? 'recommended' : '';
    update();
    controls.search.focus();
  });
  more.addEventListener('click', () => {
    const firstNew = displayed;
    appendPage();
    const heading = grid.children[firstNew].querySelector('h3');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.closest('article').scrollIntoView({ block: 'nearest' });
  });
  window.addEventListener('popstate', () => {
    if (document.body.dataset.screen !== 'food') return;
    breakfast.checked = new URLSearchParams(location.search).get('breakfast') === '1';
    onlyNew.checked = new URLSearchParams(location.search).get('new') === '1';
    onlyPhotos.checked = new URLSearchParams(location.search).get('photos') === '1';
    update();
  });
  // Build cards only when this view is first opened.
  const activation = new MutationObserver(() => {
    if (document.body.dataset.screen === 'food') {
      activation.disconnect();
      update();
    }
  });
  if (document.body.dataset.screen === 'food') update();
  else activation.observe(document.body, { attributeFilter: ['data-screen'] });
}
