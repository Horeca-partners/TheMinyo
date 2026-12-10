import { ArrowRight, X } from "lucide-react";
import { CONTACT_EMAIL_URL } from "../links.js";
import Wordmark from "./Wordmark.jsx";

// Slide-in navigation for small screens. Clicking the backdrop closes it;
// clicks inside the panel are stopped so they do not reach the backdrop.
export default function MobileMenu({ copy, onClose, onShopSelection }) {
  return (
    <div className="mobile-menu-backdrop" onClick={onClose}>
      <aside
        className="mobile-menu"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-heading">
          <Wordmark />
          <button
            className="icon-button"
            onClick={onClose}
            aria-label={copy.close}
          >
            <X size={21} />
          </button>
        </div>

        <button onClick={onShopSelection}>
          {copy.selection}
          <ArrowRight size={17} />
        </button>
        <a href="#about" onClick={onClose}>
          {copy.ourPoint}
          <ArrowRight size={17} />
        </a>
        <a href={CONTACT_EMAIL_URL}>
          CONTACT
          <ArrowRight size={17} />
        </a>
      </aside>
    </div>
  );
}
