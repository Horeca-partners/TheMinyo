// Addresses inside the storefront.
//
// Pages live in the URL hash, so the site needs no server-side routing:
// "#/shop/serum" is the Serum shop page and anything else is the home page.
// Plain anchors such as "#about" still point at a section of the home page.

export const shopPath = (slug) => `#/shop/${encodeURIComponent(slug)}`;

export function parseRoute(hash) {
  const match = /^#\/shop\/([^/?#]+)/.exec(hash);
  if (!match) return { page: "home", slug: null };

  try {
    return { page: "shop", slug: decodeURIComponent(match[1]) };
  } catch {
    // A malformed address is treated as the home page.
    return { page: "home", slug: null };
  }
}

// The element id an anchor such as "#about" points at. Page addresses
// ("#/shop/serum") and an empty hash name no element.
export const anchorId = (hash) =>
  hash.length > 1 && !hash.startsWith("#/") ? hash.slice(1) : null;
