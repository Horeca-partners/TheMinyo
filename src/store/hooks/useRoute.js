import { useEffect, useRef, useState } from "react";
import { anchorId, parseRoute } from "../routes.js";

// The page the address bar points at, kept in step with the URL hash.
//
// `initialHash` stands in for the address bar where there is none, which is
// how the Figma export renders a chosen page.
export function useRoute(initialHash) {
  const [hash, setHash] = useState(() => initialHash ?? window.location.hash);

  useEffect(() => {
    const syncWithAddressBar = () => setHash(window.location.hash);
    window.addEventListener("hashchange", syncWithAddressBar);
    return () => window.removeEventListener("hashchange", syncWithAddressBar);
  }, []);

  const route = parseRoute(hash);

  // Arriving on a page: jump to the section the address names, or to the top.
  // The browser cannot do this itself, because the section is only rendered
  // once the page has changed. On first load the scroll position is left
  // alone unless the address names a section.
  const firstRender = useRef(true);
  useEffect(() => {
    const id = anchorId(window.location.hash);
    const section = id ? document.getElementById(id) : null;

    if (section) {
      section.scrollIntoView({ behavior: "instant" });
    } else if (!firstRender.current) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    firstRender.current = false;
  }, [route.page, route.slug]);

  return route;
}
