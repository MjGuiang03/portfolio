"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Layers, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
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
    liveUrl: "https://pahinga-main.vercel.app/",
    githubUrl: "https://github.com/MjGuiang03/pahinga",
  },
  {
    slug: "bnr",
    title: "BIYAHE NI RAY (BNR)",
    type: "PERSONAL PROJECT",
    role: "FULL STACK DEVELOPER",
    year: "2026",
    image: null,
    description:
      "Adventure booking platform for group trips in the Philippines, with departure schedules, seat-limited bookings, receipt-based payments, and an admin dashboard.",
    chips: ["NEXT.JS", "TYPESCRIPT", "TAILWIND CSS", "PRISMA", "POSTGRESQL", "CLOUDFLARE R2"],
    deployedOn: ["VERCEL", "NEON"],
    liveUrl: "https://bnr-adventure.vercel.app/",
    githubUrl: "https://github.com/MjGuiang03/bnr",
  },
];

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 16 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-28 border-t border-border-divider scroll-mt-24 sm:scroll-mt-28">
      {/* Consistent Section Header Pattern */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <p className="label-mono text-xs text-text-secondary mb-2">03 — FEATURED PROJECTS</p>
          <h2 className="section-title text-text-primary mb-3">
            LET MY PROJECTS SPEAK
          </h2>
          <p className="section-subhead max-w-[70ch]">
            Real-world applications engineered end-to-end to solve practical challenges.
          </p>
        </div>
        <div className="flex items-center gap-3 self-start md:self-end">
          <div className="badge-mono">
            {projectList.length} SELECTED PROJECTS
          </div>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Previous project"
            className="btn-outline w-10 h-10 p-0 disabled:opacity-30 disabled:pointer-events-none"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Next project"
            className="btn-outline w-10 h-10 p-0 disabled:opacity-30 disabled:pointer-events-none"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content: single horizontal row, swipe/scroll to see more */}
      <div
        ref={trackRef}
        onScroll={updateArrows}
        className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 items-stretch"
      >
        {projectList.map((project, idx) => (
          <motion.div
            key={project.slug}
            data-card
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="snap-start shrink-0 w-[80%] sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] border border-border-card bg-foreground/[0.02] p-4 sm:p-5 flex flex-col justify-between hover:border-foreground/45 transition-all"
          >
            <div>
              {/* Meta row */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="badge-mono">{project.type}</span>
                <span className="label-mono text-[11px] text-text-secondary">{project.year}</span>
              </div>

              {/* Thumbnail */}
              <div className="relative aspect-[16/9] w-full border border-border-card bg-foreground/[0.04] overflow-hidden mb-4 flex items-center justify-center">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 80vw"
                    className="object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1.5 text-text-secondary text-center p-3">
                    <Layers className="w-6 h-6 stroke-1" />
                    <span className="label-mono text-[10px]">SCREENSHOT COMING SOON</span>
                  </div>
                )}
              </div>

              {/* Card Title: Bebas Neue */}
              <h3 className="card-title text-text-primary mb-2">
                {project.title}
              </h3>

              {/* Description: clamped to keep cards even */}
              <p className="desc-text text-sm mb-4 line-clamp-2">
                {project.description}
              </p>

              {/* Technology chips: first 4 + overflow count */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.chips.slice(0, 4).map((chip) => (
                  <span key={chip} className="chip-mono !py-0.5 !px-2 text-[10px]">
                    {chip}
                  </span>
                ))}
                {project.chips.length > 4 && (
                  <span className="chip-mono !py-0.5 !px-2 text-[10px] text-text-secondary">
                    +{project.chips.length - 4}
                  </span>
                )}
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center gap-2 pt-4 border-t border-border-divider">
              <Link
                href={`/projects/${project.slug}`}
                className="btn-outline flex-1 px-3 py-2.5 !text-[11px] gap-1"
              >
                <span>DETAILS</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline flex-1 px-3 py-2.5 !text-[11px] gap-1"
                >
                  <span>LIVE</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code`}
                  className="btn-outline w-10 h-10 p-0 shrink-0"
                >
                  <FaGithub className="w-3.5 h-3.5" />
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
