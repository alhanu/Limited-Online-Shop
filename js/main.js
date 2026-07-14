const productListEl = document.getElementById("product-list");
const searchInputEl = document.getElementById("search-input");
const categorySelectEl = document.getElementById("category-select");
const noResultsMsgEl = document.getElementById("no-results-msg");

function populateCategoryOptions() {
  CATEGORIES.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelectEl.appendChild(option);
  });
}

function createProductCard(product) {
  const col = document.createElement("div");
  col.className = "col-12 col-sm-6 col-lg-4";

  col.innerHTML = `
    <article class="product-card">
      <img src="${product.image}" alt="${product.title}" />
      <div class="card-body">
        <p class="category-badge">${product.category}</p>
        <h2 class="h5">${product.title}</h2>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${product.id}">
            Add to cart
          </button>
        </div>
      </div>
    </article>
  `;

  return col;
}

function renderProducts(productsToRender) {
  productListEl.innerHTML = "";

  if (productsToRender.length === 0) {
    noResultsMsgEl.classList.remove("d-none");
    return;
  }
  noResultsMsgEl.classList.add("d-none");

  productsToRender.forEach((product) => {
    productListEl.appendChild(createProductCard(product));
  });
}

function applyFilters() {
  const searchTerm = searchInputEl.value.trim().toLowerCase();
  const selectedCategory = categorySelectEl.value;

  const filtered = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm);
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

productListEl.addEventListener("click", (event) => {
  const button = event.target.closest(".add-to-cart-btn");
  if (!button) return;

  const productId = Number(button.dataset.id);
  addToCart(productId);

  const originalText = button.textContent;
  button.textContent = "Added!";
  button.disabled = true;
  setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
  }, 700);
});

searchInputEl.addEventListener("input", applyFilters);
categorySelectEl.addEventListener("change", applyFilters);

populateCategoryOptions();
renderProducts(products);
updateCartBadge();
