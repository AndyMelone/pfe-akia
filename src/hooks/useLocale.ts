"use client";

import { useEffect, useState } from "react";

export interface Locale {
  country: string;
  language: string;
  currency: string;
}

export const useLocale = () => {
  const [locale, setLocaleState] = useState<Locale>({
    country: "fr",
    language: "fr",
    currency: "XOF",
  });

  const [isFirstVisit, setIsFirstVisit] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("locale");
    if (stored) {
      setLocaleState(JSON.parse(stored));
    } else {
      setIsFirstVisit(true);
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("locale", JSON.stringify(newLocale));
    setIsFirstVisit(false);
  };

  return { locale, setLocale, isFirstVisit };
};
