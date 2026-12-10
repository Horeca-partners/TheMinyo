import { ArrowDown } from "lucide-react";
import Catalog from "./Catalog.jsx";
import SectionIntro from "./SectionIntro.jsx";

// The shop page of one category: its name, then its pieces.
export default function ShopPage({
  copy,
  category,
  categories,
  products,
  onShowAll,
  onOpenProduct,
  onAddToBag,
}) {
  return (
    <section className="shop-section section-pad">
      <SectionIntro
        eyebrow={copy.selection}
        title={category.name}
        action={
          <button className="text-link" onClick={onShowAll}>
            {copy.viewAll}
            <ArrowDown size={14} />
          </button>
        }
      />
      <Catalog
        copy={copy}
        products={products}
        categories={categories}
        activeCategory={category}
        onShowAll={onShowAll}
        onOpenProduct={onOpenProduct}
        onAddToBag={onAddToBag}
      />
    </section>
  );
}
