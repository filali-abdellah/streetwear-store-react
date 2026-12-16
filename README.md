# MONOLITH SUPPLY — Streetwear Store (React)

A responsive streetwear storefront built as a portfolio project with **Vite + React**,
**JavaScript** and **Bootstrap** with custom CSS. Browse a small demo catalogue, filter and
search products, open a quick-view modal, manage a cart that survives page reloads, and walk
through a complete checkout flow.

> **Demo only:** checkout is a front-end simulation. No real payments are processed, no card
> details are collected, and no order data ever leaves the browser.

## Features

- **Product grid** — 8 streetwear products defined in `src/data/products.js` (name, price in
  MAD, category, description, sizes) with generated studio product photography and a
  Monolith Supply brand logo, embedded as data URIs in `src/data/images.js`.
- **Category filter** — filter the grid by Hoodies, T-Shirts, Pants, Jackets or Accessories.
- **Search** — live search across product name, category and description, with an empty
  state and a "clear filters" action.
- **Quick-view modal** — product details with size selection (validated), quantity picker and
  add-to-cart. Closes with the backdrop, the close button or the Escape key.
- **Cart drawer** — slide-in cart with per-size line items, quantity +/−, remove, and a live
  subtotal. The same product in two sizes stays as two separate lines.
- **Persistent cart** — cart contents are saved to `localStorage` and restored on reload.
- **Demo checkout** — validated form (name, email, phone, city, address), order summary with
  subtotal + flat demo shipping, cash-on-delivery / card (demo) choice, and an
  order-confirmation screen with a generated reference. Submitting clears the cart.
- **Responsive design** — Bootstrap grid plus custom CSS; works from small phones to desktop.

## Tech stack

- [Vite](https://vite.dev/) — dev server and build tool
- [React](https://react.dev/) 18 — UI, with `useState` / `useReducer` + Context for cart state
- JavaScript (ES modules) — no TypeScript
- [Bootstrap](https://getbootstrap.com/) 5 — layout and components, plus custom CSS in
  `src/index.css`

## Getting started

Requirements: Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Build for production (output in dist/)
npm run build

# 4. Preview the production build locally
npm run preview
```

## Project structure

```
streetwear-store-react/
├── index.html                  # Vite entry page
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                # React root, Bootstrap CSS + custom CSS imports
    ├── App.jsx                 # Page composition, filter/search/view state
    ├── index.css               # Custom styles on top of Bootstrap
    ├── data/
    │   └── products.js         # Demo catalogue (8 products) + category list
    ├── context/
    │   └── CartContext.jsx     # Cart state (useReducer) + localStorage persistence
    ├── lib/
    │   └── format.js           # MAD price formatting
    └── components/
        ├── Header.jsx          # Sticky navbar with cart badge
        ├── ProductGrid.jsx     # Search, category filter, product grid
        ├── ProductCard.jsx     # Single product card
        ├── QuickView.jsx       # Product modal: size, quantity, add to cart
        ├── CartDrawer.jsx      # Slide-in cart with quantities and subtotal
        ├── CheckoutForm.jsx    # Demo checkout form + order confirmation
        └── Footer.jsx
```

## Screenshots

_Screenshots coming soon._ To add your own, run `npm run dev`, capture the shop, quick-view,
cart drawer and checkout screens, save them under `docs/screenshots/`, and link them here.

## Notes

- Prices are in Moroccan dirhams (MAD) and formatted with `Intl.NumberFormat`.
- This is a front-end portfolio piece: there is no backend, database or payment provider.
  Wiring it to a real API (for example Laravel + MySQL) would be the natural next step.

## Author

**Filali Abdellah** — OFPPT Développement Digital, Web Full Stack student.

- GitHub: https://github.com/filali-abdellah
- Fiverr: https://www.fiverr.com/filaliabdel1

## License

[MIT](LICENSE) © 2026 Filali Abdellah
