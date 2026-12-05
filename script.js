/* =====================================================
   1. STORE DATA & LOCALSTORAGE (100% WHITE-LABEL)
   ===================================================== */
const STORE_KEY = "vespera_boutique_v1";
const ADMIN_PIN_KEY = "vespera_admin_pin";

const defaultStoreData = {
  settings: {
    brandName: "VESPERA",
    topBanner: "Complimentary Express Delivery on Orders Above PKR 5,000 • Code: VIP15",
    heroBadge: "CURATED COLLECTION • 2026",
    heroTitle: "Refined Essentials for Modern Living.",
    heroSub: "Thoughtfully designed timepieces, studio acoustics, and everyday carry — crafted with precision and delivered nationwide.",
    heroImg: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    whatsappNumber: "923000000000",
    promoCode: "VIP15",
    promoPercent: 15
  },
  products: [
    {
      id: 1,
      name: "Chronos Minimalist Steel Watch",
      category: "watches",
      price: 8900,
      oldPrice: 11500,
      rating: "4.9 (112)",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
      desc: "Brushed stainless steel case, sapphire-coated glass, and Japanese quartz precision."
    },
    {
      id: 2,
      name: "Acoustic Studio ANC Headphones",
      category: "electronics",
      price: 13500,
      oldPrice: 16900,
      rating: "4.9 (164)",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
      desc: "Active noise cancellation with plush memory-foam earcups and 35-hour battery life."
    },
    {
      id: 3,
      name: "Heritage Full-Grain Leather Tote",
      category: "fashion",
      price: 6400,
      oldPrice: 8200,
      rating: "4.8 (78)",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80",
      desc: "Handcrafted structured carryall with padded laptop sleeve and solid brass hardware."
    },
    {
      id: 4,
      name: "AeroPods Pro Wireless Earbuds",
      category: "electronics",
      price: 5900,
      oldPrice: 7500,
      rating: "4.8 (203)",
      image: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&w=700&q=80",
      desc: "Adaptive transparency mode, spatial audio, and pocket-sized wireless charging case."
    },
    {
      id: 5,
      name: "Sovereign Classic Leather Watch",
      category: "watches",
      price: 7800,
      oldPrice: 9900,
      rating: "4.9 (91)",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
      desc: "Warm ivory dial paired with stitched Italian calfskin strap and water-resistant casing."
    },
    {
      id: 6,
      name: "Nomad Weatherproof Commuter Pack",
      category: "fashion",
      price: 5200,
      oldPrice: 6800,
      rating: "4.7 (65)",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
      desc: "Water-repellent matte weave, hidden anti-theft pocket, and ergonomic back support."
    }
  ]
};

let storeData = JSON.parse(localStorage.getItem(STORE_KEY)) || structuredClone(defaultStoreData);
let cart = JSON.parse(localStorage.getItem("vespera_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("vespera_wish")) || [];
let activeCategory = "all";
let appliedDiscount = 0;
let uploadedProductBase64 = "";

function persistStore() {
  localStorage.setItem(STORE_KEY, JSON.stringify(storeData));
  applyStoreSettings();
  renderProducts();
  renderAdminInventory();
}

function saveCart() {
  localStorage.setItem("vespera_cart", JSON.stringify(cart));
  updateCartUI();
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2300);
}

/* =====================================================
   2. APPLY BRANDING TO UI
   ===================================================== */
function applyStoreSettings() {
  const s = storeData.settings;
  document.title = `${s.brandName} | Curated Luxury & Lifestyle Store`;
  document.getElementById("brandNameDisplay").textContent = s.brandName;
  document.getElementById("footerBrandName").textContent = s.brandName;
  document.getElementById("topPromoBanner").innerHTML = s.topBanner;
  document.getElementById("heroBadgeDisplay").textContent = s.heroBadge;
  document.getElementById("heroTitleDisplay").textContent = s.heroTitle;
  document.getElementById("heroSubDisplay").textContent = s.heroSub;
  document.getElementById("heroImgDisplay").src = s.heroImg;
  document.getElementById("couponInput").placeholder = `Promo code (e.g. ${s.promoCode})`;
}

/* =====================================================
   3. RENDER PRODUCTS, SEARCH & FILTER
   ===================================================== */
function renderProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const sortBy = document.getElementById("sortSelect").value;

  let filtered = storeData.products.filter(p => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  if (sortBy === "low") filtered.sort((a, b) => a.price - b.price);
  if (sortBy === "high") filtered.sort((a, b) => b.price - a.price);

  const grid = document.getElementById("productsGrid");
  if (!filtered.length) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--text-muted); padding:40px;">No items found matching your filter.</p>`;
    return;
  }

  grid.innerHTML = filtered.map((p, idx) => {
    const isLiked = wishlist.includes(p.id);
    return `
      <div class="product-card" style="transition-delay:${idx * 40}ms">
        <div class="p-img-wrap" onclick="openQuickView(${p.id})">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <span class="p-tag">${p.category.toUpperCase()}</span>
          <button class="wish-btn ${isLiked ? "liked" : ""}" onclick="event.stopPropagation(); toggleWish(${p.id})">
            <i class="fas fa-heart"></i>
          </button>
        </div>
        <div class="p-body">
          <div class="p-rating"><i class="fas fa-star"></i> ${p.rating || "4.9"}</div>
          <h3 class="p-title" onclick="openQuickView(${p.id})">${p.name}</h3>
          <p class="p-desc">${p.desc}</p>
          <div class="p-footer">
            <div class="price-box">
              ${p.oldPrice ? `<small>PKR ${Number(p.oldPrice).toLocaleString()}</small>` : ""}
              <strong>PKR ${Number(p.price).toLocaleString()}</strong>
            </div>
            <button class="add-btn" onclick="addToCart(${p.id})">
              <i class="fas fa-plus"></i> Add
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  requestAnimationFrame(() => {
    document.querySelectorAll(".product-card").forEach(c => c.classList.add("visible"));
  });
}

document.querySelectorAll(".cat-tab").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".cat-tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.cat;
    renderProducts();
  };
});

document.getElementById("searchInput").oninput = renderProducts;
document.getElementById("sortSelect").onchange = renderProducts;

window.toggleWish = function(id) {
  if (wishlist.includes(id)) wishlist = wishlist.filter(x => x !== id);
  else { wishlist.push(id); showToast("Saved to Wishlist"); }
  localStorage.setItem("vespera_wish", JSON.stringify(wishlist));
  renderProducts();
};

/* =====================================================
   4. CART DRAWER & PROMO CODE
   ===================================================== */
window.addToCart = function(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty++;
  else {
    const prod = storeData.products.find(p => p.id === id);
    if (!prod) return;
    cart.push({ ...prod, qty: 1 });
  }
  saveCart();
  showToast("Added to Shopping Bag");
};

window.changeQty = function(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
};

function updateCartUI() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("cartCount").textContent = totalItems;

  const container = document.getElementById("cartItemsContainer");
  if (!cart.length) {
    container.innerHTML = `<div style="text-align:center; padding:50px 10px; color:var(--text-muted);">
      <i class="fas fa-shopping-bag" style="font-size:2.2rem; margin-bottom:10px;"></i>
      <p>Your shopping bag is empty.</p>
    </div>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div style="font-weight:700; font-size:0.86rem;">PKR ${(item.price * item.qty).toLocaleString()}</div>
          <div class="qty-row">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
            <span style="font-weight:700; font-size:0.86rem;">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
      </div>
    `).join("");
  }

  const sub = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const disc = Math.round((sub * appliedDiscount) / 100);
  const final = sub - disc;

  document.getElementById("subTotalText").textContent = `PKR ${sub.toLocaleString()}`;
  document.getElementById("discountText").textContent = `- PKR ${disc.toLocaleString()}`;
  document.getElementById("finalTotalText").textContent = `PKR ${final.toLocaleString()}`;
}

document.getElementById("applyCouponBtn").onclick = () => {
  const entered = document.getElementById("couponInput").value.trim().toUpperCase();
  const validCode = storeData.settings.promoCode.toUpperCase();
  if (entered === validCode) {
    appliedDiscount = Number(storeData.settings.promoPercent);
    updateCartUI();
    showToast(`${appliedDiscount}% Discount Applied`);
  } else {
    alert(`Invalid code. Try "${validCode}"`);
  }
};

const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
function toggleDrawer(open) {
  cartDrawer.classList.toggle("open", open);
  drawerBackdrop.classList.toggle("open", open);
}
document.getElementById("openCartBtn").onclick = () => toggleDrawer(true);
document.getElementById("heroCartBtn").onclick = () => toggleDrawer(true);
document.getElementById("closeCartBtn").onclick = () => toggleDrawer(false);
drawerBackdrop.onclick = () => toggleDrawer(false);

/* =====================================================
   5. QUICK VIEW & WHATSAPP CHECKOUT
   ===================================================== */
window.openQuickView = function(id) {
  const p = storeData.products.find(x => x.id === id);
  if (!p) return;
  document.getElementById("quickViewBody").innerHTML = `
    <img src="${p.image}" alt="${p.name}" style="width:100%; height:240px; object-fit:cover; border-radius:14px; margin-bottom:14px;" />
    <span class="eyebrow">${p.category} • ★ ${p.rating || "4.9"}</span>
    <h2 style="margin-bottom:8px;">${p.name}</h2>
    <p style="color:var(--text-muted); margin-bottom:18px; font-size:0.92rem;">${p.desc}</p>
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <div>
        ${p.oldPrice ? `<small style="text-decoration:line-through; color:var(--text-muted);">PKR ${Number(p.oldPrice).toLocaleString()}</small>` : ""}
        <div style="font-size:1.3rem; font-weight:800;">PKR ${Number(p.price).toLocaleString()}</div>
      </div>
      <button class="btn btn-dark" onclick="addToCart(${p.id}); document.getElementById('quickViewModal').classList.remove('open');">
        Add to Bag
      </button>
    </div>
  `;
  document.getElementById("quickViewModal").classList.add("open");
};

document.getElementById("closeQuickView").onclick = () => document.getElementById("quickViewModal").classList.remove("open");

document.getElementById("proceedCheckoutBtn").onclick = () => {
  if (!cart.length) return alert("Your bag is empty.");
  toggleDrawer(false);
  document.getElementById("checkoutModal").classList.add("open");
};
document.getElementById("closeCheckout").onclick = () => document.getElementById("checkoutModal").classList.remove("open");

document.getElementById("checkoutForm").onsubmit = (e) => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const addr = document.getElementById("custAddress").value.trim();

  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const disc = Math.round((sub * appliedDiscount) / 100);
  const total = sub - disc;

  const itemsLines = cart
    .map((i, idx) => `${idx + 1}. ${i.name} (x${i.qty}) — PKR ${(i.price * i.qty).toLocaleString()}`)
    .join("%0A");

  const receipt = `*NEW ORDER — ${storeData.settings.brandName.toUpperCase()}*%0A------------------------%0A*Customer:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Address:* ${encodeURIComponent(addr)}%0A------------------------%0A*Items:*%0A${itemsLines}%0A------------------------%0A*Total Payable:* PKR ${total.toLocaleString()}`;

  window.open(`https://wa.me/${storeData.settings.whatsappNumber}?text=${receipt}`, "_blank");
  cart = [];
  saveCart();
  document.getElementById("checkoutModal").classList.remove("open");
};

/* =====================================================
   6. STORE ADMIN DASHBOARD
   ===================================================== */
const adminModal = document.getElementById("adminModal");
const adminLockView = document.getElementById("adminLockView");
const adminPanelView = document.getElementById("adminPanelView");

document.getElementById("openAdminBtn").onclick = () => {
  adminModal.classList.add("open");
  document.getElementById("pinErrorMsg").textContent = "";
  if (sessionStorage.getItem("vespera_admin_ok") === "1") unlockStoreAdmin();
};

document.getElementById("closeAdminBtn").onclick = () => adminModal.classList.remove("open");

document.getElementById("unlockAdminBtn").onclick = () => {
  const pin = document.getElementById("adminPinInput").value.trim();
  const savedPin = localStorage.getItem(ADMIN_PIN_KEY) || "1234";
  if (pin === savedPin) {
    sessionStorage.setItem("vespera_admin_ok", "1");
    unlockStoreAdmin();
  } else {
    document.getElementById("pinErrorMsg").textContent = "Incorrect PIN. Default PIN is 1234.";
  }
};

function unlockStoreAdmin() {
  adminLockView.style.display = "none";
  adminPanelView.style.display = "block";
  loadAdminForms();
  renderAdminInventory();
}

document.querySelectorAll(".admin-tab").forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".admin-pane").forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  };
});

function loadAdminForms() {
  const s = storeData.settings;
  document.getElementById("setBrandName").value = s.brandName;
  document.getElementById("setTopBanner").value = s.topBanner;
  document.getElementById("setHeroBadge").value = s.heroBadge;
  document.getElementById("setHeroTitle").value = s.heroTitle;
  document.getElementById("setHeroSub").value = s.heroSub;
  document.getElementById("setWhatsappNum").value = s.whatsappNumber;
  document.getElementById("setPromoCode").value = s.promoCode;
  document.getElementById("setPromoPercent").value = s.promoPercent;
}

document.getElementById("pImgFileInput").addEventListener("change", function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    uploadedProductBase64 = evt.target.result;
    showToast("Image Ready");
  };
  reader.readAsDataURL(file);
});

document.getElementById("saveProductBtn").onclick = () => {
  const editId = document.getElementById("editProdId").value;
  const name = document.getElementById("pNameInput").value.trim();
  const category = document.getElementById("pCatInput").value;
  const price = Number(document.getElementById("pPriceInput").value);
  const oldPrice = Number(document.getElementById("pOldPriceInput").value) || 0;
  const urlImg = document.getElementById("pImgUrlInput").value.trim();
  const desc = document.getElementById("pDescInput").value.trim();

  if (!name || !price) return alert("Enter Product Title and Price.");

  const finalImg = uploadedProductBase64 || urlImg || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80";

  if (editId) {
    const idx = storeData.products.findIndex(p => p.id === Number(editId));
    if (idx !== -1) {
      storeData.products[idx] = {
        ...storeData.products[idx],
        name, category, price, oldPrice, desc,
        image: (uploadedProductBase64 || urlImg) ? finalImg : storeData.products[idx].image
      };
    }
    showToast("Product Updated");
  } else {
    storeData.products.unshift({
      id: Date.now(),
      name, category, price, oldPrice,
      rating: "5.0 (New)",
      image: finalImg,
      desc: desc || "Crafted with premium materials."
    });
    showToast("Product Added");
  }

  resetProductForm();
  persistStore();
};

function resetProductForm() {
  document.getElementById("editProdId").value = "";
  document.getElementById("prodFormHeading").textContent = "Add New Product";
  document.getElementById("saveProductBtn").textContent = "Save Product";
  document.getElementById("cancelEditBtn").style.display = "none";
  document.getElementById("pNameInput").value = "";
  document.getElementById("pPriceInput").value = "";
  document.getElementById("pOldPriceInput").value = "";
  document.getElementById("pImgFileInput").value = "";
  document.getElementById("pImgUrlInput").value = "";
  document.getElementById("pDescInput").value = "";
  uploadedProductBase64 = "";
}

document.getElementById("cancelEditBtn").onclick = resetProductForm;

window.editProduct = function(id) {
  const p = storeData.products.find(x => x.id === id);
  if (!p) return;
  document.getElementById("editProdId").value = p.id;
  document.getElementById("prodFormHeading").textContent = "Edit Product";
  document.getElementById("saveProductBtn").textContent = "Update Product";
  document.getElementById("cancelEditBtn").style.display = "inline-flex";
  document.getElementById("pNameInput").value = p.name;
  document.getElementById("pCatInput").value = p.category;
  document.getElementById("pPriceInput").value = p.price;
  document.getElementById("pOldPriceInput").value = p.oldPrice || "";
  document.getElementById("pImgUrlInput").value = p.image.startsWith("http") ? p.image : "";
  document.getElementById("pDescInput").value = p.desc;
};

window.deleteProduct = function(id) {
  if (!confirm("Delete this item?")) return;
  storeData.products = storeData.products.filter(p => p.id !== id);
  persistStore();
  showToast("Item Deleted");
};

function renderAdminInventory() {
  const list = document.getElementById("adminInventoryList");
  list.innerHTML = storeData.products.map(p => `
    <div class="inv-row">
      <div class="inv-left">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <strong style="font-size:0.9rem;">${p.name}</strong>
          <div style="font-size:0.78rem; color:var(--text-muted);">PKR ${Number(p.price).toLocaleString()} • ${p.category}</div>
        </div>
      </div>
      <div style="display:flex; gap:6px;">
        <button class="btn btn-ghost btn-sm" onclick="editProduct(${p.id})"><i class="fas fa-pen"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join("");
}

document.getElementById("heroImgFileInput").addEventListener("change", function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    storeData.settings.heroImg = evt.target.result;
    persistStore();
    showToast("Hero Showcase Image Updated");
  };
  reader.readAsDataURL(file);
});

document.getElementById("saveBrandingBtn").onclick = () => {
  storeData.settings.brandName = document.getElementById("setBrandName").value.trim() || "VESPERA";
  storeData.settings.topBanner = document.getElementById("setTopBanner").value.trim();
  storeData.settings.heroBadge = document.getElementById("setHeroBadge").value.trim();
  storeData.settings.heroTitle = document.getElementById("setHeroTitle").value.trim();
  storeData.settings.heroSub = document.getElementById("setHeroSub").value.trim();
  storeData.settings.whatsappNumber = document.getElementById("setWhatsappNum").value.replace(/\D/g, "") || "923000000000";
  persistStore();
  showToast("Branding Saved");
};

document.getElementById("savePromoBtn").onclick = () => {
  storeData.settings.promoCode = document.getElementById("setPromoCode").value.trim().toUpperCase() || "VIP15";
  storeData.settings.promoPercent = Number(document.getElementById("setPromoPercent").value) || 15;
  persistStore();
  showToast("Promo Updated");
};

document.getElementById("changePinBtn").onclick = () => {
  const newPin = document.getElementById("newAdminPinInput").value.trim();
  if (newPin.length < 4) return alert("PIN must be at least 4 characters.");
  localStorage.setItem(ADMIN_PIN_KEY, newPin);
  document.getElementById("newAdminPinInput").value = "";
  showToast("PIN Updated");
};

document.getElementById("exportStoreBtn").onclick = () => {
  const blob = new Blob([JSON.stringify(storeData, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "store-backup.json";
  a.click();
};

document.getElementById("resetStoreBtn").onclick = () => {
  if (!confirm("Reset store to defaults?")) return;
  localStorage.removeItem(STORE_KEY);
  storeData = structuredClone(defaultStoreData);
  persistStore();
  loadAdminForms();
  showToast("Store Reset");
};

/* =====================================================
   7. THEME TOGGLE & INIT
   ===================================================== */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const savedTheme = localStorage.getItem("vespera_theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);
themeIcon.className = savedTheme === "dark" ? "fas fa-sun" : "fas fa-moon";

themeToggle.onclick = () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("vespera_theme", next);
  themeIcon.className = next === "dark" ? "fas fa-sun" : "fas fa-moon";
};

document.getElementById("yearNow").textContent = new Date().getFullYear();
applyStoreSettings();
renderProducts();
updateCartUI();