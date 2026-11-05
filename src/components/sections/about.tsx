"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";

export function About() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: reduceMotion ? 0 : 0.5, ease: "easeOut" as const },
  };

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 border-t border-border-divider scroll-mt-24 sm:scroll-mt-28">
      {/* Consistent Section Header Pattern */}
      <div className="mb-10 sm:mb-12">
        <p className="label-mono text-xs text-text-secondary mb-2">02 — ABOUT ME</p>
        <h2 className="section-title text-text-primary mb-3">
          LET PEOPLE KNOW ME
        </h2>
        <p className="section-subhead max-w-[70ch]">
          Get to know my background, philosophy, and where I&apos;m headed next.
        </p>
      </div>

      {/* Main Content: Two Columns on desktop/tablet, stacked centered on mobile */}
      <motion.div
        {...reveal}
        className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start"
      >
        {/* Left Column: Profile Photo (Centered on mobile, styled identically to hero portrait) */}
        <div className="md:col-span-4 lg:col-span-4 flex justify-center md:justify-start">
          <div className="relative aspect-[4/5] w-full max-w-[260px] sm:max-w-[300px] border border-border-card bg-transparent p-2.5 dark:shadow-[0_0_40px_rgba(255,255,255,0.05)]">
            <div className="relative w-full h-full overflow-hidden bg-transparent">
              <Image
                src="/profile.png"
                alt="Marc Joefreal A. Guiang"
                fill
                loading="lazy"
                sizes="(min-width: 768px) 300px, 260px"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-text-primary" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t border-r border-text-primary" />
            <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b border-l border-text-primary" />
            <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-text-primary" />
          </div>
        </div>

        {/* Right Column: Text & Mini Grid */}
        <div className="md:col-span-8 lg:col-span-8 flex flex-col">
          {/* Paragraph: Work Sans regular */}
          <p className="body-p max-w-[65ch] mb-6 text-sm sm:text-base">
            I&apos;m an IT student who enjoys turning ideas into something people can actually use. What started as curiosity about coding grew into a genuine interest in building websites and applications. I enjoy figuring out how things work, paying attention to the little details, and creating experiences that are both useful and easy to navigate.
          </p>

          {/* Info row: clean stacked on mobile, row on tablet/desktop */}
          <div className="py-4 border-y border-border-divider flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div className="flex items-center">
              <span className="label-mono text-xs text-text-secondary mr-2.5">LOCATION:</span>
              <span className="font-sans font-normal text-sm text-text-primary">Metro Manila, PH</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="label-mono text-xs text-text-secondary mr-1.5">STATUS:</span>
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
              </span>
              <span className="font-sans font-normal text-sm text-text-primary">
                Open to internships, junior roles, and freelance
              </span>
            </div>
          </div>

          {/* 3-Column Mini Grid: stacked with dividers on mobile, 3-column on tablet+ */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 pb-8 border-b border-border-divider">
            <div className="flex flex-col pb-4 sm:pb-0 border-b sm:border-b-0 border-border-divider/50">
              <span className="label-mono text-xs text-text-secondary mb-2">01 / WHAT I DO</span>
              <p className="desc-text text-sm">
                I develop full-stack websites and applications, bringing together thoughtful interfaces and practical functionality.
              </p>
            </div>
            <div className="flex flex-col pb-4 sm:pb-0 border-b sm:border-b-0 border-border-divider/50">
              <span className="label-mono text-xs text-text-secondary mb-2">02 / MY APPROACH</span>
              <p className="desc-text text-sm">
                I value simplicity, attention to detail, maintainable code, and solving problems with the right tools.
              </p>
            </div>
            <div className="flex flex-col">
              <span className="label-mono text-xs text-text-secondary mb-2">03 / WHAT I&apos;M LEARNING</span>
              <p className="desc-text text-sm">
                Currently exploring System Design, Cloud Technologies, Cybersecurity, and Automation to broaden my skills and understanding of modern development.
              </p>
            </div>
          </div>

          {/* Download Resume Button: full-width on mobile (<640px) */}
          <div className="mt-8">
            <a
              href="/Marc_Joefreal_Guiang_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Marc_Joefreal_Guiang_CV.pdf"
              className="btn-outline w-full sm:w-auto px-6 py-3.5 gap-2 text-center"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD RESUME</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;
