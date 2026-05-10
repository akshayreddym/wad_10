let currentUser = null;
let cart = [];
const users = [];

const products = [
  { id: 1, name: "Running Shoes", category: "Footwear",    price: 59.99, emoji: "👟" },
  { id: 2, name: "Denim Jacket",  category: "Clothing",    price: 49.99, emoji: "🧥" },
  { id: 3, name: "Sunglasses",    category: "Accessories", price: 24.99, emoji: "🕶️" },
  { id: 4, name: "Backpack",      category: "Bags",        price: 39.99, emoji: "🎒" },
];

document.addEventListener("DOMContentLoaded", () => {
  showPage("login");
  renderProducts();
});

function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(name + "Page").classList.add("active");
  if (name === "cart") renderCart();
}

function handleRegister(e) {
  e.preventDefault();
  const name     = document.getElementById("regName").value.trim();
  const email    = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;
  if (users.find(u => u.email === email)) { showToast("Email already registered!"); return; }
  users.push({ name, email, password });
  showToast("Registered! Please login.");
  showPage("login");
  e.target.reset();
}

function handleLogin(e) {
  e.preventDefault();
  const email    = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) { showToast("Invalid email or password."); return; }
  currentUser = user;
  document.getElementById("authLink").textContent = "Logout";
  document.getElementById("authLink").setAttribute("onclick", "logout()");
  showToast("Welcome, " + user.name + "!");
  showPage("catalog");
  e.target.reset();
}

function logout() {
  currentUser = null;
  cart = [];
  updateCartCount();
  document.getElementById("authLink").textContent = "Login";
  document.getElementById("authLink").setAttribute("onclick", "showPage('login')");
  showPage("login");
}

function renderProducts() {
  document.getElementById("productGrid").innerHTML = products.map(p => `
    <div class="col">
      <div class="card h-100 text-center">
        <div class="card-body">
          <div class="product-img">${p.emoji}</div>
          <h6 class="card-title mt-2">${p.name}</h6>
          <p class="text-muted small">${p.category}</p>
          <p class="text-danger fw-bold">$${p.price.toFixed(2)}</p>
        </div>
        <div class="card-footer">
          <button class="btn btn-dark btn-sm w-100" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

function addToCart(productId) {
  if (!currentUser) { showToast("Please login to add items."); return; }
  const product  = products.find(p => p.id === productId);
  const existing = cart.find(i => i.product.id === productId);
  existing ? existing.qty++ : cart.push({ product, qty: 1 });
  updateCartCount();
  showToast(product.name + " added to cart!");
}

function updateCartCount() {
  document.getElementById("cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.product.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.product.id !== productId);
  updateCartCount();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.product.id !== productId);
  updateCartCount();
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  if (cart.length === 0) {
    container.innerHTML = `<div class="alert alert-secondary">🛒 Your cart is empty.</div>`;
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="card mb-2">
      <div class="card-body d-flex align-items-center gap-3">
        <span style="font-size:32px">${item.product.emoji}</span>
        <div class="flex-grow-1">
          <strong>${item.product.name}</strong>
          <div class="text-muted small">$${item.product.price.toFixed(2)} each</div>
        </div>
        <div class="d-flex align-items-center gap-2">
          <button class="btn btn-outline-secondary btn-sm" onclick="changeQty(${item.product.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button class="btn btn-outline-secondary btn-sm" onclick="changeQty(${item.product.id}, +1)">+</button>
        </div>
        <strong class="text-danger">$${(item.product.price * item.qty).toFixed(2)}</strong>
        <button class="btn btn-outline-danger btn-sm" onclick="removeFromCart(${item.product.id})">✕</button>
      </div>
    </div>
  `).join("");
}

function showToast(msg) {
  document.getElementById("toastMsg").textContent = msg;
  const toastEl = document.getElementById("toast");
  const toast = new bootstrap.Toast(toastEl, { delay: 2500 });
  toast.show();
}

function hideToast() {
  bootstrap.Toast.getInstance(document.getElementById("toast"))?.hide();
}