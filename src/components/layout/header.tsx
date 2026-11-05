"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, ArrowUpRight, Download } from "lucide-react";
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  // Lock body scroll when mobile menu is open & listen for Escape
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsMobileMenuOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    // If on a sub-page, Link will navigate to /#id
  };

  return (
    <>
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
              href="/#hero"
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-heading text-2xl sm:text-3xl lg:text-4xl tracking-normal text-text-primary hover:opacity-80 transition-opacity whitespace-nowrap"
            >
              MARC JOEFREAL GUIANG
            </Link>
          </div>

          {/* Desktop Center Nav items: Work Sans for clean, crisp, modern legibility */}
          <nav className="hidden lg:flex items-center justify-center gap-7 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <Link
                  key={link.label}
                  href={`/${link.href}`}
                  className={`font-sans text-[13px] tracking-[0.1em] uppercase py-1.5 relative transition-colors duration-200 ${
                    isActive
                      ? "text-text-primary font-medium"
                      : "text-text-secondary hover:text-text-primary font-normal"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-text-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right action group */}
          <div className="hidden lg:flex flex-1 items-center justify-end gap-3.5">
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
              className="btn-outline px-5 py-2.5 gap-2"
            >
              <span>RESUME</span>
              <Download className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile / Tablet Menu Button (shown < 1024px) */}
          <div className="flex lg:hidden items-center gap-3">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2.5 border border-border-card text-text-primary hover:bg-text-primary hover:text-background transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 border border-border-card text-text-primary hover:bg-text-primary hover:text-background transition-colors cursor-pointer"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile & Tablet Full-screen Overlay Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed inset-0 top-20 sm:top-24 z-40 bg-background/98 backdrop-blur-lg lg:hidden flex flex-col justify-between p-6 sm:p-10 border-b border-border-divider overflow-y-auto"
          >
            {/* Navigation links */}
            <nav className="flex flex-col gap-4 sm:gap-6 pt-4">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <Link
                    key={link.label}
                    href={`/${link.href}`}
                    onClick={() => handleNavClick(link.href)}
                    className={`font-heading text-3xl sm:text-4xl tracking-normal py-2 border-b border-border-divider/50 flex items-center justify-between transition-colors ${
                      isActive ? "text-text-primary pl-2 border-l-4 border-l-text-primary" : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="label-mono text-xs text-text-secondary">0{idx + 1}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Bottom Actions inside Mobile Drawer */}
            <div className="pt-8 pb-4 flex flex-col gap-4 border-t border-border-divider">
              <a
                href="/Marc_Joefreal_Guiang_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Marc_Joefreal_Guiang_CV.pdf"
                className="btn-outline w-full py-4 text-xs gap-2"
              >
                <span>DOWNLOAD RESUME</span>
                <Download className="w-4 h-4" />
              </a>

              <div className="flex items-center justify-between text-xs text-text-secondary label-mono pt-2">
                <span>MANILA, PH</span>
                <span>STATUS: AVAILABLE</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
