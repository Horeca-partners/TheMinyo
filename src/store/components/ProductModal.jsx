import { ArrowRight, X } from "lucide-react";
import { formatPrice, isSoldOut } from "../catalog.js";

// Product details dialog. Clicking the backdrop closes it; clicks inside the
// dialog are stopped so they do not reach the backdrop.
export default function ProductModal({ copy, product, onClose, onAdd }) {
  const soldOut = isSoldOut(product);

  return (
    <div className="product-modal-backdrop" onClick={onClose}>
      <section
        className="product-modal"
        onClick={(event) => event.stopPropagation()}
        aria-label={product.name}
      >
        <button
          className="modal-close icon-button"
          onClick={onClose}
          aria-label={copy.close}
        >
          <X size={20} />
        </button>

        <div className="modal-image">
          <img src={product.image} alt="" />
        </div>

        <div className="modal-content">
          <span className="eyebrow">{product.brand}</span>
          <h2>{product.name}</h2>
          <span className="modal-category">{product.category}</span>

          <div className="modal-rule" />

          <span className="eyebrow">{copy.details}</span>
          <p>{product.description || copy.productPlaceholder}</p>

          <div className="modal-price-row">
            <span className="eyebrow">{copy.price}</span>
            <strong>{formatPrice(product.priceKzt)}</strong>
          </div>
          <button
            className="button-primary modal-add"
            onClick={() => onAdd(product)}
            disabled={soldOut}
          >
            {soldOut ? copy.soldOut : copy.add}
            {!soldOut && <ArrowRight size={15} />}
          </button>
          <span className="modal-note">
            PRODUCT DETAILS AND AVAILABILITY ARE SUBJECT TO CONFIRMATION.
          </span>
        </div>
      </section>
    </div>
  );
}
