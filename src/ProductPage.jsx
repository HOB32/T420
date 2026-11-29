import React, { useState } from 'react';
import { ChevronRight, Minus, Plus, ShoppingCart } from 'lucide-react';
import { FavouriteButton } from './ProductCard.jsx';
import { collectionHref, formatPrice } from './catalog.js';

export default function ProductPage({ product, onAdd, saved, onToggle }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const category = product.categories[0];
  const { offer, details } = product;
  const productDetails = [
    ['Pack size', offer.packSize],
    ['Ingredients', details.ingredients],
    ['Allergens', details.allergens],
    ['CBD content', details.cbdContent],
  ];
  const photoAlts = [product.name, product.detailAlt];

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li><a href="./">Home</a></li>
          <li><ChevronRight aria-hidden="true" /><a href={collectionHref(category)}>{category}</a></li>
          <li><ChevronRight aria-hidden="true" /><span aria-current="page">{product.name}</span></li>
        </ol>
      </nav>
      <section className="product-detail" aria-labelledby="product-title">
        <div className="product-gallery">
          <div className="gallery-main" style={{ '--product-color': product.color }}>
            <img src={product.photos[activePhoto]} alt={photoAlts[activePhoto]} fetchPriority="high" />
          </div>
          <p className="photo-note">Illustrative product images</p>
          <div className="gallery-thumbs" role="group" aria-label="Product photos">
            {product.photos.map((src, index) => (
              <button
                key={src}
                type="button"
                aria-label={`View ${photoAlts[index]}`}
                aria-pressed={activePhoto === index}
                onClick={() => setActivePhoto(index)}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>
        <div className="product-summary">
          <p className="product-kind">{product.type}</p>
          <div className="product-title-row">
            <h1 id="product-title">{product.name}</h1>
            <FavouriteButton product={product} saved={saved} onToggle={onToggle} />
          </div>
          <div className="offer-summary">
            <strong>{formatPrice(offer.priceCents)}</strong>
            <span>{offer.packSize}</span>
          </div>
          <p className="offer-availability">
            <span className={offer.available ? 'stock-available' : 'stock-unavailable'}>
              {offer.available ? 'In stock' : 'Sold out'}
            </span>
            {offer.sample && <span className="offer-note">Sample price, pack and stock</span>}
          </p>
          <p className="product-description">{product.description}</p>
          {offer.available && <div className="product-purchase">
            <p id="product-quantity-label">Quantity</p>
            <div className="purchase-controls">
              <div className="quantity quantity-stepper" role="group" aria-labelledby="product-quantity-label">
                <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}>
                  <Minus aria-hidden="true" />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>
                  <Plus aria-hidden="true" />
                </button>
              </div>
              <button type="button" className="pill product-add" onClick={() => onAdd(product.id, quantity)}>
                <ShoppingCart aria-hidden="true" /> Add to Cart
              </button>
            </div>
          </div>}
          <details className="product-specifications" open>
            <summary>Product details</summary>
            <dl>
              {productDetails.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value ?? 'Awaiting verification'}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </section>
    </>
  );
}
