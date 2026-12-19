"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

const sections = [
  { id: "hero", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "projects", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "contact", label: "CONTACT" },
];

export function SectionIndicator() {
  const [activeSection, setActiveSection] = useState("hero");

  const getActiveSection = useCallback(() => {
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;

    let closest = sections[0].id;
    let closestDistance = Infinity;

    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (!el) continue;

      const rect = el.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;

      const sectionCenter = sectionTop + rect.height / 2;
      const viewportCenter = viewportHeight / 2;
      const distance = Math.abs(sectionCenter - viewportCenter);

      if (
        scrollY + viewportHeight >= document.documentElement.scrollHeight - 20
      ) {
        closest = sections[sections.length - 1].id;
        break;
      }

      if (sectionTop <= viewportHeight * 0.5 && sectionBottom > 0) {
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = id;
        }
      }
    }

    setActiveSection(closest);
  }, []);

  useEffect(() => {
    getActiveSection();
    window.addEventListener("scroll", getActiveSection, { passive: true });
    window.addEventListener("resize", getActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", getActiveSection);
      window.removeEventListener("resize", getActiveSection);
    };
  }, [getActiveSection]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
  };

  const activeIndex = sections.findIndex((s) => s.id === activeSection);

  return (
    <div className="fixed right-6 xl:right-10 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-0">
      {sections.map(({ id, label }, i) => {
        const isActive = activeSection === id;
        const isPast = i < activeIndex;

        return (
          <div key={id} className="flex flex-col items-end">
            {i > 0 && (
              <div className="flex justify-end pr-[7px]">
                <div
                  className={`w-px h-6 transition-colors duration-500 ${
                    isPast || isActive ? "bg-text-secondary" : "bg-border-divider"
                  }`}
                />
              </div>
            )}

            <a
              href={`#${id}`}
              onClick={(e) => handleClick(e, id)}
              className="flex items-center gap-3 group py-1"
            >
              <motion.span
                animate={{
                  x: isActive ? 0 : 4,
                }}
                transition={{ duration: 0.2 }}
                className={`font-sans text-[11px] tracking-[0.1em] uppercase transition-colors duration-200 ${
                  isActive
                    ? "text-text-primary font-medium"
                    : "text-text-secondary group-hover:text-text-primary font-normal"
                }`}
              >
                {label}
              </motion.span>

              <div
                className={`w-[16px] h-[16px] border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  isActive ? "border-text-primary" : "border-border-card group-hover:border-text-primary"
                }`}
              >
                <div
                  className={`w-[8px] h-[8px] bg-text-primary transition-transform duration-200 ${
                    isActive ? "scale-100 opacity-100" : isPast ? "scale-50 opacity-60" : "scale-0 opacity-0"
                  }`}
                />
              </div>
            </a>
          </div>
        );
      })}
    </div>
  );
}
