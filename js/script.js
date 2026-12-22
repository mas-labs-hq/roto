/* ============================================================
   ROTO TANKS | Water Storage Tanks Kenya
   js/script.js (v1.3)
   CONFIG + PRODUCTS + cart + shop + checkout + protection
   v1.3: live contacts (0729 427 141), checkout orders are
         emailed through Formspree (labelled 'From Roto-Tanks'),
         no third-party credits, no em dashes in copy.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- CONFIG (edit here) ---------- */
  var CONFIG = {
    brandName: 'ROTO TANKS',
    phone: '+254729427141',       // tel: links
    phoneDisplay: '0729 427 141',
    whatsapp: '254729427141',     // wa.me links, no +
    // Formspree endpoint: receives every checkout order by email,
    // labelled 'From Roto-Tanks' in the subject line.
    formspree: 'https://formspree.io/f/myezrgeq',
    loaderMs: 2600,
    cartKey: 'rototanks_cart_v1'
  };
  window.RT_CONFIG = CONFIG;

  /* ---------- CONSOLE SIGNATURE ---------- */
  try {
    console.log('%c ROTO TANKS ', 'background:#ED1B24;color:#ffffff;font-size:14px;padding:6px 14px;border-radius:6px;font-weight:bold;');
  } catch (e) {}

  /* ---------- helpers ---------- */
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function fmt(n) { return 'KES ' + n.toLocaleString('en-US'); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.innerHTML = '<i class="fa-solid fa-circle-check"></i>' + esc(msg);
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* ---------- TIERS ---------- */
  var TIERS = [
    { key: 'household',  label: 'Household',   range: '1,000-2,500 L',
      blurb: 'Compact tanks for homes that top up an unreliable mains supply.' },
    { key: 'family',    label: 'Family',       range: '3,000-5,000 L',
      blurb: 'The workhorse sizes for family homes, rentals and small businesses.' },
    { key: 'farm',      label: 'Farm & Estate', range: '6,000-10,000 L',
      blurb: 'High-capacity storage for farms, schools, estates and institutions.' },
    { key: 'commercial', label: 'Commercial', range: '16,000-24,000 L',
      blurb: 'Maximum storage for industrial sites, apartment blocks and borehole backup.' }
  ];
  /* Every tank uses the official ROTO product shot (black studio
     background, ROTO logo, 'MADE HEAVIER TO LAST LONGER' tagline).
     Rendered width scales with the tank's litre capacity so the
     1,000L unit visibly reads smaller than the 24,000L giant. */
  var PRODUCT_IMG = 'assets/products/roto-tank.png';

  /* ---------- PRODUCTS (22 sizes, client price list) ----------
     litres | gal | dia x ht in cm | price in KES
     Note: 1,500L dimensions corrected to Ø126 x H133 cm. */
  var PRODUCTS = [
    { id: 'rt-1000',  litres: 1000,  name: '1,000 Litres',  gal: 217,  dia: 110, ht: 117, tier: 'household', price: 6500,   featured: true, tag: 'Best Seller' },
    { id: 'rt-1500',  litres: 1500,  name: '1,500 Litres',  gal: 326,  dia: 126, ht: 133, tier: 'household', price: 7500 },
    { id: 'rt-2000',  litres: 2000,  name: '2,000 Litres',  gal: 434,  dia: 134, ht: 145, tier: 'household', price: 12500 },
    { id: 'rt-2300',  litres: 2300,  name: '2,300 Litres',  gal: 500,  dia: 136, ht: 170, tier: 'household', price: 14500 },
    { id: 'rt-2300s', litres: 2300,  name: '2,300 Litres',  gal: 500,  dia: 160, ht: 117, tier: 'household', short: true, price: 14000, featured: true },
    { id: 'rt-2500',  litres: 2500,  name: '2,500 Litres',  gal: 542,  dia: 155, ht: 150, tier: 'household', price: 15000 },
    { id: 'rt-3000',  litres: 3000,  name: '3,000 Litres',  gal: 652,  dia: 160, ht: 163, tier: 'family', price: 16500 },
    { id: 'rt-3200',  litres: 3200,  name: '3,200 Litres',  gal: 700,  dia: 157, ht: 183, tier: 'family', price: 18000 },
    { id: 'rt-3500',  litres: 3500,  name: '3,500 Litres',  gal: 760,  dia: 168, ht: 160, tier: 'family', price: 19500 },
    { id: 'rt-4000',  litres: 4000,  name: '4,000 Litres',  gal: 880,  dia: 165, ht: 200, tier: 'family', price: 21500 },
    { id: 'rt-4000s', litres: 4000,  name: '4,000 Litres',  gal: 880,  dia: 174, ht: 170, tier: 'family', short: true, price: 21500 },
    { id: 'rt-4600',  litres: 4600,  name: '4,600 Litres',  gal: 1000, dia: 178, ht: 203, tier: 'family', price: 24500 },
    { id: 'rt-4600s', litres: 4600,  name: '4,600 Litres',  gal: 1000, dia: 195, ht: 180, tier: 'family', short: true, price: 24500 },
    { id: 'rt-5000',  litres: 5000,  name: '5,000 Litres',  gal: 1087, dia: 180, ht: 211, tier: 'family', price: 31500, featured: true, tag: 'Most Popular' },
    { id: 'rt-5000s', litres: 5000,  name: '5,000 Litres',  gal: 1087, dia: 190, ht: 198, tier: 'family', short: true, price: 31500 },
    { id: 'rt-6000',  litres: 6000,  name: '6,000 Litres',  gal: 1322, dia: 203, ht: 209, tier: 'farm', price: 36500 },
    { id: 'rt-8000',  litres: 8000,  name: '8,000 Litres',  gal: 1739, dia: 219, ht: 236, tier: 'farm', price: 46200 },
    { id: 'rt-10000', litres: 10000, name: '10,000 Litres', gal: 2200, dia: 221, ht: 284, tier: 'farm', price: 72500, featured: true },
    { id: 'rt-10000s', litres: 10000, name: '10,000 Litres', gal: 2200, dia: 263, ht: 208, tier: 'farm', short: true, price: 72500 },
    { id: 'rt-16000', litres: 16000, name: '16,000 Litres', gal: 3300, dia: 314, ht: 244, tier: 'commercial', price: 98500 },
    { id: 'rt-20000', litres: 20000, name: '20,000 Litres', gal: 4545, dia: 338, ht: 255, tier: 'commercial', price: 141500 },
    { id: 'rt-24000', litres: 24000, name: '24,000 Litres', gal: 5100, dia: 356, ht: 276, tier: 'commercial', price: 210500, featured: true, tag: 'Largest Size' }
  ];
  window.RT_PRODUCTS = PRODUCTS;

  function prodById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function tierOf(key) {
    for (var i = 0; i < TIERS.length; i++) if (TIERS[i].key === key) return TIERS[i];
    return TIERS[0];
  }
  function imgOf(p) { return PRODUCT_IMG; }
  /* display width (%) by capacity: 1,000L -> 46% ... 24,000L -> 100% */
  function imgScale(p) {
    var L = p.litres;
    if (L <= 1000) return 46;
    if (L <= 1500) return 50;
    if (L <= 2000) return 54;
    if (L <= 2300) return 57;
    if (L <= 2500) return 60;
    if (L <= 3000) return 63;
    if (L <= 3200) return 65;
    if (L <= 3500) return 67;
    if (L <= 4000) return 69;
    if (L <= 4600) return 73;
    if (L <= 5000) return 76;
    if (L <= 6000) return 80;
    if (L <= 8000) return 84;
    if (L <= 10000) return 88;
    if (L <= 16000) return 92;
    if (L <= 20000) return 96;
    return 100;
  }
  function dimsOf(p) { return 'Ø' + p.dia + ' × H' + p.ht + ' cm'; }
  function nameOf(p) { return p.name + (p.short ? ' Short Body' : ''); }

  /* ---------- contact links (placeholder-aware) ---------- */
  function waHref(text) {
    return CONFIG.whatsapp
      ? 'https://wa.me/' + CONFIG.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '')
      : '#';
  }
  function bindContacts() {
    $$('[data-wa]').forEach(function (a) {
      a.setAttribute('href', waHref(a.getAttribute('data-wa') || ''));
      if (!CONFIG.whatsapp) a.classList.add('pending');
    });
    $$('[data-tel]').forEach(function (a) {
      a.setAttribute('href', CONFIG.phone ? 'tel:' + CONFIG.phone : '#');
      if (!CONFIG.phone) a.classList.add('pending');
    });
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a.pending');
      if (a) {
        e.preventDefault();
        toast('Contacts go live at launch; the number is being finalised');
      }
    });
  }

  /* ---------- loader ---------- */
  var loader = $('#loader');
  if (loader) {
    document.body.style.overflow = 'hidden';
    var t0 = Date.now();
    var finish = function () {
      var wait = Math.max(0, CONFIG.loaderMs - (Date.now() - t0));
      setTimeout(function () {
        loader.classList.add('done');
        document.body.style.overflow = '';
        setTimeout(function () { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 700);
      }, wait);
    };
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish);
    setTimeout(function () {
      if (!loader.classList.contains('done')) {
        loader.classList.add('done');
        document.body.style.overflow = '';
      }
    }, CONFIG.loaderMs + 2500);
  }

  /* ---------- header / drawer ---------- */
  var header = $('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var drawer = $('#m-drawer');
  var overlay = $('#m-overlay');
  function openDrawer() { if (drawer) { drawer.classList.add('open'); if (overlay) overlay.classList.add('show'); } }
  function closeDrawer() { if (drawer) { drawer.classList.remove('open'); if (overlay) overlay.classList.remove('show'); } }
  $$('.nav-toggle, [data-nav]').forEach(function (b) { b.addEventListener('click', openDrawer); });
  $$('.m-close, #m-overlay').forEach(function (b) { b.addEventListener('click', closeDrawer); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDrawer(); closeCartDrawer(); } });

  /* ---------- cart ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(CONFIG.cartKey) || '[]'); } catch (e) { cart = []; }
  if (!Array.isArray(cart)) cart = [];

  function saveCart() { try { localStorage.setItem(CONFIG.cartKey, JSON.stringify(cart)); } catch (e) {} }
  function cartCount() { var n = 0; cart.forEach(function (c) { n += c.q; }); return n; }
  function cartTotal() { var t = 0; cart.forEach(function (c) { var p = prodById(c.id); if (p) t += p.price * c.q; }); return t; }
  function addToCart(id, q) {
    var p = prodById(id); if (!p) return;
    q = Math.max(1, parseInt(q, 10) || 1);
    var found = false;
    cart.forEach(function (c) { if (c.id === id) { c.q += q; found = true; } });
    if (!found) cart.push({ id: id, q: q });
    saveCart(); updateBadge();
    toast(nameOf(p) + ' added to cart');
    renderCartTargets();
  }
  function setQty(id, q) {
    q = parseInt(q, 10);
    cart.forEach(function (c) { if (c.id === id) c.q = Math.max(1, q); });
    saveCart(); updateBadge(); renderCartTargets();
  }
  function removeItem(id) {
    cart = cart.filter(function (c) { return c.id !== id; });
    saveCart(); updateBadge(); renderCartTargets();
  }
  function updateBadge() {
    $$('.cart-badge').forEach(function (b) {
      var n = cartCount();
      b.textContent = n;
      b.style.display = n > 0 ? 'flex' : 'none';
    });
  }

  /* ---------- WhatsApp order composer ---------- */
  function orderMsg(extra) {
    var lines = ['Hello ' + CONFIG.brandName + '! I would like to place an order:', ''];
    cart.forEach(function (c) {
      var p = prodById(c.id); if (!p) return;
      lines.push('• ' + c.q + ' × ' + nameOf(p) + ' (' + dimsOf(p) + '): ' + fmt(p.price * c.q));
    });
    lines.push('', 'TOTAL: ' + fmt(cartTotal()));
    if (extra) lines.push(extra);
    return lines.join('\n');
  }
  function openOrder(extra) {
    if (!cartCount()) { toast('Your cart is empty; add a tank first'); return; }
    var msg = orderMsg(extra);
    if (CONFIG.whatsapp) {
      window.open('https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(msg), '_blank');
    } else {
      toast('WhatsApp ordering goes live with the contact number');
    }
  }

  /* ---------- product card markup ---------- */
  function cardHTML(p) {
    var t = tierOf(p.tier);
    var tag = p.tag ? '<span class="prod-tag' + (p.short ? ' prod-tag-blue' : '') + '">' + esc(p.tag) + '</span>'
      : (p.short ? '<span class="prod-tag prod-tag-ink">Short Body</span>' : '');
    return '' +
      '<article class="prod-card reveal" data-card="' + p.id + '">' +
        '<div class="prod-img">' + tag + '<img src="' + imgOf(p) + '" style="width:' + imgScale(p) + '%" alt="' + esc(nameOf(p)) + ' water storage tank" loading="lazy"></div>' +
        '<div class="prod-body">' +
          '<div class="prod-tier">' + esc(t.label) + ' ' + esc(t.range) + '</div>' +
          '<h3 class="prod-name">' + esc(nameOf(p)) + '</h3>' +
          '<div class="prod-specs">' +
            '<span class="chip chip-ink"><i class="fa-solid fa-ruler-combined"></i>' + dimsOf(p) + '</span>' +
            '<span class="chip chip-blue"><i class="fa-solid fa-droplet"></i>' + p.gal.toLocaleString('en-US') + ' gal</span>' +
          '</div>' +
          '<div class="prod-price">' + fmt(p.price) + '<small>price per tank · incl. VAT</small></div>' +
          '<div class="prod-qty" data-qty="' + p.id + '">' +
            '<span class="qty-label">QTY</span>' +
            '<button type="button" class="qty-btn" data-qdec="' + p.id + '" aria-label="Decrease quantity">−</button>' +
            '<span class="qty-num" data-qnum="' + p.id + '">1</span>' +
            '<button type="button" class="qty-btn" data-qinc="' + p.id + '" aria-label="Increase quantity">+</button>' +
          '</div>' +
          '<div class="prod-actions">' +
            '<button type="button" class="btn btn-red btn-sm" data-add="' + p.id + '">Add to Cart</button>' +
            '<a class="btn btn-wa btn-sm" data-wa="' + esc('Hello ' + CONFIG.brandName + '! I want to order the ' + nameOf(p) + ' (' + dimsOf(p) + '): ' + fmt(p.price) + '.') + '" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* ---------- homepage: featured + price table ---------- */
  var featWrap = $('#featured-grid');
  if (featWrap) {
    featWrap.innerHTML = PRODUCTS.filter(function (p) { return p.featured; }).map(cardHTML).join('');
  }

  var ptBody = $('#price-table-body');
  if (ptBody) {
    var html = '';
    TIERS.forEach(function (t) {
      html += '<tr class="pt-group"><td colspan="5">' + esc(t.label) + ' · ' + esc(t.range) + '</td></tr>';
      PRODUCTS.filter(function (p) { return p.tier === t.key; }).forEach(function (p) {
        html += '<tr>' +
          '<td data-l="Tank" class="pt-name">' + esc(nameOf(p)) + '<span class="pt-sub">' + esc(t.label) + (p.short ? ' · Short Body' : '') + '</span></td>' +
          '<td data-l="Capacity" class="pt-litres">' + p.litres.toLocaleString('en-US') + ' L</td>' +
          '<td data-l="Size (Ø × H)" class="pt-dim">' + dimsOf(p) + '</td>' +
          '<td data-l="Gallons" class="pt-gal">' + p.gal.toLocaleString('en-US') + '</td>' +
          '<td data-l="Price" class="pt-price">' + fmt(p.price) + '</td>' +
        '</tr>';
      });
    });
    ptBody.innerHTML = html;
  }

  /* ---------- shop page ---------- */
  var shopGrid = $('#shop-grid');
  var shopCountEl = $('#shop-count');
  var state = { filter: 'all', sort: 'featured' };

  function shopRender() {
    if (!shopGrid) return;
    var list = PRODUCTS.slice();
    if (state.filter === 'short') list = list.filter(function (p) { return p.short; });
    else if (state.filter !== 'all') list = list.filter(function (p) { return p.tier === state.filter; });
    if (state.sort === 'plow') list.sort(function (a, b) { return a.price - b.price; });
    if (state.sort === 'phigh') list.sort(function (a, b) { return b.price - a.price; });
    if (state.sort === 'cap') list.sort(function (a, b) { return b.litres - a.litres; });
    shopGrid.innerHTML = list.map(cardHTML).join('');
    if (shopCountEl) shopCountEl.textContent = list.length + ' tank' + (list.length === 1 ? '' : 's') + ' shown';
    $$('.f-chip').forEach(function (c) {
      c.classList.toggle('active', c.getAttribute('data-filter') === state.filter);
    });
    observeReveals();
  }

  $$('.f-chip').forEach(function (c) { c.addEventListener('click', function () { state.filter = c.getAttribute('data-filter'); shopRender(); }); });
  var sortSel = $('#sort-select');
  if (sortSel) sortSel.addEventListener('change', function () { state.sort = sortSel.value; shopRender(); });

  // deep-link: shop.html#tier=household
  (function () {
    var m = (location.hash || '').match(/tier=(\w+)/);
    if (m && shopGrid) { state.filter = m[1]; }
  })();
  if (shopGrid) shopRender();

  /* ---------- delegated interactions ---------- */
  document.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      var numEl = $('[data-qnum="' + add.getAttribute('data-add') + '"]');
      addToCart(add.getAttribute('data-add'), numEl ? numEl.textContent : 1);
      return;
    }
    var dec = e.target.closest('[data-qdec]');
    if (dec) {
      var n1 = $('[data-qnum="' + dec.getAttribute('data-qdec') + '"]');
      if (n1) { n1.textContent = Math.max(1, parseInt(n1.textContent, 10) - 1); }
      return;
    }
    var inc = e.target.closest('[data-qinc]');
    if (inc) {
      var n2 = $('[data-qnum="' + inc.getAttribute('data-qinc') + '"]');
      if (n2) { n2.textContent = parseInt(n2.textContent, 10) + 1; }
      return;
    }
    var rm = e.target.closest('[data-remove]');
    if (rm) { removeItem(rm.getAttribute('data-remove')); return; }

    var faq = e.target.closest('.faq-q');
    if (faq) {
      var item = faq.closest('.faq-item');
      $$('.faq-item.open').forEach(function (o) { if (o !== item) o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = null; });
      var ans = item.querySelector('.faq-a');
      if (item.classList.contains('open')) {
        item.classList.remove('open'); ans.style.maxHeight = null;
      } else {
        item.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px';
      }
      return;
    }
  });

  /* ---------- cart page / drawer rendering ---------- */
  function cartRowHTML(c) {
    var p = prodById(c.id); if (!p) return '';
    return '' +
      '<div class="cart-row" data-row="' + p.id + '">' +
        '<div class="cart-row-img"><img src="' + imgOf(p) + '" style="width:' + imgScale(p) + '%" alt="' + esc(nameOf(p)) + '" loading="lazy"></div>' +
        '<div>' +
          '<div class="cart-row-name">' + esc(nameOf(p)) + '</div>' +
          '<div class="cart-row-specs">' + dimsOf(p) + ' · ' + p.gal.toLocaleString('en-US') + ' gal</div>' +
          '<div class="prod-qty" data-qty="' + p.id + '">' +
            '<button type="button" class="qty-btn" data-cdec="' + p.id + '" aria-label="Decrease">−</button>' +
            '<span class="qty-num" data-cnum="' + p.id + '">' + c.q + '</span>' +
            '<button type="button" class="qty-btn" data-cinc="' + p.id + '" aria-label="Increase">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-row-total">' + fmt(p.price * c.q) + '</div>' +
        '<button type="button" class="cart-remove" data-remove="' + p.id + '">Remove</button>' +
      '</div>';
  }

  document.addEventListener('click', function (e) {
    var cdec = e.target.closest('[data-cdec]');
    if (cdec) {
      var id = cdec.getAttribute('data-cdec');
      cart.forEach(function (c) { if (c.id === id) c.q = Math.max(1, c.q - 1); });
      saveCart(); updateBadge(); renderCartTargets(); return;
    }
    var cinc = e.target.closest('[data-cinc]');
    if (cinc) {
      var id2 = cinc.getAttribute('data-cinc');
      cart.forEach(function (c) { if (c.id === id2) c.q += 1; });
      saveCart(); updateBadge(); renderCartTargets(); return;
    }
  });

  function renderCartTargets() {
    // cart page
    var listEl = $('#cart-items');
    if (listEl) {
      if (!cart.length) {
        listEl.innerHTML = '';
        var empty = $('#cart-empty'); if (empty) empty.style.display = '';
        var full = $('#cart-full'); if (full) full.style.display = 'none';
      } else {
        var empty2 = $('#cart-empty'); if (empty2) empty2.style.display = 'none';
        var full2 = $('#cart-full'); if (full2) full2.style.display = '';
        listEl.innerHTML = cart.map(cartRowHTML).join('');
        var s = $('#cart-subtotal'); if (s) s.textContent = fmt(cartTotal());
        var tn = $('#cart-count-line');
        if (tn) tn.textContent = cartCount() + ' tank' + (cartCount() === 1 ? '' : 's') + ' · ' + cart.length + ' line' + (cart.length === 1 ? '' : 's');
        var grand = $('#cart-total'); if (grand) grand.textContent = fmt(cartTotal());
      }
    }
    // checkout summary
    var coList = $('#co-sum-items');
    if (coList) {
      if (cart.length) {
        coList.innerHTML = cart.map(function (c) {
          var p = prodById(c.id); if (!p) return '';
          return '<div class="co-sum-item"><span>' + c.q + ' × ' + esc(nameOf(p)) + '</span><span>' + fmt(p.price * c.q) + '</span></div>';
        }).join('') + '<div class="co-sum-item" style="border-top:1px dashed var(--line);margin-top:8px;padding-top:12px"><span><strong>Total</strong></span><span style="color:var(--red)">' + fmt(cartTotal()) + '</span></div>';
      } else {
        coList.innerHTML = '<p style="color:var(--mut);font-size:0.86rem">Your cart is empty. <a href="shop.html">Browse tanks</a> to add sizes.</p>';
      }
    }
  }
  renderCartTargets();

  // order buttons
  $$('[data-order-wa]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); openOrder(); });
  });

  // clear cart
  $$('[data-clear-cart]').forEach(function (b) {
    b.addEventListener('click', function () {
      cart = []; saveCart(); updateBadge(); renderCartTargets();
      toast('Cart cleared');
    });
  });

  /* ---------- Formspree order email ----------
     POSTs the order to the Formspree endpoint in CONFIG. The email
     arrives labelled 'From Roto-Tanks' (_subject) with the order
     reference, customer details and every line item. */
  function sendOrderToFormspree(o) {
    return new Promise(function (resolve) {
      if (!CONFIG.formspree) { resolve({ sent: false }); return; }
      try {
        var fd = new FormData();
        fd.append('_subject', 'From Roto-Tanks');

        fd.append('Order Reference', o.ref);
        fd.append('Order Date', o.dateFormatted);
        fd.append('Customer Name', o.name);
        fd.append('Phone Number', o.phone);
        if (o.town) fd.append('Town / County', o.town);
        fd.append('Delivery Address', o.address);
        if (o.email) fd.append('Email', o.email);
        if (o.date) fd.append('Preferred Delivery Date', o.date);
        if (o.notes) fd.append('Notes', o.notes);

        fd.append('--- ORDER ITEMS ---', 'Details below');
        o.items.forEach(function (it, i) {
          var n = i + 1;
          fd.append('Item ' + n + ' (Tank / Size)', it.name + ' / ' + it.spec);
          fd.append('Item ' + n + ' Quantity', it.qty);
          fd.append('Item ' + n + ' Unit Price', fmt(it.price));
          fd.append('Item ' + n + ' Line Total', fmt(it.price * it.qty));
        });
        fd.append('--- ORDER TOTAL ---', fmt(o.total));

        var lines = ['Order ' + o.ref + '  ' + o.dateFormatted, '',
          'Customer: ' + o.name,
          'Phone: ' + o.phone,
          'Delivery to: ' + o.address + (o.town ? ', ' + o.town : ''), '',
          'Items:'];
        o.items.forEach(function (it, i) {
          lines.push((i + 1) + '. ' + it.name + ' (' + it.spec + ') x ' + it.qty + ' = ' + fmt(it.price * it.qty));
        });
        lines.push('', 'TOTAL: ' + fmt(o.total));
        if (o.date) lines.push('Preferred delivery: ' + o.date);
        if (o.notes) lines.push('', 'Notes: ' + o.notes);
        fd.append('Full Order Summary (plain text)', lines.join('\n'));

        fetch(CONFIG.formspree, {
          method: 'POST',
          body: fd,
          headers: { 'Accept': 'application/json' }
        }).then(function (r) { resolve({ sent: r.ok }); })
          .catch(function (e) { console.warn('Formspree submission failed:', e); resolve({ sent: false }); });
      } catch (e) {
        console.warn('Formspree submission failed:', e);
        resolve({ sent: false });
      }
    });
  }

  /* ---------- checkout ---------- */
  var coForm = $('#co-form');
  if (coForm) {
    coForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      function val(id) {
        var input = $('#' + id);
        var field = input.closest('.field');
        if (!input.value.trim()) { field.classList.add('invalid'); ok = false; return ''; }
        field.classList.remove('invalid');
        return input.value.trim();
      }
      var name = val('co-name');
      var phone = val('co-phone');
      var addr = val('co-address');
      var town = val('co-town');
      var email = ($('#co-email') || {}).value || '';
      var date = ($('#co-date') || {}).value || '';
      var notes = ($('#co-notes') || {}).value || '';
      if (!ok || !cart.length) { toast(cart.length ? 'Please fill the highlighted fields' : 'Your cart is empty'); return; }

      var ref = 'RT-' + String(Date.now()).slice(-6);
      var items = [];
      cart.forEach(function (c) {
        var p = prodById(c.id); if (!p) return;
        items.push({ name: nameOf(p), spec: dimsOf(p), qty: c.q, price: p.price });
      });
      var order = {
        ref: ref,
        dateFormatted: new Date().toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' }),
        name: name, phone: phone, address: addr, town: town,
        email: email, date: date, notes: notes,
        items: items, total: cartTotal()
      };

      var btn = $('#co-submit');
      if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Order...'; }

      sendOrderToFormspree(order).then(function (res) {
        if (res.sent) {
          $('#co-form-wrap').style.display = 'none';
          var success = $('#co-success');
          success.style.display = '';
          $('#co-ref').textContent = ref;
          var waBtn = $('#co-wa-confirm');
          waBtn.setAttribute('href', waHref('Hello ' + CONFIG.brandName + '! I just placed order ' + ref + ' on your website. Please confirm availability, delivery fee and payment.'));
          toast('Order sent');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Place Order'; }
          toast('Could not send the order. Please check your connection and try again');
        }
      });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var io = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
    }
    $$('.reveal:not(.in)').forEach(function (el) { io.observe(el); });
  }
  observeReveals();

  /* ---------- content protection (deterrent) ---------- */
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if (e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (k === 'i' || k === 'j' || k === 'c' || k === 'k')) ||
        (e.ctrlKey && k === 'u') ||
        (e.metaKey && e.altKey && (k === 'i' || k === 'j' || k === 'c'))) {
      e.preventDefault();
      toast('Content is protected');
      return false;
    }
  });

  /* ---------- footer year ---------- */
  var yr = $('#year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- smooth anchors ---------- */
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 84, behavior: 'smooth' });
    });
  });

  bindContacts();
  updateBadge();
})();
