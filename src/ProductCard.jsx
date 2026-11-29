import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { formatPrice, productHref } from './catalog.js';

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
              <div className="card-offer">
                <strong>{formatPrice(product.offer.priceCents)}</strong>
                <span>{product.offer.packSize}</span>
              </div>
              {product.offer.sample && <span className="offer-note">Sample price and pack</span>}
            </div>
          </a>
          <FavouriteButton product={product} saved={favourites.includes(product.id)} onToggle={onToggle} />
          <button type="button" className="add" disabled={!product.offer.available} onClick={() => onAdd(product.id, 1)}>
            {product.offer.available && <Plus aria-hidden="true" />}
            {product.offer.available ? 'Add to Cart' : 'Sold out'}
            {!product.offer.available && product.offer.sample && ' (sample)'}
            <span className="sr-only">, {product.name}</span>
          </button>
        </article>
      ))}
    </div>
  );
}
