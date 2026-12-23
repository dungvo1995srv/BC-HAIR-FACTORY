/* =====================================================================
   DANH SÁCH SẢN PHẨM - bạn chỉ cần sửa phần DATA này
   Thêm 1 sản phẩm:  { name: 'Color 7', img: 'images/...webp' }
   Nhiều ảnh/video:  { name: '...', media: ['a.webp', 'b.webp', 'c.mp4'] }
   Thêm mô tả:       desc: '...'
   ===================================================================== */
(function () {
	var G = 'images/Genius/', M = 'images/Machine/';
	window.BC_PRODUCTS = [
		{ id: 'bulk', name: 'Bulk Hair', items: [] },
		{ id: 'weft', name: 'Weft Hair', types: [
			{ id: 'genius-weft', name: 'Genius Weft', cover: 'images/nen_Genius.webp', items: [
				{ name: 'Color 1', media: [G + 'Genius_1.webp', G + 'Genius_1.1.webp'] },
				{ name: 'Color 2', img: G + 'Genius_3.webp' },
				{ name: 'Color 3', img: G + 'Genius_4.webp' },
				{ name: 'Color 4', img: G + 'Genius_5.webp' },
				{ name: 'Color 5', img: G + 'Genius_6.webp' }
			] },
			{ id: 'volume-genius-weft', name: 'Volume Genius Weft', items: [] },
			{ id: 'butterfly-weft', name: 'Butterfly Weft', items: [] },
			{ id: 'flat-weft', name: 'Flat Weft', items: [] },
			{ id: 'handtied-weft', name: 'Handtied Weft', items: [] },
			{ id: 'machine-weft', name: 'Machine Weft', cover: 'images/nen_Machine.webp', items: [
				{ name: 'Color 1', media: [M + 'Machine_1.webp', M + 'Machine_1.1.webp'] },
				{ name: 'Color 2', img: M + 'Machine_5.webp' }
			] },
			{ id: 'volume-machine-weft', name: 'Volume Machine Weft', items: [] }
		] },
		{ id: 'tip', name: 'Tip Hair', types: [
			{ id: 'k-tips', name: 'K-Tips', items: [] },
			{ id: 'i-tips', name: 'I-Tips', items: [] },
			{ id: 'nano-rings', name: 'Nano Rings', items: [] }
		] },
		{ id: 'tapes', name: 'Tapes', types: [
			{ id: 'regular-tapes', name: 'Regular Tapes', items: [] },
			{ id: 'slim-tapes', name: 'Slim Tapes', items: [] },
			{ id: 'genius-tapes', name: 'Genius Tapes', items: [] }
		] },
		{ id: 'clip-in', name: 'Clip-in', types: [
			{ id: 'classic-clip-in', name: 'Classic Clip-in', items: [] },
			{ id: 'seamless-clip-in', name: 'Seamless Clip-in', items: [] },
			{ id: 'genius-clip-in', name: 'Genius Clip-in', items: [] }
		] },
		{ id: 'toppers', name: 'Toppers', types: [
			{ id: 'lace-toppers', name: 'Lace Toppers (Closures)', items: [] },
			{ id: 'fishnet-toppers', name: 'Fishnet Toppers', items: [] }
		] },
		{ id: 'wigs', name: 'Wigs', items: [] }
	];
})();
