const cartItemsEl = document.getElementById("cart-items");
const cartEmptyMsgEl = document.getElementById("cart-empty-msg");
const cartTotalEl = document.getElementById("cart-total");

function createCartItem(product, quantity) {
  const row = document.createElement("div");
  row.className = "cart-item d-flex align-items-center gap-3";

  const subtotal = product.price * quantity;

  row.innerHTML = `
    <img src="${product.image}" alt="${product.title}" />
    <div class="flex-grow-1">
      <h2 class="h6 mb-1">${product.title}</h2>
      <p class="mb-0 text-muted">Quantity: ${quantity}</p>
      <p class="mb-0 text-muted">Price: $${product.price.toFixed(2)}</p>
    </div>
    <div class="text-end">
      <p class="fw-bold mb-2">$${subtotal.toFixed(2)}</p>
      <button class="btn btn-outline-danger btn-sm remove-btn" data-id="${product.id}">
        Remove
      </button>
    </div>
  `;

  return row;
}

function renderCart() {
  cartItemsEl.innerHTML = "";

  const productIds = Object.keys(cart);

  if (productIds.length === 0) {
    cartEmptyMsgEl.classList.remove("d-none");
    cartTotalEl.textContent = "$0.00";
    return;
  }
  cartEmptyMsgEl.classList.add("d-none");

  productIds.forEach((idString) => {
    const product = products.find((p) => p.id === Number(idString));
    if (product) {
      cartItemsEl.appendChild(createCartItem(product, cart[idString]));
    }
  });

  cartTotalEl.textContent = "$" + getCartTotal().toFixed(2);
}

cartItemsEl.addEventListener("click", (event) => {
  const button = event.target.closest(".remove-btn");
  if (!button) return;

  const productId = Number(button.dataset.id);
  removeFromCart(productId);
  renderCart();
});

updateCartBadge();
renderCart();
