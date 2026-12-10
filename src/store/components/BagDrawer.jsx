import { ArrowRight, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { formatPrice } from "../catalog.js";

function BagItem({ product, quantity, onChangeQuantity }) {
  return (
    <div className="bag-item">
      <img src={product.image} alt="" />
      <div className="bag-item-info">
        <span className="product-brand">{product.brand}</span>
        <span className="bag-product-name">{product.name}</span>
        <span className="product-price">{formatPrice(product.priceKzt)}</span>
        <div className="quantity-control">
          <button
            onClick={() => onChangeQuantity(product.id, -1)}
            aria-label="Decrease quantity"
          >
            <Minus size={13} />
          </button>
          <span>{quantity}</span>
          <button
            onClick={() => onChangeQuantity(product.id, 1)}
            aria-label="Increase quantity"
          >
            <Plus size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

// Slide-in shopping bag. Clicking the backdrop closes it; clicks inside the
// drawer are stopped so they do not reach the backdrop.
export default function BagDrawer({
  copy,
  items,
  itemCount,
  subtotal,
  onClose,
  onChangeQuantity,
  onShopSelection,
}) {
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="bag-drawer"
        onClick={(event) => event.stopPropagation()}
        aria-label={copy.bag}
      >
        <div className="drawer-heading">
          <div>
            <span className="eyebrow">{copy.bag}</span>
            <span className="drawer-count">({itemCount})</span>
          </div>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label={copy.close}
          >
            <X size={21} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="empty-bag">
            <ShoppingBag size={25} />
            <p>{copy.empty}</p>
            <button className="text-link" onClick={onShopSelection}>
              {copy.emptyLink}
              <ArrowRight size={14} />
            </button>
          </div>
        ) : (
          <>
            <div className="bag-items">
              {items.map(({ product, quantity }) => (
                <BagItem
                  key={product.id}
                  product={product}
                  quantity={quantity}
                  onChangeQuantity={onChangeQuantity}
                />
              ))}
            </div>

            <div className="bag-footer">
              <div className="subtotal-row">
                <span>{copy.subtotal}</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p>{copy.checkoutNote}</p>
              {/* Checkout is not built yet, so this stays disabled. */}
              <button className="button-primary checkout-button" disabled>
                {copy.checkout}
                <ArrowRight size={15} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
