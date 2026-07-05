// ---- PRODUCTS ----
let products = [];
const productosContainer = document.getElementById("productos-container");

function formatPrice(price) {
  return "$ " + price.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

async function fetchProducts() {
  try {
    const res = await fetch("products.json");
    if (!res.ok) throw new Error("Error al cargar productos");
    products = await res.json();
    renderProducts(products);
  } catch (err) {
    console.error(err);
    if (productosContainer) {
      productosContainer.innerHTML =
        '<p class="col-span-full text-center text-on-surface-variant py-12">No se pudieron cargar los productos. Intenta recargar la página.</p>';
    }
  }
}

function renderProducts(productList) {
  if (!productosContainer) return;
  productosContainer.innerHTML = productList
    .map(
      (p) => `
    <div class="bg-surface rounded-lg overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-500 border border-primary/5">
      <div class="aspect-square ${p.bgClass || "bg-secondary-container/30"} overflow-hidden p-6">
        <img
          class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
          alt="${p.alt}"
          loading="lazy"
          src="${p.image}"
        />
      </div>
      <div class="p-6">
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-headline-sm text-headline-sm text-secondary">${p.name}</h3>
          ${p.badge ? `<span class="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-label-md font-label-md">${p.badge}</span>` : ""}
        </div>
        <p class="truncate text-body-md text-on-surface-variant mb-6 show-all-on-hover">${p.description}</p>
        <div class="flex items-center justify-between">
          <span class="text-headline-sm font-bold text-primary">${formatPrice(p.price)}</span>
          <button
            class="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-full bouncy-hover"
            data-product-id="${p.id}"
            onclick="addToCart(${p.id})"
            aria-label="Agregar ${p.name} al carrito"
          >
            <span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
            <span class="font-label-md">Añadir</span>
          </button>
        </div>
      </div>
    </div>`
    )
    .join("");
}

// ---- CART ----
let cart = [];

function loadCart() {
  try {
    const stored = localStorage.getItem("amigurumi-joy-cart");
    cart = stored ? JSON.parse(stored) : [];
  } catch {
    cart = [];
  }
}

function saveCart() {
  localStorage.setItem("amigurumi-joy-cart", JSON.stringify(cart));
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`"${product.name}" agregado al carrito`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  updateCartUI();
}

function clearCart() {
  if (cart.length === 0) return;
  cart = [];
  saveCart();
  updateCartUI();
  showToast("Carrito vaciado");
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find((p) => p.id === item.id);
    return total + (product ? product.price * item.qty : 0);
  }, 0);
}

function getCartCount() {
  return cart.reduce((count, item) => count + item.qty, 0);
}

function checkout() {
  if (cart.length === 0) {
    showToast("El carrito está vacío", true);
    return;
  }
  const total = getCartTotal();
  const confirmed = confirm(
    `¿Confirmas tu compra por ${formatPrice(total)}?\n\nTus amigurumis están listos para ser tejidos con amor.`
  );
  if (confirmed) {
    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
    showToast("Compra confirmada con éxito. Te contactaremos pronto.");
  }
}

function updateCartUI() {
  const count = getCartCount();
  const total = getCartTotal();
  const badge = document.getElementById("cart-badge");
  const cartItems = document.getElementById("cart-items");
  const cartEmpty = document.getElementById("cart-empty");
  const cartFooter = document.getElementById("cart-footer");
  const cartTotal = document.getElementById("cart-total");

  if (badge) {
    badge.textContent = count;
    if (count > 0) {
      badge.classList.remove("hidden");
      badge.classList.add("cart-badge-pop");
      setTimeout(() => badge.classList.remove("cart-badge-pop"), 300);
    } else {
      badge.classList.add("hidden");
    }
  }

  if (cartTotal) {
    cartTotal.textContent = formatPrice(total);
  }

  if (cartFooter) {
    cartFooter.classList.toggle("hidden", cart.length === 0);
  }

  renderCartItems(cartItems, cartEmpty);
}

function renderCartItems(container, emptyEl) {
  if (!container) return;

  const itemElements = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return "";
      return `
      <div class="cart-item">
        <img class="cart-item-img" src="${product.image}" alt="${product.alt}" />
        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <span class="cart-item-price">${formatPrice(product.price * item.qty)}</span>
          <div class="cart-item-qty">
            <button onclick="updateQty(${item.id}, -1)" aria-label="Reducir cantidad">−</button>
            <span>${item.qty}</span>
            <button onclick="updateQty(${item.id}, 1)" aria-label="Aumentar cantidad">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Eliminar producto">
          <span class="material-symbols-outlined">delete</span>
        </button>
      </div>`;
    })
    .join("");

  if (cart.length === 0 && emptyEl) {
    container.innerHTML = emptyEl.outerHTML;
  } else {
    container.innerHTML = itemElements;
  }
}

// ---- DRAWER ----
function openCart() {
  document.getElementById("cart-drawer").classList.add("cart-open");
  document.getElementById("cart-overlay").classList.remove("hidden");
  document.getElementById("cart-overlay").classList.add("cart-open");
  document.body.classList.add("cart-open");
  document.getElementById("cart-close").focus();
}

function closeCart() {
  document.getElementById("cart-drawer").classList.remove("cart-open");
  document.getElementById("cart-overlay").classList.remove("cart-open");
  document.body.classList.remove("cart-open");
  setTimeout(() => {
    document.getElementById("cart-overlay").classList.add("hidden");
  }, 300);
  document.getElementById("cart-btn").focus();
}

// ---- TOAST ----
function showToast(message, isWarning = false) {
  const existing = document.querySelector(".cart-toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "cart-toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  toast.addEventListener("animationend", (e) => {
    if (e.animationName === "toastOut") toast.remove();
  });
}

// ---- FORM VALIDATION ----
const TEXT_REGEX = /^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ0-9\s]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clearFieldError(input) {
  input.classList.remove("input-error");
  const existing = input.parentElement.querySelector(".error-message");
  if (existing) existing.remove();
}

function showFieldError(input, message) {
  input.classList.add("input-error");
  const existing = input.parentElement.querySelector(".error-message");
  if (existing) existing.remove();
  const errorEl = document.createElement("p");
  errorEl.className = "error-message";
  errorEl.textContent = message;
  input.parentElement.appendChild(errorEl);
}

function validateForm(event) {
  const form = event.target;
  const nameInput = form.querySelector('input[name="name"]');
  const emailInput = form.querySelector('input[name="email"]');
  const messageInput = form.querySelector('textarea[name="message"]');
  const statusDiv = document.getElementById("contact-form-status");

  let isValid = true;
  clearFieldError(nameInput);
  clearFieldError(emailInput);
  clearFieldError(messageInput);
  if (statusDiv) statusDiv.textContent = "";

  const nameValue = nameInput.value.trim();
  if (!nameValue) {
    showFieldError(nameInput, "El nombre es obligatorio");
    isValid = false;
  } else if (nameValue.length < 3) {
    showFieldError(nameInput, "El nombre debe tener al menos 3 caracteres");
    isValid = false;
  } else if (!TEXT_REGEX.test(nameValue)) {
    showFieldError(nameInput, "El nombre contiene caracteres no permitidos");
    isValid = false;
  } else {
    nameInput.classList.add("input-success");
  }

  const emailValue = emailInput.value.trim();
  if (!emailValue) {
    showFieldError(emailInput, "El email es obligatorio");
    isValid = false;
  } else if (!EMAIL_REGEX.test(emailValue)) {
    showFieldError(emailInput, "El formato del email no es válido");
    isValid = false;
  } else {
    emailInput.classList.add("input-success");
  }

  const messageValue = messageInput.value.trim();
  if (!messageValue) {
    showFieldError(messageInput, "El mensaje es obligatorio");
    isValid = false;
  } else if (messageValue.length < 50) {
    showFieldError(messageInput, "El mensaje debe tener al menos 50 caracteres");
    isValid = false;
  } else if (!TEXT_REGEX.test(messageValue)) {
    showFieldError(messageInput, "El mensaje contiene caracteres no permitidos");
    isValid = false;
  } else {
    messageInput.classList.add("input-success");
  }

  if (!isValid) {
    event.preventDefault();
    if (statusDiv) {
      statusDiv.textContent = "Corrige los errores antes de enviar";
      statusDiv.className = "form-status-error";
    }
  }
}

function clearSuccessStyles(form) {
  form.querySelectorAll(".input-success").forEach((el) => {
    el.classList.remove("input-success");
  });
}

// ---- INIT ----
document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  fetchProducts().then(() => {
    updateCartUI();
  });

  document.getElementById("cart-btn").addEventListener("click", openCart);
  document.getElementById("cart-close").addEventListener("click", closeCart);
  document.getElementById("cart-overlay").addEventListener("click", closeCart);
  document.getElementById("cart-checkout").addEventListener("click", checkout);
  document.getElementById("cart-clear").addEventListener("click", () => {
    if (cart.length === 0) return;
    if (confirm("¿Vaciar todo el carrito?")) clearCart();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });

  document.getElementById("cart-drawer").addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", validateForm);

    form.querySelectorAll("input, textarea").forEach((input) => {
      input.addEventListener("input", () => clearFieldError(input));
      input.addEventListener("focus", () => clearFieldError(input));
    });

    form.addEventListener("reset", () => {
      form.querySelectorAll(".input-error, .input-success").forEach((el) => {
        el.classList.remove("input-error", "input-success");
      });
      form.querySelectorAll(".error-message").forEach((el) => el.remove());
      const statusDiv = document.getElementById("contact-form-status");
      if (statusDiv) {
        statusDiv.textContent = "";
        statusDiv.className = "";
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });
});
