import { shopPath } from "../routes.js";

// A category on the home page. It links to that category's shop page.
export default function CategoryCard({ category }) {
  return (
    <a className="category-card" href={shopPath(category.slug)}>
      <div className="product-image-wrap">
        <img src={category.image} alt="" loading="lazy" />
        {category.label && (
          <span className="product-label">{category.label}</span>
        )}
      </div>
      <span className="category-name">{category.name}</span>
    </a>
  );
}
