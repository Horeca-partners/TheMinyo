import { useEffect, useState } from "react";
import { DEFAULT_LANGUAGE } from "../translations.js";

const STORAGE_KEY = "minyo-language";

// The interface language, remembered in localStorage between visits.
export function useLanguage() {
  const [language, setLanguage] = useState(
    () => localStorage.getItem(STORAGE_KEY) || DEFAULT_LANGUAGE,
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  return [language, setLanguage];
}
