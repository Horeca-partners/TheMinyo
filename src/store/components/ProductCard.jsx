import { ArrowUpRight, Check, Plus } from "lucide-react";
import { formatPrice, isSoldOut } from "../catalog.js";

export default function ProductCard({ product, copy, onOpen, onAdd }) {
  const soldOut = isSoldOut(product);

  return (
    <article className="product-card">
      <button
        className="product-image-button"
        onClick={() => onOpen(product)}
        aria-label={`View ${product.name}`}
      >
        <div className="product-image-wrap">
          <img src={product.image} alt="" loading="lazy" />
          {product.label && (
            <span className="product-label">{product.label}</span>
          )}
          {soldOut && <span className="sold-stamp">{copy.soldOut}</span>}
          <span className="product-open" aria-hidden="true">
            <ArrowUpRight size={17} />
          </span>
        </div>
      </button>

      <div className="product-meta">
        <span className="product-brand">{product.brand}</span>
        <span className="product-category">{product.category}</span>
      </div>
      <button className="product-name" onClick={() => onOpen(product)}>
        {product.name}
      </button>

      <div className="product-buyline">
        <span className="product-price">{formatPrice(product.priceKzt)}</span>
        <button
          className="quick-add"
          onClick={() => onAdd(product)}
          disabled={soldOut}
          aria-label={`${copy.add}: ${product.name}`}
        >
          {soldOut ? <Check size={17} /> : <Plus size={18} />}
        </button>
      </div>
    </article>
  );
}
