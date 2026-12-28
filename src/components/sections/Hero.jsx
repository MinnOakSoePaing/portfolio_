
"use client";

import dynamic from "next/dynamic";
import Image from "next/image";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  ArrowDown,
} from "lucide-react";

import { useLanguage } from "@/providers/LanguageProvider";

const CodeSculpture = dynamic(
  () => import("@/components/three/CodeSculpture"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center font-display text-7xl text-muted">
        {"</>"}
      </div>
    ),
  }
);

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="hero-section relative isolate overflow-hidden"
    >
      {/* Decorative background */}
      <div
        className="hero-glow pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />

      <div className="section-container relative flex min-h-svh flex-col pb-8 pt-20 md:pt-8">

        {/* Section number */}
        {/* <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-end text-xs font-medium tracking-widest text-muted"
        >
          01 — 04
        </motion.div> */}

        {/* Main hero layout */}
        <div className="grid flex-1 items-center gap-4 py-10 lg:grid-cols-2 lg:gap-8 lg:py-16">

          {/* Left content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={language}
              variants={containerVariants}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -12 }
              }
              className="relative z-10 min-w-0"
            >
              <motion.p
                variants={itemVariants}
                className="mb-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted sm:text-xs"
              >
                {t.hero.eyebrow}
              </motion.p>

              {/* Main headline */}
              <h1
                className={
                  language === "en"
                    ? "font-display text-[clamp(4rem,8.5vw,9rem)] font-medium leading-[0.85] tracking-[-0.045em]"
                    : "font-mm text-[clamp(2rem,4.5vw,5rem)] font-medium leading-relaxed"
                }
              >
                <span className="block overflow-hidden pb-2">
                  <motion.span
                    initial={
                      reduceMotion
                        ? false
                        : { y: "110%", opacity: 0 }
                    }
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block"
                  >
                    {t.hero.titleFirst}
                  </motion.span>
                </span>

                <span className="block overflow-hidden pb-4">
                  <motion.span
                    initial={
                      reduceMotion
                        ? false
                        : { y: "110%", opacity: 0 }
                    }
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 1,
                      delay: reduceMotion ? 0 : 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${
                      language === "en" ? "italic" : ""
                    }`}
                  >
                    {t.hero.titleSecond}
                  </motion.span>
                </span>
              </h1>

              {/* Profile */}
              <motion.div
                variants={itemVariants}
                className="mt-7 flex items-center gap-4 sm:mt-10 sm:gap-6"
              >
                <div className="hero-portrait relative h-24 w-19 shrink-0 overflow-hidden sm:h-32 sm:w-24">
                  <Image
                    src="/images/profile.jpg"
                    alt="Minn Oak Soe Paing"
                    fill
                    sizes="96px"
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="max-w-sm">
                  <h2 className="text-sm font-semibold sm:text-base">
                    {t.hero.name}
                  </h2>

                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {t.hero.description}
                  </p>
                </div>
              </motion.div>

              {/* Availability */}
              <motion.div
                variants={itemVariants}
                className="mt-10 flex items-center gap-2 sm:mt-14"
              >
                <span className="relative flex size-2.5 shrink-0">
                  {!reduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8A9D72] opacity-60" />
                  )}

                  <span className="relative inline-flex size-2.5 rounded-full bg-[#8A9D72]" />
                </span>

                <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                  {t.hero.availability}
                </span>
              </motion.div>

              {/* CTA */}
              <motion.div variants={itemVariants}>
                <motion.a
                  href="#work"
                  whileHover={
                    reduceMotion ? undefined : { scale: 1.04 }
                  }
                  whileTap={
                    reduceMotion ? undefined : { scale: 0.96 }
                  }
                  className="hero-cta group mt-5 inline-flex items-center gap-4 rounded-full px-6 py-4 text-sm font-medium"
                >
                  {t.hero.cta}

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </motion.a>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Right: interactive 3D sculpture */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.85 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.4,
              delay: reduceMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto aspect-square w-full max-w-[560px] lg:max-w-none"
          >
            <div
              className="hero-orbit pointer-events-none absolute inset-[13%] rounded-full"
              aria-hidden="true"
            />

            <CodeSculpture />
          </motion.div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
          <span className="text-[10px] font-medium tracking-widest text-muted">
            PORTFOLIO — 2026
          </span>

          <motion.a
            href="#work"
            className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-widest text-muted"
          >
            {t.hero.scroll}

            <motion.span
              animate={
                reduceMotion
                  ? {}
                  : { y: [0, 5, 0] }
              }
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown size={16} />
            </motion.span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
