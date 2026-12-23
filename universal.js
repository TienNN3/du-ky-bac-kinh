'use strict';

{
  const images = {
    "hogwarts": {
      "file": "./assets/ubr-hogwarts.webp",
      "artist": "SSYoung",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:The_Nighttime_Magic_at_the_Hogwarts_Castle,_Universal_Beijing_Resort,_Oct_2021.jpg",
      "alt": "Lâu đài Hogwarts lên đèn trong một buổi diễn trước đây"
    },
    "harry": {
      "file": "./assets/ubr-harry.webp",
      "artist": "Liuxingy",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:%E8%BF%91%E6%9C%9B%E5%8C%97%E4%BA%AC%E7%8E%AF%E7%90%83%E5%BD%B1%E5%9F%8E%E9%9C%8D%E6%A0%BC%E6%B2%83%E8%8C%A8%E5%9F%8E%E5%A0%A1_01.jpg",
      "alt": "Lâu đài Hogwarts nhìn từ khu Hogsmeade"
    },
    "jurassic": {
      "file": "./assets/ubr-jurassic.webp",
      "artist": "Liuxingy",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:%E5%8C%97%E4%BA%AC%E7%8E%AF%E7%90%83%E5%BD%B1%E5%9F%8E%E4%BE%8F%E7%BD%97%E7%BA%AA%E4%B8%96%E7%95%8C%E5%85%A5%E5%8F%A3.jpg",
      "alt": "Cổng đá dẫn vào Jurassic World Isla Nublar"
    },
    "transformers": {
      "file": "./assets/ubr-transformers.webp",
      "artist": "Liuxingy",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:%E5%8C%97%E4%BA%AC%E7%8E%AF%E7%90%83%E5%BD%B1%E5%9F%8E%E5%8F%98%E5%BD%A2%E9%87%91%E5%88%9A%E5%9F%BA%E5%9C%B0_01.jpg",
      "alt": "Lối vào khu Transformers Metrobase"
    },
    "panda": {
      "file": "./assets/ubr-panda.webp",
      "artist": "Liuxingy",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:%E5%8C%97%E4%BA%AC%E7%8E%AF%E7%90%83%E5%BD%B1%E5%9F%8E%E5%8A%9F%E5%A4%AB%E7%86%8A%E7%8C%AB%E7%9B%96%E4%B8%96%E4%B9%8B%E5%9C%B0%E5%86%85_02.jpg",
      "alt": "Đèn lồng trong khu Kung Fu Panda Land of Awesomeness"
    },
    "minion": {
      "file": "./assets/ubr-minion.webp",
      "artist": "Jeremy Thompson",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Super_Swirly,_Universal_Studios_Beijing_(53685237587).jpg",
      "alt": "Lối vào Super Swirly ở Minion Land"
    },
    "citywalk": {
      "file": "./assets/ubr-citywalk.webp",
      "artist": "N509FZ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Overview_of_Universal_CityWalk_Beijing_(20210907124718).jpg",
      "alt": "Quảng trường và lối đi bộ tại Universal CityWalk Bắc Kinh"
    },
    "pizza": {
      "file": "./assets/ubr-pizza.webp",
      "artist": "N509FZ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:CityWalk_Red_Oven_Pizza_Bakery_at_Universal_CityWalk_Beijing_(20210907111527).jpg",
      "alt": "Mặt tiền CityWalk Red Oven Pizza Bakery"
    }
  };

  const stops = [
    {
      id: 'citywalk', label: 'CityWalk', title: 'CityWalk & cổng vào', image: 'citywalk',
      x: 13, y: 67, time: '08:00–08:15', stage: 'Trước giờ mở', tag: 'An ninh',
      details: 'Đi DiDi từ khách sạn khoảng 06:45. Từ điểm trả xe, đi bộ đến an ninh CityWalk, chuẩn bị hộ chiếu và mở app xem hàng chờ, suất diễn.',
      next: 'Qua cổng, xem hàng Jurassic World Adventure trước khi dùng Express.'
    },
    {
      id: 'jurassic', label: 'Jurassic', title: 'Jurassic World Isla Nublar', image: 'jurassic',
      x: 13, y: 39, time: '09:00–10:15', stage: 'Sáng', tag: 'Ưu tiên',
      details: 'Vào Jurassic World Adventure trước. Đi hàng thường nếu app báo chờ khoảng 30 phút trở xuống. Chỉ thêm Jurassic Flyers nếu hàng ngắn.',
      next: 'Qua khu Transformers để chơi Battle for the AllSpark.'
    },
    {
      id: 'transformers', label: 'Transformers', title: 'Transformers Metrobase', image: 'transformers',
      x: 32, y: 17, time: '10:15–11:35', stage: 'Sáng', tag: 'Ưu tiên',
      details: 'Dùng lượt Express đã chọn cho Battle for the AllSpark. Nếu còn giờ, xem Decepticoaster có mở và hợp với hai bạn không.',
      next: 'Sang Kung Fu Panda ăn trưa sớm cho đỡ mất thời gian xếp hàng.'
    },
    {
      id: 'panda', label: 'Kung Fu Panda', title: 'Kung Fu Panda Land of Awesomeness', image: 'panda',
      x: 60, y: 17, time: '11:40–13:00', stage: 'Trưa', tag: 'Ăn trưa',
      details: 'Ăn mì hoặc cơm ở Mr. Ping’s Noodle House trong khu có mái che. Thêm Journey of the Dragon Warrior nếu hàng chờ vừa phải.',
      next: 'Xem app có suất WaterWorld phù hợp. Nếu không, qua thẳng khu Harry Potter.'
    },
    {
      id: 'waterworld', label: 'WaterWorld', title: 'WaterWorld', optional: true,
      x: 85, y: 33, time: 'Khoảng 13:00', stage: 'Đầu chiều', tag: 'Nếu hợp suất',
      details: 'Show hành động ngoài trời. Chỉ ghé nếu app có suất phù hợp và vẫn còn đủ thời gian cho Forbidden Journey. Trời lạnh, chọn ghế khô theo biển chỉ dẫn tại chỗ.',
      next: 'Sang Hogsmeade sau show.'
    },
    {
      id: 'harry', label: 'Harry Potter', title: 'Harry Potter & Hogsmeade', image: 'harry',
      x: 85, y: 61, time: '14:00–16:15', stage: 'Chiều', tag: 'Ưu tiên',
      details: 'Dùng Express cho Forbidden Journey nếu đã chọn, rồi chụp Hogwarts và đi dạo Hogsmeade. Nghỉ ở Three Broomsticks nếu muốn uống Butterbeer hoặc ăn thêm.',
      next: 'Kiểm tra suất Hogwarts. Nếu suất đã gần, ở lại Hogsmeade và bỏ vòng Minion.'
    },
    {
      id: 'minion', label: 'Minion Land', title: 'Minion Land', image: 'minion', optional: true,
      x: 62, y: 79, time: '16:15–17:15', stage: 'Cuối chiều', tag: 'Nếu còn giờ',
      details: 'Chơi Despicable Me Minion Mayhem nếu hàng chờ hợp lý hoặc gói Express có lượt cho trò này. Chừa đủ thời gian quay về Hogwarts trước suất.',
      next: 'Quay lại Hogwarts theo giờ trong app, hoặc ra Hollywood nếu hôm đó không có show.'
    },
    {
      id: 'night', label: 'Hogwarts tối', title: 'Hogwarts lên đèn → CityWalk', image: 'hogwarts',
      x: 36, y: 79, time: 'Theo suất trong app', stage: 'Tối', tag: 'Show & ăn tối',
      details: 'Chọn suất ánh sáng Hogwarts đầu tối nếu có. Đi qua Hollywood xem cây thông và Santa’s Village nếu đang mở, rồi ăn tối ở CityWalk và đặt DiDi về.',
      next: 'Ra khu đón xe app chỉ định. Đối chiếu vị trí tài xế và biển số trước khi rời CityWalk.'
    }
  ];

  const food = [
    {
      title: 'Mr. Ping’s Noodle House', when: '11:40 · Kung Fu Panda', image: 'panda',
      details: 'Mì hoặc cơm nóng cho bữa trưa. Hợp để nghỉ trong nhà rồi đi tiếp sang WaterWorld hoặc Hogsmeade.',
      url: 'https://www.universalbeijingresort.com/en/restaurant/mr-pings-noodle-house', link: 'Xem nhà hàng'
    },
    {
      title: 'Three Broomsticks', when: 'Giữa chiều · Hogsmeade', image: 'harry',
      details: 'Dừng uống Butterbeer hoặc gọi đồ ăn kiểu Anh nếu muốn ăn muộn. Ở gần Hogwarts để tiện quay lại xem show.',
      url: 'https://www.universalbeijingresort.com/en/restaurant/three-broomstickstm', link: 'Xem nhà hàng'
    },
    {
      title: 'Red Oven hoặc Toothsome', when: 'Sau show · CityWalk', image: 'pizza',
      details: 'Chọn Red Oven cho pizza, hoặc Toothsome nếu muốn ngồi ăn lâu hơn và gọi món ngọt. Cả hai đều ở CityWalk.',
      url: 'https://www.universalbeijingresort.com/en/ubr-introduction?intro-tab=citywalk', link: 'Xem danh sách CityWalk'
    }
  ];

  const mapStage = document.querySelector('#ubr-route-map');
  const mapMarkers = document.querySelector('#ubr-map-markers');
  const inspector = document.querySelector('#ubr-map-inspector');
  const routeLines = document.querySelector('#ubr-route-lines');

  function photo(key) {
    const image = images[key];
    return `<img src="${image.file}" alt="${image.alt}" loading="lazy" decoding="async">`;
  }

  function selectStop(stop, index) {
    mapMarkers.querySelectorAll('button').forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
    });
    inspector.innerHTML = `
      ${stop.image ? photo(stop.image) : '<div class="ubr-inspector-placeholder" aria-hidden="true">WaterWorld</div>'}
      <div class="ubr-inspector-body">
        <div class="ubr-meta">Điểm ${index + 1} · ${stop.stage} · ${stop.time}</div>
        <h3>${stop.title}</h3>
        <p>${stop.details}</p>
        <p><strong>Đi tiếp</strong> · ${stop.next}</p>
        <a class="ubr-text-link" href="#ubr-stop-${stop.id}">Xem trong lịch ↓</a>
      </div>`;
  }

  mapMarkers.innerHTML = stops.map((stop, index) => `
    <button class="ubr-map-marker${stop.optional ? ' ubr-is-optional' : ''}" type="button"
            style="left:${stop.x}%;top:${stop.y}%"
            aria-label="Điểm ${index + 1}, ${stop.title}" aria-pressed="false">
      <span aria-hidden="true">${index + 1}</span><b>${stop.label}</b>
    </button>`).join('');

  mapMarkers.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => selectStop(stops[index], index));
  });

  function drawRoute() {
    const { width, height } = mapStage.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    routeLines.width = Math.round(width * ratio);
    routeLines.height = Math.round(height * ratio);
    const context = routeLines.getContext('2d');
    if (!context) return;

    context.scale(ratio, ratio);
    context.strokeStyle = '#478b78';
    context.lineWidth = 2.5;
    context.lineCap = 'round';
    stops.slice(1).forEach((stop, index) => {
      const previous = stops[index];
      const fromX = width * previous.x / 100;
      const fromY = height * previous.y / 100;
      const toX = width * stop.x / 100;
      const toY = height * stop.y / 100;
      context.setLineDash(previous.optional || stop.optional ? [5, 5] : []);
      context.beginPath();
      context.moveTo(fromX, fromY);
      context.lineTo(toX, toY);
      context.stroke();

      const angle = Math.atan2(toY - fromY, toX - fromX);
      const middleX = (fromX + toX) / 2;
      const middleY = (fromY + toY) / 2;
      context.save();
      context.translate(middleX, middleY);
      context.rotate(angle);
      context.setLineDash([]);
      context.beginPath();
      context.moveTo(-4, -4);
      context.lineTo(2, 0);
      context.lineTo(-4, 4);
      context.stroke();
      context.restore();
    });
  }

  selectStop(stops[1], 1);
  drawRoute();
  new ResizeObserver(drawRoute).observe(mapStage);

  document.querySelector('#ubr-timeline').innerHTML = stops.map((stop, index) => `
    <article id="ubr-stop-${stop.id}" class="ubr-timeline-item">
      ${stop.image ? photo(stop.image) : '<div class="ubr-timeline-placeholder" aria-hidden="true">Show<br>ngoài trời</div>'}
      <div>
        <div class="ubr-meta"><span>${index + 1} · ${stop.time}</span><b class="ubr-tag">${stop.tag}</b></div>
        <h3>${stop.title}</h3>
        <p>${stop.details}</p>
      </div>
    </article>`).join('');

  document.querySelector('#ubr-food-grid').innerHTML = food.map(place => `
    <article class="ubr-food-card">
      ${photo(place.image)}
      <div><div class="ubr-meta">${place.when}</div><h3>${place.title}</h3>
      <p>${place.details}</p>
      <a class="ubr-text-link" href="${place.url}" target="_blank" rel="noopener noreferrer">${place.link} ↗</a></div>
    </article>`).join('');

  document.querySelector('#ubr-image-credits').innerHTML = Object.values(images).map(image => `
    <div><a href="${image.source}" target="_blank" rel="noopener noreferrer">${image.alt}</a> · ${image.artist} ·
      <a href="${image.licenseUrl}" target="_blank" rel="noopener noreferrer">${image.license}</a> · WebP, đổi kích thước</div>`).join('');

  const base = document.querySelector('#ubr-price-base');
  const pack = document.querySelector('#ubr-price-pack');
  const total = document.querySelector('#ubr-price-total');
  const format = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });
  function updateTotal() {
    const price = base.valueAsNumber;
    const combo = pack.valueAsNumber;
    const amounts = [];
    if (price >= 0) amounts.push(`Hai vé thường ¥${format.format(2 * price)}`);
    if (combo >= 0) amounts.push(`Hai combo ¥${format.format(2 * combo)}`);
    if (price >= 0 && combo >= price) amounts.push(`Thêm ¥${format.format(2 * (combo - price))} cho Express`);
    total.textContent = amounts.join(' · ');
  }
  base.addEventListener('input', updateTotal);
  pack.addEventListener('input', updateTotal);
  updateTotal();

  // The itinerary anchors are rendered by this module, after the app opens the deep-linked tab.
  const sectionId = location.hash.slice(1);
  if (sectionId.startsWith('ubr-') && document.querySelector('#view-universal.active')) {
    document.getElementById(sectionId)?.scrollIntoView();
  }
}
