import { useMemo, useState } from "react";
import { filterProducts, isSoldOut, listCategories } from "./catalog.js";
import { translations } from "./translations.js";
import { useCart } from "./hooks/useCart.js";
import { useCatalog } from "./hooks/useCatalog.js";
import { useLanguage } from "./hooks/useLanguage.js";
import { useRoute } from "./hooks/useRoute.js";
import BagDrawer from "./components/BagDrawer.jsx";
import HomePage from "./components/HomePage.jsx";
import MobileMenu from "./components/MobileMenu.jsx";
import ProductModal from "./components/ProductModal.jsx";
import SearchBar from "./components/SearchBar.jsx";
import ShopPage from "./components/ShopPage.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";

// App owns the state the whole storefront shares (language, catalog, bag,
// search, open panels) and decides which page shows between the header and
// the footer.
//
// `initialView` presets the page, the search and the open panels, so that a
// specific screen can be rendered without clicking through to it. The Figma
// export (scripts/figma-export.mjs) is what uses it; the live site passes
// nothing.
function App({ initialView = {} }) {
  const [language, setLanguage] = useLanguage();
  const copy = translations[language];

  const products = useCatalog();
  const cart = useCart(products);
  const categories = useMemo(() => listCategories(products), [products]);

  // The page: a category's shop page, or the home page. An address naming a
  // category the catalog does not have shows the home page.
  const route = useRoute(initialView.hash);
  const shopCategory =
    route.page === "shop"
      ? categories.find((category) => category.slug === route.slug)
      : undefined;
  const onHomePage = !shopCategory;

  // Search narrows whichever list of pieces is showing.
  const [query, setQuery] = useState(initialView.query ?? "");
  const visibleProducts = useMemo(
    () => filterProducts(products, { category: shopCategory?.name, query }),
    [products, shopCategory, query],
  );

  // Panels that open over the page
  const [searchOpen, setSearchOpen] = useState(
    initialView.searchOpen ?? false,
  );
  const [menuOpen, setMenuOpen] = useState(initialView.menuOpen ?? false);
  const [bagOpen, setBagOpen] = useState(initialView.bagOpen ?? false);
  const [selectedProduct, setSelectedProduct] = useState(
    initialView.selectedProduct ?? null,
  );

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Shows a section of the home page. From another page this changes the
  // address, and useRoute scrolls to the section once the home page is up.
  const showHomeSection = (id) => {
    if (onHomePage) scrollToSection(id);
    else window.location.hash = `#${id}`;
    setMenuOpen(false);
  };

  const showSelection = () => showHomeSection("selection");

  const showAllPieces = () => {
    setQuery("");
    showHomeSection("pieces");
  };

  const toggleSearch = () => {
    setSearchOpen((open) => !open);
    // The search bar renders after this handler, so focus it on the next tick.
    setTimeout(() => document.getElementById("catalog-search")?.focus(), 0);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  const searchCatalog = (nextQuery) => {
    setQuery(nextQuery);
    scrollToSection("pieces");
  };

  const addToBag = (product) => {
    if (isSoldOut(product)) return;
    cart.addItem(product);
    setBagOpen(true);
  };

  const addSelectedProductToBag = (product) => {
    addToBag(product);
    setSelectedProduct(null);
  };

  const leaveBagForSelection = () => {
    setBagOpen(false);
    showSelection();
  };

  return (
    <div className="site-shell">
      <SiteHeader
        copy={copy}
        language={language}
        itemCount={cart.itemCount}
        onLanguageChange={setLanguage}
        onOpenMenu={() => setMenuOpen(true)}
        onToggleSearch={toggleSearch}
        onOpenBag={() => setBagOpen(true)}
        onShopSelection={showSelection}
      />
      {searchOpen && (
        <SearchBar
          copy={copy}
          query={query}
          onQueryChange={searchCatalog}
          onClose={closeSearch}
        />
      )}

      <main>
        {shopCategory ? (
          <ShopPage
            copy={copy}
            category={shopCategory}
            categories={categories}
            products={visibleProducts}
            onShowAll={showAllPieces}
            onOpenProduct={setSelectedProduct}
            onAddToBag={addToBag}
          />
        ) : (
          <HomePage
            copy={copy}
            categories={categories}
            products={visibleProducts}
            onShowAll={showAllPieces}
            onOpenProduct={setSelectedProduct}
            onAddToBag={addToBag}
          />
        )}
      </main>

      <SiteFooter copy={copy} onShopSelection={showSelection} />

      {menuOpen && (
        <MobileMenu
          copy={copy}
          onClose={() => setMenuOpen(false)}
          onShopSelection={showSelection}
        />
      )}
      {bagOpen && (
        <BagDrawer
          copy={copy}
          items={cart.items}
          itemCount={cart.itemCount}
          subtotal={cart.subtotal}
          onClose={() => setBagOpen(false)}
          onChangeQuantity={cart.changeQuantity}
          onShopSelection={leaveBagForSelection}
        />
      )}
      {selectedProduct && (
        <ProductModal
          copy={copy}
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAdd={addSelectedProductToBag}
        />
      )}
    </div>
  );
}

export default App;
