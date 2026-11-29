import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { productHref } from './catalog.js';

export function FavouriteButton({ product, saved, onToggle }) {
  return (
    <button
      type="button"
      className="favourite-toggle"
      aria-label={`Favourite ${product.name}`}
      aria-pressed={saved}
      title={saved ? 'Remove from favourites' : 'Save to favourites'}
      onClick={() => onToggle(product.id)}
    >
      <Heart aria-hidden="true" />
    </button>
  );
}

export function ProductGrid({ items, onAdd, favourites, onToggle }) {
  return (
    <div className="product-grid">
      {items.map((product) => (
        <article className="product" key={product.id}>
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
          <FavouriteButton product={product} saved={favourites.includes(product.id)} onToggle={onToggle} />
          <button type="button" className="add" onClick={() => onAdd(product.id, 1)}>
            <Plus aria-hidden="true" /> Add to Cart<span className="sr-only">, {product.name}</span>
          </button>
        </article>
      ))}
    </div>
  );
}
