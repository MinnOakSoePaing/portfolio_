
"use client";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import { useLanguage } from "@/providers/LanguageProvider";

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="min-h-svh bg-background text-foreground">
      <Navbar />

      <Hero />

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
