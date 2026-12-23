/* Trang Product - dữ liệu sản phẩm sửa ở js/products-data.js
   Link thẳng: product.html#wigs  hoặc  product.html#genius-weft */
(function () {
	var DATA = window.BC_PRODUCTS;
	var tabs = document.getElementById('pp-tabs');
	var layout = document.getElementById('pp-layout');
	var side = document.getElementById('pp-side');
	var title = document.getElementById('pp-title');
	var grid = document.getElementById('pp-grid');

	function el(tag, cls, html) {
		var e = document.createElement(tag);
		if (cls) e.className = cls;
		if (html) e.innerHTML = html;
		return e;
	}
	function link(cls, id, html) {
		var a = el('a', cls, html);
		a.href = '#' + id;
		return a;
	}

	DATA.forEach(function (cat) {
		cat.tab = link('pp-tab', cat.id, '<img src="images/Logo_mini_BC.png" alt=""><span>' + cat.name + '</span>');
		tabs.appendChild(cat.tab);
	});

	// Tìm nhóm và mục con theo phần sau dấu # trên địa chỉ
	function find(id) {
		for (var i = 0; i < DATA.length; i++) {
			var cat = DATA[i];
			if (cat.id === id) return [cat, cat.types ? cat.types[0] : null];
			var types = cat.types || [];
			for (var j = 0; j < types.length; j++) {
				if (types[j].id === id) return [cat, types[j]];
			}
		}
		return null;
	}

	function card(group, item) {
		var media = item.media || [item.img];
		var full = group.name + ' - ' + item.name;
		var b = el('button', 'pp-card',
			'<span class="pp-photo"><img src="' + media[0] + '" alt="' + full + '" loading="lazy">' +
			'<em>View details</em></span><strong>' + item.name + '</strong><small>' + group.name + '</small>');
		b.type = 'button';
		b.addEventListener('click', function () { openModal(full, item.desc, media); });
		return b;
	}

	function render() {
		var found = find(location.hash.slice(1)) || find('genius-weft');
		var cat = found[0], group = found[1] || cat;

		DATA.forEach(function (c) { c.tab.classList.toggle('active', c === cat); });
		tabs.scrollTo({ left: cat.tab.offsetLeft - (tabs.clientWidth - cat.tab.offsetWidth) / 2, behavior: 'smooth' });

		side.innerHTML = '';
		layout.classList.toggle('no-side', !cat.types);
		if (cat.types) {
			side.appendChild(el('h3', '', cat.name));
			var box = el('nav', 'pp-subs');
			cat.types.forEach(function (t) {
				box.appendChild(link('pp-sub' + (t === group ? ' active' : ''), t.id,
					'<span>' + t.name + '</span>' + (t.items.length ? '<b>' + t.items.length + '</b>' : '')));
			});
			side.appendChild(box);
			var on = box.querySelector('.active');
			box.scrollLeft = on.offsetLeft - box.offsetLeft - 15;
		}

		title.textContent = group.name;
		grid.innerHTML = '';
		grid.classList.remove('pp-show');
		void grid.offsetWidth; // chạy lại hiệu ứng
		grid.classList.add('pp-show');
		if (!group.items.length) {
			grid.appendChild(el('div', 'pp-empty',
				'<img src="images/Logo_mini_BC.png" alt=""><p>Photos are coming soon. Contact us for details and pricing.</p>' +
				'<p><a href="tel:+84867150501">+84 867 150 501</a> · <a href="mailto:songgiang036@gmail.com">Email us</a></p>'));
			return;
		}
		group.items.forEach(function (item) { grid.appendChild(card(group, item)); });
	}

	window.addEventListener('hashchange', function () {
		render();
		// nếu đang cuộn sâu thì đưa về đầu danh sách
		var top = tabs.getBoundingClientRect().top + window.pageYOffset - 80;
		if (window.pageYOffset > top) window.scrollTo({ top: top, behavior: 'smooth' });
	});
	render();

	/* --- Cửa sổ xem chi tiết --- */
	var modal = document.getElementById('product-modal');
	var frame = document.getElementById('modal-media');
	var dots = document.getElementById('media-dots');
	var list = [], index = 0;

	function show(i) {
		index = (i + list.length) % list.length;
		var src = list[index];
		frame.innerHTML = /\.(mp4|webm|mov)$/i.test(src)
			? '<video src="' + src + '" controls autoplay muted playsinline></video>'
			: '<img src="' + src + '" alt="">';
		Array.prototype.forEach.call(dots.children, function (d, k) { d.classList.toggle('active', k === index); });
	}
	function openModal(name, desc, media) {
		list = media;
		document.getElementById('modal-title').textContent = name;
		document.getElementById('modal-desc').textContent = desc || 'Contact us for length, color options and wholesale pricing.';
		dots.innerHTML = '';
		if (media.length > 1) {
			media.forEach(function (_, i) {
				var b = el('button');
				b.type = 'button';
				b.addEventListener('click', function () { show(i); });
				dots.appendChild(b);
			});
		}
		modal.classList.toggle('single', media.length < 2);
		show(0);
		modal.style.display = 'flex';
		document.body.style.overflow = 'hidden';
	}
	function closeModal() {
		modal.style.display = 'none';
		frame.innerHTML = '';
		document.body.style.overflow = '';
	}
	modal.querySelector('.product-modal-close').addEventListener('click', closeModal);
	modal.querySelector('.prev-btn').addEventListener('click', function () { show(index - 1); });
	modal.querySelector('.next-btn').addEventListener('click', function () { show(index + 1); });
	modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
})();
