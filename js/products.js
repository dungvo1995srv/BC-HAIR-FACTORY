/* Phần Product của trang Home - dữ liệu nằm ở js/products-data.js */
document.addEventListener('DOMContentLoaded', function () {
	var DATA = window.BC_PRODUCTS;
	var menu = document.getElementById('services');
	var typesBox = document.getElementById('content-weft'); // hàng ô loại con
	var typesRow = typesBox.querySelector('.row');
	var listBox = document.getElementById('pd-list');
	var current = null, swiper = null;

	function el(tag, cls, html) {
		var e = document.createElement(tag);
		if (cls) e.className = cls;
		if (html) e.innerHTML = html;
		return e;
	}
	function setActive(list, active) {
		list.forEach(function (c) { c.classList.toggle('active', c === active); });
	}
	function clearList() {
		if (swiper) { swiper.destroy(true, true); swiper = null; }
		listBox.innerHTML = '';
		listBox.classList.remove('active');
	}

	/* --- Nhóm chính --- */
	DATA.forEach(function (cat) {
		var col = el('div', 'col-md-6 col-lg-5th d-flex align-self-stretch',
			'<div class="media block-6 services d-block text-center service-item">' +
			'<div class="icon"><img src="images/Logo_mini_BC.png" alt="" class="icon-bc"></div>' +
			'<div class="media-body"><h3 class="heading mb-3">' + cat.name + '</h3></div></div>');
		cat.card = col.firstChild;
		cat.card.addEventListener('click', function () {
			if (current === cat) { close(); } else { openCategory(cat); }
		});
		menu.appendChild(col);
	});

	function close() {
		current = null;
		setActive(DATA.map(function (c) { return c.card; }), null);
		typesBox.classList.remove('active');
		clearList();
	}

	function openCategory(cat) {
		current = cat;
		setActive(DATA.map(function (c) { return c.card; }), cat.card);
		clearList();
		typesBox.classList.remove('active');
		typesRow.innerHTML = '';
		if (!cat.types) { showItems(cat); return; }
		typesRow.classList.toggle('many', cat.types.length > 3);
		cat.types.forEach(function (type) {
			var bg = type.cover ? ' style="background-image:url(\'' + type.cover + '\')"' : '';
			type.tile = el('div', 'col-6 col-md-3 sub-service text-center',
				'<div class="sub-service-box' + (type.cover ? '' : ' pd-noimg') + '"' + bg + '>' +
				'<h3 class="heading">' + type.name + '</h3></div>');
			type.tile.addEventListener('click', function () { openType(cat, type); });
			typesRow.appendChild(type.tile);
		});
		void typesBox.offsetWidth; // chạy lại hiệu ứng trượt lên
		typesBox.classList.add('active');
	}

	function openType(cat, type) {
		setActive(cat.types.map(function (t) { return t.tile; }), type.tile);
		showItems(type);
	}

	/* --- Slider coverflow (hiệu ứng cũ) --- */
	function showItems(group) {
		clearList();
		void listBox.offsetWidth;
		listBox.classList.add('active');
		if (!group.items.length) {
			listBox.innerHTML = '<div class="pd-empty"><h3>' + group.name + '</h3>' +
				'<p>Photos are coming soon. Contact us for details and pricing.</p>' +
				'<p><a href="tel:+84867150501">+84 867 150 501</a> · <a href="mailto:songgiang036@gmail.com">Email us</a></p></div>';
			return;
		}
		listBox.innerHTML = '<div class="weft-swiper-wrapper"><div class="swiper weft-swiper">' +
			'<div class="swiper-wrapper"></div><div class="weft-swiper-nav">' +
			'<div class="weft-swiper-prev"></div><div class="weft-swiper-next"></div></div></div></div>';
		var track = listBox.querySelector('.swiper-wrapper');

		// Lặp lại cho đủ 12 slide để vòng quay không bị hở
		var total = group.items.length * Math.ceil(12 / group.items.length);
		for (var i = 0; i < total; i++) {
			var item = group.items[i % group.items.length];
			var media = item.media || [item.img];
			var full = group.name + ' - ' + item.name;
			track.appendChild(el('div', 'swiper-slide',
				'<div class="weft-slide-card"><img src="' + media[0] + '" alt="' + full + '">' +
				'<h4 class="weft-slide-title">' + full + '</h4>' +
				(item.desc ? '<p class="weft-slide-desc">' + item.desc + '</p>' : '') + '</div>'));
		}

		swiper = new Swiper(listBox.querySelector('.weft-swiper'), {
			slidesPerView: 1,
			centeredSlides: true,
			loop: true,
			loopAdditionalSlides: 5,
			initialSlide: 3,
			speed: 600,
			navigation: {
				nextEl: listBox.querySelector('.weft-swiper-next'),
				prevEl: listBox.querySelector('.weft-swiper-prev')
			},
			effect: 'coverflow',
			coverflowEffect: { rotate: 0, stretch: -30, depth: 150, modifier: 1, slideShadows: false },
			slideToClickedSlide: true,
			preventClicks: false,
			preventClicksPropagation: false,
			watchSlidesProgress: true,
			breakpoints: {
				576: { slidesPerView: 2 },
				768: { slidesPerView: 3 },
				992: { slidesPerView: 4 },
				1200: { slidesPerView: 5 }
			}
		});

		// Bấm vào thẻ để xem chi tiết (dùng 1 sự kiện cho cả slide nhân bản)
		track.addEventListener('click', function (e) {
			var slide = e.target.closest('.swiper-slide');
			if (!slide) return;
			var img = slide.querySelector('img');
			var found = group.items.filter(function (it) { return group.name + ' - ' + it.name === img.alt; })[0];
			openModal(img.alt, found.desc, found.media || [found.img]);
		});
	}

	/* --- Cửa sổ xem chi tiết (giao diện cũ) --- */
	var modal = document.getElementById('product-modal');
	var frame = document.getElementById('modal-media');
	var dots = document.getElementById('media-dots');
	var list = [], index = 0;

	function render(i) {
		index = (i + list.length) % list.length;
		var src = list[index];
		frame.innerHTML = /\.(mp4|webm|mov)$/i.test(src)
			? '<video src="' + src + '" controls autoplay muted playsinline class="w-100 h-100"></video>'
			: '<img src="' + src + '" alt="">';
		Array.prototype.forEach.call(dots.children, function (d, k) { d.classList.toggle('active', k === index); });
	}
	function openModal(title, desc, media) {
		list = media;
		document.getElementById('modal-title').textContent = title;
		document.getElementById('modal-desc').textContent = desc || 'Contact us for length, color options and wholesale pricing.';
		dots.innerHTML = '';
		list.forEach(function (_, i) {
			var b = el('button');
			b.type = 'button';
			b.addEventListener('click', function () { render(i); });
			dots.appendChild(b);
		});
		render(0);
		modal.style.display = 'flex';
	}
	function closeModal() {
		modal.style.display = 'none';
		frame.innerHTML = '';
	}
	modal.querySelector('.product-modal-close').addEventListener('click', closeModal);
	modal.querySelector('.prev-btn').addEventListener('click', function () { render(index - 1); });
	modal.querySelector('.next-btn').addEventListener('click', function () { render(index + 1); });
	modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

	/* --- Link thẳng: index.html#genius-weft --- */
	function openFromHash() {
		var h = location.hash.slice(1);
		DATA.forEach(function (cat) {
			(cat.types || []).forEach(function (type) {
				if (type.id !== h) return;
				openCategory(cat);
				openType(cat, type);
				listBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
			});
		});
	}
	window.addEventListener('hashchange', openFromHash);
	window.addEventListener('load', openFromHash);
});
