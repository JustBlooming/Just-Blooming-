/* Builds a category page (rings, stackers, pendants, charms) from catalog.js.
   Each page sets <body data-category="ring|stacker|pendant|charm">. */
document.addEventListener('DOMContentLoaded', function () {
  var key = document.body.getAttribute('data-category');
  var cat = CATALOG[key];
  if (!cat) return;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // Category tabs
  var tabs = document.getElementById('cat-tabs');
  Object.keys(CATALOG).forEach(function (k) {
    var a = el('a', 'tab' + (k === key ? ' active' : ''), CATALOG[k].title);
    a.href = CATALOG[k].page;
    if (k === key) a.setAttribute('aria-current', 'page');
    tabs.appendChild(a);
  });

  document.getElementById('cat-title').textContent = cat.title;
  document.getElementById('cat-intro').textContent = cat.intro;

  // Gallery of pieces she has made
  var gal = document.getElementById('gallery');
  if (cat.gallery && cat.gallery.length) {
    cat.gallery.forEach(function (g) {
      var img = el('img');
      img.src = g.src; img.alt = g.alt; img.loading = 'lazy';
      gal.appendChild(img);
    });
  } else {
    document.getElementById('gallery-wrap').classList.add('hidden');
  }

  // Design cards
  var grid = document.getElementById('designs');
  cat.items.forEach(function (it, i) {
    var card = el('article', 'design');
    if (it.photo) {
      var img = el('img');
      img.src = it.photo; img.alt = it.name + ' ' + cat.title.toLowerCase().replace(/s$/, '');
      img.loading = 'lazy';
      card.appendChild(img);
    } else {
      card.appendChild(el('div', 'photo-soon', 'Photo coming soon'));
    }
    var body = el('div', 'design-body');
    body.appendChild(el('h3', '', it.name));
    if (it.detail) body.appendChild(el('p', 'design-detail', it.detail));
    var prices = el('div', 'design-prices');
    Object.keys(it.prices).forEach(function (m) {
      var row = el('div', 'sum-line');
      row.appendChild(el('span', '', METAL_NAMES[m] || m));
      row.appendChild(el('strong', '', money(it.prices[m])));
      prices.appendChild(row);
    });
    body.appendChild(prices);
    var link = el('a', 'btn btn-outline btn-small', 'Order this');
    link.href = 'order.html?cat=' + key + '&design=' + i;
    link.setAttribute('aria-label', 'Order ' + it.name);
    body.appendChild(link);
    card.appendChild(body);
    grid.appendChild(card);
  });

  // Chains on pendant and charm pages
  if (key === 'pendant' || key === 'charm') {
    document.getElementById('chains').classList.remove('hidden');
  }
});
