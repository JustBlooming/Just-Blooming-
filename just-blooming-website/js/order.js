/* Order builder for Just Blooming.
   SETUP: replace YOUR_FORM_ID below with the ID from your Formspree form
   (it looks like https://formspree.io/f/abcdwxyz). */
var FORM_ENDPOINT = 'https://formspree.io/f/mjywdvld';

document.addEventListener('DOMContentLoaded', function () {
  var CATS = [['ring', 'Keepsake ring'], ['stacker', 'Stacker ring'], ['pendant', 'Pendant'], ['charm', 'Connector or charm']];
  var MATERIALS = ['Breastmilk', 'Ashes', 'Hair', 'Clothing or baby hat', 'Umbilical cord', 'Pregnancy test cap', 'Pictures', 'Dried flowers', 'Crushed gemstones', 'Dirt or sand', 'Other (add a note)'];
  var SIZES = ['Not sure yet', '4', '4.5', '5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'];

  var $ = function (id) { return document.getElementById(id); };
  var form = $('order-form');
  var state = { cat: 'ring', metal: null };

  function option(sel, value, label) {
    var o = document.createElement('option');
    o.value = value; o.textContent = label; sel.appendChild(o);
  }
  function pill(container, type, name, value, label, checked, onChange) {
    var l = document.createElement('label');
    var i = document.createElement('input');
    i.type = type; i.name = name; i.value = value; i.checked = !!checked;
    i.addEventListener('change', onChange);
    var s = document.createElement('span'); s.textContent = label;
    l.appendChild(i); l.appendChild(s); container.appendChild(l);
  }
  function priceLabel(prices) {
    return Object.keys(prices).map(function (m) { return m + ' ' + money(prices[m]); }).join(' / ');
  }

  // Category pills
  CATS.forEach(function (c, i) {
    pill($('cat-pills'), 'radio', 'piece_type', c[1], c[1], i === 0, function () {
      state.cat = c[0]; state.metal = null; fillDesigns(); update();
    });
  });

  // Static selects
  SIZES.forEach(function (s) { option($('size'), s, s); });
  CHAINS.forEach(function (c) { option($('chain'), c.id, c.label + (c.price ? ' ' + money(c.price) : '')); });
  option($('stacker'), 'none', 'No stacker');
  CATALOG.stacker.items.forEach(function (st, i) {
    Object.keys(st.prices).forEach(function (m) { option($('stacker'), i + '|' + m, st.name + ' · ' + m + ' ' + money(st.prices[m])); });
  });
  for (var n = 0; n <= 6; n++) option($('stones'), String(n), String(n));
  MATERIALS.forEach(function (m, i) { pill($('materials'), 'checkbox', 'keepsake', m, m, i === 0, update); });

  function fillDesigns() {
    var sel = $('design'); sel.innerHTML = '';
    CATALOG[state.cat].items.forEach(function (it, i) {
      option(sel, String(i), it.name + (it.detail ? ' — ' + it.detail : '') + ' · ' + priceLabel(it.prices));
    });
  }
  $('design').addEventListener('change', function () { state.metal = null; update(); });
  ['size', 'chain', 'stacker', 'stones', 'months', 'notes'].forEach(function (id) {
    $(id).addEventListener('input', update); $(id).addEventListener('change', update);
  });

  function currentItem() { return CATALOG[state.cat].items[Number($('design').value) || 0]; }

  function renderMetals(item) {
    var keys = Object.keys(item.prices);
    if (!state.metal || keys.indexOf(state.metal) < 0) state.metal = keys[0];
    var wrap = $('metal-pills'); wrap.innerHTML = '';
    keys.forEach(function (m) {
      pill(wrap, 'radio', 'metal', m, (METAL_NAMES[m] || m) + ' · ' + money(item.prices[m]), m === state.metal, function () { state.metal = m; update(); });
    });
    $('metal-wrap').classList.toggle('hidden', keys.length < 2);
  }

  function compute() {
    var item = currentItem();
    var lines = [];
    var base = item.prices[state.metal];
    lines.push({ label: item.name + (item.detail ? ' (' + item.detail + ')' : '') + ' · ' + (METAL_NAMES[state.metal] || state.metal), price: base });
    var sub = base;
    var showChain = state.cat === 'pendant' || state.cat === 'charm';
    if (showChain) {
      var ch = CHAINS.filter(function (c) { return c.id === $('chain').value; })[0];
      if (ch && ch.price) { lines.push({ label: ch.label + ' chain', price: ch.price }); sub += ch.price; }
    }
    if ($('stacker').value !== 'none') {
      var parts = $('stacker').value.split('|');
      var st = CATALOG.stacker.items[Number(parts[0])];
      lines.push({ label: 'Stacker: ' + st.name + ' · ' + parts[1], price: st.prices[parts[1]] });
      sub += st.prices[parts[1]];
    }
    var stones = Number($('stones').value);
    if (stones) { lines.push({ label: stones + ' birthstone charm' + (stones > 1 ? 's' : ''), price: stones * BIRTHSTONE_CHARM_PRICE }); sub += stones * BIRTHSTONE_CHARM_PRICE; }

    var discount = promoActive() && sub >= PROMO.minimum ? Math.round(sub * PROMO.percent) / 100 : 0;
    var isRing = state.cat === 'ring' || state.cat === 'stacker';
    var mats = Array.prototype.map.call(form.querySelectorAll('input[name="keepsake"]:checked'), function (i) { return i.value; });
    var details = [];
    if (isRing) details.push('Ring size: ' + $('size').value);
    details.push('Keepsake: ' + (mats.length ? mats.join(', ') : 'none'));
    if ($('months').value.trim()) details.push('Birth months: ' + $('months').value.trim());
    var del = form.querySelector('input[name="delivery"]:checked');
    if (del) details.push('Delivery: ' + del.value);
    return { lines: lines, sub: sub, discount: discount, total: sub - discount, details: details, showChain: showChain, isRing: isRing };
  }

  function update() {
    var item = currentItem();
    renderMetals(item);
    var r = compute();
    $('size-wrap').classList.toggle('hidden', !r.isRing);
    $('chain-wrap').classList.toggle('hidden', !r.showChain);

    var box = $('sum-lines'); box.innerHTML = '';
    r.lines.forEach(function (l) {
      var row = document.createElement('div'); row.className = 'sum-line';
      var a = document.createElement('span'); a.textContent = l.label;
      var b = document.createElement('span'); b.textContent = money(l.price);
      row.appendChild(a); row.appendChild(b); box.appendChild(row);
    });
    $('sum-details').textContent = r.details.join(' · ');
    $('sum-sub').textContent = money(r.sub);
    $('sum-disc-row').classList.toggle('hidden', !r.discount);
    $('sum-disc').textContent = '−' + money(r.discount);
    $('sum-total').textContent = money(r.total);
    $('promo-hint').textContent = !promoActive() ? '' : r.discount ? 'Christmas special applied through Dec 25.' : 'Spend $100+ to get 20% off through Dec 25.';
  }

  function summaryText(r) {
    var out = ['NEW JUST BLOOMING ORDER', ''];
    r.lines.forEach(function (l) { out.push('- ' + l.label + ': ' + money(l.price)); });
    out = out.concat(r.details);
    out.push('Subtotal: ' + money(r.sub));
    if (r.discount) out.push('Christmas special: -' + money(r.discount));
    out.push('Estimated total: ' + money(r.total));
    out.push('', 'Customer: ' + $('name').value.trim(), 'Email: ' + $('email').value.trim(), 'Phone: ' + ($('phone').value.trim() || '—'));
    if ($('notes').value.trim()) out.push('Notes: ' + $('notes').value.trim());
    return out.join('\n');
  }

  function showError(msg) { var e = $('error'); e.textContent = msg; e.classList.remove('hidden'); }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    $('error').classList.add('hidden');
    if (!$('name').value.trim()) return showError('Please add your name.'), $('name').focus();
    if (!$('email').checkValidity() || !$('email').value.trim()) return showError('Please add a valid email address so we can send your invoice.'), $('email').focus();
    if (!$('consent').checked) return showError('Please check the box to agree to the privacy note.'), $('consent').focus();
    if (FORM_ENDPOINT.indexOf('YOUR_FORM_ID') >= 0) return showError('The order form isn\'t connected yet. Please message Just Blooming on Facebook for now.');

    var r = compute();
    var data = new FormData(form);
    data.set('metal', METAL_NAMES[state.metal] || state.metal);
    data.set('design', r.lines[0].label);
    data.set('estimated_total', money(r.total));
    data.set('order_summary', summaryText(r));
    data.set('_subject', 'New order: ' + currentItem().name + ' — ' + $('name').value.trim());
    data.delete('design_index');

    var btn = $('submit'); btn.disabled = true; btn.textContent = 'Sending…';
    fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('bad status');
        form.classList.add('hidden');
        var done = $('done'); done.classList.remove('hidden'); done.focus();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
      .catch(function () {
        showError('Sorry, your order didn\'t go through. Please try again, or message Just Blooming on Facebook.');
        btn.disabled = false; btn.textContent = 'Send my order';
      });
  });

  // Preselect a design from a category page link, e.g. order.html?cat=pendant&design=3
  var params = new URLSearchParams(location.search);
  var preCat = params.get('cat'), preDesign = params.get('design');
  if (CATALOG[preCat]) {
    state.cat = preCat;
    var idx = CATS.map(function (c) { return c[0]; }).indexOf(preCat);
    $('cat-pills').querySelectorAll('input')[idx].checked = true;
  }
  form.querySelectorAll('input[name="delivery"]').forEach(function (i) { i.addEventListener('change', update); });
  fillDesigns();
  if (preDesign && CATALOG[state.cat].items[Number(preDesign)]) $('design').value = String(Number(preDesign));
  update();
});
