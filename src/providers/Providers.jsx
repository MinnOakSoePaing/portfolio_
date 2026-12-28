
"use client";

import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "./LanguageProvider";

export default function Providers({
  children,
  initialLanguage,
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="portfolio-theme"
    >
      <LanguageProvider initialLanguage={initialLanguage}>
        {children}
      </LanguageProvider>
    </ThemeProvider>
  );
}
