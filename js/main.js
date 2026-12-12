/* ============================================
   MAIN LINE BOUNCE - SYSTÈME COMPLET
   ============================================ */

const CART_KEY = 'mlb_cart';
const MAX_QTY = 100; // Quantité maximum par article

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ============================================
   PANIER - Lecture / écriture localStorage
   ============================================ */
function getCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(raw)) return [];
    return raw
      .filter(item => item && typeof item === 'object')
      .map(item => ({
        id: String(item.id == null ? '' : item.id).slice(0, 140),
        name: String(item.name == null ? '' : item.name).slice(0, 120),
        price: Number.isFinite(Number(item.price)) && Number(item.price) >= 0
          ? Number(item.price)
          : 0,
        image: String(item.image == null ? '' : item.image).slice(0, 500),
        qty: Math.min(MAX_QTY, Math.max(1, parseInt(item.qty, 10) || 1))
      }))
      .filter(item => item.id);
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

/* ---- Ajouter un produit ---- */
function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty = Math.min(MAX_QTY, existing.qty + 1);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }
  saveCart(cart);
}

/* ---- Modifier la quantité (boutons + / −) ---- */
function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  if (item.qty > MAX_QTY) item.qty = MAX_QTY;
  saveCart(cart);
  renderCartPage();
}

/* ---- 🔑 NOUVEAU : Définir la quantité directement (saisie clavier) ---- */
function setQty(id, value) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;

  let qty = parseInt(value, 10);

  // Si vide ou invalide → on remet à 1
  if (isNaN(qty) || qty < 1) qty = 1;
  if (qty > MAX_QTY) qty = MAX_QTY;

  item.qty = qty;
  saveCart(cart);
  renderCartPage();
}

/* ---- Supprimer un produit ---- */
function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  renderCartPage();
}

/* ---- Vider le panier ---- */
function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
  renderCartPage();
}

/* ---- Compteur total d'articles ---- */
function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

/* ---- Mettre à jour le badge dans le header ---- */
function updateCartBadge() {
  const badge = document.querySelector('.cart-badge');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
}

/* ---- Feedback visuel "Ajouté ✓" ---- */
function showAddedFeedback(btn) {
  if (!btn || btn.dataset.feedback === '1') return;

  const original = btn.textContent;
  btn.dataset.feedback = '1';
  btn.setAttribute('aria-disabled', 'true');
  btn.textContent = 'Added to cart ✓';

  setTimeout(function () {
    btn.textContent = original;
    btn.removeAttribute('aria-disabled');
    delete btn.dataset.feedback;
  }, 1500);
}

/* ---- Ajout au panier depuis un bouton ---- */
function addToCartFromButton(btn) {
  if (!btn || btn.dataset.feedback === '1') return;

  const price = parseFloat(btn.dataset.price);
  addToCart({
    id:    btn.dataset.id,
    name:  btn.dataset.name,
    price: Number.isFinite(price) ? price : 0,
    image: btn.dataset.image
  });
  showAddedFeedback(btn);

  /* Pas d'upsell quand on ajoute déjà un add-on. */
  if (btn.dataset.page === 'addons') return;
  openAddonUpsell({ page: btn.dataset.page || '' });
}

/* ---- Gestion des boutons "Add to cart" ---- */
function initAddButtons() {
  document.querySelectorAll('[data-add-to-cart]').forEach(function (btn) {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      addToCartFromButton(btn);
    });
  });
}

/* ============================================
   POPUP "COMPLETE YOUR PARTY"
   ============================================ */
const UPSELL_CONTENT_API = '/.netlify/functions/site-content';
let upsellContentPromise = null;
let upsellModal = null;
let upsellLastFocus = null;
let upsellToastTimer = null;

function upsellMoney(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return '';
  return '$' + (Math.round(n * 100) / 100).toString().replace(/\.00$/, '');
}

function upsellImageSrc(value) {
  const src = String(value == null ? '' : value).trim();
  if (!src || /^(javascript|data|vbscript):/i.test(src)) {
    return 'images/placeholder.svg';
  }
  return src;
}

/* Réutilise le contenu déjà chargé par content.js, sinon charge l'API. */
function loadUpsellContent() {
  if (typeof loadSiteContent === 'function') {
    return loadSiteContent();
  }

  if (!upsellContentPromise) {
    upsellContentPromise = fetch(UPSELL_CONTENT_API, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .catch(function () {
        return null;
      });
  }

  return upsellContentPromise;
}

function upsellAddonsFromContent(content) {
  if (!content || !Array.isArray(content.products)) return [];

  return content.products
    .filter(function (product) {
      return product && product.page === 'addons' && product.available !== false;
    })
    .slice()
    .sort(function (a, b) {
      return (Number(a.position) || 0) - (Number(b.position) || 0) ||
        String(a.name || '').localeCompare(String(b.name || ''));
    });
}

function ensureCartToast() {
  let toast = document.getElementById('cartToast');
  if (toast) return toast;

  toast = document.createElement('div');
  toast.id = 'cartToast';
  toast.className = 'cart-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  return toast;
}

function showCartToast(message) {
  const toast = ensureCartToast();
  toast.textContent = message;
  toast.classList.add('is-visible');

  if (upsellToastTimer) clearTimeout(upsellToastTimer);
  upsellToastTimer = setTimeout(function () {
    toast.classList.remove('is-visible');
  }, 2200);
}

function upsellFocusableItems() {
  if (!upsellModal) return [];
  return Array.prototype.slice.call(
    upsellModal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')
  ).filter(function (el) {
    return el.offsetParent !== null;
  });
}

function updateUpsellSelection() {
  if (!upsellModal) return;

  const checkboxes = upsellModal.querySelectorAll('input[name="upsell-addon"]');
  let count = 0;

  checkboxes.forEach(function (checkbox) {
    const label = checkbox.closest('.upsell-item');
    if (label) label.classList.toggle('is-selected', checkbox.checked);
    if (checkbox.checked) count += 1;
  });

  const submit = upsellModal.querySelector('#upsellSubmit');
  if (submit) {
    submit.disabled = count === 0;
    submit.textContent = count === 0 ? 'Add selected' : 'Add selected (' + count + ')';
  }
}

function closeAddonUpsell() {
  if (!upsellModal) return;

  upsellModal.classList.remove('is-open');
  upsellModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('upsell-open');

  if (upsellLastFocus && typeof upsellLastFocus.focus === 'function') {
    upsellLastFocus.focus();
  }
  upsellLastFocus = null;
}

function submitAddonUpsell() {
  if (!upsellModal) return;

  const checked = Array.prototype.slice.call(
    upsellModal.querySelectorAll('input[name="upsell-addon"]:checked')
  );

  checked.forEach(function (input) {
    const price = parseFloat(input.dataset.price);
    addToCart({
      id: input.dataset.id,
      name: input.dataset.name,
      price: Number.isFinite(price) ? price : 0,
      image: input.dataset.image
    });
  });

  const count = checked.length;
  closeAddonUpsell();

  if (count === 1) {
    showCartToast('Add-on added to your cart');
  } else if (count > 1) {
    showCartToast(count + ' add-ons added to your cart');
  }
}

function handleUpsellKeydown(event) {
  if (!upsellModal || !upsellModal.classList.contains('is-open')) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    closeAddonUpsell();
    return;
  }

  if (event.key !== 'Tab') return;

  const items = upsellFocusableItems();
  if (!items.length) return;

  const first = items[0];
  const last = items[items.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function ensureAddonUpsell() {
  if (upsellModal) return upsellModal;

  upsellModal = document.createElement('div');
  upsellModal.id = 'addonUpsell';
  upsellModal.className = 'upsell-overlay';
  upsellModal.setAttribute('aria-hidden', 'true');
  upsellModal.innerHTML =
    '<div class="upsell-dialog" role="dialog" aria-modal="true" aria-labelledby="upsellTitle">' +
      '<button type="button" class="upsell-close" data-upsell-close aria-label="Close">&times;</button>' +
      '<div class="upsell-header">' +
        '<span class="upsell-kicker">One more thing</span>' +
        '<h2 id="upsellTitle">Complete your party</h2>' +
        '<p>Add extras to your order. Select as many as you like.</p>' +
      '</div>' +
      '<div class="upsell-body">' +
        '<div class="upsell-list" id="upsellList"></div>' +
      '</div>' +
      '<div class="upsell-footer">' +
        '<a class="upsell-link" href="add-ons.html">See all add-ons <span aria-hidden="true">&rarr;</span></a>' +
        '<div class="upsell-actions">' +
          '<button type="button" class="btn btn-pink upsell-submit" id="upsellSubmit" disabled>Add selected</button>' +
          '<button type="button" class="upsell-decline" data-upsell-close>No thanks, maybe later</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  document.body.appendChild(upsellModal);

  upsellModal.addEventListener('click', function (event) {
    if (event.target === upsellModal || event.target.closest('[data-upsell-close]')) {
      closeAddonUpsell();
    }
  });

  upsellModal.addEventListener('change', function (event) {
    if (event.target.matches('input[name="upsell-addon"]')) {
      updateUpsellSelection();
    }
  });

  upsellModal.querySelector('#upsellSubmit').addEventListener('click', submitAddonUpsell);
  document.addEventListener('keydown', handleUpsellKeydown);

  return upsellModal;
}

function renderUpsellAddons(addons) {
  const list = upsellModal.querySelector('#upsellList');
  if (!list) return;

  list.innerHTML = addons.map(function (addon) {
    const price = Number(addon.price);
    const hasPrice = Number.isFinite(price) && price > 0;
    const image = escapeHtml(upsellImageSrc(addon.image));
    const name = escapeHtml(addon.name || 'Add-on');
    const description = escapeHtml(addon.shortDesc || '');

    if (!hasPrice) {
      return (
        '<div class="upsell-item upsell-item--call">' +
          '<span class="upsell-media"><img src="' + image + '" alt="' + name + '" loading="lazy" /></span>' +
          '<span class="upsell-info">' +
            '<strong>' + name + '</strong>' +
            (description ? '<span class="upsell-desc">' + description + '</span>' : '') +
            '<span class="upsell-price">Call for price</span>' +
          '</span>' +
          '<a class="upsell-call" href="tel:2674053125">Call</a>' +
        '</div>'
      );
    }

    return (
      '<label class="upsell-item">' +
        '<input type="checkbox" name="upsell-addon"' +
          ' value="' + escapeHtml(addon.id) + '"' +
          ' data-id="' + escapeHtml(addon.id) + '"' +
          ' data-name="' + name + '"' +
          ' data-price="' + escapeHtml(addon.price) + '"' +
          ' data-image="' + image + '" />' +
        '<span class="upsell-media"><img src="' + image + '" alt="' + name + '" loading="lazy" /></span>' +
        '<span class="upsell-info">' +
          '<strong>' + name + '</strong>' +
          (description ? '<span class="upsell-desc">' + description + '</span>' : '') +
          '<span class="upsell-price">' + escapeHtml(upsellMoney(addon.price)) + '</span>' +
        '</span>' +
        '<span class="upsell-check" aria-hidden="true"></span>' +
      '</label>'
    );
  }).join('');

  updateUpsellSelection();
}

async function openAddonUpsell(context) {
  if (context && context.page === 'addons') return;

  const content = await loadUpsellContent();
  const addons = upsellAddonsFromContent(content);
  if (!addons.length) return;

  ensureAddonUpsell();
  renderUpsellAddons(addons);

  upsellLastFocus = document.activeElement;
  upsellModal.classList.add('is-open');
  upsellModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('upsell-open');

  const first = upsellModal.querySelector('input[name="upsell-addon"]') ||
    upsellModal.querySelector('.upsell-close');
  if (first) first.focus();
}

/* ---- Rendu de la page panier ---- */
function renderCartPage() {
  const list = document.querySelector('.cart-list');
  if (!list) return;

  const empty   = document.querySelector('.cart-empty');
  const summary = document.querySelector('.cart-summary');
  const cart    = getCart();

  if (cart.length === 0) {
    list.innerHTML = '';
    if (empty)   empty.style.display = 'block';
    if (summary) summary.style.display = 'none';
    return;
  }

  if (empty)   empty.style.display = 'none';
  if (summary) summary.style.display = 'block';

  list.innerHTML = cart.map(function (item) {
    const price = Number(item.price) || 0;
    const lineTotal = (price * item.qty).toFixed(0);
    const safeName = escapeHtml(item.name);
    const safeImage = escapeHtml(item.image);
    const safeId = escapeHtml(item.id);
    return `
      <div class="cart-item product-card">
        <div class="product-image cart-item-img">
          <img src="${safeImage}" alt="${safeName}" />
        </div>
        <div class="cart-item-info">
          <h3>${safeName}</h3>
          <span class="price-tag">$${price}</span>
          <div class="cart-qty">
            <button class="btn btn-outline btn-sm" data-action="decrease" data-item-id="${safeId}">−</button>
            <input
              type="number"
              class="cart-qty-input"
              value="${item.qty}"
              min="1"
              max="${MAX_QTY}"
              data-item-id="${safeId}"
            />
            <button class="btn btn-outline btn-sm" data-action="increase" data-item-id="${safeId}">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <span class="cart-line-total">$${lineTotal}</span>
          <button class="cart-remove" data-action="remove" data-item-id="${safeId}">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  // ✅ Ajouter les event listeners de façon sécurisée
  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const itemId = this.dataset.itemId;
      const action = this.dataset.action;
      if (action === 'decrease') changeQty(itemId, -1);
      if (action === 'increase') changeQty(itemId, 1);
      if (action === 'remove') removeFromCart(itemId);
    });
  });

  document.querySelectorAll('.cart-qty-input').forEach(input => {
    input.addEventListener('change', function() {
      setQty(this.dataset.itemId, this.value);
    });
  });

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const totalEl = document.querySelector('.cart-total-amount');
  if (totalEl) totalEl.textContent = '$' + total.toFixed(0);
}

/* ============================================
   FAQ ACCORDÉON
   ============================================ */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const toggleIcon = item.querySelector('.faq-toggle-icon');

    if (!question) return;

    question.addEventListener('click', function() {
      const isOpen = item.classList.contains('active');

      faqItems.forEach(other => {
        other.classList.remove('active');
        const icon = other.querySelector('.faq-toggle-icon');
        if (icon) icon.textContent = '+';
      });

      if (!isOpen) {
        item.classList.add('active');
        toggleIcon.textContent = '−';
      }
    });
  });
}

/* ===== HAMBURGER MENU ===== */
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.main-nav');
  const overlay = document.querySelector('.nav-overlay');

  if (!hamburger || !nav) {
    console.error('❌ Hamburger ou nav not found');
    return;
  }

  hamburger.addEventListener('click', function(e) {
    e.stopPropagation();
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
    if (overlay) overlay.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active'));
  });

  if (overlay) {
    overlay.addEventListener('click', function() {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
      overlay.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  }

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
      if (overlay) overlay.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ===== COUNTDOWN TIMER ===== */
function initCountdown() {
  const countdownEl = document.getElementById('countdown');
  if (!countdownEl) return;

  function updateCountdown() {
    const now = new Date();
    const targetDate = new Date();
    targetDate.setHours(23, 59, 59, 999);

    const diff = targetDate - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    countdownEl.textContent = `${hours}h ${minutes}m ${seconds}s`;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ===== PARTY PACKAGE COMBO (AVEC IMAGE DYNAMIQUE) ===== */
function initPartyPackage() {
  const radioButtons = document.querySelectorAll('input[name="inflatable-choice"]');
  const inflatableImage = document.getElementById('inflatable-image');
  const addPartyBtn = document.getElementById('btn-add-party-package');

  if (!radioButtons.length || !inflatableImage || !addPartyBtn) return;

  // Change l'image quand on change de choix
  radioButtons.forEach(radio => {
    radio.addEventListener('change', function() {
      const imageUrl = this.getAttribute('data-image');
      inflatableImage.src = imageUrl;
      inflatableImage.style.transition = 'opacity 0.3s ease';
      inflatableImage.style.opacity = '0.7';
      setTimeout(() => {
        inflatableImage.style.opacity = '1';
      }, 150);
    });
  });

  // Ajoute au panier avec la BONNE IMAGE
  addPartyBtn.addEventListener('click', function(e) {
    e.preventDefault();
    if (this.dataset.feedback === '1') return;
    
    const selectedInflatable = document.querySelector('input[name="inflatable-choice"]:checked').value;
    const selectedRadio = document.querySelector('input[name="inflatable-choice"]:checked');
    const inflatableName = selectedInflatable === 'magic-castle' ? 'Magic Castle' : 'Super Hero Duo Combo';
    const selectedImage = selectedRadio.getAttribute('data-image'); // L'IMAGE CORRECTE!
    
    addToCart({
      id: 'party-package::' + selectedInflatable,
      name: `Party Package - ${inflatableName}`,
      price: 550,
      image: selectedImage  // ✅ IMAGE CORRECTE
    });
    
    showAddedFeedback(this);
    openAddonUpsell({ page: this.dataset.page || 'inflatables' });
  });
}

/* ---- Initialisation UNIQUE ---- */
document.addEventListener('DOMContentLoaded', function () {
  updateCartBadge();
  initAddButtons();
  renderCartPage();
  initFAQ();
  initHamburger();
  initCountdown();
  initPartyPackage();

  var clearCartBtn = document.getElementById("clearCartBtn");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", clearCart);
  }
});