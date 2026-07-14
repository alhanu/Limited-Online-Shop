# Limited Online Shop

A small 2-page shop built with HTML, Bootstrap 5, and vanilla JavaScript.

## Pages
- `index.html` – product list, search bar, category filter, add to cart
- `cart.html` – shows items added to the cart, lets you remove an item, shows the total

## How to run
No build step needed. Just open `index.html` in a browser
(or serve the folder with any static server, e.g. `python3 -m http.server`).

## Project structure
```
online-shop/
├── index.html          Home page
├── cart.html            Cart page
├── css/
│   └── style.css        Custom styles (on top of Bootstrap 5)
└── js/
    ├── data.js           Global product list + categories (sample data)
    ├── cart-utils.js     Shared cart logic (add/remove/count/total)
    ├── main.js           Home page logic (render, search, filter)
    └── cart.js           Cart page logic (render, remove, total)
```

## Notes
- Product images are generated as inline SVG placeholders, so the project
  works fully offline (no external image URLs).
- The cart is kept in a global `cart` object and saved to `localStorage`,
  so it is remembered when you move between the home page and the cart page.
- Bonus features included: search by product title, and category filter dropdown.
