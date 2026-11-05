"use client";

import { motion } from "framer-motion";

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

      {/* Main Content: Single-column on mobile (<768px), 2-col on tablet, 3-col on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Column 01: Education */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="border border-border-card bg-foreground/[0.02] p-5 sm:p-7 lg:p-8 flex flex-col justify-between hover:border-foreground/45 transition-colors"
        >
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="label-mono text-xs text-text-secondary">01 /</span>
              <h3 className="card-title text-text-primary">
                EDUCATION
              </h3>
            </div>

            <div className="relative pl-6 border-l border-border-divider space-y-6">
              <div className="relative">
                <span className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 border-2 border-border-card bg-background" />
                <span className="label-mono text-xs text-text-secondary block mb-1">
                  2023 – 2027 (EXPECTED GRADUATION)
                </span>
                <h4 className="font-heading text-xl text-text-primary mb-1">
                  BS IN INFORMATION TECHNOLOGY
                </h4>
                <p className="desc-text mb-4 text-sm">
                  Specialization in Mobile and Web Application · National University - MOA (Pasay City, PH)
                </p>

                <p className="label-mono text-xs text-text-secondary mb-2">
                  RELEVANT COURSEWORK:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["DATA STRUCTURES", "DATABASES", "WEB DEVELOPMENT", "SOFTWARE ENGINEERING"].map(
                    (course) => (
                      <span key={course} className="chip-mono">
                        {course}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Column 02: Experience */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="border border-border-card bg-foreground/[0.02] p-5 sm:p-7 lg:p-8 flex flex-col justify-between hover:border-foreground/45 transition-colors"
        >
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="label-mono text-xs text-text-secondary">02 /</span>
              <h3 className="card-title text-text-primary">
                EXPERIENCE
              </h3>
            </div>

            <div className="relative pl-6 border-l border-border-divider space-y-6">
              <div className="relative">
                <span className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 border-2 border-border-card bg-background" />
                <span className="label-mono text-xs text-text-secondary block mb-1">
                  2026 – PRESENT
                </span>
                <h4 className="font-heading text-xl text-text-primary mb-0.5">
                  PERSONAL PROJECTS
                </h4>
                <p className="label-mono text-xs text-text-primary mb-1">
                  FULL STACK DEVELOPER · PAHINGA
                </p>
                <p className="desc-text text-sm">
                  Building a multi-role hiking marketplace and agency fleet booking engine using Next.js, Node.js, and MongoDB.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 border-2 border-border-card bg-background" />
                <span className="label-mono text-xs text-text-secondary block mb-1">
                  2025 – 2026
                </span>
                <h4 className="font-heading text-xl text-text-primary mb-0.5">
                  CAPSTONE PROJECT
                </h4>
                <p className="label-mono text-xs text-text-primary mb-1">
                  FULL STACK DEVELOPER · ISANGDIWA
                </p>
                <p className="desc-text text-sm">
                  Architected full-stack church management platform featuring Gemini AI analytics, RFID & QR attendance, and multi-tier loans.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Column 03: Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="border border-border-card bg-foreground/[0.02] p-5 sm:p-7 lg:p-8 flex flex-col justify-between hover:border-foreground/45 transition-colors md:col-span-2 lg:col-span-1"
        >
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="label-mono text-xs text-text-secondary">03 /</span>
              <h3 className="card-title text-text-primary">
                ACHIEVEMENTS
              </h3>
            </div>

            <div className="relative pl-6 border-l border-border-divider space-y-6">
              {/* Academic Honors */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 border-2 border-border-card bg-background" />
                <span className="label-mono text-xs text-text-secondary block mb-1">
                  ACADEMIC EXCELLENCE
                </span>
                <h4 className="font-heading text-xl text-text-primary mb-1">
                  DEAN&apos;S LIST HONOREE
                </h4>
                <p className="desc-text text-sm">
                  Recognized for consistent academic distinction as 1st Honor and 2nd Honor student.
                </p>
              </div>

              {/* Certifications */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 border-2 border-border-card bg-background" />
                <span className="label-mono text-xs text-text-secondary block mb-1">
                  INDUSTRY CERTIFICATIONS
                </span>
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

              {/* Hackathons callout */}
              <div className="relative pt-1">
                <span className="absolute -left-[31px] top-2.5 w-2.5 h-2.5 border-2 border-border-card bg-background" />
                <span className="label-mono text-xs text-text-secondary block mb-1">
                  HACKATHONS & COLLABORATIONS
                </span>
                <div className="p-3 border border-dashed border-border-card bg-background/50">
                  <p className="desc-text text-sm">
                    Still looking for my first big opportunity, so if you've got a project or a team, I'd love to join!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
