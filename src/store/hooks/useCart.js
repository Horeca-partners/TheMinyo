import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "minyo-cart";

function readStoredQuantities() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

// The shopping bag, kept in localStorage so it survives a reload.
//
// Internally the bag is a `{ [productId]: quantity }` map. Product ids are
// object keys there, so numeric ids from the API and string ids from the demo
// catalog are both stored as strings.
export function useCart(products) {
  const [quantities, setQuantities] = useState(readStoredQuantities);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
  }, [quantities]);

  // Pair each stored quantity with its product. Entries whose product is not
  // in the current catalog stay in storage but are left out of the bag.
  const items = useMemo(
    () =>
      Object.entries(quantities)
        .map(([id, quantity]) => {
          const product = products.find((item) => String(item.id) === id);
          return product ? { product, quantity } : null;
        })
        .filter(Boolean),
    [quantities, products],
  );

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceKzt * item.quantity,
    0,
  );

  const addItem = (product) => {
    setQuantities((current) => ({
      ...current,
      [product.id]: (current[product.id] || 0) + 1,
    }));
  };

  // Adds `delta` to a product's quantity and removes the product from the bag
  // when the quantity reaches zero.
  const changeQuantity = (productId, delta) => {
    setQuantities((current) => {
      const nextQuantity = (current[productId] || 0) + delta;
      const next = { ...current };
      if (nextQuantity <= 0) delete next[productId];
      else next[productId] = nextQuantity;
      return next;
    });
  };

  return { items, itemCount, subtotal, addItem, changeQuantity };
}
