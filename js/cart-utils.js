
const CART_STORAGE_KEY = "limitedShopCart";

let cart = loadCartFromStorage();

function loadCartFromStorage() {
  const raw = localStorage.getItem(CART_STORAGE_KEY);
  return raw ? JSON.parse(raw) : {};
}

function saveCartToStorage() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  cart[productId] = (cart[productId] || 0) + 1;
  saveCartToStorage();
  updateCartBadge();
}

function removeFromCart(productId) {
  delete cart[productId];
  saveCartToStorage();
  updateCartBadge();
}

function getCartItemCount() {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function getCartTotal() {
  let total = 0;
  for (const productId in cart) {
    const product = products.find((p) => p.id === Number(productId));
    if (product) {
      total += product.price * cart[productId];
    }
  }
  return total;
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = getCartItemCount();
  }
}
