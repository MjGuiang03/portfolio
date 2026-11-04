"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-col justify-center min-h-[calc(100vh-6rem)] py-12 sm:py-20 lg:py-24 scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Text Column: Mobile order matches Status pill → greeting → heading → description → stacked full-width buttons → social icons */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-1">
          {/* Status pill: identical badge-mono style */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="badge-mono mb-4 sm:mb-6 max-w-full text-left"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
            </span>
            <span className="text-text-primary text-[11px] sm:text-xs tracking-wider break-words">
              OPEN TO INTERNSHIPS, JUNIOR ROLES, AND FREELANCE
            </span>
          </motion.div>

          {/* Greeting: Work Sans regular */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-xl text-text-primary font-normal mb-2"
          >
            Hi, I&apos;m Marc.
          </motion.p>

          {/* Heading: Bebas Neue titles only */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="font-heading text-5xl sm:text-7xl lg:text-8xl text-text-primary mb-4 sm:mb-6 leading-[0.95]"
          >
            FROM IDEA TO WORKING PRODUCT.
          </motion.h1>

          {/* Subtext: Work Sans regular, comfortable reading line */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="body-p max-w-[65ch] mb-6 sm:mb-8 text-sm sm:text-base"
          >
            Your go-to full-stack developer for building clean, fast, and real web
            products from scratch.
          </motion.p>

          {/* Two buttons: Stacked full-width on mobile (<640px), side-by-side on tablet/desktop */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-6 sm:mb-8"
          >
            <a href="#projects" className="btn-outline w-full sm:w-auto px-6 py-3.5 text-center">
              VIEW MY WORK →
            </a>
            <a href="#contact" className="btn-outline w-full sm:w-auto px-6 py-3.5 text-center">
              GET IN TOUCH →
            </a>
          </motion.div>

          {/* Social icons: Large tap targets on mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            className="flex items-center gap-3 sm:gap-4 text-text-primary"
          >
            <a
              href="https://github.com/MjGuiang03"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 sm:p-2 border border-border-card hover:border-text-primary hover:text-text-primary transition-all flex items-center justify-center min-w-[44px] min-h-[44px]"
              aria-label="GitHub"
            >
              <FaGithub className="w-5 h-5 sm:w-4 sm:h-4" />
            </a>
            <a
              href="https://linkedin.com/in/marc-joefreal-guiang"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 sm:p-2 border border-border-card hover:border-text-primary hover:text-text-primary transition-all flex items-center justify-center min-w-[44px] min-h-[44px]"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-5 h-5 sm:w-4 sm:h-4" />
            </a>
            <a
              href="mailto:marcjoefreal@gmail.com"
              className="p-3 sm:p-2 border border-border-card hover:border-text-primary hover:text-text-primary transition-all flex items-center justify-center min-w-[44px] min-h-[44px]"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 sm:w-4 sm:h-4" />
            </a>
          </motion.div>
        </div>

        {/* Right column: Profile image with subtle backdrop glow in dark mode */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center lg:justify-end order-2"
        >
          <div className="relative w-64 h-80 sm:w-80 sm:h-[26rem] md:w-96 md:h-[30rem] lg:w-[26rem] lg:h-[32rem] border border-border-card bg-transparent p-2.5 shadow-none dark:shadow-[0_0_50px_rgba(255,255,255,0.06)]">
            <div className="relative w-full h-full overflow-hidden bg-transparent">
              <Image
                src="/mj.png"
                alt="Marc Joefreal A. Guiang"
                fill
                priority
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 320px, 260px"
                className="object-cover object-top"
              />
            </div>
            {/* Minimalist framing accents */}
            <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-text-primary" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t border-r border-text-primary" />
            <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b border-l border-text-primary" />
            <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-text-primary" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator at bottom: Hidden on mobile phones (<640px) to save space, visible on tablet & desktop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="hidden sm:flex mt-16 flex-col items-center gap-2 text-text-secondary"
      >
        <span className="label-mono text-xs">SCROLL</span>
        <div className="w-px h-8 bg-border-card" />
      </motion.div>
    </section>
  );
}
