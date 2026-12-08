const state = {
  storeName: "Atlas Coffee Gear",
  whatsappNumber: "212600000000",
  language: "fr",
  direction: "ltr",
  themeMode: "dark",
  primaryColor: "#10b981",
  currency: "MAD",
  currencyPosition: "after",
  shippingCost: 0,
  logoUrl: "",
  heroImageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
  announcement: "Livraison gratuite partout au Maroc • Paiement à la livraison (COD)",
  heroTag: "Édition Limitée",
  heroTitle: "Préparez un café d'exception à la maison",
  heroSubtitle: "Machines espresso portables et accessoires barista sélectionnés pour les amateurs de café.",
  heroCta: "Voir le catalogue",
  catalogHeading: "Nos Produits",
  footerNote: "Paiement à la livraison • Service client WhatsApp 7j/7",
  showAgencyCredit: true,
  agencyCreditText: "Powered by Anas For Tech",
  agencyCreditUrl: "https://anasfortech.anas-tech.workers.dev",
  labels: {},
  products: [
    {
      id: "p1",
      name: "Mini Machine Espresso Portable",
      category: "Machines",
      price: 449,
      oldPrice: 599,
      badge: "Best-Seller",
      imageUrl: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=700&q=80",
      description: "Extraction haute pression compatible capsules et café moulu."
    },
    {
      id: "p2",
      name: "Moulin à Café Manuel Acier",
      category: "Accessoires",
      price: 189,
      oldPrice: 249,
      badge: "-24%",
      imageUrl: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=80",
      description: "Meules coniques en acier inoxydable avec réglage précis."
    }
  ]
};

const previewFrame = document.getElementById("storePreviewFrame");

function syncPreview() {
  if (previewFrame && previewFrame.contentWindow) {
    previewFrame.contentWindow.postMessage(
      { type: "PREVIEW_STORE_CONFIG", payload: JSON.parse(JSON.stringify(state)) },
      "*"
    );
  }
}

function bindField(id, key, transform = (v) => v) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("input", () => {
    state[key] = transform(el.type === "checkbox" ? el.checked : el.value);
    if (key === "language" && el.value === "ar") {
      state.direction = "rtl";
      document.getElementById("cfgDirection").value = "rtl";
    } else if (key === "language" && ["fr", "en", "es"].includes(el.value)) {
      state.direction = "ltr";
      document.getElementById("cfgDirection").value = "ltr";
    }
    syncPreview();
  });
}

bindField("cfgStoreName", "storeName");
bindField("cfgWhatsapp", "whatsappNumber");
bindField("cfgLanguage", "language");
bindField("cfgDirection", "direction");
bindField("cfgThemeMode", "themeMode");
bindField("cfgPrimaryColor", "primaryColor");
bindField("cfgCurrency", "currency");
bindField("cfgShipping", "shippingCost", Number);
bindField("cfgLogoUrl", "logoUrl");
bindField("cfgHeroImageUrl", "heroImageUrl");
bindField("cfgAnnouncement", "announcement");
bindField("cfgHeroTag", "heroTag");
bindField("cfgHeroTitle", "heroTitle");
bindField("cfgHeroSubtitle", "heroSubtitle");
bindField("cfgHeroCta", "heroCta");
bindField("cfgCatalogHeading", "catalogHeading");
bindField("cfgFooterNote", "footerNote");
bindField("cfgShowCredit", "showAgencyCredit");
bindField("cfgCreditText", "agencyCreditText");
bindField("cfgCreditUrl", "agencyCreditUrl");

// Custom language overrides
[
  ["lblCart", "cart"],
  ["lblAll", "all"],
  ["lblAdd", "add"],
  ["lblOrderBtn", "orderBtn"]
].forEach(([elId, lblKey]) => {
  document.getElementById(elId).addEventListener("input", (e) => {
    const val = e.target.value.trim();
    if (val) {
      state.labels[lblKey] = val;
    } else {
      delete state.labels[lblKey];
    }
    syncPreview();
  });
});

function renderProductsEditor() {
  const list = document.getElementById("productsEditorList");
  list.innerHTML = state.products
    .map(
      (p, idx) => `
      <div class="prod-editor-card">
        <div class="prod-card-top">
          <span>Product #${idx + 1}</span>
          <button type="button" class="btn-del-prod" data-idx="${idx}">Remove</button>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Title</label>
            <input type="text" data-idx="${idx}" data-field="name" value="${p.name}" />
          </div>
          <div class="form-group">
            <label>Category</label>
            <input type="text" data-idx="${idx}" data-field="category" value="${p.category || ""}" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Price</label>
            <input type="number" data-idx="${idx}" data-field="price" value="${p.price}" />
          </div>
          <div class="form-group">
            <label>Old Price (Optional)</label>
            <input type="number" data-idx="${idx}" data-field="oldPrice" value="${p.oldPrice || ""}" />
          </div>
          <div class="form-group">
            <label>Badge (e.g. Promo)</label>
            <input type="text" data-idx="${idx}" data-field="badge" value="${p.badge || ""}" />
          </div>
        </div>
        <div class="form-group">
          <label>Image URL</label>
          <input type="url" data-idx="${idx}" data-field="imageUrl" value="${p.imageUrl || ""}" placeholder="https://..." />
        </div>
        <div class="form-group">
          <label>Short Description</label>
          <input type="text" data-idx="${idx}" data-field="description" value="${p.description || ""}" />
        </div>
      </div>`
    )
    .join("");

  list.querySelectorAll("input").forEach((inp) => {
    inp.addEventListener("input", () => {
      const i = Number(inp.dataset.idx);
      const f = inp.dataset.field;
      state.products[i][f] =
        f === "price" || f === "oldPrice"
          ? inp.value === ""
            ? ""
            : Number(inp.value)
          : inp.value;
      syncPreview();
    });
  });

  list.querySelectorAll(".btn-del-prod").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.products.splice(Number(btn.dataset.idx), 1);
      renderProductsEditor();
      syncPreview();
    });
  });
}

document.getElementById("addProductBtn").addEventListener("click", () => {
  state.products.push({
    id: "p" + Date.now(),
    name: "Nouveau Produit",
    category: "Général",
    price: 199,
    oldPrice: "",
    badge: "Nouveau",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
    description: "Description courte du produit."
  });
  renderProductsEditor();
  syncPreview();
});

// Tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Device Preview Switcher
document.querySelectorAll(".dev-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".dev-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    previewFrame.style.width = btn.dataset.width;
  });
});

// Download standalone store.json
document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "store.json";
  a.click();
});

// Import store.json to re-edit an existing client later!
document.getElementById("importJsonBtn").addEventListener("click", () => {
  document.getElementById("importJsonFile").click();
});

document.getElementById("importJsonFile").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      Object.assign(state, parsed);
      document.getElementById("cfgStoreName").value = state.storeName || "";
      document.getElementById("cfgWhatsapp").value = state.whatsappNumber || "";
      document.getElementById("cfgLanguage").value = state.language || "fr";
      document.getElementById("cfgDirection").value = state.direction || "ltr";
      document.getElementById("cfgThemeMode").value = state.themeMode || "dark";
      document.getElementById("cfgPrimaryColor").value = state.primaryColor || "#10b981";
      document.getElementById("cfgCurrency").value = state.currency || "MAD";
      document.getElementById("cfgShipping").value = state.shippingCost || 0;
      document.getElementById("cfgLogoUrl").value = state.logoUrl || "";
      document.getElementById("cfgHeroImageUrl").value = state.heroImageUrl || "";
      document.getElementById("cfgAnnouncement").value = state.announcement || "";
      document.getElementById("cfgHeroTag").value = state.heroTag || "";
      document.getElementById("cfgHeroTitle").value = state.heroTitle || "";
      document.getElementById("cfgHeroSubtitle").value = state.heroSubtitle || "";
      document.getElementById("cfgHeroCta").value = state.heroCta || "";
      document.getElementById("cfgCatalogHeading").value = state.catalogHeading || "";
      document.getElementById("cfgFooterNote").value = state.footerNote || "";
      document.getElementById("cfgShowCredit").checked = state.showAgencyCredit !== false;
      document.getElementById("cfgCreditText").value = state.agencyCreditText || "";
      document.getElementById("cfgCreditUrl").value = state.agencyCreditUrl || "";
      renderProductsEditor();
      syncPreview();
    } catch (err) {
      alert("Invalid store.json file.");
    }
  };
  reader.readAsText(file);
});

// Export Ready-to-Deploy Static Client ZIP (index.html, style.css, store.js, store.json)
document.getElementById("exportZipBtn").addEventListener("click", async () => {
  try {
    const [htmlRes, cssRes, jsRes] = await Promise.all([
      fetch("../template/index.html"),
      fetch("../template/style.css"),
      fetch("../template/store.js")
    ]);

    const zip = new JSZip();
    zip.file("index.html", await htmlRes.text());
    zip.file("style.css", await cssRes.text());
    zip.file("store.js", await jsRes.text());
    zip.file("store.json", JSON.stringify(state, null, 2));

    const blob = await zip.generateAsync({ type: "blob" });
    const slug = (state.storeName || "client-store")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${slug || "store"}-website.zip`;
    a.click();
  } catch (err) {
    alert(
      "Tip: Run the builder via VS Code Live Server or a local HTTP server (or Cloudflare Pages) so fetch() can bundle template files into the ZIP."
    );
  }
});

previewFrame.addEventListener("load", syncPreview);
renderProductsEditor();
