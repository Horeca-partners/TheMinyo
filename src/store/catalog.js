// Helpers for working with catalog products. No React, no side effects.

export const isSoldOut = (product) => product.availability === "sold_out";

// Prices are whole tenge, e.g. 11900 -> "11,900 ₸".
export const formatPrice = (price) =>
  `${Number(price).toLocaleString("en-US")} ₸`;

// "Centella Care" -> "centella-care". Used in shop page addresses.
export const categorySlug = (name) =>
  name.trim().toLowerCase().replace(/\s+/g, "-");

// The categories in the catalog, in the order they first appear. Nothing is
// listed by hand: a product in a new category adds that category.
//
// Each category borrows the image and label of its first product, which is
// what its card on the home page shows.
export function listCategories(products) {
  const categories = new Map();

  for (const product of products) {
    if (!product.category || categories.has(product.category)) continue;
    categories.set(product.category, {
      name: product.category,
      slug: categorySlug(product.category),
      image: product.image,
      label: product.label,
    });
  }

  return [...categories.values()];
}

// Narrows the catalog to one category (all of them when `category` is null)
// and/or a free-text search across the product's name, brand and category.
export function filterProducts(products, { category = null, query = "" }) {
  const normalizedQuery = query.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory = !category || product.category === category;
    const searchableText =
      `${product.name} ${product.brand} ${product.category}`.toLowerCase();
    const matchesQuery =
      !normalizedQuery || searchableText.includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
}

// 8 -> "08 PIECES", 1 -> "01 PIECE".
export const pieceCount = (count) =>
  `${String(count).padStart(2, "0")} ${count === 1 ? "PIECE" : "PIECES"}`;
