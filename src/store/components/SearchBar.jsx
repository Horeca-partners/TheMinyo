import { Search, X } from "lucide-react";

export default function SearchBar({ copy, query, onQueryChange, onClose }) {
  return (
    <div className="search-bar">
      <Search size={18} />
      <input
        id="catalog-search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder={copy.search}
      />
      <button className="icon-button" onClick={onClose} aria-label={copy.close}>
        <X size={18} />
      </button>
    </div>
  );
}
