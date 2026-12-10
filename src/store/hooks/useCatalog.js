import { useEffect, useState } from "react";
import { demoProducts } from "../products.js";

// The products to show in the storefront.
//
// Starts with the bundled demo catalog and switches to the Django catalog
// once `/api/products/` answers with at least one product.
export function useCatalog() {
  const [products, setProducts] = useState(demoProducts);

  useEffect(() => {
    let active = true;

    fetch("/api/products/")
      .then((response) => {
        if (!response.ok) throw new Error("Catalog request failed");
        return response.json();
      })
      .then((payload) => {
        if (active && payload.results?.length) setProducts(payload.results);
      })
      .catch(() => {
        // Demo catalog keeps the storefront usable while the API is offline.
      });

    return () => {
      active = false;
    };
  }, []);

  return products;
}
