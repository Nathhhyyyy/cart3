let all = [], cat = 'All';
const grid = $('#grid');
grid.append(...Array.from({ length: 8 }, () => h('div', { class: 'sk' })));
function card(p) {
  const img = p.image_url ? h('img', { src: p.image_url, alt: p.name, loading: 'lazy' }) : h('div', { class: 'ph' });
  return h('button', { class: 'card', onclick: () => open(p) }, img,
    h('div', { class: 'b' }, h('div', { class: 'n' }, p.name), h('div', { class: 's' }, p.businesses.name), h('div', { class: 'price' }, money(p.price)), p.in_stock ? '' : h('div', { class: 's' }, 'Out of stock')));
}
function open(p) {
  $('#dc').replaceChildren(
    p.image_url ? h('img', { src: p.image_url, alt: p.name }) : '',
    h('div', { class: 'dbody' }, h('h2', {}, p.name), h('div', { class: 'price' }, money(p.price)),
      h('p', {}, p.description || ''), h('p', { class: 's' }, 'Sold by ' + p.businesses.name), p.businesses.contact ? h('p', {}, '📞 ' + p.businesses.contact) : ''));
  $('#dlg').showModal();
}
function render() {
  const q = $('#q').value.trim().toLowerCase();
  const list = all.filter(p => (cat === 'All' || p.businesses.category === cat) &&
    (!q || [p.name, p.description, p.businesses.name, (p.tags || '')].join(' ').toLowerCase().includes(q)));
  grid.replaceChildren(...list.map(card)); $('#empty').hidden = list.length > 0;
}
function chips() {
  const cats = ['All', ...new Set(all.map(p => p.businesses.category))];
  $('#chips').replaceChildren(...cats.map(c => h('button', { class: 'chip' + (c === cat ? ' on' : ''), onclick: () => { cat = c; chips(); render(); } }, c)));
}
$('#q').addEventListener('input', render);
(async () => {
  const products = DB.getProducts();
  const businesses = DB.getBusinesses().filter(b => b.status === 'approved');
  all = products.map(p => ({ ...p, businesses: businesses.find(b => b.id === p.business_id) })).filter(p => p.businesses);
  if (!all.length) {
    grid.replaceChildren();
    $('#empty').hidden = false;
  } else {
    chips(); render();
  }
})();
