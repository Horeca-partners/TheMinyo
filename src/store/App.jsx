import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleHelp,
  Instagram,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { demoProducts } from "./products.js";

const translations = {
  en: {
    discover: "DISCOVER THE NEW",
    heroTitle: "Korean beauty,\nconsidered.",
    heroCopy: "Good things travel. We bring the next favourites closer.",
    shopNow: "SHOP THE EDIT",
    note: "A considered edit from Korea",
    selection: "THE SELECTION",
    selectionTitle: "A little ahead of the curve.",
    selectionCopy: "The products we're watching, loving, and bringing closer.",
    all: "ALL",
    viewAll: "VIEW ALL",
    add: "ADD TO BAG",
    soldOut: "SOLD OUT",
    bag: "YOUR BAG",
    empty: "Your bag is taking a moment.",
    emptyLink: "FIND YOUR FIRST FAVOURITE",
    subtotal: "SUBTOTAL",
    checkout: "CONTINUE TO CHECKOUT",
    checkoutNote:
      "Checkout and payment are coming soon. This first edition does not accept orders yet.",
    authenticity: "AUTHENTICITY, ALWAYS",
    authenticityText:
      "Only considered Korean beauty. Product sourcing and authenticity details will be shared before launch.",
    delivery: "FROM SEOUL, WITH CARE",
    deliveryText:
      "Delivery details for Almaty are being finalised. We’ll make every step clear before you order.",
    ourPoint: "OUR POINT OF VIEW",
    ourTitle: "Not more. Just the good stuff.",
    ourCopy:
      "Beauty moves quickly. We keep an eye on what’s happening in Korea, then bring the pieces worth knowing to Kazakhstan.",
    readMore: "A LITTLE ABOUT MINYO",
    footerLine: "KOREAN BEAUTY, CONSIDERED.",
    footerNote: "A first edition in the making. Almaty, Kazakhstan.",
    search: "Search the edit",
    close: "Close",
    inBag: "IN YOUR BAG",
    details: "DETAILS",
    price: "PRICE",
    productPlaceholder: "Product details are being confirmed.",
  },
  ru: {
    discover: "НОВАЯ ПОДБОРКА",
    heroTitle: "Корейская красота.\nС чувством меры.",
    heroCopy: "Хорошее должно быть ближе. Находим новые любимые средства в Корее.",
    shopNow: "СМОТРЕТЬ ПОДБОРКУ",
    note: "Продуманная подборка из Кореи",
    selection: "ВЫБРАННОЕ",
    selectionTitle: "Немного раньше тренда.",
    selectionCopy: "Средства, за которыми мы следим и которые выбираем для вас.",
    all: "ВСЁ",
    viewAll: "СМОТРЕТЬ ВСЁ",
    add: "В КОРЗИНУ",
    soldOut: "НЕТ В НАЛИЧИИ",
    bag: "ВАША КОРЗИНА",
    empty: "В корзине пока пусто.",
    emptyLink: "НАЙТИ ПЕРВОЕ ЛЮБИМОЕ СРЕДСТВО",
    subtotal: "ИТОГО",
    checkout: "ПЕРЕЙТИ К ОФОРМЛЕНИЮ",
    checkoutNote:
      "Оформление и оплата появятся позже. В этой версии заказы пока не принимаются.",
    authenticity: "ТОЛЬКО ОРИГИНАЛЫ",
    authenticityText:
      "Только тщательно отобранная корейская косметика. До запуска мы расскажем о поставках и подтверждении подлинности.",
    delivery: "ИЗ СЕУЛА С ЗАБОТОЙ",
    deliveryText:
      "Условия доставки в Алматы уточняются. До запуска мы подробно расскажем о каждом этапе.",
    ourPoint: "НАШ ВЗГЛЯД",
    ourTitle: "Не больше. Только лучшее.",
    ourCopy:
      "Мир красоты меняется быстро. Мы следим за новинками Кореи и привозим в Казахстан то, что действительно заслуживает внимания.",
    readMore: "НЕМНОГО О MINYO",
    footerLine: "КОРЕЙСКАЯ КРАСОТА С ЧУВСТВОМ МЕРЫ.",
    footerNote: "Первая версия готовится. Алматы, Казахстан.",
    search: "Поиск по подборке",
    close: "Закрыть",
    inBag: "В КОРЗИНЕ",
    details: "ПОДРОБНОСТИ",
    price: "ЦЕНА",
    productPlaceholder: "Информация о товаре уточняется.",
  },
  kk: {
    discover: "ЖАҢА ТАҢДАУ",
    heroTitle: "Корея сұлулығы.\nТалғаммен.",
    heroCopy: "Жақсы өнімдер жақын болуы керек. Кореядан жаңа таңдаулыларды әкелеміз.",
    shopNow: "ТАҢДАУДЫ КӨРУ",
    note: "Кореядан мұқият таңдалған өнімдер",
    selection: "ТАҢДАУЛЫ ӨНІМДЕР",
    selectionTitle: "Трендтен сәл ертерек.",
    selectionCopy: "Біз бақылап, ұнатып, жақындататын өнімдер.",
    all: "БАРЛЫҒЫ",
    viewAll: "БАРЛЫҒЫН КӨРУ",
    add: "СЕБЕТКЕ ҚОСУ",
    soldOut: "ҚАЛМАДЫ",
    bag: "СІЗДІҢ СЕБЕТІҢІЗ",
    empty: "Себетіңіз әзірге бос.",
    emptyLink: "АЛҒАШҚЫ ТАҢДАУЛЫ ӨНІМДІ ТАБУ",
    subtotal: "БАРЛЫҒЫ",
    checkout: "ТӨЛЕМГЕ ӨТУ",
    checkoutNote:
      "Тапсырыс пен төлем қабылдау кейін қосылады. Бұл нұсқада тапсырыс берілмейді.",
    authenticity: "ӘРҚАШАН ТҮПНҰСҚА",
    authenticityText:
      "Кореядан мұқият таңдалған косметика. Іске қосылғанға дейін жеткізушілер мен түпнұсқалық туралы ақпарат береміз.",
    delivery: "СЕУЛДЕН ҚАМҚОРЛЫҚПЕН",
    deliveryText:
      "Алматыға жеткізу шарттары нақтыланып жатыр. Тапсырыс алдында барлық ақпаратты ашық көрсетеміз.",
    ourPoint: "БІЗДІҢ КӨЗҚАРАС",
    ourTitle: "Артық емес. Тек жақсысы.",
    ourCopy:
      "Сұлулық әлемі жылдам өзгереді. Кореядағы жаңалықтарды бақылап, Қазақстанға лайық өнімдерді таңдаймыз.",
    readMore: "MINYO ТУРАЛЫ",
    footerLine: "КОРЕЯ СҰЛУЛЫҒЫ, ТАЛҒАММЕН.",
    footerNote: "Алғашқы нұсқа дайындалып жатыр. Алматы, Қазақстан.",
    search: "Таңдаудан іздеу",
    close: "Жабу",
    inBag: "СЕБЕТТЕ",
    details: "ТОЛЫҒЫРАҚ",
    price: "БАҒАСЫ",
    productPlaceholder: "Өнім туралы ақпарат нақтыланып жатыр.",
  },
};

const categories = ["All", "Serum", "Moisturiser", "Suncare", "Cleanser", "Toner", "Essence"];
const formatPrice = (price) => `${Number(price).toLocaleString("en-US")} ₸`;

function ProductCard({ product, onOpen, onAdd, copy }) {
  const unavailable = product.availability === "sold_out";
  return (
    <article className="product-card">
      <button className="product-image-button" onClick={() => onOpen(product)} aria-label={`View ${product.name}`}>
        <div className="product-image-wrap">
          <img src={product.image} alt="" loading="lazy" />
          {product.label && <span className="product-label">{product.label}</span>}
          {unavailable && <span className="sold-stamp">{copy.soldOut}</span>}
          <span className="product-open" aria-hidden="true"><ArrowUpRight size={17} /></span>
        </div>
      </button>
      <div className="product-meta">
        <span className="product-brand">{product.brand}</span>
        <span className="product-category">{product.category}</span>
      </div>
      <button className="product-name" onClick={() => onOpen(product)}>{product.name}</button>
      <div className="product-buyline">
        <span className="product-price">{formatPrice(product.priceKzt)}</span>
        <button
          className="quick-add"
          onClick={() => onAdd(product)}
          disabled={unavailable}
          aria-label={`${copy.add}: ${product.name}`}
        >
          {unavailable ? <Check size={17} /> : <Plus size={18} />}
        </button>
      </div>
    </article>
  );
}

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem("minyo-language") || "en");
  const [products, setProducts] = useState(demoProducts);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("minyo-cart") || "{}");
    } catch {
      return {};
    }
  });
  const copy = translations[language];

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

  useEffect(() => {
    localStorage.setItem("minyo-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("minyo-language", language);
  }, [language]);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery =
        !normalizedQuery ||
        `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [products, category, query]);

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, quantity]) => {
          const product = products.find((item) => String(item.id) === id);
          return product ? { product, quantity } : null;
        })
        .filter(Boolean),
    [cart, products],
  );
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.priceKzt * item.quantity, 0);

  const addToCart = (product) => {
    if (product.availability === "sold_out") return;
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] || 0) + 1,
    }));
    setBagOpen(true);
  };
  const changeQuantity = (productId, delta) => {
    setCart((current) => {
      const nextQuantity = (current[productId] || 0) + delta;
      const next = { ...current };
      if (nextQuantity <= 0) delete next[productId];
      else next[productId] = nextQuantity;
      return next;
    });
  };
  const scrollToSelection = () => {
    document.getElementById("selection")?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>SEOUL → ALMATY</span>
        <span className="announcement-center">{copy.note}</span>
        <span>FIRST EDITION · 2025</span>
      </div>
      <header className="site-header">
        <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Menu size={21} />
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={scrollToSelection}>{copy.selection}</button>
          <a href="#about">{copy.ourPoint}</a>
        </nav>
        <a className="wordmark" href="#" aria-label="Minyo home">MINYO<span>®</span></a>
        <div className="header-actions">
          <button
            className="header-search"
            onClick={() => {
              setSearchOpen((open) => !open);
              setTimeout(() => document.getElementById("catalog-search")?.focus(), 0);
            }}
          >
            <Search size={16} /><span>SEARCH</span>
          </button>
          <label className="language-select">
            <span className="visually-hidden">Language</span>
            <select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label="Language">
              <option value="en">EN</option>
              <option value="ru">RU</option>
              <option value="kk">KK</option>
            </select>
            <ChevronDown size={12} />
          </label>
          <button className="bag-button" onClick={() => setBagOpen(true)}>
            <ShoppingBag size={17} /><span>BAG ({itemCount})</span>
          </button>
        </div>
      </header>

      {searchOpen && (
        <div className="search-bar">
          <Search size={18} />
          <input
            id="catalog-search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              scrollToSelection();
            }}
            placeholder={copy.search}
          />
          <button className="icon-button" onClick={() => { setSearchOpen(false); setQuery(""); }} aria-label={copy.close}>
            <X size={18} />
          </button>
        </div>
      )}

      <main>
        <section className="hero">
          <div className="hero-image" role="img" aria-label="Soft sunlight on a minimal skincare arrangement">
            <div className="hero-image-shade" />
            <div className="hero-caption"><span>37° 33′ N</span><span>SEOUL, KOREA</span></div>
          </div>
          <div className="hero-content">
            <span className="eyebrow"><span className="eyebrow-line" />{copy.discover}</span>
            <h1>{copy.heroTitle.split("\n").map((line, index) => <span key={line}>{index === 1 ? <em>{line}</em> : line}<br /></span>)}</h1>
            <p>{copy.heroCopy}</p>
            <button className="button-primary" onClick={scrollToSelection}>{copy.shopNow}<ArrowRight size={15} /></button>
            <div className="hero-index"><span>01</span><span className="index-rule" /><span>03</span></div>
          </div>
          <span className="hero-side-note">A LITTLE CLOSER TO THE SOURCE</span>
        </section>

        <section className="manifesto-strip">
          <span><Sparkles size={15} /> CAREFULLY FOUND</span>
          <span>BEAUTY WITHOUT THE NOISE</span>
          <span>MADE FOR YOUR EVERYDAY</span>
        </section>

        <section className="selection-section section-pad" id="selection">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{copy.selection}</span>
              <h2>{copy.selectionTitle}</h2>
              <p>{copy.selectionCopy}</p>
            </div>
            <button className="text-link desktop-view-all" onClick={() => { setCategory("All"); setQuery(""); }}>
              {copy.viewAll}<ArrowDown size={14} />
            </button>
          </div>
          <div className="catalog-toolbar">
            <div className="category-list" role="group" aria-label="Filter by category">
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? "category-chip active" : "category-chip"}
                  onClick={() => setCategory(item)}
                >
                  {item === "All" ? copy.all : item}
                </button>
              ))}
            </div>
            <span className="result-count">{String(visibleProducts.length).padStart(2, "0")} PIECES</span>
          </div>
          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onOpen={setSelectedProduct} onAdd={addToCart} copy={copy} />
              ))}
            </div>
          ) : (
            <div className="no-results"><CircleHelp size={22} /><p>No pieces found. Try another search.</p></div>
          )}
          <button className="text-link mobile-view-all" onClick={() => { setCategory("All"); setQuery(""); }}>
            {copy.viewAll}<ArrowDown size={14} />
          </button>
        </section>

        <section className="trust-band">
          <div className="trust-image">
            <div className="trust-image-overlay"><span>OUR PROMISE</span><span>NO SHORTCUTS.</span></div>
          </div>
          <div className="trust-content">
            <span className="eyebrow">01 — 03</span>
            <h2>{copy.authenticity}</h2>
            <p>{copy.authenticityText}</p>
            <div className="trust-divider" />
            <span className="eyebrow">02 — 03</span>
            <h2>{copy.delivery}</h2>
            <p>{copy.deliveryText}</p>
            <a className="text-link" href="mailto:hello@theminyo.com">ASK US ANYTHING <ArrowUpRight size={14} /></a>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-mark" aria-hidden="true">M<span>.</span></div>
          <div className="about-copy">
            <span className="eyebrow">{copy.ourPoint}</span>
            <h2>{copy.ourTitle}</h2>
            <p>{copy.ourCopy}</p>
            <button className="text-link" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              {copy.readMore}<ArrowUpRight size={14} />
            </button>
          </div>
          <div className="about-aside"><span>SEOUL, KOREA</span><ArrowDown size={14} /><span>ALMATY, KAZAKHSTAN</span></div>
        </section>

        <section className="newsletter">
          <span className="eyebrow">A NOTE FROM MINYO</span>
          <h2>Good things, <em>in your inbox.</em></h2>
          <p>New finds, thoughtful rituals, and the occasional note from Korea.</p>
          <form onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); window.alert("Thank you — sign-up will be available at launch."); }}>
            <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" type="email" placeholder="YOUR EMAIL ADDRESS" required />
            <button type="submit" aria-label="Subscribe"><ArrowRight size={17} /></button>
          </form>
          <span className="newsletter-fineprint">NO NOISE. UNSUBSCRIBE WHENEVER.</span>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div><a className="wordmark footer-wordmark" href="#">MINYO<span>®</span></a><p>{copy.footerLine}</p></div>
          <div className="footer-column"><span className="eyebrow">EXPLORE</span><button onClick={scrollToSelection}>THE SELECTION</button><a href="#about">OUR POINT OF VIEW</a><a href="mailto:hello@theminyo.com">CONTACT</a></div>
          <div className="footer-column"><span className="eyebrow">FOLLOW ALONG</span><a href="https://instagram.com" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={12} /></a><a href="https://t.me" target="_blank" rel="noreferrer">TELEGRAM <ArrowUpRight size={12} /></a><a href="mailto:hello@theminyo.com">EMAIL US <ArrowUpRight size={12} /></a></div>
          <div className="footer-stamp"><span>GOOD SKIN.</span><span>GOOD SENSE.</span><span>GOOD THINGS.</span><Instagram size={16} /></div>
        </div>
        <div className="footer-bottom"><span>© MINYO 2025</span><span>{copy.footerNote}</span><span>ALMATY · KAZAKHSTAN</span></div>
      </footer>

      {menuOpen && <div className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)}>
        <aside className="mobile-menu" onClick={(event) => event.stopPropagation()}>
          <div className="drawer-heading"><a className="wordmark" href="#">MINYO<span>®</span></a><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label={copy.close}><X size={21} /></button></div>
          <button onClick={scrollToSelection}>{copy.selection}<ArrowRight size={17} /></button>
          <a href="#about" onClick={() => setMenuOpen(false)}>{copy.ourPoint}<ArrowRight size={17} /></a>
          <a href="mailto:hello@theminyo.com">CONTACT<ArrowRight size={17} /></a>
        </aside>
      </div>}

      {bagOpen && <div className="drawer-backdrop" onClick={() => setBagOpen(false)}>
        <aside className="bag-drawer" onClick={(event) => event.stopPropagation()} aria-label={copy.bag}>
          <div className="drawer-heading"><div><span className="eyebrow">{copy.bag}</span><span className="drawer-count">({itemCount})</span></div><button className="icon-button" onClick={() => setBagOpen(false)} aria-label={copy.close}><X size={21} /></button></div>
          {cartItems.length === 0 ? (
            <div className="empty-bag"><ShoppingBag size={25} /><p>{copy.empty}</p><button className="text-link" onClick={() => { setBagOpen(false); scrollToSelection(); }}>{copy.emptyLink}<ArrowRight size={14} /></button></div>
          ) : (
            <>
              <div className="bag-items">
                {cartItems.map(({ product, quantity }) => (
                  <div className="bag-item" key={product.id}>
                    <img src={product.image} alt="" />
                    <div className="bag-item-info"><span className="product-brand">{product.brand}</span><span className="bag-product-name">{product.name}</span><span className="product-price">{formatPrice(product.priceKzt)}</span>
                      <div className="quantity-control"><button onClick={() => changeQuantity(String(product.id), -1)} aria-label="Decrease quantity"><Minus size={13} /></button><span>{quantity}</span><button onClick={() => changeQuantity(String(product.id), 1)} aria-label="Increase quantity"><Plus size={13} /></button></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bag-footer"><div className="subtotal-row"><span>{copy.subtotal}</span><strong>{formatPrice(subtotal)}</strong></div><p>{copy.checkoutNote}</p><button className="button-primary checkout-button" disabled>{copy.checkout}<ArrowRight size={15} /></button></div>
            </>
          )}
        </aside>
      </div>}

      {selectedProduct && <div className="product-modal-backdrop" onClick={() => setSelectedProduct(null)}>
        <section className="product-modal" onClick={(event) => event.stopPropagation()} aria-label={selectedProduct.name}>
          <button className="modal-close icon-button" onClick={() => setSelectedProduct(null)} aria-label={copy.close}><X size={20} /></button>
          <div className="modal-image"><img src={selectedProduct.image} alt="" /></div>
          <div className="modal-content">
            <span className="eyebrow">{selectedProduct.brand}</span>
            <h2>{selectedProduct.name}</h2>
            <span className="modal-category">{selectedProduct.category}</span>
            <div className="modal-rule" />
            <span className="eyebrow">{copy.details}</span>
            <p>{selectedProduct.description || copy.productPlaceholder}</p>
            <div className="modal-price-row"><span className="eyebrow">{copy.price}</span><strong>{formatPrice(selectedProduct.priceKzt)}</strong></div>
            <button
              className="button-primary modal-add"
              onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}
              disabled={selectedProduct.availability === "sold_out"}
            >
              {selectedProduct.availability === "sold_out" ? copy.soldOut : copy.add}
              {selectedProduct.availability !== "sold_out" && <ArrowRight size={15} />}
            </button>
            <span className="modal-note">PRODUCT DETAILS AND AVAILABILITY ARE SUBJECT TO CONFIRMATION.</span>
          </div>
        </section>
      </div>}
    </div>
  );
}

export default App;
