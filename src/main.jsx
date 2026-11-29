import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Heart, HeartHandshake, Leaf,
  Menu, Minus, Plus, Search, ShoppingCart, Smile, Truck, UserRound, X,
} from 'lucide-react';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/dm-sans/wght-italic.css';
import { categories, collectionHref, collectionNames, productHref, products } from './catalog.js';
import ProductPage from './ProductPage.jsx';
import { ProductGrid } from './ProductCard.jsx';
import { CollectionPage, DealsPage, FavouritesPage } from './BrowsePage.jsx';
import './style.css';

const benefits = [
  { Icon: Leaf, lines: ['Premium', 'CBD'] },
  { Icon: Smile, lines: ['Feel Good', 'Naturally'] },
  { Icon: Truck, lines: ['Fast & Free', 'Shipping Over $50'] },
  { Icon: HeartHandshake, lines: ['Together for', 'a Calmer, Happier You'] },
];

const shopMenus = [
  { label: 'Shop', items: ['All Products', 'Best Sellers', ...categories.map(({ name }) => name)] },
  { label: 'Drinks', items: ['Drinks', ...products.filter(({ categories }) => categories.includes('Drinks')).map(({ name }) => name)] },
  { label: 'Snacks', items: ['Snacks', 'Snack Bars', 'More Goodies'] },
];

const announcements = [
  'Free shipping on orders over $50  |  Feel good. Together.',
  'Good Vibes. Together.',
];

const cartKey = 'together420-cart';
const favouritesKey = 'together420-favourites';
const params = new URLSearchParams(window.location.search);
const productId = params.get('product');
const activeProduct = products.find(({ id }) => id === productId);
const requestedCollection = params.get('collection');
const collectionName = collectionNames.includes(requestedCollection) ? requestedCollection : null;
const page = params.get('page');
const isHome = !productId && !collectionName && page !== 'deals' && page !== 'favourites';

function readCart() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(cartKey) ?? '{}');
    return Object.fromEntries(products.flatMap(({ id }) => {
      const quantity = saved?.[id];
      return Number.isSafeInteger(quantity) && quantity > 0 ? [[id, quantity]] : [];
    }));
  } catch {
    return {};
  }
}

function readFavourites(fallback = []) {
  try {
    const saved = JSON.parse(localStorage.getItem(favouritesKey) ?? '[]');
    return Array.isArray(saved) ? products.flatMap(({ id }) => saved.includes(id) ? [id] : []) : fallback;
  } catch {
    return fallback;
  }
}

function shopHref(label) {
  const product = products.find(({ name }) => name === label);
  return product ? productHref(product.id) : collectionHref(label);
}

function Brand() {
  return (
    <a className="brand" href="./" aria-label="Together 420 home">
      together<span>420</span><span className="brand-sun" aria-hidden="true"><i /><i /><i /><i /></span>
    </a>
  );
}

function ShopNavigation({ aboutHref }) {
  const [openMenu, setOpenMenu] = useState(null);
  const navigationRef = useRef(null);

  useEffect(() => {
    if (!openMenu) return;
    const dismiss = (event) => {
      if (!navigationRef.current.contains(event.target)) setOpenMenu(null);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [openMenu]);

  return (
    <nav
      ref={navigationRef}
      aria-label="Main navigation"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && openMenu) {
          event.preventDefault();
          document.getElementById(`nav-trigger-${openMenu}`).focus();
          setOpenMenu(null);
        }
      }}
    >
      {shopMenus.map(({ label, items }) => (
        <div className="nav-disclosure" key={label}>
          <button
            id={`nav-trigger-${label}`}
            type="button"
            aria-expanded={openMenu === label}
            aria-controls={`nav-options-${label}`}
            onClick={() => setOpenMenu(openMenu === label ? null : label)}
          >
            {label} <ChevronDown aria-hidden="true" />
          </button>
          <ul className="nav-options" id={`nav-options-${label}`} hidden={openMenu !== label}>
            {items.map((item) => (
              <li key={item}>
                <a href={shopHref(item)} onClick={() => setOpenMenu(null)}>
                  {item === label ? `All ${item}` : item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <a href="?page=deals" aria-current={page === 'deals' ? 'page' : undefined} onClick={() => setOpenMenu(null)}>Deals</a>
      <a href={aboutHref} onClick={() => setOpenMenu(null)}>About</a>
    </nav>
  );
}

function App() {
  const [announcement, setAnnouncement] = useState(0);
  const [panel, setPanel] = useState(null);
  const dialogRef = useRef(null);
  const [query, setQuery] = useState('');
  const [bag, setBag] = useState(readCart);
  const [favourites, setFavourites] = useState(() => readFavourites());
  const aboutHref = isHome ? '#about' : './#about';
  const count = Object.values(bag).reduce((total, quantity) => total + quantity, 0);
  const results = products.filter((product) =>
    `${product.name} ${product.type}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (panel && !dialog.open) dialog.showModal();
  }, [panel]);

  useEffect(() => {
    try {
      sessionStorage.setItem(cartKey, JSON.stringify(bag));
    } catch {
      // Keep the cart usable when browser storage is unavailable.
    }
  }, [bag]);

  useEffect(() => {
    const restorePage = (event) => {
      if (event.persisted) {
        setBag(readCart());
        setFavourites(readFavourites());
      }
    };
    const syncFavourites = (event) => {
      if (event.key === favouritesKey || event.key === null) setFavourites(readFavourites());
    };
    window.addEventListener('pageshow', restorePage);
    window.addEventListener('storage', syncFavourites);
    return () => {
      window.removeEventListener('pageshow', restorePage);
      window.removeEventListener('storage', syncFavourites);
    };
  }, []);

  useEffect(() => {
    if (activeProduct) document.title = `${activeProduct.name} | Together 420`;
    else if (productId) document.title = 'Product unavailable | Together 420';
    else if (page === 'deals') document.title = 'Deals | Together 420';
    else if (page === 'favourites') document.title = 'Favourites | Together 420';
    else if (collectionName) document.title = `${collectionName} | Together 420`;
    if (window.location.hash === '#collection' || window.location.hash === '#about') {
      document.querySelector(window.location.hash)?.scrollIntoView();
    }
  }, []);

  function toggleFavourite(id) {
    const current = readFavourites(favourites);
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    try {
      localStorage.setItem(favouritesKey, JSON.stringify(next));
    } catch {
      // Keep favourites available in the current page when storage is unavailable.
    }
    setFavourites(next);
  }

  function changeQuantity(id, change) {
    if (change > 0 && !products.find((product) => product.id === id)?.offer.available) return;
    setBag((current) => {
      const next = { ...current };
      const quantity = (next[id] ?? 0) + change;
      if (quantity > 0) next[id] = quantity;
      else delete next[id];
      return next;
    });
  }

  function addToCart(id, quantity) {
    changeQuantity(id, quantity);
    setPanel('bag');
  }

  const grid = { onAdd: addToCart, favourites, onToggle: toggleFavourite };

  function closePanel() {
    dialogRef.current.close();
    setPanel(null);
  }

  return (
    <>
      <div className="announcement">
        <div className="shell announcement-inner">
          <button aria-label="Previous announcement" onClick={() => setAnnouncement((announcement + announcements.length - 1) % announcements.length)}><ChevronLeft /></button>
          <p aria-live="polite"><Leaf aria-hidden="true" />{announcements[announcement]}</p>
          <button aria-label="Next announcement" onClick={() => setAnnouncement((announcement + 1) % announcements.length)}><ChevronRight /></button>
        </div>
      </div>
      <header className="header">
        <div className="shell navigation">
          <button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setPanel('menu')}><Menu /></button>
          <Brand />
          <ShopNavigation aboutHref={aboutHref} />
          <div className="controls">
            <button className="icon-button" aria-label="Search products" onClick={() => setPanel('search')}><Search /></button>
            <button className="icon-button account" aria-label="Account" onClick={() => setPanel('account')}><UserRound /></button>
            <a className="icon-button favourites-link" href="?page=favourites" aria-label="Favourites" aria-current={page === 'favourites' ? 'page' : undefined}><Heart aria-hidden="true" /></a>
            <button className="icon-button bag" aria-label={`Shopping cart, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={() => setPanel('bag')}><ShoppingCart />{count > 0 && <span>{count}</span>}</button>
          </div>
        </div>
      </header>

      {activeProduct ? (
        <main className="shell product-page">
          <ProductPage product={activeProduct} saved={favourites.includes(activeProduct.id)} {...grid} />
          <section className="related-products" aria-labelledby="related-title">
            <h2 id="related-title">You may also like</h2>
            <ProductGrid items={products.filter(({ id }) => id !== activeProduct.id)} {...grid} />
          </section>
        </main>
      ) : productId ? (
        <main className="shell product-unavailable">
          <h1>Product unavailable</h1>
          <a className="pill" href={collectionHref('All Products')}>Browse All Products <ArrowRight /></a>
        </main>
      ) : page === 'deals' ? (
        <DealsPage />
      ) : page === 'favourites' ? (
        <FavouritesPage {...grid} />
      ) : collectionName ? (
        <CollectionPage name={collectionName} {...grid} />
      ) : (
        <main>
          <section className="hero" aria-labelledby="hero-title">
            <div className="shell hero-inner">
              <h1 id="hero-title">
                Good Vibes.<br /><span>Together.</span>
              </h1>
              <p>CBD-infused sparkling drinks and snacks for taking a moment, together.</p>
              <a className="pill" href={collectionHref('All Products')}>Shop the Collection <ArrowRight aria-hidden="true" /></a>
            </div>
          </section>

          <div className="benefits">
            <ul className="shell">
              {benefits.map(({ Icon, lines }) => <li key={lines[0]}><Icon aria-hidden="true" /><span>{lines[0]}<br />{lines[1]}</span></li>)}
            </ul>
          </div>

          <div className="shell">
            <section className="category-section" aria-labelledby="category-title">
              <h2 id="category-title">Shop by category</h2>
              <nav className="categories" aria-labelledby="category-title">
                {categories.map((category) => (
                  <a key={category.name} className="category" href={collectionHref(category.name)}>
                    <img src={category.photo} alt="" />
                    <span>{category.name} <ArrowRight aria-hidden="true" /></span>
                  </a>
                ))}
              </nav>
            </section>
            <section className="collection" id="collection" aria-labelledby="collection-title">
              <div className="collection-intro">
                <h2 id="collection-title">Our Best Sellers</h2>
                <p>Meet the sparkling drinks and snacks our customers reach for first.</p>
                <a className="pill pill-small" href={collectionHref('All Products')}>Shop All Products <ArrowRight aria-hidden="true" /></a>
              </div>
              <ProductGrid items={products.slice(0, 4)} {...grid} />
            </section>
            <section className="about" id="about" aria-labelledby="about-title">
              <div>
                <h2 id="about-title">Make time for together.</h2>
                <p>Bring something to share, from fruit-forward sparkling drinks to oat bars and gummies.</p>
              </div>
              <div className="about-actions">
                <a className="pill pill-small" href={collectionHref('Drinks')}>Shop Drinks <ArrowRight aria-hidden="true" /></a>
                <a className="pill pill-small" href={collectionHref('Snacks')}>Shop Snacks <ArrowRight aria-hidden="true" /></a>
              </div>
            </section>
          </div>
        </main>
      )}
      <footer><div className="shell"><Brand /><p>Storefront preview</p></div></footer>

      <dialog ref={dialogRef} className="drawer" aria-labelledby="drawer-title" onClose={() => setPanel(null)} onClick={(event) => {
        if (event.target === event.currentTarget) closePanel();
      }}>
        {panel && <div className="drawer-content">
          <div className="drawer-header">
            <h2 id="drawer-title">{{ search: 'Search', bag: 'Your cart', menu: 'Menu', account: 'Account' }[panel]}</h2>
            <button className="icon-button" aria-label="Close" onClick={closePanel}><X /></button>
          </div>
          {panel === 'search' && <>
            <label htmlFor="search-query">Find a drink or snack</label>
            <input id="search-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
            <ul className="dialog-list">
              {results.map((product) => (
                <li key={product.id}>
                  <a href={productHref(product.id)}>{product.name}</a><span>{product.type}</span>
                </li>
              ))}
            </ul>
            {results.length === 0 && <p>No products match your search.</p>}
          </>}
          {panel === 'bag' && <>
            {count === 0 && <p>Your cart is empty.</p>}
            <ul className="dialog-list">
              {products.filter(({ id }) => bag[id]).map(({ id, name, offer }) => (
                <li key={id}>
                  <a href={productHref(id)}>{name}</a>
                  <div className="quantity">
                    <button aria-label={`Remove one ${name}`} onClick={() => changeQuantity(id, -1)}><Minus /></button>
                    <span aria-live="polite">{bag[id]}</span>
                    <button aria-label={`Add one ${name}`} disabled={!offer.available} onClick={() => changeQuantity(id, 1)}><Plus /></button>
                  </div>
                </li>
              ))}
            </ul>
            <p className="notice">Checkout is unavailable in this storefront preview.</p>
          </>}
          {panel === 'menu' && <ul className="dialog-list">
            {['All Products', ...categories.map(({ name }) => name)].map((name) => (
              <li key={name}><a href={collectionHref(name)}>{name}</a></li>
            ))}
            <li><a href="?page=deals">Deals</a></li>
            <li><a href="?page=favourites">Favourites</a></li>
            <li><a href={aboutHref} onClick={closePanel}>About</a></li>
          </ul>}
          {panel === 'account' && <p>Customer accounts are unavailable in this storefront preview.</p>}
        </div>}
      </dialog>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
