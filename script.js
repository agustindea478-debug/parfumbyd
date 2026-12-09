
/* ==========================================
   PARFUM BYD - CONFIGURATION
========================================== */

const STORE = {
  whatsapp: "085700751947",
  instagram: "parfumbyd_",
  email: "agustindea478@gmail.com",

  bank: {
    BCA: "1234567890",
    BRI: "1234567890",
    BNI: "1234567890",
    Mandiri: "1234567890"
  },

  bankName: "Dea Agustin",

  ewallet: {
    DANA: "085700751947",
    OVO: "085700751947",
    GoPay: "085700751947",
    ShopeePay: "085700751947"
  },

  qrisImage: "assets/qris.png"
};

/* DATA PRODUK */

const products = [
  {
    id: 1,
    name: "Noir Essence",
    category: "MYSTERIOUS",
    description: "Warm, elegant, and unforgettable.",
    price: 189000,
    image: "assets/foto1.jpeg"
  },
  {
    id: 2,
    name: "Velvet Bloom",
    category: "ROMANTIC",
    description: "Soft floral with a graceful touch.",
    price: 169000,
    image: "assets/foto2.jpeg"
  },
  {
    id: 3,
    name: "Golden Hour",
    category: "LUXURIOUS",
    description: "A warm scent for every special moment.",
    price: 179000,
    image: "assets/foto3.jpeg"
  }
];

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("bydCart") || "[]");
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

let currentOrder = null;

const $ = id => document.getElementById(id);

/* FORMAT HARGA */

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
}

/* THEME */

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("bydTheme", theme);
  $("themeToggle").textContent = theme === "dark" ? "☀️" : "🌙";
}

setTheme(localStorage.getItem("bydTheme") || "light");

$("themeToggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark"
    ? "light"
    : "dark";

  setTheme(next);
});

/* GREETING */

function updateGreeting() {
  const hour = new Date().getHours();

  let greeting = "GOOD EVENING ✦";

  if (hour >= 4 && hour < 11) greeting = "GOOD MORNING ✦";
  else if (hour >= 11 && hour < 15) greeting = "GOOD AFTERNOON ✦";
  else if (hour >= 15 && hour < 18) greeting = "GOOD EVENING ✦";

  $("greeting").textContent = greeting;
}

updateGreeting();

/* PRODUCTS */

function renderProducts() {
  $("productGrid").innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.category}</span>
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">${formatRupiah(product.price)}</span>
          <button class="add-button" data-add="${product.id}">
            🛍️ Add to bag
          </button>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => {
      addToCart(Number(button.dataset.add));
    });
  });
}

/* CART */

function saveCart() {
  localStorage.setItem("bydCart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  openCart();
}

function changeQty(id, amount) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    cart = cart.filter(item => item.id !== id);
  }

  saveCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

function getTotal() {
  return cart.reduce((total, item) => {
    return total + item.price * item.qty;
  }, 0);
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.qty, 0);

  $("cartCount").textContent = count;
  $("drawerCount").textContent = `(${count})`;
  $("cartTotal").textContent = formatRupiah(getTotal());

  if (!cart.length) {
    $("cartItems").innerHTML = `
      <div class="empty-cart">
        <div style="font-size:45px;text-align:center">🛍️</div>
        <h3 style="text-align:center">Your bag is empty</h3>
        <p style="text-align:center;color:var(--muted);font-size:12px">
          Find your favorite fragrance.
        </p>
      </div>
    `;
    return;
  }

  $("cartItems").innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <p>${formatRupiah(item.price)}</p>
        <div class="qty-controls">
          <button data-minus="${item.id}">−</button>
          <span>${item.qty}</span>
          <button data-plus="${item.id}">+</button>
        </div>
      </div>
      <button class="remove-item" data-remove="${item.id}">✕</button>
    </div>
  `).join("");

  document.querySelectorAll("[data-minus]").forEach(button => {
    button.addEventListener("click", () => {
      changeQty(Number(button.dataset.minus), -1);
    });
  });

  document.querySelectorAll("[data-plus]").forEach(button => {
    button.addEventListener("click", () => {
      changeQty(Number(button.dataset.plus), 1);
    });
  });

  document.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => {
      removeItem(Number(button.dataset.remove));
    });
  });
}

/* OPEN AND CLOSE CART */

function openCart() {
  $("cartDrawer").classList.add("active");
  $("cartOverlay").classList.add("active");
}

function closeCart() {
  $("cartDrawer").classList.remove("active");
  $("cartOverlay").classList.remove("active");
}

$("openCart").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("cartOverlay").addEventListener("click", closeCart);

/* OPEN CHECKOUT */

$("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Keranjang masih kosong. Silakan pilih parfum terlebih dahulu.");
    return;
  }

  $("checkoutTotal").textContent = formatRupiah(getTotal());

  closeCart();

  $("checkoutForm").classList.remove("hidden");
  $("paymentInstruction").classList.add("hidden");

  $("checkoutOverlay").classList.add("active");
});

/* CLOSE CHECKOUT */

function closeCheckout() {
  $("checkoutOverlay").classList.remove("active");
}

$("closeCheckout").addEventListener("click", closeCheckout);

$("checkoutOverlay").addEventListener("click", event => {
  if (event.target === $("checkoutOverlay")) {
    closeCheckout();
  }
});

/* PAYMENT INSTRUCTIONS */

function getPaymentInstructions(method, total) {
  if (method === "QRIS") {
    return `
      <strong>▦ QRIS PARFUM BYD</strong>
      <p>Scan barcode QRIS resmi toko menggunakan aplikasi pembayaran.</p>

      <div class="qris-area">
        <strong>SCAN TO PAY</strong>
        <img
          src="${STORE.qrisImage}"
          alt="QRIS resmi PARFUM BYD"
          id="qrisImage"
        >
        <div class="qris-fallback hidden" id="qrisFallback">
          <strong>▦ QRIS BELUM DIPASANG</strong>
          <p>Masukkan file QRIS resmi toko ke folder assets dengan nama qris.png.</p>
        </div>
        <p><strong>Total: ${formatRupiah(total)}</strong></p>
      </div>
    `;
  }

  if (["DANA", "OVO", "GoPay", "ShopeePay"].includes(method)) {
    return `
      <strong>💳 Pembayaran ${method}</strong>
      <p>Nomor akun: ${STORE.ewallet[method]}</p>
      <p>Atas nama: ${STORE.bankName}</p>
      <p><strong>Total: ${formatRupiah(total)}</strong></p>
      <p>Pastikan nama penerima dan nominal sudah benar sebelum membayar.</p>
    `;
  }

  return `
    <strong>🏦 Transfer Bank ${method}</strong>
    <p>Nomor rekening: ${STORE.bank[method]}</p>
    <p>Atas nama: ${STORE.bankName}</p>
    <p><strong>Total: ${formatRupiah(total)}</strong></p>
    <p>Pastikan rekening tujuan sesuai dengan informasi resmi toko.</p>
  `;
}

/* ORDER FORM */

$("orderForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length) {
    alert("Keranjang kosong.");
    closeCheckout();
    return;
  }

  const method = document.querySelector(
    'input[name="payment"]:checked'
  )?.value;

  if (!method) {
    alert("Silakan pilih metode pembayaran.");
    return;
  }

  const name = $("customerName").value.trim();
  const phone = $("customerPhone").value.trim();
  const address = $("customerAddress").value.trim();

  if (!name || !phone || !address) {
    alert("Lengkapi semua data checkout.");
    return;
  }

  const orderId = "BYD-" + Date.now().toString().slice(-8);
  const total = getTotal();

  currentOrder = {
    id: orderId,
    name,
    phone,
    address,
    payment: method,
    items: cart.map(item => ({ ...item })),
    total,
    status: "Menunggu Pembayaran",
    date: new Date().toISOString()
  };

  const orders = JSON.parse(localStorage.getItem("bydOrders") || "[]");
  orders.push(currentOrder);
  localStorage.setItem("bydOrders", JSON.stringify(orders));

  $("checkoutForm").classList.add("hidden");
  $("paymentInstruction").classList.remove("hidden");

  $("orderNumber").textContent = "Nomor pesanan: " + orderId;
  $("paymentDetails").innerHTML = getPaymentInstructions(method, total);

  // QRIS fallback: tampilkan pesan jika gambar tidak ditemukan.
  if (method === "QRIS") {
    const image = $("qrisImage");
    const fallback = $("qrisFallback");

    image.addEventListener("error", () => {
      image.classList.add("hidden");
      fallback.classList.remove("hidden");
    });

    image.addEventListener("load", () => {
      image.classList.remove("hidden");
      fallback.classList.add("hidden");
    });

    if (image.complete && image.naturalWidth === 0) {
      image.classList.add("hidden");
      fallback.classList.remove("hidden");
    }
  }
});

/* CONFIRM ORDER */

$("confirmPayment").addEventListener("click", () => {
  if (!currentOrder) return;

  const itemText = currentOrder.items
    .map(item => `${item.name} x${item.qty}`)
    .join("\n");

  const message = [
    "Halo PARFUM BYD, saya ingin mengonfirmasi pesanan.",
    "",
    `Nomor pesanan: ${currentOrder.id}`,
    `Nama: ${currentOrder.name}`,
    `Nomor HP: ${currentOrder.phone}`,
    `Metode pembayaran: ${currentOrder.payment}`,
    `Total: ${formatRupiah(currentOrder.total)}`,
    `Alamat: ${currentOrder.address}`,
    "",
    "Pesanan:",
    itemText,
    "",
    "Mohon konfirmasi pesanan saya."
  ].join("\n");

  const url = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

/* BACK TO SHOP */

$("backToShop").addEventListener("click", () => {
  if (currentOrder) {
    cart = [];
    saveCart();
  }

  currentOrder = null;
  $("orderForm").reset();
  closeCheckout();
});

/* CONTACT LINKS */

$("waContact").href =
  `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Halo PARFUM BYD, saya ingin bertanya tentang stok parfum.")}`;

$("igContact").href = `https://instagram.com/${STORE.instagram}`;
$("emailContact").href = `mailto:${STORE.email}`;

/* MOBILE MENU */

$("menuToggle").addEventListener("click", () => {
  $("navMenu").classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    $("navMenu").classList.remove("open");
  });
});

/* LOADER */

window.addEventListener("load", () => {
  setTimeout(() => {
    $("loader").classList.add("hide");
  }, 500);
});

/* INITIALIZE */

renderProducts();
renderCart();
