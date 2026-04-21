
"use strict";



let PRODUCTS        = [];
let CART            = [];
let ACTIVE_CATEGORY = "all";
let TABLE_NUMBER    = "—";
let CURRENT_LANG    = "uz";

/* ============================================================
   2. DEFAULT PRODUCTS
   ============================================================ */

const DEFAULT_PRODUCTS = [
  /* Burgers */
  {
    id: "p01",
    name: "Classic Cheeseburger",
    price: 35000,
    category: "burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=75",
  },
  {
    id: "p02",
    name: "Double Smash Burger",
    price: 52000,
    category: "burger",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=75",
  },
  {
    id: "p03",
    name: "Crispy Chicken Burger",
    price: 38000,
    category: "burger",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=75",
  },
  {
    id: "p04",
    name: "Spicy BBQ Burger",
    price: 45000,
    category: "burger",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&q=75",
  },
  /* Lavash */
  {
    id: "p05",
    name: "Chicken Lavash",
    price: 28000,
    category: "lavash",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=75",
  },
  {
    id: "p06",
    name: "Beef Lavash",
    price: 32000,
    category: "lavash",
    image: "https://images.unsplash.com/photo-1651452661510-18b1e0e33ad2?w=400&q=75",
  },
  {
    id: "p07",
    name: "Veggie Lavash",
    price: 22000,
    category: "lavash",
    image: "https://images.unsplash.com/photo-1540713434306-58505cf1b6fc?w=400&q=75",
  },
  {
    id: "p08",
    name: "Mix Lavash",
    price: 36000,
    category: "lavash",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=75",
  },
  /* Drinks */
  {
    id: "p09",
    name: "Pepsi 0.5L",
    price: 8000,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1629203851122-3d2c05ef2d83?w=400&q=75",
  },
  {
    id: "p10",
    name: "Fresh Lemonade",
    price: 14000,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=75",
  },
  {
    id: "p11",
    name: "Orange Juice",
    price: 12000,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=75",
  },
  {
    id: "p12",
    name: "Iced Coffee",
    price: 16000,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=75",
  },
  /* Snacks */
  {
    id: "p13",
    name: "French Fries",
    price: 15000,
    category: "snacks",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=75",
  },
  {
    id: "p14",
    name: "Onion Rings",
    price: 12000,
    category: "snacks",
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&q=75",
  },
  {
    id: "p15",
    name: "Chicken Wings",
    price: 28000,
    category: "snacks",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&q=75",
  },
  {
    id: "p16",
    name: "Mozzarella Sticks",
    price: 18000,
    category: "snacks",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400&q=75",
  },
];

/* ============================================================
   3. TRANSLATIONS
   ============================================================ */

const TRANSLATIONS = {
  uz: {
    app_name:        "FASTBIT",
    table:           "Stol",
    cart:            "Savat",
    cart_title:      "Savat",
    total:           "Jami:",
    place_order:     "Buyurtma berish",
    empty_cart:      "Savat bo'sh",
    empty_cart_sub:  "Mahsulot qo'shing",
    service_fee:     "Xizmat:",
    free:            "Bepul",
    order_placed:    "Buyurtmangiz qabul qilindi!",
    hero_title:      "Nimani buyurtma qilasiz?",
    hero_sub:        "Tez va qulay buyurtma",
    cat_all:         "Barchasi",
    cat_burger:      "Burger",
    cat_lavash:      "Lavash",
    cat_drinks:      "Ichimlik",
    cat_snacks:      "Snack",
    nav_home:        "Bosh",
    nav_menu:        "Menyu",
    nav_cart:        "Savat",
    nav_tables:      "Stollar",
    cart_total_label:"Jami:",
  },
  ru: {
    app_name:        "FASTBIT",
    table:           "Стол",
    cart:            "Корзина",
    cart_title:      "Корзина",
    total:           "Итого:",
    place_order:     "Оформить заказ",
    empty_cart:      "Корзина пуста",
    empty_cart_sub:  "Добавьте блюда",
    service_fee:     "Обслуживание:",
    free:            "Бесплатно",
    order_placed:    "Ваш заказ принят!",
    hero_title:      "Что будете заказывать?",
    hero_sub:        "Быстро и удобно",
    cat_all:         "Все",
    cat_burger:      "Бургер",
    cat_lavash:      "Лаваш",
    cat_drinks:      "Напитки",
    cat_snacks:      "Снэки",
    nav_home:        "Главная",
    nav_menu:        "Меню",
    nav_cart:        "Корзина",
    nav_tables:      "Столы",
    cart_total_label:"Итого:",
  },
  en: {
    app_name:        "FASTBIT",
    table:           "Table",
    cart:            "Cart",
    cart_title:      "Your Cart",
    total:           "Total:",
    place_order:     "Place Order",
    empty_cart:      "Cart is empty",
    empty_cart_sub:  "Add some items",
    service_fee:     "Service:",
    free:            "Free",
    order_placed:    "Order placed successfully!",
    hero_title:      "What are you ordering?",
    hero_sub:        "Fast & easy ordering",
    cat_all:         "All",
    cat_burger:      "Burger",
    cat_lavash:      "Lavash",
    cat_drinks:      "Drinks",
    cat_snacks:      "Snacks",
    nav_home:        "Home",
    nav_menu:        "Menu",
    nav_cart:        "Cart",
    nav_tables:      "Tables",
    cart_total_label:"Total:",
  },
};

/* ============================================================
   4. HELPERS
   ============================================================ */

const $ = (id) => document.getElementById(id);

const formatPrice = (amount) =>
  Number(amount).toLocaleString("uz-UZ") + " so'm";

const storage = {
  get: (key) => {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  },
  set: (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) { console.warn("Storage write failed:", e); }
  },
};

/* ============================================================
   5. LOAD PRODUCTS
   ============================================================ */

function loadProducts() {
  const stored = storage.get("products");
  PRODUCTS = Array.isArray(stored) && stored.length > 0
    ? stored
    : DEFAULT_PRODUCTS;
}

/* ============================================================
   6. LOAD TABLE NUMBER
   ============================================================ */

function loadTable() {
  const params = new URLSearchParams(window.location.search);
  const t      = params.get("table");

  if (t && t.trim() !== "") {
    TABLE_NUMBER = t.trim();
  }

  const el = $("tableNumber");
  if (el) el.textContent = TABLE_NUMBER;
}

/* ============================================================
   7. RENDER PRODUCTS
   ============================================================ */

function renderProducts() {
  const container = $("productsContainer");
  if (!container) return;

  const filtered = ACTIVE_CATEGORY === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === ACTIVE_CATEGORY);

  /* Section header */
  const titleEl = $("sectionTitle");
  const countEl = $("sectionCount");
  const t       = TRANSLATIONS[CURRENT_LANG];

  if (titleEl) {
    const catKey = "cat_" + (ACTIVE_CATEGORY === "all" ? "all" : ACTIVE_CATEGORY);
    titleEl.textContent = t[catKey] || ACTIVE_CATEGORY;
  }

  if (countEl) countEl.textContent = "— " + filtered.length;

  /* Empty state */
  if (filtered.length === 0) {
    container.innerHTML = `
      <p style="
        grid-column: 1 / -1;
        text-align: center;
        padding: 48px 0;
        font-size: 14px;
        font-weight: 700;
        color: rgba(255,255,255,0.28);
      ">Mahsulot topilmadi</p>`;
    return;
  }

  /* Build cards */
  container.innerHTML = filtered
    .map((product, index) => buildProductCard(product, index))
    .join("");
}

function buildProductCard(product, index) {
  const cartItem = CART.find((c) => c.id === product.id);
  const qty      = cartItem ? cartItem.qty : 0;

  const control =
    qty === 0
      ? `<button class="add-btn" data-id="${product.id}" aria-label="Add to cart">
           <i class="fa-solid fa-plus" aria-hidden="true"></i>
         </button>`
      : `<div class="qty-control">
           <button class="qty-btn" data-action="dec" data-id="${product.id}">−</button>
           <span class="qty-num">${qty}</span>
           <button class="qty-btn" data-action="inc" data-id="${product.id}">+</button>
         </div>`;

  return `
    <article
      class="product-card"
      data-id="${product.id}"
      style="animation-delay:${index * 50}ms"
      role="listitem"
    >
      <div class="product-img-wrap">
        <img
          src="${product.image}"
          alt="${product.name}"
          class="product-img"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=75'"
        />
      </div>
      <div class="product-body">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-footer">
          <p class="product-price">${formatPrice(product.price)}</p>
          ${control}
        </div>
      </div>
    </article>
  `;
}

/* Refresh only the control area of one card — no full re-render */
function refreshCardControl(productId) {
  const card = document.querySelector(`#productsContainer [data-id="${productId}"]`);
  if (!card) return;

  const footer = card.querySelector(".product-footer");
  if (!footer) return;

  const old = footer.querySelector(".add-btn, .qty-control");
  if (old) old.remove();

  const cartItem = CART.find((c) => c.id === productId);
  const qty      = cartItem ? cartItem.qty : 0;

  const html =
    qty === 0
      ? `<button class="add-btn" data-id="${productId}">
           <i class="fa-solid fa-plus"></i>
         </button>`
      : `<div class="qty-control">
           <button class="qty-btn" data-action="dec" data-id="${productId}">−</button>
           <span class="qty-num">${qty}</span>
           <button class="qty-btn" data-action="inc" data-id="${productId}">+</button>
         </div>`;

  footer.insertAdjacentHTML("beforeend", html);
}

/* ============================================================
   8. CATEGORY FILTER
   ============================================================ */

function initCategory() {
  document.querySelectorAll("[data-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ACTIVE_CATEGORY = btn.dataset.category;

      /* Update active state on all category buttons */
      document.querySelectorAll("[data-category]").forEach((b) => {
        const isActive = b.dataset.category === ACTIVE_CATEGORY;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });

      renderProducts();
    });
  });
}

/* ============================================================
   9. CART SYSTEM
   ============================================================ */

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = CART.find((c) => c.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    CART.push({ ...product, qty: 1 });
  }

  updateCart(productId);
}

function decreaseFromCart(productId) {
  const index = CART.findIndex((c) => c.id === productId);
  if (index === -1) return;

  CART[index].qty -= 1;

  if (CART[index].qty <= 0) {
    CART.splice(index, 1);
  }

  updateCart(productId);
}

function removeFromCart(productId) {
  CART = CART.filter((c) => c.id !== productId);
  updateCart(productId);
}

function updateCart(changedProductId) {
  /* Badge */
  const totalQty = CART.reduce((sum, c) => sum + c.qty, 0);
  const badge    = $("cartCount");

  if (badge) {
    badge.textContent = totalQty;
    badge.classList.toggle("visible", totalQty > 0);
  }

  /* Sync the changed card's control in the product grid */
  if (changedProductId) refreshCardControl(changedProductId);

  /* Render cart items */
  renderCartItems();
}

function renderCartItems() {
  const cartItemsEl  = $("cartItems");
  const cartEmptyEl  = $("cartEmptyState");
  const cartFooterEl = $("cartFooter");
  const cartTotalEl  = $("cartTotal");

  if (!cartItemsEl) return;

  const isEmpty = CART.length === 0;

  if (cartEmptyEl)  cartEmptyEl.style.display  = isEmpty ? "flex"  : "none";
  if (cartFooterEl) {
    if (isEmpty) {
      cartFooterEl.setAttribute("hidden", "");
    } else {
      cartFooterEl.removeAttribute("hidden");
    }
  }

  /* Remove existing rows */
  cartItemsEl.querySelectorAll(".cart-item").forEach((el) => el.remove());

  if (isEmpty) return;

  CART.forEach((item) => {
    const row       = document.createElement("div");
    row.className   = "cart-item";
    row.dataset.id  = item.id;
    row.setAttribute("role", "listitem");

    row.innerHTML = `
      <div class="cart-item__img">
        <img src="${item.image}" alt="${item.name}" />
      </div>
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__price">${formatPrice(item.price * item.qty)}</div>
      </div>
      <div class="cart-item__actions">
        <div class="qty-control">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
        </div>
        <button class="cart-item__remove" data-id="${item.id}" aria-label="Remove item">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `;

    cartItemsEl.appendChild(row);
  });

  /* Total */
  if (cartTotalEl) {
    const total = CART.reduce((sum, c) => sum + c.price * c.qty, 0);
    cartTotalEl.textContent = formatPrice(total);
  }
}

/* ============================================================
   10. CART UI (open / close)
   ============================================================ */

function openCart() {
  $("cartSidebar")?.classList.add("open");
  $("cartSidebar")?.setAttribute("aria-hidden", "false");
  $("cartOverlay")?.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("cartSidebar")?.classList.remove("open");
  $("cartSidebar")?.setAttribute("aria-hidden", "true");
  $("cartOverlay")?.classList.remove("active");
  document.body.style.overflow = "";
}

function initCartUI() {
  $("cartBtn")      ?.addEventListener("click", openCart);
  $("navCartBtn")   ?.addEventListener("click", (e) => { e.preventDefault(); openCart(); });
  $("cartCloseBtn") ?.addEventListener("click", closeCart);
  $("cartOverlay")  ?.addEventListener("click", closeCart);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });
}

/* ============================================================
   11. ORDER SYSTEM
   ============================================================ */

function placeOrder() {
  if (CART.length === 0) return;

  const total       = CART.reduce((sum, c) => sum + c.price * c.qty, 0);
  const id          = Date.now().toString();
  const orderNumber = "ORD-" + id.slice(-5);

  const order = {
    id,
    orderNumber,
    table    : TABLE_NUMBER,
    items    : CART.map(({ id, name, price, qty }) => ({
                 id, name, price, qty, total: price * qty,
               })),
    total,
    status   : "new",
    time     : new Date().toISOString(),
  };

  /* Append to existing orders */
  const existing = storage.get("orders") || [];
  existing.push(order);
  storage.set("orders", existing);

  console.log("✅ ORDER PLACED:", order);

  /* Clear cart */
  CART = [];
  updateCart(null);
  renderProducts();
  closeCart();

  /* Toast */
  showToast();
}

/* ============================================================
   12. TOAST
   ============================================================ */

function showToast() {
  const toast = $("toast");
  if (!toast) return;

  /* Refresh text in case language changed */
  const msgEl = toast.querySelector("[data-i18n='order_placed']");
  if (msgEl) msgEl.textContent = TRANSLATIONS[CURRENT_LANG].order_placed;

  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

/* ============================================================
   13. LANGUAGE SYSTEM
   ============================================================ */

function applyLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;

  CURRENT_LANG = lang;
  document.documentElement.lang = lang;

  const t = TRANSLATIONS[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  /* Re-render section title after lang change */
  const titleEl = $("sectionTitle");
  if (titleEl) {
    const catKey = "cat_" + (ACTIVE_CATEGORY === "all" ? "all" : ACTIVE_CATEGORY);
    titleEl.textContent = t[catKey] || ACTIVE_CATEGORY;
  }
}

function initLang() {
  /* Apply saved or default language */
  const saved = localStorage.getItem("lang") || "uz";
  applyLanguage(saved);

  /* Sync active button */
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    const isActive = btn.dataset.lang === saved;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  /* Listen for lang switches */
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      localStorage.setItem("lang", lang);
      applyLanguage(lang);

      document.querySelectorAll("[data-lang]").forEach((b) => {
        const active = b.dataset.lang === lang;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });
}

/* ============================================================
   14. CLICK DELEGATION (products + cart)
   ============================================================ */

function initClickHandlers() {
  /* Product grid */
  $("productsContainer")?.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".add-btn");
    const qtyBtn = e.target.closest(".qty-btn");

    if (addBtn) addToCart(addBtn.dataset.id);

    if (qtyBtn) {
      const { id, action } = qtyBtn.dataset;
      action === "inc" ? addToCart(id) : decreaseFromCart(id);
    }
  });

  /* Cart sidebar */
  $("cartItems")?.addEventListener("click", (e) => {
    const qtyBtn    = e.target.closest(".qty-btn");
    const removeBtn = e.target.closest(".cart-item__remove");

    if (qtyBtn) {
      const { id, action } = qtyBtn.dataset;
      action === "inc" ? addToCart(id) : decreaseFromCart(id);
    }

    if (removeBtn) removeFromCart(removeBtn.dataset.id);
  });

  /* Place order */
  $("placeOrderBtn")?.addEventListener("click", placeOrder);
}

/* ============================================================
   15. INIT
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  loadProducts();
  loadTable();
  initLang();
  renderProducts();
  initCategory();
  initCartUI();
  initClickHandlers();
  renderCartItems();
  updateCart(null);
});