import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, ChevronDown, ChevronLeft, ChevronRight, HeartHandshake, Leaf,
  Menu, Minus, Plus, Search, ShoppingCart, Smile, Truck, UserRound, X,
} from 'lucide-react';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/dm-sans/wght-italic.css';
import { categories, collectionHref, collectionNames, productHref, products } from './catalog.js';
import ProductPage from './ProductPage.jsx';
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
const params = new URLSearchParams(window.location.search);
const productId = params.get('product');
const activeProduct = products.find(({ id }) => id === productId);
const requestedCollection = params.get('collection');
const initialFilter = collectionNames.includes(requestedCollection) ? requestedCollection : 'Best Sellers';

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

function ProductCard({ product, onAdd }) {
  return (
    <article className="product">
      <a className="product-link" href={productHref(product.id)}>
        <div className="product-photo">
          <img src={product.photos[0]} alt="" loading="lazy" />
          {product.featured && <span>Bestseller</span>}
        </div>
        <div className="product-info">
          <p>{product.type}</p>
          <h3>{product.name}</h3>
        </div>
      </a>
      <button type="button" className="add" onClick={() => onAdd(product.id, 1)}>
        <Plus aria-hidden="true" /> Add to Cart<span className="sr-only">, {product.name}</span>
      </button>
    </article>
  );
}

function Brand() {
  return (
    <a className="brand" href="./" aria-label="Together 420 home">
      together<span>420</span><span className="brand-sun" aria-hidden="true"><i /><i /><i /><i /></span>
    </a>
  );
}

function ShopNavigation({ onSelect, aboutHref }) {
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
                <button type="button" onClick={() => {
                  setOpenMenu(null);
                  onSelect(item);
                }}>{item === label ? `All ${item}` : item}</button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <a href={aboutHref} onClick={() => setOpenMenu(null)}>About</a>
    </nav>
  );
}

function App() {
  const [announcement, setAnnouncement] = useState(0);
  const [filter, setFilter] = useState(initialFilter);
  const [panel, setPanel] = useState(null);
  const dialogRef = useRef(null);
  const [query, setQuery] = useState('');
  const [bag, setBag] = useState(readCart);
  const aboutHref = productId ? './#about' : '#about';
  const count = Object.values(bag).reduce((total, quantity) => total + quantity, 0);
  const shown = filter === 'Best Sellers'
    ? products.slice(0, 4)
    : products.filter((product) => filter === 'All Products' || product.categories.includes(filter));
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
    const restoreCart = (event) => {
      if (event.persisted) setBag(readCart());
    };
    window.addEventListener('pageshow', restoreCart);
    return () => window.removeEventListener('pageshow', restoreCart);
  }, []);

  useEffect(() => {
    if (activeProduct) document.title = `${activeProduct.name} | Together 420`;
    else if (productId) document.title = 'Product unavailable | Together 420';
    else if (window.location.hash === '#collection' || window.location.hash === '#about') {
      document.querySelector(window.location.hash)?.scrollIntoView();
    }
  }, []);

  function shop(nextFilter) {
    const product = products.find(({ name }) => name === nextFilter);
    if (product || productId) {
      window.location.assign(product ? productHref(product.id) : collectionHref(nextFilter));
      return;
    }
    setFilter(nextFilter);
    setPanel(null);
    window.history.replaceState(null, '', collectionHref(nextFilter));
    requestAnimationFrame(() => {
      document.getElementById('collection-title').focus({ preventScroll: true });
      document.getElementById('collection').scrollIntoView({ block: 'start' });
    });
  }

  function changeQuantity(id, change) {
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
          <ShopNavigation onSelect={shop} aboutHref={aboutHref} />
          <div className="controls">
            <button className="icon-button" aria-label="Search products" onClick={() => setPanel('search')}><Search /></button>
            <button className="icon-button account" aria-label="Account" onClick={() => setPanel('account')}><UserRound /></button>
            <button className="icon-button bag" aria-label={`Shopping cart, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={() => setPanel('bag')}><ShoppingCart />{count > 0 && <span>{count}</span>}</button>
          </div>
        </div>
      </header>

      {activeProduct ? (
        <main className="shell product-page">
          <ProductPage product={activeProduct} onAdd={addToCart} />
          <section className="related-products" aria-labelledby="related-title">
            <h2 id="related-title">You may also like</h2>
            <div className="product-grid">
              {products.filter(({ id }) => id !== activeProduct.id).map((product) => (
                <ProductCard key={product.id} product={product} onAdd={addToCart} />
              ))}
            </div>
          </section>
        </main>
      ) : productId ? (
        <main className="shell product-unavailable">
          <h1>Product unavailable</h1>
          <a className="pill" href={collectionHref('All Products')}>Browse All Products <ArrowRight /></a>
        </main>
      ) : (
        <main>
          <section className="hero" aria-labelledby="hero-title">
            <div className="shell hero-inner">
              <h1 id="hero-title">
                Good Vibes.<br /><span>Together.</span>
              </h1>
              <p>CBD-infused sparkling drinks and snacks for taking a moment, together.</p>
              <button className="pill" onClick={() => shop('All Products')}>Shop the Collection <ArrowRight /></button>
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
                  <button key={category.name} type="button" className="category" onClick={() => shop(category.name)}>
                    <img src={category.photo} alt="" />
                    <span>{category.name} <ArrowRight aria-hidden="true" /></span>
                  </button>
                ))}
              </nav>
            </section>
            <section className="collection" id="collection" aria-labelledby="collection-title">
              <div className="collection-intro">
                <h2 id="collection-title" tabIndex={-1}>{filter === 'Best Sellers' ? 'Our Best Sellers' : filter}</h2>
                {filter === 'Best Sellers' && <p>Meet the sparkling drinks and snacks our customers reach for first.</p>}
                <button className="pill pill-small" onClick={() => shop(filter === 'Best Sellers' ? 'All Products' : 'Best Sellers')}>
                  {filter === 'Best Sellers' ? 'Shop All Products' : 'Shop Best Sellers'} <ArrowRight />
                </button>
              </div>
              <div className="product-grid">
                {shown.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}
              </div>
            </section>
            <section className="about" id="about" aria-labelledby="about-title">
              <div>
                <h2 id="about-title">Make time for together.</h2>
                <p>Bring something to share, from fruit-forward sparkling drinks to oat bars and gummies.</p>
              </div>
              <div className="about-actions">
                <button className="pill pill-small" onClick={() => shop('Drinks')}>Shop Drinks <ArrowRight /></button>
                <button className="pill pill-small" onClick={() => shop('Snacks')}>Shop Snacks <ArrowRight /></button>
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
              {products.filter(({ id }) => bag[id]).map(({ id, name }) => (
                <li key={id}>
                  <a href={productHref(id)}>{name}</a>
                  <div className="quantity">
                    <button aria-label={`Remove one ${name}`} onClick={() => changeQuantity(id, -1)}><Minus /></button>
                    <span aria-live="polite">{bag[id]}</span>
                    <button aria-label={`Add one ${name}`} onClick={() => changeQuantity(id, 1)}><Plus /></button>
                  </div>
                </li>
              ))}
            </ul>
            <p className="notice">Checkout is unavailable in this storefront preview.</p>
          </>}
          {panel === 'menu' && <ul className="dialog-list">
            {['All Products', ...categories.map((category) => category.name)].map((name) => <li key={name}><button onClick={() => {
              closePanel();
              shop(name);
            }}>{name}</button></li>)}
            <li><a href={aboutHref} onClick={closePanel}>About</a></li>
          </ul>}
          {panel === 'account' && <p>Customer accounts are unavailable in this storefront preview.</p>}
        </div>}
      </dialog>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
