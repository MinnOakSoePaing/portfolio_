
"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import ThemeToggle from "@/components/ui/ThemeToggle";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useLanguage } from "@/providers/LanguageProvider";

export default function Home() {
  const { language, t } = useLanguage();

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="section-container flex flex-wrap items-center justify-between gap-4 py-6">
        <span className="text-sm font-bold tracking-widest">
          JUSTIN.
        </span>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>

      <section className="section-container flex  flex-col justify-center pt-12 py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={language}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <p className="mb-8 text-xs font-semibold uppercase tracking-widest text-muted">
              {t.hero.eyebrow}
            </p>

            <h1
              className={`font-display font-medium ${
                language === "my"
                  ? "text-[clamp(2rem,6vw,5rem)] leading-relaxed"
                  : "text-[clamp(3.5rem,10vw,9rem)] leading-[0.85] tracking-tight"
              }`}
            >
              {t.hero.titleFirst}
              <br />
              <span className={language === "en" ? "italic" : ""}>
                {t.hero.titleSecond}
              </span>
            </h1>

            <div className="mt-10 max-w-md">
              <h2 className="font-semibold">
                {t.hero.name}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {t.hero.description}
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass mt-8 inline-flex items-center gap-3 rounded-full px-6 py-4 text-sm"
            >
              {t.hero.cta}
              <ArrowUpRight size={16} />
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}
