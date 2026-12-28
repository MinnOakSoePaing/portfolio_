
"use client";

import { useEffect, useState } from "react";
import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from "motion/react";

import { Menu, X, ArrowUpRight } from "lucide-react";

import ThemeToggle from "@/components/ui/ThemeToggle";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useLanguage } from "@/providers/LanguageProvider";
import useActiveSection from "@/hooks/useActiveSection";

const links = [
    { id: "home", number: "01" },
    { id: "work", number: "02" },
    { id: "about", number: "03" },
    { id: "contact", number: "04" },
];

export default function Navbar() {
    const { t, language } = useLanguage();
    const activeSection = useActiveSection();
    const reduceMotion = useReducedMotion();

    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        }

        function handleResize() {
            if (window.innerWidth >= 1280) {
                setMenuOpen(false);
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [menuOpen]);

    function navigateTo(event, id) {
        const section = document.getElementById(id);

        if (!section) return;

        event.preventDefault();

        setMenuOpen(false);

        section.scrollIntoView({
            behavior: reduceMotion ? "instant" : "smooth",
            block: "start",
        });

        window.history.replaceState(null, "", `#${id}`);
    }

    return (
        <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="fixed inset-x-0 top-0 z-50"
        >
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={() => setMenuOpen(false)}
                        className="mobile-nav-backdrop fixed inset-0 z-0 xl:hidden"
                    />
                )}
            </AnimatePresence>
            <div className="section-container relative flex items-center justify-between  z-20  gap-3 py-4 md:py-6">

                {/* Brand */}
                <a
                    href="#home"
                    onClick={(event) => navigateTo(event, "home")}
                    className="shrink-0 text-sm font-bold tracking-widest"
                >
                    JUSTIN
                    <sup className="ml-0.5 text-[9px]">®</sup>
                </a>

                {/* Desktop navigation */}
                <nav
                    aria-label={language === "en" ? "Main navigation" : "လမ်းညွှန်"}
                    className="nav-glass absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full p-1.5 xl:flex"
                >
                    {links.map((link) => {
                        const isActive = activeSection === link.id;

                        return (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                onClick={(event) => navigateTo(event, link.id)}
                                aria-current={isActive ? "location" : undefined}
                                className="relative whitespace-nowrap rounded-full px-5 py-3 text-xs font-medium"
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="active-navigation"
                                        className="nav-active absolute inset-0 rounded-full"
                                        transition={
                                            reduceMotion
                                                ? { duration: 0 }
                                                : {
                                                    type: "spring",
                                                    stiffness: 350,
                                                    damping: 32,
                                                }
                                        }
                                    />
                                )}

                                <span
                                    className={`relative z-10 transition-colors duration-300 ${isActive
                                        ? "text-foreground"
                                        : "text-muted hover:text-foreground"
                                        }`}
                                >
                                    {t.nav[link.id]}
                                </span>
                            </a>
                        );
                    })}
                </nav>

                {/* Right controls */}
                <div className="flex shrink-0 items-center gap-2 md:gap-3">
                    <div className="hidden sm:block">
                        <LanguageSwitcher />
                    </div>

                    <ThemeToggle />

                    {/* Mobile menu toggle */}
                    <motion.button
                        type="button"
                        whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                        onClick={() => setMenuOpen((previous) => !previous)}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        className="nav-glass flex size-11 items-center justify-center rounded-full xl:hidden"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={menuOpen ? "close" : "menu"}
                                initial={{
                                    opacity: 0,
                                    rotate: reduceMotion ? 0 : -45,
                                }}
                                animate={{ opacity: 1, rotate: 0 }}
                                exit={{
                                    opacity: 0,
                                    rotate: reduceMotion ? 0 : 45,
                                }}
                                transition={{ duration: 0.15 }}
                            >
                                {menuOpen ? <X size={20} /> : <Menu size={20} />}
                            </motion.span>
                        </AnimatePresence>
                    </motion.button>
                </div>
            </div>

            {/* Mobile and tablet navigation */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        id="mobile-navigation"
                        initial={{
                            opacity: 0,
                            y: reduceMotion ? 0 : -12,
                            scale: reduceMotion ? 1 : 0.98,
                        }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{
                            opacity: 0,
                            y: reduceMotion ? 0 : -12,
                            scale: reduceMotion ? 1 : 0.98,
                        }}
                        transition={{ duration: 0.25 }}
                        className="section-container relative z-10 xl:hidden"
                    >
                        <div className="mobile-nav-glass rounded-3xl p-4">
                            <nav aria-label="Mobile navigation">
                                {links.map((link, index) => {
                                    const isActive = activeSection === link.id;

                                    return (
                                        <motion.a
                                            key={link.id}
                                            href={`#${link.id}`}
                                            onClick={(event) =>
                                                navigateTo(event, link.id)
                                            }
                                            aria-current={
                                                isActive ? "location" : undefined
                                            }
                                            initial={{
                                                opacity: 0,
                                                x: reduceMotion ? 0 : -12,
                                            }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{
                                                delay: reduceMotion ? 0 : index * 0.06,
                                            }}
                                            className={`flex items-center gap-4 rounded-2xl px-4 py-5 transition-colors ${isActive
                                                ? "nav-active"
                                                : "hover:bg-surface/50"
                                                }`}
                                        >
                                            <span className="text-xs text-muted">
                                                {link.number}
                                            </span>

                                            <span
                                                className={`flex-1 ${language === "en"
                                                    ? "font-display text-3xl"
                                                    : "font-mm text-lg"
                                                    }`}
                                            >
                                                {t.nav[link.id]}
                                            </span>

                                            <ArrowUpRight
                                                size={18}
                                                className="text-muted"
                                            />
                                        </motion.a>
                                    );
                                })}
                            </nav>

                            <div className="mt-4 flex items-center justify-between border-t border-border px-4 pt-4 sm:hidden">
                                <span className="text-xs text-muted">
                                    {language === "en" ? "Language" : "ဘာသာစကား"}
                                </span>

                                <LanguageSwitcher />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
