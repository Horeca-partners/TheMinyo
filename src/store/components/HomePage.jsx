import { ArrowDown } from "lucide-react";
import AboutSection from "./AboutSection.jsx";
import Catalog from "./Catalog.jsx";
import CategoryCard from "./CategoryCard.jsx";
import SectionIntro from "./SectionIntro.jsx";

// The home page: shop by category, then every piece, then the about text.
export default function HomePage({
  copy,
  categories,
  products,
  onShowAll,
  onOpenProduct,
  onAddToBag,
}) {
  return (
    <>
      <section className="category-section section-pad" id="selection">
        <SectionIntro
          eyebrow={copy.selection}
          text={copy.selectionCopy}
          action={
            <button className="text-link" onClick={onShowAll}>
              {copy.viewAll}
              <ArrowDown size={14} />
            </button>
          }
        />
        <div className="card-grid">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="pieces-section section-pad">
        <Catalog
          copy={copy}
          products={products}
          categories={categories}
          onShowAll={onShowAll}
          onOpenProduct={onOpenProduct}
          onAddToBag={onAddToBag}
        />
      </section>

      <AboutSection copy={copy} />
    </>
  );
}
