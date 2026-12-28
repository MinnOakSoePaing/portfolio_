
"use client";

import { motion } from "motion/react";
import { useLanguage } from "@/providers/LanguageProvider";

export default function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  const languages = [
    { code: "en", label: "EN" },
    { code: "my", label: "မြန်မာ" },
  ];

  return (
    <div className="glass inline-flex items-center rounded-full p-1">
      {languages.map((item) => (
        <button
          key={item.code}
          lang={item.code}
          onClick={() => changeLanguage(item.code)}
          aria-pressed={language === item.code}
          className="relative min-h-9 rounded-full px-4 text-xs font-medium"
        >
          {language === item.code && (
            <motion.span
              layoutId="active-language"
              className="absolute inset-0 rounded-full bg-foreground"
              transition={{
                type: "spring",
                stiffness: 350,
                damping: 30,
              }}
            />
          )}

          <span
            className={`relative z-10 transition-colors ${
              language === item.code
                ? "text-background"
                : "text-muted"
            }`}
          >
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
}
