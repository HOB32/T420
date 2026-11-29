# Together 420 storefront

A React and Vite storefront template based on the Together 420 design reference. The homepage includes a lifestyle hero, product categories, best sellers, search, product pages, category browsing, deals, favourites, and a demo cart.

## Run locally

```sh
npm ci
npm run dev
```

Run `npm run build` to compile the site into `dist/`, and `npm run preview` to serve that build.

## Edit the template

- `src/catalog.js` holds the catalog, category labels, product copy, and photo references.
- `src/main.jsx` holds the storefront layout and cart state.
- `src/ProductPage.jsx` holds the product gallery, breadcrumbs, and purchase controls.
- `src/style.css` holds the theme and responsive layouts.
- `public/images/` contains generated WebP mockups for the hero and product imagery.

The catalog and shipping copy come from the design direction and are sample content. The demo cart persists within the current browser tab. Favourites are stored in the current browser. Checkout, inventory, accounts and payments are unconnected.

Product offers use sample USD prices, pack sizes, and stock for preview. Replace offers and illustrative photos with approved product data and assets. Fill the ingredient, allergen, and CBD content fields with verified values before launch.
