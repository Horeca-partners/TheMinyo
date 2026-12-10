import { ArrowUpRight, Instagram } from "lucide-react";
import { CONTACT_EMAIL_URL, INSTAGRAM_URL, TELEGRAM_URL } from "../links.js";
import Wordmark from "./Wordmark.jsx";

export default function SiteFooter({ copy, onShopSelection }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Wordmark className="footer-wordmark" />
          <p>{copy.footerLine}</p>
        </div>

        <div className="footer-column">
          <span className="eyebrow">EXPLORE</span>
          <button onClick={onShopSelection}>THE SELECTION</button>
          <a href="#about">OUR POINT OF VIEW</a>
          <a href={CONTACT_EMAIL_URL}>CONTACT</a>
        </div>

        <div className="footer-column">
          <span className="eyebrow">FOLLOW ALONG</span>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            INSTAGRAM <ArrowUpRight size={12} />
          </a>
          <a href={TELEGRAM_URL} target="_blank" rel="noreferrer">
            TELEGRAM <ArrowUpRight size={12} />
          </a>
          <a href={CONTACT_EMAIL_URL}>
            EMAIL US <ArrowUpRight size={12} />
          </a>
        </div>

        <div className="footer-stamp">
          <span>GOOD SKIN.</span>
          <span>GOOD SENSE.</span>
          <span>GOOD THINGS.</span>
          <Instagram size={16} />
        </div>
      </div>

      <div className="footer-bottom">
        <span>© MINYO 2025</span>
        <span>{copy.footerNote}</span>
        <span>ALMATY · KAZAKHSTAN</span>
      </div>
    </footer>
  );
}
