import { ChevronDown, Menu, Search, ShoppingBag } from "lucide-react";
import { LANGUAGES } from "../translations.js";
import Wordmark from "./Wordmark.jsx";

export default function SiteHeader({
  copy,
  language,
  itemCount,
  onLanguageChange,
  onOpenMenu,
  onToggleSearch,
  onOpenBag,
  onShopSelection,
}) {
  return (
    <header className="site-header">
      <button
        className="icon-button mobile-menu-button"
        onClick={onOpenMenu}
        aria-label="Open menu"
      >
        <Menu size={21} />
      </button>

      <nav className="desktop-nav" aria-label="Main navigation">
        <button onClick={onShopSelection}>{copy.selection}</button>
        <a href="#about">{copy.ourPoint}</a>
      </nav>

      <Wordmark aria-label="Minyo home" />

      <div className="header-actions">
        <button className="header-search" onClick={onToggleSearch}>
          <Search size={16} />
          <span>SEARCH</span>
        </button>

        <label className="language-select">
          <span className="visually-hidden">Language</span>
          <select
            value={language}
            onChange={(event) => onLanguageChange(event.target.value)}
            aria-label="Language"
          >
            {LANGUAGES.map((code) => (
              <option key={code} value={code}>
                {code.toUpperCase()}
              </option>
            ))}
          </select>
          <ChevronDown size={12} />
        </label>

        <button className="bag-button" onClick={onOpenBag}>
          <ShoppingBag size={17} />
          <span>BAG ({itemCount})</span>
        </button>
      </div>
    </header>
  );
}
