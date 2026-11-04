"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";

const navLinks = [
  { href: "#hero", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#skills", label: "SKILLS" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#experience", label: "EXPERIENCE" },
  { href: "#contact", label: "CONTACT" },
];

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      const sectionIds = ["hero", "about", "skills", "projects", "experience", "contact"];
      const scrollPos = window.scrollY + 160;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border-divider shadow-xs"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 h-20 sm:h-24 flex items-center justify-between">
        {/* Name / Logo on the near left */}
        <div className="flex-1 flex justify-start">
          <Link
            href="#hero"
            className="font-heading text-2xl sm:text-3xl lg:text-4xl tracking-wider text-text-primary hover:opacity-80 transition-opacity whitespace-nowrap"
          >
            MARC JOEFREAL GUIANG
          </Link>
        </div>

        {/* Center Nav items: Cutive Mono, 12px min, solid text-secondary (no faint opacity) */}
        <nav className="hidden md:flex items-center justify-center gap-6 lg:gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.label}
                href={link.href}
                className={`label-mono text-xs py-1.5 relative transition-colors duration-200 ${
                  isActive
                    ? "!text-text-primary"
                    : "!text-text-secondary hover:!text-text-primary"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-text-primary" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right action group on the near right */}
        <div className="flex-1 flex items-center justify-end gap-3.5">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2.5 border border-border-card text-text-primary hover:bg-text-primary hover:text-background transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          <a
            href="/Marc_Joefreal_Guiang_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Marc_Joefreal_Guiang_CV.pdf"
            className="btn-outline px-5 py-2.5"
          >
            RESUME
          </a>
        </div>
      </div>
    </motion.header>
  );
}
