import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Heart, Truck } from 'lucide-react';
import { ProductGrid } from './ProductCard.jsx';
import { categories, collectionHref, products } from './catalog.js';

const collectionCopy = {
  'All Products': 'Shop our sparkling drinks, fruit gummies and oat bars.',
  'Best Sellers': 'Discover some of our most-loved drinks and snacks.',
  Drinks: 'Find your next sparkling drink, from bright citrus to berry blends.',
  Snacks: 'Something sweet to share, from chewy fruit gummies to chocolate oat bars.',
  'Snack Bars': 'Grab a chocolate-studded oat bar for a break on the go.',
  'More Goodies': 'Find something extra to add to your next order.',
};

function BrowseBreadcrumb({ title }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="./">Home</a></li>
        <li><ChevronRight aria-hidden="true" /><span aria-current="page">{title}</span></li>
      </ol>
    </nav>
  );
}

export function CollectionPage({ name, ...grid }) {
  const [sort, setSort] = useState('featured');
  const category = categories.find((item) => item.name === name);
  const matching = name === 'Best Sellers' ? products.slice(0, 4)
    : products.filter((product) => name === 'All Products' || product.categories.includes(name));
  const items = sort === 'featured' ? matching : [...matching].sort((a, b) =>
    sort === 'a-z' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
  );

  return (
    <main className="shell browse-page">
      <BrowseBreadcrumb title={name} />
      <section className="browse-heading collection-heading">
        <div>
          <h1>{name}</h1>
          <p>{collectionCopy[name]}</p>
        </div>
        {category && <img src={category.photo} alt="" />}
      </section>
      <nav className="collection-options" aria-label="Shop by category">
        {['All Products', ...categories.map(({ name }) => name), 'Best Sellers'].map((option) => (
          <a key={option} href={collectionHref(option)} aria-current={name === option ? 'page' : undefined}>
            {option}
          </a>
        ))}
      </nav>
      <section id="collection" aria-label={`${name} products`}>
        <div className="collection-tools">
          <p role="status">{items.length} {items.length === 1 ? 'product' : 'products'}</p>
          <label>
            Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="a-z">Name: A–Z</option>
              <option value="z-a">Name: Z–A</option>
            </select>
          </label>
        </div>
        <ProductGrid items={items} {...grid} />
      </section>
    </main>
  );
}

export function DealsPage() {
  return (
    <main className="shell browse-page">
      <BrowseBreadcrumb title="Deals" />
      <div className="browse-heading"><div><h1>Deals</h1></div></div>
      <section className="shipping-deal" aria-labelledby="deal-title">
        <div className="shipping-deal-copy">
          <Truck aria-hidden="true" />
          <h2 id="deal-title">Free shipping on orders over $50</h2>
          <a className="pill" href={collectionHref('All Products')}>Shop the Collection <ArrowRight aria-hidden="true" /></a>
        </div>
        <div className="shipping-deal-photo" aria-hidden="true" />
      </section>
    </main>
  );
}

export function FavouritesPage({ favourites, ...grid }) {
  const items = products.filter(({ id }) => favourites.includes(id));
  return (
    <main className="shell browse-page">
      <BrowseBreadcrumb title="Favourites" />
      <section className="browse-heading">
        <div>
          <h1>Favourites</h1>
          <p role="status">{items.length} saved {items.length === 1 ? 'product' : 'products'}</p>
        </div>
      </section>
      {items.length > 0 ? (
        <ProductGrid items={items} favourites={favourites} {...grid} />
      ) : (
        <div className="favourites-empty">
          <Heart aria-hidden="true" />
          <h2>No favourites yet</h2>
          <p>Tap the heart on any product to save it here.</p>
          <a className="pill pill-small" href={collectionHref('All Products')}>
            Browse Products <ArrowRight aria-hidden="true" />
          </a>
        </div>
      )}
    </main>
  );
}
