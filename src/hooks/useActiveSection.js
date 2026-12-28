
"use client";

import { useEffect, useState } from "react";

const sections = ["home", "work", "about", "contact"];

export default function useActiveSection() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame = null;

    function updateSection() {
      const offset = window.innerHeight * 0.35;
      let current = "home";

      for (const id of sections) {
        const section = document.getElementById(id);

        if (section) {
          const rect = section.getBoundingClientRect();

          if (rect.top <= offset) {
            current = id;
          }
        }
      }

      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

      if (isAtBottom && window.scrollY > 0) {
        current = "contact";
      }

      setActiveSection(current);
      frame = null;
    }

    function handleScroll() {
      if (frame === null) {
        frame = requestAnimationFrame(updateSection);
      }
    }

    updateSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  return activeSection;
}
