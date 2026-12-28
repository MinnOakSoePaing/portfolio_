
"use client";

import { ArrowUpRight, ArrowDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import Navbar from "@/components/layout/Navbar";
import { useLanguage } from "@/providers/LanguageProvider";

export default function Home() {
  const { language, t } = useLanguage();

  return (
    <main className="min-h-svh bg-background text-foreground">
      <Navbar />

      {/* Home */}
      <section
        id="home"
        className="section-container flex min-h-svh flex-col justify-center pb-16 pt-28"
      >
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

              <span
                className={language === "en" ? "italic" : ""}
              >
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

            <motion.a
              href="#work"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass mt-8 inline-flex items-center gap-3 rounded-full px-6 py-4 text-sm"
            >
              {t.hero.cta}
              <ArrowUpRight size={16} />
            </motion.a>
          </motion.div>
        </AnimatePresence>

        <div className="mt-16 flex items-center gap-3 text-xs text-muted">
          <ArrowDown size={16} />
          {t.hero.scroll}
        </div>
      </section>

      {/* Temporary Work section */}
      <section
        id="work"
        className="section-container flex min-h-svh flex-col justify-center border-t border-border py-24"
      >
        <p className="mb-6 text-xs uppercase tracking-widest text-muted">
          02 — {t.work.eyebrow}
        </p>

        <h2 className="font-display text-[clamp(2.5rem,7vw,7rem)] leading-tight">
          {t.work.title}
        </h2>
      </section>

      {/* Temporary About section */}
      <section
        id="about"
        className="section-container flex min-h-svh flex-col justify-center border-t border-border py-24"
      >
        <p className="mb-6 text-xs uppercase tracking-widest text-muted">
          03 — {t.about.eyebrow}
        </p>

        <h2 className="font-display text-[clamp(2.5rem,7vw,7rem)] leading-tight">
          {t.about.title}
        </h2>
      </section>

      {/* Temporary Contact section */}
      <section
        id="contact"
        className="section-container flex min-h-svh flex-col justify-center border-t border-border py-24"
      >
        <p className="mb-6 text-xs uppercase tracking-widest text-muted">
          04 — {t.contact.eyebrow}
        </p>

        <h2 className="font-display text-[clamp(2.5rem,7vw,7rem)] leading-tight">
          {t.contact.title}
        </h2>
      </section>
    </main>
  );
}
