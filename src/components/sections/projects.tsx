"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Layers, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projectList = [
  {
    slug: "isangdiwa",
    title: "ISANGDIWA",
    type: "CAPSTONE PROJECT",
    role: "FULL STACK DEVELOPER",
    year: "2025 – 2026",
    status: null,
    image: "/images/isangdiwa/homepage.jpg",
    description:
      "Church management system built from scratch with AI insights, donation tracking, loan management, QR & RFID attendance, and a community prayer wall.",
    chips: [
      "REACT",
      "NODE.JS",
      "EXPRESS",
      "MONGODB",
      "GEMINI AI",
      "RECHARTS",
      "QR & RFID",
    ],
    deployedOn: ["VERCEL", "RENDER"],
    liveUrl: "https://puacfaithly.com/",
    githubUrl: "https://github.com/MjGuiang03/Isangdiwa",
  },
  {
    slug: "pahinga",
    title: "PAHINGA",
    type: "PERSONAL PROJECT",
    role: "FULL STACK DEVELOPER",
    year: "2026",
    image: "/images/pahinga/pahinga1.png",
    description:
      "Hiking marketplace where adventurers discover trips and agencies manage their teams, fleets, and bookings in one place.",
    chips: ["NEXT.JS", "REACT", "TAILWIND CSS", "NODE.JS", "MONGODB"],
    deployedOn: ["RENDER", "VERCEL"],
    liveUrl: null,
    githubUrl: "https://github.com/MjGuiang03/pahinga",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-28 border-t border-border-divider scroll-mt-24 sm:scroll-mt-28">
      {/* Consistent Section Header Pattern */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <p className="label-mono text-xs text-text-secondary mb-2">04 — FEATURED PROJECTS</p>
          <h2 className="section-title text-text-primary mb-3">
            LET MY PROJECTS SPEAK
          </h2>
          <p className="section-subhead max-w-[70ch]">
            Real-world applications engineered end-to-end to solve practical challenges.
          </p>
        </div>
        <div className="badge-mono self-start md:self-end">
          2 SELECTED PROJECTS
        </div>
      </div>

      {/* Main Content: Single-column on mobile/tablet (<1024px), two cards side-by-side on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {projectList.map((project, idx) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="border border-border-card bg-foreground/[0.02] p-5 sm:p-7 lg:p-8 flex flex-col justify-between hover:border-foreground/45 transition-all"
          >
            <div>
              {/* Badges and metadata: Wraps gracefully on narrow phones without clipping */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 mb-5 border-b border-border-divider">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge-mono">
                    {project.type}
                  </span>
                  {project.status && (
                    <span className="badge-mono border-amber-600/50 text-amber-700 dark:text-amber-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
                    </span>
                  )}
                </div>

                <div className="label-mono text-xs text-text-secondary flex items-center gap-2 self-start sm:self-auto">
                  <span>{project.role}</span>
                  <span className="text-border-card">•</span>
                  <span>{project.year}</span>
                </div>
              </div>

              {/* Thumbnail */}
              <div className="relative aspect-[16/9] w-full border border-border-card bg-foreground/[0.04] overflow-hidden mb-5 sm:mb-6 flex items-center justify-center">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 560px, (min-width: 640px) 700px, 100vw"
                    className="object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-text-secondary text-center p-4">
                    <Layers className="w-8 h-8 stroke-1" />
                    <span className="label-mono text-xs">
                      PLACEHOLDER · SCREENSHOT IN DEVELOPMENT
                    </span>
                  </div>
                )}
              </div>

              {/* Card Title: Bebas Neue */}
              <h3 className="card-title text-text-primary mb-3">
                {project.title}
              </h3>

              {/* Description: Work Sans regular */}
              <p className="desc-text mb-5 sm:mb-6 text-sm">
                {project.description}
              </p>

              {/* Technology chips: chip-mono */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.chips.map((chip) => (
                  <span key={chip} className="chip-mono">
                    {chip}
                  </span>
                ))}
              </div>

              {/* Deployment chips */}
              {project.deployedOn && (
                <div className="flex flex-wrap items-center gap-2 mb-6 sm:mb-8 pt-2">
                  <span className="label-mono text-[10px] text-text-secondary">DEPLOYED ON:</span>
                  {project.deployedOn.map((dep) => (
                    <span key={dep} className="chip-mono !py-0.5 !px-2 text-[10px]">
                      {dep}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Links at the bottom: Stacked full-width on mobile (<640px), inline on tablet+ */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-6 border-t border-border-divider">
              <Link
                href={`/projects/${project.slug}`}
                className="btn-outline w-full sm:w-auto px-4 py-3 text-center gap-1.5"
              >
                <span>VIEW PROJECT DETAILS</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full sm:w-auto px-4 py-3 text-center gap-1.5"
                >
                  <span>LIVE DEMO</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full sm:w-auto px-4 py-3 text-center gap-1.5"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                  <span>VIEW CODE</span>
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
