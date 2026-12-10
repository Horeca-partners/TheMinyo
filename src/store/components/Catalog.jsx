import { CircleHelp } from "lucide-react";
import { pieceCount } from "../catalog.js";
import { shopPath } from "../routes.js";
import ProductCard from "./ProductCard.jsx";

// A list of products under a row of category links.
//
// `products` is the already-filtered list to show. `activeCategory` is the
// category whose shop page this is, or null on the home page, where every
// category is listed and "All" is the active link.
export default function Catalog({
  copy,
  products,
  categories,
  activeCategory = null,
  onShowAll,
  onOpenProduct,
  onAddToBag,
}) {
  const chipClass = (active) =>
    active ? "category-chip active" : "category-chip";

  return (
    <div id="pieces">
      <div className="catalog-toolbar">
        <nav className="category-list" aria-label="Categories">
          <button className={chipClass(!activeCategory)} onClick={onShowAll}>
            {copy.all}
          </button>
          {categories.map((category) => (
            <a
              key={category.slug}
              className={chipClass(category === activeCategory)}
              href={shopPath(category.slug)}
              aria-current={category === activeCategory ? "page" : undefined}
            >
              {category.name}
            </a>
          ))}
        </nav>
        <span className="result-count">{pieceCount(products.length)}</span>
      </div>

      {products.length > 0 ? (
        <div className="card-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              copy={copy}
              onOpen={onOpenProduct}
              onAdd={onAddToBag}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <CircleHelp size={22} />
          <p>No pieces found. Try another search.</p>
        </div>
      )}
    </div>
  );
}
