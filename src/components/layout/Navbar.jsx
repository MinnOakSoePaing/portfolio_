
"use client";

import { useEffect, useState } from "react";
import {
    ArrowUpRight,
    Menu,
    X,
} from "lucide-react";

import {
    motion,
    AnimatePresence,
    MotionConfig,
} from "motion/react";

import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useLanguage } from "@/providers/LanguageProvider";

import "./Navbar.css";

const sections = ["home", "work", "about", "contact"];

const spring = {
    type: "spring",
    stiffness: 350,
    damping: 28,
    mass: 0.8,
};

export default function Navbar() {
    const { t } = useLanguage();

    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    // Detect scrolling and active section
    useEffect(() => {
        function handleScroll() {
            setIsScrolled(window.scrollY > 24);

            const navOffset =
                parseFloat(
                    getComputedStyle(document.documentElement)
                        .getPropertyValue("--nav-offset")
                ) || 100;

            const offset = navOffset + 20;

            let currentSection = "home";

            sections.forEach((id) => {
                const section = document.getElementById(id);

                if (
                    section &&
                    section.getBoundingClientRect().top <= offset
                ) {
                    currentSection = id;
                }
            });

            // Detect the final section at the bottom of the page
            const isAtBottom =
                window.scrollY + window.innerHeight >=
                document.documentElement.scrollHeight - 5;

            if (isAtBottom && window.scrollY > 0) {
                currentSection = "contact";
            }

            setActiveSection(currentSection);
        }

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    // Close menu on Escape or desktop resize
    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        }

        function handleResize() {
            if (window.innerWidth >= 1024) {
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

    // Prevent background scrolling when mobile menu is open
    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [menuOpen]);

    function navigateTo(event, id) {
        event.preventDefault();

        const section = document.getElementById(id);

        if (!section) return;

        setMenuOpen(false);
        setActiveSection(id);

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const behavior = reducedMotion ? "instant" : "smooth";

        requestAnimationFrame(() => {
            if (id === "home") {
                window.scrollTo({
                    top: 0,
                    behavior,
                });
            } else {
                section.scrollIntoView({
                    behavior,
                    block: "start",
                });
            }
        });

        window.history.replaceState(null, "", `#${id}`);
    }

    const scrollClass = isScrolled ? "is-scrolled" : "";

    return (
        <MotionConfig reducedMotion="user">

            {/* Mobile background overlay */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="portfolio-menu-backdrop fixed inset-0 z-40 lg:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={() => setMenuOpen(false)}
                        aria-hidden="true"
                    />
                )}
            </AnimatePresence>

            {/* Transparent outer header */}
            <header className="fixed inset-x-0 top-0 z-50">

                <div className="section-container relative">

                    <div className="relative flex items-center justify-between gap-2 py-4 md:py-5">

                        {/* Brand */}
                        <a
                            href="#home"
                            onClick={(event) => navigateTo(event, "home")}
                            className={`portfolio-brand portfolio-scroll-glass ${scrollClass}`}
                            aria-label="Justin — Home"
                        >
                            JUSTIN®
                        </a>

                        {/* Desktop navigation */}
                        <nav
                            aria-label="Main navigation"
                            className={`portfolio-nav-pill portfolio-scroll-glass absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex ${scrollClass}`}
                        >
                            {sections.map((id) => {
                                const isActive = activeSection === id;

                                return (
                                    <a
                                        key={id}
                                        href={`#${id}`}
                                        onClick={(event) => navigateTo(event, id)}
                                        aria-current={isActive ? "location" : undefined}
                                        className="relative isolate whitespace-nowrap rounded-full px-4 py-3 text-sm font-medium xl:px-5"
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="desktop-liquid-indicator"
                                                className="portfolio-liquid-indicator absolute inset-0 -z-10"
                                                transition={spring}
                                            />
                                        )}

                                        <span className="relative z-10">
                                            {t.nav[id]}
                                        </span>
                                    </a>
                                );
                            })}
                        </nav>

                        {/* Right-side controls */}
                        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                            {/* Language */}
                            <div
                                className={`portfolio-control portfolio-scroll-glass ${scrollClass}`}
                            >
                                <LanguageSwitcher />
                            </div>

                            {/* Theme */}
                            <div
                                className={`portfolio-control portfolio-scroll-glass ${scrollClass}`}
                            >
                                <ThemeToggle />
                            </div>

                            {/* Mobile menu toggle */}
                            <button
                                type="button"
                                onClick={() => setMenuOpen((previous) => !previous)}
                                aria-label={menuOpen ? "Close menu" : "Open menu"}
                                aria-expanded={menuOpen}
                                aria-controls="portfolio-mobile-menu"
                                className={`portfolio-menu-button portfolio-scroll-glass flex h-11 w-11 shrink-0 items-center justify-center sm:h-12 sm:w-12 lg:hidden ${scrollClass}`}
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.span
                                        key={menuOpen ? "close" : "open"}
                                        initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                        exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                                        transition={{ duration: 0.18 }}
                                    >
                                        {menuOpen ? (
                                            <X size={20} strokeWidth={1.5} />
                                        ) : (
                                            <Menu size={20} strokeWidth={1.5} />
                                        )}
                                    </motion.span>
                                </AnimatePresence>
                            </button>

                        </div>
                    </div>

                    {/* Mobile and tablet navigation */}
                    <AnimatePresence>
                        {menuOpen && (
                            <motion.nav
                                id="portfolio-mobile-menu"
                                aria-label="Mobile navigation"
                                className="portfolio-mobile-menu absolute inset-x-0 top-full mx-4 mt-2 overflow-hidden p-3 sm:mx-6 sm:p-4 lg:hidden"
                                initial={{
                                    opacity: 0,
                                    y: -12,
                                    scale: 0.97,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    y: -12,
                                    scale: 0.97,
                                }}
                                transition={spring}
                                style={{ transformOrigin: "top center" }}
                            >
                                {sections.map((id, index) => {
                                    const isActive = activeSection === id;

                                    return (
                                        <a
                                            key={id}
                                            href={`#${id}`}
                                            onClick={(event) => navigateTo(event, id)}
                                            aria-current={isActive ? "location" : undefined}
                                            className="relative isolate flex items-center gap-4 rounded-2xl px-4 py-5 sm:px-5"
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="mobile-liquid-indicator"
                                                    className="portfolio-liquid-indicator absolute inset-0 -z-10 rounded-2xl"
                                                    transition={spring}
                                                />
                                            )}

                                            <span className="text-xs opacity-60">
                                                0{index + 1}
                                            </span>

                                            <span className="font-display text-3xl sm:text-4xl">
                                                {t.nav[id]}
                                            </span>

                                            <ArrowUpRight
                                                size={18}
                                                strokeWidth={1.5}
                                                className="ml-auto"
                                            />
                                        </a>
                                    );
                                })}
                            </motion.nav>
                        )}
                    </AnimatePresence>

                </div>
            </header>

        </MotionConfig>
    );
}
