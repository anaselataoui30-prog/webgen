let STORE = null;
let CART = [];
let ACTIVE_CAT = "ALL";

// Built-in UI dictionaries + full custom override support for ANY language
const BUILTIN_I18N = {
  fr: {
    dir: "ltr",
    search: "Rechercher...",
    cart: "Panier",
    all: "Tout",
    add: "+ Ajouter",
    empty: "Aucun produit trouvé.",
    emptyCart: "Votre panier est vide.",
    yourCart: "Votre Panier",
    checkoutHeading: "Informations de livraison (COD)",
    namePh: "Nom complet",
    phonePh: "Téléphone",
    cityPh: "Ville",
    addressPh: "Adresse / Quartier (Optionnel)",
    subtotal: "Sous-total",
    shipping: "Livraison",
    free: "Gratuite",
    total: "Total",
    orderBtn: "💬 Commander sur WhatsApp",
    waGreeting: "Bonjour, je souhaite passer une commande :"
  },
  en: {
    dir: "ltr",
    search: "Search products...",
    cart: "Cart",
    all: "All",
    add: "+ Add",
    empty: "No products found.",
    emptyCart: "Your cart is empty.",
    yourCart: "Your Cart",
    checkoutHeading: "Delivery Information (COD)",
    namePh: "Full Name",
    phonePh: "Phone Number",
    cityPh: "City",
    addressPh: "Address / Neighborhood (Optional)",
    subtotal: "Subtotal",
    shipping: "Shipping",
    free: "Free",
    total: "Total",
    orderBtn: "💬 Order via WhatsApp",
    waGreeting: "Hello, I would like to place an order:"
  },
  ar: {
    dir: "rtl",
    search: "ابحث عن منتج...",
    cart: "السلة",
    all: "الكل",
    add: "+ أضف للسلة",
    empty: "لم يتم العثور على منتجات.",
    emptyCart: "سلة التسوق فارغة.",
    yourCart: "سلة التسوق",
    checkoutHeading: "معلومات التوصيل (الدفع عند الاستلام)",
    namePh: "الاسم الكامل",
    phonePh: "رقم الهاتف",
    cityPh: "المدينة",
    addressPh: "العنوان / الحي (اختياري)",
    subtotal: "المجموع الفرعي",
    shipping: "التوصيل",
    free: "مجاني",
    total: "المجموع الإجمالي",
    orderBtn: "💬 اطلب عبر واتساب",
    waGreeting: "مرحباً، أود تأكيد الطلب التالي:"
  },
  es: {
    dir: "ltr",
    search: "Buscar productos...",
    cart: "Carrito",
    all: "Todos",
    add: "+ Añadir",
    empty: "No se encontraron productos.",
    emptyCart: "Tu carrito está vacío.",
    yourCart: "Tu Carrito",
    checkoutHeading: "Datos de envío (Contra reembolso)",
    namePh: "Nombre completo",
    phonePh: "Teléfono",
    cityPh: "Ciudad",
    addressPh: "Dirección / Barrio (Opcional)",
    subtotal: "Subtotal",
    shipping: "Envío",
    free: "Gratis",
    total: "Total",
    orderBtn: "💬 Pedir por WhatsApp",
    waGreeting: "Hola, me gustaría hacer un pedido:"
  }
};

function getLabels() {
  const langCode = (STORE.language || "fr").toLowerCase();
  const base = BUILTIN_I18N[langCode] || BUILTIN_I18N.en;
  return { ...base, ...(STORE.labels || {}) };
}

function formatMoney(amount) {
  const num = Number(amount || 0);
  const currency = STORE.currency || "MAD";
  return STORE.currencyPosition === "before"
    ? `${currency}${num}`
    : `${num} ${currency}`;
}

function applyThemeAndLabels() {
  const labels = getLabels();
  const dir = STORE.direction || labels.dir || "ltr";
  document.documentElement.lang = STORE.language || "fr";
  document.documentElement.dir = dir;

  if (STORE.themeMode === "light") {
    document.body.classList.add("theme-light");
  } else {
    document.body.classList.remove("theme-light");
  }

  if (STORE.primaryColor) {
    document.documentElement.style.setProperty("--primary", STORE.primaryColor);
  }

  document.getElementById("docTitle").textContent = STORE.storeName;
  document.getElementById("storeName").textContent = STORE.storeName;
  document.getElementById("footerStoreName").textContent = STORE.storeName;
  document.getElementById("storeMonogram").textContent = STORE.storeName
    .slice(0, 2)
    .toUpperCase();

  if (STORE.logoUrl) {
    const img = document.getElementById("storeLogoImg");
    img.src = STORE.logoUrl;
    img.classList.remove("hidden");
    document.getElementById("storeMonogram").classList.add("hidden");
  }

  const ann = document.getElementById("announcementBar");
  if (STORE.announcement) {
    ann.textContent = STORE.announcement;
    ann.classList.remove("hidden");
  } else {
    ann.classList.add("hidden");
  }

  document.getElementById("heroTag").textContent = STORE.heroTag || "";
  document.getElementById("heroTitle").textContent = STORE.heroTitle || STORE.storeName;
  document.getElementById("heroSubtitle").textContent = STORE.heroSubtitle || "";
  document.getElementById("heroCta").textContent = STORE.heroCta || labels.all;
  document.getElementById("catalogHeading").textContent = STORE.catalogHeading || labels.all;
  document.getElementById("footerNote").textContent = STORE.footerNote || "";

  if (STORE.heroImageUrl) {
    const hImg = document.getElementById("heroImage");
    hImg.src = STORE.heroImageUrl;
    hImg.classList.remove("hidden");
    document.getElementById("heroPlaceholder").classList.add("hidden");
  } else {
    document.getElementById("heroPlaceholderText").textContent = STORE.storeName;
  }

  // Lead-gen footer credit (can be toggled off for paid clients!)
  const creditWrap = document.getElementById("poweredByWrap");
  if (STORE.showAgencyCredit === false) {
    creditWrap.classList.add("hidden");
  } else {
    const link = document.getElementById("poweredByLink");
    link.textContent = STORE.agencyCreditText || "Powered by Anas For Tech";
    link.href = STORE.agencyCreditUrl || "https://anasfortech.anas-tech.workers.dev";
  }

  // UI Translations
  document.getElementById("searchInput").placeholder = labels.search;
  document.getElementById("cartBtnLabel").textContent = labels.cart;
  document.getElementById("emptyState").textContent = labels.empty;
  document.getElementById("drawerTitle").textContent = labels.yourCart;
  document.getElementById("checkoutHeading").textContent = labels.checkoutHeading;
  document.getElementById("custName").placeholder = labels.namePh;
  document.getElementById("custPhone").placeholder = labels.phonePh;
  document.getElementById("custCity").placeholder = labels.cityPh;
  document.getElementById("custAddress").placeholder = labels.addressPh;
  document.getElementById("subtotalLabel").textContent = labels.subtotal;
  document.getElementById("shippingLabel").textContent = labels.shipping;
  document.getElementById("totalLabel").textContent = labels.total;
  document.getElementById("whatsappSubmitBtn").textContent = labels.orderBtn;
}

function renderCategories() {
  const labels = getLabels();
  const cats = ["ALL", ...new Set((STORE.products || []).map((p) => p.category).filter(Boolean))];
  const wrap = document.getElementById("categoryPills");
  wrap.innerHTML = cats
    .map(
      (cat) => `
      <button class="cat-pill ${ACTIVE_CAT === cat ? "active" : ""}" data-cat="${cat}">
        ${cat === "ALL" ? labels.all : cat}
      </button>`
    )
    .join("");

  wrap.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      ACTIVE_CAT = btn.dataset.cat;
      renderCategories();
      renderProducts();
    });
  });
}

function renderProducts() {
  const labels = getLabels();
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const items = (STORE.products || []).filter((p) => {
    const matchCat = ACTIVE_CAT === "ALL" || p.category === ACTIVE_CAT;
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const grid = document.getElementById("productGrid");
  const empty = document.getElementById("emptyState");

  if (!items.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  grid.innerHTML = items
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-img-wrap">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
          <img src="${p.imageUrl || "https://placehold.co/600x600/1e293b/f8fafc?text=Product"}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="product-body">
          <div class="product-cat">${p.category || ""}</div>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.description || ""}</p>
          <div class="product-footer">
            <div class="price-wrap">
              <span class="price-now">${formatMoney(p.price)}</span>
              ${p.oldPrice ? `<span class="price-old">${formatMoney(p.oldPrice)}</span>` : ""}
            </div>
            <button class="btn-add" data-id="${p.id}">${labels.add}</button>
          </div>
        </div>
      </article>`
    )
    .join("");

  grid.querySelectorAll(".btn-add").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.id));
  });
}

function addToCart(productId) {
  const prod = (STORE.products || []).find((p) => String(p.id) === String(productId));
  if (!prod) return;
  const existing = CART.find((c) => String(c.id) === String(productId));
  if (existing) {
    existing.qty += 1;
  } else {
    CART.push({ ...prod, qty: 1 });
  }
  renderCart();
  openCart();
}

function updateQty(productId, delta) {
  const idx = CART.findIndex((c) => String(c.id) === String(productId));
  if (idx === -1) return;
  CART[idx].qty += delta;
  if (CART[idx].qty <= 0) {
    CART.splice(idx, 1);
  }
  renderCart();
}

function renderCart() {
  const labels = getLabels();
  const count = CART.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = count;

  const wrap = document.getElementById("cartItemsWrap");
  if (!CART.length) {
    wrap.innerHTML = `<p class="empty-state">${labels.emptyCart}</p>`;
  } else {
    wrap.innerHTML = CART.map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>${formatMoney(item.price * item.qty)}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-act="dec" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-act="inc" data-id="${item.id}">+</button>
        </div>
      </div>`
    ).join("");

    wrap.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateQty(btn.dataset.id, btn.dataset.act === "inc" ? 1 : -1);
      });
    });
  }

  const subtotal = CART.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);
  const shipping = CART.length ? Number(STORE.shippingCost || 0) : 0;
  const total = subtotal + shipping;

  document.getElementById("subtotalVal").textContent = formatMoney(subtotal);
  document.getElementById("shippingVal").textContent =
    shipping === 0 ? labels.free : formatMoney(shipping);
  document.getElementById("totalVal").textContent = formatMoney(total);
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartBackdrop").classList.remove("hidden");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartBackdrop").classList.add("hidden");
}

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
document.getElementById("cartBackdrop").addEventListener("click", closeCart);
document.getElementById("searchInput").addEventListener("input", renderProducts);

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!CART.length) return;

  const labels = getLabels();
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const address = document.getElementById("custAddress").value.trim();

  const subtotal = CART.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);
  const shipping = Number(STORE.shippingCost || 0);
  const total = subtotal + shipping;

  const lines = [
    `${labels.waGreeting}`,
    `*${STORE.storeName}*`,
    "",
    ...CART.map((i) => `• ${i.qty}x ${i.name} — ${formatMoney(i.price * i.qty)}`),
    "",
    `*${labels.shipping}:* ${shipping === 0 ? labels.free : formatMoney(shipping)}`,
    `*${labels.total}:* ${formatMoney(total)}`,
    "",
    `👤 *${labels.namePh}:* ${name}`,
    `📞 *${labels.phonePh}:* ${phone}`,
    `📍 *${labels.cityPh}:* ${city}${address ? ` (${address})` : ""}`
  ];

  const cleanWa = String(STORE.whatsappNumber || "").replace(/[^0-9]/g, "");
  const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(waUrl, "_blank", "noopener");
});

async function bootstrapStore() {
  // Supports live preview injection from Builder via postMessage OR static store.json
  window.addEventListener("message", (event) => {
    if (event.data && event.data.type === "PREVIEW_STORE_CONFIG") {
      STORE = event.data.payload;
      ACTIVE_CAT = "ALL";
      applyThemeAndLabels();
      renderCategories();
      renderProducts();
      renderCart();
    }
  });

  try {
    const res = await fetch("store.json?v=" + Date.now());
    STORE = await res.json();
    applyThemeAndLabels();
    renderCategories();
    renderProducts();
    renderCart();
  } catch (err) {
    console.error("Failed to load store.json", err);
  }
}

bootstrapStore();
