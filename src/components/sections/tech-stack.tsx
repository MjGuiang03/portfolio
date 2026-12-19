"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiReact, SiNextdotjs, SiTypescript, SiHtml5, SiTailwindcss, SiFlutter, SiFramer,
  SiNodedotjs, SiExpress, SiPython, SiFlask, SiSpringboot, SiJsonwebtokens,
  SiMysql, SiSqlite, SiMongodb, SiVercel, SiRender, SiResend,
  SiGit, SiGithub, SiFigma, SiApachenetbeanside,
} from "react-icons/si";
import { FaJava, FaMobileAlt, FaCreditCard, FaBolt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const chipIcons: Record<string, IconType> = {
  "REACT": SiReact,
  "NEXT.JS": SiNextdotjs,
  "TYPESCRIPT": SiTypescript,
  "HTML/CSS": SiHtml5,
  "TAILWIND CSS": SiTailwindcss,
  "REACT NATIVE": FaMobileAlt,
  "FLUTTER": SiFlutter,
  "FRAMER MOTION": SiFramer,
  "NODE.JS": SiNodedotjs,
  "EXPRESS": SiExpress,
  "PYTHON": SiPython,
  "FLASK": SiFlask,
  "JAVA": FaJava,
  "SPRING BOOT": SiSpringboot,
  "JWT": SiJsonwebtokens,
  "MYSQL": SiMysql,
  "SQLITE": SiSqlite,
  "MONGODB": SiMongodb,
  "VERCEL": SiVercel,
  "RENDER": SiRender,
  "PAYMONGO": FaCreditCard,
  "RESEND": SiResend,
  "GIT": SiGit,
  "GITHUB": SiGithub,
  "VS CODE": VscVscode,
  "NETBEANS": SiApachenetbeanside,
  "FIGMA": SiFigma,
  "POWER AUTOMATE": FaBolt,
};

const categories = [
  {
    num: "01 /",
    title: "FRONTEND & MOBILE",
    descriptor: "Interfaces & interaction",
    chips: [
      "REACT",
      "NEXT.JS",
      "TYPESCRIPT",
      "HTML/CSS",
      "TAILWIND CSS",
      "REACT NATIVE",
      "FLUTTER",
      "FRAMER MOTION",
    ],
  },
  {
    num: "02 /",
    title: "BACKEND & APIS",
    descriptor: "Server-side logic & frameworks",
    chips: [
      "NODE.JS",
      "EXPRESS",
      "PYTHON",
      "FLASK",
      "JAVA",
      "SPRING BOOT",
      "JWT",
    ],
  },
  {
    num: "03 /",
    title: "DATABASE",
    descriptor: "Data storage & modeling",
    chips: ["MYSQL", "SQLITE", "MONGODB"],
  },
  {
    num: "04 /",
    title: "CLOUD & DEPLOYMENT",
    descriptor: "Deployment & integrations",
    chips: ["VERCEL", "RENDER", "PAYMONGO", "RESEND"],
  },
  {
    num: "05 /",
    title: "DEVELOPER TOOLS",
    descriptor: "Environment & workflow",
    chips: ["GIT", "GITHUB", "VS CODE", "NETBEANS", "FIGMA"],
  },
  {
    num: "06 /",
    title: "AUTOMATION",
    descriptor: "Workflow & process automation",
    chips: ["POWER AUTOMATE"],
  },
];

export function TechStack() {
  const totalCount = categories.reduce((sum, cat) => sum + cat.chips.length, 0);

  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-28 border-t border-border-divider scroll-mt-24 sm:scroll-mt-28">
      {/* Consistent Section Header Pattern */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <p className="label-mono text-xs text-text-secondary mb-2">04 — SKILLS & TECH STACK</p>
          <h2 className="section-title text-text-primary mb-3">
            SHOW WHAT I CAN DO
          </h2>
          <p className="section-subhead max-w-[70ch]">
            A comprehensive breakdown of tools, frameworks, databases, and cloud services I use.
          </p>
        </div>
        <div className="badge-mono self-start md:self-end">
          {categories.length} CATEGORIES · {totalCount} TECHNOLOGIES
        </div>
      </div>

      {/* Main Content: Single-column on mobile (<768px), 2-col on tablet, 3-col on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="border border-border-card bg-foreground/[0.02] p-5 sm:p-7 lg:p-8 flex flex-col justify-between hover:border-foreground/45 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-4 gap-2">
                <span className="label-mono text-xs text-text-secondary">{cat.num}</span>
                <span className="font-sans text-[11px] text-text-secondary italic leading-tight text-right">
                  {cat.descriptor}
                </span>
              </div>
              <h3 className="card-title text-text-primary mb-5 sm:mb-6">
                {cat.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-border-divider">
              {cat.chips.map((chip) => {
                const Icon = chipIcons[chip];
                return (
                  <span key={chip} className="chip-mono inline-flex items-center gap-1.5">
                    {Icon && <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                    {chip}
                  </span>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default TechStack;
