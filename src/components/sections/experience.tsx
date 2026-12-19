"use client";

import { motion } from "framer-motion";

const card =
  "border border-border-card bg-foreground/[0.02] p-5 sm:p-7 hover:border-foreground/45 transition-colors";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, delay },
});

const projects = [
  {
    year: "2026 – PRESENT",
    title: "PAHINGA",
    role: "FULL STACK DEVELOPER · PERSONAL PROJECT",
    text: "Building a multi-role hiking marketplace and agency fleet booking engine using Next.js, Node.js, and MongoDB.",
  },
  {
    year: "2025 – 2026",
    title: "ISANGDIWA",
    role: "FULL STACK DEVELOPER · CAPSTONE PROJECT",
    text: "Architected full-stack church management platform featuring Gemini AI analytics, RFID & QR attendance, and multi-tier loans.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24 lg:py-28 border-t border-border-divider scroll-mt-24 sm:scroll-mt-28">
      {/* Consistent Section Header Pattern */}
      <div className="mb-10 sm:mb-12">
        <p className="label-mono text-xs text-text-secondary mb-2">05 — EXPERIENCE & EDUCATION</p>
        <h2 className="section-title text-text-primary mb-3">
          SHOW MY JOURNEY
        </h2>
        <p className="section-subhead max-w-[70ch]">
          My academic foundation, project-building background, and milestone timeline.
        </p>
      </div>

      <div className="flex flex-col gap-6 sm:gap-8">
        {/* Featured: current role */}
        <motion.div
          {...reveal()}
          className="relative border border-text-primary/60 bg-foreground/[0.04] p-6 sm:p-10 lg:p-12 dark:shadow-[0_0_50px_rgba(255,255,255,0.05)]"
        >
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="badge-mono">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              CURRENT
            </span>
            <span className="label-mono text-xs text-text-secondary">2026 – PRESENT</span>
          </div>

          <h3 className="font-heading text-4xl sm:text-6xl lg:text-7xl leading-[0.95] text-text-primary mb-3">
            SM INVESTMENTS CORPORATION
          </h3>
          <p className="label-mono text-sm text-text-primary mb-5 sm:mb-6">
            OJT · TREASURY AUTOMATION
          </p>
          <p className="desc-text text-base sm:text-lg max-w-[60ch]">
            On-the-job training with the Treasury team, building automation to streamline treasury processes and reduce manual work.
          </p>

          <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-text-primary" />
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t border-r border-text-primary" />
          <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b border-l border-text-primary" />
          <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-text-primary" />
        </motion.div>

        {/* Projects: two compact cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((p, i) => (
            <motion.div key={p.title} {...reveal(0.1 + i * 0.1)} className={card}>
              <span className="label-mono text-xs text-text-secondary block mb-2">{p.year}</span>
              <h3 className="font-heading text-2xl sm:text-3xl text-text-primary mb-1">{p.title}</h3>
              <p className="label-mono text-xs text-text-primary mb-3">{p.role}</p>
              <p className="desc-text text-sm">{p.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Education + Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <motion.div {...reveal(0.1)} className={card}>
            <h3 className="label-mono text-xs text-text-secondary mb-5">EDUCATION</h3>
            <span className="label-mono text-xs text-text-secondary block mb-2">
              2023 – 2027 (EXPECTED GRADUATION)
            </span>
            <h4 className="font-heading text-2xl sm:text-3xl text-text-primary mb-2">
              BS IN INFORMATION TECHNOLOGY
            </h4>
            <p className="desc-text mb-5 text-sm">
              Specialization in Mobile and Web Application · National University - MOA (Pasay City, PH)
            </p>
            <p className="label-mono text-xs text-text-secondary mb-2">RELEVANT COURSEWORK:</p>
            <div className="flex flex-wrap gap-1.5">
              {["DATA STRUCTURES", "DATABASES", "WEB DEVELOPMENT", "SOFTWARE ENGINEERING"].map((course) => (
                <span key={course} className="chip-mono">{course}</span>
              ))}
            </div>
          </motion.div>

          <motion.div {...reveal(0.2)} className={card}>
            <h3 className="label-mono text-xs text-text-secondary mb-5">ACHIEVEMENTS</h3>

            <div className="mb-6">
              <span className="label-mono text-xs text-text-secondary block mb-1">ACADEMIC EXCELLENCE</span>
              <h4 className="font-heading text-xl sm:text-2xl text-text-primary mb-1">
                DEAN&apos;S LIST HONOREE
              </h4>
              <p className="desc-text text-sm">
                Recognized for consistent academic distinction as 1st Honor and 2nd Honor student.
              </p>
            </div>

            <div className="mb-6">
              <span className="label-mono text-xs text-text-secondary block mb-2">INDUSTRY CERTIFICATIONS</span>
              <ul className="space-y-1.5 desc-text text-sm">
                <li>
                  <span className="label-mono text-[11px] text-text-primary mr-1.5">CISCO:</span>
                  <span>Introduction to Cybersecurity</span>
                </li>
                <li>
                  <span className="label-mono text-[11px] text-text-primary mr-1.5">TESDA:</span>
                  <span>Maintaining Computer Systems and Network</span>
                </li>
                <li>
                  <span className="label-mono text-[11px] text-text-primary mr-1.5">MICROSOFT LEARN (2026):</span>
                  <span>Web App Settings, Azure App Service, Network Security, GPO, Active Directory, Database Design</span>
                </li>
              </ul>
            </div>

            <div>
              <span className="label-mono text-xs text-text-secondary block mb-2">HACKATHONS & COLLABORATIONS</span>
              <div className="p-3 border border-dashed border-border-card bg-background/50">
                <p className="desc-text text-sm">
                  Still looking for my first big opportunity, so if you&apos;ve got a project or a team, I&apos;d love to join!
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
