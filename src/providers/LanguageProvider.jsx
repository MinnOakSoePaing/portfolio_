
"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

import en from "@/locales/en.json";
import my from "@/locales/my.json";

const LanguageContext = createContext(null);

const translations = { en, my };

export function LanguageProvider({
  children,
  initialLanguage = "en",
}) {
  const [language, setLanguage] = useState(initialLanguage);

  function changeLanguage(newLanguage) {
    if (!translations[newLanguage]) return;

    setLanguage(newLanguage);

    document.cookie =
      `portfolio-language=${newLanguage}; path=/; max-age=31536000; SameSite=Lax`;

    document.documentElement.lang = newLanguage;
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used within LanguageProvider"
    );
  }

  return context;
}
